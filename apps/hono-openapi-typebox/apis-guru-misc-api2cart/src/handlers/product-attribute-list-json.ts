import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ModelResponseProductAttributeListSchema } from '../components'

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

export const productAttributeListJsonHandler = new Hono().get(
  '/product.attribute.list.json',
  describeRoute({
    description: 'Get list of attributes and values.',
    operationId: 'ProductAttributeList',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ModelResponseProductAttributeListSchema)),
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
        product_id: Type.String(),
        attribute_id: Type.Optional(Type.String()),
        variant_id: Type.Optional(Type.String()),
        page_cursor: Type.Optional(Type.String()),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        attribute_group_id: Type.Optional(Type.String()),
        set_name: Type.Optional(Type.String()),
        lang_id: Type.Optional(Type.String()),
        store_id: Type.Optional(Type.String()),
        sort_by: Type.Optional(Type.String({ default: 'attribute_id' })),
        sort_direction: Type.Optional(Type.String({ default: 'asc' })),
        params: Type.Optional(Type.String({ default: 'attribute_id,name' })),
        response_fields: Type.Optional(Type.String()),
        exclude: Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
