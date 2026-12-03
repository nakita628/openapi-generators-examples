import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ListOfOrdersSchema, OrderSchema } from '../components'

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

export const ordersHandler = new Hono()
  .get(
    '/orders',
    describeRoute({
      description: 'Gets a paginated list of all `orders`.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListOfOrdersSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'List `orders`',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          orderStatus: Type.Optional(
            Type.Union([
              Type.Literal('Active'),
              Type.Literal('Cancelled'),
              Type.Literal('Completed'),
            ]),
          ),
          offset: Type.Optional(Type.String()),
          limit: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orders/:orderId',
    describeRoute({
      description:
        'Gets the details of a specific `order`, including a paginated list of all its lines.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(OrderSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Get an `order`',
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ orderId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
