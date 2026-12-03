import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AccountLinkSchema,
  BrandSchema,
  CreateReconciliationReportResponseSchema,
  EmptySchema,
  IconSchema,
  ListAccountLinksResponseSchema,
  ListBrandsResponseSchema,
  ListHotelViewsResponseSchema,
  ListIconsResponseSchema,
  ListPriceAccuracyViewsResponseSchema,
  ListPriceCoverageViewsResponseSchema,
  ListReconciliationReportsResponseSchema,
  PriceCoverageViewSchema,
  QueryFreeBookingLinksReportResponseSchema,
  QueryParticipationReportResponseSchema,
  QueryPropertyPerformanceReportResponseSchema,
  ReconciliationReportSchema,
  SetLiveOnGoogleRequestSchema,
  SetLiveOnGoogleResponseSchema,
  SummarizeHotelViewsResponseSchema,
  SummarizePriceAccuracyResponseSchema,
  ValidateReconciliationReportResponseSchema,
  VerifyListingsRequestSchema,
  VerifyListingsResponseSchema,
} from '../components'

export const v3Handler = new Hono()
  .post(
    '/v3/:account/hotels:setLiveOnGoogle',
    describeRoute({
      description:
        'Collection-level custom method to update the Live on Google status for multiple properties. Each call can turn on or off multiple hotels. To turn some hotels on and turn some hotels off, you will have to make multiple calls.',
      operationId: 'travelpartner.accounts.hotels.setLiveOnGoogle',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SetLiveOnGoogleResponseSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['accounts'],
    }),
    validator('param', v.object({ account: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', SetLiveOnGoogleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/:name',
    describeRoute({
      description: 'Returns a reconciliation report.',
      operationId: 'travelpartner.accounts.reconciliationReports.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ReconciliationReportSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['accounts'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          includeMatchedPrices: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          includeNonScoring: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          includePixels: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/:name',
    describeRoute({
      description: 'Deletes an account link.',
      operationId: 'travelpartner.accounts.accountLinks.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: 'Successful response',
        },
      },
      tags: ['accounts'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v3/:name',
    describeRoute({
      description: 'Updates a brand.',
      operationId: 'travelpartner.accounts.brands.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BrandSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['accounts'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          allowMissing: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          updateMask: v.string(),
        }),
      ),
    ),
    validator('json', BrandSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/:name/freeBookingLinksReportViews:query',
    describeRoute({
      description:
        '**DEPRECATED:** Use PropertyPerformanceReportService.QueryPropertyPerformanceReport, which also has impression reporting, instead. Provides the ability to query (get, filter, and segment) a free booking links report for a specific account.',
      operationId: 'travelpartner.accounts.freeBookingLinksReportViews.query',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(QueryFreeBookingLinksReportResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      tags: ['accounts'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          aggregateBy: v.string(),
          filter: v.string(),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/:name/participationReportViews:query',
    describeRoute({
      description:
        'Provides the ability to query (get, filter, and segment) a participation report for a particular account.',
      operationId: 'travelpartner.accounts.participationReportViews.query',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(QueryParticipationReportResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      tags: ['accounts'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          aggregateBy: v.string(),
          filter: v.string(),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/:name/propertyPerformanceReportViews:query',
    describeRoute({
      description:
        'Provides the ability to query (get, filter, and segment) a property performance links report for a specific account.',
      operationId: 'travelpartner.accounts.propertyPerformanceReportViews.query',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(QueryPropertyPerformanceReportResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      tags: ['accounts'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          aggregateBy: v.string(),
          filter: v.string(),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/:parent/accountLinks',
    describeRoute({
      description: 'Returns the account links for a Hotel Center account.',
      operationId: 'travelpartner.accounts.accountLinks.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListAccountLinksResponseSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['accounts'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/:parent/accountLinks',
    describeRoute({
      description:
        'Creates a new account link between a Hotel Center account and a Google Ads account.',
      operationId: 'travelpartner.accounts.accountLinks.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountLinkSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['accounts'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', AccountLinkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/:parent/brands',
    describeRoute({
      description: 'Returns the brands for a partner account.',
      operationId: 'travelpartner.accounts.brands.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListBrandsResponseSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['accounts'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/:parent/brands',
    describeRoute({
      description:
        'Creates a new brand. Because Google detects brands from your existing properties, you only need this operation when you want to configure a brand before you send its properties to Google. Note that it might take a couple of days after your listing feed first provides a brand for the brand to appear.',
      operationId: 'travelpartner.accounts.brands.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BrandSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['accounts'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          brandId: v.string(),
        }),
      ),
    ),
    validator('json', BrandSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/:parent/hotelViews',
    describeRoute({
      description: 'Returns the list of hotel views.',
      operationId: 'travelpartner.accounts.hotelViews.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListHotelViewsResponseSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['accounts'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          filter: v.string(),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/:parent/hotelViews:summarize',
    describeRoute({
      description: 'Returns summarized information about hotels.',
      operationId: 'travelpartner.accounts.hotelViews.summarize',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SummarizeHotelViewsResponseSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['accounts'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/:parent/icons',
    describeRoute({
      description: 'Returns the `Icon`s for a partner account.',
      operationId: 'travelpartner.accounts.icons.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListIconsResponseSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['accounts'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/:parent/icons',
    describeRoute({
      description:
        "Uploads a new icon and starts its review process. Generates an `icon_id` and includes it in the icon's resource name, which is the format `accounts/{account_id}/icons/{icon_id}` Returns HTTP status 400 and doesn't trigger the review process if the icon has any of these conditions: * Image is not in PNG format, or not convertible to PNG format. * Size less than 72 pixels * Size greater than 1200 pixels * Aspect ratio other than 1:1",
      operationId: 'travelpartner.accounts.icons.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IconSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['accounts'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', IconSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/:parent/listings:verify',
    describeRoute({
      description: 'returns verified listings with data issues and serving eligibilities',
      operationId: 'travelpartner.accounts.listings.verify',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VerifyListingsResponseSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['accounts'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', VerifyListingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/:parent/priceAccuracyViews',
    describeRoute({
      description: 'Lists the available price accuracy views.',
      operationId: 'travelpartner.accounts.priceAccuracyViews.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ListPriceAccuracyViewsResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      tags: ['accounts'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/:parent/priceAccuracyViews:summarize',
    describeRoute({
      description: 'Returns the price accuracy summary.',
      operationId: 'travelpartner.accounts.priceAccuracyViews.summarize',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SummarizePriceAccuracyResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      tags: ['accounts'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/:parent/priceCoverageViews',
    describeRoute({
      description: 'Returns the entire price coverage history.',
      operationId: 'travelpartner.accounts.priceCoverageViews.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ListPriceCoverageViewsResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      tags: ['accounts'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/:parent/priceCoverageViews:latest',
    describeRoute({
      description: 'Returns the latest price coverage view in full detail.',
      operationId: 'travelpartner.accounts.priceCoverageViews.getLatest',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PriceCoverageViewSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['accounts'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/:parent/reconciliationReports',
    describeRoute({
      description: 'Returns a list of the names of created reconciliation reports.',
      operationId: 'travelpartner.accounts.reconciliationReports.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ListReconciliationReportsResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      tags: ['accounts'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          endDate: v.string(),
          startDate: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/:parent/reconciliationReports',
    describeRoute({
      description: 'Creates a reconciliation report and uploads it to Google.',
      operationId: 'travelpartner.accounts.reconciliationReports.create',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CreateReconciliationReportResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      tags: ['accounts'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', ReconciliationReportSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/:parent/reconciliationReports:validate',
    describeRoute({
      description: 'Validates a reconciliation report.',
      operationId: 'travelpartner.accounts.reconciliationReports.validate',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ValidateReconciliationReportResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      tags: ['accounts'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', ReconciliationReportSchema),
    (c) => { throw new Error('Not implemented') },
  )
