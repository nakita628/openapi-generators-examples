import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ModelResponseOrderPreestimateShippingListSchema,
  OrderPreestimateShippingListSchema,
} from '../components'

export const orderPreestimateShippingListJsonHandler = new Hono().post(
  '/order.preestimate_shipping.list.json',
  describeRoute({
    description: 'Retrieve list of order preestimated shipping methods',
    operationId: 'OrderPreestimateShippingList',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(ModelResponseOrderPreestimateShippingListSchema),
            ),
          },
        },
        description: 'successful operation',
      },
    },
    security: [{ api_key: [], store_key: [] }],
    tags: ['order'],
  }),
  validator('json', Schema.toStandardSchemaV1(OrderPreestimateShippingListSchema)),
  (c) => { throw new Error('Not implemented') },
)
