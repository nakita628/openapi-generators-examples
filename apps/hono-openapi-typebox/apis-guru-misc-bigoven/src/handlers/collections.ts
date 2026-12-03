import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { BigOvenModelAPI2CollectionInfoSchema } from '../components'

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

export const collectionsHandler = new Hono().get(
  '/collections',
  describeRoute({
    deprecated: false,
    operationId: 'Collection_Collections',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(Type.Array(BigOvenModelAPI2CollectionInfoSchema))),
          },
          'application/xml': {
            schema: resolver(toStandardSchemaV1(Type.Array(BigOvenModelAPI2CollectionInfoSchema))),
          },
          'text/json': {
            schema: resolver(toStandardSchemaV1(Type.Array(BigOvenModelAPI2CollectionInfoSchema))),
          },
          'text/xml': {
            schema: resolver(toStandardSchemaV1(Type.Array(BigOvenModelAPI2CollectionInfoSchema))),
          },
        },
        description: 'OK',
      },
    },
    summary:
      'Get the list of current, seasonal recipe collections. From here, you can use the /collection/{id} endpoint to retrieve the recipes in those collections.',
    tags: ['Collection'],
  }),
  validator('query', toStandardSchemaV1(Type.Object({ test: Type.Optional(Type.String()) }))),
  (c) => { throw new Error('Not implemented') },
)
