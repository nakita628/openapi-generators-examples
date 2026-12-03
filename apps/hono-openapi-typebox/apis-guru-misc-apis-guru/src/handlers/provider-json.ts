import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { APIsSchema } from '../components'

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

export const providerJsonHandler = new Hono().get(
  '/:provider.json',
  describeRoute({
    description:
      'List all APIs in the directory for a particular providerName\nReturns links to the individual API entry for each API.\n',
    operationId: 'getProvider',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIsSchema)) } },
        description: 'OK',
      },
    },
    summary: 'List all APIs for a particular provider',
    tags: ['APIs'],
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({
        provider: Type.String({ minLength: 1, maxLength: 255, examples: ['apis.guru'] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
