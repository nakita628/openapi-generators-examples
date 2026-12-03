import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const basketLiveShippingServiceCreateJsonHandler = new Hono().post(
  '/basket.live_shipping_service.create.json',
  describeRoute({
    description: 'Create live shipping rate service. (Beta)',
    operationId: 'BasketLiveShippingServiceCreate',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  result: Schema.optionalKey(
                    Schema.Struct({ id: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
                  ),
                  return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  return_message: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
          },
        },
        description: 'successful operation',
      },
    },
    security: [{ api_key: [], store_key: [] }],
    tags: ['basket'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        store_id: Schema.optionalKey(Schema.String),
        name: Schema.String,
        callback: Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
