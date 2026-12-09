import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccountSchema,
  NewAccountSchema,
  TransactionSchema,
  AccessTokenSchema,
  ApplicationSchema,
  AspspSchema,
  NewBatchItemResponseSchema,
  ApiErrorSchema,
  BatchApproverSchema,
  AuthenticationDataSchema,
  BatchItemBankTransferSchema,
  BatchSchema,
  NewCardResponseSchema,
  NewCardSchema,
  CardSchema,
  DirectDebitSchema,
  MandateSchema,
  NewApiApplicationSchema,
  NewBatchResponseSchema,
  NewBatchSchema,
  NewPaymentRequestSchema,
  PayeeSchema,
  PaymentRequestResponseSchema,
  PaymentRequestSchema,
  PermissionSchema,
  UserSchema,
  BatchItemBankTransferMode1Schema,
  BatchItemBankTransferMode2Schema,
  AppCreatedSchema,
  BatchRequestSchema,
  BatchItemInternalTransferSchema,
  AliasSchema,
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

export const v1Handler = new Hono()
  .post(
    '/v1/apps/accesstokens',
    describeRoute({
      summary: 'Authenticate with the API',
      description:
        'This endpoint is needed to generate your access token. Access to the API is by Bearer Access Tokens. These are valid for 15 minutes. You can have multiple Access Tokens active at the same time if needed. See the [Guide to Authentication](/docs/authentication) for full details.',
      tags: ['Authentication'],
      operationId: 'authenticate',
      security: [],
      responses: {
        '201': {
          description: 'Access token created',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AccessTokenSchema)) },
          },
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(AuthenticationDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts',
    describeRoute({
      summary: 'List accounts',
      description:
        'This endpoint returns all the accounts on your Fire profile. Ordered by Alias ascending. Can be paginated. You will need to enable PERM_BUSINESS_GET_ACCOUNTS to use this endpoint.',
      tags: ['Accounts'],
      operationId: 'getAccounts',
      responses: {
        '200': {
          description: 'An array of account objects.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ accounts: Type.Optional(Type.Array(AccountSchema)) }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts',
    describeRoute({
      summary: 'Create a new Fire Account.',
      description:
        'This endpoint will create a new Fire account on your profile. You will need to enable PERM_BUSINESS_POST_ACCOUNTS to use this endpoint.\n\n**Please note there is a charge associated with creating a new account.**\n',
      tags: ['Accounts'],
      operationId: 'addAccount',
      responses: {
        '201': {
          description: 'The details of the new account',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AccountSchema)) } },
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(NewAccountSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:ican',
    describeRoute({
      summary: 'Get details of an account',
      description:
        'This endpoint will return an array of information about the account. You can retrieve the details of a Fire Account by its `ican`. You will need to enable PERM_BUSINESS_GET_ACCOUNT to use this endpoint.',
      tags: ['Accounts'],
      operationId: 'getAccountById',
      responses: {
        '200': {
          description: 'An account object.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AccountSchema)) } },
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ican: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({
                  description: 'The ican of the account to retrieve',
                  pattern: '^-?\\d+$',
                }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/cards',
    describeRoute({
      summary: 'List debit cards',
      description:
        'This endpoint returns a list of cards related to your Fire account. You will need to enable PERM_BUSINESS_GET_CARDS to use this endpoint.',
      tags: ['Debit Cards'],
      operationId: 'getListofCards',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ cards: Type.Optional(Type.Array(CardSchema)) })),
              ),
            },
          },
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/cards',
    describeRoute({
      summary: 'Create a new Fire debit card',
      description:
        'This endpoint allows you to create a debit card to be linked to your Fire account. You can create multiple debit cards which can be linked to your Fire accounts. You will need to enable PERM_BUSINESS_POST_CARDS to use this endpoint.',
      tags: ['Debit Cards'],
      operationId: 'createNewCard',
      responses: {
        '200': {
          description: 'Card created successfully',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NewCardResponseSchema)) },
          },
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(NewCardSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/me/cards/:cardId/transactions',
    describeRoute({
      summary: 'Get a list of debit card transactions',
      description:
        'This endpoint returns a list of cards transactions related to your Fire card. You will need to enable PERM_BUSINESS_GET_MY_CARD_TRANSACTIONS to use this endpoint.',
      tags: ['Debit Cards'],
      operationId: 'getListofCardTransactions',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      total: Type.Optional(
                        Type.Integer({
                          description: 'The total number of card transactions in the list.',
                          examples: [1],
                        }),
                      ),
                      dateRangeTo: Type.Optional(
                        Type.Integer({
                          description: 'milisecond timestamp of date range to value.',
                          examples: [1547744156603],
                        }),
                      ),
                      transactions: Type.Optional(Type.Array(TransactionSchema)),
                    }),
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          cardId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({
                  description: 'The cardid of the card to retrieve the associated transactions',
                  pattern: '^-?\\d+$',
                }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    description: 'The number of records to return',
                    pattern: '^-?\\d+$',
                  }),
                  (value) => BigInt(value) >= -9223372036854775808n,
                  () => 'must be >= -9223372036854775808',
                ),
                (value) => BigInt(value) <= 9223372036854775807n,
                () => 'must be <= 9223372036854775807',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    description: 'The page of records to return',
                    pattern: '^-?\\d+$',
                  }),
                  (value) => BigInt(value) >= -9223372036854775808n,
                  () => 'must be >= -9223372036854775808',
                ),
                (value) => BigInt(value) <= 9223372036854775807n,
                () => 'must be <= 9223372036854775807',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/me/cards/:cardId/block',
    describeRoute({
      summary: 'Block a Fire debit card',
      description:
        'This endpoint allows you to block a card on your Fire account. This updates the status of an existing card to block which prevents any transactions being carried out with that card. You will need to enable PERM_BUSINESS_POST_MY_CARD_BLOCK to use this endpoint.',
      tags: ['Debit Cards'],
      operationId: 'blockCard',
      responses: {
        '204': {
          description:
            'No body is returned - “Status 204 No Content” signifies the call was successful.',
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          cardId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({
                  description: 'The cardid of the card to block',
                  pattern: '^-?\\d+$',
                }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/me/cards/:cardId/unblock',
    describeRoute({
      summary: 'Unblock a Fire debit card',
      description:
        'This endpoint updates status of an existing card to unblock which means that transactions can be carried out with that card. You will need to enable PERM_BUSINESS_POST_MY_CARD_UNBLOCK to use this endpoint.',
      tags: ['Debit Cards'],
      operationId: 'unblockCard',
      responses: {
        '204': {
          description:
            'No body is returned - “Status 204 No Content” signifies the call was successful.',
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          cardId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({
                  description: 'The cardid of the card to unblock',
                  pattern: '^-?\\d+$',
                }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/paymentrequests',
    describeRoute({
      summary: 'Create a payment request',
      description:
        'This endpoint creates a new Open Banking Payment request. A code is returned that can be shared to your customers as a URL by any channel you wish. See our [Guide to Fire Open Payments](/docs/fire-open-payments) for more details. You will need to enable PERM_BUSINESS_POST_PAYMENT_REQUEST to use this endpoint. \n',
      tags: ['Open Banking'],
      operationId: 'newPaymentRequest',
      responses: {
        '201': {
          description: 'Payment Request created successfully',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaymentRequestResponseSchema)),
            },
          },
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(NewPaymentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/paymentrequests/:paymentRequestCode',
    describeRoute({
      summary: 'Get payment request details',
      description:
        'This endpoint will retrieve the details of an Open Banking Payment request. You will need to enable PERM_BUSINESS_GET_PAYMENT_REQUEST to use this endpoint.\n',
      tags: ['Open Banking'],
      operationId: 'getPaymentRequestDetails',
      responses: {
        '200': {
          description: 'The Payment Request details object',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PaymentRequestSchema)) },
          },
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          paymentRequestCode: Type.String({
            description: 'The unique 8-character code identifying the payment request.',
            examples: ['1234abcd'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/aspsps',
    describeRoute({
      summary: 'Get list of ASPSPs / Banks',
      description:
        'This endpoint will return all ASPSPs (Account Servicing Payment Service Provider) / banks available to you for open banking payments. The list can be filtered by currency. You will need to enable PERM_BUSINESS_GET_ASPSPS to use this endpoint.\n***This endpoint is only required if you intend to host the “Select ASPSP / bank” page yourself.***\n',
      tags: ['Open Banking'],
      operationId: 'getListOfAspsps',
      responses: {
        '200': {
          description: 'A list of ASPSPs the customers can use to pay a payment.\n',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(
                      Type.Integer({
                        description: 'The total number of ASPSPs in the list.',
                        examples: [10],
                      }),
                    ),
                    aspsps: Type.Optional(Type.Array(AspspSchema)),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ currency: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users',
    describeRoute({
      summary: 'List all users',
      description:
        'This endpoint will retrieve the details of all Fire users on your account. You will need to enable PERM_BUSINESS_GET_USERS to use this endpoint.',
      tags: ['Profile Management'],
      operationId: 'getUsers',
      responses: {
        '200': {
          description: 'List of all Users.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(UserSchema))) },
          },
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:userId',
    describeRoute({
      summary: 'Get the details of a user',
      description:
        'This endpoint will retrieve the details of a specific Fire user. You will need to enable PERM_BUSINESS_GET_USER to use this endpoint.',
      tags: ['Profile Management'],
      operationId: 'getUser',
      responses: {
        '200': {
          description: 'Unique information about a User.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({
                  description: 'Lists a specific User',
                  examples: ['14059'],
                  pattern: '^-?\\d+$',
                }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps',
    describeRoute({
      summary: 'List all API applications',
      description:
        'This endpoint returns a list of API applications created under your Fire account. You will need to enable PERM_BUSINESS_GET_APPS to use this endpoint.',
      tags: ['API and Webhooks'],
      operationId: 'getApiApplications',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ applications: Type.Optional(Type.Array(ApplicationSchema)) }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/apps',
    describeRoute({
      summary: 'Create an API Application',
      description:
        'This endpoint will create a new API Application on your Fire account with your chosen specified permissions. Please note that if there is no batch approval permissions included, the approval fields must be set to null. You will need to enable PERM_BUSINESS_POST_APPS to use this endpoint.',
      tags: ['API and Webhooks'],
      operationId: 'createApiApplication',
      responses: {
        '201': {
          description: 'API Application created successfully',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppCreatedSchema)) },
          },
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(NewApiApplicationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:applicationId/permissions',
    describeRoute({
      summary: 'List all permissions for an API application',
      description:
        'This endpoint will return all permissions you selected for a specific API application on your Fire account. You will need to enable PERM_BUSINESS_GET_APP_PERMISSIONS to use this endpoint.',
      tags: ['API and Webhooks'],
      operationId: 'getPermissions',
      responses: {
        '200': {
          description: 'An array of permission objects.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ permissions: Type.Optional(Type.Array(PermissionSchema)) }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          applicationId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({
                  description:
                    'The number associated with the app to retrieve the associated permissions',
                  pattern: '^-?\\d+$',
                }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/permissions',
    describeRoute({
      summary: 'List all permissions for API applications',
      description:
        'This endpoint will list all permissions available for any API application you have created on your Fire account. You will need to enable PERM_BUSINESS_GET_APPS_PERMISSIONS to use this endpoint.',
      tags: ['API and Webhooks'],
      operationId: 'getAllPermissions',
      responses: {
        '200': {
          description: 'An array of permission objects.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ permissions: Type.Optional(Type.Array(PermissionSchema)) }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payees',
    describeRoute({
      summary: 'List payees',
      description:
        'This endpoint will return all payees on your account. You will need to enable PERM_BUSINESS_GET_FUNDING_SOURCES to use this endpoint.\n',
      tags: ['Payees'],
      operationId: 'getPayees',
      responses: {
        '200': {
          description: 'An array of Payees',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(
                      Type.Integer({
                        description: 'The total number of payees in the list.',
                        examples: [1],
                      }),
                    ),
                    fundingSources: Type.Optional(Type.Array(PayeeSchema)),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    description: 'The number of records to return. Defaults to 10 - max is 200.',
                    pattern: '^-?\\d+$',
                  }),
                  (value) => BigInt(value) >= -9223372036854775808n,
                  () => 'must be >= -9223372036854775808',
                ),
                (value) => BigInt(value) <= 9223372036854775807n,
                () => 'must be <= 9223372036854775807',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    description:
                      'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
                    pattern: '^-?\\d+$',
                  }),
                  (value) => BigInt(value) >= -9223372036854775808n,
                  () => 'must be >= -9223372036854775808',
                ),
                (value) => BigInt(value) <= 9223372036854775807n,
                () => 'must be <= 9223372036854775807',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payees/:payeeId',
    describeRoute({
      summary: 'Get details of a payee',
      description:
        'This endpoint will retrieve the details of a specific payee. You will need to enable PERM_BUSINESS_GET_FUNDING_SOURCE to use this endpoint.\n',
      tags: ['Payees'],
      operationId: 'getPayeeDetails',
      responses: {
        '200': {
          description: 'An array of payee information',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PayeeSchema)) } },
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          payeeId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({
                  description: 'The unique ID of the payee.',
                  examples: ['346748'],
                  pattern: '^-?\\d+$',
                }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payees/:payeeId/transactions',
    describeRoute({
      summary: 'List transaction for a payee account',
      description:
        'This endpoint retrieves the list of transactions and transaction information associated with a payee. You will need to enable PERM_BUSINESS_GET_FUNDING_SOURCE_TRANSACTIONS to use this endpoint.\n',
      tags: ['Payees'],
      operationId: 'getPayeeTransactions',
      responses: {
        '200': {
          description: 'An array of payee transaction information',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(
                      Type.Integer({
                        description: 'The total number of card transactions in the list.',
                        examples: [1],
                      }),
                    ),
                    dateRangeTo: Type.Optional(
                      Type.Integer({
                        description: 'milisecond timestamp of date range to value.',
                        examples: [1547744156603],
                      }),
                    ),
                    transactions: Type.Optional(Type.Array(TransactionSchema)),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          payeeId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({
                  description: 'The unique ID of the payee.',
                  examples: ['346748'],
                  pattern: '^-?\\d+$',
                }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/directdebits',
    describeRoute({
      summary: 'List all direct debits',
      description:
        'This endpoint will retrieve all direct debit payments associated with a direct debit mandate. You will need to enable PERM_BUSINESS_GET_DIRECT_DEBITS to use this endpoint.\n',
      tags: ['Direct Debits'],
      operationId: 'getDirectDebitsForMandateUuid',
      responses: {
        '200': {
          description: 'Retrieve all direct debit payments associated with a direct debit mandate.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(
                      Type.Integer({ description: 'Number of direct debits found', examples: [1] }),
                    ),
                    directdebits: Type.Optional(Type.Array(DirectDebitSchema)),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ mandateUuid: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/directdebits/:directDebitUuid',
    describeRoute({
      summary: 'Get the details of a direct debit',
      description:
        'This endpoint will retrieve all details of a single direct debit collection/payment, whether successful or not. You will need to enable PERM_BUSINESS_GET_DIRECT_DEBIT to use this endpoint.\n',
      tags: ['Direct Debits'],
      operationId: 'getDirectDebitByUuid',
      responses: {
        '200': {
          description: 'Retrieve all details of a single direct debit collection/payment',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DirectDebitSchema)) },
          },
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          directDebitUuid: Type.String({
            description: 'The uuid of the direct debit to retrieve.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/directdebits/:directDebitUuid/reject',
    describeRoute({
      summary: 'Reject a direct debit',
      description:
        'This endpoint allows you to reject a direct debit payment where the status is still set to RECEIVED. You will need to enable PERM_BUSINESS_POST_DIRECT_DEBIT_REJECT to use this endpoint.\n',
      tags: ['Direct Debits'],
      operationId: 'rejectDirectDebit',
      responses: {
        '204': { description: '204 no content' },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          directDebitUuid: Type.String({
            description: 'The uuid of the direct debit to retrieve.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/mandates',
    describeRoute({
      summary: 'List all direct debit mandates',
      description:
        'This endpoint will list all mandates on your Fire account. You will need to enable PERM_BUSINESS_GET_MANDATES to use this endpoint.\n',
      tags: ['Direct Debits'],
      operationId: 'getDirectDebitMandates',
      responses: {
        '200': {
          description: 'List all direct debit mandates.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(
                      Type.Integer({ description: 'Number of direct debits found', examples: [1] }),
                    ),
                    mandates: Type.Optional(Type.Array(MandateSchema)),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/mandates/:mandateUuid',
    describeRoute({
      summary: 'Get the details of a direct debit mandate',
      description:
        'This endpoint will allow you to retrieve all details for a direct debit mandate. You will need to enable PERM_BUSINESS_GET_MANDATE to use this endpoint.\n',
      tags: ['Direct Debits'],
      operationId: 'getMandate',
      responses: {
        '200': {
          description: 'Retrieve all details for a direct debit mandate.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(MandateSchema)) } },
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          mandateUuid: Type.String({
            description: 'The uuid of the mandate to retrieve.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/mandates/:mandateUuid',
    describeRoute({
      summary: 'Update direct debit mandate alias',
      description:
        'This endpoint allows you to update Direct Debit Mandate Alias. You will need to enable PERM_BUSINESS_PUT_MANDATE to use this endpoint.\n',
      tags: ['Direct Debits'],
      operationId: 'updateMandateAlias',
      responses: {
        '204': { description: '204 no content' },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          mandateUuid: Type.String({
            description: 'The uuid of the mandate to update.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AliasSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/mandates/:mandateUuid/cancel',
    describeRoute({
      summary: 'Cancel a direct debit mandate',
      description:
        'This endpoint allows you to cancel a direct debit mandate. You will need to enable PERM_BUSINESS_POST_MANDATE_CANCEL to use this endpoint.\n',
      tags: ['Direct Debits'],
      operationId: 'cancelMandateByUuid',
      responses: {
        '204': { description: '204 no content' },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          mandateUuid: Type.String({
            description: 'The uuid of the mandate to cancel.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/mandates/:mandateUuid/activate',
    describeRoute({
      summary: 'Activate a direct debit mandate',
      description:
        'This endpoint can only be used to activate a direct debit mandate when it is in the status REJECT_REQUESTED (even if the account has direct debits disabled). This action will also enable the account for direct debits if it was previously set to be disabled. You will need to enable PERM_BUSINESS_POST_MANDATE_ACTIVATE to use this endpoint.\n',
      tags: ['Direct Debits'],
      operationId: 'activateMandate',
      responses: {
        '204': { description: '204 no content' },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          mandateUuid: Type.String({
            description: 'The uuid of the mandate to activate.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches',
    describeRoute({
      summary: 'List all batches',
      description:
        'This endpoint will return a list of batches with the specified types and statuses. You will need to enable PERM_BUSINESS_GET_BATCHES to use this endpoint.\n',
      tags: ['Batch Payments'],
      operationId: 'getBatches',
      responses: {
        '200': {
          description: 'List all batches.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(
                      Type.Integer({
                        description: 'total number of batches returned',
                        examples: [1],
                      }),
                    ),
                    batchRequests: Type.Optional(Type.Array(BatchRequestSchema)),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          batchTypes: Type.Optional(
            Type.Union(
              [
                Type.Literal('INTERNAL_TRANSFER'),
                Type.Literal('BANK_TRANSFER'),
                Type.Literal('INTERNATIONAL_TRANSFER'),
                Type.Literal('NEW_PAYEE'),
              ],
              {
                description: 'The type of the batch. Can be one of the listed enums.',
                examples: ['INTERNAL_TRANSFER'],
              },
            ),
          ),
          orderBy: Type.Optional(
            Type.Literal('DATE', {
              description: 'You can order the batches by date. No other options at this time',
              examples: ['DATE'],
            }),
          ),
          order: Type.Optional(
            Type.Union([Type.Literal('DESC'), Type.Literal('ASC')], {
              description: 'You can order the batches by ascending or descending order.',
              examples: ['DESC'],
            }),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    description:
                      'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
                    examples: ['0'],
                    pattern: '^-?\\d+$',
                  }),
                  (value) => BigInt(value) >= -9223372036854775808n,
                  () => 'must be >= -9223372036854775808',
                ),
                (value) => BigInt(value) <= 9223372036854775807n,
                () => 'must be <= 9223372036854775807',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    description: 'The number of records to return. Defaults to 10 - max is 200.',
                    examples: ['10'],
                    pattern: '^-?\\d+$',
                  }),
                  (value) => BigInt(value) >= -9223372036854775808n,
                  () => 'must be >= -9223372036854775808',
                ),
                (value) => BigInt(value) <= 9223372036854775807n,
                () => 'must be <= 9223372036854775807',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/batches',
    describeRoute({
      summary: 'Create a new batch',
      description:
        'This endpoint will create a new batch. This opens a new batch container to hold specific transaction types in a certain currency. You will need to enable PERM_BUSINESS_POST_BATCHES to use this endpoint.\n',
      tags: ['Batch Payments'],
      operationId: 'createBatchPayment',
      responses: {
        '200': {
          description: 'Batch created successfully',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NewBatchResponseSchema)) },
          },
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(NewBatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches/:batchUuid/internaltransfers',
    describeRoute({
      summary: 'List items for an internal transfer batch',
      description:
        'This endpoint returns a paginated list of items in the specified batch. You will need to enable PERM_BUSINESS_GET_BATCH_INTERNALTRANSFERS to use this endpoint.',
      tags: ['Batch Payments'],
      operationId: 'getItemsBatchInternalTrasnfer',
      responses: {
        '200': {
          description:
            'A fire.com list object of Batch Items (Internal transfers or Bank transfers).',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(
                      Type.Integer({
                        description: 'total number of batches returned',
                        examples: [1],
                      }),
                    ),
                    items: Type.Optional(Type.Array(BatchItemInternalTransferSchema)),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          batchUuid: Type.String({
            description: 'The uuid of the batch.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    description:
                      'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
                    examples: ['0'],
                    pattern: '^-?\\d+$',
                  }),
                  (value) => BigInt(value) >= -9223372036854775808n,
                  () => 'must be >= -9223372036854775808',
                ),
                (value) => BigInt(value) <= 9223372036854775807n,
                () => 'must be <= 9223372036854775807',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    description: 'The number of records to return. Defaults to 10 - max is 200.',
                    examples: ['10'],
                    pattern: '^-?\\d+$',
                  }),
                  (value) => BigInt(value) >= -9223372036854775808n,
                  () => 'must be >= -9223372036854775808',
                ),
                (value) => BigInt(value) <= 9223372036854775807n,
                () => 'must be <= 9223372036854775807',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/batches/:batchUuid/internaltransfers',
    describeRoute({
      summary: 'Add an internal transfer to a Batch',
      description:
        'This endpoint will add an internal transfer payment to an existing batch. Simply specify the source account, destination account, amount and a reference. You will need to enable PERM_BUSINESS_POST_BATCH_INTERNALTRANSFERS to use this endpoint.',
      tags: ['Batch Payments'],
      operationId: 'addInternalTransferBatchPayment',
      responses: {
        '200': {
          description:
            'Batch payment added successfully. Note* Please use batchUuid when submitting a batch, not batchItemUuid.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(NewBatchItemResponseSchema)),
            },
          },
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          batchUuid: Type.String({
            description: 'The uuid of the batch.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          icanFrom: Type.Optional(
            Type.Integer({
              description: 'The account ID for the fire.com account the funds are taken from',
              examples: [2001],
            }),
          ),
          icanTo: Type.Optional(
            Type.Integer({
              description: 'The account ID for the fire.com account the funds are directed to',
              examples: [3221],
            }),
          ),
          amount: Type.Optional(
            Type.Integer({
              description:
                'The amount of funds to be transferred. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
              examples: [10000],
            }),
          ),
          ref: Type.Optional(
            Type.String({
              description: 'The reference on the transaction',
              examples: ['Moving funds to Operating Account'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches/:batchUuid/banktransfers',
    describeRoute({
      summary: 'List items for a bank transfer batch',
      description:
        'This endpoint returns a paginated list of items in the specified batch. You will need to enable PERM_BUSINESS_GET_BATCH_BANKTRANSFERS to use this endpoint.',
      tags: ['Batch Payments'],
      operationId: 'getItemsBatchBankTransfer',
      responses: {
        '200': {
          description:
            'A fire.com list object of Batch Items (Internal transfers or Bank transfers).',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(
                      Type.Integer({
                        description: 'total number of batches returned',
                        examples: [1],
                      }),
                    ),
                    items: Type.Optional(Type.Array(BatchItemBankTransferSchema)),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          batchUuid: Type.String({
            description: 'The uuid of the batch.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    description:
                      'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
                    examples: ['0'],
                    pattern: '^-?\\d+$',
                  }),
                  (value) => BigInt(value) >= -9223372036854775808n,
                  () => 'must be >= -9223372036854775808',
                ),
                (value) => BigInt(value) <= 9223372036854775807n,
                () => 'must be <= 9223372036854775807',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    description: 'The number of records to return. Defaults to 10 - max is 200.',
                    examples: ['10'],
                    pattern: '^-?\\d+$',
                  }),
                  (value) => BigInt(value) >= -9223372036854775808n,
                  () => 'must be >= -9223372036854775808',
                ),
                (value) => BigInt(value) <= 9223372036854775807n,
                () => 'must be <= 9223372036854775807',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/batches/:batchUuid/banktransfers',
    describeRoute({
      summary: 'Add a bank transfer to a batch',
      description:
        'This endpoint will add a new bank transfer payment to a batch. There are two ways to process bank transfers - by Payee ID (**Mode 1**) or by Payee Account Details (**Mode 2**).\n\n**Mode 1:** Use the payee IDs of existing approved payees set up against your account. These batches can be approved in the normal manner.\n\n**Mode 2:** Use the account details of the payee. In the event that these details correspond to an existing approved payee, the batch can be approved as normal. If the account details are new, a batch of New Payees will automatically be created. This batch will need to be approved before the Payment batch can be approved. These payees will then exist as approved payees for future batches.\nYou will need to enable PERM_BUSINESS_POST_BATCH_BANKTRANSFERS to use this endpoint.\n',
      tags: ['Batch Payments'],
      operationId: 'addBankTransferBatchPayment',
      responses: {
        '200': {
          description:
            'Batch payment added successfully. **Note*** Please use batchUuid when submitting a batch, not batchItemUuid.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(NewBatchItemResponseSchema)),
            },
          },
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          batchUuid: Type.String({
            description: 'The uuid of the batch.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([BatchItemBankTransferMode1Schema, BatchItemBankTransferMode2Schema]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/batches/:batchUuid/internaltransfers/:itemUuid',
    describeRoute({
      summary: 'Remove an internal transfer from a batch',
      description:
        'This endpoint will remove a Payment from the Batch (Internal Transfer). You can only remove payments before the batch is submitted for approval (while it is in the OPEN state). You will need to enable PERM_BUSINESS_DELETE_BATCH_INTERNALTRANSFERS to use this endpoint.',
      tags: ['Batch Payments'],
      operationId: 'deleteInternalTransferBatchPayment',
      responses: {
        '200': { description: 'Batch payment deleted successfully.' },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          batchUuid: Type.String({
            description: 'The uuid of the batch.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
          itemUuid: Type.String({
            description: 'The uuid of the item to remove.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/batches/:batchUuid/banktransfers/:itemUuid',
    describeRoute({
      summary: 'Remove a bank transfer from a batch',
      description:
        'This endpoint will remove a payment from the Batch (Bank Transfers). You can only remove payments before the batch is submitted for approval (while it is in the OPEN state). You will need to enable PERM_BUSINESS_DELETE_BATCH_BANKTRANSFERS to use this endpoint.',
      tags: ['Batch Payments'],
      operationId: 'deleteBankTransferBatchPayment',
      responses: {
        '200': { description: 'Batch payment deleted successfully.' },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          batchUuid: Type.String({
            description: 'The uuid of the batch.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
          itemUuid: Type.String({ description: 'The uuid of the item to remove.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches/:batchUuid',
    describeRoute({
      summary: 'Get the details of a batch',
      description:
        'This endpoint will return the details of the batch specified in the API endpoint - {batchUuid}. You will need to enable PERM_BUSINESS_GET_BATCH to use this endpoint.',
      tags: ['Batch Payments'],
      operationId: 'getDetailsSingleBatch',
      responses: {
        '200': {
          description:
            'Returns the details of the batch specified in the API endpoint - {batchUuid}.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(BatchSchema)) } },
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          batchUuid: Type.String({
            description: 'The uuid of the batch.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/batches/:batchUuid',
    describeRoute({
      summary: 'Submit a batch',
      description:
        'This endpoint allows you to submit a batch (for approval in the case of a **BANK_TRANSFER** or **INTERNATIONAL_TRANSFER**). If this is an **INTERNAL_TRANSFER** batch, the transfers are immediately queued for processing. If this is a **BANK_TRANSFER** or **INTERNATIONAL_TRANSFER** batch, this will trigger requests for approval to the firework mobile apps of authorised users. Once those users approve the batch, it is queued for processing.\n\nYou can only submit a batch while it is in the OPEN state. You will need to enable PERM_BUSINESS_PUT_BATCH to use this endpoint.\n',
      tags: ['Batch Payments'],
      operationId: 'submitBatch',
      responses: {
        '204': {
          description:
            'No body is returned - a HTTP 204 No Content response signifies the call was successful.',
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          batchUuid: Type.String({
            description: 'The uuid of the batch.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/batches/:batchUuid',
    describeRoute({
      summary: 'Cancel a batch',
      description:
        'This endpoint will cancel a batch from being processed. You can only cancel a batch before it is submitted for approval (while it is in the OPEN state). You will need to enable PERM_BUSINESS_DELETE_BATCH to use this endpoint.',
      tags: ['Batch Payments'],
      operationId: 'cancelBatchPayment',
      responses: {
        '200': { description: 'Batch payment deleted successfully.' },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          batchUuid: Type.String({
            description: 'The uuid of the batch.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches/:batchUuid/approvals',
    describeRoute({
      summary: 'List approvals for a batch',
      description:
        'This endpoint will return a list of the approvers for the selected batch. You will need to enable PERM_BUSINESS_GET_BATCH_APPROVALS to use this endpoint.',
      tags: ['Batch Payments'],
      operationId: 'getListofApproversForBatch',
      responses: {
        '200': {
          description: 'A list of approvers for this batch.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BatchApproverSchema)) },
          },
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          batchUuid: Type.String({
            description: 'The uuid of the batch.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
