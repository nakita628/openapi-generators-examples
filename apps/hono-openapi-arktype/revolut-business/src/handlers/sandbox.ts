import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { CurrencySchema, ErrorSchema } from '../components'

export const sandboxHandler = new Hono()
  .post(
    '/sandbox/transactions/:id/:action',
    describeRoute({
      summary: 'Simulate a transfer state update (Sandbox only)',
      operationId: 'simulateTransferStateUpdate',
      description:
        'Simulate a transfer state change in the Sandbox environment. \n\nFor example, after you make a transfer in Sandbox, you can change its state to `completed`. The resulting state is final and cannot be changed.\n\nFor more information, see the guides: [Test your flows with simulations (Sandbox only)](https://developer.revolut.com/docs/guides/manage-accounts/api-usage-and-testing/test-flows-with-simulations).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Sandbox simulations** | Simulations | Write | `simulations:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
      responses: {
        '200': {
          description: 'Information about the updated transfer state',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  id: type('string.uuid').describe(
                    'The ID of the transfer whose state was updated.',
                  ),
                  state: type("'completed' | 'reverted' | 'declined' | 'failed'").describe(
                    'Indicates the simulated transaction state. Possible values:\n- `completed` - Transaction was successfully processed.\n- `reverted` - Transaction was reverted by the system or company, but not the user. This can happen for a variety of reasons, for example, the receiver being inaccessible.\n- `declined` - Transaction was declined to the user for a good reason, such as insufficient account balance, wrong receiver information, etc.\n- `failed` - Transaction failed during initiation or completion. This can happen for a variety of reasons, for example, invalid API calls, blocked payments, etc.',
                  ),
                  created_at: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe(
                    'The date and time the transfer was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
                  ),
                  'completed_at?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe(
                    'The date and time the transfer was completed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
                  ),
                }),
              ),
              example: {
                id: 'a6ea39d7-62c9-481c-8ba6-8a887a44c486',
                state: 'completed',
                created_at: '2023-01-23T08:39:35.811005Z',
                completed_at: '2023-01-23T08:39:35.811005Z',
              },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      tags: ['Simulations'],
    }),
    validator(
      'param',
      type({
        id: 'string.uuid',
        action: type("'complete' | 'revert' | 'decline' | 'fail'").describe(
          'Indicates the transaction state update. Possible values:\n- `complete` - Transaction is successfully processed.\n- `revert` - Transaction is reverted by the system or company, but not the user. This can happen for a variety of reasons, for example, the receiver being inaccessible.\n- `decline` - Transaction is declined to the user for a good reason, such as insufficient account balance, wrong receiver information, etc.\n- `fail` - Transaction fails during initiation or completion. This can happen for a variety of reasons, for example, invalid API calls, blocked payments, etc.',
        ),
      }),
    ),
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
  .post(
    '/sandbox/topup',
    describeRoute({
      summary: 'Simulate an account top-up (Sandbox only)',
      operationId: 'simulateTopUp',
      description:
        'Simulate a top-up of your account in the Sandbox environment. \n\nThis is useful during testing, when you run out of money in your test account and need to add more.\n\nFor more information, see the guides: [Test your flows with simulations (Sandbox only)](https://developer.revolut.com/docs/guides/manage-accounts/api-usage-and-testing/test-flows-with-simulations).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Sandbox simulations** | Simulations | Write | `simulations:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
      responses: {
        '200': {
          description: 'Information about the top-up state',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  id: type('string.uuid').describe('The ID of the account that was topped up.'),
                  state: type("'pending' | 'completed' | 'reverted' | 'failed'").describe(
                    'The state of the top-up transaction.',
                  ),
                  created_at: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe(
                    'The date and time the transaction was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
                  ),
                  'completed_at?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe(
                    'The date and time the transaction was completed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
                  ),
                }),
              ),
              example: {
                id: '330953b8-b089-4cfd-9f03-e88173d64248',
                state: 'completed',
                created_at: '2023-01-23T08:39:35.811005Z',
                completed_at: '2023-01-23T08:39:35.811005Z',
              },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      tags: ['Simulations'],
    }),
    validator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
      }),
    ),
    validator(
      'json',
      type({
        account_id: type('string.uuid').describe('The ID of the account that you want to top up.'),
        amount: type('number <= 10000').describe(
          'The amount with which you want to top up the account.',
        ),
        currency: CurrencySchema.describe('The currency of the account that you want to top up.'),
        'reference?': type('string').describe('A short description for your top up.'),
        'state?': type("'pending' | 'completed' | 'reverted' | 'failed'").describe(
          'The state to which you want to set the top-up transaction.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
