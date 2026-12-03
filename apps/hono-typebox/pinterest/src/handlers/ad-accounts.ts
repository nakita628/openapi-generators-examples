import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
  ConversionAttributionWindowDaysSchema,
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
    tbValidator(
      'query',
      Type.Object({
        include_shared_accounts: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/ad_accounts', tbValidator('json', AdAccountCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/ad_accounts/entity_history',
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
        entity_id: Type.String(),
        entity_ids: Type.Optional(Type.Array(Type.String())),
        start_time: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        end_time: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        user_id_filter: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        field_filters: Type.Optional(Type.Array(Type.String())),
        advertiser_id: Type.Optional(Type.String()),
        order: Type.Optional(OrderSchema),
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ab_tests',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/ab_tests',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', Type.Array(AbTestCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/ab_tests',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', Type.Array(AbTestBatchUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ab_tests/:ab_test_id',
    tbValidator(
      'param',
      Type.Object({
        ab_test_id: Type.String({ pattern: '^\\d+$' }),
        ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(
          Type.Intersect([PinterestLibPaginationOrderSchema], { default: 'ASCENDING' }),
        ),
        campaign_ids: Type.Optional(
          Type.Array(CampaignIdTypeSchema, { minItems: 1, maxItems: 250 }),
        ),
        ad_group_ids: Type.Optional(
          Type.Array(PinterestLibIntegerFormatTypeSchema, { minItems: 1, maxItems: 250 }),
        ),
        entity_statuses: Type.Optional(
          Type.Array(EntityStatusSchema, { default: ['ACTIVE', 'PAUSED'] }),
        ),
        translate_interests_to_names: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/ad_groups',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', AdGroupBatchCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/ad_groups',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', AdGroupBatchUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups/analytics',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        start_date: Type.String({ format: 'date' }),
        end_date: Type.String({ format: 'date' }),
        ad_group_ids: Type.Array(AdGroupIdTypeSchema, { minItems: 1, maxItems: 250 }),
        columns: Type.Array(ReportingColumnSyncSchema),
        granularity: GranularitySchema,
        click_window_days: Type.Optional(
          Type.Union(
            [
              Type.Literal(0),
              Type.Literal(1),
              Type.Literal(7),
              Type.Literal(14),
              Type.Literal(30),
              Type.Literal(60),
            ],
            { default: 30 },
          ),
        ),
        engagement_window_days: Type.Optional(
          Type.Union(
            [
              Type.Literal(0),
              Type.Literal(1),
              Type.Literal(7),
              Type.Literal(14),
              Type.Literal(30),
              Type.Literal(60),
            ],
            { default: 30 },
          ),
        ),
        view_window_days: Type.Optional(
          Type.Union(
            [
              Type.Literal(0),
              Type.Literal(1),
              Type.Literal(7),
              Type.Literal(14),
              Type.Literal(30),
              Type.Literal(60),
            ],
            { default: 1 },
          ),
        ),
        conversion_report_time: Type.Optional(
          Type.Union([Type.Literal('TIME_OF_AD_ACTION'), Type.Literal('TIME_OF_CONVERSION')], {
            default: 'TIME_OF_AD_ACTION',
          }),
        ),
        aggregate_report_rows: Type.Optional(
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
        reporting_timezone: Type.Optional(ReportingTimeZoneSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/ad_groups/audience_sizing',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', AdGroupAudienceSizingCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups/targeting_analytics',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        ad_group_ids: Type.Array(AdGroupIdTypeSchema, { minItems: 1, maxItems: 250 }),
        start_date: Type.String({ format: 'date' }),
        end_date: Type.String({ format: 'date' }),
        targeting_types: Type.Array(AdsAnalyticsAdGroupTargetingTypeSchema, {
          minItems: 1,
          maxItems: 14,
        }),
        columns: Type.Array(ReportingColumnSyncSchema),
        granularity: GranularitySchema,
        click_window_days: Type.Optional(
          Type.Union(
            [
              Type.Literal(0),
              Type.Literal(1),
              Type.Literal(7),
              Type.Literal(14),
              Type.Literal(30),
              Type.Literal(60),
            ],
            { default: 30 },
          ),
        ),
        engagement_window_days: Type.Optional(
          Type.Union(
            [
              Type.Literal(0),
              Type.Literal(1),
              Type.Literal(7),
              Type.Literal(14),
              Type.Literal(30),
              Type.Literal(60),
            ],
            { default: 30 },
          ),
        ),
        view_window_days: Type.Optional(
          Type.Union(
            [
              Type.Literal(0),
              Type.Literal(1),
              Type.Literal(7),
              Type.Literal(14),
              Type.Literal(30),
              Type.Literal(60),
            ],
            { default: 1 },
          ),
        ),
        conversion_report_time: Type.Optional(
          Type.Union([Type.Literal('TIME_OF_AD_ACTION'), Type.Literal('TIME_OF_CONVERSION')], {
            default: 'TIME_OF_AD_ACTION',
          }),
        ),
        attribution_types: Type.Optional(
          Type.Array(ConversionReportAttributionTypeSchema, { maxItems: 2 }),
        ),
        reporting_timezone: Type.Optional(ReportingTimeZoneSchema),
        sort_columns: Type.Optional(Type.Array(Type.String(), { minItems: 1, maxItems: 2 })),
        sort_ascending: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups/:ad_group_id',
    tbValidator(
      'param',
      Type.Object({
        ad_group_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
        ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/ad_groups/:ad_group_id/dynamic_titles',
    tbValidator(
      'param',
      Type.Object({
        ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
        ad_group_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
      }),
    ),
    tbValidator('json', DynamicTitlesProcessCSVCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups/:ad_group_id/dynamic_titles/csv',
    tbValidator(
      'param',
      Type.Object({
        ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
        ad_group_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups/:ad_group_id/dynamic_titles/status',
    tbValidator(
      'param',
      Type.Object({
        ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
        ad_group_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups/:ad_group_id/dynamic_titles/uploads',
    tbValidator(
      'param',
      Type.Object({
        ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
        ad_group_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups/:ad_group_id/publisher_blocklists',
    tbValidator(
      'param',
      Type.Object({
        ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
        ad_group_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/ad_groups/:ad_group_id/publisher_blocklists',
    tbValidator(
      'param',
      Type.Object({
        ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
        ad_group_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
      }),
    ),
    tbValidator('json', AdGroupPublisherBlocklistUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/ad_previews',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', AdPreviewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ads',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(
          Type.Intersect([PinterestLibPaginationOrderSchema], { default: 'ASCENDING' }),
        ),
        campaign_ids: Type.Optional(
          Type.Array(CampaignIdTypeSchema, { minItems: 1, maxItems: 250 }),
        ),
        ad_group_ids: Type.Optional(
          Type.Array(PinterestLibIntegerFormatTypeSchema, { minItems: 1, maxItems: 250 }),
        ),
        ad_ids: Type.Optional(
          Type.Array(PinterestLibIntegerFormatTypeSchema, { minItems: 1, maxItems: 250 }),
        ),
        entity_statuses: Type.Optional(
          Type.Array(EntityStatusSchema, { default: ['ACTIVE', 'PAUSED'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/ads',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', AdBatchCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/ads',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', AdBatchUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ads/analytics',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        pin_ids: Type.Optional(Type.Array(Type.String(), { minItems: 1, maxItems: 100 })),
        start_date: Type.String({ format: 'date' }),
        end_date: Type.String({ format: 'date' }),
        ad_ids: Type.Optional(
          Type.Array(PinterestLibIntegerFormatTypeSchema, { minItems: 1, maxItems: 250 }),
        ),
        columns: Type.Array(ReportingColumnSyncSchema),
        granularity: GranularitySchema,
        click_window_days: Type.Optional(
          Type.Union(
            [
              Type.Literal(0),
              Type.Literal(1),
              Type.Literal(7),
              Type.Literal(14),
              Type.Literal(30),
              Type.Literal(60),
            ],
            { default: 30 },
          ),
        ),
        engagement_window_days: Type.Optional(
          Type.Union(
            [
              Type.Literal(0),
              Type.Literal(1),
              Type.Literal(7),
              Type.Literal(14),
              Type.Literal(30),
              Type.Literal(60),
            ],
            { default: 30 },
          ),
        ),
        view_window_days: Type.Optional(
          Type.Union(
            [
              Type.Literal(0),
              Type.Literal(1),
              Type.Literal(7),
              Type.Literal(14),
              Type.Literal(30),
              Type.Literal(60),
            ],
            { default: 1 },
          ),
        ),
        conversion_report_time: Type.Optional(
          Type.Union([Type.Literal('TIME_OF_AD_ACTION'), Type.Literal('TIME_OF_CONVERSION')], {
            default: 'TIME_OF_AD_ACTION',
          }),
        ),
        campaign_ids: Type.Optional(
          Type.Array(CampaignIdTypeSchema, { minItems: 1, maxItems: 250 }),
        ),
        reporting_timezone: Type.Optional(ReportingTimeZoneSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ads/targeting_analytics',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        ad_ids: Type.Array(PinterestLibIntegerFormatTypeSchema, { minItems: 1, maxItems: 250 }),
        start_date: Type.String({ format: 'date' }),
        end_date: Type.String({ format: 'date' }),
        targeting_types: Type.Array(AdsAnalyticsAdTargetingTypeSchema, {
          minItems: 1,
          maxItems: 14,
        }),
        columns: Type.Array(ReportingColumnSyncSchema),
        granularity: GranularitySchema,
        click_window_days: Type.Optional(
          Type.Intersect([ConversionAttributionWindowDaysSchema], { default: 30 }),
        ),
        engagement_window_days: Type.Optional(
          Type.Intersect([ConversionAttributionWindowDaysSchema], { default: 30 }),
        ),
        view_window_days: Type.Optional(
          Type.Intersect([ConversionAttributionWindowDaysSchema], { default: 1 }),
        ),
        conversion_report_time: Type.Optional(
          Type.Intersect([ConversionReportTimeTypeSchema], { default: 'TIME_OF_AD_ACTION' }),
        ),
        attribution_types: Type.Optional(
          Type.Array(ConversionReportAttributionTypeSchema, { maxItems: 2 }),
        ),
        reporting_timezone: Type.Optional(ReportingTimeZoneSchema),
        sort_columns: Type.Optional(Type.Array(Type.String(), { minItems: 1, maxItems: 2 })),
        sort_ascending: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ads/:ad_id',
    tbValidator(
      'param',
      Type.Object({
        ad_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
        ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ads_credit/discounts',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/ads_credit/redeem',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', AdsCreditRedeemCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/advertiser_defined_events',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/advertiser_defined_events',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', AdvertiserDefinedEventsCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_accounts/:ad_account_id/advertiser_defined_events',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('query', Type.Object({ event_names: Type.Array(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/advertiser_defined_events',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', AdvertiserDefinedEventsCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/allowed_domains',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/analytics',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        start_date: Type.String({ format: 'date' }),
        end_date: Type.String({ format: 'date' }),
        columns: Type.Array(ReportingColumnSyncSchema),
        granularity: GranularitySchema,
        click_window_days: Type.Optional(
          Type.Union(
            [
              Type.Literal(0),
              Type.Literal(1),
              Type.Literal(7),
              Type.Literal(14),
              Type.Literal(30),
              Type.Literal(60),
            ],
            { default: 30 },
          ),
        ),
        engagement_window_days: Type.Optional(
          Type.Union(
            [
              Type.Literal(0),
              Type.Literal(1),
              Type.Literal(7),
              Type.Literal(14),
              Type.Literal(30),
              Type.Literal(60),
            ],
            { default: 30 },
          ),
        ),
        view_window_days: Type.Optional(
          Type.Union(
            [
              Type.Literal(0),
              Type.Literal(1),
              Type.Literal(7),
              Type.Literal(14),
              Type.Literal(30),
              Type.Literal(60),
            ],
            { default: 1 },
          ),
        ),
        conversion_report_time: Type.Optional(
          Type.Union([Type.Literal('TIME_OF_AD_ACTION'), Type.Literal('TIME_OF_CONVERSION')], {
            default: 'TIME_OF_AD_ACTION',
          }),
        ),
        reporting_timezone: Type.Optional(ReportingTimeZoneSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/audience_insights',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('query', Type.Object({ audience_insight_type: AudienceInsightTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/audiences',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(
          Type.Intersect([PinterestLibPaginationOrderSchema], { default: 'ASCENDING' }),
        ),
        ownership_type: Type.Optional(
          Type.Intersect([AudienceOwnershipTypeSchema], { default: 'OWNED' }),
        ),
        exclude_nca: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/audiences',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', AdAccountsAudienceCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/audiences/ad_accounts/shared',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', AdAccountToAdAccountSharedAudienceUpdateWithRequiredBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/audiences/businesses/shared',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', AdAccountToBusinessSharedAudienceUpdateWithRequiredBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/audiences/shared/accounts',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        audience_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
        account_type: Type.Optional(
          Type.Intersect([AudienceAccountTypeSchema], { default: 'AD_ACCOUNT' }),
        ),
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/audiences/:audience_id',
    tbValidator(
      'param',
      Type.Object({
        audience_id: Type.String({ pattern: '^\\d+$' }),
        ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/audiences/:audience_id',
    tbValidator(
      'param',
      Type.Object({
        audience_id: Type.String({ pattern: '^\\d+$' }),
        ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
      }),
    ),
    tbValidator('json', AdAccountsAudienceUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/bid_floor',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', BidFloorCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/billing_invoice/:billing_invoice_id/download',
    tbValidator(
      'param',
      Type.Object({
        ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
        billing_invoice_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/billing_invoices',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(
          Type.Intersect([PinterestLibPaginationOrderSchema], { default: 'ASCENDING' }),
        ),
        sort: Type.Optional(BillingInvoiceSortFieldSchema),
        status: Type.Optional(BillingInvoiceStatusSchema),
        document_type: Type.Optional(BillingInvoiceDocumentTypeSchema),
        start_due_date: Type.Optional(Type.String({ format: 'date' })),
        end_due_date: Type.Optional(Type.String({ format: 'date' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/billing_profiles',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        is_active: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/bulk/download',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', BulkDownloadCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/bulk/upsert',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', BulkWriteJobCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/bulk/:bulk_request_id',
    tbValidator(
      'param',
      Type.Object({
        ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
        bulk_request_id: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        include_details: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/campaign_ad_preview',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        ad_group_ids: Type.Array(AdGroupIdTypeSchema, { minItems: 1, maxItems: 250 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/campaign_ad_preview',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', Type.Array(CampaignAdPreviewCreateItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_accounts/:ad_account_id/campaign_ad_preview',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        ad_group_ids: Type.Array(AdGroupIdTypeSchema, { minItems: 1, maxItems: 250 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/campaigns',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(
          Type.Intersect([PinterestLibPaginationOrderSchema], { default: 'ASCENDING' }),
        ),
        campaign_ids: Type.Optional(
          Type.Array(CampaignIdTypeSchema, { minItems: 1, maxItems: 250 }),
        ),
        entity_statuses: Type.Optional(
          Type.Array(EntityStatusSchema, { default: ['ACTIVE', 'PAUSED'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/campaigns',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', CampaignBatchCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/campaigns',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', CampaignBatchUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/campaigns/analytics',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        start_date: Type.String({ format: 'date' }),
        end_date: Type.String({ format: 'date' }),
        campaign_ids: Type.Array(CampaignIdRequiredTypeSchema, { minItems: 1, maxItems: 250 }),
        columns: Type.Array(ReportingColumnSyncSchema),
        granularity: GranularitySchema,
        click_window_days: Type.Optional(
          Type.Union(
            [
              Type.Literal(0),
              Type.Literal(1),
              Type.Literal(7),
              Type.Literal(14),
              Type.Literal(30),
              Type.Literal(60),
            ],
            { default: 30 },
          ),
        ),
        engagement_window_days: Type.Optional(
          Type.Union(
            [
              Type.Literal(0),
              Type.Literal(1),
              Type.Literal(7),
              Type.Literal(14),
              Type.Literal(30),
              Type.Literal(60),
            ],
            { default: 30 },
          ),
        ),
        view_window_days: Type.Optional(
          Type.Union(
            [
              Type.Literal(0),
              Type.Literal(1),
              Type.Literal(7),
              Type.Literal(14),
              Type.Literal(30),
              Type.Literal(60),
            ],
            { default: 1 },
          ),
        ),
        conversion_report_time: Type.Optional(
          Type.Union([Type.Literal('TIME_OF_AD_ACTION'), Type.Literal('TIME_OF_CONVERSION')], {
            default: 'TIME_OF_AD_ACTION',
          }),
        ),
        aggregate_report_rows: Type.Optional(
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
        reporting_timezone: Type.Optional(ReportingTimeZoneSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/campaigns/delivery_estimates',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', CampaignDeliveryEstimatesCampaignRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/campaigns/targeting_analytics',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        campaign_ids: Type.Array(CampaignIdRequiredTypeSchema, { minItems: 1, maxItems: 250 }),
        start_date: Type.String({ format: 'date' }),
        end_date: Type.String({ format: 'date' }),
        targeting_types: Type.Array(AdsAnalyticsCampaignTargetingTypeSchema, {
          minItems: 1,
          maxItems: 14,
        }),
        columns: Type.Array(ReportingColumnSyncSchema),
        granularity: GranularitySchema,
        click_window_days: Type.Optional(
          Type.Union(
            [
              Type.Literal(0),
              Type.Literal(1),
              Type.Literal(7),
              Type.Literal(14),
              Type.Literal(30),
              Type.Literal(60),
            ],
            { default: 30 },
          ),
        ),
        engagement_window_days: Type.Optional(
          Type.Union(
            [
              Type.Literal(0),
              Type.Literal(1),
              Type.Literal(7),
              Type.Literal(14),
              Type.Literal(30),
              Type.Literal(60),
            ],
            { default: 30 },
          ),
        ),
        view_window_days: Type.Optional(
          Type.Union(
            [
              Type.Literal(0),
              Type.Literal(1),
              Type.Literal(7),
              Type.Literal(14),
              Type.Literal(30),
              Type.Literal(60),
            ],
            { default: 1 },
          ),
        ),
        conversion_report_time: Type.Optional(
          Type.Union([Type.Literal('TIME_OF_AD_ACTION'), Type.Literal('TIME_OF_CONVERSION')], {
            default: 'TIME_OF_AD_ACTION',
          }),
        ),
        attribution_types: Type.Optional(
          Type.Array(ConversionReportAttributionTypeSchema, { maxItems: 2 }),
        ),
        reporting_timezone: Type.Optional(ReportingTimeZoneSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/campaigns/:campaign_id',
    tbValidator(
      'param',
      Type.Object({
        campaign_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
        ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/conversion_deletion_requests',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(
          Type.Intersect([PinterestLibPaginationOrderSchema], { default: 'ASCENDING' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/conversion_deletion_requests',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', ConversionDeletionRequestCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/conversion_deletion_requests/:request_id',
    tbValidator(
      'param',
      Type.Object({
        request_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
        ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_accounts/:ad_account_id/conversion_deletion_requests/:request_id',
    tbValidator(
      'param',
      Type.Object({
        request_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
        ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/conversion_eqs',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        lookback_period: LookbackPeriodOptionsSchema,
        source_platform: Type.Optional(SourcePlatformOptionsSchema),
        ingestion_source: Type.Optional(IngestionSourceOptionsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/conversion_segments',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', ConversionSegmentCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_accounts/:ad_account_id/conversion_segments/:conversion_segment_id',
    tbValidator(
      'param',
      Type.Object({
        ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
        conversion_segment_id: PinterestLibIntegerFormatTypeSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/conversion_segments/:conversion_segment_id',
    tbValidator(
      'param',
      Type.Object({
        ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
        conversion_segment_id: PinterestLibIntegerFormatTypeSchema,
      }),
    ),
    tbValidator('json', ConversionSegmentUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/conversion_tags',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        filter_deleted: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/conversion_tags',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', ConversionTagCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/conversion_tags/ocpm_eligible',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/conversion_tags/page_visit',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(
          Type.Intersect([PinterestLibPaginationOrderSchema], { default: 'ASCENDING' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/conversion_tags/:conversion_tag_id',
    tbValidator(
      'param',
      Type.Object({
        ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
        conversion_tag_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/customer_lists',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(
          Type.Intersect([PinterestLibPaginationOrderSchema], { default: 'ASCENDING' }),
        ),
        exclude_nca: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/customer_lists',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', CustomerListCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/customer_lists/:customer_list_id',
    tbValidator(
      'param',
      Type.Object({
        ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
        customer_list_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/customer_lists/:customer_list_id',
    tbValidator(
      'param',
      Type.Object({
        ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
        customer_list_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
      }),
    ),
    tbValidator('json', CustomerListUpdateWithRequiredBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/customer_lists/:customer_list_id/uploads',
    tbValidator(
      'param',
      Type.Object({
        ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
        customer_list_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
      }),
    ),
    tbValidator('json', CustomerListUploadCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/customer_lists/:customer_list_id/uploads/:customer_list_upload_id',
    tbValidator(
      'param',
      Type.Object({
        ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
        customer_list_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
        customer_list_upload_id: PinterestLibIntegerFormatTypeSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/customer_lists/:customer_list_id/uploads/:customer_list_upload_id/run',
    tbValidator(
      'param',
      Type.Object({
        ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
        customer_list_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
        customer_list_upload_id: PinterestLibIntegerFormatTypeSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/customer_segments',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(
          Type.Intersect([PinterestLibPaginationOrderSchema], { default: 'ASCENDING' }),
        ),
        include_sizing: Type.Optional(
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
        search_query: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/customer_segments',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', CustomerSegmentCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/customer_segments',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', CustomerSegmentUpdateRequestUpdateWithRequiredBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/events',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        test: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', ConversionEventsCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/insights/audiences',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/keywords',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        campaign_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
        ad_group_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
        ad_group_ids: Type.Optional(
          Type.Array(PinterestLibIntegerFormatTypeSchema, { minItems: 1, maxItems: 250 }),
        ),
        match_types: Type.Optional(Type.Array(MatchTypeSchema, { minItems: 1, maxItems: 5 })),
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/keywords',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', KeywordsCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/keywords',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', KeywordsUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/keywords/metrics',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        country_code: Type.String(),
        keywords: Type.Array(Type.String(), { minItems: 1, maxItems: 2000 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/labels',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        campaign_ids: Type.Optional(
          Type.Array(CampaignIdTypeSchema, { minItems: 1, maxItems: 250 }),
        ),
        label_ids: Type.Optional(
          Type.Array(QueryLabelIdsItemsSchema, { minItems: 1, maxItems: 250 }),
        ),
        entity_statuses: Type.Optional(
          Type.Array(QueryLabelEntityStatusesItemsSchema, { default: ['ACTIVE'] }),
        ),
        label_types: Type.Optional(
          Type.Array(QueryLabelTypesItemsSchema, { default: ['BRAND', 'CUSTOM'] }),
        ),
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/labels',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', LabelCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/labels',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', LabelUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/labels/:label_id/apply',
    tbValidator(
      'param',
      Type.Object({
        ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
        label_id: Type.String(),
      }),
    ),
    tbValidator('json', LabeledEntitiesCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/labels/:label_id/remove',
    tbValidator(
      'param',
      Type.Object({
        ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
        label_id: Type.String(),
      }),
    ),
    tbValidator('json', LabeledEntitiesCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/lead_forms',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(
          Type.Intersect([PinterestLibPaginationOrderSchema], { default: 'ASCENDING' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/lead_forms',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', LeadFormsCreateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/lead_forms',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', LeadFormsUpdateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/lead_forms/:lead_form_id',
    tbValidator(
      'param',
      Type.Object({
        lead_form_id: Type.String({ pattern: '^\\d+$' }),
        ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/lead_forms/:lead_form_id/test',
    tbValidator(
      'param',
      Type.Object({
        ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
        lead_form_id: Type.String({ pattern: '^\\d+$' }),
      }),
    ),
    tbValidator('json', LeadFormTestCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/leads/subscriptions',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/leads/subscriptions',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', LeadSubscriptionPostParamsCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/leads/subscriptions/:subscription_id',
    tbValidator(
      'param',
      Type.Object({
        ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
        subscription_id: Type.String({ pattern: '^\\d+$' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_accounts/:ad_account_id/leads/subscriptions/:subscription_id',
    tbValidator(
      'param',
      Type.Object({
        ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
        subscription_id: Type.String({ pattern: '^\\d+$' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/leads_export',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', LeadsExportsCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/leads_export/:leads_export_id',
    tbValidator(
      'param',
      Type.Object({
        ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
        leads_export_id: Type.String({ pattern: '^\\d+$' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/mmm_reports',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('query', Type.Object({ token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/mmm_reports',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', MMMReportCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/msot/events',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', ConversionMSOTEventsCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/order_lines',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(
          Type.Intersect([PinterestLibPaginationOrderSchema], { default: 'ASCENDING' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/order_lines/:order_line_id',
    tbValidator(
      'param',
      Type.Object({
        order_line_id: Type.String({ pattern: '^\\d+$' }),
        ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/pins/analytics',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        campaign_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
        pin_ids: Type.Array(PinterestLibIntegerFormatTypeSchema, { minItems: 1, maxItems: 100 }),
        start_date: Type.String({ format: 'date' }),
        end_date: Type.String({ format: 'date' }),
        columns: Type.Array(ReportingColumnSyncSchema),
        granularity: GranularitySchema,
        click_window_days: Type.Optional(
          Type.Union(
            [
              Type.Literal(0),
              Type.Literal(1),
              Type.Literal(7),
              Type.Literal(14),
              Type.Literal(30),
              Type.Literal(60),
            ],
            { default: 30 },
          ),
        ),
        engagement_window_days: Type.Optional(
          Type.Union(
            [
              Type.Literal(0),
              Type.Literal(1),
              Type.Literal(7),
              Type.Literal(14),
              Type.Literal(30),
              Type.Literal(60),
            ],
            { default: 30 },
          ),
        ),
        view_window_days: Type.Optional(
          Type.Union(
            [
              Type.Literal(0),
              Type.Literal(1),
              Type.Literal(7),
              Type.Literal(14),
              Type.Literal(30),
              Type.Literal(60),
            ],
            { default: 1 },
          ),
        ),
        conversion_report_time: Type.Optional(
          Type.Union([Type.Literal('TIME_OF_AD_ACTION'), Type.Literal('TIME_OF_CONVERSION')], {
            default: 'TIME_OF_AD_ACTION',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/product_group_promotions',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(
          Type.Intersect([PinterestLibPaginationOrderSchema], { default: 'ASCENDING' }),
        ),
        product_group_promotion_ids: Type.Optional(
          Type.Array(PinterestLibIntegerFormatTypeSchema, { minItems: 1, maxItems: 250 }),
        ),
        entity_statuses: Type.Optional(
          Type.Array(EntityStatusSchema, { default: ['ACTIVE', 'PAUSED'] }),
        ),
        ad_group_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/product_group_promotions',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', ProductGroupPromotionsCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/product_group_promotions',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', ProductGroupPromotionsUpdateWithRequiredBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/product_group_promotions/:product_group_promotion_id',
    tbValidator(
      'param',
      Type.Object({
        ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
        product_group_promotion_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/product_groups/analytics',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        start_date: Type.String({ format: 'date' }),
        end_date: Type.String({ format: 'date' }),
        product_group_ids: Type.Array(ProductGroupIdTypeSchema, { minItems: 1, maxItems: 250 }),
        columns: Type.Array(ReportingColumnSyncSchema),
        granularity: GranularitySchema,
        click_window_days: Type.Optional(
          Type.Union(
            [
              Type.Literal(0),
              Type.Literal(1),
              Type.Literal(7),
              Type.Literal(14),
              Type.Literal(30),
              Type.Literal(60),
            ],
            { default: 30 },
          ),
        ),
        engagement_window_days: Type.Optional(
          Type.Union(
            [
              Type.Literal(0),
              Type.Literal(1),
              Type.Literal(7),
              Type.Literal(14),
              Type.Literal(30),
              Type.Literal(60),
            ],
            { default: 30 },
          ),
        ),
        view_window_days: Type.Optional(
          Type.Union(
            [
              Type.Literal(0),
              Type.Literal(1),
              Type.Literal(7),
              Type.Literal(14),
              Type.Literal(30),
              Type.Literal(60),
            ],
            { default: 1 },
          ),
        ),
        conversion_report_time: Type.Optional(
          Type.Union([Type.Literal('TIME_OF_AD_ACTION'), Type.Literal('TIME_OF_CONVERSION')], {
            default: 'TIME_OF_AD_ACTION',
          }),
        ),
        reporting_timezone: Type.Optional(ReportingTimeZoneSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/promotion_applied_entities',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(
          Type.Intersect([PinterestLibPaginationOrderSchema], { default: 'ASCENDING' }),
        ),
        promotion_ids: Type.Array(Type.String(), { minItems: 1, maxItems: 50 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/promotions',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(
          Type.Intersect([PinterestLibPaginationOrderSchema], { default: 'ASCENDING' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/promotions',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', PromotionCreateBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/promotions',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', PromotionUpdateBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/promotions/:promotion_id',
    tbValidator(
      'param',
      Type.Object({
        promotion_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
        ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_accounts/:ad_account_id/promotions/:promotion_id',
    tbValidator(
      'param',
      Type.Object({
        promotion_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
        ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/publisher_blocklists',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/publisher_blocklists',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', PublisherBlocklistUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/reports',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('query', Type.Object({ token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/reports',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', AdsAnalyticsCreateAsyncRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/reports/brand_category_sku',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('query', Type.Object({ token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/reports/brand_category_sku',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', ConversionProductReportCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_accounts/:ad_account_id/sandbox',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/schedules',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(
          Type.Intersect([PinterestLibPaginationOrderSchema], { default: 'ASCENDING' }),
        ),
        schedule_statuses: Type.Optional(Type.Array(ScheduleStatusSchema)),
        schedule_type: Type.Optional(ScheduleTypeSchema),
        entity_ids: Type.Array(EntityIdSchema, { minItems: 1 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/schedules',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', Type.Array(ScheduleCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/schedules',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', Type.Array(ScheduleBatchUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ssio/accounts',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/ssio/insertion_orders',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', SSIOInsertionOrderCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/ssio/insertion_orders',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', SSIOInsertionOrderUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ssio/insertion_orders/status',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ssio/insertion_orders/:pin_order_id/status',
    tbValidator(
      'param',
      Type.Object({
        ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
        pin_order_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ssio/order_lines',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        pin_order_id: Type.Optional(Type.String()),
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/targeting_analytics',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        start_date: Type.String({ format: 'date' }),
        end_date: Type.String({ format: 'date' }),
        targeting_types: Type.Array(AdsAnalyticsAccountTargetingTypeSchema, {
          minItems: 1,
          maxItems: 15,
        }),
        columns: Type.Array(ReportingColumnSyncSchema),
        granularity: GranularitySchema,
        click_window_days: Type.Optional(
          Type.Union(
            [
              Type.Literal(0),
              Type.Literal(1),
              Type.Literal(7),
              Type.Literal(14),
              Type.Literal(30),
              Type.Literal(60),
            ],
            { default: 30 },
          ),
        ),
        engagement_window_days: Type.Optional(
          Type.Union(
            [
              Type.Literal(0),
              Type.Literal(1),
              Type.Literal(7),
              Type.Literal(14),
              Type.Literal(30),
              Type.Literal(60),
            ],
            { default: 30 },
          ),
        ),
        view_window_days: Type.Optional(
          Type.Union(
            [
              Type.Literal(0),
              Type.Literal(1),
              Type.Literal(7),
              Type.Literal(14),
              Type.Literal(30),
              Type.Literal(60),
            ],
            { default: 1 },
          ),
        ),
        conversion_report_time: Type.Optional(
          Type.Union([Type.Literal('TIME_OF_AD_ACTION'), Type.Literal('TIME_OF_CONVERSION')], {
            default: 'TIME_OF_AD_ACTION',
          }),
        ),
        attribution_types: Type.Optional(
          Type.Array(ConversionReportAttributionTypeSchema, { maxItems: 2 }),
        ),
        reporting_timezone: Type.Optional(ReportingTimeZoneSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/targeting_templates',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(
          Type.Intersect([PinterestLibPaginationOrderSchema], { default: 'ASCENDING' }),
        ),
        include_sizing: Type.Optional(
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
        search_query: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/targeting_templates',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', TargetingTemplateCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/targeting_templates',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator('json', TargetingTemplateUpdateRequestReadOrUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/templates',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(
          Type.Intersect([PinterestLibPaginationOrderSchema], { default: 'ASCENDING' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/templates/:template_id/reports',
    tbValidator(
      'param',
      Type.Object({
        ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
        template_id: Type.String({ maxLength: 18 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        start_date: Type.Optional(Type.String({ format: 'date' })),
        end_date: Type.Optional(Type.String({ format: 'date' })),
        granularity: Type.Optional(GranularitySchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/terms_of_service',
    tbValidator(
      'param',
      Type.Object({ ad_account_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        include_html: Type.Optional(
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
        tos_type: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
