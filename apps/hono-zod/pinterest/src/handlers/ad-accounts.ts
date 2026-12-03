import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        include_shared_accounts: z.stringbool().default(true).exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/ad_accounts', sValidator('json', AdAccountCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/ad_accounts/entity_history',
    sValidator(
      'query',
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        entity_id: z.string(),
        entity_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        start_time: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        end_time: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        user_id_filter: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        field_filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        advertiser_id: z.string().exactOptional(),
        order: OrderSchema.exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ab_tests',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator(
      'query',
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/ab_tests',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', z.array(AbTestCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/ab_tests',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', z.array(AbTestBatchUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ab_tests/:ab_test_id',
    sValidator(
      'param',
      z.object({
        ab_test_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator(
      'query',
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
        order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
        campaign_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CampaignIdTypeSchema).min(1).max(250),
          )
          .exactOptional(),
        ad_group_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(PinterestLibIntegerFormatTypeSchema).min(1).max(250),
          )
          .exactOptional(),
        entity_statuses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EntityStatusSchema),
          )
          .default(['ACTIVE', 'PAUSED'])
          .exactOptional(),
        translate_interests_to_names: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/ad_groups',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', AdGroupBatchCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/ad_groups',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', AdGroupBatchUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups/analytics',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator(
      'query',
      z.object({
        start_date: z.iso.date(),
        end_date: z.iso.date(),
        ad_group_ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(AdGroupIdTypeSchema).min(1).max(250),
        ),
        columns: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ReportingColumnSyncSchema),
        ),
        granularity: GranularitySchema,
        click_window_days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(7),
              z.literal(14),
              z.literal(30),
              z.literal(60),
            ]),
          )
          .default(30)
          .exactOptional(),
        engagement_window_days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(7),
              z.literal(14),
              z.literal(30),
              z.literal(60),
            ]),
          )
          .default(30)
          .exactOptional(),
        view_window_days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(7),
              z.literal(14),
              z.literal(30),
              z.literal(60),
            ]),
          )
          .default(1)
          .exactOptional(),
        conversion_report_time: z
          .enum(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION'])
          .default('TIME_OF_AD_ACTION')
          .exactOptional(),
        aggregate_report_rows: z.stringbool().default(false).exactOptional(),
        reporting_timezone: ReportingTimeZoneSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/ad_groups/audience_sizing',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', AdGroupAudienceSizingCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups/targeting_analytics',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator(
      'query',
      z.object({
        ad_group_ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(AdGroupIdTypeSchema).min(1).max(250),
        ),
        start_date: z.iso.date(),
        end_date: z.iso.date(),
        targeting_types: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(AdsAnalyticsAdGroupTargetingTypeSchema).min(1).max(14),
        ),
        columns: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ReportingColumnSyncSchema),
        ),
        granularity: GranularitySchema,
        click_window_days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(7),
              z.literal(14),
              z.literal(30),
              z.literal(60),
            ]),
          )
          .default(30)
          .exactOptional(),
        engagement_window_days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(7),
              z.literal(14),
              z.literal(30),
              z.literal(60),
            ]),
          )
          .default(30)
          .exactOptional(),
        view_window_days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(7),
              z.literal(14),
              z.literal(30),
              z.literal(60),
            ]),
          )
          .default(1)
          .exactOptional(),
        conversion_report_time: z
          .enum(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION'])
          .default('TIME_OF_AD_ACTION')
          .exactOptional(),
        attribution_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ConversionReportAttributionTypeSchema).max(2),
          )
          .exactOptional(),
        reporting_timezone: ReportingTimeZoneSchema.exactOptional(),
        sort_columns: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).min(1).max(2),
          )
          .exactOptional(),
        sort_ascending: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups/:ad_group_id',
    sValidator(
      'param',
      z.object({
        ad_group_id: z.string().regex(/^\d+$/).max(18),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/ad_groups/:ad_group_id/dynamic_titles',
    sValidator(
      'param',
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        ad_group_id: z.string().regex(/^\d+$/).max(18),
      }),
    ),
    sValidator('json', DynamicTitlesProcessCSVCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups/:ad_group_id/dynamic_titles/csv',
    sValidator(
      'param',
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        ad_group_id: z.string().regex(/^\d+$/).max(18),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups/:ad_group_id/dynamic_titles/status',
    sValidator(
      'param',
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        ad_group_id: z.string().regex(/^\d+$/).max(18),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups/:ad_group_id/dynamic_titles/uploads',
    sValidator(
      'param',
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        ad_group_id: z.string().regex(/^\d+$/).max(18),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups/:ad_group_id/publisher_blocklists',
    sValidator(
      'param',
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        ad_group_id: z.string().regex(/^\d+$/).max(18),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/ad_groups/:ad_group_id/publisher_blocklists',
    sValidator(
      'param',
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        ad_group_id: z.string().regex(/^\d+$/).max(18),
      }),
    ),
    sValidator('json', AdGroupPublisherBlocklistUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/ad_previews',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', AdPreviewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ads',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator(
      'query',
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
        order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
        campaign_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CampaignIdTypeSchema).min(1).max(250),
          )
          .exactOptional(),
        ad_group_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(PinterestLibIntegerFormatTypeSchema).min(1).max(250),
          )
          .exactOptional(),
        ad_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(PinterestLibIntegerFormatTypeSchema).min(1).max(250),
          )
          .exactOptional(),
        entity_statuses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EntityStatusSchema),
          )
          .default(['ACTIVE', 'PAUSED'])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/ads',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', AdBatchCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/ads',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', AdBatchUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ads/analytics',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator(
      'query',
      z.object({
        pin_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).min(1).max(100),
          )
          .exactOptional(),
        start_date: z.iso.date(),
        end_date: z.iso.date(),
        ad_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(PinterestLibIntegerFormatTypeSchema).min(1).max(250),
          )
          .exactOptional(),
        columns: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ReportingColumnSyncSchema),
        ),
        granularity: GranularitySchema,
        click_window_days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(7),
              z.literal(14),
              z.literal(30),
              z.literal(60),
            ]),
          )
          .default(30)
          .exactOptional(),
        engagement_window_days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(7),
              z.literal(14),
              z.literal(30),
              z.literal(60),
            ]),
          )
          .default(30)
          .exactOptional(),
        view_window_days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(7),
              z.literal(14),
              z.literal(30),
              z.literal(60),
            ]),
          )
          .default(1)
          .exactOptional(),
        conversion_report_time: z
          .enum(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION'])
          .default('TIME_OF_AD_ACTION')
          .exactOptional(),
        campaign_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CampaignIdTypeSchema).min(1).max(250),
          )
          .exactOptional(),
        reporting_timezone: ReportingTimeZoneSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ads/targeting_analytics',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator(
      'query',
      z.object({
        ad_ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(PinterestLibIntegerFormatTypeSchema).min(1).max(250),
        ),
        start_date: z.iso.date(),
        end_date: z.iso.date(),
        targeting_types: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(AdsAnalyticsAdTargetingTypeSchema).min(1).max(14),
        ),
        columns: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ReportingColumnSyncSchema),
        ),
        granularity: GranularitySchema,
        click_window_days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(7),
              z.literal(14),
              z.literal(30),
              z.literal(60),
            ]),
          )
          .default(30)
          .exactOptional(),
        engagement_window_days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(7),
              z.literal(14),
              z.literal(30),
              z.literal(60),
            ]),
          )
          .default(30)
          .exactOptional(),
        view_window_days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(7),
              z.literal(14),
              z.literal(30),
              z.literal(60),
            ]),
          )
          .default(1)
          .exactOptional(),
        conversion_report_time:
          ConversionReportTimeTypeSchema.default('TIME_OF_AD_ACTION').exactOptional(),
        attribution_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ConversionReportAttributionTypeSchema).max(2),
          )
          .exactOptional(),
        reporting_timezone: ReportingTimeZoneSchema.exactOptional(),
        sort_columns: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).min(1).max(2),
          )
          .exactOptional(),
        sort_ascending: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ads/:ad_id',
    sValidator(
      'param',
      z.object({
        ad_id: z.string().regex(/^\d+$/).max(18),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ads_credit/discounts',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator(
      'query',
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/ads_credit/redeem',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', AdsCreditRedeemCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/advertiser_defined_events',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/advertiser_defined_events',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', AdvertiserDefinedEventsCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_accounts/:ad_account_id/advertiser_defined_events',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator(
      'query',
      z.object({
        event_names: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/advertiser_defined_events',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', AdvertiserDefinedEventsCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/allowed_domains',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/analytics',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator(
      'query',
      z.object({
        start_date: z.iso.date(),
        end_date: z.iso.date(),
        columns: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ReportingColumnSyncSchema),
        ),
        granularity: GranularitySchema,
        click_window_days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(7),
              z.literal(14),
              z.literal(30),
              z.literal(60),
            ]),
          )
          .default(30)
          .exactOptional(),
        engagement_window_days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(7),
              z.literal(14),
              z.literal(30),
              z.literal(60),
            ]),
          )
          .default(30)
          .exactOptional(),
        view_window_days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(7),
              z.literal(14),
              z.literal(30),
              z.literal(60),
            ]),
          )
          .default(1)
          .exactOptional(),
        conversion_report_time: z
          .enum(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION'])
          .default('TIME_OF_AD_ACTION')
          .exactOptional(),
        reporting_timezone: ReportingTimeZoneSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/audience_insights',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('query', z.object({ audience_insight_type: AudienceInsightTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/audiences',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator(
      'query',
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
        order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
        ownership_type: AudienceOwnershipTypeSchema.default('OWNED').exactOptional(),
        exclude_nca: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/audiences',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', AdAccountsAudienceCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/audiences/ad_accounts/shared',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', AdAccountToAdAccountSharedAudienceUpdateWithRequiredBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/audiences/businesses/shared',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', AdAccountToBusinessSharedAudienceUpdateWithRequiredBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/audiences/shared/accounts',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator(
      'query',
      z.object({
        audience_id: z.string().regex(/^\d+$/).max(18),
        account_type: AudienceAccountTypeSchema.default('AD_ACCOUNT'),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/audiences/:audience_id',
    sValidator(
      'param',
      z.object({
        audience_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/audiences/:audience_id',
    sValidator(
      'param',
      z.object({
        audience_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
      }),
    ),
    sValidator('json', AdAccountsAudienceUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/bid_floor',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', BidFloorCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/billing_invoice/:billing_invoice_id/download',
    sValidator(
      'param',
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        billing_invoice_id: z.string().regex(/^\d+$/).max(18),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/billing_invoices',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator(
      'query',
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
        order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
        sort: BillingInvoiceSortFieldSchema.exactOptional(),
        status: BillingInvoiceStatusSchema.exactOptional(),
        document_type: BillingInvoiceDocumentTypeSchema.exactOptional(),
        start_due_date: z.iso.date().exactOptional(),
        end_due_date: z.iso.date().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/billing_profiles',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator(
      'query',
      z.object({
        is_active: z.stringbool(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/bulk/download',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', BulkDownloadCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/bulk/upsert',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', BulkWriteJobCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/bulk/:bulk_request_id',
    sValidator(
      'param',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18), bulk_request_id: z.string() }),
    ),
    sValidator(
      'query',
      z.object({ include_details: z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/campaign_ad_preview',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator(
      'query',
      z.object({
        ad_group_ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(AdGroupIdTypeSchema).min(1).max(250),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/campaign_ad_preview',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', z.array(CampaignAdPreviewCreateItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_accounts/:ad_account_id/campaign_ad_preview',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator(
      'query',
      z.object({
        ad_group_ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(AdGroupIdTypeSchema).min(1).max(250),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/campaigns',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator(
      'query',
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
        order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
        campaign_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CampaignIdTypeSchema).min(1).max(250),
          )
          .exactOptional(),
        entity_statuses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EntityStatusSchema),
          )
          .default(['ACTIVE', 'PAUSED'])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/campaigns',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', CampaignBatchCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/campaigns',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', CampaignBatchUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/campaigns/analytics',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator(
      'query',
      z.object({
        start_date: z.iso.date(),
        end_date: z.iso.date(),
        campaign_ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(CampaignIdRequiredTypeSchema).min(1).max(250),
        ),
        columns: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ReportingColumnSyncSchema),
        ),
        granularity: GranularitySchema,
        click_window_days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(7),
              z.literal(14),
              z.literal(30),
              z.literal(60),
            ]),
          )
          .default(30)
          .exactOptional(),
        engagement_window_days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(7),
              z.literal(14),
              z.literal(30),
              z.literal(60),
            ]),
          )
          .default(30)
          .exactOptional(),
        view_window_days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(7),
              z.literal(14),
              z.literal(30),
              z.literal(60),
            ]),
          )
          .default(1)
          .exactOptional(),
        conversion_report_time: z
          .enum(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION'])
          .default('TIME_OF_AD_ACTION')
          .exactOptional(),
        aggregate_report_rows: z.stringbool().default(false).exactOptional(),
        reporting_timezone: ReportingTimeZoneSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/campaigns/delivery_estimates',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', CampaignDeliveryEstimatesCampaignRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/campaigns/targeting_analytics',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator(
      'query',
      z.object({
        campaign_ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(CampaignIdRequiredTypeSchema).min(1).max(250),
        ),
        start_date: z.iso.date(),
        end_date: z.iso.date(),
        targeting_types: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(AdsAnalyticsCampaignTargetingTypeSchema).min(1).max(14),
        ),
        columns: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ReportingColumnSyncSchema),
        ),
        granularity: GranularitySchema,
        click_window_days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(7),
              z.literal(14),
              z.literal(30),
              z.literal(60),
            ]),
          )
          .default(30)
          .exactOptional(),
        engagement_window_days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(7),
              z.literal(14),
              z.literal(30),
              z.literal(60),
            ]),
          )
          .default(30)
          .exactOptional(),
        view_window_days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(7),
              z.literal(14),
              z.literal(30),
              z.literal(60),
            ]),
          )
          .default(1)
          .exactOptional(),
        conversion_report_time: z
          .enum(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION'])
          .default('TIME_OF_AD_ACTION')
          .exactOptional(),
        attribution_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ConversionReportAttributionTypeSchema).max(2),
          )
          .exactOptional(),
        reporting_timezone: ReportingTimeZoneSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/campaigns/:campaign_id',
    sValidator(
      'param',
      z.object({
        campaign_id: z.string().regex(/^\d+$/).max(18),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/conversion_deletion_requests',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator(
      'query',
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
        order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/conversion_deletion_requests',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', ConversionDeletionRequestCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/conversion_deletion_requests/:request_id',
    sValidator(
      'param',
      z.object({
        request_id: z.string().regex(/^\d+$/).max(18),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_accounts/:ad_account_id/conversion_deletion_requests/:request_id',
    sValidator(
      'param',
      z.object({
        request_id: z.string().regex(/^\d+$/).max(18),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/conversion_eqs',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator(
      'query',
      z.object({
        lookback_period: LookbackPeriodOptionsSchema,
        source_platform: SourcePlatformOptionsSchema.exactOptional(),
        ingestion_source: IngestionSourceOptionsSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/conversion_segments',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', ConversionSegmentCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_accounts/:ad_account_id/conversion_segments/:conversion_segment_id',
    sValidator(
      'param',
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        conversion_segment_id: PinterestLibIntegerFormatTypeSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/conversion_segments/:conversion_segment_id',
    sValidator(
      'param',
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        conversion_segment_id: PinterestLibIntegerFormatTypeSchema,
      }),
    ),
    sValidator('json', ConversionSegmentUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/conversion_tags',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator(
      'query',
      z.object({ filter_deleted: z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/conversion_tags',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', ConversionTagCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/conversion_tags/ocpm_eligible',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/conversion_tags/page_visit',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator(
      'query',
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
        order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/conversion_tags/:conversion_tag_id',
    sValidator(
      'param',
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        conversion_tag_id: z.string().regex(/^\d+$/).max(18),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/customer_lists',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator(
      'query',
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
        order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
        exclude_nca: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/customer_lists',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', CustomerListCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/customer_lists/:customer_list_id',
    sValidator(
      'param',
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        customer_list_id: z.string().regex(/^\d+$/).max(18),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/customer_lists/:customer_list_id',
    sValidator(
      'param',
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        customer_list_id: z.string().regex(/^\d+$/).max(18),
      }),
    ),
    sValidator('json', CustomerListUpdateWithRequiredBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/customer_lists/:customer_list_id/uploads',
    sValidator(
      'param',
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        customer_list_id: z.string().regex(/^\d+$/).max(18),
      }),
    ),
    sValidator('json', CustomerListUploadCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/customer_lists/:customer_list_id/uploads/:customer_list_upload_id',
    sValidator(
      'param',
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        customer_list_id: z.string().regex(/^\d+$/).max(18),
        customer_list_upload_id: PinterestLibIntegerFormatTypeSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/customer_lists/:customer_list_id/uploads/:customer_list_upload_id/run',
    sValidator(
      'param',
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        customer_list_id: z.string().regex(/^\d+$/).max(18),
        customer_list_upload_id: PinterestLibIntegerFormatTypeSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/customer_segments',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator(
      'query',
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
        order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
        include_sizing: z.stringbool().default(false).exactOptional(),
        search_query: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/customer_segments',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', CustomerSegmentCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/customer_segments',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', CustomerSegmentUpdateRequestUpdateWithRequiredBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/events',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('query', z.object({ test: z.stringbool().exactOptional() })),
    sValidator('json', ConversionEventsCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/insights/audiences',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/keywords',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator(
      'query',
      z.object({
        campaign_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        ad_group_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        ad_group_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(PinterestLibIntegerFormatTypeSchema).min(1).max(250),
          )
          .exactOptional(),
        match_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(MatchTypeSchema).min(1).max(5),
          )
          .exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/keywords',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', KeywordsCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/keywords',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', KeywordsUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/keywords/metrics',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator(
      'query',
      z.object({
        country_code: z.string(),
        keywords: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).min(1).max(2000),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/labels',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator(
      'query',
      z.object({
        campaign_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CampaignIdTypeSchema).min(1).max(250),
          )
          .exactOptional(),
        label_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(QueryLabelIdsItemsSchema).min(1).max(250),
          )
          .exactOptional(),
        entity_statuses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(QueryLabelEntityStatusesItemsSchema),
          )
          .default(['ACTIVE'])
          .exactOptional(),
        label_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(QueryLabelTypesItemsSchema),
          )
          .default(['BRAND', 'CUSTOM'])
          .exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/labels',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', LabelCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/labels',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', LabelUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/labels/:label_id/apply',
    sValidator(
      'param',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18), label_id: z.string() }),
    ),
    sValidator('json', LabeledEntitiesCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/labels/:label_id/remove',
    sValidator(
      'param',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18), label_id: z.string() }),
    ),
    sValidator('json', LabeledEntitiesCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/lead_forms',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator(
      'query',
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
        order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/lead_forms',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', LeadFormsCreateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/lead_forms',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', LeadFormsUpdateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/lead_forms/:lead_form_id',
    sValidator(
      'param',
      z.object({
        lead_form_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/lead_forms/:lead_form_id/test',
    sValidator(
      'param',
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        lead_form_id: z.string().regex(/^\d+$/),
      }),
    ),
    sValidator('json', LeadFormTestCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/leads/subscriptions',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator(
      'query',
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/leads/subscriptions',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', LeadSubscriptionPostParamsCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/leads/subscriptions/:subscription_id',
    sValidator(
      'param',
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        subscription_id: z.string().regex(/^\d+$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_accounts/:ad_account_id/leads/subscriptions/:subscription_id',
    sValidator(
      'param',
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        subscription_id: z.string().regex(/^\d+$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/leads_export',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', LeadsExportsCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/leads_export/:leads_export_id',
    sValidator(
      'param',
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        leads_export_id: z.string().regex(/^\d+$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/mmm_reports',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('query', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/mmm_reports',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', MMMReportCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/msot/events',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', ConversionMSOTEventsCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/order_lines',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator(
      'query',
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
        order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/order_lines/:order_line_id',
    sValidator(
      'param',
      z.object({
        order_line_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/pins/analytics',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator(
      'query',
      z.object({
        campaign_id: z.string().regex(/^\d+$/).max(18),
        pin_ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(PinterestLibIntegerFormatTypeSchema).min(1).max(100),
        ),
        start_date: z.iso.date(),
        end_date: z.iso.date(),
        columns: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ReportingColumnSyncSchema),
        ),
        granularity: GranularitySchema,
        click_window_days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(7),
              z.literal(14),
              z.literal(30),
              z.literal(60),
            ]),
          )
          .default(30)
          .exactOptional(),
        engagement_window_days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(7),
              z.literal(14),
              z.literal(30),
              z.literal(60),
            ]),
          )
          .default(30)
          .exactOptional(),
        view_window_days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(7),
              z.literal(14),
              z.literal(30),
              z.literal(60),
            ]),
          )
          .default(1)
          .exactOptional(),
        conversion_report_time: z
          .enum(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION'])
          .default('TIME_OF_AD_ACTION')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/product_group_promotions',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator(
      'query',
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
        order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
        product_group_promotion_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(PinterestLibIntegerFormatTypeSchema).min(1).max(250),
          )
          .exactOptional(),
        entity_statuses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EntityStatusSchema),
          )
          .default(['ACTIVE', 'PAUSED'])
          .exactOptional(),
        ad_group_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/product_group_promotions',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', ProductGroupPromotionsCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/product_group_promotions',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', ProductGroupPromotionsUpdateWithRequiredBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/product_group_promotions/:product_group_promotion_id',
    sValidator(
      'param',
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        product_group_promotion_id: z.string().regex(/^\d+$/).max(18),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/product_groups/analytics',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator(
      'query',
      z.object({
        start_date: z.iso.date(),
        end_date: z.iso.date(),
        product_group_ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ProductGroupIdTypeSchema).min(1).max(250),
        ),
        columns: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ReportingColumnSyncSchema),
        ),
        granularity: GranularitySchema,
        click_window_days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(7),
              z.literal(14),
              z.literal(30),
              z.literal(60),
            ]),
          )
          .default(30)
          .exactOptional(),
        engagement_window_days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(7),
              z.literal(14),
              z.literal(30),
              z.literal(60),
            ]),
          )
          .default(30)
          .exactOptional(),
        view_window_days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(7),
              z.literal(14),
              z.literal(30),
              z.literal(60),
            ]),
          )
          .default(1)
          .exactOptional(),
        conversion_report_time: z
          .enum(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION'])
          .default('TIME_OF_AD_ACTION')
          .exactOptional(),
        reporting_timezone: ReportingTimeZoneSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/promotion_applied_entities',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator(
      'query',
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
        order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
        promotion_ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).min(1).max(50),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/promotions',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator(
      'query',
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
        order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/promotions',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', PromotionCreateBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/promotions',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', PromotionUpdateBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/promotions/:promotion_id',
    sValidator(
      'param',
      z.object({
        promotion_id: z.string().regex(/^\d+$/).max(18),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_accounts/:ad_account_id/promotions/:promotion_id',
    sValidator(
      'param',
      z.object({
        promotion_id: z.string().regex(/^\d+$/).max(18),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/publisher_blocklists',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/publisher_blocklists',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', PublisherBlocklistUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/reports',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('query', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/reports',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', AdsAnalyticsCreateAsyncRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/reports/brand_category_sku',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('query', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/reports/brand_category_sku',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', ConversionProductReportCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_accounts/:ad_account_id/sandbox',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/schedules',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator(
      'query',
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
        order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
        schedule_statuses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ScheduleStatusSchema),
          )
          .exactOptional(),
        schedule_type: ScheduleTypeSchema.exactOptional(),
        entity_ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(EntityIdSchema).min(1),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/schedules',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', z.array(ScheduleCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/schedules',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', z.array(ScheduleBatchUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ssio/accounts',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/ssio/insertion_orders',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', SSIOInsertionOrderCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/ssio/insertion_orders',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', SSIOInsertionOrderUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ssio/insertion_orders/status',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator(
      'query',
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ssio/insertion_orders/:pin_order_id/status',
    sValidator(
      'param',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18), pin_order_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ssio/order_lines',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator(
      'query',
      z.object({
        pin_order_id: z.string().exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/targeting_analytics',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator(
      'query',
      z.object({
        start_date: z.iso.date(),
        end_date: z.iso.date(),
        targeting_types: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(AdsAnalyticsAccountTargetingTypeSchema).min(1).max(15),
        ),
        columns: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ReportingColumnSyncSchema),
        ),
        granularity: GranularitySchema,
        click_window_days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(7),
              z.literal(14),
              z.literal(30),
              z.literal(60),
            ]),
          )
          .default(30)
          .exactOptional(),
        engagement_window_days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(7),
              z.literal(14),
              z.literal(30),
              z.literal(60),
            ]),
          )
          .default(30)
          .exactOptional(),
        view_window_days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(7),
              z.literal(14),
              z.literal(30),
              z.literal(60),
            ]),
          )
          .default(1)
          .exactOptional(),
        conversion_report_time: z
          .enum(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION'])
          .default('TIME_OF_AD_ACTION')
          .exactOptional(),
        attribution_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ConversionReportAttributionTypeSchema).max(2),
          )
          .exactOptional(),
        reporting_timezone: ReportingTimeZoneSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/targeting_templates',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator(
      'query',
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
        order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
        include_sizing: z.stringbool().default(false).exactOptional(),
        search_query: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/targeting_templates',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', TargetingTemplateCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/targeting_templates',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator('json', TargetingTemplateUpdateRequestReadOrUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/templates',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator(
      'query',
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
        order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/templates/:template_id/reports',
    sValidator(
      'param',
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        template_id: z.string().max(18),
      }),
    ),
    sValidator(
      'query',
      z.object({
        start_date: z.iso.date().exactOptional(),
        end_date: z.iso.date().exactOptional(),
        granularity: GranularitySchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/terms_of_service',
    sValidator('param', z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) })),
    sValidator(
      'query',
      z.object({
        include_html: z.stringbool().default(false).exactOptional(),
        tos_type: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
