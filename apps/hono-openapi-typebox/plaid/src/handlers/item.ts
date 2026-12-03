import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PlaidErrorSchema,
  ItemApplicationUnlinkRequestSchema,
  ItemApplicationUnlinkResponseSchema,
  ItemApplicationScopesUpdateRequestSchema,
  ItemApplicationScopesUpdateResponseSchema,
  ItemApplicationListRequestSchema,
  ItemApplicationListResponseSchema,
  ItemActivityListRequestSchema,
  ItemActivityListResponseSchema,
  ItemGetRequestSchema,
  ItemGetResponseSchema,
  ItemRemoveRequestSchema,
  ItemRemoveResponseSchema,
  ItemWebhookUpdateRequestSchema,
  ItemWebhookUpdateResponseSchema,
  ItemAccessTokenInvalidateRequestSchema,
  ItemAccessTokenInvalidateResponseSchema,
  ItemPublicTokenExchangeRequestSchema,
  ItemPublicTokenExchangeResponseSchema,
  ItemPublicTokenCreateRequestSchema,
  ItemPublicTokenCreateResponseSchema,
  ItemImportRequestSchema,
  ItemImportResponseSchema,
  ItemProductsTerminateRequestSchema,
  ItemProductsTerminateResponseSchema,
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

export const itemHandler = new Hono()
  .post(
    '/item/activity/list',
    describeRoute({
      tags: ['plaid'],
      summary: 'List a historical log of user consent events',
      operationId: 'itemActivityList',
      description: 'List a historical log of user consent events',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ItemActivityListResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    request_id: 'm8MDnv9okwxFNBV',
                    activities: [],
                    last_data_access_times: [],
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
    }),
    validator('json', toStandardSchemaV1(ItemActivityListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/item/application/list',
    describeRoute({
      tags: ['plaid'],
      summary: "List a user's connected applications",
      operationId: 'itemApplicationList',
      description: "List a user's connected applications",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ItemApplicationListResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    applications: [
                      {
                        application_id: 'c048eab9-a70a-42fe-94e9-35980d0a965c',
                        name: 'Big FinTech App',
                        display_name: 'Big FinTech',
                        logo_url: 'https://plaid.com/images/1',
                        application_url: 'https://bigfintechapp.com',
                        reason_for_access: 'to display your balances',
                        created_at: '2019-07-16T19:20:00Z',
                        scopes: {
                          product_access: {
                            account_balance_info: true,
                            account_routing_number: true,
                            transactions: false,
                          },
                          accounts: [
                            { unique_id: '4a94ed625e7c', authorized: true },
                            { unique_id: '6068084d3aab', authorized: false },
                          ],
                          new_accounts: true,
                        },
                      },
                    ],
                    disconnected_applications: [
                      {
                        application_id: 'd348deb9-a70a-67fe-52b9-35980d0a965c',
                        name: 'Another FinTech App',
                        display_name: 'Another FinTech',
                        logo_url: 'https://plaid.com/images/2',
                        application_url: 'https://anotherfintechapp.com',
                        reason_for_access: 'to display your balances',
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
          description: 'Error response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(ItemApplicationListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/item/application/unlink',
    describeRoute({
      tags: ['plaid'],
      summary: "Unlink a user's connected application",
      externalDocs: { url: 'none' },
      operationId: 'itemApplicationUnlink',
      description:
        "Unlink a user's connected application. On an unlink request, Plaid will immediately revoke the Application's access to the User's data.  The User will have to redo the OAuth authentication process in order to restore functionality.\n\nThis endpoint only removes ongoing data access permissions, therefore the User will need to reach out to the Application itself in order to disable and delete their account and delete any data that the Application already received (if the Application does not do so by default).\n\nThis endpoint should be called in real time as the User is unlinking an Application, and should not be batched in order to ensure that the change is reflected as soon as possible.",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ItemApplicationUnlinkResponseSchema)),
              examples: { 'example-1': { value: { request_id: 'm8MDnv9okwxFNBV' } } },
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
    }),
    validator('json', toStandardSchemaV1(ItemApplicationUnlinkRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/item/application/scopes/update',
    describeRoute({
      tags: ['plaid'],
      summary: 'Update the scopes of access for a particular application',
      operationId: 'itemApplicationScopesUpdate',
      description:
        'Enable consumers to update product access on selected accounts for an application.',
      responses: {
        '200': {
          description: 'success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ItemApplicationScopesUpdateResponseSchema)),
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
    }),
    validator('json', toStandardSchemaV1(ItemApplicationScopesUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/item/get',
    describeRoute({
      tags: ['plaid'],
      summary: 'Retrieve an Item',
      externalDocs: { url: '/api/items/#itemget' },
      operationId: 'itemGet',
      security: [{ clientId: [], secret: [], plaidVersion: [] }, { oauth2: ['item:read'] }],
      description: 'Returns information about the status of an Item.',
      responses: {
        '200': {
          description: 'success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ItemGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    item: {
                      created_at: '2019-01-22T04:32:00Z',
                      available_products: ['balance', 'auth'],
                      billed_products: ['identity', 'transactions'],
                      products: ['identity', 'transactions'],
                      error: null,
                      institution_id: 'ins_109508',
                      institution_name: 'First Platypus Bank',
                      item_id: 'Ed6bjNrDLJfGvZWwnkQlfxwoNz54B5C97ejBr',
                      update_type: 'background',
                      webhook: 'https://plaid.com/example/hook',
                      auth_method: null,
                      consented_products: ['identity', 'transactions'],
                      consented_data_scopes: [
                        'account_balance_info',
                        'contact_info',
                        'transactions',
                      ],
                      consented_use_cases: [
                        'Verify your account',
                        'Track and manage your finances',
                      ],
                      consent_expiration_time: '2024-03-16T15:53:00Z',
                    },
                    status: {
                      transactions: {
                        last_successful_update: '2019-02-15T15:52:39Z',
                        last_failed_update: '2019-01-22T04:32:00Z',
                      },
                      last_webhook: {
                        sent_at: '2019-02-15T15:53:00Z',
                        code_sent: 'DEFAULT_UPDATE',
                      },
                    },
                    request_id: 'm8MDnv9okwxFNBV',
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
    }),
    validator('json', toStandardSchemaV1(ItemGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/item/remove',
    describeRoute({
      tags: ['plaid'],
      summary: 'Remove an Item',
      externalDocs: { url: '/api/items/#itemremove' },
      operationId: 'itemRemove',
      description:
        "The `/item/remove` endpoint allows you to remove an Item. Once removed, the `access_token`, as well as any processor tokens or bank account tokens associated with the Item, is no longer valid and cannot be used to access any data that was associated with the Item.\n\nCalling `/item/remove` is a recommended best practice when offboarding users or if a user chooses to disconnect an account linked via Plaid. For subscription products, such as Transactions, Liabilities, and Investments, calling `/item/remove` is required to end subscription billing for the Item, unless the end user revoked permission (e.g. via [https://my.plaid.com/](https://my.plaid.com/)). For more details, see [Subscription fee model](https://plaid.com/docs/account/billing/#subscription-fee).\n\nOn a Trial plan, calling `/item/remove` does not impact the number of remaining Trial Items (bank connections) you have available.\n\nRemoving an Item does not affect any Asset Reports or Audit Copies you have already created, which will remain accessible until you remove access to them specifically using the `/asset_report/remove` endpoint.\n\nAlso note that for certain OAuth-based institutions, an Item removed via `/item/remove` may still show as an active connection in the institution's OAuth permission manager.\n\nAPI versions 2019-05-29 and earlier return a `removed` boolean as part of the response.",
      responses: {
        '200': {
          description: 'success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ItemRemoveResponseSchema)),
              examples: { 'example-1': { value: { request_id: 'm8MDnv9okwxFNBV' } } },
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
    }),
    validator('json', toStandardSchemaV1(ItemRemoveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/item/products/terminate',
    describeRoute({
      tags: ['plaid'],
      summary: 'Terminate products for an Item',
      externalDocs: { url: '/api/items/#itemproductsterminate' },
      operationId: 'itemProductsTerminate',
      description:
        "The `/item/products/terminate` endpoint allows you to terminate an Item. Once terminated, the `access_token` associated with the Item is no longer valid, billing for the Item's products is ended, and relevant webhooks are fired.\n\n`/item/products/terminate` is the recommended way to offboard users or disconnect accounts linked via Plaid.",
      responses: {
        '200': {
          description: 'success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ItemProductsTerminateResponseSchema)),
              examples: { 'example-1': { value: { request_id: 'm8MDnv9okwxFNBV' } } },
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
    }),
    validator('json', toStandardSchemaV1(ItemProductsTerminateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/item/webhook/update',
    describeRoute({
      tags: ['plaid'],
      summary: 'Update Webhook URL',
      externalDocs: { url: '/api/items/#itemwebhookupdate' },
      operationId: 'itemWebhookUpdate',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ItemWebhookUpdateResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    item: {
                      available_products: [
                        'balance',
                        'identity',
                        'payment_initiation',
                        'transactions',
                      ],
                      billed_products: ['assets', 'auth'],
                      products: ['assets', 'auth'],
                      consent_expiration_time: null,
                      error: null,
                      institution_id: 'ins_117650',
                      institution_name: 'Royal Bank of Plaid',
                      item_id: 'DWVAAPWq4RHGlEaNyGKRTAnPLaEmo8Cvq7na6',
                      update_type: 'background',
                      webhook: 'https://www.genericwebhookurl.com/webhook',
                      auth_method: 'INSTANT_AUTH',
                    },
                    request_id: 'vYK11LNTfRoAMbj',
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
        'The POST `/item/webhook/update` allows you to update the webhook URL associated with an Item. This request triggers a [`WEBHOOK_UPDATE_ACKNOWLEDGED`](https://plaid.com/docs/api/items/#webhook_update_acknowledged) webhook to the newly specified webhook URL.',
    }),
    validator('json', toStandardSchemaV1(ItemWebhookUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/item/access_token/invalidate',
    describeRoute({
      tags: ['plaid'],
      summary: 'Invalidate access_token',
      externalDocs: { url: '/api/items/#itemaccess_tokeninvalidate' },
      operationId: 'itemAccessTokenInvalidate',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ItemAccessTokenInvalidateResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    new_access_token: 'access-sandbox-8ab976e6-64bc-4b38-98f7-731e7a349970',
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
        'By default, the `access_token` associated with an Item does not expire and should be stored in a persistent, secure manner.\n\nYou can use the `/item/access_token/invalidate` endpoint to rotate the `access_token` associated with an Item. The endpoint returns a new `access_token` and immediately invalidates the previous `access_token`.\n',
    }),
    validator('json', toStandardSchemaV1(ItemAccessTokenInvalidateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/item/public_token/exchange',
    describeRoute({
      tags: ['plaid'],
      summary: 'Exchange public token for an access token',
      externalDocs: { url: '/api/items/#itempublic_tokenexchange' },
      operationId: 'itemPublicTokenExchange',
      security: [{ clientId: [], secret: [], plaidVersion: [] }, { oauth2: ['item:write'] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ItemPublicTokenExchangeResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    access_token: 'access-sandbox-de3ce8ef-33f8-452c-a685-8671031fc0f6',
                    item_id: 'M5eVJqLnv3tbzdngLDp9FL5OlDNxlNhlE55op',
                    request_id: 'Aim3b',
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
        'Exchange a Link `public_token` for an API `access_token`. Link hands off the `public_token` client-side via the `onSuccess` callback once a user has successfully created an Item. The `public_token` is ephemeral and expires after 30 minutes. An `access_token` does not expire, but can be revoked by calling `/item/remove`.\n\nThe response also includes an `item_id` that should be stored with the `access_token`. The `item_id` is used to identify an Item in a webhook. The `item_id` can also be retrieved by making an `/item/get` request.',
    }),
    validator('json', toStandardSchemaV1(ItemPublicTokenExchangeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/item/public_token/create',
    describeRoute({
      tags: ['plaid'],
      summary: '(Deprecated) Create public token',
      deprecated: true,
      externalDocs: { url: '/api/link/#itempublic_tokencreate' },
      operationId: 'itemCreatePublicToken',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ItemPublicTokenCreateResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    public_token: 'public-sandbox-b0e2c4ee-a763-4df5-bfe9-46a46bce993d',
                    request_id: 'Aim3b',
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
        'Note: As of July 2020, the `/item/public_token/create` endpoint is deprecated. Instead, use `/link/token/create` with an `access_token` to create a Link token for use with [update mode](https://plaid.com/docs/link/update-mode).\n\nIf you need your user to take action to restore or resolve an error associated with an Item, generate a public token with the `/item/public_token/create` endpoint and then initialize Link with that `public_token`.\n\nA `public_token` is one-time use and expires after 30 minutes. You use a `public_token` to initialize Link in [update mode](https://plaid.com/docs/link/update-mode) for a particular Item. You can generate a `public_token` for an Item even if you did not use Link to create the Item originally.\n\nThe `/item/public_token/create` endpoint is **not** used to create your initial `public_token`. If you have not already received an `access_token` for a specific Item, use Link to obtain your `public_token` instead. See the [Quickstart](https://plaid.com/docs/quickstart) for more information.',
    }),
    validator('json', toStandardSchemaV1(ItemPublicTokenCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/item/import',
    describeRoute({
      tags: ['plaid'],
      summary: 'Import Item',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ItemImportResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    access_token: 'access-sandbox-99ace160-3cf7-4e51-a083-403633425815',
                    request_id: 'ewIBAn6RZirsk4W',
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
      operationId: 'itemImport',
      description:
        '`/item/import` creates an Item for one of your customers and returns an `access_token`, which the other Permissions Manager endpoints take in place of a customer identifier. You supply your own identifier for the customer as `user_auth.user_id`.\n\nThe endpoint is idempotent and the `access_token` it returns is long-lived: repeated calls for the same `user_auth.user_id` return the same token.\n\nUpon creating an Item via `/item/import`, Plaid will automatically begin an extraction of that Item through the data provider API endpoints you have already integrated.',
    }),
    validator('json', toStandardSchemaV1(ItemImportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
