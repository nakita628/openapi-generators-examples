import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorSchema, TransferReasonsSchema } from '../components'

export const transferReasonsHandler = new Hono().get(
  '/transfer-reasons',
  describeRoute({
    summary: 'Get transfer reasons',
    description:
      'In order to initiate a transfer in certain currencies and countries, you must provide a transfer reason. \nWith this endpoint you can retrieve all transfer reasons available to your business account per country and currency.\n\nAfter you retrieve the results, use the appropriate reason code in the `transfer_reason_code` field when [making a transfer to a counterparty](https://developer.revolut.com/docs/api/business#create-payment) or [creating a payout link](https://developer.revolut.com/docs/api/business#create-payout-link).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Transfer reasons | Read | `transfer-reasons:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
    operationId: 'getTransferReasons',
    security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
    tags: ['Transfers', 'Payout links'],
    responses: {
      '200': {
        description: 'List of transfer reasons',
        content: {
          'application/json': {
            schema: resolver(TransferReasonsSchema),
            example: [
              { country: 'IN', currency: 'INR', code: 'advertising', description: 'Advertising' },
              { country: 'IN', currency: 'INR', code: 'advisor_fees', description: 'Advisor fees' },
              { country: 'IN', currency: 'INR', code: 'construction', description: 'Construction' },
              { country: 'IN', currency: 'INR', code: 'delivery', description: 'Delivery' },
            ],
          },
        },
      },
      default: {
        description: 'Unexpected error',
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
