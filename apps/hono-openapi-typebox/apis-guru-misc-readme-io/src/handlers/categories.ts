import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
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

export const categoriesHandler = new Hono()
  .get(
    '/categories/:slug',
    describeRoute({
      description: 'Returns the category with this slug',
      operationId: 'getCategory',
      responses: {
        '200': { description: 'The category exists and has been returned' },
        '404': { description: 'There is no category with that slug' },
      },
      security: [{ apiKey: [] }],
      summary: 'Get category',
      tags: ['Categories'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ slug: Type.String() }))),
    validator('header', toStandardSchemaV1(Type.Object({ 'x-readme-version': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:slug/docs',
    describeRoute({
      description: 'Returns the docs and children docs within this category',
      operationId: 'getCategoryDocs',
      responses: {
        '200': { description: 'The category exists and all of the docs have been returned' },
        '404': { description: 'There is no category with that slug' },
      },
      security: [{ apiKey: [] }],
      summary: 'Get docs for category',
      tags: ['Categories'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ slug: Type.String() }))),
    validator('header', toStandardSchemaV1(Type.Object({ 'x-readme-version': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
