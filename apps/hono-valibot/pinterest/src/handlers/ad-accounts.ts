import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        include_shared_accounts: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/ad_accounts', sValidator('json', AdAccountCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/ad_accounts/entity_history',
    sValidator(
      'query',
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        entity_id: v.string(),
        entity_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        start_time: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        end_time: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        user_id_filter: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        field_filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        advertiser_id: v.optional(v.string()),
        order: v.optional(OrderSchema),
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ab_tests',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator(
      'query',
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/ab_tests',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', v.array(AbTestCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/ab_tests',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', v.array(AbTestBatchUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ab_tests/:ab_test_id',
    sValidator(
      'param',
      v.object({
        ab_test_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator(
      'query',
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        order: v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING'),
        campaign_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(CampaignIdTypeSchema),
            v.minLength(1),
            v.maxLength(250),
          ),
        ),
        ad_group_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(PinterestLibIntegerFormatTypeSchema),
            v.minLength(1),
            v.maxLength(250),
          ),
        ),
        entity_statuses: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(EntityStatusSchema),
          ),
          ['ACTIVE', 'PAUSED'],
        ),
        translate_interests_to_names: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/ad_groups',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', AdGroupBatchCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/ad_groups',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', AdGroupBatchUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups/analytics',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator(
      'query',
      v.object({
        start_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        end_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        ad_group_ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(AdGroupIdTypeSchema),
          v.minLength(1),
          v.maxLength(250),
        ),
        columns: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ReportingColumnSyncSchema),
        ),
        granularity: GranularitySchema,
        click_window_days: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(0),
                v.literal(1),
                v.literal(7),
                v.literal(14),
                v.literal(30),
                v.literal(60),
              ]),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
        engagement_window_days: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(0),
                v.literal(1),
                v.literal(7),
                v.literal(14),
                v.literal(30),
                v.literal(60),
              ]),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
        view_window_days: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(0),
                v.literal(1),
                v.literal(7),
                v.literal(14),
                v.literal(30),
                v.literal(60),
              ]),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        conversion_report_time: v.optional(
          v.picklist(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']),
          'TIME_OF_AD_ACTION',
        ),
        aggregate_report_rows: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        reporting_timezone: v.optional(ReportingTimeZoneSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/ad_groups/audience_sizing',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', AdGroupAudienceSizingCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups/targeting_analytics',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator(
      'query',
      v.object({
        ad_group_ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(AdGroupIdTypeSchema),
          v.minLength(1),
          v.maxLength(250),
        ),
        start_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        end_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        targeting_types: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(AdsAnalyticsAdGroupTargetingTypeSchema),
          v.minLength(1),
          v.maxLength(14),
        ),
        columns: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ReportingColumnSyncSchema),
        ),
        granularity: GranularitySchema,
        click_window_days: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(0),
                v.literal(1),
                v.literal(7),
                v.literal(14),
                v.literal(30),
                v.literal(60),
              ]),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
        engagement_window_days: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(0),
                v.literal(1),
                v.literal(7),
                v.literal(14),
                v.literal(30),
                v.literal(60),
              ]),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
        view_window_days: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(0),
                v.literal(1),
                v.literal(7),
                v.literal(14),
                v.literal(30),
                v.literal(60),
              ]),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        conversion_report_time: v.optional(
          v.picklist(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']),
          'TIME_OF_AD_ACTION',
        ),
        attribution_types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ConversionReportAttributionTypeSchema),
            v.maxLength(2),
          ),
        ),
        reporting_timezone: v.optional(ReportingTimeZoneSchema),
        sort_columns: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.minLength(1),
            v.maxLength(2),
          ),
        ),
        sort_ascending: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups/:ad_group_id',
    sValidator(
      'param',
      v.object({
        ad_group_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/ad_groups/:ad_group_id/dynamic_titles',
    sValidator(
      'param',
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_group_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    ),
    sValidator('json', DynamicTitlesProcessCSVCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups/:ad_group_id/dynamic_titles/csv',
    sValidator(
      'param',
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_group_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups/:ad_group_id/dynamic_titles/status',
    sValidator(
      'param',
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_group_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups/:ad_group_id/dynamic_titles/uploads',
    sValidator(
      'param',
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_group_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups/:ad_group_id/publisher_blocklists',
    sValidator(
      'param',
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_group_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/ad_groups/:ad_group_id/publisher_blocklists',
    sValidator(
      'param',
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_group_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    ),
    sValidator('json', AdGroupPublisherBlocklistUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/ad_previews',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', AdPreviewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ads',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator(
      'query',
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        order: v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING'),
        campaign_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(CampaignIdTypeSchema),
            v.minLength(1),
            v.maxLength(250),
          ),
        ),
        ad_group_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(PinterestLibIntegerFormatTypeSchema),
            v.minLength(1),
            v.maxLength(250),
          ),
        ),
        ad_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(PinterestLibIntegerFormatTypeSchema),
            v.minLength(1),
            v.maxLength(250),
          ),
        ),
        entity_statuses: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(EntityStatusSchema),
          ),
          ['ACTIVE', 'PAUSED'],
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/ads',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', AdBatchCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/ads',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', AdBatchUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ads/analytics',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator(
      'query',
      v.object({
        pin_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.minLength(1),
            v.maxLength(100),
          ),
        ),
        start_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        end_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        ad_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(PinterestLibIntegerFormatTypeSchema),
            v.minLength(1),
            v.maxLength(250),
          ),
        ),
        columns: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ReportingColumnSyncSchema),
        ),
        granularity: GranularitySchema,
        click_window_days: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(0),
                v.literal(1),
                v.literal(7),
                v.literal(14),
                v.literal(30),
                v.literal(60),
              ]),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
        engagement_window_days: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(0),
                v.literal(1),
                v.literal(7),
                v.literal(14),
                v.literal(30),
                v.literal(60),
              ]),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
        view_window_days: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(0),
                v.literal(1),
                v.literal(7),
                v.literal(14),
                v.literal(30),
                v.literal(60),
              ]),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        conversion_report_time: v.optional(
          v.picklist(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']),
          'TIME_OF_AD_ACTION',
        ),
        campaign_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(CampaignIdTypeSchema),
            v.minLength(1),
            v.maxLength(250),
          ),
        ),
        reporting_timezone: v.optional(ReportingTimeZoneSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ads/targeting_analytics',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator(
      'query',
      v.object({
        ad_ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(PinterestLibIntegerFormatTypeSchema),
          v.minLength(1),
          v.maxLength(250),
        ),
        start_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        end_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        targeting_types: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(AdsAnalyticsAdTargetingTypeSchema),
          v.minLength(1),
          v.maxLength(14),
        ),
        columns: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ReportingColumnSyncSchema),
        ),
        granularity: GranularitySchema,
        click_window_days: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(0),
                v.literal(1),
                v.literal(7),
                v.literal(14),
                v.literal(30),
                v.literal(60),
              ]),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
        engagement_window_days: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(0),
                v.literal(1),
                v.literal(7),
                v.literal(14),
                v.literal(30),
                v.literal(60),
              ]),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
        view_window_days: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(0),
                v.literal(1),
                v.literal(7),
                v.literal(14),
                v.literal(30),
                v.literal(60),
              ]),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        conversion_report_time: v.optional(ConversionReportTimeTypeSchema, 'TIME_OF_AD_ACTION'),
        attribution_types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ConversionReportAttributionTypeSchema),
            v.maxLength(2),
          ),
        ),
        reporting_timezone: v.optional(ReportingTimeZoneSchema),
        sort_columns: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.minLength(1),
            v.maxLength(2),
          ),
        ),
        sort_ascending: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ads/:ad_id',
    sValidator(
      'param',
      v.object({
        ad_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ads_credit/discounts',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator(
      'query',
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/ads_credit/redeem',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', AdsCreditRedeemCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/advertiser_defined_events',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/advertiser_defined_events',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', AdvertiserDefinedEventsCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_accounts/:ad_account_id/advertiser_defined_events',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator(
      'query',
      v.object({
        event_names: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/advertiser_defined_events',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', AdvertiserDefinedEventsCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/allowed_domains',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/analytics',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator(
      'query',
      v.object({
        start_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        end_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        columns: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ReportingColumnSyncSchema),
        ),
        granularity: GranularitySchema,
        click_window_days: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(0),
                v.literal(1),
                v.literal(7),
                v.literal(14),
                v.literal(30),
                v.literal(60),
              ]),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
        engagement_window_days: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(0),
                v.literal(1),
                v.literal(7),
                v.literal(14),
                v.literal(30),
                v.literal(60),
              ]),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
        view_window_days: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(0),
                v.literal(1),
                v.literal(7),
                v.literal(14),
                v.literal(30),
                v.literal(60),
              ]),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        conversion_report_time: v.optional(
          v.picklist(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']),
          'TIME_OF_AD_ACTION',
        ),
        reporting_timezone: v.optional(ReportingTimeZoneSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/audience_insights',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('query', v.object({ audience_insight_type: AudienceInsightTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/audiences',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator(
      'query',
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        order: v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING'),
        ownership_type: v.optional(AudienceOwnershipTypeSchema, 'OWNED'),
        exclude_nca: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/audiences',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', AdAccountsAudienceCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/audiences/ad_accounts/shared',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', AdAccountToAdAccountSharedAudienceUpdateWithRequiredBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/audiences/businesses/shared',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', AdAccountToBusinessSharedAudienceUpdateWithRequiredBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/audiences/shared/accounts',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator(
      'query',
      v.object({
        audience_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        account_type: v.optional(AudienceAccountTypeSchema, 'AD_ACCOUNT'),
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/audiences/:audience_id',
    sValidator(
      'param',
      v.object({
        audience_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/audiences/:audience_id',
    sValidator(
      'param',
      v.object({
        audience_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    ),
    sValidator('json', AdAccountsAudienceUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/bid_floor',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', BidFloorCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/billing_invoice/:billing_invoice_id/download',
    sValidator(
      'param',
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        billing_invoice_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/billing_invoices',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator(
      'query',
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        order: v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING'),
        sort: v.optional(BillingInvoiceSortFieldSchema),
        status: v.optional(BillingInvoiceStatusSchema),
        document_type: v.optional(BillingInvoiceDocumentTypeSchema),
        start_due_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        end_due_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/billing_profiles',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator(
      'query',
      v.object({
        is_active: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/bulk/download',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', BulkDownloadCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/bulk/upsert',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', BulkWriteJobCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/bulk/:bulk_request_id',
    sValidator(
      'param',
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        bulk_request_id: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        include_details: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/campaign_ad_preview',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator(
      'query',
      v.object({
        ad_group_ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(AdGroupIdTypeSchema),
          v.minLength(1),
          v.maxLength(250),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/campaign_ad_preview',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', v.array(CampaignAdPreviewCreateItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_accounts/:ad_account_id/campaign_ad_preview',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator(
      'query',
      v.object({
        ad_group_ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(AdGroupIdTypeSchema),
          v.minLength(1),
          v.maxLength(250),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/campaigns',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator(
      'query',
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        order: v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING'),
        campaign_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(CampaignIdTypeSchema),
            v.minLength(1),
            v.maxLength(250),
          ),
        ),
        entity_statuses: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(EntityStatusSchema),
          ),
          ['ACTIVE', 'PAUSED'],
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/campaigns',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', CampaignBatchCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/campaigns',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', CampaignBatchUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/campaigns/analytics',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator(
      'query',
      v.object({
        start_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        end_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        campaign_ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(CampaignIdRequiredTypeSchema),
          v.minLength(1),
          v.maxLength(250),
        ),
        columns: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ReportingColumnSyncSchema),
        ),
        granularity: GranularitySchema,
        click_window_days: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(0),
                v.literal(1),
                v.literal(7),
                v.literal(14),
                v.literal(30),
                v.literal(60),
              ]),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
        engagement_window_days: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(0),
                v.literal(1),
                v.literal(7),
                v.literal(14),
                v.literal(30),
                v.literal(60),
              ]),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
        view_window_days: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(0),
                v.literal(1),
                v.literal(7),
                v.literal(14),
                v.literal(30),
                v.literal(60),
              ]),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        conversion_report_time: v.optional(
          v.picklist(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']),
          'TIME_OF_AD_ACTION',
        ),
        aggregate_report_rows: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        reporting_timezone: v.optional(ReportingTimeZoneSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/campaigns/delivery_estimates',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', CampaignDeliveryEstimatesCampaignRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/campaigns/targeting_analytics',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator(
      'query',
      v.object({
        campaign_ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(CampaignIdRequiredTypeSchema),
          v.minLength(1),
          v.maxLength(250),
        ),
        start_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        end_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        targeting_types: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(AdsAnalyticsCampaignTargetingTypeSchema),
          v.minLength(1),
          v.maxLength(14),
        ),
        columns: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ReportingColumnSyncSchema),
        ),
        granularity: GranularitySchema,
        click_window_days: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(0),
                v.literal(1),
                v.literal(7),
                v.literal(14),
                v.literal(30),
                v.literal(60),
              ]),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
        engagement_window_days: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(0),
                v.literal(1),
                v.literal(7),
                v.literal(14),
                v.literal(30),
                v.literal(60),
              ]),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
        view_window_days: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(0),
                v.literal(1),
                v.literal(7),
                v.literal(14),
                v.literal(30),
                v.literal(60),
              ]),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        conversion_report_time: v.optional(
          v.picklist(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']),
          'TIME_OF_AD_ACTION',
        ),
        attribution_types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ConversionReportAttributionTypeSchema),
            v.maxLength(2),
          ),
        ),
        reporting_timezone: v.optional(ReportingTimeZoneSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/campaigns/:campaign_id',
    sValidator(
      'param',
      v.object({
        campaign_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/conversion_deletion_requests',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator(
      'query',
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        order: v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/conversion_deletion_requests',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', ConversionDeletionRequestCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/conversion_deletion_requests/:request_id',
    sValidator(
      'param',
      v.object({
        request_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_accounts/:ad_account_id/conversion_deletion_requests/:request_id',
    sValidator(
      'param',
      v.object({
        request_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/conversion_eqs',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator(
      'query',
      v.object({
        lookback_period: LookbackPeriodOptionsSchema,
        source_platform: v.optional(SourcePlatformOptionsSchema),
        ingestion_source: v.optional(IngestionSourceOptionsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/conversion_segments',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', ConversionSegmentCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_accounts/:ad_account_id/conversion_segments/:conversion_segment_id',
    sValidator(
      'param',
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        conversion_segment_id: PinterestLibIntegerFormatTypeSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/conversion_segments/:conversion_segment_id',
    sValidator(
      'param',
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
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
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator(
      'query',
      v.object({
        filter_deleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/conversion_tags',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', ConversionTagCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/conversion_tags/ocpm_eligible',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/conversion_tags/page_visit',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator(
      'query',
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        order: v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/conversion_tags/:conversion_tag_id',
    sValidator(
      'param',
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        conversion_tag_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/customer_lists',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator(
      'query',
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        order: v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING'),
        exclude_nca: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/customer_lists',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', CustomerListCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/customer_lists/:customer_list_id',
    sValidator(
      'param',
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        customer_list_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/customer_lists/:customer_list_id',
    sValidator(
      'param',
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        customer_list_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    ),
    sValidator('json', CustomerListUpdateWithRequiredBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/customer_lists/:customer_list_id/uploads',
    sValidator(
      'param',
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        customer_list_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    ),
    sValidator('json', CustomerListUploadCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/customer_lists/:customer_list_id/uploads/:customer_list_upload_id',
    sValidator(
      'param',
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        customer_list_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        customer_list_upload_id: PinterestLibIntegerFormatTypeSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/customer_lists/:customer_list_id/uploads/:customer_list_upload_id/run',
    sValidator(
      'param',
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        customer_list_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        customer_list_upload_id: PinterestLibIntegerFormatTypeSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/customer_segments',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator(
      'query',
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        order: v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING'),
        include_sizing: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        search_query: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/customer_segments',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', CustomerSegmentCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/customer_segments',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', CustomerSegmentUpdateRequestUpdateWithRequiredBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/events',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          test: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('json', ConversionEventsCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/insights/audiences',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/keywords',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator(
      'query',
      v.object({
        campaign_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        ad_group_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        ad_group_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(PinterestLibIntegerFormatTypeSchema),
            v.minLength(1),
            v.maxLength(250),
          ),
        ),
        match_types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(MatchTypeSchema),
            v.minLength(1),
            v.maxLength(5),
          ),
        ),
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/keywords',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', KeywordsCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/keywords',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', KeywordsUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/keywords/metrics',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator(
      'query',
      v.object({
        country_code: v.string(),
        keywords: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.minLength(1),
          v.maxLength(2000),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/labels',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator(
      'query',
      v.object({
        campaign_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(CampaignIdTypeSchema),
            v.minLength(1),
            v.maxLength(250),
          ),
        ),
        label_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(QueryLabelIdsItemsSchema),
            v.minLength(1),
            v.maxLength(250),
          ),
        ),
        entity_statuses: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(QueryLabelEntityStatusesItemsSchema),
          ),
          ['ACTIVE'],
        ),
        label_types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(QueryLabelTypesItemsSchema),
          ),
          ['BRAND', 'CUSTOM'],
        ),
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/labels',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', LabelCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/labels',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', LabelUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/labels/:label_id/apply',
    sValidator(
      'param',
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        label_id: v.string(),
      }),
    ),
    sValidator('json', LabeledEntitiesCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/labels/:label_id/remove',
    sValidator(
      'param',
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        label_id: v.string(),
      }),
    ),
    sValidator('json', LabeledEntitiesCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/lead_forms',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator(
      'query',
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        order: v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/lead_forms',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', LeadFormsCreateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/lead_forms',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', LeadFormsUpdateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/lead_forms/:lead_form_id',
    sValidator(
      'param',
      v.object({
        lead_form_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/lead_forms/:lead_form_id/test',
    sValidator(
      'param',
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        lead_form_id: v.pipe(v.string(), v.regex(/^\d+$/)),
      }),
    ),
    sValidator('json', LeadFormTestCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/leads/subscriptions',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator(
      'query',
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/leads/subscriptions',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', LeadSubscriptionPostParamsCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/leads/subscriptions/:subscription_id',
    sValidator(
      'param',
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        subscription_id: v.pipe(v.string(), v.regex(/^\d+$/)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_accounts/:ad_account_id/leads/subscriptions/:subscription_id',
    sValidator(
      'param',
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        subscription_id: v.pipe(v.string(), v.regex(/^\d+$/)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/leads_export',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', LeadsExportsCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/leads_export/:leads_export_id',
    sValidator(
      'param',
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        leads_export_id: v.pipe(v.string(), v.regex(/^\d+$/)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/mmm_reports',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('query', v.object({ token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/mmm_reports',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', MMMReportCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/msot/events',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', ConversionMSOTEventsCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/order_lines',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator(
      'query',
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        order: v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/order_lines/:order_line_id',
    sValidator(
      'param',
      v.object({
        order_line_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/pins/analytics',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator(
      'query',
      v.object({
        campaign_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        pin_ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(PinterestLibIntegerFormatTypeSchema),
          v.minLength(1),
          v.maxLength(100),
        ),
        start_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        end_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        columns: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ReportingColumnSyncSchema),
        ),
        granularity: GranularitySchema,
        click_window_days: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(0),
                v.literal(1),
                v.literal(7),
                v.literal(14),
                v.literal(30),
                v.literal(60),
              ]),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
        engagement_window_days: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(0),
                v.literal(1),
                v.literal(7),
                v.literal(14),
                v.literal(30),
                v.literal(60),
              ]),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
        view_window_days: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(0),
                v.literal(1),
                v.literal(7),
                v.literal(14),
                v.literal(30),
                v.literal(60),
              ]),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        conversion_report_time: v.optional(
          v.picklist(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']),
          'TIME_OF_AD_ACTION',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/product_group_promotions',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator(
      'query',
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        order: v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING'),
        product_group_promotion_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(PinterestLibIntegerFormatTypeSchema),
            v.minLength(1),
            v.maxLength(250),
          ),
        ),
        entity_statuses: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(EntityStatusSchema),
          ),
          ['ACTIVE', 'PAUSED'],
        ),
        ad_group_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/product_group_promotions',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', ProductGroupPromotionsCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/product_group_promotions',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', ProductGroupPromotionsUpdateWithRequiredBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/product_group_promotions/:product_group_promotion_id',
    sValidator(
      'param',
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        product_group_promotion_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/product_groups/analytics',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator(
      'query',
      v.object({
        start_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        end_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        product_group_ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ProductGroupIdTypeSchema),
          v.minLength(1),
          v.maxLength(250),
        ),
        columns: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ReportingColumnSyncSchema),
        ),
        granularity: GranularitySchema,
        click_window_days: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(0),
                v.literal(1),
                v.literal(7),
                v.literal(14),
                v.literal(30),
                v.literal(60),
              ]),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
        engagement_window_days: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(0),
                v.literal(1),
                v.literal(7),
                v.literal(14),
                v.literal(30),
                v.literal(60),
              ]),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
        view_window_days: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(0),
                v.literal(1),
                v.literal(7),
                v.literal(14),
                v.literal(30),
                v.literal(60),
              ]),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        conversion_report_time: v.optional(
          v.picklist(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']),
          'TIME_OF_AD_ACTION',
        ),
        reporting_timezone: v.optional(ReportingTimeZoneSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/promotion_applied_entities',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator(
      'query',
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        order: v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING'),
        promotion_ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.minLength(1),
          v.maxLength(50),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/promotions',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator(
      'query',
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        order: v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/promotions',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', PromotionCreateBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/promotions',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', PromotionUpdateBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/promotions/:promotion_id',
    sValidator(
      'param',
      v.object({
        promotion_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_accounts/:ad_account_id/promotions/:promotion_id',
    sValidator(
      'param',
      v.object({
        promotion_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/publisher_blocklists',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/publisher_blocklists',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', PublisherBlocklistUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/reports',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('query', v.object({ token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/reports',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', AdsAnalyticsCreateAsyncRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/reports/brand_category_sku',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('query', v.object({ token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/reports/brand_category_sku',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', ConversionProductReportCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_accounts/:ad_account_id/sandbox',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/schedules',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator(
      'query',
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        order: v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING'),
        schedule_statuses: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ScheduleStatusSchema),
          ),
        ),
        schedule_type: v.optional(ScheduleTypeSchema),
        entity_ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(EntityIdSchema),
          v.minLength(1),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/schedules',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', v.array(ScheduleCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/schedules',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', v.array(ScheduleBatchUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ssio/accounts',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/ssio/insertion_orders',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', SSIOInsertionOrderCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/ssio/insertion_orders',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', SSIOInsertionOrderUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ssio/insertion_orders/status',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator(
      'query',
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ssio/insertion_orders/:pin_order_id/status',
    sValidator(
      'param',
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        pin_order_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ssio/order_lines',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator(
      'query',
      v.object({
        pin_order_id: v.optional(v.string()),
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/targeting_analytics',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator(
      'query',
      v.object({
        start_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        end_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        targeting_types: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(AdsAnalyticsAccountTargetingTypeSchema),
          v.minLength(1),
          v.maxLength(15),
        ),
        columns: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ReportingColumnSyncSchema),
        ),
        granularity: GranularitySchema,
        click_window_days: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(0),
                v.literal(1),
                v.literal(7),
                v.literal(14),
                v.literal(30),
                v.literal(60),
              ]),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
        engagement_window_days: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(0),
                v.literal(1),
                v.literal(7),
                v.literal(14),
                v.literal(30),
                v.literal(60),
              ]),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
        view_window_days: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(0),
                v.literal(1),
                v.literal(7),
                v.literal(14),
                v.literal(30),
                v.literal(60),
              ]),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        conversion_report_time: v.optional(
          v.picklist(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']),
          'TIME_OF_AD_ACTION',
        ),
        attribution_types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ConversionReportAttributionTypeSchema),
            v.maxLength(2),
          ),
        ),
        reporting_timezone: v.optional(ReportingTimeZoneSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/targeting_templates',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator(
      'query',
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        order: v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING'),
        include_sizing: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        search_query: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/targeting_templates',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', TargetingTemplateCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/targeting_templates',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator('json', TargetingTemplateUpdateRequestReadOrUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/templates',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator(
      'query',
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        order: v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/templates/:template_id/reports',
    sValidator(
      'param',
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        template_id: v.pipe(v.string(), v.maxCodePoints(18)),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          start_date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          end_date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          granularity: GranularitySchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/terms_of_service',
    sValidator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    sValidator(
      'query',
      v.object({
        include_html: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        tos_type: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
