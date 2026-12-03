import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CreateAttemptedDeliverySchema,
  ResolveAttemptedDeliveryRedeliverSchema,
} from '../components'

export const tenantHandler = new Hono()
  .post(
    '/:tenant/orders/:orderId/queries/attempteddelivery',
    describeRoute({
      description:
        "If the customer hasn't answered the door to collect the order, then an attempted delivery event can be created using this endpoint.",
      responses: {
        '200': { description: 'OK' },
        '400': {
          description:
            'Bad Request - returned if providing invalid data such as an unacceptable reason code',
        },
        '401': {
          description: 'Unauthorized - consumer has not provided the necessary credentials',
        },
        '404': { description: 'Resource not found' },
        '500': { description: 'Internal server error' },
      },
      summary: 'Delivery Attempt Failed',
      tags: ['Attempted Delivery API', 'publicly-accessible'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ tenant: Schema.String, orderId: Schema.String })),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CreateAttemptedDeliverySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenant/orders/:orderId/queries/attempteddelivery/resolution/redeliverorder',
    describeRoute({
      description:
        'If the customer responds, then you can trigger the redelivery of an order through this endpoint',
      responses: {
        '200': { description: 'OK' },
        '400': {
          description:
            'Bad Request - returned if providing invalid data such as an unacceptable reason code',
        },
        '401': {
          description: 'Unauthorized - consumer has not provided the necessary credentials',
        },
        '404': { description: 'Resource not found' },
        '500': { description: 'Internal server error' },
      },
      summary: 'Request Redelivery of the Order',
      tags: ['Attempted Delivery API', 'publicly-accessible'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ tenant: Schema.String, orderId: Schema.String })),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ResolveAttemptedDeliveryRedeliverSchema)),
    (c) => { throw new Error('Not implemented') },
  )
