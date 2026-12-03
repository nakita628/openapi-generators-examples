import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DisputeSummaryResponseSchema } from '../components'

export const paymentDisputeSummaryHandler = new Hono().get(
  '/payment_dispute_summary',
  describeRoute({
    description:
      'This method is used retrieve one or more payment disputes filed against the seller. These payment disputes can be open or recently closed. The following filter types are available in the request payload to control the payment disputes that are returned:<ul><li>Dispute filed against a specific order (<b>order_id</b> parameter is used)</li><li>Dispute(s) filed by a specific buyer (<b>buyer_username</b> parameter is used)</li><li>Dispute(s) filed within a specific date range (<b>open_date_from</b> and/or <b>open_date_to</b> parameters are used)</li><li>Disputes in a specific state (<b>payment_dispute_status</b> parameter is used)</li></ul>More than one of these filter types can be used together. See the request payload request fields for more information about how each filter is used.<br><br>If none of the filters are used, all open and recently closed payment disputes are returned.<br><br>Pagination is also available. See the <b>limit</b> and <b>offset</b> fields for more information on how pagination is used for this method.',
    operationId: 'getPaymentDisputeSummaries',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DisputeSummaryResponseSchema)),
          },
        },
        description: 'Success',
      },
      '400': {
        description: 'Bad Request',
        'x-response-codes': {
          errors: {
            '33001': {
              category: 'REQUEST',
              description: 'Invalid input request',
              domain: 'API_FULFILLMENT',
            },
          },
        },
      },
      '500': {
        description: 'Internal Server Error',
        'x-response-codes': {
          errors: {
            '33000': {
              category: 'APPLICATION',
              description:
                'There was a problem with an eBay internal system or process. Contact eBay developer support for assistance.',
              domain: 'API_FULFILLMENT',
            },
          },
        },
      },
    },
    security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.payment.dispute'] }],
    summary: 'Search Payment Dispute by Filters',
    tags: ['payment_dispute'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        order_id: Schema.optionalKey(Schema.String),
        buyer_username: Schema.optionalKey(Schema.String),
        open_date_from: Schema.optionalKey(Schema.String),
        open_date_to: Schema.optionalKey(Schema.String),
        payment_dispute_status: Schema.optionalKey(Schema.String),
        limit: Schema.optionalKey(Schema.String),
        offset: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
