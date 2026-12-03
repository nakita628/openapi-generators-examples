import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ChildSchema } from '../components'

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

export const productChildItemInfoJsonHandler = new Hono().get(
  '/product.child_item.info.json',
  describeRoute({
    description: 'Get child for specific product.',
    operationId: 'ProductChildItemInfo',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  result: Type.Optional(ChildSchema),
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
        params: Type.Optional(Type.String({ default: 'force_all' })),
        response_fields: Type.Optional(Type.String()),
        exclude: Type.Optional(Type.String()),
        product_id: Type.String(),
        id: Type.String(),
        store_id: Type.Optional(Type.String()),
        lang_id: Type.Optional(Type.String()),
        currency_id: Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
