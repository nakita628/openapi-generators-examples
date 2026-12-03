import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AbTestSchema,
  AbTestBatchUpdateSchema,
  AbTestCreateSchema,
  AccountTemplateSchema,
  AdSchema,
  AdAccountSchema,
  AdAccountAnalyticsItemsSchema,
  AdAccountCreateSchema,
  AdAccountToAdAccountSharedAudienceSchema,
  AdAccountToAdAccountSharedAudienceUpdateWithRequiredBodySchema,
  AdAccountToBusinessSharedAudienceSchema,
  AdAccountToBusinessSharedAudienceUpdateWithRequiredBodySchema,
  AdAccountsAudienceSchema,
  AdAccountsAudienceCreateSchema,
  AdAccountsAudienceUpdateSchema,
  AdBatchCreateRequestSchema,
  AdBatchUpdateRequestSchema,
  AdBatchWriteResponseModelSchema,
  AdGroupSchema,
  AdGroupAudienceSizingSchema,
  AdGroupAudienceSizingCreateSchema,
  AdGroupBatchCreateRequestSchema,
  AdGroupBatchResponseDataSchema,
  AdGroupBatchUpdateRequestSchema,
  AdGroupIdTypeSchema,
  AdGroupPublisherBlocklistUpdateSchema,
  AdGroupsAnalyticsMetricsSchema,
  AdPinAnalyticsSchema,
  AdPreviewRequestSchema,
  AdPreviewURLResponseSchema,
  AdsAnalyticsSchema,
  AdsAnalyticsAccountTargetingTypeSchema,
  AdsAnalyticsAdGroupTargetingTypeSchema,
  AdsAnalyticsAdTargetingTypeSchema,
  AdsAnalyticsCampaignTargetingTypeSchema,
  AdsAnalyticsCreateAsyncRequestSchema,
  AdsAnalyticsCreateAsyncResponseSchema,
  AdsAnalyticsGetAsyncResponseSchema,
  AdsCreditDiscountsResponseSchema,
  AdsCreditRedeemSchema,
  AdsCreditRedeemCreateSchema,
  AdvertiserDefinedEventSchema,
  AdvertiserDefinedEventProcessingRecordSchema,
  AdvertiserDefinedEventsCreateRequestSchema,
  AllowedDomainsSchema,
  AudienceAccountTypeSchema,
  AudienceDefinitionSchema,
  AudienceInsightTypeSchema,
  AudienceInsightsSchema,
  AudienceOwnershipTypeSchema,
  BidFloorSchema,
  BidFloorCreateSchema,
  BillingInvoiceSchema,
  BillingInvoiceDocumentTypeSchema,
  BillingInvoiceDownloadResponseSchema,
  BillingInvoiceSortFieldSchema,
  BillingInvoiceStatusSchema,
  BillingProfilesResponseSchema,
  BulkDownloadSchema,
  BulkDownloadCreateSchema,
  BulkJobDataSchema,
  BulkUpsertSchema,
  BulkWriteJobCreateSchema,
  CampaignSchema,
  CampaignAdPreviewSchema,
  CampaignAdPreviewCreateItemSchema,
  CampaignBatchCreateRequestSchema,
  CampaignBatchUpdateRequestSchema,
  CampaignBatchWriteResponseModelSchema,
  CampaignDeliveryEstimatesCampaignRequestSchema,
  CampaignDeliveryEstimatesResponseSchema,
  CampaignIdRequiredTypeSchema,
  CampaignIdTypeSchema,
  CampaignsAnalyticsMetricsSchema,
  ConversionDeletionRequestSchema,
  ConversionDeletionRequestCreateSchema,
  ConversionEventResponseSchema,
  ConversionEventsSchema,
  ConversionEventsCreateSchema,
  ConversionMSOTEventsSchema,
  ConversionMSOTEventsCreateSchema,
  ConversionProductReportSchema,
  ConversionProductReportCreateSchema,
  ConversionReportAttributionTypeSchema,
  ConversionReportTimeTypeSchema,
  ConversionSegmentSchema,
  ConversionSegmentCreateSchema,
  ConversionSegmentUpdateSchema,
  ConversionTagSchema,
  ConversionTagCreateSchema,
  ConversionTagsOcpmEligibleResponseSchema,
  CustomerListSchema,
  CustomerListCreateSchema,
  CustomerListUpdateWithRequiredBodySchema,
  CustomerListUploadSchema,
  CustomerListUploadCreateRequestSchema,
  CustomerListUploadCreateResponseSchema,
  CustomerSegmentSchema,
  CustomerSegmentCreateSchema,
  CustomerSegmentUpdateRequestUpdateWithRequiredBodySchema,
  DetailedErrorSchema,
  DynamicTitlesDownloadCSVSchema,
  DynamicTitlesGetStatusSchema,
  DynamicTitlesProcessCSVSchema,
  DynamicTitlesProcessCSVCreateSchema,
  DynamicTitlesUploadURLSchema,
  EntityHistorySchema,
  EntityIdSchema,
  EntityStatusSchema,
  EventQualityScoreSchema,
  GranularitySchema,
  IngestionSourceOptionsSchema,
  KeywordSchema,
  KeywordsSchema,
  KeywordsCreateSchema,
  KeywordsMetricsArrayResponseSchema,
  KeywordsUpdateSchema,
  LabelSchema,
  LabelCreateRequestSchema,
  LabelUpdateRequestSchema,
  LabeledEntitiesSchema,
  LabeledEntitiesCreateSchema,
  LabelsResponseSchema,
  LeadFormSchema,
  LeadFormTestSchema,
  LeadFormTestCreateSchema,
  LeadFormsCreateBodySchema,
  LeadFormsUpdateBodySchema,
  LeadSubscriptionSchema,
  LeadSubscriptionPostParamsCreateSchema,
  LeadsExportResponseDataSchema,
  LeadsExportsSchema,
  LeadsExportsCreateSchema,
  LookbackPeriodOptionsSchema,
  MMMReportSchema,
  MMMReportCreateSchema,
  MatchTypeSchema,
  MetricsResponseSchema,
  OrderSchema,
  OrderLineSchema,
  PinterestLibBatchItemExceptionSchema,
  PinterestLibErrorSchema,
  PinterestLibIntegerFormatTypeSchema,
  PinterestLibPaginationOrderSchema,
  PinterestLibStatus204Schema,
  ProductGroupAnalyticsItemsSchema,
  ProductGroupIdTypeSchema,
  ProductGroupPromotionSchema,
  ProductGroupPromotionsSchema,
  ProductGroupPromotionsCreateSchema,
  ProductGroupPromotionsUpdateWithRequiredBodySchema,
  PromotionSchema,
  PromotionCreateBatchSchema,
  PromotionUpdateBatchSchema,
  PromotionsResponseSchema,
  PublisherBlocklistFieldsSchema,
  PublisherBlocklistUpdateSchema,
  QueryLabelEntityStatusesItemsSchema,
  QueryLabelIdsItemsSchema,
  QueryLabelTypesItemsSchema,
  ReportingColumnSyncSchema,
  ReportingTimeZoneSchema,
  SSIOAccountSchema,
  SSIOInsertionOrderSchema,
  SSIOInsertionOrderCreateSchema,
  SSIOInsertionOrderStatusSchema,
  SSIOInsertionOrderStatusResponseSchema,
  SSIOInsertionOrderUpdateSchema,
  SSIOOrderLineSchema,
  ScheduleSchema,
  ScheduleBatchUpdateSchema,
  ScheduleCreateSchema,
  ScheduleStatusSchema,
  ScheduleTypeSchema,
  SharedAudienceAccountSchema,
  SourcePlatformOptionsSchema,
  TargetingTemplateSchema,
  TargetingTemplateCreateSchema,
  TargetingTemplateUpdateRequestReadOrUpdateSchema,
  TemplateBasedReportSchema,
  TermsOfServiceSchema,
} from '../components'

export const adAccountsHandler = new Hono()
  .get(
    '/ad_accounts',
    describeRoute({
      operationId: 'ad_accounts/list',
      summary: 'List ad accounts',
      description:
        'Get a list of the ad_accounts that the "operation user_account" has access to.\n        - This includes ad_accounts they own and ad_accounts that are owned by others who have granted them [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts).',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  bookmark: v.optional(v.nullable(v.string())),
                  items: v.array(AdAccountSchema),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }, { client_credentials: ['ads:read'] }],
      tags: ['ad_accounts'],
    }),
    validator(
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
  .post(
    '/ad_accounts',
    describeRoute({
      operationId: 'ad_accounts/create',
      summary: 'Create ad account',
      description:
        'Create a new ad account. Different ad accounts can support different currencies, payment methods, etc.\nAn ad account is needed to create campaigns, ad groups, and ads; other accounts (your employees or partners) can be assigned business access and appropriate roles to access an ad account.\n\nYou can set up up to 50 ad accounts per user. (The user must have a business account to create an ad account.)\nFor more, see [Create an advertiser account](https://help.pinterest.com/en/business/article/create-an-advertiser-account).',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(AdAccountSchema) } },
        },
        '201': {
          description: 'Resource create operation completed successfully.',
          content: { 'application/json': { schema: resolver(AdAccountSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['ad_accounts'],
    }),
    validator('json', AdAccountCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/entity_history',
    describeRoute({
      operationId: 'entity_history/get',
      summary: 'Get ad entities change history',
      description:
        '**[Closed beta](/docs/key-concepts/using-beta-and-restricted-features/)**\n\nGet ad entities change history',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  bookmark: v.optional(v.nullable(v.string())),
                  items: v.array(EntityHistorySchema),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }, { client_credentials: ['ads:read'] }],
      tags: ['entity_history'],
    }),
    validator(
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
    describeRoute({
      operationId: 'ad_accounts/get',
      summary: 'Get ad account',
      description: 'Get an ad account',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(AdAccountSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }, { client_credentials: ['ads:read'] }],
      tags: ['ad_accounts'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ab_tests',
    describeRoute({
      operationId: 'ab_tests/list',
      summary: 'List AB tests for an ad account',
      description:
        'Get all AB tests for the given ad account ID.\n\nReused for external partner integrations too -- gatedFeature dropped at the operation\nlevel. The handler force-excludes draft rows for an external caller regardless of the\nrequested status filter.\n\n**Rate limit**: [READ](/docs/redoc/#tag/Rate-Limits).',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  bookmark: v.optional(v.nullable(v.string())),
                  items: v.array(AbTestSchema),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['ab_tests'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator(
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
    describeRoute({
      operationId: 'ab_tests/create',
      summary: 'Create AB test and associate experiment campaigns',
      description:
        'Create a new ab test and an experiment according to the test version configuration.\nAssociate the given campaigns on version groups.\n\nAccepts an array and returns per-item `{ data, exceptions }` results, matching V4: a request\ncan partially succeed, and callers rely on the per-item `error_code` to distinguish blocking\nvalidation failures from non-blocking warnings.\n\nReused for external partner integrations too, keeping the batch\n`{items: [{data, exceptions}]}` envelope as-is for every caller.\n\n`validate_only=true` validates without persisting anything, returning the same envelope\nwith a placeholder item (`id`/`created_time`/`updated_time` are placeholders, not a real\nrecord) on success, or the normal `exceptions` on failure.\n\n**Rate limit**: [WRITE](/docs/redoc/#tag/Rate-Limits).',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  items: v.array(
                    v.partial(
                      v.object({
                        data: AbTestSchema,
                        exceptions: v.array(PinterestLibBatchItemExceptionSchema),
                      }),
                    ),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['ab_tests'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', v.array(AbTestCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/ab_tests',
    describeRoute({
      operationId: 'ab_tests/update',
      summary: 'Update AB test',
      description:
        "Update an existing ab test and, when versions change, its experiment cell / campaign associations.\nSetting the status to COMPLETED or CANCELLED schedules the associated experiment for deletion.\nSetting the status of a DRAFT test to ACTIVE publishes it: the experiment is provisioned and the\nfull create validation runs.\n\nAccepts an array and returns per-item `{ data, exceptions }` results, matching V4: a request\ncan partially succeed, and callers rely on the per-item `error_code` to distinguish blocking\nvalidation failures from non-blocking warnings.\n\nReused for external partner integrations too -- gatedFeature dropped at the operation\nlevel. Keeps the batch envelope as-is; not attempting to also replicate the TDD's\nsingle-object external design here (a shape change, not a field-visibility one).\n\n**Rate limit**: [WRITE](/docs/redoc/#tag/Rate-Limits).",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  items: v.array(
                    v.partial(
                      v.object({
                        data: AbTestSchema,
                        exceptions: v.array(PinterestLibBatchItemExceptionSchema),
                      }),
                    ),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['ab_tests'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', v.array(AbTestBatchUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ab_tests/:ab_test_id',
    describeRoute({
      operationId: 'ab_tests/get',
      summary: 'Get AB test data and experiment campaign association data',
      description:
        "Get a specific ab test given the ab test ID.\n\nReused for external partner integrations too, rather than a dedicated endpoint --\ngatedFeature dropped at the operation level so a partner's OAuth token can reach it.\nThe handler still verifies ownership and filters drafts itself for an external caller.\n\n**Rate limit**: [READ](/docs/redoc/#tag/Rate-Limits).",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(AbTestSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['ab_tests'],
    }),
    validator(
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
    describeRoute({
      operationId: 'ad_groups/list',
      summary: 'List ad groups',
      description:
        'List ad groups based on provided campaign IDs or ad group IDs.(campaign_ids or ad_group_ids).\n**Note:** Provide only campaign_id or ad_group_id. Do not provide both.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  bookmark: v.optional(v.nullable(v.string())),
                  items: v.array(AdGroupSchema),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }, { client_credentials: ['ads:read'] }],
      tags: ['ad_groups'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator(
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
    describeRoute({
      operationId: 'ad_groups/create',
      summary: 'Create ad groups',
      description:
        "Create multiple new ad groups. All ads in a given ad group will have the same budget, bid, run dates, targeting, and placement (search, browse, other).\n\nFor more information, [click here](https://help.pinterest.com/en/business/article/campaign-structure).\n\n**Notes:**\n- `bid_in_micro_currency` and `budget_in_micro_currency` should be expressed in microcurrency amounts based on the currency field set in the advertiser's profile.\n\nMicrocurrency is used to track very small transactions, based on the currency set in the advertiser's profile. A microcurrency unit is 10^(-6) of the standard unit of currency selected in the advertiser's profile.\n\n**Equivalency equations**, using dollars as an example currency:\n- $1 = 1,000,000 microdollars\n- 1 microdollar = $0.000001\n\n**To convert between currency and microcurrency**, using dollars as an example currency:\n- To convert dollars to microdollars, multiply dollars by 1,000,000\n- To convert microdollars to dollars, divide microdollars by 1,000,000\n\n- Ad groups belong to ad campaigns. Some types of campaigns (e.g. budget optimization) have limits on the number of ad groups they can hold. If you exceed those limits, you will get an error message.\n- Certain organizations with [closed beta](/docs/getting-started/using-beta-and-restricted-features/) access can set `start_time` and `end_time` at the ad group level for campaigns with Campaign Budget Optimization (CBO) objectives: `TRAFFIC`, `AWARENESS`, `WEB_CONVERSIONS`, and `CATALOG_SALES`. All other organizations can set these scheduling parameters for non-CBO campaigns only.\n- If the parent ad campaign has start and end times set, ad group start and end times must occur within the parent campaign schedule.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  items: v.array(
                    v.partial(
                      v.object({
                        data: AdGroupBatchResponseDataSchema,
                        exceptions: v.array(PinterestLibBatchItemExceptionSchema),
                      }),
                    ),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['ad_groups'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', AdGroupBatchCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/ad_groups',
    describeRoute({
      operationId: 'ad_groups/update',
      summary: 'Update ad groups',
      description: 'Update multiple existing ad groups.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  items: v.array(
                    v.partial(
                      v.object({
                        data: AdGroupBatchResponseDataSchema,
                        exceptions: v.array(PinterestLibBatchItemExceptionSchema),
                      }),
                    ),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['ad_groups'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', AdGroupBatchUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups/analytics',
    describeRoute({
      operationId: 'ad_groups/analytics',
      summary: 'Get ad group analytics',
      description:
        "Get analytics for the specified ad groups in the specified `ad_account_id`, filtered by the specified options.\n\n- The token's user_account must either be the Owner of the specified ad account, or have one of the necessary roles granted to them via [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts): Admin, Analyst, Campaign Manager.\n- If granularity is not HOUR, you can pull data from up to 90 days before the current date in UTC time, with a maximum time range of 90 days.\n- If granularity is HOUR, you can pull data from up to 8 days before the current date in UTC time, with a maximum time range of 3 days.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(v.array(AdGroupsAnalyticsMetricsSchema)) },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }, { client_credentials: ['ads:read'] }],
      tags: ['ad_groups'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator(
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
    describeRoute({
      operationId: 'ad_groups/audience_sizing',
      summary: 'Get audience sizing',
      description:
        'Get potential audience size for an ad group with given targeting criteria.\nPotential audience size estimates the number of people you may be able to reach per month with your campaign.\nIt is based on historical advertising data and the targeting criteria you select.\nIt does not guarantee results or take into account factors such as bid, budget, schedule, seasonality or product experiments.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(AdGroupAudienceSizingSchema) } },
        },
        '201': {
          description: 'Resource create operation completed successfully.',
          content: { 'application/json': { schema: resolver(AdGroupAudienceSizingSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }, { client_credentials: ['ads:read'] }],
      tags: ['ad_groups'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', AdGroupAudienceSizingCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups/targeting_analytics',
    describeRoute({
      operationId: 'ad_groups_targeting_analytics/get',
      summary: 'Get targeting analytics for ad groups',
      description:
        'Get targeting analytics for one or more ad groups. For the requested ad group(s) and metrics, the response will include the requested metric information (e.g. SPEND_IN_DOLLAR) for the requested target type (e.g. "age_bucket") for applicable values (e.g. "45-49").\n\n- The token\'s user_account must either be the Owner of the specified ad account, or have one of the necessary roles granted to them via [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts): Admin, Analyst, Campaign Manager.\n- If granularity is not HOUR, you can pull data from up to 90 days before the current date in UTC time, with a maximum time range of 90 days.\n- If granularity is HOUR, you can pull data from up to 8 days before the current date in UTC time, with a maximum time range of 3 days.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(MetricsResponseSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }, { client_credentials: ['ads:read'] }],
      tags: ['ad_groups'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator(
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
    describeRoute({
      operationId: 'ad_groups/get',
      summary: 'Get ad group',
      description: 'Get a specific ad group given the ad group ID.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(AdGroupSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }, { client_credentials: ['ads:read'] }],
      tags: ['ad_groups'],
    }),
    validator(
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
    describeRoute({
      operationId: 'ad_groups_dynamic_titles/process_csv',
      summary: 'Process dynamic titles CSV',
      description:
        'Validate and process the uploaded dynamic titles review CSV. Returns validation errors if the CSV is invalid.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(DynamicTitlesProcessCSVSchema) } },
        },
        '201': {
          description: 'Resource create operation completed successfully.',
          content: { 'application/json': { schema: resolver(DynamicTitlesProcessCSVSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['ad_groups'],
    }),
    validator(
      'param',
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_group_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    ),
    validator('json', DynamicTitlesProcessCSVCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups/:ad_group_id/dynamic_titles/csv',
    describeRoute({
      operationId: 'ad_groups_dynamic_titles/download_csv',
      summary: 'Get dynamic titles CSV download URL',
      description:
        'Get a presigned S3 download URL for the dynamic titles review CSV. Returns 400 if titles have not been generated yet.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(DynamicTitlesDownloadCSVSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['ad_groups'],
    }),
    validator(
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
    describeRoute({
      operationId: 'ad_groups_dynamic_titles/get_status',
      summary: 'Get dynamic titles status',
      description:
        'Get dynamic titles generation status for an ad group, including whether titles are ready for review and counts of generated and reviewed titles.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(DynamicTitlesGetStatusSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['ad_groups'],
    }),
    validator(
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
    describeRoute({
      operationId: 'ad_groups_dynamic_titles/get_upload_url',
      summary: 'Get dynamic titles upload URL',
      description:
        'Get a presigned S3 upload URL for the dynamic titles review CSV and a request_id for submission.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(DynamicTitlesUploadURLSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['ad_groups'],
    }),
    validator(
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
    describeRoute({
      operationId: 'ad_group_publisher_blocklists/read',
      summary: 'Get ad group publisher blocklist',
      description:
        'Get the publisher blocklist for an ad group whose owning ad account is included in the offsite placement advertiser allowlist.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(PublisherBlocklistFieldsSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['publisher_blocklists'],
    }),
    validator(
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
    describeRoute({
      operationId: 'ad_group_publisher_blocklists/update',
      summary: 'Update ad group publisher blocklist',
      description:
        'Replace the publisher blocklist for an ad group whose owning ad account is included in the offsite placement advertiser allowlist.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(PublisherBlocklistFieldsSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['publisher_blocklists'],
    }),
    validator(
      'param',
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_group_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    ),
    validator('json', AdGroupPublisherBlocklistUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/ad_previews',
    describeRoute({
      operationId: 'ad_previews/create',
      summary: 'Create ad preview with pin or image',
      description:
        'Create an ad preview given an ad account ID and either an existing organic pin ID or the URL for an image to be used to create the Pin and the ad.\n\nIf you are creating a preview from an existing Pin, that Pin must be promotable: that is, it must have a clickthrough link and meet other requirements. (See [Ads Overview](https://help.pinterest.com/en/business/article/promoted-pins-overview).)\n\nYou can view the returned preview URL on a webpage or iframe for 7 days, after which the URL expires. Collection ads are not currently supported ad preview.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(AdPreviewURLResponseSchema) } },
        },
        '201': {
          description: 'Resource create operation completed successfully.',
          content: { 'application/json': { schema: resolver(AdPreviewURLResponseSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['ads'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', AdPreviewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ads',
    describeRoute({
      operationId: 'ads/list',
      summary: 'List ads',
      description:
        'List ads that meet the filters provided:\n    - Listed campaign ids or ad group ids or ad ids\n    - Listed entity statuses\n\nIf no filter is provided, all ads in the ad account are returned.\n\n**Note:**\nProvide only `campaign_id` or `ad_group_id` or `ad_id`. Do not provide more than one type.\n\nReview status is provided for each ad; if `review_status` is `REJECTED`, the `rejected_reasons` field will contain additional information.\n\nFor more, see [Pinterest advertising standards](https://policy.pinterest.com/en/advertising-guidelines).',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  bookmark: v.optional(v.nullable(v.string())),
                  items: v.array(AdSchema),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }, { client_credentials: ['ads:read'] }],
      tags: ['ads'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator(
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
    describeRoute({
      operationId: 'ads/create',
      summary: 'Create ads',
      description:
        'Create multiple new ads. Request must contain ad_group_id, creative_type, and the source Pin pin_id.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(AdBatchWriteResponseModelSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['ads'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', AdBatchCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/ads',
    describeRoute({
      operationId: 'ads/update',
      summary: 'Update ads',
      description: 'Update multiple existing ads',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(AdBatchWriteResponseModelSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['ads'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', AdBatchUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ads/analytics',
    describeRoute({
      operationId: 'ads/analytics',
      summary: 'Get ad analytics',
      description:
        "    Get analytics for the specified ads in the specified `ad_account_id`, filtered by the specified options.\n    - The token's user_account must either be the Owner of the specified ad account, or have one of the necessary roles granted to them via [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts): Admin, Analyst, Campaign Manager.\n    - The request must contain either ad_ids or both campaign_ids and pin_ids.\n    - If granularity is not HOUR, you can pull data from up to 90 days before the current date in UTC time, with a maximum time range of 90 days.\n    - If granularity is HOUR, you can pull data from up to 8 days before the current date in UTC time, with a maximum time range of 3 days.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(v.array(AdsAnalyticsSchema)) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }, { client_credentials: ['ads:read'] }],
      tags: ['ads'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator(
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
    describeRoute({
      operationId: 'ad_targeting_analytics/get',
      summary: 'Get targeting analytics for ads',
      description:
        'Get targeting analytics for one or more ads. For the requested ad(s) and metrics, the response will include the requested metric information (e.g. SPEND_IN_DOLLAR) for the requested target type (e.g. "age_bucket") for applicable values (e.g. "45-49").\n\n* The token\'s user_account must either be the Owner of the specified ad account, or have one of the necessary roles granted to them via [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts): Admin, Analyst, Campaign Manager.\n* If granularity is not HOUR, you can pull data from up to 90 days before the current date in UTC time, with a maximum time range of 90 days.\n* If granularity is HOUR, you can pull data from up to 8 days before the current date in UTC time, with a maximum time range of 3 days.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(MetricsResponseSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }, { client_credentials: ['ads:read'] }],
      tags: ['ads'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator(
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
    describeRoute({
      operationId: 'ads/get',
      summary: 'Get ad',
      description:
        'Get a specific ad given the ad ID. If your pin is rejected, rejected_reasons will\ncontain additional information from the Ad Review process.\nFor more information about our policies and rejection reasons see the [Pinterest advertising standards](https://www.pinterest.com/_/_/policy/advertising-guidelines/).',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(AdSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }, { client_credentials: ['ads:read'] }],
      tags: ['ads'],
    }),
    validator(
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
    describeRoute({
      operationId: 'ads_credits_discounts/get',
      summary: 'Get ads credit discounts',
      description:
        'Returns the list of discounts applied to the account.\n\n**This endpoint might not be available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).**',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  bookmark: v.optional(v.nullable(v.string())),
                  items: v.array(AdsCreditDiscountsResponseSchema),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read', 'billing:read'] }],
      tags: ['billing'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator(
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
    describeRoute({
      operationId: 'ads_credit/redeem',
      summary: 'Redeem ad credits',
      description:
        'Redeem ads credit on behalf of the ad account id and apply it towards billing.\n\n**This endpoint might not be available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).**',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(AdsCreditRedeemSchema) } },
        },
        '201': {
          description: 'Resource create operation completed successfully.',
          content: { 'application/json': { schema: resolver(AdsCreditRedeemSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write', 'billing:write'] }],
      tags: ['billing'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', AdsCreditRedeemCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/advertiser_defined_events',
    describeRoute({
      operationId: 'advertiser_defined_events/get',
      summary: 'Get advertiser defined events',
      description: 'Get advertiser defined events for the given ad account.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(v.object({ items: v.array(AdvertiserDefinedEventSchema) })),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }, { client_credentials: ['ads:read'] }],
      tags: ['conversions'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/advertiser_defined_events',
    describeRoute({
      operationId: 'advertiser_defined_events/create',
      summary: 'Create advertiser defined events',
      description: 'Map advertiser defined events to standard events for the given ad account.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ items: v.array(AdvertiserDefinedEventProcessingRecordSchema) }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }, { client_credentials: ['ads:write'] }],
      tags: ['conversions'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', AdvertiserDefinedEventsCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_accounts/:ad_account_id/advertiser_defined_events',
    describeRoute({
      operationId: 'advertiser_defined_events/delete',
      summary: 'Delete advertiser defined events',
      description: 'Untrack advertiser defined events for the given ad account.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ items: v.array(AdvertiserDefinedEventProcessingRecordSchema) }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }, { client_credentials: ['ads:write'] }],
      tags: ['conversions'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator(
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
    describeRoute({
      operationId: 'advertiser_defined_events/update',
      summary: 'Update advertiser defined events',
      description: 'Update advertiser defined event names or mappings for the given ad account.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ items: v.array(AdvertiserDefinedEventProcessingRecordSchema) }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }, { client_credentials: ['ads:write'] }],
      tags: ['conversions'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', AdvertiserDefinedEventsCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/allowed_domains',
    describeRoute({
      operationId: 'allowed_domains/read',
      summary: 'Get RMN allowed url domains for advertiser',
      description:
        'Get a list of the RMN allowed url domains for ads created by the specified advertiser.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(AllowedDomainsSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['business_access_misc'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/analytics',
    describeRoute({
      operationId: 'ad_account/analytics',
      summary: 'Get ad account analytics',
      description:
        "  Get analytics for the specified `ad_account_id`, filtered by the specified options.\n\n  - The token's user_account must either be the Owner of the specified ad account, or have one of the necessary roles granted to them via [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts): Admin, Analyst, Campaign Manager.\n\n  - If granularity is not HOUR, you can pull data from up to 90 days before the current date in UTC time, with a maximum time range of 90 days.\n\n  - If granularity is HOUR, you can pull data from up to 8 days before the current date in UTC time.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(v.array(AdAccountAnalyticsItemsSchema)) },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }, { client_credentials: ['ads:read'] }],
      tags: ['ad_accounts'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator(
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
    describeRoute({
      operationId: 'audience_insights/get',
      summary: 'Get audience insights',
      description:
        "Get Audience Insights for an ad account. The response will return insights for 3 types of audiences: the ad account's engaged audience on Pinterest, the ad account's total audience on Pinterest and Pinterest's total audience.\n\n[Learn more about Audience Insights](https://help.pinterest.com/en/business/article/audience-insights).",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(AudienceInsightsSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }, { client_credentials: ['ads:read'] }],
      tags: ['audience_insights'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('query', v.object({ audience_insight_type: AudienceInsightTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/audiences',
    describeRoute({
      operationId: 'audiences/list',
      summary: 'List audiences',
      description: 'Get list of audiences for the ad account.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  bookmark: v.optional(v.nullable(v.string())),
                  items: v.array(AdAccountsAudienceSchema),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }, { client_credentials: ['ads:read'] }],
      tags: ['audiences'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator(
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
    describeRoute({
      operationId: 'audiences/create',
      summary: 'Create audience',
      description: 'Create a new audience for the ad account.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(AdAccountsAudienceSchema) } },
        },
        '201': {
          description: 'Resource create operation completed successfully.',
          content: { 'application/json': { schema: resolver(AdAccountsAudienceSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['audiences'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', AdAccountsAudienceCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/audiences/ad_accounts/shared',
    describeRoute({
      operationId: 'update_ad_account_to_ad_account_shared_audience',
      summary: 'Update audience sharing between ad accounts',
      description:
        'From an ad account, share a specific audience with another ad account, or revoke access to a previously shared audience. Only the audience owner account can share the audience. The recipient ad account(s) must be in the same [Pinterest Business Hierarchy](https://help.pinterest.com/en/business/article/create-and-manage-accounts) as the business owner of the ad account.\n\nThis endpoint is not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(AdAccountToAdAccountSharedAudienceSchema) },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['audience_sharing'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', AdAccountToAdAccountSharedAudienceUpdateWithRequiredBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/audiences/businesses/shared',
    describeRoute({
      operationId: 'update_ad_account_to_business_shared_audience',
      summary: 'Update audience sharing from an ad account to businesses',
      description:
        'From an ad account, share a specific audience with a business account, or revoke access to a previously shared audience. Only the audience owner account can share the audience. The recipient business account must be in the same business hierarchy as the business owner of the ad account.\n\nThis endpoint is not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(AdAccountToBusinessSharedAudienceSchema) },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['audience_sharing'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', AdAccountToBusinessSharedAudienceUpdateWithRequiredBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/audiences/shared/accounts',
    describeRoute({
      operationId: 'ad_accounts_audiences_shared_accounts/list',
      summary: 'List accounts with access to an audience owned by an ad account',
      description:
        'List all ad accounts and/or businesses that have access to a specific audience. The audience must be owned by the requesting ad account.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  bookmark: v.optional(v.nullable(v.string())),
                  items: v.array(SharedAudienceAccountSchema),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }, { client_credentials: ['ads:read'] }],
      tags: ['audience_sharing'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator(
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
    describeRoute({
      operationId: 'audiences/get',
      summary: 'Get audience',
      description: 'Get a specific audience given the audience ID.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(AdAccountsAudienceSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }, { client_credentials: ['ads:read'] }],
      tags: ['audiences'],
    }),
    validator(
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
    describeRoute({
      operationId: 'audiences/update',
      summary: 'Update audience',
      description: 'Update an existing audience for the ad account.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(AdAccountsAudienceSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['audiences'],
    }),
    validator(
      'param',
      v.object({
        audience_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    ),
    validator('json', AdAccountsAudienceUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/bid_floor',
    describeRoute({
      operationId: 'ad_groups_bid_floor/get',
      summary: 'Get bid floors',
      description:
        "List bid floors for your campaign configuration. Bid floors are given in microcurrency values based on the currency in the bid floor specification.\n\nMicrocurrency is used to track very small transactions, based on the currency set in the advertiser's profile.\n\nA microcurrency unit is 10^(-6) of the standard unit of currency selected in the advertiser's profile.\n\n**Equivalency equations**, using dollars as an example currency:\n\n* $1 = 1,000,000 microdollars\n* 1 microdollar = $0.000001\n\n**To convert between currency and microcurrency**, using dollars as an example currency:\n\n* To convert dollars to microdollars, mutiply dollars by 1,000,000\n* To convert microdollars to dollars, divide microdollars by 1,000,000\n\nFor more on bid floors see [Set your bid](https://help.pinterest.com/en/business/article/set-your-bid).",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(BidFloorSchema) } },
        },
        '201': {
          description: 'Resource create operation completed successfully.',
          content: { 'application/json': { schema: resolver(BidFloorSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }, { client_credentials: ['ads:read'] }],
      tags: ['ad_groups'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', BidFloorCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/billing_invoice/:billing_invoice_id/download',
    describeRoute({
      operationId: 'billing_invoice_download/get',
      summary: 'Get download url for a billing invoice',
      description: 'Get download url for a billing invoice.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(BillingInvoiceDownloadResponseSchema) },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read', 'billing:read'] }],
      tags: ['billing'],
    }),
    validator(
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
    describeRoute({
      operationId: 'billing_invoices/get',
      summary: 'Get billing invoices',
      description: 'Get billing invoices in the advertiser account.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  bookmark: v.optional(v.nullable(v.string())),
                  items: v.array(BillingInvoiceSchema),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read', 'billing:read'] }],
      tags: ['billing'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator(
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
    describeRoute({
      operationId: 'billing_profiles/get',
      summary: 'Get billing profiles',
      description:
        'Get billing profiles in the advertiser account.\n\n**This endpoint might not be available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).**',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  bookmark: v.optional(v.nullable(v.string())),
                  items: v.array(BillingProfilesResponseSchema),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read', 'billing:read'] }],
      tags: ['billing'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator(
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
    describeRoute({
      operationId: 'bulk_download/create',
      summary: 'Get advertiser entities in bulk',
      description:
        'Create an asynchronous report that may include information on campaigns, ad groups, product groups, ads,\nkeywords, schedules, labels, and/or entity change history; can filter by campaigns. Though the entities may be\nactive, archived, or paused, only active entities will return data. When `ENTITY_HISTORY` is requested, the report\nreturns audit-log change events for the ad account regardless of entity status.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(BulkDownloadSchema) } },
        },
        '201': {
          description: 'Resource create operation completed successfully.',
          content: { 'application/json': { schema: resolver(BulkDownloadSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['bulk'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', BulkDownloadCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/bulk/upsert',
    describeRoute({
      operationId: 'bulk_upsert/create',
      summary: 'Create/update ad entities in bulk',
      description:
        'Either create or update any combination of campaigns, ad groups, product groups, ads, keywords, schedules, or labels.\nNote that this request will be processed asynchronously; the response will include a `request_id`\nthat can be used to obtain the status of the request.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(BulkUpsertSchema) } },
        },
        '201': {
          description: 'Resource create operation completed successfully.',
          content: { 'application/json': { schema: resolver(BulkUpsertSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['bulk'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', BulkWriteJobCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/bulk/:bulk_request_id',
    describeRoute({
      operationId: 'bulk_request/get',
      summary: 'Download advertiser entities in bulk',
      description:
        'Get the status of a bulk request by `request_id`, along with a download URL that will allow you to download the\nnew or updated entity data (campaigns, ad groups, product groups, ads, schedules, keywords) or entity change history.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(BulkJobDataSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }, { client_credentials: ['ads:read'] }],
      tags: ['bulk'],
    }),
    validator(
      'param',
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        bulk_request_id: v.string(),
      }),
    ),
    validator(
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
    describeRoute({
      operationId: 'campaign_ad_preview/read',
      summary: 'Fetch ad preview records for one or more ad groups',
      description:
        'Fetch ad preview records for one or more ad groups.\nReturns all active previews associated with the provided ad group IDs.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(v.array(CampaignAdPreviewSchema)) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['ads'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator(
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
    describeRoute({
      operationId: 'campaign_ad_preview/create',
      summary: 'Create ad preview records for one or more ad groups',
      description:
        'Create ad preview records for one or more ad groups that can be shared.\nEach ad group is processed independently; individual failures do not block other previews.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                v.array(
                  v.object({
                    data: v.pipe(
                      v.union([
                        CampaignAdPreviewSchema,
                        v.object({ exceptions: PinterestLibErrorSchema }),
                      ]),
                      v.description(
                        'Created/updated resource on success or error details on failure',
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '201': {
          description: 'Resource create operation completed successfully.',
          content: { 'application/json': { schema: resolver(v.array(CampaignAdPreviewSchema)) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['ads'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', v.array(CampaignAdPreviewCreateItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_accounts/:ad_account_id/campaign_ad_preview',
    describeRoute({
      operationId: 'campaign_ad_preview/delete',
      summary: 'Delete ad preview records for one or more ad groups',
      description:
        'Delete ad preview records for one or more ad groups.\nAll ad groups are validated before deleting any records.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                v.array(
                  v.object({
                    status: v.union([PinterestLibStatus204Schema, PinterestLibErrorSchema]),
                  }),
                ),
              ),
            },
          },
        },
        '204': { description: 'Resource deleted successfully.' },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['ads'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator(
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
    describeRoute({
      operationId: 'campaigns/list',
      summary: 'List campaigns',
      description:
        "Get a list of the campaigns in the specified `ad_account_id`, filtered by the specified options.\n- The token's user_account must either be the Owner of the specified ad account, or have one of the necessary\nroles granted to them via [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts): Admin, Analyst, Campaign Manager.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  bookmark: v.optional(v.nullable(v.string())),
                  items: v.array(CampaignSchema),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }, { client_credentials: ['ads:read'] }],
      tags: ['campaigns'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator(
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
    describeRoute({
      operationId: 'campaigns/create',
      summary: 'Create campaigns',
      description:
        "\nCreate multiple new campaigns. Every campaign has its own campaign_id and houses one or more ad groups, which contain one or more ads.\n\nFor more, see [Set up your campaign](https://help.pinterest.com/en/business/article/set-up-your-campaign/).\n\n**Campaign objective types are changing!**\n\nAs part of objective simplification, `WEB_CONVERSION` and `CATALOG_SALES` objectives are being deprecated and replaced by `SALES` and `LEADS`. A new optional `intended_promotion_type` parameter is also being introduced, allowing you to create ads from either Pins or product catalog under the `SALES` and `CONSIDERATION` objectives. Legacy objectives remain available until **February 1, 2027**, after which you will need to migrate your campaigns to the new objectives. Get [full details and the migration timeline for objective simplification](/docs/work-with-ads/try-out-campaign-objective-type-simplification/).\n\n\n**Note:**\n- The values for `lifetime_spend_cap` and `daily_spend_cap` are microcurrency amounts based on the currency field set in the advertiser's profile (e.g. USD).\n\nMicrocurrency is used to track very small transactions, based on the currency set in the advertiser's profile.\n\nA microcurrency unit is 10^(-6) of the standard unit of currency selected in the advertiser's profile.\n\n**Equivalency equations**, using dollars as an example currency:\n\n- $1 = 1,000,000 microdollars\n- 1 microdollar = $0.000001\n\n**To convert between currency and microcurrency**, using dollars as an example currency:\n\n- To convert dollars to microdollars, multiply dollars by 1,000,000\n- To convert microdollars to dollars, divide microdollars by 1,000,000",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(CampaignBatchWriteResponseModelSchema) },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['campaigns'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', CampaignBatchCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/campaigns',
    describeRoute({
      operationId: 'campaigns/update',
      summary: 'Update campaigns',
      description:
        "Update multiple ad campaigns based on campaign_ids.\n\n**Campaign objective types are changing!**\n\nAs part of objective simplification, `WEB_CONVERSION` and `CATALOG_SALES` objectives are being deprecated and replaced by `SALES` and `LEADS`. A new optional `intended_promotion_type` parameter is also being introduced, allowing you to create ads from either Pins or product catalog under the `SALES` and `CONSIDERATION` objectives. Legacy objectives remain available until **February 1, 2027**, after which you will need to migrate your campaigns to the new objectives. Get [full details and the migration timeline for objective simplification](/docs/work-with-ads/try-out-campaign-objective-type-simplification/).\n\n**Note:**\n- The values for `lifetime_spend_cap` and `daily_spend_cap` are microcurrency amounts based on the currency field set in the advertiser's profile (e.g. USD).\n\nMicrocurrency is used to track very small transactions, based on the currency set in the advertiser's profile.\n\nA microcurrency unit is 10^(-6) of the standard unit of currency selected in the advertiser's profile.\n\n**Equivalency equations**, using dollars as an example currency:\n\n- $1 = 1,000,000 microdollars\n- 1 microdollar = $0.000001\n\n**To convert between currency and microcurrency**, using dollars as an example currency:\n\n- To convert dollars to microdollars, multiply dollars by 1,000,000\n- To convert microdollars to dollars, divide microdollars by 1,000,000",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(CampaignBatchWriteResponseModelSchema) },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['campaigns'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', CampaignBatchUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/campaigns/analytics',
    describeRoute({
      operationId: 'campaigns/analytics',
      summary: 'Get campaign analytics',
      description:
        "Get analytics for the specified campaigns in the specified `ad_account_id`, filtered by the specified options.\n- The token's user_account must either be the Owner of the specified ad account, or have one of the necessary roles granted to them via [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts): Admin, Analyst, Campaign Manager.\n- If granularity is not HOUR, you can pull data from up to 90 days before the current date in UTC time, with a maximum time range of 90 days.\n- If granularity is HOUR, you can pull data from up to 8 days before the current date in UTC time, with a maximum time range of 3 days.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(v.array(CampaignsAnalyticsMetricsSchema)) },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }, { client_credentials: ['ads:read'] }],
      tags: ['campaigns'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator(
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
    describeRoute({
      operationId: 'get_campaign_delivery_estimates',
      summary: 'Get campaign delivery estimates',
      description:
        'Get delivery estimates for an ads campaign\n\n**This endpoint is currently in beta and is not available to all apps [Learn more](/docs/new/about-beta-access/).**',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(CampaignDeliveryEstimatesResponseSchema) },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '503': {
          description: 'The service is temporarily unavailable.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['campaigns'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', CampaignDeliveryEstimatesCampaignRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/campaigns/targeting_analytics',
    describeRoute({
      operationId: 'campaign_targeting_analytics/get',
      summary: 'Get targeting analytics for campaigns',
      description:
        'Get targeting analytics for one or more campaigns. For the requested account and metrics, the response will include the requested metric information (e.g. SPEND_IN_DOLLAR) for the requested target type (e.g. "age_bucket") for applicable values (e.g. "45-49").\n\n* The token\'s user_account must either be the Owner of the specified ad account, or have one of the necessary roles granted to them via [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts): Admin, Analyst, Campaign Manager.\n* If granularity is not HOUR, you can pull data from up to 90 days before the current date in UTC time, with a maximum time range of 90 days.\n* If granularity is HOUR, you can pull data from up to 8 days before the current date in UTC time, with a maximum time range of 3 days.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(MetricsResponseSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }, { client_credentials: ['ads:read'] }],
      tags: ['campaigns'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator(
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
    describeRoute({
      operationId: 'campaigns/get',
      summary: 'Get campaign',
      description: 'Get a specific campaign given the campaign ID.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(CampaignSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }, { client_credentials: ['ads:read'] }],
      tags: ['campaigns'],
    }),
    validator(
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
    describeRoute({
      operationId: 'conversion_deletion_request/list',
      summary: 'List conversion deletion requests',
      description:
        '**This endpoint is currently in beta and not available to all apps.**\n[Learn more](/docs/key-concepts/using-beta-and-restricted-features/).\nGet a list of the conversion deletion requests for the specified `ad_account_id`.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  bookmark: v.optional(v.nullable(v.string())),
                  items: v.array(ConversionDeletionRequestSchema),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }, { client_credentials: ['ads:read'] }],
      tags: ['conversion_deletion_requests'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator(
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
    describeRoute({
      operationId: 'conversion_deletion_request/create',
      summary: 'Create a conversion deletion request',
      description:
        '**This endpoint is currently in beta and not available to all apps.**\n[Learn more](/docs/key-concepts/using-beta-and-restricted-features/).\nCreate a request to delete conversion data for a list of user emails and/or EPIKs, limited to the specified `ad_account_id`.\nAfter 72 hours the request is processed and submitted to our deletion process. Then the deletion process ensures deletion\nwithin a 30 days period, once the request is submitted to the deletion process it cannot be canceled.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(ConversionDeletionRequestSchema) } },
        },
        '201': {
          description: 'Resource create operation completed successfully.',
          content: { 'application/json': { schema: resolver(ConversionDeletionRequestSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }, { client_credentials: ['ads:write'] }],
      tags: ['conversion_deletion_requests'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', ConversionDeletionRequestCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/conversion_deletion_requests/:request_id',
    describeRoute({
      operationId: 'conversion_deletion_request/get',
      summary: 'Get a single conversion deletion request',
      description:
        '**This endpoint is currently in beta and not available to all apps.**\n[Learn more](/docs/key-concepts/using-beta-and-restricted-features/).\nGet a single conversion deletion request from `ad_account_id` with `request_id`.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(ConversionDeletionRequestSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }, { client_credentials: ['ads:read'] }],
      tags: ['conversion_deletion_requests'],
    }),
    validator(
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
    describeRoute({
      operationId: 'conversion_deletion_request/delete',
      summary: 'Delete a conversion deletion request',
      description:
        '**This endpoint is currently in beta and not available to all apps.**\n[Learn more](/docs/key-concepts/using-beta-and-restricted-features/).\nDelete a conversion deletion request from `ad_account_id` with `request_id`.\nThis will cancel the request and prevent it from being processed. This can only be\ndone if the request is in the `PENDING` status and before the 72 hours mark.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(ConversionDeletionRequestSchema) } },
        },
        '204': { description: 'Resource deleted successfully.' },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }, { client_credentials: ['ads:write'] }],
      tags: ['conversion_deletion_requests'],
    }),
    validator(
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
    describeRoute({
      operationId: 'conversion_eqs/list',
      summary: 'Get event quality score (EQS)',
      description:
        'Get the Event Quality Score (EQS) of your conversion signals.\n\n[Event Quality Score](https://help.pinterest.com/en/business/article/eqs) indicates how effective the customer information and event insights (metadata) passed with your web, app and offline conversion events may be at matching to a Pinterest user.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(v.array(EventQualityScoreSchema)) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [
        { pinterest_oauth2: ['ads:read'] },
        { client_credentials: ['ads:read'] },
        { conversion_token: [] },
      ],
      tags: ['conversion_eqs'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator(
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
    describeRoute({
      operationId: 'conversion_segments/create',
      summary: 'Create conversion segment',
      description:
        '**This endpoint is currently in beta and not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).**\n\nCreate a conversion segment.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(ConversionSegmentSchema) } },
        },
        '201': {
          description: 'Resource create operation completed successfully.',
          content: { 'application/json': { schema: resolver(ConversionSegmentSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['conversion_segments'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', ConversionSegmentCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_accounts/:ad_account_id/conversion_segments/:conversion_segment_id',
    describeRoute({
      operationId: 'conversion_segments/delete',
      summary: 'Delete conversion segment',
      description: 'Delete a conversion segment.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(ConversionSegmentSchema) } },
        },
        '204': { description: 'Resource deleted successfully.' },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['conversion_segments'],
    }),
    validator(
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
    describeRoute({
      operationId: 'conversion_segments/update',
      summary: 'Update conversion segment',
      description: 'Update a conversion segment.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(ConversionSegmentSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['conversion_segments'],
    }),
    validator(
      'param',
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        conversion_segment_id: PinterestLibIntegerFormatTypeSchema,
      }),
    ),
    validator('json', ConversionSegmentUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/conversion_tags',
    describeRoute({
      operationId: 'conversion_tags/list',
      summary: 'List conversion tags',
      description: 'List conversion tags associated with an ad account.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(v.object({ items: v.array(ConversionTagSchema) })),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }, { client_credentials: ['ads:read'] }],
      tags: ['conversion_tags'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator(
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
    describeRoute({
      operationId: 'conversion_tags/create',
      summary: 'Create conversion tag',
      description:
        "Create a conversion tag, also known as [Pinterest tag](https://help.pinterest.com/en/business/article/set-up-the-pinterest-tag), with the option to enable enhanced match.\n\nThe Pinterest Tag tracks actions people take on the ad account's website after they view the ad account's ad on Pinterest. The advertiser needs to customize this tag to track conversions.\n\nFor more information, see:\n\n[Set up the Pinterest tag](https://help.pinterest.com/en/business/article/set-up-the-pinterest-tag)\n\n[Pinterest Tag](/docs/track-conversions/pinterest-tag/)\n\n[Enhanced match](/docs/track-conversions/pinterest-tag/#enhanced-match)",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(ConversionTagSchema) } },
        },
        '201': {
          description: 'Resource create operation completed successfully.',
          content: { 'application/json': { schema: resolver(ConversionTagSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['conversion_tags'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', ConversionTagCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/conversion_tags/ocpm_eligible',
    describeRoute({
      operationId: 'ocpm_eligible_conversion_tags/get',
      summary: 'Get Ocpm eligible conversion tags',
      description: 'Get Ocpm eligible conversion tag events for an ad account.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(ConversionTagsOcpmEligibleResponseSchema) },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }, { client_credentials: ['ads:read'] }],
      tags: ['conversion_tags'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/conversion_tags/page_visit',
    describeRoute({
      operationId: 'page_visit_conversion_tags/get',
      summary: 'Get page visit conversion tags',
      description: 'Get all page visit conversion tag events for an ad account.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  bookmark: v.optional(v.nullable(v.string())),
                  items: v.array(ConversionEventResponseSchema),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }, { client_credentials: ['ads:read'] }],
      tags: ['conversion_tags'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator(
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
    describeRoute({
      operationId: 'conversion_tags/get',
      summary: 'Get conversion tag',
      description: 'Get information about an existing conversion tag.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(ConversionTagSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }, { client_credentials: ['ads:read'] }],
      tags: ['conversion_tags'],
    }),
    validator(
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
    describeRoute({
      operationId: 'customer_lists/list',
      summary: 'Get customer lists',
      description:
        'Get a set of customer lists including id and name based on the filters provided.\n\n(Customer lists are a type of audience.) For more information, see [Audience targeting](https://help.pinterest.com/en/business/article/audience-targeting) or the [Audiences](/docs/api-features/targeting-overview/) section of the ads management guide.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  bookmark: v.optional(v.nullable(v.string())),
                  items: v.array(CustomerListSchema),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['customer_lists'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator(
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
    describeRoute({
      operationId: 'customer_lists/create',
      summary: 'Create customer lists',
      description:
        'Create a customer list from your records (hashed or plain-text email addresses, or hashed MAIDs or IDFAs).\n\nA customer list is one of the four types of Pinterest audiences: for more information, see [Audience targeting](https://help.pinterest.com/en/business/article/audience-targeting) or the [Audiences](/docs/api-features/targeting-overview/) section of the ads management guide.\n\n**Please review our [requirements](https://help.pinterest.com/en/business/article/audience-targeting#section-13341) for what type of information is allowed when uploading a customer list.**\n \nWhen you create a customer list, the system scans the list for existing Pinterest accounts; the list must include at least 100 Pinterest accounts. Your original list will be deleted when the matching process is complete. The filtered list – containing only the Pinterest accounts that were included in your starting list – is what will be used to create the audience.\n \nTo use your customer list after creating it, convert it into a customer list audience by passing the `CUSTOMER_LIST` audience type at the [create audience endpoint](https://developer.pinterest.com/docs/api/v5/audiences-create).',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(CustomerListSchema) } },
        },
        '201': {
          description: 'Resource create operation completed successfully.',
          content: { 'application/json': { schema: resolver(CustomerListSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['customer_lists'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', CustomerListCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/customer_lists/:customer_list_id',
    describeRoute({
      operationId: 'customer_lists/get',
      summary: 'Get customer list',
      description: 'Gets a specific customer list given the customer list ID.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(CustomerListSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }, { client_credentials: ['ads:read'] }],
      tags: ['customer_lists'],
    }),
    validator(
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
    describeRoute({
      operationId: 'customer_lists/update',
      summary: 'Update customer list',
      description:
        'Append or remove records to/from an existing customer list. (A customer list is one of the four types of Pinterest audiences.)\n\nWhen you add records to an existing customer list, the system scans the additions for existing Pinterest accounts; those are the records that will be added to your "CUSTOMER_LIST" audience. Your original list of records to add will be deleted when the matching process is complete.\n\nFor more information, see [Audience targeting](https://help.pinterest.com/en/business/article/audience-targeting) or the [Audiences](/docs/api-features/targeting-overview/) section of the ads management guide.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(CustomerListSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['customer_lists'],
    }),
    validator(
      'param',
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        customer_list_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    ),
    validator('json', CustomerListUpdateWithRequiredBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/customer_lists/:customer_list_id/uploads',
    describeRoute({
      operationId: 'customer_list_uploads/create',
      summary: 'Create customer list upload',
      description:
        'Create a customer list upload request for multipart S3 upload.\n\nNote: Each part must be at least 5mb; however the last part can be any size greater than 0.\nClients with smaller files can request a single part count. This minimal part size restriction is defined by the AWS S3 API.\n\n**Please review the [update customer list endpoint](/docs/api/v5/customer_lists-update/) documentation for additional information.**',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(CustomerListUploadCreateResponseSchema) },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['customer_list_uploads'],
    }),
    validator(
      'param',
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        customer_list_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    ),
    validator('json', CustomerListUploadCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/customer_lists/:customer_list_id/uploads/:customer_list_upload_id',
    describeRoute({
      operationId: 'customer_list_uploads/get',
      summary: 'Get customer list upload',
      description: 'Get the metadata for a given upload by its ID.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(CustomerListUploadSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['customer_list_uploads'],
    }),
    validator(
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
    describeRoute({
      operationId: 'customer_list_uploads/run',
      summary: 'Run customer list upload',
      description: 'Begin processing a customer list upload.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(CustomerListUploadSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['customer_list_uploads'],
    }),
    validator(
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
    describeRoute({
      operationId: 'customer_segment/list',
      summary: 'List customer segments',
      description: 'Get a list of the customer segments in the specified `ad_account_id`.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  bookmark: v.optional(v.nullable(v.string())),
                  items: v.array(CustomerSegmentSchema),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['customer_segment'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator(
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
    describeRoute({
      operationId: 'customer_segment/create',
      summary: 'Create customer segments',
      description:
        'Customer segments allow advertisers to define existing customers for Pinterest Performance+ campaigns. Customer segments are made up of audience lists.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(CustomerSegmentSchema) } },
        },
        '201': {
          description: 'Resource create operation completed successfully.',
          content: { 'application/json': { schema: resolver(CustomerSegmentSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['customer_segment'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', CustomerSegmentCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/customer_segments',
    describeRoute({
      operationId: 'customer_segment/update',
      summary: 'Update customer segments',
      description: 'Update the customer segment given advertiser ID and customer segment ID',
      responses: {
        '200': { description: 'The request has succeeded.' },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['customer_segment'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', CustomerSegmentUpdateRequestUpdateWithRequiredBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/events',
    describeRoute({
      operationId: 'events/create',
      summary: 'Send conversions',
      description:
        "The Pinterest API offers advertisers a way to send Pinterest their conversion information (including web conversions, in-app conversions, or even offline conversions) based on their `ad_account_id`. The request body should be a JSON object.\n- This endpoint requires an `access_token` be generated through Ads Manager. Review the [Conversions Guide](/docs/api-features/conversion-overview/) for more details. (Note that the authorization header required is `Authorization: Bearer <access_token>`).\n- The token's `user_account` must either be the Owner of the specified ad account, or have one of the necessary roles granted to them via [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts): Admin, Analyst, Audience, Campaign. (Note that the token can be used across multiple ad accounts under an user ID.)\n- This endpoint has a rate limit of 5,000 calls per minute per ad account.\n- If the merchant is submitting this information using both Pinterest conversion tags and the Pinterest API, Pinterest will remove duplicate information before reporting. (Note that events that took place offline cannot be deduplicated.)",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(ConversionEventsSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '422': {
          description:
            'The request was well-formed but was unable to be followed due to semantic errors.',
          content: { 'application/json': { schema: resolver(DetailedErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }, { conversion_token: [] }],
      tags: ['conversion_events'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator(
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
    validator('json', ConversionEventsCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/insights/audiences',
    describeRoute({
      operationId: 'audience_insights_scope_and_type/get',
      summary: 'Get audience insights scope and type',
      description:
        'Get the scope and type of available audiences, which along with a date, is an audience that has recently had an interaction (referred to here as a type) on pins. Interacted pins can belong to at least the most common **partner** or **Pinterest** scopes. This means that user interactions made on advertiser or partner pins will have the **partner** scope. You can also have user interactions performed in general on Pinterest with the **Pinterest** scope. In that case, you can then use the returned type and scope values together on requests to other endpoints to retrieve insight metrics for a desired audience.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(v.object({ items: v.array(AudienceDefinitionSchema) })),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }, { client_credentials: ['ads:read'] }],
      tags: ['audience_insights'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/keywords',
    describeRoute({
      operationId: 'keywords/get',
      summary: 'Get keywords',
      description:
        '    Get a list of keywords based on the filters provided. If no filter is provided, it will default to the `ad_account_id` filter, which means it will only return keywords that specifically have `parent_id` set to the `ad_account_id`. Note: Keywords can have `ad_account_ids`, `campaign_ids`, and `ad_group_ids` set as their `parent_ids`. Keywords created through Ads Manager will have their `parent_id` set to an `ad_group_id`, not `ad_account_id`.\n\n    For more information, see [Keyword targeting](https://help.pinterest.com/en/business/article/keyword-targeting).\n\n    **Notes:**\n    - Advertisers and campaigns can only be assigned keywords with excluding (`_NEGATIVE`).\n    - All keyword match types are available for ad groups.\n\n    For more information on match types, see [match type enums](/docs/api-features/targeting-overview/).\n\n    **Returns:**\n    - A successful call returns an object containing an array of new keyword objects and an empty `errors` object array.\n    - An unsuccessful call returns an empty keywords array, and instead, inserts the entire object with nulled/negated properties into the `errors` object array:\n      ```json\n      {\n        "keywords": [],\n        "errors": [\n          {\n            "data": {\n              "archived": null,\n              "match_type": "EXACT",\n              "parent_type": null,\n              "value": "foobar",\n              "parent_id": null,\n              "type": "keyword",\n              "id": null\n            },\n            "error_messages": [\n              "Advertisers and Campaigns only accept excluded targeting attributes."\n            ]\n          }\n        ]\n      }',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  bookmark: v.optional(v.nullable(v.string())),
                  items: v.array(KeywordSchema),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }, { client_credentials: ['ads:read'] }],
      tags: ['keywords'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator(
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
    describeRoute({
      operationId: 'keywords/create',
      summary: 'Create keywords',
      description:
        '  Create keywords for the following entity types (advertiser, campaign, ad group, or ad). For more information, see [Keyword targeting](https://help.pinterest.com/en/business/article/keyword-targeting).\n\n  **Notes:**\n  - Advertisers and campaigns can only be assigned keywords with excluding (`_NEGATIVE`).\n  - All keyword match types are available for ad groups.\n\n  For more information on match types, see [match type enums](/docs/api-features/targeting-overview/).\n\n  **Returns:**\n  - A successful call returns an object containing an array of new keyword objects and an empty `errors` object array.\n  - An unsuccessful call returns an empty keywords array, and instead, inserts the entire object with nulled/negated properties into the `errors` object array:\n    ```json\n    {\n      "keywords": [],\n      "errors": [\n        {\n          "data": {\n            "archived": null,\n            "match_type": "EXACT",\n            "parent_type": null,\n            "value": "foobar",\n            "parent_id": null,\n            "type": "keyword",\n            "id": null\n          },\n          "error_messages": [\n            "Advertisers and Campaigns only accept excluded targeting attributes."\n          ]\n        }\n      ]\n    }',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(KeywordsSchema) } },
        },
        '201': {
          description: 'Resource create operation completed successfully.',
          content: { 'application/json': { schema: resolver(KeywordsSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['keywords'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', KeywordsCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/keywords',
    describeRoute({
      operationId: 'keywords/update',
      summary: 'Update keywords',
      description:
        "  Update one or more keywords' bid and archived fields. Archiving\n  a keyword effectively deletes it - keywords no longer receive metrics and\n  are no longer visible within the parent entity's keywords list.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(KeywordsSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['keywords'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', KeywordsUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/keywords/metrics',
    describeRoute({
      operationId: 'country_keywords_metrics/get',
      summary: "Get country's keyword metrics",
      description:
        '  See keyword metrics for a specified country, aggregated across all of Pinterest.\n  (Definitions are available from the "Get delivery metrics definitions"\n  [API endpoint](/docs/api/v5/#operation/delivery_metrics/get)).',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(KeywordsMetricsArrayResponseSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }, { client_credentials: ['ads:read'] }],
      tags: ['keywords'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator(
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
    describeRoute({
      operationId: 'labels/list',
      summary: 'List labels',
      description:
        '[Closed beta](/docs/getting-started/using-beta-and-restricted-features/)\n\nSee a list of labels for assets that your account owns, and filter the list by different criteria.\nIf no filter is provided, it will default to labels associated with the ad account id.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  bookmark: v.optional(v.nullable(v.string())),
                  items: v.array(LabelSchema),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['labels'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator(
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
    describeRoute({
      operationId: 'labels/create',
      summary: 'Create labels',
      description:
        '[Closed beta](/docs/getting-started/using-beta-and-restricted-features/)\n\nApply one or more labels to a campaign.\nFuture releases may support labels for other [entities](/docs/key-concepts/pinterest-entities/).\nCurrently, you can apply brand and custom labels. Future releases will provide more options.\n\n**Note:** You can only apply one brand label to a campaign. You can apply 30 custom labels to a campaign.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(LabelsResponseSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['labels'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', LabelCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/labels',
    describeRoute({
      operationId: 'labels/update',
      summary: 'Update labels',
      description:
        '[Closed beta](/docs/getting-started/using-beta-and-restricted-features/)\n\nChange the properties of one or more labels.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(LabelsResponseSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['labels'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', LabelUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/labels/:label_id/apply',
    describeRoute({
      operationId: 'labels/apply',
      summary: 'Apply label to entity',
      description:
        '  [Closed beta](/docs/getting-started/using-beta-and-restricted-features/)\n\n  Apply a label to one or more campaigns.\n  Future releases may support labels for other [entities](/docs/key-concepts/pinterest-entities/) in addition to campaigns.\n  Currently, you can apply **brand** and **custom** labels. Future releases will provide more options.\n\n  **Note:** You can only apply one brand label to a campaign. You can apply up to 30 custom labels to a campaign.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(LabeledEntitiesSchema) } },
        },
        '201': {
          description: 'Resource create operation completed successfully.',
          content: { 'application/json': { schema: resolver(LabeledEntitiesSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['labels'],
    }),
    validator(
      'param',
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        label_id: v.string(),
      }),
    ),
    validator('json', LabeledEntitiesCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/labels/:label_id/remove',
    describeRoute({
      operationId: 'labels/remove',
      summary: 'Remove label from entities',
      description:
        '  [Closed beta](/docs/getting-started/using-beta-and-restricted-features/)\n\n  Remove a label from one or more entities.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(LabeledEntitiesSchema) } },
        },
        '201': {
          description: 'Resource create operation completed successfully.',
          content: { 'application/json': { schema: resolver(LabeledEntitiesSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['labels'],
    }),
    validator(
      'param',
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        label_id: v.string(),
      }),
    ),
    validator('json', LabeledEntitiesCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/lead_forms',
    describeRoute({
      operationId: 'lead_forms/list',
      summary: 'List lead forms',
      description:
        "**This feature is currently in beta and not available to all apps, if you're interested in joining the beta, please reach out to your Pinterest account manager.**\n\nList lead forms associated with an ad account ID.\n\nFor more, see [Lead ads](https://help.pinterest.com/en/business/article/lead-ads).",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  bookmark: v.optional(v.nullable(v.string())),
                  items: v.array(LeadFormSchema),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['lead_forms'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator(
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
    describeRoute({
      operationId: 'lead_forms/create',
      summary: 'Create lead forms',
      description:
        "**This feature is currently in beta and not available to all apps, if you're interested in joining the beta, please reach out to your Pinterest account manager.**\n\nCreate lead forms. Lead forms are used in lead ads and allow you to control what text appears on the lead form's description, questions and confirmation sections.\n\nFor more, see [Lead ads](https://help.pinterest.com/en/business/article/lead-ads).",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  items: v.array(
                    v.partial(
                      v.object({
                        data: LeadFormSchema,
                        exceptions: v.array(PinterestLibBatchItemExceptionSchema),
                      }),
                    ),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['lead_forms'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', LeadFormsCreateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/lead_forms',
    describeRoute({
      operationId: 'lead_forms/update',
      summary: 'Update lead forms',
      description:
        "**This feature is currently in beta and not available to all apps, if you're interested in joining the beta, please reach out to your Pinterest account manager.**\n\nUpdate lead forms. Lead ads help you reach people who are actively looking for, and interested in, your goods and services. The lead form can be associated with an ad to allow people to fill out the form.\n\nFor more, see [Lead ads](https://help.pinterest.com/en/business/article/lead-ads).",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  items: v.array(
                    v.partial(
                      v.object({
                        data: LeadFormSchema,
                        exceptions: v.array(PinterestLibBatchItemExceptionSchema),
                      }),
                    ),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['lead_forms'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', LeadFormsUpdateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/lead_forms/:lead_form_id',
    describeRoute({
      operationId: 'lead_form/get',
      summary: 'Get lead form by id',
      description:
        "**This feature is currently in beta and not available to all apps, if you're interested in joining the beta, please reach out to your Pinterest account manager.**\n\nGets a lead form given it's ID. It must also be associated with the provided ad account ID.\n\nFor more, see [Lead ads](https://help.pinterest.com/en/business/article/lead-ads).",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(LeadFormSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['lead_forms'],
    }),
    validator(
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
    describeRoute({
      operationId: 'lead_form_test/create',
      summary: 'Create lead form test data',
      description:
        'Create lead form test data based on the list of answers provided as part of the body.\n- List of answers should follow the questions creation order.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(LeadFormTestSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['lead_forms'],
    }),
    validator(
      'param',
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        lead_form_id: v.pipe(v.string(), v.regex(/^\d+$/)),
      }),
    ),
    validator('json', LeadFormTestCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/leads/subscriptions',
    describeRoute({
      operationId: 'ad_accounts_subscriptions/get_list',
      summary: 'Get lead ads subscriptions',
      description:
        "Get the advertiser's list of lead ads subscriptions. Only requests for the OWNER or ADMIN of the ad_account will be allowed.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  bookmark: v.optional(v.nullable(v.string())),
                  items: v.array(LeadSubscriptionSchema),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['lead_ads'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator(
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
    describeRoute({
      operationId: 'ad_accounts_subscriptions/post',
      summary: 'Create lead ads subscription',
      description:
        'Create a lead ads webhook subscription.\nSubscriptions allow Pinterest to deliver lead data from Ads Manager directly to the subscriber. Subscriptions can exist for a specific lead form or at ad account level.\n  - Only requests for the OWNER or ADMIN of the ad_account will be allowed.\n  - Advertisers can set up multiple integrations using ad_account_id + lead_form_id but only one integration per unique records.\n  - For data security, egress lead data is encrypted with AES-256-GCM.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(LeadSubscriptionSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['lead_ads'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', LeadSubscriptionPostParamsCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/leads/subscriptions/:subscription_id',
    describeRoute({
      operationId: 'ad_accounts_subscriptions/get_by_id',
      summary: 'Get lead ads subscription by ID',
      description:
        "Get an existing lead ads webhook subscription by ID.\n  - Only requests for the OWNER or ADMIN of the ad_account will be allowed.'",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(LeadSubscriptionSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }, { client_credentials: ['ads:read'] }],
      tags: ['lead_ads'],
    }),
    validator(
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
    describeRoute({
      operationId: 'ad_accounts_subscriptions/del_by_id',
      summary: 'Delete lead ads subscription',
      description:
        "Delete an existing lead ads webhook subscription by ID.\n  - Only requests for the OWNER or ADMIN of the ad_account will be allowed.'",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(LeadSubscriptionSchema) } },
        },
        '204': { description: 'Resource deleted successfully.' },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['lead_ads'],
    }),
    validator(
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
    describeRoute({
      operationId: 'leads_export/create',
      summary: 'Create a request to export leads collected from a lead ad',
      description:
        "**This feature is currently in beta and not available to all apps. If you're interested in joining the beta, please reach out to your Pinterest account manager.**\n\nCreate an export of leads collected from a lead ad. This returns a `leads_export_id` token that you can use to download the export when it is ready.\n\nNote: Lead ad data will be available up to 30 days after the lead has been submitted.\n\nFor more, see [Lead ads](https://help.pinterest.com/en/business/article/lead-ads).",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(LeadsExportsSchema) } },
        },
        '201': {
          description: 'Resource create operation completed successfully.',
          content: { 'application/json': { schema: resolver(LeadsExportsSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['leads_export'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', LeadsExportsCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/leads_export/:leads_export_id',
    describeRoute({
      operationId: 'leads_export/get',
      summary: 'Get the lead export from the lead export create call',
      description:
        "**This feature is currently in beta and not available to all apps. If you're interested in joining the beta, please reach out to your Pinterest account manager.**\n\nGet the export of leads collected from a lead ad. This returns a URL to a list of lead export given a lead_export_id token returned from the create a lead export call. You can use the URL to download the report.\n\nNote: Lead ad data will be available up to 30 days after the lead has been submitted.\n\nFor more, see [Lead ads](https://help.pinterest.com/en/business/article/lead-ads).",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(LeadsExportResponseDataSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['leads_export'],
    }),
    validator(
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
    describeRoute({
      operationId: 'analytics/get_mmm_report',
      summary: 'Get advertiser Marketing Mix Modeling (MMM) report.',
      description:
        '    Get an mmm report for an ad account. This returns a URL to an\n    mmm metrics report given a token returned from the create mmm report endpoint.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(MMMReportSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['ad_accounts'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('query', v.object({ token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/mmm_reports',
    describeRoute({
      operationId: 'analytics/create_mmm_report',
      summary: 'Create a request for a Marketing Mix Modeling (MMM) report',
      description:
        "    This creates an asynchronous mmm report based on the given request.\n    It returns a token that you can use to download the report when it is\n    ready. NOTE: An additional limit of 5 queries per minute per advertiser\n    applies to this endpoint while it's in beta release.\n    For the ADVERTISER_PAID_SPEND_IN_DOLLAR,\n    ADVERTISER_PAID_ECPC_IN_DOLLAR, and ADVERTISER_PAID_ECPM_IN_DOLLAR\n    columns: if you receive bonus media, this value still includes that spend, and it will\n    need to be removed manually with support from your Pinterest account team for a\n    fully netted value. Over time, we'll also subtract bonus media and other incentives as\n    data becomes available. Production and other non-media fees are excluded.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(MMMReportSchema) } },
        },
        '201': {
          description: 'Resource create operation completed successfully.',
          content: { 'application/json': { schema: resolver(MMMReportSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['ad_accounts'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', MMMReportCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/msot/events',
    describeRoute({
      operationId: 'msot_events/create',
      summary: 'Send Measurement Source Of Truth (MSOT) attributed conversion events',
      description:
        '**This feature is currently in beta and not available to all apps.**\nIf you are interested in joining the beta, reach out to your Pinterest account manager.\n\nAdvertisers or their measurement partners can send attributed MSOT conversion events to Pinterest\nbased on their `ad_account_id`. The request body should be a JSON object.\n\n- These events will not be used in Reporting.',
      responses: {
        '200': { description: 'The request has succeeded.' },
        '201': {
          description: 'Resource create operation completed successfully.',
          content: { 'application/json': { schema: resolver(ConversionMSOTEventsSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['msot:write'] }],
      tags: ['msot_events'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', ConversionMSOTEventsCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/order_lines',
    describeRoute({
      operationId: 'order_lines/list',
      summary: 'Get order lines.',
      description: 'List existing order lines associated with an ad account.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  bookmark: v.optional(v.nullable(v.string())),
                  items: v.array(OrderLineSchema),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['order_lines'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator(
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
    describeRoute({
      operationId: 'order_lines/get',
      summary: 'Get order line',
      description: 'Get a specific existing order line associated with an ad account.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(OrderLineSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['order_lines'],
    }),
    validator(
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
    describeRoute({
      operationId: 'ad_pins/analytics',
      summary: 'Get pins analytics',
      description:
        "Get analytics for the pins given a campaign and pins in the specified `ad_account_id`, filtered by the specified options.\n- The token's user_account must either be the Owner of the specified ad account, or have one of the necessary roles granted to them via [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts): Admin, Analyst, Campaign Manager.\n- If granularity is not HOUR, the furthest back you can are allowed to pull data is 90 days before the current date in UTC time and the max time range supported is 90 days.\n- If granularity is HOUR, the furthest back you can are allowed to pull data is 8 days before the current date in UTC time and the max time range supported is 3 days. Data will not be provided for conversion metrics but will be available for non-conversion metrics.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(v.array(AdPinAnalyticsSchema)) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }, { client_credentials: ['ads:read'] }],
      tags: ['campaigns'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator(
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
    describeRoute({
      operationId: 'product_group_promotions/list',
      summary: 'Get product group promotions',
      description:
        'List existing product group promotions associated with an ad account.\n\nInclude either ad_group_id or product_group_promotion_ids in your request.\n\n**Note:** ad_group_ids and product_group_promotion_ids are mutually exclusive parameters.\nOnly provide one. If multiple options are provided, product_group_promotion_ids takes precedence over ad_group_ids. If none are provided, the endpoint returns an error.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  bookmark: v.optional(v.nullable(v.string())),
                  items: v.array(ProductGroupPromotionSchema),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['product_group_promotions'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator(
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
    describeRoute({
      operationId: 'product_group_promotions/create',
      summary: 'Create product group promotions',
      description:
        "Add one or more product groups from your catalog to an existing ad group. (Product groups added to an ad group are a 'product group promotion.')",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(ProductGroupPromotionsSchema) } },
        },
        '201': {
          description: 'Resource create operation completed successfully.',
          content: { 'application/json': { schema: resolver(ProductGroupPromotionsSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['product_group_promotions'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', ProductGroupPromotionsCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/product_group_promotions',
    describeRoute({
      operationId: 'product_group_promotions/update',
      summary: 'Update product group promotions',
      description: 'Update multiple existing Product Group Promotions (by product_group_id)',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(ProductGroupPromotionsSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['product_group_promotions'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', ProductGroupPromotionsUpdateWithRequiredBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/product_group_promotions/:product_group_promotion_id',
    describeRoute({
      operationId: 'product_group_promotions/get',
      summary: 'Get a product group promotion by id',
      description: 'Get a product group promotion by id',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(ProductGroupPromotionSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['product_group_promotions'],
    }),
    validator(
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
    describeRoute({
      operationId: 'product_groups/analytics',
      summary: 'Get product group analytics',
      description:
        "Get analytics for the specified product groups in the specified `ad_account_id`, filtered by the specified options.\n\n- The token's user_account must either be the Owner of the specified ad account, or have one of the necessary roles granted to them via [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts): Admin, Analyst, Campaign Manager.\n- If granularity is not HOUR, you can pull data from up to 90 days before the current date in UTC time, with a maximum time range of 90 days.\n- If granularity is HOUR, you can pull data from up to 8 days before the current date in UTC time, with a maximum time range of 3 days.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(v.array(ProductGroupAnalyticsItemsSchema)) },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }, { client_credentials: ['ads:read'] }],
      tags: ['product_group_promotions'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator(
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
    describeRoute({
      operationId: 'get_ad_groups_by_promotion_ids/list',
      summary: 'List of ad groups using promotions IDs.',
      description: '  Get a list of ad groups that are associated with those promotion ids',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  bookmark: v.optional(v.nullable(v.string())),
                  items: v.array(AdGroupSchema),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['ad_groups'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator(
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
    describeRoute({
      operationId: 'promotions/list',
      summary: 'Get promotions',
      description:
        'Gets all promotions associated with an ad account ID that can be\napplied to an ad group. Can be either internally-saved promotions or external\npromotions imported from a commerce integration.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  bookmark: v.optional(v.nullable(v.string())),
                  items: v.array(PromotionSchema),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['promotions'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator(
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
    describeRoute({
      operationId: 'promotions/create',
      summary: 'Create promotions',
      description: 'Create multiple new promotions.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(PromotionsResponseSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['promotions'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', PromotionCreateBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/promotions',
    describeRoute({
      operationId: 'promotions/update',
      summary: 'Update promotions',
      description: 'Update multiple promotions.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(PromotionsResponseSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['promotions'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', PromotionUpdateBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/promotions/:promotion_id',
    describeRoute({
      operationId: 'promotions/get',
      summary: 'Get promotion by id',
      description:
        'Get a promotion by its Pinterest-specific id. It must be associated with the provided ad account id.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(PromotionSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['promotions'],
    }),
    validator(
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
    describeRoute({
      operationId: 'promotions/delete',
      summary: 'Delete promotion by id',
      description: 'Delete a promotion within Pinterest.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(PromotionSchema) } },
        },
        '204': { description: 'Resource deleted successfully.' },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['promotions'],
    }),
    validator(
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
    describeRoute({
      operationId: 'publisher_blocklists/read',
      summary: 'Get ad account publisher blocklist',
      description:
        'Get the publisher blocklist for an ad account included in the offsite placement advertiser allowlist.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(PublisherBlocklistFieldsSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['publisher_blocklists'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/publisher_blocklists',
    describeRoute({
      operationId: 'publisher_blocklists/update',
      summary: 'Update ad account publisher blocklist',
      description:
        'Replace the publisher blocklist for an ad account included in the offsite placement advertiser allowlist.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(PublisherBlocklistFieldsSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['publisher_blocklists'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', PublisherBlocklistUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/reports',
    describeRoute({
      operationId: 'analytics/get_report',
      summary: 'Get the account analytics report created by the async call',
      description:
        "  This returns a URL to an analytics report given a token returned from the post request report creation call.\n  You can use the URL to download the report. The link is valid for five minutes and the report is valid for one hour.\n  - The token's user_account must either be the Owner of the specified ad account, or have one of the necessary roles granted to them via [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts): Admin, Analyst, Campaign Manager.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(AdsAnalyticsGetAsyncResponseSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['ad_accounts'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('query', v.object({ token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/reports',
    describeRoute({
      operationId: 'analytics/create_report',
      summary: 'Create async request for an account analytics report',
      description:
        "  This returns a token that you can use to download the report when it is ready.\n  Note that this endpoint requires the parameters to be passed as JSON-formatted in the request body. This endpoint does not support URL query parameters.\n  - The token's user_account must either be the Owner of the specified ad account, or have one of the necessary roles granted to them via [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts): Admin, Analyst, Campaign Manager.\n  - If granularity is not HOUR, you can pull data from up to 914 days before the current date in UTC time, with a maximum time range of 186 days.\n  - If granularity is HOUR, you can pull data from up to 8 days before the current date in UTC time, with a maximum time range of 3 days.\n  - If level is PRODUCT_ITEM, you can pull data from up to 92 days before the current date in UTC time, with a maximum time range of 31 days.\n  - If level is PRODUCT_ITEM, ad_ids and ad_statuses parameters are not allowed. Any columns related to pin promotion and ad is not allowed either.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(AdsAnalyticsCreateAsyncResponseSchema) },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['ad_accounts'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', AdsAnalyticsCreateAsyncRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/reports/brand_category_sku',
    describeRoute({
      operationId: 'analytics/get_conversion_product_report',
      summary: 'Get advertiser brand, category, SKU report',
      description:
        '  [Restricted](/docs/getting-started/using-beta-and-restricted-features/)\n  Get a brand, category, SKU report for an ad account. This call returns the URL for the report that matches the token returned in the request to the Create brand, category, SKU report endpoint.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(ConversionProductReportSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['ad_accounts'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('query', v.object({ token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/reports/brand_category_sku',
    describeRoute({
      operationId: 'analytics/create_conversion_product_report',
      summary: 'Create a request for a brand, category, SKU report',
      description:
        '  [Restricted](/docs/getting-started/using-beta-and-restricted-features/)\n  This creates an asynchronous brand, category, SKU report based on the given request. This request returns a token that you can use to download the report when it is ready.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(ConversionProductReportSchema) } },
        },
        '201': {
          description: 'Resource create operation completed successfully.',
          content: { 'application/json': { schema: resolver(ConversionProductReportSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['ad_accounts'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', ConversionProductReportCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_accounts/:ad_account_id/sandbox',
    describeRoute({
      operationId: 'sandbox/delete',
      summary: 'Delete ads data for ad account in API Sandbox',
      description:
        'Delete an ad account and all the ads data associated with that account.\nA string message is returned indicating the status of the delete operation.\n\nNote: This endpoint is only allowed in the Pinterest API Sandbox (https://api-sandbox.pinterest.com/v5).\nGo to /docs/developer-tools/sandbox/ for more information.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(v.string()) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['ad_accounts'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/schedules',
    describeRoute({
      operationId: 'schedules/list',
      summary: 'Get Schedules',
      description: 'Get schedules for a specific advertiser',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  bookmark: v.optional(v.nullable(v.string())),
                  items: v.array(ScheduleSchema),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['schedules'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator(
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
    describeRoute({
      operationId: 'schedules/create',
      summary: 'Create schedules',
      description: 'Batch create schedules',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                v.array(
                  v.object({
                    data: v.pipe(
                      v.union([
                        ScheduleSchema,
                        v.object({
                          id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
                          schedule_id: v.pipe(
                            v.pipe(v.string(), v.regex(/^\d+$/)),
                            v.description('Schedule ID.'),
                          ),
                          exceptions: PinterestLibErrorSchema,
                        }),
                      ]),
                      v.description(
                        'Created/updated resource on success or error details on failure',
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '201': {
          description: 'Resource create operation completed successfully.',
          content: { 'application/json': { schema: resolver(v.array(ScheduleSchema)) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['schedules'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', v.array(ScheduleCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/schedules',
    describeRoute({
      operationId: 'schedules/update',
      summary: 'Update schedules',
      description: 'Update one or more schedules',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                v.array(
                  v.object({
                    data: v.pipe(
                      v.union([
                        ScheduleSchema,
                        v.object({
                          id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
                          schedule_id: v.pipe(
                            v.pipe(v.string(), v.regex(/^\d+$/)),
                            v.description('Schedule ID.'),
                          ),
                          exceptions: PinterestLibErrorSchema,
                        }),
                      ]),
                      v.description(
                        'Created/updated resource on success or error details on failure',
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['schedules'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', v.array(ScheduleBatchUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ssio/accounts',
    describeRoute({
      operationId: 'ssio_accounts/get',
      summary: 'Get Salesforce account details including bill-to information.',
      description:
        "  Get Salesforce account details including bill-to information to be used in insertion orders process for `ad_account_id`.\n  - The token's `user_account` must either be the owner of the specified ad account, or have one of the necessary roles granted via [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts): Admin, Finance, Campaign.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(SSIOAccountSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['billing'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_accounts/:ad_account_id/ssio/insertion_orders',
    describeRoute({
      operationId: 'ssio_insertion_order/create',
      summary: 'Create insertion order through SSIO.',
      description:
        "  Create insertion order through SSIO for `ad_account_id`.\n  - The token's `user_account` must either be the owner of the specified ad account, or have one of the necessary roles granted via [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts): Admin, Finance, Campaign.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(SSIOInsertionOrderSchema) } },
        },
        '201': {
          description: 'Resource create operation completed successfully.',
          content: { 'application/json': { schema: resolver(SSIOInsertionOrderSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['billing'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', SSIOInsertionOrderCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/ssio/insertion_orders',
    describeRoute({
      operationId: 'ssio_insertion_order/edit',
      summary: 'Edit insertion order through SSIO.',
      description:
        "  Edit insertion order through SSIO for `ad_account_id`.\n  - The token's `user_account` must either be the owner of the specified ad account, or have one of the necessary roles granted via [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts): Admin, Finance, Campaign.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(SSIOInsertionOrderSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['billing'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', SSIOInsertionOrderUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/ssio/insertion_orders/status',
    describeRoute({
      operationId: 'ssio_insertion_orders_status/get_by_ad_account',
      summary: 'Get insertion order status by ad account id.',
      description:
        "  Get insertion order status for `ad_account_id`.\n  - The token's `user_account` must either be the owner of the specified ad account, or have one of the necessary roles granted via [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts): Admin, Finance, Campaign.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  bookmark: v.optional(v.nullable(v.string())),
                  items: v.array(SSIOInsertionOrderStatusSchema),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['billing'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator(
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
    describeRoute({
      operationId: 'ssio_insertion_orders_status/get_by_pin_order_id',
      summary: 'Get insertion order status by pin order id.',
      description:
        "  Get insertion order status for `pin_order_id`.\n  - The token's `user_account` must either be the owner of the specified ad account, or have one of the necessary roles granted via [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts): Admin, Finance, Campaign.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(SSIOInsertionOrderStatusResponseSchema) },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['billing'],
    }),
    validator(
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
    describeRoute({
      operationId: 'ssio_order_lines/get_by_ad_account',
      summary: 'Get Salesforce order lines by ad account id.',
      description:
        "  Get Salesforce order lines for account id `ad_account_id`.\n  - The token's `user_account` must either be the owner of the specified ad account, or have one of the necessary roles granted via [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts): Admin, Finance, Campaign.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  bookmark: v.optional(v.nullable(v.string())),
                  items: v.array(SSIOOrderLineSchema),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['billing'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator(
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
    describeRoute({
      operationId: 'ad_account_targeting_analytics/get',
      summary: 'Get targeting analytics for an ad account',
      description:
        'Get targeting analytics for an ad account.\nFor the requested account and metrics, the response will include the requested metric information\n(e.g. SPEND_IN_DOLLAR) for the requested target type (e.g. "age_bucket") for applicable values (e.g. "45-49"). <p/>\n\n* The token\'s user_account must either be the Owner of the specified ad account, or have one of the necessary roles granted to them via [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts): Admin, Analyst, Campaign Manager.\n* If granularity is not HOUR, you can pull data from up to 90 days before the current date in UTC time, with a maximum time range of 90 days.\n* If granularity is HOUR, you can pull data from up to 8 days before the current date in UTC time, with a maximum time range of 3 days.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(MetricsResponseSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }, { client_credentials: ['ads:read'] }],
      tags: ['ad_accounts'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator(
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
    describeRoute({
      operationId: 'targeting_template/list',
      summary: 'List targeting templates',
      description: 'Get a list of the targeting templates in the specified `ad_account_id`',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  bookmark: v.optional(v.nullable(v.string())),
                  items: v.array(TargetingTemplateSchema),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }, { client_credentials: ['ads:read'] }],
      tags: ['targeting_template'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator(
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
    describeRoute({
      operationId: 'targeting_template/create',
      summary: 'Create targeting templates',
      description:
        'Targeting templates allow advertisers to save a set of targeting details including audience lists, keywords & interest, demographics, and placements to use more than once during the campaign creation process.\n\nTemplates can be used to build out basic targeting criteria that you plan to use across campaigns and to reuse performance targeting from prior campaigns for new campaigns.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(TargetingTemplateSchema) } },
        },
        '201': {
          description: 'Resource create operation completed successfully.',
          content: { 'application/json': { schema: resolver(TargetingTemplateSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['targeting_template'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', TargetingTemplateCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ad_accounts/:ad_account_id/targeting_templates',
    describeRoute({
      operationId: 'targeting_template/update',
      summary: 'Update targeting templates',
      description: 'Update the targeting template given advertiser ID and targeting template ID',
      responses: {
        '200': { description: 'The request has succeeded.' },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['targeting_template'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator('json', TargetingTemplateUpdateRequestReadOrUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_accounts/:ad_account_id/templates',
    describeRoute({
      operationId: 'templates/list',
      summary: 'List templates',
      description: 'Gets all Templates associated with an ad account ID.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  bookmark: v.optional(v.nullable(v.string())),
                  items: v.array(AccountTemplateSchema),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['ad_accounts'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator(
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
    describeRoute({
      operationId: 'analytics/create_template_report',
      summary: 'Create async request for an analytics report using a template',
      description:
        '  This takes a template ID and an optional custom timeframe and\n  constructs an asynchronous report based on the template. It returns\n  a token that you can use to download the report when it is ready.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(TemplateBasedReportSchema) } },
        },
        '201': {
          description: 'Resource create operation completed successfully.',
          content: { 'application/json': { schema: resolver(TemplateBasedReportSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['ad_accounts'],
    }),
    validator(
      'param',
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        template_id: v.pipe(v.string(), v.maxCodePoints(18)),
      }),
    ),
    validator(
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
    describeRoute({
      operationId: 'terms_of_service/get',
      summary: 'Get terms of service',
      description:
        'Get the text of the terms of service and see whether the advertiser has accepted the terms of service.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(TermsOfServiceSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['terms_of_service'],
    }),
    validator(
      'param',
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    validator(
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
