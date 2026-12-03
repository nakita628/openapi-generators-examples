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

export const getareacodeHandler = new Hono().get(
  '/getareacode',
  describeRoute({
    description: 'Gets telephone area code information for a given area code.',
    operationId: 'getareacode',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  Abbreviation: Type.Optional(Type.String()),
                  AreaCode: Type.Optional(Type.String()),
                  Code: Type.Optional(Type.String()),
                  Credits: Type.Optional(Type.String()),
                  Locale: Type.Optional(Type.String()),
                  PrimaryCity: Type.Optional(Type.String()),
                }),
              ),
            ),
          },
        },
        description: 'Telephone area code information',
      },
      '400': { description: 'bad request - insufficient parameters' },
      '402': { description: 'credits exhausted' },
      '403': { description: 'invalid license API key' },
      '404': { description: 'area code not found' },
      '405': { description: 'method not allowed' },
      '500': { description: 'internal server error' },
    },
    summary: 'Gets telephone area code information',
    tags: ['Area Code Information'],
  }),
  validator(
    'query',
    toStandardSchemaV1(Type.Object({ license: Type.String(), areacode: Type.String() })),
  ),
  (c) => { throw new Error('Not implemented') },
)
