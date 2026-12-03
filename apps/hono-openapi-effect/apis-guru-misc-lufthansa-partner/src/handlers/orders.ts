import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const ordersHandler = new Hono().get(
  '/orders/orders/:orderID/:name',
  describeRoute({
    description:
      'Retrieve order by ID and optionally name. This service is only accessible for LH privileged partners',
    operationId: 'Orders',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
        },
        description: '',
      },
    },
    security: [{ auth: [] }],
    summary: 'Orders',
    tags: ['Orders'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(Schema.Struct({ orderID: Schema.String, name: Schema.String })),
  ),
  validator('header', Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
