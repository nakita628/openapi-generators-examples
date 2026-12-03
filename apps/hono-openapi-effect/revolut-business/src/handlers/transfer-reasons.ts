import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
            schema: resolver(Schema.toStandardSchemaV1(TransferReasonsSchema)),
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
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.annotate({
          jsonSchemaExamples: [
            'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
          ],
        }),
        'revolut-api-timestamp': Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
        ),
        'revolut-api-signature': Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
