import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AccessTokenSchema,
  ItemClipFilesListSchema,
  ItemDownloadableListSchema,
  ItemDownloadableRequestSchema,
  ItemListSchema,
  ItvBillingHistorySchema,
  ItvBillingHistoryRequestSchema,
  ItvCancelSubscriptionRequestSchema,
  ItvCardDetailsSchema,
  ItvChangeCardDetailsRequestSchema,
  ItvChangeEmailRequestSchema,
  ItvChangeMarketingRequestSchema,
  ItvCurrentSubscriptionSchema,
  ItvDeleteAccountRequestSchema,
  ItvEntitlementCurrentSchema,
  ItvEntitlementsHistorySchema,
  ItvFeatureFlagSchema,
  ItvGetCardDetailsRequestSchema,
  ItvGetDiscountResponseSchema,
  ItvGooglePaySubscriptionRequestSchema,
  ItvHadEntitlementSchema,
  ItvPinAuthRequestSchema,
  ItvPlansSchema,
  ItvProfileTokenSchema,
  ItvProfileTokenRequestSchema,
  ItvPurchaseSchema,
  ItvPurchaseRequestSchema,
  ItvPurchaseStrongRequestSchema,
  ItvPurchaseStrongResponseSchema,
  ItvPurchaseWithOfferRequestSchema,
  ItvPurchaseWithOfferResponseSchema,
  ItvRokuTransactionRequestSchema,
  ItvSubscriptionFullPriceRenewalSchema,
  ItvSubscriptionStateSchema,
  ItvSubscriptionStatusResponseSchema,
  ItvUpdateIntentStrongRequestSchema,
  ItvUpdateIntentStrongResponseSchema,
  ItvUpdatePaymentStrongRequestSchema,
  ItvUpdateProfileRequestSchema,
  ItvUpgradePlanRequestSchema,
  ItvVoucherSchema,
  ItvVoucherRequestSchema,
  PageSchema,
  RokuPlansSchema,
  ServiceErrorSchema,
} from '../components'

export const itvHandler = new Hono()
  .post(
    '/itv/billinghistory/:platform',
    describeRoute({
      description: 'Returns the list of billing records for specified payment platform.',
      operationId: 'getBillingHistory',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ItvBillingHistorySchema)),
            },
          },
          description: 'List of billing records.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ItvBillingHistoryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/itv/cards/:platform',
    describeRoute({
      description: 'Change payment card details.',
      operationId: 'changeCardDetails',
      responses: {
        '204': { description: 'OK' },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ItvChangeCardDetailsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/cards/:platform',
    describeRoute({
      description: 'Get payment card details.',
      operationId: 'getCardDetails',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ItvCardDetailsSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ItvGetCardDetailsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/changeemail',
    describeRoute({
      description:
        'Change email address related to account/profile.\n\nThe expected token scope is Settings.\n',
      operationId: 'changeEmail',
      responses: {
        '204': { description: 'OK' },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Settings'] }],
      tags: ['itv'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']),
                ),
              ),
            ),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ItvChangeEmailRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/changemarketing',
    describeRoute({
      description:
        'Change marketing preferences related to account/profile.\n\nThe expected token scope is Settings.\n',
      operationId: 'changeMarketing',
      responses: {
        '204': { description: 'OK' },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Settings'] }],
      tags: ['itv'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']),
                ),
              ),
            ),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ItvChangeMarketingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/deleteaccount',
    describeRoute({
      description:
        'Delete account in compliance with GDPR.\n\nThe expected token scope is Settings.\n',
      operationId: 'deleteAccount',
      responses: {
        '204': { description: 'OK' },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Settings'] }],
      tags: ['itv'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']),
                ),
              ),
            ),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ItvDeleteAccountRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/entitlements/current',
    describeRoute({
      description: 'Returns current entitlement.',
      operationId: 'getCurrentEntitlement',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ItvEntitlementCurrentSchema)),
            },
          },
          description: 'Current entitlement.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/entitlements/history',
    describeRoute({
      description: 'Returns the state of subscription for any payment platform.',
      operationId: 'getEntitlementsHistory',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ItvEntitlementsHistorySchema)),
            },
          },
          description: 'Details of current subscription.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/featureFlag/:feature',
    describeRoute({
      description:
        'Gets info whether or not a feature is enabled or disabled using a feature flag. Feature flags are set as a custom field within PM. It also supports custom feature flag data if needed. Such data can be return as well.',
      operationId: 'getFeatureFlag',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ItvFeatureFlagSchema)),
            },
          },
          description: 'Request succeeded.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      tags: ['itv'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ feature: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/googlepay/subscription',
    describeRoute({
      description: 'Get the list of recommended items under the active profile.',
      operationId: 'googlePaySubscription',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          description:
            'missing purchase token/subscription item in body, or subscription item undefined',
        },
        '401': { description: 'Invalid or missing grant' },
        '409': { description: 'Purchase token is already attached to a different user' },
        '415': { description: 'wrong content-type' },
        '500': { description: 'something bad has happened' },
      },
      security: [{ profileAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ItvGooglePaySubscriptionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/had/entitlements',
    describeRoute({
      description: 'Check whether the user has been previously entitled.',
      operationId: 'checkPreviousEntitlements',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ItvHadEntitlementSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/items/clips',
    describeRoute({
      description: 'Get the media clip files associated with items.\n',
      operationId: 'getItemsMediaClipFiles',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ItemClipFilesListSchema)),
            },
          },
          description: 'The item id with clip files',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      tags: ['content'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']),
                ),
              ),
            ),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ItemDownloadableRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/items/downloadable',
    describeRoute({
      description: 'Returns the details of an item with the specified id.',
      operationId: 'getItemDownloadables',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ItemDownloadableListSchema)),
            },
          },
          description: 'The item requested',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      tags: ['content'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']),
                ),
              ),
            ),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ItemDownloadableRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/itemsummary/:externalId',
    describeRoute({
      description: 'Redirects to corresponding Axis Item details page.',
      responses: {
        '302': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: 'Item found.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      tags: ['itv'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ externalId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/page',
    describeRoute({
      description:
        'Returns a page with the specified id.\n\nThis is a cut down version for low memory devices.123\n\nIf targeting the search page you must url encode the search term as a parameter\nusing the `q` key. For example if your browser path looks like `/search?q=the`\nthen what you pass to this endpoint would look like `/itv/page?path=/search%3Fq%3Dthe`.\n',
      operationId: 'getItvPage',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PageSchema)) },
          },
          description: 'The page requested.',
        },
        '301': {
          description:
            'Returned if feature flag `cd` is set and item detail is requested of an item that has\nCustom Destination set to an External URL. The `Location` response header contains the URL.\n',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      tags: ['app'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          path: Schema.String,
          list_page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(12))),
          list_page_size_large: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          max_list_prefetch: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(15),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(2))),
          item_detail_expand: Schema.optionalKey(Schema.Literals(['all', 'children', 'ancestors'])),
          item_detail_select_season: Schema.optionalKey(Schema.Literals(['first', 'latest'])),
          text_entry_format: Schema.Literals(['markdown', 'html']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('markdown')),
          ),
          max_rating: Schema.optionalKey(Schema.String),
          device: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('web_browser'))),
          sub: Schema.optionalKey(Schema.String),
          segments: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          ff: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']),
                ),
              ),
            ),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/pinauthorization',
    describeRoute({
      description:
        'Provides authorization with parental control pin.\n\nReturns an array containing account token with Playback scope.\n\nRequires access token with Catalog scope.\n\nPin must be a 4-digit string\n',
      operationId: 'getAccountTokenWithPin',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AccessTokenSchema))),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']),
                ),
              ),
            ),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ItvPinAuthRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/plan/:platform',
    describeRoute({
      description: 'Upgrades the plan for the current user.',
      operationId: 'upgradePlan',
      responses: {
        '200': { description: 'Upgrade succeeded.' },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ItvUpgradePlanRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/plans/:platform',
    describeRoute({
      description: 'Returns the plans available for specified payment platform.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ItvPlansSchema)) },
          },
          description: 'List of available plans.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/profile',
    describeRoute({
      description: 'Returns the ITV profile object.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: 'The ITV profile object.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/itv/profile',
    describeRoute({
      description: 'Update ITV profile.\n\nThe expected token scope is Settings.\n',
      operationId: 'updateProfile',
      responses: {
        '204': { description: 'OK' },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Settings'] }],
      tags: ['itv'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']),
                ),
              ),
            ),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ItvUpdateProfileRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/profile/recommendation/list',
    describeRoute({
      description: 'Get the list of recommended items under the active profile.',
      operationId: 'getRecommendedList',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ItemListSchema)) },
          },
          description: 'The list of items requested.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Invalid access token.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Forbidden.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ profileAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          item_types: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                  ).annotate({ description: 'item type name' }),
                ),
              ),
            ),
          ),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(12))),
          device: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('web_browser'))),
          sub: Schema.optionalKey(Schema.String),
          segments: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          ff: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']),
                ),
              ),
            ),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/profiletoken',
    describeRoute({
      description: 'Returns the ITV profile token.',
      operationId: 'getItvProfileToken',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ItvProfileTokenSchema)),
            },
          },
          description: 'The ITV profile token.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ItvProfileTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/purchase/:platform',
    describeRoute({
      description: 'Returns the details of current subscription for specified payment platform.',
      operationId: 'getCurrentSubscription',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ItvCurrentSubscriptionSchema)),
            },
          },
          description: 'Details of current subscription.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/purchase/:platform',
    describeRoute({
      description:
        'Confirms purchase and returns the details of purchased subscription for specified payment platform.',
      operationId: 'confirmPurchase',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ItvPurchaseSchema)) },
          },
          description: 'Details of purchased subscription.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ItvPurchaseRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/itv/purchase/:platform',
    describeRoute({
      description:
        'Cancel a plan subscription.\n\nA cancelled subscription will continue to be valid until the subscription\nexpiry date or next renewal date.\n',
      responses: {
        '204': { description: 'OK' },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ItvCancelSubscriptionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/purchase/:platform/strong',
    describeRoute({
      description:
        'Confirms purchase and returns the details of purchased subscription for specified payment platform.',
      operationId: 'confirmPurchaseStrong',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ItvPurchaseStrongResponseSchema)),
            },
          },
          description: 'Details of purchased subscription.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ItvPurchaseStrongRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/purchase/:platform/withoffer',
    describeRoute({
      description:
        'Confirms purchase and returns the details of purchased subscription for specified payment platform.',
      operationId: 'confirmPurchaseWithOffer',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ItvPurchaseWithOfferResponseSchema)),
            },
          },
          description: 'Details of purchased subscription.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ItvPurchaseWithOfferRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/resubscribe/:platform',
    describeRoute({
      description: 'Resubscription for a user.',
      operationId: 'resubscribe',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: 'Success. The response body is the updated plan information.',
        },
        '401': { description: 'Invalid Rocket token.' },
        '404': { description: 'Customer not found or no active subscription.' },
        '406': { description: 'Invalid ITV token.' },
        '409': { description: 'Customer not already set for cancellation.' },
        '500': { description: 'Third party API internal server error.' },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ planId: Schema.String, lang: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/roku/plans',
    describeRoute({
      description: 'Gets available Roku plans.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RokuPlansSchema)) },
          },
          description: 'Details of available Roku plans.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      tags: ['itv'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/roku/transaction/:transactionid',
    describeRoute({
      description: 'Sends request to execute specified transaction.',
      operationId: 'executeTransaction',
      responses: {
        '200': { description: 'OK.' },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      tags: ['itv'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ transactionid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ItvRokuTransactionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/save-offer',
    describeRoute({
      description:
        'Checks the provided coupon id for a user. Only Stripe platform is currently supported.',
      operationId: 'getSaveOffer',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ItvGetDiscountResponseSchema)),
            },
          },
          description: 'Avalable save offer plan, if any.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/save-offer',
    describeRoute({
      description:
        'Activates the discount for a user. Only Stripe platform is currently supported.',
      operationId: 'activateSaveOffer',
      responses: {
        '204': {
          description:
            'Authentication  passes, the user has an active subscription and the coupon id is valid. The response body is the updated subscription object.',
        },
        '401': {
          description:
            'Unauthorised. In the case of a token this can happen if the token is missing, invalid, or if the token bearer does not match the user in the path.',
        },
        '404': {
          description:
            'The customer could not be found.The customer does not have an active subscription. The coupon could not be found.',
        },
        '406': { description: 'Invalid Token/Customer Not Eligible for Offer.' },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.String)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/subscription/fullpricerenewal',
    describeRoute({
      description: 'Returns full price renewal state and reason for specific user.',
      operationId: 'getFullPriceRenewal',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ItvSubscriptionFullPriceRenewalSchema)),
            },
          },
          description: 'full price renewal state and reason for specific user.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/subscription/status/:platform',
    describeRoute({
      description: 'Returns status of latest payment intent.',
      operationId: 'getSubscriptionStatus',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ItvSubscriptionStatusResponseSchema)),
            },
          },
          description: 'Status of the latest payment intent',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/subscriptionstate',
    describeRoute({
      description: 'Returns the state of subscription for any payment platform.',
      operationId: 'getSubscriptionState',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ItvSubscriptionStateSchema)),
            },
          },
          description: 'Details of current subscription.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/upcominginvoice',
    describeRoute({
      description: 'Returns an upcoming invoice',
      operationId: 'getUpcomingInvoice',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ItvGetDiscountResponseSchema)),
            },
          },
          description: 'Avalable save offer plan, if any.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/itv/updateIntent/strong/:platform',
    describeRoute({
      description: 'Change payment method details.',
      operationId: 'updatePaymentIntentStrong',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ItvUpdateIntentStrongResponseSchema)),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ItvUpdateIntentStrongRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/itv/updatePayment/strong/:platform',
    describeRoute({
      description: 'Change payment method details.',
      operationId: 'updatePaymentMethodStrong',
      responses: {
        '204': { description: 'OK' },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ItvUpdatePaymentStrongRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/voucher/:planId/:voucherId',
    describeRoute({
      description:
        'Checks the provided coupon id for a user. Only Stripe platform is currently supported.',
      operationId: 'getVoucherById',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ItvVoucherSchema)) },
          },
          description: 'Avalable voucher, if any.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ voucherId: Schema.String, planId: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/voucher/:platform',
    describeRoute({
      description: 'Validates the coupon/voucher for specified payment platform.',
      operationId: 'checkVoucher',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ItvVoucherSchema)) },
          },
          description: 'Details of requested coupon/voucher.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ItvVoucherRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
