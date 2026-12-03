import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  NotifyShopperRequestSchema,
  NotifyShopperResultSchema,
  ServiceErrorSchema,
} from '../components'

export const notifyShopperHandler = new Hono().post(
  '/notifyShopper',
  describeRoute({
    tags: ['General'],
    summary: 'Ask issuer to notify the shopper',
    description:
      'Sends a request to the issuer so they can inform the shopper about the upcoming recurring payment. This endpoint is used only for local acquiring in India. For more information, refer to [Recurring card payments in India](https://docs.adyen.com/payment-methods/cards/cards-recurring-india).',
    operationId: 'post-notifyShopper',
    responses: {
      '200': {
        description: 'OK - the request has succeeded.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NotifyShopperResultSchema)),
            examples: {
              notifyShopperOfUpcomingRecurringPayment: {
                $ref: '#/components/examples/post-notifyShopper-notifyShopperOfUpcomingRecurringPayment-200',
              },
            },
          },
        },
      },
      '400': {
        description: 'Bad Request - a problem reading or understanding the request.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
      },
      '401': {
        description: 'Unauthorized - authentication required.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
      },
      '403': {
        description: 'Forbidden - insufficient permissions to process the request.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
      },
      '422': {
        description: 'Unprocessable Entity - a request validation error.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
      },
      '500': {
        description: 'Internal Server Error - the server could not process the request.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
      },
    },
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
  }),
  validator('json', Schema.toStandardSchemaV1(NotifyShopperRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
