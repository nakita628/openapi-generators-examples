import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const getstateabbreviationHandler = new Hono().get(
  '/getstateabbreviation',
  describeRoute({
    description:
      'Gets a two-letter abbreviation for a state or province given a permutation of state or province data.',
    operationId: 'getstateabbreviation',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  Abbreviation: Type.Optional(Type.String()),
                  Code: Type.Optional(Type.String()),
                  Credits: Type.Optional(Type.String()),
                  State: Type.Optional(Type.String()),
                }),
              ),
            ),
          },
        },
        description: 'State (or province) standardized two-letter abbreviation',
      },
      '400': { description: 'bad request - insufficient parameters' },
      '402': { description: 'credits exhausted' },
      '403': { description: 'invalid license API key' },
      '405': { description: 'method not allowed' },
      '500': { description: 'internal server error' },
    },
    summary: 'Gets a two-letter abbreviation for a state or province name data',
    tags: ['State Data Standardization'],
  }),
  validator(
    'query',
    toStandardSchemaV1(Type.Object({ license: Type.String(), state: Type.String() })),
  ),
  (c) => { throw new Error('Not implemented') },
)
