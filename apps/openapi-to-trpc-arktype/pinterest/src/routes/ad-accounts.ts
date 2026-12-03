import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AbTestBatchUpdateSchema,
  AbTestCreateSchema,
  AbTestSchema,
  AccountTemplateSchema,
  AdAccountAnalyticsItemsSchema,
  AdAccountCreateSchema,
  AdAccountSchema,
  AdAccountToAdAccountSharedAudienceSchema,
  AdAccountToBusinessSharedAudienceSchema,
  AdAccountsAudienceRuleSchema,
  AdAccountsAudienceSchema,
  AdAdsAnalyticsAsyncTargetingTypesSchema,
  AdBatchCreateRequestSchema,
  AdBatchUpdateRequestSchema,
  AdBatchWriteResponseModelSchema,
  AdGroupAudienceSizingCreativeTypesSchema,
  AdGroupAudienceSizingKeywordSchema,
  AdGroupAudienceSizingProductGroupIdSchema,
  AdGroupAudienceSizingSchema,
  AdGroupBatchCreateRequestSchema,
  AdGroupBatchResponseDataSchema,
  AdGroupBatchUpdateRequestSchema,
  AdGroupIdTypeSchema,
  AdGroupSchema,
  AdGroupSummaryStatusSchema,
  AdGroupsAnalyticsMetricsSchema,
  AdPinAnalyticsSchema,
  AdPreviewRequestSchema,
  AdPreviewURLResponseSchema,
  AdSchema,
  AdgroupPlacementGroupTypeSchema,
  AdsAnalyticsAccountTargetingTypeSchema,
  AdsAnalyticsAdGroupTargetingTypeSchema,
  AdsAnalyticsAdTargetingTypeSchema,
  AdsAnalyticsCampaignTargetingTypeSchema,
  AdsAnalyticsCreateAsyncResponseSchema,
  AdsAnalyticsGetAsyncResponseSchema,
  AdsAnalyticsMetricsFilterSchema,
  AdsAnalyticsSchema,
  AdsCreditDiscountsResponseSchema,
  AdsCreditRedeemSchema,
  AdvertiserDefinedEventInputSchema,
  AdvertiserDefinedEventProcessingRecordSchema,
  AdvertiserDefinedEventSchema,
  AllowedDomainsSchema,
  AttributionModelSchema,
  AttributionScopeSchema,
  AudienceAccountTypeSchema,
  AudienceDefinitionSchema,
  AudienceInsightTypeSchema,
  AudienceInsightsSchema,
  AudienceOwnershipTypeSchema,
  AudienceTypeSchema,
  AudienceUpdateOperationTypeSchema,
  BidFloorSchema,
  BidFloorSpecSchema,
  BillingInvoiceDocumentTypeSchema,
  BillingInvoiceDownloadResponseSchema,
  BillingInvoiceSchema,
  BillingInvoiceSortFieldSchema,
  BillingInvoiceStatusSchema,
  BillingProfilesResponseSchema,
  BulkDownloadCampaignFilterSchema,
  BulkDownloadEntityIdsItemsSchema,
  BulkDownloadSchema,
  BulkEntityTypeSchema,
  BulkJobDataSchema,
  BulkOutputFormatSchema,
  BulkUpsertRequestCreateSchema,
  BulkUpsertRequestUpdateSchema,
  BulkUpsertSchema,
  CampaignAdPreviewCreateItemSchema,
  CampaignAdPreviewSchema,
  CampaignBatchCreateRequestSchema,
  CampaignBatchUpdateRequestSchema,
  CampaignBatchWriteResponseModelSchema,
  CampaignDeliveryEstimatesCampaignRequestSchema,
  CampaignDeliveryEstimatesResponseSchema,
  CampaignIdRequiredTypeSchema,
  CampaignIdTypeSchema,
  CampaignObjectiveTypeSchema,
  CampaignSchema,
  CampaignSummaryStatusSchema,
  CampaignsAnalyticsMetricsSchema,
  ConversionAttributionWindowDaysSchema,
  ConversionDeletionRequestSchema,
  ConversionDeletionRequestTargetsSchema,
  ConversionEventResponseSchema,
  ConversionEventsDataItemsSchema,
  ConversionEventsSchema,
  ConversionMSOTEventsSchema,
  ConversionObjectiveTypeSchema,
  ConversionProductAttributionTypeSchema,
  ConversionProductReportBreakdownTypeSchema,
  ConversionProductReportGranularitySchema,
  ConversionProductReportLevelSchema,
  ConversionProductReportSchema,
  ConversionProductReportingColumnSchema,
  ConversionReportAttributionTypeSchema,
  ConversionReportTimeTypeSchema,
  ConversionSegmentConversionTypeSchema,
  ConversionSegmentFiltersSchema,
  ConversionSegmentFiltersUpdateSchema,
  ConversionSegmentSchema,
  ConversionTagSchema,
  ConversionTagsOcpmEligibleResponseSchema,
  CountrySchema,
  CurrencySchema,
  CustomConversionEventMetricsSchema,
  CustomerListRecordRowSchema,
  CustomerListSchema,
  CustomerListUploadCreateResponseSchema,
  CustomerListUploadSchema,
  CustomerSegmentSchema,
  DataOutputFormatSchema,
  DeliveryEstimateObjectiveTypeSchema,
  DynamicTitlesDownloadCSVSchema,
  DynamicTitlesGetStatusSchema,
  DynamicTitlesProcessCSVSchema,
  DynamicTitlesUploadURLSchema,
  EntityHistorySchema,
  EntityIdSchema,
  EntityStatusSchema,
  EventQualityScoreSchema,
  GranularitySchema,
  IngestionSourceOptionsSchema,
  IntendedPromotionTypeSchema,
  KeywordCreateItemSchema,
  KeywordSchema,
  KeywordUpdateItemSchema,
  KeywordsMetricsArrayResponseSchema,
  KeywordsSchema,
  LabelCreateArraySchema,
  LabelSchema,
  LabelUpdateItemSchema,
  LabeledEntitiesSchema,
  LabelsResponseSchema,
  LeadFormSchema,
  LeadFormTestSchema,
  LeadFormsCreateBodySchema,
  LeadFormsUpdateBodySchema,
  LeadSubscriptionSchema,
  LeadsExportResponseDataSchema,
  LeadsExportsSchema,
  LookbackPeriodOptionsSchema,
  MMMReportGranularitySchema,
  MMMReportLevelSchema,
  MMMReportSchema,
  MMMReportingColumnSchema,
  MMMReportingTargetingTypeSchema,
  MatchTypeSchema,
  MetricsReportingLevelSchema,
  MetricsResponseSchema,
  MsotEventNameSchema,
  OperationTypeSchema,
  OrderLineSchema,
  OrderSchema,
  PartnerMetadataSchema,
  PinPromotionSummaryStatusSchema,
  PinnerListDataSourceSchema,
  PinnerListRefreshCadenceSchema,
  PinnerListVerticalSchema,
  PinterestLibAlphaNumericFormatTypeSchema,
  PinterestLibBatchItemExceptionSchema,
  PinterestLibErrorSchema,
  PinterestLibIntegerFormatTypeSchema,
  PinterestLibPaginationOrderSchema,
  PinterestLibStatus204Schema,
  PlacementGroupTypeSchema,
  PlanningTargetingSpecSchema,
  PrimarySortSchema,
  ProductGroupAnalyticsItemsSchema,
  ProductGroupIdTypeSchema,
  ProductGroupPromotionSchema,
  ProductGroupPromotionsSchema,
  ProductGroupSummaryStatusSchema,
  PromotionCreateBatchSchema,
  PromotionSchema,
  PromotionUpdateBatchSchema,
  PromotionsResponseSchema,
  PublisherBlocklistFieldsSchema,
  QueryLabelEntityStatusesItemsSchema,
  QueryLabelIdsItemsSchema,
  QueryLabelTypesItemsSchema,
  ReportingColumnAsyncSchema,
  ReportingColumnSyncSchema,
  ReportingTimeZoneSchema,
  SSIOAccountSchema,
  SSIOInsertionOrderSchema,
  SSIOInsertionOrderStatusResponseSchema,
  SSIOInsertionOrderStatusSchema,
  SSIOOrderLineSchema,
  SSIOOrderLineTypeSchema,
  ScheduleBatchUpdateSchema,
  ScheduleCreateSchema,
  ScheduleSchema,
  ScheduleStatusSchema,
  ScheduleTypeSchema,
  SharedAudienceAccountSchema,
  SourcePlatformOptionsSchema,
  TargetingAdvertiserCountrySchema,
  TargetingSpecOptimalSchema,
  TargetingTemplateKeywordSchema,
  TargetingTemplateSchema,
  TemplateBasedReportSchema,
  TermsOfServiceSchema,
  TrackingUrlsSchema,
  UserListOperationTypeSchema,
  UserListTypeSchema,
} from '../components'

const t = initTRPC.create()

export const adAccountsRouter = t.router({
  getAdAccounts: t.procedure
    .input(
      type({
        'include_shared_accounts?': 'boolean',
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(AdAccountSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccounts: t.procedure
    .input(AdAccountCreateSchema)
    .output(AdAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsEntityHistory: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        entity_id: 'string',
        'entity_ids?': 'string[]',
        start_time: 'number.integer',
        end_time: 'number.integer',
        'user_id_filter?': 'number.integer',
        'field_filters?': 'string[]',
        'advertiser_id?': 'string',
        'order?': OrderSchema,
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(EntityHistorySchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountId: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(AdAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAbTests: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(AbTestSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdAbTests: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        body: type(AbTestCreateSchema).array(),
      }),
    )
    .output(
      type({
        items: type(
          type({
            'data?': AbTestSchema,
            'exceptions?': type(PinterestLibBatchItemExceptionSchema).array(),
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdAbTests: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        body: type(AbTestBatchUpdateSchema).array(),
      }),
    )
    .output(
      type({
        items: type(
          type({
            'data?': AbTestSchema,
            'exceptions?': type(PinterestLibBatchItemExceptionSchema).array(),
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAbTestsAbTestId: t.procedure
    .input(
      type({
        ab_test_id: type('string').and(/^\d+$/),
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(AbTestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdGroups: t.procedure
    .input(
      type({
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
        'order?': PinterestLibPaginationOrderSchema,
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'campaign_ids?': type(type(CampaignIdTypeSchema).array()).and(
          type('1 <= unknown[] <= 250'),
        ),
        'ad_group_ids?': type(type(PinterestLibIntegerFormatTypeSchema).array()).and(
          type('1 <= unknown[] <= 250'),
        ),
        'entity_statuses?': type(EntityStatusSchema).array(),
        'translate_interests_to_names?': 'boolean',
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(AdGroupSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdAdGroups: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        body: AdGroupBatchCreateRequestSchema,
      }),
    )
    .output(
      type({
        items: type(
          type({
            'data?': AdGroupBatchResponseDataSchema,
            'exceptions?': type(PinterestLibBatchItemExceptionSchema).array(),
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdAdGroups: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        body: AdGroupBatchUpdateRequestSchema,
      }),
    )
    .output(
      type({
        items: type(
          type({
            'data?': AdGroupBatchResponseDataSchema,
            'exceptions?': type(PinterestLibBatchItemExceptionSchema).array(),
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdGroupsAnalytics: t.procedure
    .input(
      type({
        start_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        end_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        ad_group_ids: type(type(AdGroupIdTypeSchema).array()).and(type('1 <= unknown[] <= 250')),
        columns: type(ReportingColumnSyncSchema).array(),
        granularity: GranularitySchema,
        'click_window_days?': '0 | 1 | 7 | 14 | 30 | 60',
        'engagement_window_days?': '0 | 1 | 7 | 14 | 30 | 60',
        'view_window_days?': '0 | 1 | 7 | 14 | 30 | 60',
        'conversion_report_time?': "'TIME_OF_AD_ACTION' | 'TIME_OF_CONVERSION'",
        'aggregate_report_rows?': 'boolean',
        'reporting_timezone?': ReportingTimeZoneSchema,
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(type(AdGroupsAnalyticsMetricsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdAdGroupsAudienceSizing: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'auto_targeting_enabled?': type('boolean').describe(
          'Enable auto-targeting for ad group. Default value is True. Also known as [Pinterest Performance+ targeting](https://help.pinterest.com/en/business/article/performance-plus-targeting).',
        ),
        'creative_types?': type(type(AdGroupAudienceSizingCreativeTypesSchema).array())
          .or('null')
          .describe(
            'Pin creative types filter. **Note:** SHOP_THE_PIN has been deprecated. Please use COLLECTION instead.',
          ),
        'intended_promotion_type?': IntendedPromotionTypeSchema.describe(
          'The creative source for ads. Required when objective_type is SALES or CONSIDERATION.',
        ),
        'keywords?': type(type(AdGroupAudienceSizingKeywordSchema).array())
          .or('null')
          .describe(
            'Array of keyword objects. If the keywords field is missing, all keywords will be targeted.',
          ),
        'objective_type?': DeliveryEstimateObjectiveTypeSchema.describe(
          'Campaign objective type. Affects how audience size is calculated.',
        ),
        'placement_group?': AdgroupPlacementGroupTypeSchema.describe(
          '[Placement group](/docs/redoc/#section/Placement-group).',
        ),
        'product_group_ids?': type(type(AdGroupAudienceSizingProductGroupIdSchema).array())
          .or('null')
          .describe(
            'Targeted product group IDs. **Note:** This can only be combined with shopping/catalog sales campaigns. For more information, [click here](https://help.pinterest.com/en/business/article/shopping-ads#section-14571). SHOPPING_RETARGETING must be included in targeting_spec object or this field will be ignored.',
          ),
        'targeting_spec?': PlanningTargetingSpecSchema,
      }),
    )
    .output(AdGroupAudienceSizingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdGroupsTargetingAnalytics: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        ad_group_ids: type(type(AdGroupIdTypeSchema).array()).and(type('1 <= unknown[] <= 250')),
        start_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        end_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        targeting_types: type(type(AdsAnalyticsAdGroupTargetingTypeSchema).array()).and(
          type('1 <= unknown[] <= 14'),
        ),
        columns: type(ReportingColumnSyncSchema).array(),
        granularity: GranularitySchema,
        'click_window_days?': '0 | 1 | 7 | 14 | 30 | 60',
        'engagement_window_days?': '0 | 1 | 7 | 14 | 30 | 60',
        'view_window_days?': '0 | 1 | 7 | 14 | 30 | 60',
        'conversion_report_time?': "'TIME_OF_AD_ACTION' | 'TIME_OF_CONVERSION'",
        'attribution_types?': type(type(ConversionReportAttributionTypeSchema).array()).and(
          type('unknown[] <= 2'),
        ),
        'reporting_timezone?': ReportingTimeZoneSchema,
        'sort_columns?': type('string[]').and(type('1 <= unknown[] <= 2')),
        'sort_ascending?': 'boolean',
      }),
    )
    .output(MetricsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdGroupsAdGroupId: t.procedure
    .input(
      type({
        ad_group_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(AdGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitles: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        ad_group_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        request_id: type('string').describe(
          'The request_id returned from the GET uploads endpoint.',
        ),
      }),
    )
    .output(DynamicTitlesProcessCSVSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesCsv: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        ad_group_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(DynamicTitlesDownloadCSVSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesStatus: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        ad_group_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(DynamicTitlesGetStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesUploads: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        ad_group_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(DynamicTitlesUploadURLSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdGroupsAdGroupIdPublisherBlocklists: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        ad_group_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(PublisherBlocklistFieldsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdAdGroupsAdGroupIdPublisherBlocklists: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        ad_group_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'excluded_app_bundles?': type('string[]')
          .and(type('unknown[] <= 1000'))
          .describe(
            'Mobile app bundle IDs excluded from offsite ad delivery. Omit this field to leave the blocklist unchanged, or send an empty array to clear it.',
          ),
      }),
    )
    .output(PublisherBlocklistFieldsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdAdPreviews: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        body: AdPreviewRequestSchema,
      }),
    )
    .output(AdPreviewURLResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAds: t.procedure
    .input(
      type({
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
        'order?': PinterestLibPaginationOrderSchema,
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'campaign_ids?': type(type(CampaignIdTypeSchema).array()).and(
          type('1 <= unknown[] <= 250'),
        ),
        'ad_group_ids?': type(type(PinterestLibIntegerFormatTypeSchema).array()).and(
          type('1 <= unknown[] <= 250'),
        ),
        'ad_ids?': type(type(PinterestLibIntegerFormatTypeSchema).array()).and(
          type('1 <= unknown[] <= 250'),
        ),
        'entity_statuses?': type(EntityStatusSchema).array(),
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(AdSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdAds: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        body: AdBatchCreateRequestSchema,
      }),
    )
    .output(AdBatchWriteResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdAds: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        body: AdBatchUpdateRequestSchema,
      }),
    )
    .output(AdBatchWriteResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdsAnalytics: t.procedure
    .input(
      type({
        'pin_ids?': type('string[]').and(type('1 <= unknown[] <= 100')),
        start_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        end_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'ad_ids?': type(type(PinterestLibIntegerFormatTypeSchema).array()).and(
          type('1 <= unknown[] <= 250'),
        ),
        columns: type(ReportingColumnSyncSchema).array(),
        granularity: GranularitySchema,
        'click_window_days?': '0 | 1 | 7 | 14 | 30 | 60',
        'engagement_window_days?': '0 | 1 | 7 | 14 | 30 | 60',
        'view_window_days?': '0 | 1 | 7 | 14 | 30 | 60',
        'conversion_report_time?': "'TIME_OF_AD_ACTION' | 'TIME_OF_CONVERSION'",
        'campaign_ids?': type(type(CampaignIdTypeSchema).array()).and(
          type('1 <= unknown[] <= 250'),
        ),
        'reporting_timezone?': ReportingTimeZoneSchema,
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(type(AdsAnalyticsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdsTargetingAnalytics: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        ad_ids: type(type(PinterestLibIntegerFormatTypeSchema).array()).and(
          type('1 <= unknown[] <= 250'),
        ),
        start_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        end_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        targeting_types: type(type(AdsAnalyticsAdTargetingTypeSchema).array()).and(
          type('1 <= unknown[] <= 14'),
        ),
        columns: type(ReportingColumnSyncSchema).array(),
        granularity: GranularitySchema,
        'click_window_days?': ConversionAttributionWindowDaysSchema,
        'engagement_window_days?': ConversionAttributionWindowDaysSchema,
        'view_window_days?': ConversionAttributionWindowDaysSchema,
        'conversion_report_time?': ConversionReportTimeTypeSchema,
        'attribution_types?': type(type(ConversionReportAttributionTypeSchema).array()).and(
          type('unknown[] <= 2'),
        ),
        'reporting_timezone?': ReportingTimeZoneSchema,
        'sort_columns?': type('string[]').and(type('1 <= unknown[] <= 2')),
        'sort_ascending?': 'boolean',
      }),
    )
    .output(MetricsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdsAdId: t.procedure
    .input(
      type({
        ad_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(AdSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdsCreditDiscounts: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(
      type({ 'bookmark?': 'string | null', items: type(AdsCreditDiscountsResponseSchema).array() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdAdsCreditRedeem: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        offerCodeHash: type('string')
          .and(/^[a-z0-9]*$/)
          .describe('Takes in a SHA256 hash of the offerCode.'),
        validateOnly: type('boolean').describe(
          'If true, only validate if we can redeem offer code. Otherwise it will actually apply the offer code to the account',
        ),
      }),
    )
    .output(AdsCreditRedeemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdvertiserDefinedEvents: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(type({ items: type(AdvertiserDefinedEventSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdAdvertiserDefinedEvents: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        items: type(type(AdvertiserDefinedEventInputSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('List of advertiser defined events to create or update'),
      }),
    )
    .output(type({ items: type(AdvertiserDefinedEventProcessingRecordSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdAccountsAdAccountIdAdvertiserDefinedEvents: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        event_names: 'string[]',
      }),
    )
    .output(type({ items: type(AdvertiserDefinedEventProcessingRecordSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdAdvertiserDefinedEvents: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        items: type(type(AdvertiserDefinedEventInputSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('List of advertiser defined events to create or update'),
      }),
    )
    .output(type({ items: type(AdvertiserDefinedEventProcessingRecordSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAllowedDomains: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(AllowedDomainsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAnalytics: t.procedure
    .input(
      type({
        start_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        end_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        columns: type(ReportingColumnSyncSchema).array(),
        granularity: GranularitySchema,
        'click_window_days?': '0 | 1 | 7 | 14 | 30 | 60',
        'engagement_window_days?': '0 | 1 | 7 | 14 | 30 | 60',
        'view_window_days?': '0 | 1 | 7 | 14 | 30 | 60',
        'conversion_report_time?': "'TIME_OF_AD_ACTION' | 'TIME_OF_CONVERSION'",
        'reporting_timezone?': ReportingTimeZoneSchema,
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(type(AdAccountAnalyticsItemsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAudienceInsights: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        audience_insight_type: AudienceInsightTypeSchema,
      }),
    )
    .output(AudienceInsightsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAudiences: t.procedure
    .input(
      type({
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
        'order?': PinterestLibPaginationOrderSchema,
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'ownership_type?': AudienceOwnershipTypeSchema,
        'exclude_nca?': 'boolean',
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(AdAccountsAudienceSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdAudiences: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'audience_type?': AudienceTypeSchema.describe(
          '[Audience types](/docs/reference/glossary/#Audience Types): ACTALIKE, ENGAGEMENT, CUSTOMER_LIST and VISITOR',
        ),
        'description?': type('string | null').describe('Audience description.'),
        'name?': type('string').describe('Audience name.'),
        'rule?': AdAccountsAudienceRuleSchema,
      }),
    )
    .output(AdAccountsAudienceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdAudiencesAdAccountsShared: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        audience_id: PinterestLibIntegerFormatTypeSchema.describe(
          'Unique identifier of an audience',
        ),
        operation_type: OperationTypeSchema,
        recipient_account_ids: type(PinterestLibIntegerFormatTypeSchema)
          .array()
          .describe(
            'Ad account IDs to share with or revoke from (request) / that received the audience (response).',
          ),
      }),
    )
    .output(AdAccountToAdAccountSharedAudienceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdAudiencesBusinessesShared: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        audience_id: PinterestLibIntegerFormatTypeSchema.describe(
          'Unique identifier of an audience',
        ),
        operation_type: OperationTypeSchema,
        recipient_business_ids: type(PinterestLibIntegerFormatTypeSchema)
          .array()
          .describe(
            'Business IDs to share with or revoke from (request) / that received the audience (response).',
          ),
      }),
    )
    .output(AdAccountToBusinessSharedAudienceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAudiencesSharedAccounts: t.procedure
    .input(
      type({
        audience_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        account_type: AudienceAccountTypeSchema,
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(
      type({ 'bookmark?': 'string | null', items: type(SharedAudienceAccountSchema).array() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAudiencesAudienceId: t.procedure
    .input(
      type({
        audience_id: type('string').and(/^\d+$/),
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(AdAccountsAudienceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdAudiencesAudienceId: t.procedure
    .input(
      type({
        audience_id: type('string').and(/^\d+$/),
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'audience_type?': AudienceTypeSchema.describe(
          '[Audience types](/docs/reference/glossary/#Audience Types): ACTALIKE, ENGAGEMENT, CUSTOMER_LIST and VISITOR',
        ),
        'category?': type('string').describe('Audience category.'),
        'data_source?': PinnerListDataSourceSchema.describe('Audience data source.'),
        'description?': type('string | null').describe('Audience description.'),
        'geography?': type(CountrySchema)
          .array()
          .describe('Audience geography as ISO 3166-1 alpha-2 country codes.'),
        'name?': type('string').describe('Audience name.'),
        'operation_type?': AudienceUpdateOperationTypeSchema.describe(
          'Audience operation type (update or remove). Only valid in update request body.',
        ),
        'refresh_cadence?': PinnerListRefreshCadenceSchema.describe('Audience refresh cadence.'),
        'rule?': AdAccountsAudienceRuleSchema,
        'vertical?': PinnerListVerticalSchema.describe('Audience vertical.'),
      }),
    )
    .output(AdAccountsAudienceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdBidFloor: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        bid_floor_specs: type(BidFloorSpecSchema)
          .array()
          .describe('List of bid floor specifications.'),
        'targeting_spec?': TargetingSpecOptimalSchema.describe(
          'Ad group targeting specification defining the ad group target audience.',
        ),
      }),
    )
    .output(BidFloorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdBillingInvoiceBillingInvoiceIdDownload: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        billing_invoice_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(BillingInvoiceDownloadResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdBillingInvoices: t.procedure
    .input(
      type({
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
        'order?': PinterestLibPaginationOrderSchema,
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
    )
    .output(type({ 'bookmark?': 'string | null', items: type(BillingInvoiceSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdBillingProfiles: t.procedure
    .input(
      type({
        is_active: 'boolean',
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(
      type({ 'bookmark?': 'string | null', items: type(BillingProfilesResponseSchema).array() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdBulkDownload: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'campaign_filter?': BulkDownloadCampaignFilterSchema,
        'entity_ids?': type(BulkDownloadEntityIdsItemsSchema)
          .array()
          .describe(
            'All entities specified by these IDs as well as their children and grandchildren will be downloaded if the entity type is one of the types requested to be downloaded.',
          ),
        'entity_types?': type(type(BulkEntityTypeSchema).array())
          .and(type('1 <= unknown[] <= 6'))
          .describe(
            'All entity types specified will be downloaded. Fewer types result in faster downloads.',
          ),
        'output_format?': BulkOutputFormatSchema,
        'updated_since?': type('string')
          .and(/^\d+$/)
          .describe(
            'Unix UTC timestamp to retrieve all entities that have changed since this time.',
          ),
      }),
    )
    .output(BulkDownloadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdBulkUpsert: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'create?': BulkUpsertRequestCreateSchema,
        'update?': BulkUpsertRequestUpdateSchema,
      }),
    )
    .output(BulkUpsertSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdBulkBulkRequestId: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        bulk_request_id: 'string',
        'include_details?': 'boolean',
      }),
    )
    .output(BulkJobDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdCampaignAdPreview: t.procedure
    .input(
      type({
        ad_group_ids: type(type(AdGroupIdTypeSchema).array()).and(type('1 <= unknown[] <= 250')),
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(type(CampaignAdPreviewSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdCampaignAdPreview: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        body: type(CampaignAdPreviewCreateItemSchema).array(),
      }),
    )
    .output(
      type(
        type({
          data: type(CampaignAdPreviewSchema)
            .or(type({ exceptions: PinterestLibErrorSchema }))
            .describe('Created/updated resource on success or error details on failure'),
        }),
      ).array(),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdAccountsAdAccountIdCampaignAdPreview: t.procedure
    .input(
      type({
        ad_group_ids: type(type(AdGroupIdTypeSchema).array()).and(type('1 <= unknown[] <= 250')),
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(
      type(type({ status: type(PinterestLibStatus204Schema).or(PinterestLibErrorSchema) })).array(),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdCampaigns: t.procedure
    .input(
      type({
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
        'order?': PinterestLibPaginationOrderSchema,
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'campaign_ids?': type(type(CampaignIdTypeSchema).array()).and(
          type('1 <= unknown[] <= 250'),
        ),
        'entity_statuses?': type(EntityStatusSchema).array(),
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(CampaignSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdCampaigns: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        body: CampaignBatchCreateRequestSchema,
      }),
    )
    .output(CampaignBatchWriteResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdCampaigns: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        body: CampaignBatchUpdateRequestSchema,
      }),
    )
    .output(CampaignBatchWriteResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdCampaignsAnalytics: t.procedure
    .input(
      type({
        start_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        end_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        campaign_ids: type(type(CampaignIdRequiredTypeSchema).array()).and(
          type('1 <= unknown[] <= 250'),
        ),
        columns: type(ReportingColumnSyncSchema).array(),
        granularity: GranularitySchema,
        'click_window_days?': '0 | 1 | 7 | 14 | 30 | 60',
        'engagement_window_days?': '0 | 1 | 7 | 14 | 30 | 60',
        'view_window_days?': '0 | 1 | 7 | 14 | 30 | 60',
        'conversion_report_time?': "'TIME_OF_AD_ACTION' | 'TIME_OF_CONVERSION'",
        'aggregate_report_rows?': 'boolean',
        'reporting_timezone?': ReportingTimeZoneSchema,
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(type(CampaignsAnalyticsMetricsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdCampaignsDeliveryEstimates: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        body: CampaignDeliveryEstimatesCampaignRequestSchema,
      }),
    )
    .output(CampaignDeliveryEstimatesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdCampaignsTargetingAnalytics: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        campaign_ids: type(type(CampaignIdRequiredTypeSchema).array()).and(
          type('1 <= unknown[] <= 250'),
        ),
        start_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        end_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        targeting_types: type(type(AdsAnalyticsCampaignTargetingTypeSchema).array()).and(
          type('1 <= unknown[] <= 14'),
        ),
        columns: type(ReportingColumnSyncSchema).array(),
        granularity: GranularitySchema,
        'click_window_days?': '0 | 1 | 7 | 14 | 30 | 60',
        'engagement_window_days?': '0 | 1 | 7 | 14 | 30 | 60',
        'view_window_days?': '0 | 1 | 7 | 14 | 30 | 60',
        'conversion_report_time?': "'TIME_OF_AD_ACTION' | 'TIME_OF_CONVERSION'",
        'attribution_types?': type(type(ConversionReportAttributionTypeSchema).array()).and(
          type('unknown[] <= 2'),
        ),
        'reporting_timezone?': ReportingTimeZoneSchema,
      }),
    )
    .output(MetricsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdCampaignsCampaignId: t.procedure
    .input(
      type({
        campaign_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(CampaignSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdConversionDeletionRequests: t.procedure
    .input(
      type({
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
        'order?': PinterestLibPaginationOrderSchema,
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(
      type({ 'bookmark?': 'string | null', items: type(ConversionDeletionRequestSchema).array() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdConversionDeletionRequests: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        deletion_targets: ConversionDeletionRequestTargetsSchema.describe(
          'Object containing the targets of the conversion deletion request. Users can be identified with user_emails, epiks, or both within the same request.',
        ),
      }),
    )
    .output(ConversionDeletionRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdConversionDeletionRequestsRequestId: t.procedure
    .input(
      type({
        request_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(ConversionDeletionRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdAccountsAdAccountIdConversionDeletionRequestsRequestId: t.procedure
    .input(
      type({
        request_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(ConversionDeletionRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdConversionEqs: t.procedure
    .input(
      type({
        lookback_period: LookbackPeriodOptionsSchema,
        'source_platform?': SourcePlatformOptionsSchema,
        'ingestion_source?': IngestionSourceOptionsSchema,
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(type(EventQualityScoreSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdConversionSegments: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'catalog_id?': type('string')
          .and(/^\d+$/)
          .describe(
            'ID of the catalog. If provided, `filters` is required. At least one of `catalog_id` or `product_ids` must be provided.',
          ),
        conversion_types: type(ConversionSegmentConversionTypeSchema)
          .array()
          .describe('Conversion segment types.'),
        'filters?': ConversionSegmentFiltersSchema.describe(
          'Product filters that select catalog items for this conversion segment.',
        ),
        name: type('string').describe('Conversion segment name.'),
        'product_ids?': type(type(PinterestLibIntegerFormatTypeSchema).array())
          .and(type('1 <= unknown[] <= 200'))
          .describe(
            'List of product IDs. At least one of `product_ids` or `catalog_id` must be provided.',
          ),
      }),
    )
    .output(ConversionSegmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdAccountsAdAccountIdConversionSegmentsConversionSegmentId: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        conversion_segment_id: PinterestLibIntegerFormatTypeSchema,
      }),
    )
    .output(ConversionSegmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdConversionSegmentsConversionSegmentId: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        conversion_segment_id: PinterestLibIntegerFormatTypeSchema,
        'catalog_id?': type('string')
          .and(/^\d+$/)
          .describe(
            'ID of the catalog. If provided, `filters` is required. At least one of `catalog_id` or `product_ids` must be provided.',
          ),
        'conversion_types?': type(ConversionSegmentConversionTypeSchema)
          .array()
          .describe('Conversion segment types.'),
        'filters?': ConversionSegmentFiltersUpdateSchema.describe(
          'Product filters that select catalog items for this conversion segment.',
        ),
        'name?': type('string').describe('Conversion segment name.'),
        'product_ids?': type(type(PinterestLibIntegerFormatTypeSchema).array())
          .and(type('1 <= unknown[] <= 200'))
          .describe(
            'List of product IDs. At least one of `product_ids` or `catalog_id` must be provided.',
          ),
      }),
    )
    .output(ConversionSegmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdConversionTags: t.procedure
    .input(
      type({
        'filter_deleted?': 'boolean',
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(type({ items: type(ConversionTagSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdConversionTags: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'aem_db_enabled?': type('boolean | null').describe(
          'Whether Automatic Enhanced Match birthdate is enabled. See [Enhanced match](https://help.pinterest.com/en/business/article/enhanced-match) for more information.',
        ),
        'aem_enabled?': type('boolean | null').describe(
          'Whether Automatic Enhanced Match email is enabled. See [Enhanced match](https://help.pinterest.com/en/business/article/enhanced-match) for more information.',
        ),
        'aem_external_id_enabled?': type('boolean | null').describe(
          'Whether Automatic Enhanced Match external ID is enabled. See [Enhanced match](https://help.pinterest.com/en/business/article/enhanced-match) for more information.',
        ),
        'aem_fnln_enabled?': type('boolean | null').describe(
          'Whether Automatic Enhanced Match name is enabled. See [Enhanced match](https://help.pinterest.com/en/business/article/enhanced-match) for more information.',
        ),
        'aem_ge_enabled?': type('boolean | null').describe(
          'Whether Automatic Enhanced Match gender is enabled. See [Enhanced match](https://help.pinterest.com/en/business/article/enhanced-match) for more information.',
        ),
        'aem_loc_enabled?': type('boolean | null').describe(
          'Whether Automatic Enhanced Match location is enabled. See [Enhanced match](https://help.pinterest.com/en/business/article/enhanced-match) for more information.',
        ),
        'aem_ph_enabled?': type('boolean | null').describe(
          'Whether Automatic Enhanced Match phone is enabled. See [Enhanced match](https://help.pinterest.com/en/business/article/enhanced-match) for more information.',
        ),
        'aem_product_metadata_enabled?': type('boolean | null').describe(
          'Whether Automatic Enhanced Match product metadata is enabled. Product metadata may include details such as product ID, product category, order value, and order ID. See [Enhanced match](https://help.pinterest.com/en/business/article/enhanced-match) for the current list and more information.',
        ),
        'md_frequency?': type('number | null').describe('Metadata ingestion frequency.'),
        name: type('string').describe('Conversion tag name.'),
      }),
    )
    .output(ConversionTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdConversionTagsOcpmEligible: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(ConversionTagsOcpmEligibleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdConversionTagsPageVisit: t.procedure
    .input(
      type({
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
        'order?': PinterestLibPaginationOrderSchema,
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(
      type({ 'bookmark?': 'string | null', items: type(ConversionEventResponseSchema).array() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdConversionTagsConversionTagId: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        conversion_tag_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(ConversionTagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdCustomerLists: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
        'order?': PinterestLibPaginationOrderSchema,
        'exclude_nca?': 'boolean',
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(CustomerListSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdCustomerLists: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'is_nca?': type('boolean').describe(
          'Whether the list was uploaded for new customer acquisition (expanded matching). Immutable after creation.',
        ),
        'list_type?': UserListTypeSchema.describe(
          'Type of customer list (e.g., EMAIL, IDFA, MAID).',
        ),
        name: type('string').describe('Customer list name.'),
        'records?': type('string').describe(
          'Records list. Can be any combination of emails, MAIDs, or IDFAs. Emails must be lowercase and can be plain text or hashed using SHA1, SHA256, or MD5. MAIDs and IDFAs must be hashed with SHA1, SHA256, or MD5.\n\nProvide exactly one of `records` or `records_v2`.',
        ),
        'records_v2?': type(CustomerListRecordRowSchema)
          .array()
          .describe(
            '[**Restricted**](/docs/getting-started/using-beta-and-restricted-features/)\n \nMulti-field record format. Array of objects with optional `email`, `maid`, `ip_address`, `user_agent`, `external_id`, `hashed_pinner_id`, `hashed_phone_number`, and `liveramp_envelope` per row. \n\nProvide exactly one of `records` or `records_v2`. \n\nThis parameter is supported only if `is_nca` is set to `true`.',
          ),
      }),
    )
    .output(CustomerListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdCustomerListsCustomerListId: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        customer_list_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(CustomerListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdCustomerListsCustomerListId: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        customer_list_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        operation_type: UserListOperationTypeSchema.describe(
          'Customer list update operation type (add or remove). Only valid in update request body.',
        ),
        'records?': type('string').describe(
          'Records list. Can be any combination of emails, MAIDs, or IDFAs. Emails must be lowercase and can be plain text or hashed using SHA1, SHA256, or MD5. MAIDs and IDFAs must be hashed with SHA1, SHA256, or MD5.\n\nProvide exactly one of `records` or `records_v2`.',
        ),
        'records_v2?': type(CustomerListRecordRowSchema)
          .array()
          .describe(
            '[**Restricted**](/docs/getting-started/using-beta-and-restricted-features/)\n \nMulti-field record format. Array of objects with optional `email`, `maid`, `ip_address`, `user_agent`, `external_id`, `hashed_pinner_id`, `hashed_phone_number`, and `liveramp_envelope` per row. \n\nProvide exactly one of `records` or `records_v2`. \n\nThis parameter is supported only if `is_nca` is set to `true`.',
          ),
      }),
    )
    .output(CustomerListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdCustomerListsCustomerListIdUploads: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        customer_list_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        operation: UserListOperationTypeSchema,
        total_parts: type('number.integer >= 1 & number.integer <= 10').describe(
          'Number of parts to upload the file in.',
        ),
      }),
    )
    .output(CustomerListUploadCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsCustomerListUploadId: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        customer_list_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        customer_list_upload_id: PinterestLibIntegerFormatTypeSchema,
      }),
    )
    .output(CustomerListUploadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsCustomerListUploadIdRun: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        customer_list_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        customer_list_upload_id: PinterestLibIntegerFormatTypeSchema,
      }),
    )
    .output(CustomerListUploadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdCustomerSegments: t.procedure
    .input(
      type({
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
        'order?': PinterestLibPaginationOrderSchema,
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'include_sizing?': 'boolean',
        'search_query?': 'string',
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(CustomerSegmentSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdCustomerSegments: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        audience_ids: type('string[]').describe('Audience IDs included in the customer segment.'),
        name: type('string').describe('Customer segment name.'),
      }),
    )
    .output(CustomerSegmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdCustomerSegments: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'audience_ids?': type('string[]').describe(
          'Audience IDs to update the customer segment to. Only applicable for UPDATE operations.',
        ),
        id: type('string').and(/^\d+$/).describe('Customer segment ID.'),
        operation_type: AudienceUpdateOperationTypeSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdEvents: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'test?': 'boolean',
        data: type(type(ConversionEventsDataItemsSchema).array())
          .and(type('1 <= unknown[] <= 1000'))
          .describe('A list of events (one or more) encapsulated by a data object.'),
      }),
    )
    .output(ConversionEventsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdInsightsAudiences: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(type({ items: type(AudienceDefinitionSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdKeywords: t.procedure
    .input(
      type({
        'campaign_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'ad_group_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'ad_group_ids?': type(type(PinterestLibIntegerFormatTypeSchema).array()).and(
          type('1 <= unknown[] <= 250'),
        ),
        'match_types?': type(type(MatchTypeSchema).array()).and(type('1 <= unknown[] <= 5')),
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(KeywordSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdKeywords: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        keywords: type(KeywordCreateItemSchema).array().describe('Keywords'),
        parent_id: type('string').describe('Keyword data'),
      }),
    )
    .output(KeywordsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdKeywords: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'keywords?': type(KeywordUpdateItemSchema).array().describe('Keywords'),
      }),
    )
    .output(KeywordsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdKeywordsMetrics: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        country_code: 'string',
        keywords: type('string[]').and(type('1 <= unknown[] <= 2000')),
      }),
    )
    .output(KeywordsMetricsArrayResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdLabels: t.procedure
    .input(
      type({
        'campaign_ids?': type(type(CampaignIdTypeSchema).array()).and(
          type('1 <= unknown[] <= 250'),
        ),
        'label_ids?': type(type(QueryLabelIdsItemsSchema).array()).and(
          type('1 <= unknown[] <= 250'),
        ),
        'entity_statuses?': type(QueryLabelEntityStatusesItemsSchema).array(),
        'label_types?': type(QueryLabelTypesItemsSchema).array(),
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(LabelSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdLabels: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        labels: LabelCreateArraySchema,
      }),
    )
    .output(LabelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdLabels: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        labels: type(LabelUpdateItemSchema)
          .array()
          .describe('Labels that you are applying to the campaign.'),
      }),
    )
    .output(LabelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdLabelsLabelIdApply: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        label_id: 'string',
        entity_ids: type('string[]').describe('Entity IDs to apply label to.'),
      }),
    )
    .output(LabeledEntitiesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdLabelsLabelIdRemove: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        label_id: 'string',
        entity_ids: type('string[]').describe('Entity IDs to apply label to.'),
      }),
    )
    .output(LabeledEntitiesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdLeadForms: t.procedure
    .input(
      type({
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
        'order?': PinterestLibPaginationOrderSchema,
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(LeadFormSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdLeadForms: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        body: LeadFormsCreateBodySchema,
      }),
    )
    .output(
      type({
        items: type(
          type({
            'data?': LeadFormSchema,
            'exceptions?': type(PinterestLibBatchItemExceptionSchema).array(),
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdLeadForms: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        body: LeadFormsUpdateBodySchema,
      }),
    )
    .output(
      type({
        items: type(
          type({
            'data?': LeadFormSchema,
            'exceptions?': type(PinterestLibBatchItemExceptionSchema).array(),
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdLeadFormsLeadFormId: t.procedure
    .input(
      type({
        lead_form_id: type('string').and(/^\d+$/),
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(LeadFormSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdLeadFormsLeadFormIdTest: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        lead_form_id: type('string').and(/^\d+$/),
        answers: type('string[]').describe('Test lead answers. Should follow the creation order.'),
      }),
    )
    .output(LeadFormTestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdLeadsSubscriptions: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(LeadSubscriptionSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdLeadsSubscriptions: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'partner_access_token?': type('string').describe(
          'Partner access token. Only for clients that requires authentication. We recommend to avoid this param.',
        ),
        'partner_metadata?': PartnerMetadataSchema.describe(
          'Partner metadata. Only for clients that requires special handling. We recommend to avoid this param.',
        ),
        'partner_refresh_token?': type('string').describe(
          'Partner refresh token. Only for clients that requires authentication. We recommend to avoid this param.',
        ),
      }),
    )
    .output(LeadSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdLeadsSubscriptionsSubscriptionId: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        subscription_id: type('string').and(/^\d+$/),
      }),
    )
    .output(LeadSubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdAccountsAdAccountIdLeadsSubscriptionsSubscriptionId: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        subscription_id: type('string').and(/^\d+$/),
      }),
    )
    .output(LeadSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdLeadsExport: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        ad_id: type('string').and(/^\d+$/).describe('ID for the ad collecting leads.'),
        end_date: type('string')
          .and(/^\d{4}-\d{2}-\d{2}$/)
          .describe('Export leads collected on and before end date (UTC). Format: YYYY-MM-DD.'),
        start_date: type('string')
          .and(/^\d{4}-\d{2}-\d{2}$/)
          .describe('Export leads collected on and after start date (UTC). Format: YYYY-MM-DD.'),
      }),
    )
    .output(LeadsExportsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdLeadsExportLeadsExportId: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        leads_export_id: type('string').and(/^\d+$/),
      }),
    )
    .output(LeadsExportResponseDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdMmmReports: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        token: 'string',
      }),
    )
    .output(MMMReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdMmmReports: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'advertiser_ids?': type('string[]').describe('Advertiser IDs for multi-advertiser report'),
        columns: type(MMMReportingColumnSchema).array().describe('Metric and entity columns'),
        'countries?': type(TargetingAdvertiserCountrySchema)
          .array()
          .describe('A List of countries for filtering'),
        'custom_column_ids?': type('string[]')
          .and(type('unknown[] <= 20'))
          .describe('List of custom column IDs'),
        end_date: type('string')
          .and(/^\d{4}-\d{2}-\d{2}$/)
          .describe('Metric report end date (UTC). Format: YYYY-MM-DD'),
        granularity: MMMReportGranularitySchema.describe(
          '  DAY - metrics are broken down daily.\n\n  WEEK - metrics are broken down weekly.',
        ),
        level: MMMReportLevelSchema.describe('Level of the report'),
        report_name: type('string').describe('Name of the Marketing Mix Modeling (MMM) report'),
        start_date: type('string')
          .and(/^\d{4}-\d{2}-\d{2}$/)
          .describe('Metric report start date (UTC). Format: YYYY-MM-DD'),
        targeting_types: type(type(MMMReportingTargetingTypeSchema).array())
          .and(type('1 <= unknown[] <= 7'))
          .describe('List of targeting types'),
      }),
    )
    .output(MMMReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdMsotEvents: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'action_timestamps?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('Timestamp(s) when the ad action(s) happened. Unix timestamp in seconds.'),
        ad_group_id: PinterestLibIntegerFormatTypeSchema.describe(
          'The ID of the ad group that was attributed to the conversion event.',
        ),
        'attribution_model?': AttributionModelSchema.describe(
          'The attribution model used to attribute the conversion event.',
        ),
        'attribution_scope?': AttributionScopeSchema.describe('Ad event type.'),
        'attribution_score?': type('number > 0 & number <= 1').describe(
          'Credit given to the attributed ad actions. Allowed values are > 0 and <= 1.',
        ),
        'campaign_id?': PinterestLibIntegerFormatTypeSchema.describe(
          'The ID of the campaign that was attributed to the conversion event.',
        ),
        'click_window?': type('string').describe(
          'Click window used for attribution (for example, `1d`, `7d`, `30d`, `lifetime`).',
        ),
        'currency?': CurrencySchema.describe(
          'Currency code for the `value` field, required if `value` is present. Currency Codes should be in ISO 4217 standard.',
        ),
        event_id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'A unique id string that identifies this event. If you are already sending us events through Conversions API,\nthen this id should match the event_id sent through Conversions API.',
          ),
        event_name: MsotEventNameSchema.describe('Type of user event.'),
        event_timestamp: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The time when the event occurred. Unix timestamp in seconds.'),
        'total_event_touchpoints?': type('number.integer >= 1').describe(
          'Total number of ad events including other non-Pinterest ad platforms.',
        ),
        'total_events?': type('number.integer >= 1').describe(
          'Deprecated: use `total_events_fractional` instead to avoid rounding errors.\nTotal number of conversion events that are reported in one API call.\n\nIf you are sending one API request for one attributed conversion event then this value should be 1.\nIf you are sending multiple attributed conversion events in one API request then this value should be\nthe total number of attributed conversion events in the request.',
        ),
        'total_events_fractional?': type('number > 0').describe(
          'Total number of conversion events that are reported in one API call. Use this field instead of\n`total_events` to send precise fractional values.\n\nIf you are sending one API request for one attributed conversion event with full credit, this value should be 1.0.\nFor partial attribution, send the exact fractional value (e.g., 0.5 for half credit).',
        ),
        'value?': type('number').describe(
          'Order value of the conversion event. Required if `event_name` is `add_to_cart` or `checkout`.',
        ),
        'view_window?': type('string').describe(
          'View window used for attribution (for example, `1d`, `7d`, `30d`).',
        ),
      }),
    )
    .output(ConversionMSOTEventsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdOrderLines: t.procedure
    .input(
      type({
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
        'order?': PinterestLibPaginationOrderSchema,
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(OrderLineSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdOrderLinesOrderLineId: t.procedure
    .input(
      type({
        order_line_id: type('string').and(/^\d+$/),
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(OrderLineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdPinsAnalytics: t.procedure
    .input(
      type({
        campaign_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        pin_ids: type(type(PinterestLibIntegerFormatTypeSchema).array()).and(
          type('1 <= unknown[] <= 100'),
        ),
        start_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        end_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        columns: type(ReportingColumnSyncSchema).array(),
        granularity: GranularitySchema,
        'click_window_days?': '0 | 1 | 7 | 14 | 30 | 60',
        'engagement_window_days?': '0 | 1 | 7 | 14 | 30 | 60',
        'view_window_days?': '0 | 1 | 7 | 14 | 30 | 60',
        'conversion_report_time?': "'TIME_OF_AD_ACTION' | 'TIME_OF_CONVERSION'",
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(type(AdPinAnalyticsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdProductGroupPromotions: t.procedure
    .input(
      type({
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
        'order?': PinterestLibPaginationOrderSchema,
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'product_group_promotion_ids?': type(type(PinterestLibIntegerFormatTypeSchema).array()).and(
          type('1 <= unknown[] <= 250'),
        ),
        'entity_statuses?': type(EntityStatusSchema).array(),
        'ad_group_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(
      type({ 'bookmark?': 'string | null', items: type(ProductGroupPromotionSchema).array() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdProductGroupPromotions: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        ad_group_id: type('string')
          .and(/^(AG)?\d+$/)
          .describe('ID of the ad group the product group promotion belongs to.'),
        product_group_promotion: type(ProductGroupPromotionSchema)
          .array()
          .describe('List of product group promotions to create or update.'),
      }),
    )
    .output(ProductGroupPromotionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdProductGroupPromotions: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        ad_group_id: type('string')
          .and(/^(AG)?\d+$/)
          .describe('ID of the ad group the product group promotion belongs to.'),
        product_group_promotion: type(ProductGroupPromotionSchema)
          .array()
          .describe('List of product group promotions to create or update.'),
      }),
    )
    .output(ProductGroupPromotionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdProductGroupPromotionsProductGroupPromotionId: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        product_group_promotion_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(ProductGroupPromotionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdProductGroupsAnalytics: t.procedure
    .input(
      type({
        start_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        end_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        product_group_ids: type(type(ProductGroupIdTypeSchema).array()).and(
          type('1 <= unknown[] <= 250'),
        ),
        columns: type(ReportingColumnSyncSchema).array(),
        granularity: GranularitySchema,
        'click_window_days?': '0 | 1 | 7 | 14 | 30 | 60',
        'engagement_window_days?': '0 | 1 | 7 | 14 | 30 | 60',
        'view_window_days?': '0 | 1 | 7 | 14 | 30 | 60',
        'conversion_report_time?': "'TIME_OF_AD_ACTION' | 'TIME_OF_CONVERSION'",
        'reporting_timezone?': ReportingTimeZoneSchema,
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(type(ProductGroupAnalyticsItemsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdPromotionAppliedEntities: t.procedure
    .input(
      type({
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
        'order?': PinterestLibPaginationOrderSchema,
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        promotion_ids: type('string[]').and(type('1 <= unknown[] <= 50')),
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(AdGroupSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdPromotions: t.procedure
    .input(
      type({
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
        'order?': PinterestLibPaginationOrderSchema,
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(PromotionSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdPromotions: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        body: PromotionCreateBatchSchema,
      }),
    )
    .output(PromotionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdPromotions: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        body: PromotionUpdateBatchSchema,
      }),
    )
    .output(PromotionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdPromotionsPromotionId: t.procedure
    .input(
      type({
        promotion_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(PromotionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdAccountsAdAccountIdPromotionsPromotionId: t.procedure
    .input(
      type({
        promotion_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(PromotionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdPublisherBlocklists: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(PublisherBlocklistFieldsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdPublisherBlocklists: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'excluded_app_bundles?': type('string[]')
          .and(type('unknown[] <= 1000'))
          .describe(
            'Mobile app bundle IDs excluded from offsite ad delivery. Omit this field to leave the blocklist unchanged, or send an empty array to clear it.',
          ),
      }),
    )
    .output(PublisherBlocklistFieldsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdReports: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        token: 'string',
      }),
    )
    .output(AdsAnalyticsGetAsyncResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdReports: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'ad_group_ids?': type(type(PinterestLibIntegerFormatTypeSchema).array())
          .and(type('1 <= unknown[] <= 500'))
          .describe('List of ad group ids'),
        'ad_group_statuses?': type(type(AdGroupSummaryStatusSchema).array())
          .and(type('1 <= unknown[] <= 6'))
          .describe('List of values for filtering'),
        'ad_ids?': type(type(PinterestLibIntegerFormatTypeSchema).array())
          .and(type('1 <= unknown[] <= 500'))
          .describe(
            'List of ad ids. This parameter is not supported for Product Item level reports.',
          ),
        'ad_statuses?': type(type(PinPromotionSummaryStatusSchema).array())
          .and(type('1 <= unknown[] <= 6'))
          .describe(
            'List of values for filtering. This parameter is not supported for Product Item level reports.',
          ),
        'attribution_types?': type(ConversionReportAttributionTypeSchema)
          .array()
          .describe('List of attribution types for the conversion report.'),
        'campaign_brand_label?': type('string').describe('Campaign brand label for filtering.'),
        'campaign_custom_label?': type('string').describe('Campaign custom label for filtering.'),
        'campaign_ids?': type(type(PinterestLibIntegerFormatTypeSchema).array())
          .and(type('1 <= unknown[] <= 500'))
          .describe('List of campaign ids'),
        'campaign_objective_types?': type(type(CampaignObjectiveTypeSchema).array())
          .and(type('1 <= unknown[] <= 7'))
          .describe(
            'List of values for filtering. ["WEB_SESSIONS"] and ["VIDEO_VIEW"] are DEPRECATED.',
          ),
        'campaign_statuses?': type(type(CampaignSummaryStatusSchema).array())
          .and(type('1 <= unknown[] <= 6'))
          .describe('List of status values for filtering'),
        'click_window_days?': ConversionAttributionWindowDaysSchema.describe(
          'Number of days to use as the conversion attribution window for a pin click action.',
        ),
        columns: type(ReportingColumnAsyncSchema)
          .array()
          .describe(
            'Metric and entity columns. Pin promotion and ad related columns are not supported for Product Item level reports.',
          ),
        'combine_targeting_types?': type('boolean').describe(
          'Determines if the targeting types included in the request should be consolidated into a single breakdown.',
        ),
        'conversion_report_time?': ConversionReportTimeTypeSchema.describe(
          'Date dimension for conversion metrics.',
        ),
        'custom_conversion_event_metrics?': type(CustomConversionEventMetricsSchema)
          .array()
          .describe(
            'List of advertiser-defined custom conversion event metrics to include in the report',
          ),
        end_date: type('string')
          .and(/^\d{4}-\d{2}-\d{2}$/)
          .describe('Metric report end date (UTC). Format: YYYY-MM-DD'),
        'end_hour?': type('number.integer >= 0 & number.integer <= 23').describe(
          'Which hour of the end date to stop the report (inclusive). Only allowed for hourly reports.',
        ),
        'engagement_window_days?': ConversionAttributionWindowDaysSchema.describe(
          'Number of days to use as the conversion attribution window for an engagement action.',
        ),
        granularity: GranularitySchema.describe(
          '  TOTAL - metrics are aggregated over the specified date range.\n  DAY - metrics are broken down daily.\n  HOUR - metrics are broken down hourly.\n  WEEKLY - metrics are broken down weekly.\n  MONTHLY - metrics are broken down monthly.',
        ),
        level: MetricsReportingLevelSchema.describe('Level of the report'),
        'metrics_filters?': type(type(AdsAnalyticsMetricsFilterSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('List of metrics filters'),
        'primary_sort?': PrimarySortSchema,
        'product_group_ids?': type(type(PinterestLibIntegerFormatTypeSchema).array())
          .and(type('1 <= unknown[] <= 500'))
          .describe('List of product group ids'),
        'product_group_statuses?': type(type(ProductGroupSummaryStatusSchema).array())
          .and(type('1 <= unknown[] <= 6'))
          .describe('List of values for filtering'),
        'product_item_ids?': type(type(PinterestLibIntegerFormatTypeSchema).array())
          .and(type('1 <= unknown[] <= 500'))
          .describe('List of product item ids'),
        'report_format?': DataOutputFormatSchema,
        'reporting_timezone?': ReportingTimeZoneSchema.describe(
          'Specify the timezone to be applied for the reporting. Defaults to PINTEREST_TIME_ZONE (UTC). AD_ACCOUNT_TIME_ZONE requires the ad account to have a time_zone configured; otherwise the request fails with a 400.',
        ),
        start_date: type('string')
          .and(/^\d{4}-\d{2}-\d{2}$/)
          .describe('Metric report start date (UTC). Format: YYYY-MM-DD'),
        'start_hour?': type('number.integer >= 0 & number.integer <= 23').describe(
          'Which hour of the start date to begin the report. Only allowed for hourly reports.',
        ),
        'targeting_types?': type(type(AdAdsAnalyticsAsyncTargetingTypesSchema).array())
          .and(type('1 <= unknown[] <= 5'))
          .describe(
            'List of targeting types. Requires `level` to be a value ending in `_TARGETING`.',
          ),
        'view_window_days?': ConversionAttributionWindowDaysSchema.describe(
          'Number of days to use as the conversion attribution window for a view action.',
        ),
      }),
    )
    .output(AdsAnalyticsCreateAsyncResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdReportsBrandCategorySku: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        token: 'string',
      }),
    )
    .output(ConversionProductReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdReportsBrandCategorySku: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'ad_group_ids?': type(type(PinterestLibIntegerFormatTypeSchema).array())
          .and(type('1 <= unknown[] <= 500'))
          .describe(
            '  List of ad group ids.\n  Only support ad_group_ids field when level of the report is AD_GROUP.',
          ),
        'campaign_ids?': type(type(PinterestLibIntegerFormatTypeSchema).array())
          .and(type('1 <= unknown[] <= 500'))
          .describe(
            '  List of campaign ids.\n  Only support campaign_ids field when level of the report is CAMPAIGN.',
          ),
        'campaign_objective_types?': type(type(ConversionObjectiveTypeSchema).array())
          .and(type('1 <= unknown[] <= 7'))
          .describe(
            "List of values for filtering. Default is ['CONSIDERATION','AWARENESS','WEB_CONVERSION','VIDEO_COMPLETION'].",
          ),
        'click_window_days?': ConversionAttributionWindowDaysSchema.describe(
          'Number of days to use as the conversion attribution window for a pin click action. Applies to Pinterest Tag conversion metrics. Prior conversion tags use their defined attribution windows. If not specified, defaults to `30` days.',
        ),
        columns: type(ConversionProductReportingColumnSchema)
          .array()
          .describe('Metric and entity columns'),
        'conversion_product_attribution_type?': ConversionProductAttributionTypeSchema.describe(
          '  Required attribution type of the B/C/S report.\n  When the attribution type is BRAND_ATTRIBUTION, start_date for the report must be after 2025-04-01.',
        ),
        'conversion_product_breakdown?': ConversionProductReportBreakdownTypeSchema.describe(
          'Report breakdown type. This is used to specify the breakdown of the report by brand, category, or SKU.',
        ),
        'conversion_report_time?': ConversionReportTimeTypeSchema.describe(
          'The date by which the conversion metrics returned from this endpoint will be reported. There are two dates associated with a conversion event: the date that the user interacted with the ad, and the date that the user completed a conversion event.',
        ),
        end_date: type('string')
          .and(/^\d{4}-\d{2}-\d{2}$/)
          .describe(
            '  Metric report end date (UTC). Format: YYYY-MM-DD.\n  A max of 1 year is allowed between the start and end date for reports.',
          ),
        granularity: ConversionProductReportGranularitySchema.describe(
          'Report granularity for time-based metric aggregation',
        ),
        level: ConversionProductReportLevelSchema.describe('Level of the report'),
        'product_sku_ids?': type(type(PinterestLibAlphaNumericFormatTypeSchema).array())
          .and(type('2 <= unknown[] <= 30000'))
          .describe(
            '  List of SKU ids.\n  Only support product_sku_ids field when report breakdown type is PRODUCT_SKU_GROUP.',
          ),
        report_name: type('string').describe('Name of the conversion product report'),
        start_date: type('string')
          .and(/^\d{4}-\d{2}-\d{2}$/)
          .describe(
            '  Metric report start date (UTC). Format: YYYY-MM-DD.\n  Start date must be after 2024-03-16. 7 day minimum time window for report is required.',
          ),
        'view_window_days?': ConversionAttributionWindowDaysSchema.describe(
          'Number of days to use as the conversion attribution window for a view action. Applies to Pinterest Tag conversion metrics. Prior conversion tags use their defined attribution windows. If not specified, defaults to `1` day.',
        ),
      }),
    )
    .output(ConversionProductReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdAccountsAdAccountIdSandbox: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdSchedules: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
        'order?': PinterestLibPaginationOrderSchema,
        'schedule_statuses?': type(ScheduleStatusSchema).array(),
        'schedule_type?': ScheduleTypeSchema,
        entity_ids: type(type(EntityIdSchema).array()).and(type('unknown[] >= 1')),
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(ScheduleSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdSchedules: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        body: type(ScheduleCreateSchema).array(),
      }),
    )
    .output(
      type(
        type({
          data: type(ScheduleSchema)
            .or(
              type({
                id: type('string')
                  .and(/^\d+$/)
                  .narrow(
                    (data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters'),
                  ),
                schedule_id: type('string').and(/^\d+$/).describe('Schedule ID.'),
                exceptions: PinterestLibErrorSchema,
              }),
            )
            .describe('Created/updated resource on success or error details on failure'),
        }),
      ).array(),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdSchedules: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        body: type(ScheduleBatchUpdateSchema).array(),
      }),
    )
    .output(
      type(
        type({
          data: type(ScheduleSchema)
            .or(
              type({
                id: type('string')
                  .and(/^\d+$/)
                  .narrow(
                    (data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters'),
                  ),
                schedule_id: type('string').and(/^\d+$/).describe('Schedule ID.'),
                exceptions: PinterestLibErrorSchema,
              }),
            )
            .describe('Created/updated resource on success or error details on failure'),
        }),
      ).array(),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdSsioAccounts: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(SSIOAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdSsioInsertionOrders: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        accepted_terms_id: type('string').describe('The SFDC id for the terms'),
        'accepted_terms_time?': type('number.integer').describe(
          'The UTC timestamp (to the nearest sec) of when terms were accepted',
        ),
        'agency_link?': type('string').describe('URL link for agency'),
        billing_contact_email: type('string').describe('The billing contact email'),
        billing_contact_firstname: type('string').describe('The billing contact first name'),
        billing_contact_lastname: type('string').describe('The billing contact last name'),
        billto_billing_address_id: type('string').describe('The bill-to billing address id'),
        billto_business_address_id: type('string').describe('The bill-to business address id'),
        billto_company_id: type('string').describe('The bill-to company id'),
        'budget_amount?': type('number').describe('If Budget order line, the budget amount.'),
        currency_info: CurrencySchema,
        'end_date?': type('string')
          .and(/^\d{4}-\d{2}-\d{2}$/)
          .describe('End date of time period. Format: YYYY-MM-DD'),
        'estimated_monthly_spend?': type('number').describe(
          'If Ongoing (perpetual) order line, the estimated monthly spend',
        ),
        media_contact_email: type('string').describe('The media contact email'),
        media_contact_firstname: type('string').describe('The media contact first name'),
        media_contact_lastname: type('string').describe('The media contact last name'),
        order_line_type: SSIOOrderLineTypeSchema.describe('Type can be Budget or Perpetual'),
        order_name: type('string').describe('The order name'),
        pmp_id: type('string').describe('The pmp id'),
        po_number: type('string').describe('The po number'),
        start_date: type('string')
          .and(/^\d{4}-\d{2}-\d{2}$/)
          .describe('Starting date of time period. Format: YYYY-MM-DD'),
        'user_email?': type('string').describe('The email of user submitting the insertion order'),
      }),
    )
    .output(SSIOInsertionOrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdSsioInsertionOrders: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'ads_manager_order_line_id?': type('string').describe('Ads manager OrderLineId'),
        'agency_link?': type('string').describe('URL link for agency'),
        'billing_contact_email?': type('string').describe('The billing contact email'),
        'billing_contact_firstname?': type('string').describe('The billing contact first name'),
        'billing_contact_lastname?': type('string').describe('The billing contact last name'),
        'budget_amount?': type('number').describe('If Budget order line, the budget amount.'),
        'end_date?': type('string')
          .and(/^\d{4}-\d{2}-\d{2}$/)
          .describe('End date of time period. Format: YYYY-MM-DD'),
        'media_contact_email?': type('string').describe('The media contact email'),
        'media_contact_firstname?': type('string').describe('The media contact first name'),
        'media_contact_lastname?': type('string').describe('The media contact last name'),
        'oracle_line_id?': type('string').describe('LineId in the Oracle DB'),
        'po_number?': type('string').describe('The po number'),
        'salesforce_order_id?': type('string').describe('OrderId in SFDC'),
        'salesforce_order_line_id?': type('string').describe('OrderLineId in SFDC'),
        'start_date?': type('string')
          .and(/^\d{4}-\d{2}-\d{2}$/)
          .describe('Starting date of time period. Format: YYYY-MM-DD'),
        'user_email?': type('string').describe('The email of user submitting the insertion order'),
      }),
    )
    .output(SSIOInsertionOrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdSsioInsertionOrdersStatus: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(
      type({ 'bookmark?': 'string | null', items: type(SSIOInsertionOrderStatusSchema).array() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdSsioInsertionOrdersPinOrderIdStatus: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        pin_order_id: 'string',
      }),
    )
    .output(SSIOInsertionOrderStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdSsioOrderLines: t.procedure
    .input(
      type({
        'pin_order_id?': 'string',
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(SSIOOrderLineSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdTargetingAnalytics: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        start_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        end_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        targeting_types: type(type(AdsAnalyticsAccountTargetingTypeSchema).array()).and(
          type('1 <= unknown[] <= 15'),
        ),
        columns: type(ReportingColumnSyncSchema).array(),
        granularity: GranularitySchema,
        'click_window_days?': '0 | 1 | 7 | 14 | 30 | 60',
        'engagement_window_days?': '0 | 1 | 7 | 14 | 30 | 60',
        'view_window_days?': '0 | 1 | 7 | 14 | 30 | 60',
        'conversion_report_time?': "'TIME_OF_AD_ACTION' | 'TIME_OF_CONVERSION'",
        'attribution_types?': type(type(ConversionReportAttributionTypeSchema).array()).and(
          type('unknown[] <= 2'),
        ),
        'reporting_timezone?': ReportingTimeZoneSchema,
      }),
    )
    .output(MetricsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdTargetingTemplates: t.procedure
    .input(
      type({
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
        'order?': PinterestLibPaginationOrderSchema,
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'include_sizing?': 'boolean',
        'search_query?': 'string',
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(TargetingTemplateSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdTargetingTemplates: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'auto_targeting_enabled?': type('boolean').describe(
          'Enable auto-targeting for ad group. Also known as ["expanded targeting"](https://help.pinterest.com/en/business/article/expanded-targeting).',
        ),
        'keywords?': type(TargetingTemplateKeywordSchema).array(),
        name: type('string').describe('targeting template name'),
        'placement_group?': PlacementGroupTypeSchema,
        targeting_attributes: TargetingSpecOptimalSchema.describe('targeting profile attributes'),
        'tracking_urls?': TrackingUrlsSchema,
      }),
    )
    .output(TargetingTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdTargetingTemplates: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        id: type('string').and(/^\d+$/).describe('Targeting template ID'),
        operation_type: AudienceUpdateOperationTypeSchema,
        'targeting_attributes?': TargetingSpecOptimalSchema.describe(
          'targeting profile attributes',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdTemplates: t.procedure
    .input(
      type({
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
        'order?': PinterestLibPaginationOrderSchema,
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(AccountTemplateSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdTemplatesTemplateIdReports: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        template_id: type('string').narrow(
          (data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters'),
        ),
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'granularity?': GranularitySchema,
      }),
    )
    .output(TemplateBasedReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdTermsOfService: t.procedure
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'include_html?': 'boolean',
        'tos_type?': 'string',
      }),
    )
    .output(TermsOfServiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
