import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorSchema, TransferRequestSchema, TransferResponseSchema } from '../components'

export const transferHandler = new Hono().post(
  '/transfer',
  describeRoute({
    summary: 'Move money between your accounts',
    operationId: 'createTransfer',
    description:
      'Move money between the Revolut accounts of the business in the same currency.\n\nThe resulting transaction has the type `transfer`.\n\nFor more information, see the guides: [Send money](https://developer.revolut.com/docs/guides/manage-accounts/transfers/send-money).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Transfers | Write | `transfers:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
    security: [{ ApiKey: [] }, { AccessToken: ['READ', 'PAY'] }],
    responses: {
      '200': {
        description: 'The information about the transfer created',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TransferResponseSchema)),
            example: {
              id: '630f95f7-a3f9-abf2-b4e4-3f65281234dc',
              state: 'completed',
              created_at: '2020-11-23T08:39:35.811005Z',
              completed_at: '2020-11-23T08:39:35.811005Z',
            },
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
    tags: ['Transfers'],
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
  validator('json', Schema.toStandardSchemaV1(TransferRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
