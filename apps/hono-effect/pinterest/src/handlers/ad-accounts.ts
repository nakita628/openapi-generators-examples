import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_shared_accounts: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          bookmark: Schema.optionalKey(Schema.String),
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts',
    sValidator('json', Schema.toStandardSchemaV1(AdAccountCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/entity_history',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          entity_id: Schema.String,
          entity_ids: Schema.optionalKey(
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
          start_time: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          end_time: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          user_id_filter: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          field_filters: Schema.optionalKey(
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
          advertiser_id: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(OrderSchema),
          bookmark: Schema.optionalKey(Schema.String),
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ab_tests',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.String),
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/ab_tests',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(AbTestCreateSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/ab_tests',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(AbTestBatchUpdateSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ab_tests/:ab_test_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ab_test_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.String),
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          order: PinterestLibPaginationOrderSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ASCENDING')),
          ),
          campaign_ids: Schema.optionalKey(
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
                Schema.Array(CampaignIdTypeSchema).check(
                  Schema.isMinLength(1),
                  Schema.isMaxLength(250),
                ),
              ),
            ),
          ),
          ad_group_ids: Schema.optionalKey(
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
                Schema.Array(PinterestLibIntegerFormatTypeSchema).check(
                  Schema.isMinLength(1),
                  Schema.isMaxLength(250),
                ),
              ),
            ),
          ),
          entity_statuses: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(EntityStatusSchema)),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['ACTIVE', 'PAUSED']))),
          translate_interests_to_names: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/ad_groups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AdGroupBatchCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/ad_groups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AdGroupBatchUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups/analytics',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          end_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          ad_group_ids: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(AdGroupIdTypeSchema).check(
                Schema.isMinLength(1),
                Schema.isMaxLength(250),
              ),
            ),
          ),
          columns: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(ReportingColumnSyncSchema)),
          ),
          granularity: GranularitySchema,
          click_window_days: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 1, 7, 14, 30, 60])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
          engagement_window_days: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 1, 7, 14, 30, 60])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
          view_window_days: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 1, 7, 14, 30, 60])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          conversion_report_time: Schema.Literals(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('TIME_OF_AD_ACTION')),
          ),
          aggregate_report_rows: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          reporting_timezone: Schema.optionalKey(ReportingTimeZoneSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/ad_groups/audience_sizing',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AdGroupAudienceSizingCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups/targeting_analytics',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_group_ids: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(AdGroupIdTypeSchema).check(
                Schema.isMinLength(1),
                Schema.isMaxLength(250),
              ),
            ),
          ),
          start_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          end_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          targeting_types: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(AdsAnalyticsAdGroupTargetingTypeSchema).check(
                Schema.isMinLength(1),
                Schema.isMaxLength(14),
              ),
            ),
          ),
          columns: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(ReportingColumnSyncSchema)),
          ),
          granularity: GranularitySchema,
          click_window_days: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 1, 7, 14, 30, 60])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
          engagement_window_days: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 1, 7, 14, 30, 60])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
          view_window_days: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 1, 7, 14, 30, 60])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          conversion_report_time: Schema.Literals(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('TIME_OF_AD_ACTION')),
          ),
          attribution_types: Schema.optionalKey(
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
                Schema.Array(ConversionReportAttributionTypeSchema).check(Schema.isMaxLength(2)),
              ),
            ),
          ),
          reporting_timezone: Schema.optionalKey(ReportingTimeZoneSchema),
          sort_columns: Schema.optionalKey(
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
                Schema.Array(Schema.String).check(Schema.isMinLength(1), Schema.isMaxLength(2)),
              ),
            ),
          ),
          sort_ascending: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups/:ad_group_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_group_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/ad_groups/:ad_group_id/dynamic_titles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          ad_group_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DynamicTitlesProcessCSVCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups/:ad_group_id/dynamic_titles/csv',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          ad_group_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups/:ad_group_id/dynamic_titles/status',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          ad_group_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups/:ad_group_id/dynamic_titles/uploads',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          ad_group_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups/:ad_group_id/publisher_blocklists',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          ad_group_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/ad_groups/:ad_group_id/publisher_blocklists',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          ad_group_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AdGroupPublisherBlocklistUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/ad_previews',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AdPreviewRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ads',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.String),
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          order: PinterestLibPaginationOrderSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ASCENDING')),
          ),
          campaign_ids: Schema.optionalKey(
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
                Schema.Array(CampaignIdTypeSchema).check(
                  Schema.isMinLength(1),
                  Schema.isMaxLength(250),
                ),
              ),
            ),
          ),
          ad_group_ids: Schema.optionalKey(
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
                Schema.Array(PinterestLibIntegerFormatTypeSchema).check(
                  Schema.isMinLength(1),
                  Schema.isMaxLength(250),
                ),
              ),
            ),
          ),
          ad_ids: Schema.optionalKey(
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
                Schema.Array(PinterestLibIntegerFormatTypeSchema).check(
                  Schema.isMinLength(1),
                  Schema.isMaxLength(250),
                ),
              ),
            ),
          ),
          entity_statuses: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(EntityStatusSchema)),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['ACTIVE', 'PAUSED']))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/ads',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AdBatchCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/ads',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AdBatchUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ads/analytics',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pin_ids: Schema.optionalKey(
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
                Schema.Array(Schema.String).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
              ),
            ),
          ),
          start_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          end_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          ad_ids: Schema.optionalKey(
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
                Schema.Array(PinterestLibIntegerFormatTypeSchema).check(
                  Schema.isMinLength(1),
                  Schema.isMaxLength(250),
                ),
              ),
            ),
          ),
          columns: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(ReportingColumnSyncSchema)),
          ),
          granularity: GranularitySchema,
          click_window_days: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 1, 7, 14, 30, 60])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
          engagement_window_days: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 1, 7, 14, 30, 60])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
          view_window_days: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 1, 7, 14, 30, 60])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          conversion_report_time: Schema.Literals(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('TIME_OF_AD_ACTION')),
          ),
          campaign_ids: Schema.optionalKey(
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
                Schema.Array(CampaignIdTypeSchema).check(
                  Schema.isMinLength(1),
                  Schema.isMaxLength(250),
                ),
              ),
            ),
          ),
          reporting_timezone: Schema.optionalKey(ReportingTimeZoneSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ads/targeting_analytics',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_ids: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(PinterestLibIntegerFormatTypeSchema).check(
                Schema.isMinLength(1),
                Schema.isMaxLength(250),
              ),
            ),
          ),
          start_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          end_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          targeting_types: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(AdsAnalyticsAdTargetingTypeSchema).check(
                Schema.isMinLength(1),
                Schema.isMaxLength(14),
              ),
            ),
          ),
          columns: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(ReportingColumnSyncSchema)),
          ),
          granularity: GranularitySchema,
          click_window_days: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 1, 7, 14, 30, 60])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
          engagement_window_days: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 1, 7, 14, 30, 60])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
          view_window_days: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 1, 7, 14, 30, 60])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          conversion_report_time: ConversionReportTimeTypeSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('TIME_OF_AD_ACTION')),
          ),
          attribution_types: Schema.optionalKey(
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
                Schema.Array(ConversionReportAttributionTypeSchema).check(Schema.isMaxLength(2)),
              ),
            ),
          ),
          reporting_timezone: Schema.optionalKey(ReportingTimeZoneSchema),
          sort_columns: Schema.optionalKey(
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
                Schema.Array(Schema.String).check(Schema.isMinLength(1), Schema.isMaxLength(2)),
              ),
            ),
          ),
          sort_ascending: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ads/:ad_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ads_credit/discounts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.String),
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/ads_credit/redeem',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AdsCreditRedeemCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/advertiser_defined_events',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/advertiser_defined_events',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AdvertiserDefinedEventsCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_accounts/:ad_account_id/advertiser_defined_events',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_names: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/advertiser_defined_events',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AdvertiserDefinedEventsCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/allowed_domains',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/analytics',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          end_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          columns: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(ReportingColumnSyncSchema)),
          ),
          granularity: GranularitySchema,
          click_window_days: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 1, 7, 14, 30, 60])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
          engagement_window_days: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 1, 7, 14, 30, 60])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
          view_window_days: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 1, 7, 14, 30, 60])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          conversion_report_time: Schema.Literals(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('TIME_OF_AD_ACTION')),
          ),
          reporting_timezone: Schema.optionalKey(ReportingTimeZoneSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/audience_insights',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ audience_insight_type: AudienceInsightTypeSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/audiences',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.String),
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          order: PinterestLibPaginationOrderSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ASCENDING')),
          ),
          ownership_type: AudienceOwnershipTypeSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('OWNED')),
          ),
          exclude_nca: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/audiences',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AdAccountsAudienceCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/audiences/ad_accounts/shared',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(AdAccountToAdAccountSharedAudienceUpdateWithRequiredBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/audiences/businesses/shared',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(AdAccountToBusinessSharedAudienceUpdateWithRequiredBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/audiences/shared/accounts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          audience_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          account_type: AudienceAccountTypeSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('AD_ACCOUNT')),
          ),
          bookmark: Schema.optionalKey(Schema.String),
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/audiences/:audience_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          audience_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/audiences/:audience_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          audience_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AdAccountsAudienceUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/bid_floor',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BidFloorCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/billing_invoice/:billing_invoice_id/download',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          billing_invoice_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/billing_invoices',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.String),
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          order: PinterestLibPaginationOrderSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ASCENDING')),
          ),
          sort: Schema.Literals([
            'DUE_DATE',
            'BILLING_PERIOD',
            'DOCUMENT_TYPE',
            'TOTAL_AMOUNT',
            'INVOICE_NUMBER',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('DUE_DATE')))
            .annotate({ description: 'Field by which to sort billing invoices.' }),
          status: Schema.optionalKey(BillingInvoiceStatusSchema),
          document_type: Schema.optionalKey(BillingInvoiceDocumentTypeSchema),
          start_due_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          end_due_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/billing_profiles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          is_active: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
          bookmark: Schema.optionalKey(Schema.String),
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/bulk/download',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BulkDownloadCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/bulk/upsert',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BulkWriteJobCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/bulk/:bulk_request_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          bulk_request_id: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_details: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/campaign_ad_preview',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_group_ids: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(AdGroupIdTypeSchema).check(
                Schema.isMinLength(1),
                Schema.isMaxLength(250),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/campaign_ad_preview',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(CampaignAdPreviewCreateItemSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_accounts/:ad_account_id/campaign_ad_preview',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_group_ids: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(AdGroupIdTypeSchema).check(
                Schema.isMinLength(1),
                Schema.isMaxLength(250),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/campaigns',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.String),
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          order: PinterestLibPaginationOrderSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ASCENDING')),
          ),
          campaign_ids: Schema.optionalKey(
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
                Schema.Array(CampaignIdTypeSchema).check(
                  Schema.isMinLength(1),
                  Schema.isMaxLength(250),
                ),
              ),
            ),
          ),
          entity_statuses: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(EntityStatusSchema)),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['ACTIVE', 'PAUSED']))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/campaigns',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CampaignBatchCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/campaigns',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CampaignBatchUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/campaigns/analytics',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          end_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          campaign_ids: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(CampaignIdRequiredTypeSchema).check(
                Schema.isMinLength(1),
                Schema.isMaxLength(250),
              ),
            ),
          ),
          columns: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(ReportingColumnSyncSchema)),
          ),
          granularity: GranularitySchema,
          click_window_days: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 1, 7, 14, 30, 60])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
          engagement_window_days: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 1, 7, 14, 30, 60])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
          view_window_days: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 1, 7, 14, 30, 60])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          conversion_report_time: Schema.Literals(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('TIME_OF_AD_ACTION')),
          ),
          aggregate_report_rows: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          reporting_timezone: Schema.optionalKey(ReportingTimeZoneSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/campaigns/delivery_estimates',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CampaignDeliveryEstimatesCampaignRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/campaigns/targeting_analytics',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaign_ids: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(CampaignIdRequiredTypeSchema).check(
                Schema.isMinLength(1),
                Schema.isMaxLength(250),
              ),
            ),
          ),
          start_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          end_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          targeting_types: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(AdsAnalyticsCampaignTargetingTypeSchema).check(
                Schema.isMinLength(1),
                Schema.isMaxLength(14),
              ),
            ),
          ),
          columns: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(ReportingColumnSyncSchema)),
          ),
          granularity: GranularitySchema,
          click_window_days: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 1, 7, 14, 30, 60])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
          engagement_window_days: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 1, 7, 14, 30, 60])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
          view_window_days: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 1, 7, 14, 30, 60])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          conversion_report_time: Schema.Literals(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('TIME_OF_AD_ACTION')),
          ),
          attribution_types: Schema.optionalKey(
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
                Schema.Array(ConversionReportAttributionTypeSchema).check(Schema.isMaxLength(2)),
              ),
            ),
          ),
          reporting_timezone: Schema.optionalKey(ReportingTimeZoneSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/campaigns/:campaign_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaign_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/conversion_deletion_requests',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.String),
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          order: PinterestLibPaginationOrderSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ASCENDING')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/conversion_deletion_requests',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ConversionDeletionRequestCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/conversion_deletion_requests/:request_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          request_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_accounts/:ad_account_id/conversion_deletion_requests/:request_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          request_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/conversion_eqs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lookback_period: LookbackPeriodOptionsSchema,
          source_platform: Schema.optionalKey(SourcePlatformOptionsSchema),
          ingestion_source: Schema.optionalKey(IngestionSourceOptionsSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/conversion_segments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ConversionSegmentCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_accounts/:ad_account_id/conversion_segments/:conversion_segment_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          conversion_segment_id: PinterestLibIntegerFormatTypeSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/conversion_segments/:conversion_segment_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          conversion_segment_id: PinterestLibIntegerFormatTypeSchema,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ConversionSegmentUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/conversion_tags',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter_deleted: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/conversion_tags',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ConversionTagCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/conversion_tags/ocpm_eligible',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/conversion_tags/page_visit',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.String),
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          order: PinterestLibPaginationOrderSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ASCENDING')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/conversion_tags/:conversion_tag_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          conversion_tag_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/customer_lists',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.String),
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          order: PinterestLibPaginationOrderSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ASCENDING')),
          ),
          exclude_nca: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/customer_lists',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CustomerListCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/customer_lists/:customer_list_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          customer_list_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/customer_lists/:customer_list_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          customer_list_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CustomerListUpdateWithRequiredBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/customer_lists/:customer_list_id/uploads',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          customer_list_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CustomerListUploadCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/customer_lists/:customer_list_id/uploads/:customer_list_upload_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          customer_list_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          customer_list_upload_id: PinterestLibIntegerFormatTypeSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/customer_lists/:customer_list_id/uploads/:customer_list_upload_id/run',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          customer_list_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          customer_list_upload_id: PinterestLibIntegerFormatTypeSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/customer_segments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.String),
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          order: PinterestLibPaginationOrderSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ASCENDING')),
          ),
          include_sizing: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          search_query: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/customer_segments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CustomerSegmentCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/customer_segments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(CustomerSegmentUpdateRequestUpdateWithRequiredBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/events',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          test: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ConversionEventsCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/insights/audiences',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/keywords',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaign_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          ad_group_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          ad_group_ids: Schema.optionalKey(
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
                Schema.Array(PinterestLibIntegerFormatTypeSchema).check(
                  Schema.isMinLength(1),
                  Schema.isMaxLength(250),
                ),
              ),
            ),
          ),
          match_types: Schema.optionalKey(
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
                Schema.Array(MatchTypeSchema).check(Schema.isMinLength(1), Schema.isMaxLength(5)),
              ),
            ),
          ),
          bookmark: Schema.optionalKey(Schema.String),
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/keywords',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(KeywordsCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/keywords',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(KeywordsUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/keywords/metrics',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country_code: Schema.String,
          keywords: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(Schema.String).check(Schema.isMinLength(1), Schema.isMaxLength(2000)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/labels',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaign_ids: Schema.optionalKey(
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
                Schema.Array(CampaignIdTypeSchema).check(
                  Schema.isMinLength(1),
                  Schema.isMaxLength(250),
                ),
              ),
            ),
          ),
          label_ids: Schema.optionalKey(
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
                Schema.Array(QueryLabelIdsItemsSchema).check(
                  Schema.isMinLength(1),
                  Schema.isMaxLength(250),
                ),
              ),
            ),
          ),
          entity_statuses: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(QueryLabelEntityStatusesItemsSchema)),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['ACTIVE']))),
          label_types: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(QueryLabelTypesItemsSchema)),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['BRAND', 'CUSTOM']))),
          bookmark: Schema.optionalKey(Schema.String),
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/labels',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LabelCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/labels',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LabelUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/labels/:label_id/apply',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          label_id: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LabeledEntitiesCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/labels/:label_id/remove',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          label_id: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LabeledEntitiesCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/lead_forms',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.String),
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          order: PinterestLibPaginationOrderSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ASCENDING')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/lead_forms',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LeadFormsCreateBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/lead_forms',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LeadFormsUpdateBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/lead_forms/:lead_form_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lead_form_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/lead_forms/:lead_form_id/test',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          lead_form_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LeadFormTestCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/leads/subscriptions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.String),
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/leads/subscriptions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LeadSubscriptionPostParamsCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/leads/subscriptions/:subscription_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          subscription_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_accounts/:ad_account_id/leads/subscriptions/:subscription_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          subscription_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/leads_export',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LeadsExportsCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/leads_export/:leads_export_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          leads_export_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/mmm_reports',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/mmm_reports',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MMMReportCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/msot/events',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ConversionMSOTEventsCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/order_lines',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.String),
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          order: PinterestLibPaginationOrderSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ASCENDING')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/order_lines/:order_line_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order_line_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/pins/analytics',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaign_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          pin_ids: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(PinterestLibIntegerFormatTypeSchema).check(
                Schema.isMinLength(1),
                Schema.isMaxLength(100),
              ),
            ),
          ),
          start_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          end_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          columns: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(ReportingColumnSyncSchema)),
          ),
          granularity: GranularitySchema,
          click_window_days: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 1, 7, 14, 30, 60])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
          engagement_window_days: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 1, 7, 14, 30, 60])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
          view_window_days: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 1, 7, 14, 30, 60])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          conversion_report_time: Schema.Literals(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('TIME_OF_AD_ACTION')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/product_group_promotions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.String),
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          order: PinterestLibPaginationOrderSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ASCENDING')),
          ),
          product_group_promotion_ids: Schema.optionalKey(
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
                Schema.Array(PinterestLibIntegerFormatTypeSchema).check(
                  Schema.isMinLength(1),
                  Schema.isMaxLength(250),
                ),
              ),
            ),
          ),
          entity_statuses: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(EntityStatusSchema)),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['ACTIVE', 'PAUSED']))),
          ad_group_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/product_group_promotions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProductGroupPromotionsCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/product_group_promotions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(ProductGroupPromotionsUpdateWithRequiredBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/product_group_promotions/:product_group_promotion_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          product_group_promotion_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/product_groups/analytics',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          end_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          product_group_ids: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(ProductGroupIdTypeSchema).check(
                Schema.isMinLength(1),
                Schema.isMaxLength(250),
              ),
            ),
          ),
          columns: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(ReportingColumnSyncSchema)),
          ),
          granularity: GranularitySchema,
          click_window_days: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 1, 7, 14, 30, 60])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
          engagement_window_days: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 1, 7, 14, 30, 60])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
          view_window_days: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 1, 7, 14, 30, 60])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          conversion_report_time: Schema.Literals(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('TIME_OF_AD_ACTION')),
          ),
          reporting_timezone: Schema.optionalKey(ReportingTimeZoneSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/promotion_applied_entities',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.String),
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          order: PinterestLibPaginationOrderSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ASCENDING')),
          ),
          promotion_ids: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(Schema.String).check(Schema.isMinLength(1), Schema.isMaxLength(50)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/promotions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.String),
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          order: PinterestLibPaginationOrderSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ASCENDING')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/promotions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PromotionCreateBatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/promotions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PromotionUpdateBatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/promotions/:promotion_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          promotion_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_accounts/:ad_account_id/promotions/:promotion_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          promotion_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/publisher_blocklists',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/publisher_blocklists',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PublisherBlocklistUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/reports',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/reports',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AdsAnalyticsCreateAsyncRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/reports/brand_category_sku',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/reports/brand_category_sku',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ConversionProductReportCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_accounts/:ad_account_id/sandbox',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/schedules',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.String),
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          order: PinterestLibPaginationOrderSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ASCENDING')),
          ),
          schedule_statuses: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(ScheduleStatusSchema)),
            ),
          ),
          schedule_type: Schema.optionalKey(ScheduleTypeSchema),
          entity_ids: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(EntityIdSchema).check(Schema.isMinLength(1))),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/schedules',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(ScheduleCreateSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/schedules',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(ScheduleBatchUpdateSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ssio/accounts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/ssio/insertion_orders',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SSIOInsertionOrderCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/ssio/insertion_orders',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SSIOInsertionOrderUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ssio/insertion_orders/status',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.String),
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ssio/insertion_orders/:pin_order_id/status',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          pin_order_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ssio/order_lines',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pin_order_id: Schema.optionalKey(Schema.String),
          bookmark: Schema.optionalKey(Schema.String),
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/targeting_analytics',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          end_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          targeting_types: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(AdsAnalyticsAccountTargetingTypeSchema).check(
                Schema.isMinLength(1),
                Schema.isMaxLength(15),
              ),
            ),
          ),
          columns: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(ReportingColumnSyncSchema)),
          ),
          granularity: GranularitySchema,
          click_window_days: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 1, 7, 14, 30, 60])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
          engagement_window_days: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 1, 7, 14, 30, 60])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
          view_window_days: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 1, 7, 14, 30, 60])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          conversion_report_time: Schema.Literals(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('TIME_OF_AD_ACTION')),
          ),
          attribution_types: Schema.optionalKey(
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
                Schema.Array(ConversionReportAttributionTypeSchema).check(Schema.isMaxLength(2)),
              ),
            ),
          ),
          reporting_timezone: Schema.optionalKey(ReportingTimeZoneSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/targeting_templates',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.String),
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          order: PinterestLibPaginationOrderSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ASCENDING')),
          ),
          include_sizing: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          search_query: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/targeting_templates',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TargetingTemplateCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/targeting_templates',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TargetingTemplateUpdateRequestReadOrUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/templates',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.String),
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          order: PinterestLibPaginationOrderSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ASCENDING')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/templates/:template_id/reports',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          template_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          end_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          granularity: Schema.optionalKey(GranularitySchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/terms_of_service',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_html: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          tos_type: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
