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

export const orderCountJsonHandler = new Hono().get(
  '/order.count.json',
  describeRoute({
    description: 'Count orders in store',
    operationId: 'OrderCount',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  result: Type.Optional(
                    Type.Object({ orders_count: Type.Optional(Type.Integer()) }),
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
    tags: ['order'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        customer_id: Type.Optional(Type.String()),
        customer_email: Type.Optional(Type.String()),
        order_status: Type.Optional(Type.String()),
        order_status_ids: Type.Optional(Type.Array(Type.String())),
        created_to: Type.Optional(Type.String()),
        created_from: Type.Optional(Type.String()),
        modified_to: Type.Optional(Type.String()),
        modified_from: Type.Optional(Type.String()),
        store_id: Type.Optional(Type.String()),
        ids: Type.Optional(Type.String()),
        order_ids: Type.Optional(Type.String()),
        ebay_order_status: Type.Optional(Type.String()),
        financial_status: Type.Optional(Type.String()),
        fulfillment_status: Type.Optional(Type.String()),
        shipping_method: Type.Optional(Type.String()),
        delivery_method: Type.Optional(Type.String()),
        ship_node_type: Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
