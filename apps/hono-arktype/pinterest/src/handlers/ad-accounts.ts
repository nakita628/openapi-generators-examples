import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  AbTestBatchUpdateSchema,
  AbTestCreateSchema,
  AdAccountCreateSchema,
  AdAccountToAdAccountSharedAudienceUpdateWithRequiredBodySchema,
  AdAccountToBusinessSharedAudienceUpdateWithRequiredBodySchema,
  AdAccountsAudienceCreateSchema,
  AdAccountsAudienceUpdateSchema,
  AdBatchCreateRequestSchema,
  AdBatchUpdateRequestSchema,
  AdGroupAudienceSizingCreateSchema,
  AdGroupBatchCreateRequestSchema,
  AdGroupBatchUpdateRequestSchema,
  AdGroupIdTypeSchema,
  AdGroupPublisherBlocklistUpdateSchema,
  AdPreviewRequestSchema,
  AdsAnalyticsAccountTargetingTypeSchema,
  AdsAnalyticsAdGroupTargetingTypeSchema,
  AdsAnalyticsAdTargetingTypeSchema,
  AdsAnalyticsCampaignTargetingTypeSchema,
  AdsAnalyticsCreateAsyncRequestSchema,
  AdsCreditRedeemCreateSchema,
  AdvertiserDefinedEventsCreateRequestSchema,
  AudienceAccountTypeSchema,
  AudienceInsightTypeSchema,
  AudienceOwnershipTypeSchema,
  BidFloorCreateSchema,
  BillingInvoiceDocumentTypeSchema,
  BillingInvoiceSortFieldSchema,
  BillingInvoiceStatusSchema,
  BulkDownloadCreateSchema,
  BulkWriteJobCreateSchema,
  CampaignAdPreviewCreateItemSchema,
  CampaignBatchCreateRequestSchema,
  CampaignBatchUpdateRequestSchema,
  CampaignDeliveryEstimatesCampaignRequestSchema,
  CampaignIdRequiredTypeSchema,
  CampaignIdTypeSchema,
  ConversionDeletionRequestCreateSchema,
  ConversionEventsCreateSchema,
  ConversionMSOTEventsCreateSchema,
  ConversionProductReportCreateSchema,
  ConversionReportAttributionTypeSchema,
  ConversionReportTimeTypeSchema,
  ConversionSegmentCreateSchema,
  ConversionSegmentUpdateSchema,
  ConversionTagCreateSchema,
  CustomerListCreateSchema,
  CustomerListUpdateWithRequiredBodySchema,
  CustomerListUploadCreateRequestSchema,
  CustomerSegmentCreateSchema,
  CustomerSegmentUpdateRequestUpdateWithRequiredBodySchema,
  DynamicTitlesProcessCSVCreateSchema,
  EntityIdSchema,
  EntityStatusSchema,
  GranularitySchema,
  IngestionSourceOptionsSchema,
  KeywordsCreateSchema,
  KeywordsUpdateSchema,
  LabelCreateRequestSchema,
  LabelUpdateRequestSchema,
  LabeledEntitiesCreateSchema,
  LeadFormTestCreateSchema,
  LeadFormsCreateBodySchema,
  LeadFormsUpdateBodySchema,
  LeadSubscriptionPostParamsCreateSchema,
  LeadsExportsCreateSchema,
  LookbackPeriodOptionsSchema,
  MMMReportCreateSchema,
  MatchTypeSchema,
  OrderSchema,
  PinterestLibIntegerFormatTypeSchema,
  PinterestLibPaginationOrderSchema,
  ProductGroupIdTypeSchema,
  ProductGroupPromotionsCreateSchema,
  ProductGroupPromotionsUpdateWithRequiredBodySchema,
  PromotionCreateBatchSchema,
  PromotionUpdateBatchSchema,
  PublisherBlocklistUpdateSchema,
  QueryLabelEntityStatusesItemsSchema,
  QueryLabelIdsItemsSchema,
  QueryLabelTypesItemsSchema,
  ReportingColumnSyncSchema,
  ReportingTimeZoneSchema,
  SSIOInsertionOrderCreateSchema,
  SSIOInsertionOrderUpdateSchema,
  ScheduleBatchUpdateSchema,
  ScheduleCreateSchema,
  ScheduleStatusSchema,
  ScheduleTypeSchema,
  SourcePlatformOptionsSchema,
  TargetingTemplateCreateSchema,
  TargetingTemplateUpdateRequestReadOrUpdateSchema,
} from '../components'

export const adAccountsHandler = new Hono()
  .get(
    '/ad_accounts',
    sValidator(
      'query',
      type({
        'include_shared_accounts?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/ad_accounts', sValidator('json', AdAccountCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/ad_accounts/entity_history',
    sValidator(
      'query',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        entity_id: 'string',
        'entity_ids?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        start_time: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        end_time: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'user_id_filter?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'field_filters?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'advertiser_id?': 'string',
        'order?': OrderSchema,
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ab_tests',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/ab_tests',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', type(AbTestCreateSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/ab_tests',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', type(AbTestBatchUpdateSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ab_tests/:ab_test_id',
    sValidator(
      'param',
      type({
        ab_test_id: type('string').and(/^\d+$/),
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'order?': PinterestLibPaginationOrderSchema,
        'campaign_ids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(CampaignIdTypeSchema).array()).and(type('1 <= unknown[] <= 250')),
        ),
        'ad_group_ids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(PinterestLibIntegerFormatTypeSchema).array()).and(
            type('1 <= unknown[] <= 250'),
          ),
        ),
        'entity_statuses?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(EntityStatusSchema).array(),
        ),
        'translate_interests_to_names?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/ad_groups',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', AdGroupBatchCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/ad_groups',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', AdGroupBatchUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups/analytics',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        start_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        end_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        ad_group_ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(AdGroupIdTypeSchema).array()).and(type('1 <= unknown[] <= 250')),
        ),
        columns: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ReportingColumnSyncSchema).array(),
        ),
        granularity: GranularitySchema,
        'click_window_days?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('0 | 1 | 7 | 14 | 30 | 60'),
        'engagement_window_days?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('0 | 1 | 7 | 14 | 30 | 60'),
        'view_window_days?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('0 | 1 | 7 | 14 | 30 | 60'),
        'conversion_report_time?': "'TIME_OF_AD_ACTION' | 'TIME_OF_CONVERSION'",
        'aggregate_report_rows?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'reporting_timezone?': ReportingTimeZoneSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/ad_groups/audience_sizing',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', AdGroupAudienceSizingCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups/targeting_analytics',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        ad_group_ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(AdGroupIdTypeSchema).array()).and(type('1 <= unknown[] <= 250')),
        ),
        start_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        end_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        targeting_types: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(AdsAnalyticsAdGroupTargetingTypeSchema).array()).and(
            type('1 <= unknown[] <= 14'),
          ),
        ),
        columns: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ReportingColumnSyncSchema).array(),
        ),
        granularity: GranularitySchema,
        'click_window_days?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('0 | 1 | 7 | 14 | 30 | 60'),
        'engagement_window_days?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('0 | 1 | 7 | 14 | 30 | 60'),
        'view_window_days?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('0 | 1 | 7 | 14 | 30 | 60'),
        'conversion_report_time?': "'TIME_OF_AD_ACTION' | 'TIME_OF_CONVERSION'",
        'attribution_types?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(ConversionReportAttributionTypeSchema).array()).and(type('unknown[] <= 2')),
        ),
        'reporting_timezone?': ReportingTimeZoneSchema,
        'sort_columns?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('1 <= unknown[] <= 2')),
        ),
        'sort_ascending?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups/:ad_group_id',
    sValidator(
      'param',
      type({
        ad_group_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/ad_groups/:ad_group_id/dynamic_titles',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        ad_group_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', DynamicTitlesProcessCSVCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups/:ad_group_id/dynamic_titles/csv',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        ad_group_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups/:ad_group_id/dynamic_titles/status',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        ad_group_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups/:ad_group_id/dynamic_titles/uploads',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        ad_group_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups/:ad_group_id/publisher_blocklists',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        ad_group_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/ad_groups/:ad_group_id/publisher_blocklists',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        ad_group_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', AdGroupPublisherBlocklistUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/ad_previews',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', AdPreviewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ads',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'order?': PinterestLibPaginationOrderSchema,
        'campaign_ids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(CampaignIdTypeSchema).array()).and(type('1 <= unknown[] <= 250')),
        ),
        'ad_group_ids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(PinterestLibIntegerFormatTypeSchema).array()).and(
            type('1 <= unknown[] <= 250'),
          ),
        ),
        'ad_ids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(PinterestLibIntegerFormatTypeSchema).array()).and(
            type('1 <= unknown[] <= 250'),
          ),
        ),
        'entity_statuses?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(EntityStatusSchema).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/ads',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', AdBatchCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/ads',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', AdBatchUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ads/analytics',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'pin_ids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('1 <= unknown[] <= 100')),
        ),
        start_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        end_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'ad_ids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(PinterestLibIntegerFormatTypeSchema).array()).and(
            type('1 <= unknown[] <= 250'),
          ),
        ),
        columns: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ReportingColumnSyncSchema).array(),
        ),
        granularity: GranularitySchema,
        'click_window_days?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('0 | 1 | 7 | 14 | 30 | 60'),
        'engagement_window_days?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('0 | 1 | 7 | 14 | 30 | 60'),
        'view_window_days?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('0 | 1 | 7 | 14 | 30 | 60'),
        'conversion_report_time?': "'TIME_OF_AD_ACTION' | 'TIME_OF_CONVERSION'",
        'campaign_ids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(CampaignIdTypeSchema).array()).and(type('1 <= unknown[] <= 250')),
        ),
        'reporting_timezone?': ReportingTimeZoneSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ads/targeting_analytics',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        ad_ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(PinterestLibIntegerFormatTypeSchema).array()).and(
            type('1 <= unknown[] <= 250'),
          ),
        ),
        start_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        end_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        targeting_types: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(AdsAnalyticsAdTargetingTypeSchema).array()).and(type('1 <= unknown[] <= 14')),
        ),
        columns: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ReportingColumnSyncSchema).array(),
        ),
        granularity: GranularitySchema,
        'click_window_days?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('0 | 1 | 7 | 14 | 30 | 60'),
        'engagement_window_days?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('0 | 1 | 7 | 14 | 30 | 60'),
        'view_window_days?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('0 | 1 | 7 | 14 | 30 | 60'),
        'conversion_report_time?': ConversionReportTimeTypeSchema,
        'attribution_types?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(ConversionReportAttributionTypeSchema).array()).and(type('unknown[] <= 2')),
        ),
        'reporting_timezone?': ReportingTimeZoneSchema,
        'sort_columns?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('1 <= unknown[] <= 2')),
        ),
        'sort_ascending?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ads/:ad_id',
    sValidator(
      'param',
      type({
        ad_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ads_credit/discounts',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/ads_credit/redeem',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', AdsCreditRedeemCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/advertiser_defined_events',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/advertiser_defined_events',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', AdvertiserDefinedEventsCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_accounts/:ad_account_id/advertiser_defined_events',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        event_names: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/advertiser_defined_events',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', AdvertiserDefinedEventsCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/allowed_domains',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/analytics',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        start_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        end_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        columns: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ReportingColumnSyncSchema).array(),
        ),
        granularity: GranularitySchema,
        'click_window_days?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('0 | 1 | 7 | 14 | 30 | 60'),
        'engagement_window_days?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('0 | 1 | 7 | 14 | 30 | 60'),
        'view_window_days?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('0 | 1 | 7 | 14 | 30 | 60'),
        'conversion_report_time?': "'TIME_OF_AD_ACTION' | 'TIME_OF_CONVERSION'",
        'reporting_timezone?': ReportingTimeZoneSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/audience_insights',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('query', type({ audience_insight_type: AudienceInsightTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/audiences',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'order?': PinterestLibPaginationOrderSchema,
        'ownership_type?': AudienceOwnershipTypeSchema,
        'exclude_nca?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/audiences',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', AdAccountsAudienceCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/audiences/ad_accounts/shared',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', AdAccountToAdAccountSharedAudienceUpdateWithRequiredBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/audiences/businesses/shared',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', AdAccountToBusinessSharedAudienceUpdateWithRequiredBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/audiences/shared/accounts',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        audience_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        account_type: AudienceAccountTypeSchema,
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/audiences/:audience_id',
    sValidator(
      'param',
      type({
        audience_id: type('string').and(/^\d+$/),
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/audiences/:audience_id',
    sValidator(
      'param',
      type({
        audience_id: type('string').and(/^\d+$/),
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', AdAccountsAudienceUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/bid_floor',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', BidFloorCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/billing_invoice/:billing_invoice_id/download',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        billing_invoice_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/billing_invoices',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'order?': PinterestLibPaginationOrderSchema,
        'sort?': BillingInvoiceSortFieldSchema,
        'status?': BillingInvoiceStatusSchema,
        'document_type?': BillingInvoiceDocumentTypeSchema,
        'start_due_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end_due_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/billing_profiles',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        is_active: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/bulk/download',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', BulkDownloadCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/bulk/upsert',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', BulkWriteJobCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/bulk/:bulk_request_id',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        bulk_request_id: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'include_details?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/campaign_ad_preview',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        ad_group_ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(AdGroupIdTypeSchema).array()).and(type('1 <= unknown[] <= 250')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/campaign_ad_preview',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', type(CampaignAdPreviewCreateItemSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_accounts/:ad_account_id/campaign_ad_preview',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        ad_group_ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(AdGroupIdTypeSchema).array()).and(type('1 <= unknown[] <= 250')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/campaigns',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'order?': PinterestLibPaginationOrderSchema,
        'campaign_ids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(CampaignIdTypeSchema).array()).and(type('1 <= unknown[] <= 250')),
        ),
        'entity_statuses?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(EntityStatusSchema).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/campaigns',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', CampaignBatchCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/campaigns',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', CampaignBatchUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/campaigns/analytics',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        start_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        end_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        campaign_ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(CampaignIdRequiredTypeSchema).array()).and(type('1 <= unknown[] <= 250')),
        ),
        columns: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ReportingColumnSyncSchema).array(),
        ),
        granularity: GranularitySchema,
        'click_window_days?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('0 | 1 | 7 | 14 | 30 | 60'),
        'engagement_window_days?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('0 | 1 | 7 | 14 | 30 | 60'),
        'view_window_days?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('0 | 1 | 7 | 14 | 30 | 60'),
        'conversion_report_time?': "'TIME_OF_AD_ACTION' | 'TIME_OF_CONVERSION'",
        'aggregate_report_rows?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'reporting_timezone?': ReportingTimeZoneSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/campaigns/delivery_estimates',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', CampaignDeliveryEstimatesCampaignRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/campaigns/targeting_analytics',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        campaign_ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(CampaignIdRequiredTypeSchema).array()).and(type('1 <= unknown[] <= 250')),
        ),
        start_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        end_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        targeting_types: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(AdsAnalyticsCampaignTargetingTypeSchema).array()).and(
            type('1 <= unknown[] <= 14'),
          ),
        ),
        columns: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ReportingColumnSyncSchema).array(),
        ),
        granularity: GranularitySchema,
        'click_window_days?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('0 | 1 | 7 | 14 | 30 | 60'),
        'engagement_window_days?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('0 | 1 | 7 | 14 | 30 | 60'),
        'view_window_days?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('0 | 1 | 7 | 14 | 30 | 60'),
        'conversion_report_time?': "'TIME_OF_AD_ACTION' | 'TIME_OF_CONVERSION'",
        'attribution_types?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(ConversionReportAttributionTypeSchema).array()).and(type('unknown[] <= 2')),
        ),
        'reporting_timezone?': ReportingTimeZoneSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/campaigns/:campaign_id',
    sValidator(
      'param',
      type({
        campaign_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/conversion_deletion_requests',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'order?': PinterestLibPaginationOrderSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/conversion_deletion_requests',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', ConversionDeletionRequestCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/conversion_deletion_requests/:request_id',
    sValidator(
      'param',
      type({
        request_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_accounts/:ad_account_id/conversion_deletion_requests/:request_id',
    sValidator(
      'param',
      type({
        request_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/conversion_eqs',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        lookback_period: LookbackPeriodOptionsSchema,
        'source_platform?': SourcePlatformOptionsSchema,
        'ingestion_source?': IngestionSourceOptionsSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/conversion_segments',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', ConversionSegmentCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_accounts/:ad_account_id/conversion_segments/:conversion_segment_id',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        conversion_segment_id: PinterestLibIntegerFormatTypeSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/conversion_segments/:conversion_segment_id',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        conversion_segment_id: PinterestLibIntegerFormatTypeSchema,
      }),
    ),
    sValidator('json', ConversionSegmentUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/conversion_tags',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'filter_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/conversion_tags',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', ConversionTagCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/conversion_tags/ocpm_eligible',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/conversion_tags/page_visit',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'order?': PinterestLibPaginationOrderSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/conversion_tags/:conversion_tag_id',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        conversion_tag_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/customer_lists',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'order?': PinterestLibPaginationOrderSchema,
        'exclude_nca?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/customer_lists',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', CustomerListCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/customer_lists/:customer_list_id',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        customer_list_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/customer_lists/:customer_list_id',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        customer_list_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', CustomerListUpdateWithRequiredBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/customer_lists/:customer_list_id/uploads',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        customer_list_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', CustomerListUploadCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/customer_lists/:customer_list_id/uploads/:customer_list_upload_id',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        customer_list_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        customer_list_upload_id: PinterestLibIntegerFormatTypeSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/customer_lists/:customer_list_id/uploads/:customer_list_upload_id/run',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        customer_list_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        customer_list_upload_id: PinterestLibIntegerFormatTypeSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/customer_segments',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'order?': PinterestLibPaginationOrderSchema,
        'include_sizing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'search_query?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/customer_segments',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', CustomerSegmentCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/customer_segments',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', CustomerSegmentUpdateRequestUpdateWithRequiredBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/events',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'test?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', ConversionEventsCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/insights/audiences',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/keywords',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'campaign_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'ad_group_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'ad_group_ids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(PinterestLibIntegerFormatTypeSchema).array()).and(
            type('1 <= unknown[] <= 250'),
          ),
        ),
        'match_types?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(MatchTypeSchema).array()).and(type('1 <= unknown[] <= 5')),
        ),
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/keywords',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', KeywordsCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/keywords',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', KeywordsUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/keywords/metrics',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        country_code: 'string',
        keywords: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('1 <= unknown[] <= 2000')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/labels',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'campaign_ids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(CampaignIdTypeSchema).array()).and(type('1 <= unknown[] <= 250')),
        ),
        'label_ids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(QueryLabelIdsItemsSchema).array()).and(type('1 <= unknown[] <= 250')),
        ),
        'entity_statuses?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(QueryLabelEntityStatusesItemsSchema).array(),
        ),
        'label_types?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(QueryLabelTypesItemsSchema).array(),
        ),
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/labels',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', LabelCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/labels',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', LabelUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/labels/:label_id/apply',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        label_id: 'string',
      }),
    ),
    sValidator('json', LabeledEntitiesCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/labels/:label_id/remove',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        label_id: 'string',
      }),
    ),
    sValidator('json', LabeledEntitiesCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/lead_forms',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'order?': PinterestLibPaginationOrderSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/lead_forms',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', LeadFormsCreateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/lead_forms',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', LeadFormsUpdateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/lead_forms/:lead_form_id',
    sValidator(
      'param',
      type({
        lead_form_id: type('string').and(/^\d+$/),
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/lead_forms/:lead_form_id/test',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        lead_form_id: type('string').and(/^\d+$/),
      }),
    ),
    sValidator('json', LeadFormTestCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/leads/subscriptions',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/leads/subscriptions',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', LeadSubscriptionPostParamsCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/leads/subscriptions/:subscription_id',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        subscription_id: type('string').and(/^\d+$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_accounts/:ad_account_id/leads/subscriptions/:subscription_id',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        subscription_id: type('string').and(/^\d+$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/leads_export',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', LeadsExportsCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/leads_export/:leads_export_id',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        leads_export_id: type('string').and(/^\d+$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/mmm_reports',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('query', type({ token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/mmm_reports',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', MMMReportCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/msot/events',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', ConversionMSOTEventsCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/order_lines',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'order?': PinterestLibPaginationOrderSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/order_lines/:order_line_id',
    sValidator(
      'param',
      type({
        order_line_id: type('string').and(/^\d+$/),
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/pins/analytics',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        campaign_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        pin_ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(PinterestLibIntegerFormatTypeSchema).array()).and(
            type('1 <= unknown[] <= 100'),
          ),
        ),
        start_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        end_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        columns: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ReportingColumnSyncSchema).array(),
        ),
        granularity: GranularitySchema,
        'click_window_days?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('0 | 1 | 7 | 14 | 30 | 60'),
        'engagement_window_days?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('0 | 1 | 7 | 14 | 30 | 60'),
        'view_window_days?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('0 | 1 | 7 | 14 | 30 | 60'),
        'conversion_report_time?': "'TIME_OF_AD_ACTION' | 'TIME_OF_CONVERSION'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/product_group_promotions',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'order?': PinterestLibPaginationOrderSchema,
        'product_group_promotion_ids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(PinterestLibIntegerFormatTypeSchema).array()).and(
            type('1 <= unknown[] <= 250'),
          ),
        ),
        'entity_statuses?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(EntityStatusSchema).array(),
        ),
        'ad_group_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/product_group_promotions',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', ProductGroupPromotionsCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/product_group_promotions',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', ProductGroupPromotionsUpdateWithRequiredBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/product_group_promotions/:product_group_promotion_id',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        product_group_promotion_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/product_groups/analytics',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        start_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        end_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        product_group_ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(ProductGroupIdTypeSchema).array()).and(type('1 <= unknown[] <= 250')),
        ),
        columns: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ReportingColumnSyncSchema).array(),
        ),
        granularity: GranularitySchema,
        'click_window_days?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('0 | 1 | 7 | 14 | 30 | 60'),
        'engagement_window_days?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('0 | 1 | 7 | 14 | 30 | 60'),
        'view_window_days?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('0 | 1 | 7 | 14 | 30 | 60'),
        'conversion_report_time?': "'TIME_OF_AD_ACTION' | 'TIME_OF_CONVERSION'",
        'reporting_timezone?': ReportingTimeZoneSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/promotion_applied_entities',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'order?': PinterestLibPaginationOrderSchema,
        promotion_ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('1 <= unknown[] <= 50')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/promotions',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'order?': PinterestLibPaginationOrderSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/promotions',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', PromotionCreateBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/promotions',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', PromotionUpdateBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/promotions/:promotion_id',
    sValidator(
      'param',
      type({
        promotion_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_accounts/:ad_account_id/promotions/:promotion_id',
    sValidator(
      'param',
      type({
        promotion_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/publisher_blocklists',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/publisher_blocklists',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', PublisherBlocklistUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/reports',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('query', type({ token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/reports',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', AdsAnalyticsCreateAsyncRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/reports/brand_category_sku',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('query', type({ token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/reports/brand_category_sku',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', ConversionProductReportCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_accounts/:ad_account_id/sandbox',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/schedules',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'order?': PinterestLibPaginationOrderSchema,
        'schedule_statuses?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ScheduleStatusSchema).array(),
        ),
        'schedule_type?': ScheduleTypeSchema,
        entity_ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(EntityIdSchema).array()).and(type('unknown[] >= 1')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/schedules',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', type(ScheduleCreateSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/schedules',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', type(ScheduleBatchUpdateSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ssio/accounts',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/ssio/insertion_orders',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', SSIOInsertionOrderCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/ssio/insertion_orders',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', SSIOInsertionOrderUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ssio/insertion_orders/status',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ssio/insertion_orders/:pin_order_id/status',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        pin_order_id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ssio/order_lines',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'pin_order_id?': 'string',
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/targeting_analytics',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        start_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        end_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        targeting_types: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(AdsAnalyticsAccountTargetingTypeSchema).array()).and(
            type('1 <= unknown[] <= 15'),
          ),
        ),
        columns: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ReportingColumnSyncSchema).array(),
        ),
        granularity: GranularitySchema,
        'click_window_days?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('0 | 1 | 7 | 14 | 30 | 60'),
        'engagement_window_days?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('0 | 1 | 7 | 14 | 30 | 60'),
        'view_window_days?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('0 | 1 | 7 | 14 | 30 | 60'),
        'conversion_report_time?': "'TIME_OF_AD_ACTION' | 'TIME_OF_CONVERSION'",
        'attribution_types?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(ConversionReportAttributionTypeSchema).array()).and(type('unknown[] <= 2')),
        ),
        'reporting_timezone?': ReportingTimeZoneSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/targeting_templates',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'order?': PinterestLibPaginationOrderSchema,
        'include_sizing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'search_query?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/targeting_templates',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', TargetingTemplateCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/targeting_templates',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', TargetingTemplateUpdateRequestReadOrUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/templates',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'order?': PinterestLibPaginationOrderSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/templates/:template_id/reports',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        template_id: type('string').narrow(
          (data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters'),
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'granularity?': GranularitySchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/terms_of_service',
    sValidator(
      'param',
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'include_html?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'tos_type?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
