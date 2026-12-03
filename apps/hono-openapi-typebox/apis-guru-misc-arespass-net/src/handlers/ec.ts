import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { EcSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ecHandler = new Hono().get(
  '/ec',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(EcSchema)) },
          'application/x-yaml': { schema: resolver(toStandardSchemaV1(EcSchema)) },
          'application/xml': { schema: resolver(toStandardSchemaV1(EcSchema)) },
        },
        description: 'The password analysis, including the calculated entropy.',
      },
      '400': { description: '**At least one error was found in the request parameters.**\n' },
      '405': { description: '**HTTP method POST is not allowed.**\n' },
      '500': { description: '**Unexpected server error.**\n' },
    },
    summary:
      'The entropy calculator - alias ec -, analyzes a password and calculates its entropy.\n\nEntropy calculator requests are billed.\n',
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        password: Type.String(),
        outputFormat: Type.Optional(Type.String()),
        penalty: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        reqId: Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
