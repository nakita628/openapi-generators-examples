import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { CustomerAddSchema } from '../components'

export const customerAddJsonHandler = new Hono().post(
  '/customer.add.json',
  describeRoute({
    description: 'Add customer into store.',
    operationId: 'CustomerAdd',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  result: Schema.optionalKey(
                    Schema.Struct({ customer_id: Schema.optionalKey(Schema.String) }),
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
    tags: ['customer'],
  }),
  validator('json', Schema.toStandardSchemaV1(CustomerAddSchema)),
  (c) => { throw new Error('Not implemented') },
)
