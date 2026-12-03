import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ApproveTransfersRequestSchema,
  CancelTransfersRequestSchema,
  FindTransfersResponseSchema,
  ReturnTransferRequestSchema,
  ReturnTransferResponseSchema,
  ServiceErrorSchema,
  TransferSchema,
  TransferDataSchema,
  TransferInfoSchema,
  TransferServiceRestServiceErrorSchema,
} from '../components'

export const transfersHandler = new Hono()
  .get(
    '/transfers',
    describeRoute({
      tags: ['Transfers'],
      summary: 'Get all transfers',
      description:
        'Returns all the transfers related to a balance account, account holder, or balance platform.\n\nWhen making this request, you must include at least one of the following:\n- `balanceAccountId`\n- `accountHolderId`\n- `balancePlatform`.\n\nThis endpoint supports cursor-based pagination. The response returns the first page of results, and returns links to the next and previous pages when applicable. You can use the links to page through the results.\n\n',
      operationId: 'get-transfers',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(FindTransfersResponseSchema),
              examples: { success: { $ref: '#/components/examples/get-transfers-success-200' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': { schema: resolver(TransferServiceRestServiceErrorSchema) },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': { schema: resolver(TransferServiceRestServiceErrorSchema) },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': { schema: resolver(TransferServiceRestServiceErrorSchema) },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': { schema: resolver(TransferServiceRestServiceErrorSchema) },
          },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'query',
      v.object({
        balancePlatform: v.optional(v.string()),
        accountHolderId: v.optional(v.string()),
        balanceAccountId: v.optional(v.string()),
        paymentInstrumentId: v.optional(v.string()),
        reference: v.optional(v.string()),
        category: v.optional(
          v.picklist([
            'bank',
            'card',
            'grants',
            'interest',
            'internal',
            'issuedCard',
            'migration',
            'platformPayment',
            'topUp',
            'upgrade',
          ]),
        ),
        createdSince: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        createdUntil: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        sortOrder: v.optional(v.picklist(['asc', 'desc'])),
        cursor: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfers',
    describeRoute({
      tags: ['Transfers'],
      summary: 'Transfer funds',
      description:
        '>Versions 1 and 2 of the Transfers API are deprecated. If you are just starting your implementation, use the latest version.\n\nStarts a request to transfer funds to:\n- [Balance accounts](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts)\n- [Transfer instruments](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments)\n- [Third-party bank accounts](https://docs.adyen.com/payouts/payout-service/pay-out-to-bank-accounts)\n- [Third-party cards](https://docs.adyen.com/payouts/payout-service/pay-out-to-cards)\n\nAdyen sends the outcome of the transfer request through webhooks.\n\nTo use this endpoint:\n- Your API credential must have the **TransferService Webservice Initiate** [role](https://docs.adyen.com/platforms/manage-access/webservice-roles/?tab=transfers_3).\n- The account holder must have the required [capabilities](https://docs.adyen.com/platforms/verification-overview/capabilities).\n\nReach out to your Adyen contact to set up these permissions.',
      operationId: 'post-transfers',
      responses: {
        '200': {
          description:
            'OK - The request has been accepted for processing, but has not been completed.',
          headers: { 'Idempotency-Key': { $ref: '#/components/headers/Idempotency-Key' } },
          content: { 'application/json': { schema: resolver(TransferSchema) } },
        },
        '202': {
          description:
            'Accepted - The request has been accepted for processing, but has not been completed.',
          headers: { 'Idempotency-Key': { $ref: '#/components/headers/Idempotency-Key' } },
          content: {
            'application/json': {
              schema: resolver(TransferSchema),
              examples: {
                'payout-cross-border': {
                  $ref: '#/components/examples/post-transfers-payout-cross-border-202',
                },
                'payout-cross-border-platforms': {
                  $ref: '#/components/examples/post-transfers-payout-cross-border-platforms-202',
                },
                'payout-cross-border-refused': {
                  $ref: '#/components/examples/post-transfers-payout-cross-border-refused-202',
                },
                'payout-local-transfer-sepa': {
                  $ref: '#/components/examples/post-transfers-payout-local-transfer-sepa-202',
                },
                'payout-local-transfer-us': {
                  $ref: '#/components/examples/post-transfers-payout-local-transfer-us-202',
                },
                'payout-to-balance-account': {
                  $ref: '#/components/examples/post-transfers-payout-to-balance-account-202',
                },
                'payout-to-card-raw': {
                  $ref: '#/components/examples/post-transfers-payout-to-card-raw-202',
                },
                'payout-to-card-tokenized': {
                  $ref: '#/components/examples/post-transfers-payout-to-card-tokenized-202',
                },
                'payout-to-transfer-instrument': {
                  $ref: '#/components/examples/post-transfers-payout-to-transfer-instrument-202',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          headers: { 'auth-param1': { $ref: '#/components/headers/auth-param1' } },
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': { schema: resolver(TransferServiceRestServiceErrorSchema) },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          headers: { 'Idempotency-Key': { $ref: '#/components/headers/Idempotency-Key' } },
          content: {
            'application/json': { schema: resolver(TransferServiceRestServiceErrorSchema) },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': { schema: resolver(TransferServiceRestServiceErrorSchema) },
          },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'header',
      v.partial(v.object({ 'idempotency-key': v.string(), 'www-authenticate': v.string() })),
    ),
    validator('json', TransferInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfers/approve',
    describeRoute({
      tags: ['Transfers'],
      summary: 'Approve initiated transfers',
      description:
        'Initiates the approval of a list of transfers that triggered an additional [review](https://docs.adyen.com/api-explorer/transfers/latest/post/transfers#request-review). Adyen sends the outcome of the approval request through webhooks.\n\nTo use this endpoint:\n- Your API credential must have the **TransferService Approve** [role](https://docs.adyen.com/platforms/manage-access/webservice-roles/?tab=transfers_3).\n- The account holder must have the required [capabilities](https://docs.adyen.com/platforms/verification-overview/capabilities).\n\nReach out to your Adyen contact to set up these permissions.',
      operationId: 'post-transfers-approve',
      responses: {
        '200': {
          description:
            'No Content - look at the actual response code for the status of the request. ',
          headers: { 'Idempotency-Key': { $ref: '#/components/headers/Idempotency-Key' } },
          content: {
            'application/json': {
              examples: {
                'transfers-approve': {
                  $ref: '#/components/examples/post-transfers-approve-transfers-approve-200',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          headers: { 'auth-param1': { $ref: '#/components/headers/auth-param1' } },
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': { schema: resolver(TransferServiceRestServiceErrorSchema) },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          headers: { 'Idempotency-Key': { $ref: '#/components/headers/Idempotency-Key' } },
          content: {
            'application/json': { schema: resolver(TransferServiceRestServiceErrorSchema) },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': { schema: resolver(TransferServiceRestServiceErrorSchema) },
          },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'header',
      v.partial(v.object({ 'idempotency-key': v.string(), 'www-authenticate': v.string() })),
    ),
    validator('json', ApproveTransfersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfers/cancel',
    describeRoute({
      tags: ['Transfers'],
      summary: 'Cancel initiated transfers',
      description:
        'Initiates the cancellation of a list of transfers that triggered an additional [review](https://docs.adyen.com/api-explorer/transfers/latest/post/transfers#request-review). Adyen sends the outcome of the cancel request through webhooks.\n\nTo use this endpoint:\n- Your API credential must have the **TransferService Approve** [role](https://docs.adyen.com/platforms/manage-access/webservice-roles/?tab=transfers_3).\n- The account holder must have the required [capabilities](https://docs.adyen.com/platforms/verification-overview/capabilities).\n\nReach out to your Adyen contact to set up these permissions.',
      operationId: 'post-transfers-cancel',
      responses: {
        '200': {
          description:
            'No Content - look at the actual response code for the status of the request. ',
          headers: { 'Idempotency-Key': { $ref: '#/components/headers/Idempotency-Key' } },
          content: {
            'application/json': {
              examples: {
                'transfers-cancel': {
                  $ref: '#/components/examples/post-transfers-cancel-transfers-cancel-200',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': { schema: resolver(TransferServiceRestServiceErrorSchema) },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': { schema: resolver(TransferServiceRestServiceErrorSchema) },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          headers: { 'Idempotency-Key': { $ref: '#/components/headers/Idempotency-Key' } },
          content: {
            'application/json': { schema: resolver(TransferServiceRestServiceErrorSchema) },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': { schema: resolver(TransferServiceRestServiceErrorSchema) },
          },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
    validator('json', CancelTransfersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transfers/:id',
    describeRoute({
      tags: ['Transfers'],
      summary: 'Get a transfer',
      description: 'Returns the details of a specified transfer.',
      operationId: 'get-transfers-id',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(TransferDataSchema),
              examples: { success: { $ref: '#/components/examples/get-transfers-id-success-200' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': { schema: resolver(TransferServiceRestServiceErrorSchema) },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': { schema: resolver(TransferServiceRestServiceErrorSchema) },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': { schema: resolver(TransferServiceRestServiceErrorSchema) },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': { schema: resolver(TransferServiceRestServiceErrorSchema) },
          },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfers/:transferId/returns',
    describeRoute({
      tags: ['Transfers'],
      summary: 'Return a transfer',
      description:
        'Initiates the return of previously transferred funds without creating a new `transferId`.',
      operationId: 'post-transfers-transferId-returns',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          headers: { 'Idempotency-Key': { $ref: '#/components/headers/Idempotency-Key' } },
          content: {
            'application/json': {
              schema: resolver(ReturnTransferResponseSchema),
              examples: {
                'transfers-return': {
                  $ref: '#/components/examples/post-transfers-transferId-returns-transfers-return-200',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': { schema: resolver(TransferServiceRestServiceErrorSchema) },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': { schema: resolver(TransferServiceRestServiceErrorSchema) },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          headers: { 'Idempotency-Key': { $ref: '#/components/headers/Idempotency-Key' } },
          content: {
            'application/json': { schema: resolver(TransferServiceRestServiceErrorSchema) },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': { schema: resolver(TransferServiceRestServiceErrorSchema) },
          },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', v.object({ transferId: v.string() })),
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
    validator('json', ReturnTransferRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
