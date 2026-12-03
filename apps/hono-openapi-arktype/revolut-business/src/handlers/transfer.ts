import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
            schema: resolver(TransferResponseSchema),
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
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
      },
    },
    tags: ['Transfers'],
  }),
  validator(
    'header',
    type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    }),
  ),
  validator('json', TransferRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
