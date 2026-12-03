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

export const accountCartListJsonHandler = new Hono().get(
  '/account.cart.list.json',
  describeRoute({
    description: 'Get list of carts.',
    operationId: 'AccountCartList',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  result: Type.Optional(
                    Type.Object({
                      carts: Type.Optional(
                        Type.Array(
                          Type.Object({
                            cart_id: Type.Optional(Type.String()),
                            id: Type.Optional(Type.String()),
                            store_key: Type.Optional(Type.String()),
                            total_calls: Type.Optional(Type.String()),
                            url: Type.Optional(Type.String()),
                          }),
                        ),
                      ),
                      carts_count: Type.Optional(Type.Integer()),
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
    security: [{ api_key: [] }],
    tags: ['account'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        params: Type.Optional(Type.String({ default: 'force_all' })),
        exclude: Type.Optional(Type.String()),
        request_from_date: Type.Optional(Type.String()),
        request_to_date: Type.Optional(Type.String()),
        store_url: Type.Optional(Type.String()),
        store_key: Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
