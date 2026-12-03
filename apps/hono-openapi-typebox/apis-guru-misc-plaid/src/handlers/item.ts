import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ItemAccessTokenInvalidateRequestSchema,
  ItemAccessTokenInvalidateResponseSchema,
  ItemActivityListRequestSchema,
  ItemActivityListResponseSchema,
  ItemApplicationListRequestSchema,
  ItemApplicationListResponseSchema,
  ItemApplicationScopesUpdateRequestSchema,
  ItemApplicationScopesUpdateResponseSchema,
  ItemGetRequestSchema,
  ItemGetResponseSchema,
  ItemImportRequestSchema,
  ItemImportResponseSchema,
  ItemPublicTokenCreateRequestSchema,
  ItemPublicTokenCreateResponseSchema,
  ItemPublicTokenExchangeRequestSchema,
  ItemPublicTokenExchangeResponseSchema,
  ItemRemoveRequestSchema,
  ItemRemoveResponseSchema,
  ItemWebhookUpdateRequestSchema,
  ItemWebhookUpdateResponseSchema,
  PlaidErrorSchema,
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
    '/item/access_token/invalidate',
    describeRoute({
      description:
        'By default, the `access_token` associated with an Item does not expire and should be stored in a persistent, secure manner.\n\nYou can use the `/item/access_token/invalidate` endpoint to rotate the `access_token` associated with an Item. The endpoint returns a new `access_token` and immediately invalidates the previous `access_token`.\n',
      externalDocs: { url: '/api/tokens/#itemaccess_tokeninvalidate' },
      operationId: 'itemAccessTokenInvalidate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    new_access_token: 'access-sandbox-8ab976e6-64bc-4b38-98f7-731e7a349970',
                    request_id: 'm8MDnv9okwxFNBV',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ItemAccessTokenInvalidateResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Invalidate access_token',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(ItemAccessTokenInvalidateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/item/activity/list',
    describeRoute({
      description: 'List a historical log of user consent events',
      operationId: 'itemActivityList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': { value: { activities: [], request_id: 'm8MDnv9okwxFNBV' } },
              },
              schema: resolver(toStandardSchemaV1(ItemActivityListResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response.',
        },
      },
      summary: 'List a historical log of user consent events',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(ItemActivityListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/item/application/list',
    describeRoute({
      description: 'List a user’s connected applications',
      operationId: 'itemApplicationList',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ItemApplicationListResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response.',
        },
      },
      summary: 'List a user’s connected applications',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(ItemApplicationListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/item/application/scopes/update',
    describeRoute({
      description:
        'Enable consumers to update product access on selected accounts for an application.',
      operationId: 'itemApplicationScopesUpdate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ItemApplicationScopesUpdateResponseSchema)),
            },
          },
          description: 'success',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response.',
        },
      },
      summary: 'Update the scopes of access for a particular application',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(ItemApplicationScopesUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/item/get',
    describeRoute({
      description: 'Returns information about the status of an Item.',
      externalDocs: { url: '/api/items/#itemget' },
      operationId: 'itemGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    item: {
                      available_products: ['balance', 'auth'],
                      billed_products: ['identity', 'transactions'],
                      consent_expiration_time: null,
                      error: null,
                      institution_id: 'ins_109508',
                      item_id: 'Ed6bjNrDLJfGvZWwnkQlfxwoNz54B5C97ejBr',
                      update_type: 'background',
                      webhook: 'https://plaid.com/example/hook',
                    },
                    request_id: 'm8MDnv9okwxFNBV',
                    status: {
                      last_webhook: {
                        code_sent: 'DEFAULT_UPDATE',
                        sent_at: '2019-02-15T15:53:00Z',
                      },
                      transactions: {
                        last_failed_update: '2019-01-22T04:32:00Z',
                        last_successful_update: '2019-02-15T15:52:39Z',
                      },
                    },
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ItemGetResponseSchema)),
            },
          },
          description: 'success',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response.',
        },
      },
      summary: 'Retrieve an Item',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(ItemGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/item/import',
    describeRoute({
      description:
        '`/item/import` creates an Item via your Plaid Exchange Integration and returns an `access_token`. As part of an `/item/import` request, you will include a User ID (`user_auth.user_id`) and Authentication Token (`user_auth.auth_token`) that enable data aggregation through your Plaid Exchange API endpoints. These authentication principals are to be chosen by you.\n\nUpon creating an Item via `/item/import`, Plaid will automatically begin an extraction of that Item through the Plaid Exchange infrastructure you have already integrated. This will automatically generate the Plaid native account ID for the account the user will switch their direct deposit to (`target_account_id`).',
      operationId: 'itemImport',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    access_token: 'access-sandbox-99ace160-3cf7-4e51-a083-403633425815',
                    request_id: 'ewIBAn6RZirsk4W',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ItemImportResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Import Item',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(ItemImportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/item/public_token/create',
    describeRoute({
      description:
        'Note: As of July 2020, the `/item/public_token/create` endpoint is deprecated. Instead, use `/link/token/create` with an `access_token` to create a Link token for use with [update mode](https://plaid.com/docs/link/update-mode).\n\nIf you need your user to take action to restore or resolve an error associated with an Item, generate a public token with the `/item/public_token/create` endpoint and then initialize Link with that `public_token`.\n\nA `public_token` is one-time use and expires after 30 minutes. You use a `public_token` to initialize Link in [update mode](https://plaid.com/docs/link/update-mode) for a particular Item. You can generate a `public_token` for an Item even if you did not use Link to create the Item originally.\n\nThe `/item/public_token/create` endpoint is **not** used to create your initial `public_token`. If you have not already received an `access_token` for a specific Item, use Link to obtain your `public_token` instead. See the [Quickstart](https://plaid.com/docs/quickstart) for more information.',
      externalDocs: { url: '/api/tokens/#itempublic_tokencreate' },
      operationId: 'itemCreatePublicToken',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    public_token: 'public-sandbox-b0e2c4ee-a763-4df5-bfe9-46a46bce993d',
                    request_id: 'Aim3b',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ItemPublicTokenCreateResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create public token',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(ItemPublicTokenCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/item/public_token/exchange',
    describeRoute({
      description:
        'Exchange a Link `public_token` for an API `access_token`. Link hands off the `public_token` client-side via the `onSuccess` callback once a user has successfully created an Item. The `public_token` is ephemeral and expires after 30 minutes. An `access_token` does not expire, but can be revoked by calling `/item/remove`.\n\nThe response also includes an `item_id` that should be stored with the `access_token`. The `item_id` is used to identify an Item in a webhook. The `item_id` can also be retrieved by making an `/item/get` request.',
      externalDocs: { url: '/api/tokens/#itempublic_tokenexchange' },
      operationId: 'itemPublicTokenExchange',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    access_token: 'access-sandbox-de3ce8ef-33f8-452c-a685-8671031fc0f6',
                    item_id: 'M5eVJqLnv3tbzdngLDp9FL5OlDNxlNhlE55op',
                    request_id: 'Aim3b',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ItemPublicTokenExchangeResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Exchange public token for an access token',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(ItemPublicTokenExchangeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/item/remove',
    describeRoute({
      description:
        "The `/item/remove` endpoint allows you to remove an Item. Once removed, the `access_token`, as well as any processor tokens or bank account tokens associated with the Item, is no longer valid and cannot be used to access any data that was associated with the Item.\n\nNote that in the Development environment, issuing an `/item/remove`  request will not decrement your live credential count. To increase your credential account in Development, contact Support.\n\nAlso note that for certain OAuth-based institutions, an Item removed via `/item/remove` may still show as an active connection in the institution's OAuth permission manager.\n\nAPI versions 2019-05-29 and earlier return a `removed` boolean as part of the response.",
      externalDocs: { url: '/api/items/#itemremove' },
      operationId: 'itemRemove',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { 'example-1': { value: { request_id: 'm8MDnv9okwxFNBV' } } },
              schema: resolver(toStandardSchemaV1(ItemRemoveResponseSchema)),
            },
          },
          description: 'success',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response.',
        },
      },
      summary: 'Remove an Item',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(ItemRemoveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/item/webhook/update',
    describeRoute({
      description:
        'The POST `/item/webhook/update` allows you to update the webhook URL associated with an Item. This request triggers a [`WEBHOOK_UPDATE_ACKNOWLEDGED`](https://plaid.com/docs/api/items/#webhook_update_acknowledged) webhook to the newly specified webhook URL.',
      externalDocs: { url: '/api/items/#itemwebhookupdate' },
      operationId: 'itemWebhookUpdate',
      responses: {
        '200': {
          content: {
            'application/json': {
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
                      consent_expiration_time: null,
                      error: null,
                      institution_id: 'ins_117650',
                      item_id: 'DWVAAPWq4RHGlEaNyGKRTAnPLaEmo8Cvq7na6',
                      update_type: 'background',
                      webhook: 'https://www.genericwebhookurl.com/webhook',
                    },
                    request_id: 'vYK11LNTfRoAMbj',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ItemWebhookUpdateResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update Webhook URL',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(ItemWebhookUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
