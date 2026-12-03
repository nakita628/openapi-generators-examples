import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(ItvBillingHistorySchema) } },
          description: 'List of billing records.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator('param', z.object({ platform: z.string() })),
    validator('query', z.object({ lang: z.string().exactOptional() })),
    validator('json', ItvBillingHistoryRequestSchema),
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
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator('param', z.object({ platform: z.string() })),
    validator('query', z.object({ lang: z.string().exactOptional() })),
    validator('json', ItvChangeCardDetailsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/cards/:platform',
    describeRoute({
      description: 'Get payment card details.',
      operationId: 'getCardDetails',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ItvCardDetailsSchema) } },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator('param', z.object({ platform: z.string() })),
    validator('query', z.object({ lang: z.string().exactOptional() })),
    validator('json', ItvGetCardDetailsRequestSchema),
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
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Settings'] }],
      tags: ['itv'],
    }),
    validator(
      'query',
      z.object({
        ff: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          )
          .exactOptional(),
        lang: z.string().exactOptional(),
      }),
    ),
    validator('json', ItvChangeEmailRequestSchema),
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
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Settings'] }],
      tags: ['itv'],
    }),
    validator(
      'query',
      z.object({
        ff: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          )
          .exactOptional(),
        lang: z.string().exactOptional(),
      }),
    ),
    validator('json', ItvChangeMarketingRequestSchema),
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
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Settings'] }],
      tags: ['itv'],
    }),
    validator(
      'query',
      z.object({
        ff: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          )
          .exactOptional(),
        lang: z.string().exactOptional(),
      }),
    ),
    validator('json', ItvDeleteAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/entitlements/current',
    describeRoute({
      description: 'Returns current entitlement.',
      operationId: 'getCurrentEntitlement',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ItvEntitlementCurrentSchema) } },
          description: 'Current entitlement.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator('query', z.object({ lang: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/entitlements/history',
    describeRoute({
      description: 'Returns the state of subscription for any payment platform.',
      operationId: 'getEntitlementsHistory',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ItvEntitlementsHistorySchema) } },
          description: 'Details of current subscription.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator('query', z.object({ lang: z.string().exactOptional() })),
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
          content: { 'application/json': { schema: resolver(ItvFeatureFlagSchema) } },
          description: 'Request succeeded.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      tags: ['itv'],
    }),
    validator('param', z.object({ feature: z.string() })),
    validator('query', z.object({ lang: z.string().exactOptional() })),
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
    validator('query', z.object({ lang: z.string().exactOptional() })),
    validator('json', ItvGooglePaySubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/had/entitlements',
    describeRoute({
      description: 'Check whether the user has been previously entitled.',
      operationId: 'checkPreviousEntitlements',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ItvHadEntitlementSchema) } },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator('query', z.object({ lang: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/items/clips',
    describeRoute({
      description: 'Get the media clip files associated with items.\n',
      operationId: 'getItemsMediaClipFiles',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ItemClipFilesListSchema) } },
          description: 'The item id with clip files',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      tags: ['content'],
    }),
    validator(
      'query',
      z.object({
        ff: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          )
          .exactOptional(),
        lang: z.string().exactOptional(),
      }),
    ),
    validator('json', ItemDownloadableRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/items/downloadable',
    describeRoute({
      description: 'Returns the details of an item with the specified id.',
      operationId: 'getItemDownloadables',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ItemDownloadableListSchema) } },
          description: 'The item requested',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      tags: ['content'],
    }),
    validator(
      'query',
      z.object({
        ff: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          )
          .exactOptional(),
        lang: z.string().exactOptional(),
      }),
    ),
    validator('json', ItemDownloadableRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/itemsummary/:externalId',
    describeRoute({
      description: 'Redirects to corresponding Axis Item details page.',
      responses: {
        '302': {
          content: { 'application/json': { schema: resolver(z.object({})) } },
          description: 'Item found.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      tags: ['itv'],
    }),
    validator('param', z.object({ externalId: z.string() })),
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
          content: { 'application/json': { schema: resolver(PageSchema) } },
          description: 'The page requested.',
        },
        '301': {
          description:
            'Returned if feature flag `cd` is set and item detail is requested of an item that has\nCustom Destination set to an External URL. The `Location` response header contains the URL.\n',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      tags: ['app'],
    }),
    validator(
      'query',
      z.object({
        path: z.string(),
        list_page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(12)
          .exactOptional(),
        list_page_size_large: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(50)
          .exactOptional(),
        max_list_prefetch: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(15),
          )
          .default(2)
          .exactOptional(),
        item_detail_expand: z.enum(['all', 'children', 'ancestors']).exactOptional(),
        item_detail_select_season: z.enum(['first', 'latest']).exactOptional(),
        text_entry_format: z.enum(['markdown', 'html']).default('markdown').exactOptional(),
        max_rating: z.string().exactOptional(),
        device: z.string().default('web_browser').exactOptional(),
        sub: z.string().exactOptional(),
        segments: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        ff: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          )
          .exactOptional(),
        lang: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(z.array(AccessTokenSchema)) } },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator(
      'query',
      z.object({
        ff: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          )
          .exactOptional(),
        lang: z.string().exactOptional(),
      }),
    ),
    validator('json', ItvPinAuthRequestSchema),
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
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator('param', z.object({ platform: z.string() })),
    validator('query', z.object({ lang: z.string().exactOptional() })),
    validator('json', ItvUpgradePlanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/plans/:platform',
    describeRoute({
      description: 'Returns the plans available for specified payment platform.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ItvPlansSchema) } },
          description: 'List of available plans.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator('param', z.object({ platform: z.string() })),
    validator('query', z.object({ lang: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/profile',
    describeRoute({
      description: 'Returns the ITV profile object.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.object({})) } },
          description: 'The ITV profile object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator('query', z.object({ lang: z.string().exactOptional() })),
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
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Settings'] }],
      tags: ['itv'],
    }),
    validator(
      'query',
      z.object({
        ff: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          )
          .exactOptional(),
        lang: z.string().exactOptional(),
      }),
    ),
    validator('json', ItvUpdateProfileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/profile/recommendation/list',
    describeRoute({
      description: 'Get the list of recommended items under the active profile.',
      operationId: 'getRecommendedList',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ItemListSchema) } },
          description: 'The list of items requested.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Invalid access token.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Forbidden.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ profileAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator(
      'query',
      z.object({
        item_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().min(1).meta({ description: 'item type name' })),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(50),
          )
          .default(12)
          .exactOptional(),
        device: z.string().default('web_browser').exactOptional(),
        sub: z.string().exactOptional(),
        segments: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        ff: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          )
          .exactOptional(),
        lang: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(ItvProfileTokenSchema) } },
          description: 'The ITV profile token.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator('query', z.object({ lang: z.string().exactOptional() })),
    validator('json', ItvProfileTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/purchase/:platform',
    describeRoute({
      description: 'Returns the details of current subscription for specified payment platform.',
      operationId: 'getCurrentSubscription',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ItvCurrentSubscriptionSchema) } },
          description: 'Details of current subscription.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator('param', z.object({ platform: z.string() })),
    validator('query', z.object({ lang: z.string().exactOptional() })),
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
          content: { 'application/json': { schema: resolver(ItvPurchaseSchema) } },
          description: 'Details of purchased subscription.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator('param', z.object({ platform: z.string() })),
    validator('query', z.object({ lang: z.string().exactOptional() })),
    validator('json', ItvPurchaseRequestSchema),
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
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator('param', z.object({ platform: z.string() })),
    validator('query', z.object({ lang: z.string().exactOptional() })),
    validator('json', ItvCancelSubscriptionRequestSchema),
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
          content: { 'application/json': { schema: resolver(ItvPurchaseStrongResponseSchema) } },
          description: 'Details of purchased subscription.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator('param', z.object({ platform: z.string() })),
    validator('query', z.object({ lang: z.string().exactOptional() })),
    validator('json', ItvPurchaseStrongRequestSchema),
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
          content: { 'application/json': { schema: resolver(ItvPurchaseWithOfferResponseSchema) } },
          description: 'Details of purchased subscription.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator('param', z.object({ platform: z.string() })),
    validator('query', z.object({ lang: z.string().exactOptional() })),
    validator('json', ItvPurchaseWithOfferRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/resubscribe/:platform',
    describeRoute({
      description: 'Resubscription for a user.',
      operationId: 'resubscribe',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.object({})) } },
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
    validator('param', z.object({ platform: z.string() })),
    validator('query', z.object({ planId: z.string(), lang: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/roku/plans',
    describeRoute({
      description: 'Gets available Roku plans.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RokuPlansSchema) } },
          description: 'Details of available Roku plans.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      tags: ['itv'],
    }),
    validator('query', z.object({ lang: z.string().exactOptional() })),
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
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      tags: ['itv'],
    }),
    validator('param', z.object({ transactionid: z.string() })),
    validator('query', z.object({ lang: z.string().exactOptional() })),
    validator('json', ItvRokuTransactionRequestSchema),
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
          content: { 'application/json': { schema: resolver(ItvGetDiscountResponseSchema) } },
          description: 'Avalable save offer plan, if any.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator('query', z.object({ lang: z.string().exactOptional() })),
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
    validator('query', z.object({ lang: z.string().exactOptional() })),
    validator('json', z.string()),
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
            'application/json': { schema: resolver(ItvSubscriptionFullPriceRenewalSchema) },
          },
          description: 'full price renewal state and reason for specific user.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator('query', z.object({ lang: z.string().exactOptional() })),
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
            'application/json': { schema: resolver(ItvSubscriptionStatusResponseSchema) },
          },
          description: 'Status of the latest payment intent',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator('param', z.object({ platform: z.string() })),
    validator('query', z.object({ lang: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/subscriptionstate',
    describeRoute({
      description: 'Returns the state of subscription for any payment platform.',
      operationId: 'getSubscriptionState',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ItvSubscriptionStateSchema) } },
          description: 'Details of current subscription.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator('query', z.object({ lang: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/upcominginvoice',
    describeRoute({
      description: 'Returns an upcoming invoice',
      operationId: 'getUpcomingInvoice',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ItvGetDiscountResponseSchema) } },
          description: 'Avalable save offer plan, if any.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator('query', z.object({ lang: z.string().exactOptional() })),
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
            'application/json': { schema: resolver(ItvUpdateIntentStrongResponseSchema) },
          },
          description: '',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator('param', z.object({ platform: z.string() })),
    validator('query', z.object({ lang: z.string().exactOptional() })),
    validator('json', ItvUpdateIntentStrongRequestSchema),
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
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator('param', z.object({ platform: z.string() })),
    validator('query', z.object({ lang: z.string().exactOptional() })),
    validator('json', ItvUpdatePaymentStrongRequestSchema),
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
          content: { 'application/json': { schema: resolver(ItvVoucherSchema) } },
          description: 'Avalable voucher, if any.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator('param', z.object({ voucherId: z.string(), planId: z.string() })),
    validator('query', z.object({ lang: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/voucher/:platform',
    describeRoute({
      description: 'Validates the coupon/voucher for specified payment platform.',
      operationId: 'checkVoucher',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ItvVoucherSchema) } },
          description: 'Details of requested coupon/voucher.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['itv'],
    }),
    validator('param', z.object({ platform: z.string() })),
    validator('query', z.object({ lang: z.string().exactOptional() })),
    validator('json', ItvVoucherRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
