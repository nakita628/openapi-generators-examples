import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UserCreateRequestSchema,
  UserCreateResponseSchema,
  UserGetRequestSchema,
  UserGetResponseSchema,
  UserIdentityRemoveRequestSchema,
  UserIdentityRemoveResponseSchema,
  UserUpdateRequestSchema,
  UserUpdateResponseSchema,
  UserRemoveRequestSchema,
  UserRemoveResponseSchema,
  UserProductsTerminateRequestSchema,
  UserProductsTerminateResponseSchema,
  UserThirdPartyTokenCreateRequestSchema,
  UserThirdPartyTokenCreateResponseSchema,
  UserThirdPartyTokenRemoveRequestSchema,
  UserThirdPartyTokenRemoveResponseSchema,
  UserTransferLimitsGetRequestSchema,
  UserTransferLimitsGetResponseSchema,
  UserItemsGetRequestSchema,
  UserItemsGetResponseSchema,
  UserItemsAssociateRequestSchema,
  UserItemsAssociateResponseSchema,
  UserItemsRemoveRequestSchema,
  UserItemsRemoveResponseSchema,
  PlaidErrorSchema,
  UserTransactionsRefreshRequestSchema,
  UserTransactionsRefreshResponseSchema,
  UserFinancialDataRefreshRequestSchema,
  UserFinancialDataRefreshResponseSchema,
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

export const userHandler = new Hono()
  .post(
    '/user/transactions/refresh',
    describeRoute({
      tags: ['plaid'],
      summary: 'Refresh user items for Transactions bundle',
      externalDocs: { url: '/api/products/transactions/#usertransactionsrefresh' },
      operationId: 'userTransactionsRefresh',
      description:
        '`/user/transactions/refresh` is an optional endpoint that initiates an on-demand extraction to fetch the newest transactions for a User using the Transactions bundle.\nThis bundle refreshes only the Transactions product data.\nThis endpoint is for clients who use the Transactions Insights bundle and want to proactively update all linked Items under a user.\nThe refresh may succeed or fail on a per-Item basis. Use the `results` array in the response to understand the outcome for each Item.\n\nThis endpoint is distinct from `/transactions/refresh`, which triggers a refresh for a single Item. Use `/user/transactions/refresh` to target all Items for a user instead.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserTransactionsRefreshResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    request_id: '4zlKapIkTm8p5KM',
                    user_id: 'usr_8c3ZbDBYjaqUXZ',
                    results: [
                      { item_id: 'Fd7bjNrDLJfGvZWwnkQlfxwoNz54B5C97ejBr', product: 'TRANSACTIONS' },
                      {
                        item_id: 'AbCdEfGhIjKlMnOpQrStUvWxYz1234567890',
                        product: 'TRANSACTIONS',
                        error: {
                          error_type: 'ITEM_ERROR',
                          error_code: 'ITEM_LOGIN_REQUIRED',
                          error_message:
                            "the login details of this item have changed (credentials, MFA, or required user action) and a user login is required to update this information. use Link's update mode to restore the item to a good state",
                          display_message: null,
                          documentation_url:
                            'https://plaid.com/docs/errors/item/#item_login_required',
                        },
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(UserTransactionsRefreshRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/financial_data/refresh',
    describeRoute({
      tags: ['plaid'],
      summary: 'Refresh user items for Financial-Insights bundle',
      externalDocs: { url: '/api/products/transactions/#userfinancialdatarefresh' },
      operationId: 'userFinancialDataRefresh',
      description:
        '`/user/financial_data/refresh` is an optional endpoint that initiates an on-demand extraction to fetch the newest transactions for a User using the Financial Insights bundle.\nThis bundle refreshes the Transactions and Investments product data.\nThis endpoint is for clients who use the Financial Insights bundle and want to proactively update all linked Items under a user.\nThe refresh may succeed or fail on a per-Item basis. Use the `results` array in the response to understand the outcome for each Item.\n\nThis endpoint is distinct from `/transactions/refresh`, which triggers a refresh for a single Item. Use `/user/financial_data/refresh` to target all Items for a user instead.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserFinancialDataRefreshResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    request_id: '4zlKapIkTm8p5KM',
                    user_id: 'usr_8c3ZbDBYjaqUXZ',
                    results: [
                      { item_id: 'Fd7bjNrDLJfGvZWwnkQlfxwoNz54B5C97ejBr', product: 'TRANSACTIONS' },
                      {
                        item_id: 'AbCdEfGhIjKlMnOpQrStUvWxYz1234567890',
                        product: 'TRANSACTIONS',
                        error: {
                          error_type: 'ITEM_ERROR',
                          error_code: 'ITEM_LOGIN_REQUIRED',
                          error_message:
                            "the login details of this item have changed (credentials, MFA, or required user action) and a user login is required to update this information. use Link's update mode to restore the item to a good state",
                          display_message: null,
                          documentation_url:
                            'https://plaid.com/docs/errors/item/#item_login_required',
                        },
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(UserFinancialDataRefreshRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/create',
    describeRoute({
      tags: ['plaid'],
      summary: 'Create user',
      externalDocs: { url: '/api/users/#usercreate' },
      operationId: 'userCreate',
      security: [{ clientId: [], secret: [], plaidVersion: [] }, { oauth2: ['user:write'] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserCreateResponseSchema)),
              examples: {
                'example-1': { value: { user_id: 'usr_9nSp2KuZ2x4JDw', request_id: 'Aim3b' } },
                'example-2': {
                  value: {
                    user_token: 'user-sandbox-b0e2c4ee-a763-4df5-bfe9-46a46bce993d',
                    user_id: 'wz666MBjYWTp2PDzzggYhM6oWWmBb',
                    request_id: 'Aim3b',
                  },
                },
              },
            },
          },
        },
        '201': {
          description: 'Created',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserCreateResponseSchema)),
              examples: {
                'example-1': { value: { user_id: 'usr_9nSp2KuZ2x4JDw', request_id: 'Aim3b' } },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        "For Plaid products and flows that use the user object, `/user/create` provides you a single token to access all data associated with the user. You must call this endpoint before calling `/link/token/create` if you are using any of the following: Plaid Check, Income Verification, Multi-Item Link, or Plaid Protect (Identity). If you are using Plaid Protect Link session scoring, you do not need to call `/user/create` first; Plaid will resolve or create the user when `user.client_user_id` is provided in `/link/token/create`.\nFor customers who began using this endpoint on or after December 10, 2025, this endpoint takes a `client_user_id` and an `identity` object and will return a `user_id`. For customers who began using it before that date, the endpoint takes a `client_user_id` and a `consumer_report_user_identity` object and will return a `user_token` and `user_id`. For more details, see [New User APIs](https://plaid.com/docs/api/users/user-apis).\nIn order to create a Plaid Check Consumer Report for a user, or to use Payment Initiation, Variable Recurring Payments, or Virtual Accounts, the `identity` (new) or `consumer_report_user_identity` (legacy) object must be present. If it is not provided during the `/user/create` call, it can be added later by calling `/user/update`.\n\n\nWhen using Payment Initiation, Variable Recurring Payments, or Virtual Accounts, the `identity` object must contain a `name` and either an email address or a phone number.\n\n\nIn order to generate a Plaid Check Consumer Report, the following `identity` fields, at minimum, are required and must be non-empty: `name`, `date_of_birth`, `emails`, `phone_numbers`, and `addresses` (with at least one email, phone number, and address designated as `primary`). Plaid Check Consumer Reports can only be created for US-based users; the user's address country must be `US`. If creating a report for sharing with a GSE such as Fannie or Freddie, the user's full SSN must be provided via the `id_numbers` field. Providing at least a partial SSN is also strongly recommended for all use cases, since it improves the accuracy of matching user records during compliance processes such as file disclosure, dispute, or security freeze requests.\n\n\nWhen using Plaid Protect, it is highly recommended that you provide an `identity` object to better identify and block fraud across your Link sessions.\n\n\nPlaid will normalize identity fields before storing them and utilize the same identity across different user-based products.",
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'plaid-new-user-api-enabled': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UserCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/get',
    describeRoute({
      tags: ['plaid'],
      summary: 'Retrieve user identity and information',
      externalDocs: { url: '/api/users/#userget' },
      operationId: 'userGet',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    user_id: 'usr_8c6ZbDAYjacUXF',
                    client_user_id: 'uid_12345',
                    created_at: '2019-02-15T15:51:39Z',
                    updated_at: '2019-02-15T15:52:39Z',
                    request_id: 'm8MDnv9okwxFNBV',
                    identity: {
                      name: { given_name: 'Alice', family_name: 'Johnson' },
                      date_of_birth: '1988-07-22',
                      emails: [
                        { data: 'alice.johnson@example.com', primary: true },
                        { data: 'alice.j@workmail.com', primary: false },
                      ],
                      phone_numbers: [
                        { data: '+15551234567', primary: true },
                        { data: '+15559876543', primary: false },
                      ],
                      addresses: [
                        {
                          street_1: '123 Main St',
                          street_2: 'Apt 4B',
                          city: 'Anytown',
                          region: 'CA',
                          country: 'US',
                          postal_code: '90210',
                          primary: true,
                        },
                      ],
                      id_numbers: [{ value: '1234', type: 'us_ssn_last_4' }],
                    },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'Get user details using a `user_id`. This endpoint only supports users that were created on the new user API flow, without a `user_token`. For more details, see [New User APIs](https://plaid.com/docs/api/users/user-apis).',
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'plaid-new-user-api-enabled': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UserGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/identity/remove',
    describeRoute({
      tags: ['plaid'],
      summary: 'Remove user identity data',
      externalDocs: { url: '/api/users/#useridentityremove' },
      operationId: 'userIdentityRemove',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserIdentityRemoveResponseSchema)),
              examples: { 'example-1': { value: { request_id: 'Aim3b' } } },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'This endpoint allows customers to explicitly purge identity/PII data provided to Plaid for a given user. This is not exposed to customers by default, as it is meant for special scenarios or requests, but Plaid is obligated to enable customers to delete PII provided to us.',
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'plaid-new-user-api-enabled': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UserIdentityRemoveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/update',
    describeRoute({
      tags: ['plaid'],
      summary: 'Update user information',
      externalDocs: { url: '/api/users/#userupdate' },
      operationId: 'userUpdate',
      security: [{ clientId: [], secret: [], plaidVersion: [] }, { oauth2: ['user:write'] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserUpdateResponseSchema)),
              examples: { 'example-1': { value: { request_id: 'Aim3b' } } },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'This endpoint updates user information for an existing `user_id` or `user_token`. If an existing `user_id` or `user_token` is missing fields required for a given use case (e.g. creating a Consumer Report) use `/user/update` to add values for those fields.\n\nIdentity updates use merge semantics: provided fields overwrite existing ones; omitted fields remain unchanged.',
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'plaid-new-user-api-enabled': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UserUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/remove',
    describeRoute({
      tags: ['plaid'],
      summary: 'Remove user',
      externalDocs: { url: '/api/users/#userremove' },
      operationId: 'userRemove',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserRemoveResponseSchema)),
              examples: { 'example-1': { value: { request_id: 'Aim3b' } } },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        '`/user/remove` deletes a `user_id` or `user_token` and associated information, including any Items associated with the user.',
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'plaid-new-user-api-enabled': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UserRemoveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/products/terminate',
    describeRoute({
      tags: ['plaid'],
      summary: 'Terminate products for a user',
      externalDocs: { url: '/api/users/#userproductsterminate' },
      operationId: 'userProductsTerminate',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserProductsTerminateResponseSchema)),
              examples: { 'example-1': { value: { request_id: 'TxlxEcCmP9HTTT' } } },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'Terminates Financial Management, Plaid Protect, and Servicing products associated with a `user_id`. Use this endpoint when offboarding a user or ending their subscriptions. Item access tokens are not required.\n\nFor Financial Management products, including Transactions, Liabilities, and Investments, this endpoint removes each associated Item that contains one of these products. Removal makes the Item inaccessible, initiates deletion of its product data, and terminates its per-Item subscription billing. The entire Item is removed, including access to any other products on that Item. To connect the accounts again, the user must complete Link to create a new Item.\n\nIf the user has at least one associated Item and every associated Item contains a Financial Management product, this endpoint also removes the associated Plaid user. The removed `user_id` can no longer be used to access the user.\n\nFor Plaid Protect, this endpoint terminates Protect products. For Servicing, it cancels the subscription and preserves CRA Items and historical data for future report requests.\n\nTo learn how terminating products affects billing, see [Billing](https://plaid.com/docs/account/billing/#subscription-fee).',
    }),
    validator('json', toStandardSchemaV1(UserProductsTerminateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/transfer/limits/get',
    describeRoute({
      tags: ['plaid'],
      summary: "Retrieve a user's transfer limits",
      externalDocs: { url: '/api/users/#usertransferlimitsget' },
      description:
        "Retrieve the user's current Guaranteed ACH per-transaction limit and configured daily, weekly, and monthly ceilings. Amounts are returned as decimal strings in dollars with two decimal places and an ISO currency code. Access to this endpoint must be enabled for your client.",
      operationId: 'userTransferLimitsGet',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserTransferLimitsGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    guarantee_limits: {
                      transaction_limit: { value: '150.25', iso_currency_code: 'USD' },
                      daily_limit: { value: '5000.00', iso_currency_code: 'USD' },
                      weekly_limit: { value: '10000.00', iso_currency_code: 'USD' },
                      monthly_limit: null,
                    },
                    request_id: 'mdqfuVxeoza6mhu',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(UserTransferLimitsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/items/get',
    describeRoute({
      tags: ['plaid'],
      summary: 'Get Items associated with a User',
      externalDocs: { url: '/api/users/#useritemsget' },
      operationId: 'userItemsGet',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserItemsGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    items: [
                      {
                        available_products: ['balance', 'auth'],
                        billed_products: ['identity', 'transactions'],
                        products: ['identity', 'transactions'],
                        error: null,
                        institution_id: 'ins_109508',
                        institution_name: 'First Platypus Bank',
                        item_id: 'Ed6bjNrDLJfGvZWwnkQlfxwoNz54B5C97ejBr',
                        update_type: 'background',
                        webhook: 'https://plaid.com/example/hook',
                        consent_expiration_time: null,
                      },
                      {
                        available_products: [
                          'balance',
                          'identity',
                          'payment_initiation',
                          'transactions',
                        ],
                        billed_products: ['assets', 'auth'],
                        products: ['assets', 'auth'],
                        error: null,
                        institution_id: 'ins_109508',
                        institution_name: 'First Platypus Bank',
                        item_id: 'DWVAAPWq4RHGlEaNyGKRTAnPLaEmo8Cvq7na6',
                        update_type: 'background',
                        webhook: 'https://plaid.com/example/hook',
                        consent_expiration_time: null,
                      },
                    ],
                    request_id: 'm8MDnv9okwxFNBV',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'Returns Items associated with a `user_id`, along with their corresponding statuses. Plaid associates an Item with a User when it has been successfully connected within a Link session initialized with that `user_id`.',
    }),
    validator('json', toStandardSchemaV1(UserItemsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/items/associate',
    describeRoute({
      tags: ['plaid'],
      summary: 'Associate Items to a User',
      externalDocs: { url: '/api/users/#useritemsassociate' },
      operationId: 'userItemsAssociate',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserItemsAssociateResponseSchema)),
              examples: { 'example-1': { value: { request_id: 'm8MDnv9okwxFNBV' } } },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'Associates Items with a `user_id`. If an Item is already associated with a different `user_id`, calling this endpoint will disassociate it from that User and reassociate it with the target User instead. A single request can associate up to 100 Items.',
    }),
    validator('json', toStandardSchemaV1(UserItemsAssociateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/items/remove',
    describeRoute({
      tags: ['plaid'],
      summary: 'Remove Items from a User',
      externalDocs: { url: '/api/users/#useritemsremove' },
      operationId: 'userItemsRemove',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserItemsRemoveResponseSchema)),
              examples: { 'example-1': { value: { request_id: 'm8MDnv9okwxFNBV' } } },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        "Removes specific Items associated with a user. It is equivalent to calling `/item/remove` on each Item individually, but supports use cases (such as Plaid Check) where access tokens are not available. All specified Items must belong to the user or the entire operation fails. Similar to `/item/remove`, this deletes Item product data and terminates billing on the Item's products. Once removed, Items cannot be reconnected without going through Link again.\nThis endpoint is not intended to remove all data for a user, as it will only remove Items and no other data for the user. If the user has any user-based recurring subscription products (Financial Management, Plaid Protect, or CRA Servicing) and is deleting their account with your product, also call `/user/products/terminate` to end those subscriptions; per-Item billing is already terminated by this endpoint. For a user initiated data deletion request, see the [Consumer Service Center](https://plaid.com/check/consumer-service-center/) to revoke access to data.",
    }),
    validator('json', toStandardSchemaV1(UserItemsRemoveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/third_party_token/create',
    describeRoute({
      tags: ['plaid'],
      summary: 'Create a third-party user token',
      externalDocs: { url: '/api/users/#userthirdpartytokencreate' },
      operationId: 'userThirdPartyTokenCreate',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserThirdPartyTokenCreateResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    request_id: 'Aim3b',
                    third_party_user_token:
                      'third-party-user-sandbox-b0e2c4ee-a763-4df5-bfe9-46a46bce993d',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'This endpoint is used to create a third-party user token. This token can be shared with and used by a specified third-party client to access data associated with the user through supported endpoints.\n\nEnsure you store the `third_party_user_token` along with the `user_token` and `third_party_client_id`, as it is not possible to retrieve a previously created `third_party_user_token`.',
    }),
    validator('json', toStandardSchemaV1(UserThirdPartyTokenCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/third_party_token/remove',
    describeRoute({
      tags: ['plaid'],
      summary: 'Remove a third-party user token',
      externalDocs: { url: '/api/users/#userthirdpartytokenremove' },
      operationId: 'userThirdPartyTokenRemove',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserThirdPartyTokenRemoveResponseSchema)),
              examples: { 'example-1': { value: { request_id: 'Aim3b', removed: true } } },
            },
          },
        },
        default: {
          description: 'Error response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'This endpoint is used to delete a third-party user token. Once removed, the token can no longer be used to access data associated with the user.\n\nAny subsequent calls to retrieve information using the same third-party user token will result in an error stating the third-party user token does not exist.',
    }),
    validator('json', toStandardSchemaV1(UserThirdPartyTokenRemoveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
