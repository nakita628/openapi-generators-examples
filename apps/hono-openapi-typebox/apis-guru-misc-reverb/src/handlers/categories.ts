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
    '/categories',
    describeRoute({
      description: 'List of supported product categories',
      responses: { default: { description: 'Unexpected error' } },
      summary: 'List of supported product categories',
      tags: ['categories'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/flat',
    describeRoute({
      responses: { default: { description: 'Unexpected error' } },
      tags: ['categories'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/taxonomy',
    describeRoute({
      description: 'Full taxonomy tree of categories including middle categories',
      responses: { default: { description: 'Unexpected error' } },
      summary: 'Full taxonomy tree of categories including middle categories',
      tags: ['categories'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:product_type/:category',
    describeRoute({
      description: 'Get subcategory details',
      responses: { default: { description: 'Unexpected error' } },
      summary: 'Get subcategory details',
      tags: ['categories'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ product_type: Type.String(), category: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:uuid',
    describeRoute({
      description: 'Get category details',
      responses: { default: { description: 'Unexpected error' } },
      summary: 'Get category details',
      tags: ['categories'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
