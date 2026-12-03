import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              schema: resolver(toStandardSchemaV1(FindTransfersResponseSchema)),
              examples: { success: { $ref: '#/components/examples/get-transfers-success-200' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TransferServiceRestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TransferServiceRestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TransferServiceRestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TransferServiceRestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          balancePlatform: Type.Optional(Type.String()),
          accountHolderId: Type.Optional(Type.String()),
          balanceAccountId: Type.Optional(Type.String()),
          paymentInstrumentId: Type.Optional(Type.String()),
          reference: Type.Optional(Type.String()),
          category: Type.Optional(
            Type.Union([
              Type.Literal('bank'),
              Type.Literal('card'),
              Type.Literal('grants'),
              Type.Literal('interest'),
              Type.Literal('internal'),
              Type.Literal('issuedCard'),
              Type.Literal('migration'),
              Type.Literal('platformPayment'),
              Type.Literal('topUp'),
              Type.Literal('upgrade'),
            ]),
          ),
          createdSince: Type.String({ format: 'date-time' }),
          createdUntil: Type.String({ format: 'date-time' }),
          sortOrder: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
          cursor: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TransferSchema)) } },
        },
        '202': {
          description:
            'Accepted - The request has been accepted for processing, but has not been completed.',
          headers: { 'Idempotency-Key': { $ref: '#/components/headers/Idempotency-Key' } },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TransferSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TransferServiceRestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          headers: { 'Idempotency-Key': { $ref: '#/components/headers/Idempotency-Key' } },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TransferServiceRestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TransferServiceRestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(Type.String()),
          'www-authenticate': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(TransferInfoSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TransferServiceRestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          headers: { 'Idempotency-Key': { $ref: '#/components/headers/Idempotency-Key' } },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TransferServiceRestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TransferServiceRestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(Type.String()),
          'www-authenticate': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ApproveTransfersRequestSchema)),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(TransferServiceRestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TransferServiceRestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          headers: { 'Idempotency-Key': { $ref: '#/components/headers/Idempotency-Key' } },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TransferServiceRestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TransferServiceRestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(CancelTransfersRequestSchema)),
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
              schema: resolver(toStandardSchemaV1(TransferDataSchema)),
              examples: { success: { $ref: '#/components/examples/get-transfers-id-success-200' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TransferServiceRestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TransferServiceRestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TransferServiceRestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TransferServiceRestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(ReturnTransferResponseSchema)),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(TransferServiceRestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TransferServiceRestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          headers: { 'Idempotency-Key': { $ref: '#/components/headers/Idempotency-Key' } },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TransferServiceRestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TransferServiceRestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ transferId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(ReturnTransferRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
