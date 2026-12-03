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

export const getfullnameparsedmatchHandler = new Hono().get(
  '/getfullnameparsedmatch',
  describeRoute({
    description:
      'Gets a similarity key for matching purposes for parsed full name data, where the first name and last name are split into separate fields in the source data rather than combined.',
    operationId: 'getfullnameparsedmatch',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  Code: Type.Optional(Type.String()),
                  Credits: Type.Optional(Type.String()),
                  Simkey: Type.Optional(Type.String()),
                }),
              ),
            ),
          },
        },
        description: 'Generated similarity key for parsed full name data',
      },
      '400': { description: 'bad request - insufficient parameters' },
      '402': { description: 'credits exhausted' },
      '403': { description: 'invalid license API key' },
      '405': { description: 'method not allowed' },
      '500': { description: 'internal server error' },
    },
    summary: 'Gets a similarity key for matching purposes for parsed full name data',
    tags: ['Full Name Parsed Similarity Key'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({ license: Type.String(), firstname: Type.String(), lastname: Type.String() }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
