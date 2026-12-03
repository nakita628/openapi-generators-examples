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

export const productFindJsonHandler = new Hono().get(
  '/product.find.json',
  describeRoute({
    description: 'Search product in store catalog. "Apple" is specified here by default.',
    operationId: 'ProductFind',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  result: Type.Optional(
                    Type.Object({
                      product: Type.Optional(
                        Type.Array(
                          Type.Object({
                            description: Type.Optional(Type.String()),
                            id: Type.Optional(Type.String()),
                            name: Type.Optional(Type.String()),
                            price: Type.Optional(Type.Number()),
                          }),
                        ),
                      ),
                    }),
                  ),
                  return_code: Type.Optional(Type.Integer()),
                  return_message: Type.Optional(Type.String()),
                }),
              ),
            ),
          },
        },
        description: 'successful operation',
      },
    },
    security: [{ api_key: [], store_key: [] }],
    tags: ['product'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        find_value: Type.String(),
        find_where: Type.Optional(Type.String({ default: 'name' })),
        find_params: Type.Optional(Type.String({ default: 'whole_words' })),
        find_what: Type.Optional(Type.String({ default: 'product' })),
        lang_id: Type.Optional(Type.String()),
        store_id: Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
