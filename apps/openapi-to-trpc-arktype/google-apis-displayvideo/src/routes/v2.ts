import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AdvertiserAdServerConfigSchema,
  AdvertiserBillingConfigSchema,
  AdvertiserCreativeConfigSchema,
  AdvertiserDataAccessConfigSchema,
  AdvertiserGeneralConfigSchema,
  AdvertiserSchema,
  AdvertiserTargetingConfigSchema,
  AgeRangeAssignedTargetingOptionDetailsSchema,
  AppAssignedTargetingOptionDetailsSchema,
  AppCategoryAssignedTargetingOptionDetailsSchema,
  AssetAssociationSchema,
  AssignedInventorySourceSchema,
  AssignedLocationSchema,
  AssignedTargetingOptionSchema,
  AssignedUserRoleSchema,
  AudienceGroupAssignedTargetingOptionDetailsSchema,
  AudioContentTypeAssignedTargetingOptionDetailsSchema,
  AudioVideoOffsetSchema,
  AuditAdvertiserResponseSchema,
  AuthorizedSellerStatusAssignedTargetingOptionDetailsSchema,
  BiddingStrategySchema,
  BrowserAssignedTargetingOptionDetailsSchema,
  BulkEditAdvertiserAssignedTargetingOptionsResponseSchema,
  BulkEditAssignedInventorySourcesResponseSchema,
  BulkEditAssignedLocationsResponseSchema,
  BulkEditAssignedTargetingOptionsResponseSchema,
  BulkEditAssignedUserRolesResponseSchema,
  BulkEditNegativeKeywordsResponseSchema,
  BulkEditPartnerAssignedTargetingOptionsResponseSchema,
  BulkEditSitesResponseSchema,
  BulkListAdGroupAssignedTargetingOptionsResponseSchema,
  BulkListAdvertiserAssignedTargetingOptionsResponseSchema,
  BulkListAssignedTargetingOptionsResponseSchema,
  BulkListCampaignAssignedTargetingOptionsResponseSchema,
  BulkListInsertionOrderAssignedTargetingOptionsResponseSchema,
  BulkUpdateLineItemsResponseSchema,
  BusinessChainAssignedTargetingOptionDetailsSchema,
  BusinessChainSearchTermsSchema,
  CampaignBudgetSchema,
  CampaignFlightSchema,
  CampaignGoalSchema,
  CampaignSchema,
  CarrierAndIspAssignedTargetingOptionDetailsSchema,
  CategoryAssignedTargetingOptionDetailsSchema,
  ChannelAssignedTargetingOptionDetailsSchema,
  ChannelSchema,
  CmTrackingAdSchema,
  CombinedAudienceSchema,
  ContactInfoListSchema,
  ContentDurationAssignedTargetingOptionDetailsSchema,
  ContentGenreAssignedTargetingOptionDetailsSchema,
  ContentInstreamPositionAssignedTargetingOptionDetailsSchema,
  ContentOutstreamPositionAssignedTargetingOptionDetailsSchema,
  ContentStreamTypeAssignedTargetingOptionDetailsSchema,
  ConversionCountingConfigSchema,
  CounterEventSchema,
  CreateAssetResponseSchema,
  CreateAssignedTargetingOptionsRequestSchema,
  CreativeConfigSchema,
  CreativeSchema,
  CustomBiddingAlgorithmSchema,
  CustomBiddingModelDetailsSchema,
  CustomBiddingScriptRefSchema,
  CustomBiddingScriptSchema,
  CustomListSchema,
  DayAndTimeAssignedTargetingOptionDetailsSchema,
  DeleteAssignedTargetingOptionsRequestSchema,
  DeviceMakeModelAssignedTargetingOptionDetailsSchema,
  DeviceTypeAssignedTargetingOptionDetailsSchema,
  DigitalContentLabelAssignedTargetingOptionDetailsSchema,
  DimensionsSchema,
  DuplicateLineItemResponseSchema,
  EditCustomerMatchMembersResponseSchema,
  EditGuaranteedOrderReadAccessorsResponseSchema,
  EditInventorySourceReadWriteAccessorsRequestAdvertisersUpdateSchema,
  EmptySchema,
  EnvironmentAssignedTargetingOptionDetailsSchema,
  ExchangeAssignedTargetingOptionDetailsSchema,
  ExitEventSchema,
  FirstAndThirdPartyAudienceSchema,
  FloodlightGroupSchema,
  FrequencyCapSchema,
  GenderAssignedTargetingOptionDetailsSchema,
  GeoRegionAssignedTargetingOptionDetailsSchema,
  GeoRegionSearchTermsSchema,
  GoogleAudienceSchema,
  GuaranteedOrderSchema,
  GuaranteedOrderStatusSchema,
  HouseholdIncomeAssignedTargetingOptionDetailsSchema,
  IdFilterSchema,
  InsertionOrderBudgetSchema,
  InsertionOrderSchema,
  IntegrationDetailsSchema,
  InventorySourceAccessorsSchema,
  InventorySourceAssignedTargetingOptionDetailsSchema,
  InventorySourceFilterSchema,
  InventorySourceGroupAssignedTargetingOptionDetailsSchema,
  InventorySourceGroupSchema,
  InventorySourceSchema,
  InventorySourceStatusSchema,
  KeywordAssignedTargetingOptionDetailsSchema,
  LanguageAssignedTargetingOptionDetailsSchema,
  LineItemBudgetSchema,
  LineItemFlightSchema,
  LineItemSchema,
  ListAdvertiserAssignedTargetingOptionsResponseSchema,
  ListAdvertisersResponseSchema,
  ListAssignedInventorySourcesResponseSchema,
  ListAssignedLocationsResponseSchema,
  ListCampaignAssignedTargetingOptionsResponseSchema,
  ListCampaignsResponseSchema,
  ListChannelsResponseSchema,
  ListCombinedAudiencesResponseSchema,
  ListCreativesResponseSchema,
  ListCustomBiddingAlgorithmsResponseSchema,
  ListCustomBiddingScriptsResponseSchema,
  ListCustomListsResponseSchema,
  ListFirstAndThirdPartyAudiencesResponseSchema,
  ListGoogleAudiencesResponseSchema,
  ListGuaranteedOrdersResponseSchema,
  ListInsertionOrderAssignedTargetingOptionsResponseSchema,
  ListInsertionOrdersResponseSchema,
  ListInventorySourceGroupsResponseSchema,
  ListInventorySourcesResponseSchema,
  ListInvoicesResponseSchema,
  ListLineItemAssignedTargetingOptionsResponseSchema,
  ListLineItemsResponseSchema,
  ListLocationListsResponseSchema,
  ListManualTriggersResponseSchema,
  ListNegativeKeywordListsResponseSchema,
  ListNegativeKeywordsResponseSchema,
  ListPartnerAssignedTargetingOptionsResponseSchema,
  ListPartnersResponseSchema,
  ListSitesResponseSchema,
  ListTargetingOptionsResponseSchema,
  ListUsersResponseSchema,
  ListYoutubeAdGroupAdsResponseSchema,
  ListYoutubeAdGroupAssignedTargetingOptionsResponseSchema,
  ListYoutubeAdGroupsResponseSchema,
  LocationListSchema,
  LookupInvoiceCurrencyResponseSchema,
  ManualTriggerSchema,
  MobileAppSchema,
  MobileDeviceIdListSchema,
  NativeContentPositionAssignedTargetingOptionDetailsSchema,
  NegativeKeywordListAssignedTargetingOptionDetailsSchema,
  NegativeKeywordListSchema,
  NegativeKeywordSchema,
  ObaIconSchema,
  OmidAssignedTargetingOptionDetailsSchema,
  OnScreenPositionAssignedTargetingOptionDetailsSchema,
  OperatingSystemAssignedTargetingOptionDetailsSchema,
  OperationSchema,
  PacingSchema,
  ParentEntityFilterSchema,
  ParentalStatusAssignedTargetingOptionDetailsSchema,
  PartnerCostSchema,
  PartnerRevenueModelSchema,
  PartnerSchema,
  PerformanceGoalSchema,
  PoiAssignedTargetingOptionDetailsSchema,
  PoiSearchTermsSchema,
  ProximityLocationListAssignedTargetingOptionDetailsSchema,
  RateDetailsSchema,
  RegionalLocationListAssignedTargetingOptionDetailsSchema,
  ReplaceNegativeKeywordsResponseSchema,
  ReplaceSitesResponseSchema,
  ReviewStatusInfoSchema,
  ScriptErrorSchema,
  SearchTargetingOptionsResponseSchema,
  SensitiveCategoryAssignedTargetingOptionDetailsSchema,
  SessionPositionAssignedTargetingOptionDetailsSchema,
  SiteSchema,
  SubExchangeAssignedTargetingOptionDetailsSchema,
  TargetingExpansionConfigSchema,
  TargetingOptionSchema,
  ThirdPartyUrlSchema,
  ThirdPartyVerifierAssignedTargetingOptionDetailsSchema,
  TimeRangeSchema,
  TimerEventSchema,
  TranscodeSchema,
  UniversalAdIdSchema,
  UrlAssignedTargetingOptionDetailsSchema,
  UserRewardedContentAssignedTargetingOptionDetailsSchema,
  UserSchema,
  VideoPlayerSizeAssignedTargetingOptionDetailsSchema,
  ViewabilityAssignedTargetingOptionDetailsSchema,
  YoutubeAdGroupAdSchema,
  YoutubeAdGroupSchema,
  YoutubeAndPartnersSettingsSchema,
  YoutubeChannelAssignedTargetingOptionDetailsSchema,
  YoutubeVideoAssignedTargetingOptionDetailsSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2Advertisers: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'partnerId?': 'string',
      }),
    )
    .output(ListAdvertisersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Advertisers: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'adServerConfig?': AdvertiserAdServerConfigSchema.describe(
          'Required. Immutable. Ad server related settings of the advertiser.',
        ),
        'advertiserId?': type('string').describe(
          'Output only. The unique ID of the advertiser. Assigned by the system.',
        ),
        'billingConfig?': AdvertiserBillingConfigSchema.describe(
          'Billing related settings of the advertiser.',
        ),
        'creativeConfig?': AdvertiserCreativeConfigSchema.describe(
          'Required. Creative related settings of the advertiser.',
        ),
        'dataAccessConfig?': AdvertiserDataAccessConfigSchema.describe(
          'Settings that control how advertiser data may be accessed.',
        ),
        'displayName?': type('string').describe(
          'Required. The display name of the advertiser. Must be UTF-8 encoded with a maximum size of 240 bytes.',
        ),
        'entityStatus?': type(
          "'ENTITY_STATUS_UNSPECIFIED' | 'ENTITY_STATUS_ACTIVE' | 'ENTITY_STATUS_ARCHIVED' | 'ENTITY_STATUS_DRAFT' | 'ENTITY_STATUS_PAUSED' | 'ENTITY_STATUS_SCHEDULED_FOR_DELETION'",
        ).describe(
          'Required. Controls whether or not insertion orders and line items of the advertiser can spend their budgets and bid on inventory. * Accepted values are `ENTITY_STATUS_ACTIVE`, `ENTITY_STATUS_PAUSED` and `ENTITY_STATUS_SCHEDULED_FOR_DELETION`. * If set to `ENTITY_STATUS_SCHEDULED_FOR_DELETION`, the advertiser will be deleted 30 days from when it was first scheduled for deletion.',
        ),
        'generalConfig?': AdvertiserGeneralConfigSchema.describe(
          'Required. General settings of the advertiser.',
        ),
        'integrationDetails?': IntegrationDetailsSchema.describe(
          'Integration details of the advertiser. Only integrationCode is currently applicable to advertiser. Other fields of IntegrationDetails are not supported and will be ignored if provided.',
        ),
        'name?': type('string').describe('Output only. The resource name of the advertiser.'),
        'partnerId?': type('string').describe(
          'Required. Immutable. The unique ID of the partner that the advertiser belongs to.',
        ),
        'prismaEnabled?': type('boolean').describe(
          'Whether integration with Mediaocean (Prisma) is enabled. By enabling this, you agree to the following: On behalf of my company, I authorize Mediaocean (Prisma) to send budget segment plans to Google, and I authorize Google to send corresponding reporting and invoices from DV360 to Mediaocean for the purposes of budget planning, billing, and reconciliation for this advertiser.',
        ),
        'servingConfig?': AdvertiserTargetingConfigSchema.describe(
          'Targeting settings related to ad serving of the advertiser.',
        ),
        'updateTime?': type('string').describe(
          'Output only. The timestamp when the advertiser was last updated. Assigned by the system.',
        ),
      }),
    )
    .output(AdvertiserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
      }),
    )
    .output(AdvertiserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2AdvertisersAdvertiserId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2AdvertisersAdvertiserId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        'updateMask?': 'string',
        'adServerConfig?': AdvertiserAdServerConfigSchema.describe(
          'Required. Immutable. Ad server related settings of the advertiser.',
        ),
        'billingConfig?': AdvertiserBillingConfigSchema.describe(
          'Billing related settings of the advertiser.',
        ),
        'creativeConfig?': AdvertiserCreativeConfigSchema.describe(
          'Required. Creative related settings of the advertiser.',
        ),
        'dataAccessConfig?': AdvertiserDataAccessConfigSchema.describe(
          'Settings that control how advertiser data may be accessed.',
        ),
        'displayName?': type('string').describe(
          'Required. The display name of the advertiser. Must be UTF-8 encoded with a maximum size of 240 bytes.',
        ),
        'entityStatus?': type(
          "'ENTITY_STATUS_UNSPECIFIED' | 'ENTITY_STATUS_ACTIVE' | 'ENTITY_STATUS_ARCHIVED' | 'ENTITY_STATUS_DRAFT' | 'ENTITY_STATUS_PAUSED' | 'ENTITY_STATUS_SCHEDULED_FOR_DELETION'",
        ).describe(
          'Required. Controls whether or not insertion orders and line items of the advertiser can spend their budgets and bid on inventory. * Accepted values are `ENTITY_STATUS_ACTIVE`, `ENTITY_STATUS_PAUSED` and `ENTITY_STATUS_SCHEDULED_FOR_DELETION`. * If set to `ENTITY_STATUS_SCHEDULED_FOR_DELETION`, the advertiser will be deleted 30 days from when it was first scheduled for deletion.',
        ),
        'generalConfig?': AdvertiserGeneralConfigSchema.describe(
          'Required. General settings of the advertiser.',
        ),
        'integrationDetails?': IntegrationDetailsSchema.describe(
          'Integration details of the advertiser. Only integrationCode is currently applicable to advertiser. Other fields of IntegrationDetails are not supported and will be ignored if provided.',
        ),
        'name?': type('string').describe('Output only. The resource name of the advertiser.'),
        'partnerId?': type('string').describe(
          'Required. Immutable. The unique ID of the partner that the advertiser belongs to.',
        ),
        'prismaEnabled?': type('boolean').describe(
          'Whether integration with Mediaocean (Prisma) is enabled. By enabling this, you agree to the following: On behalf of my company, I authorize Mediaocean (Prisma) to send budget segment plans to Google, and I authorize Google to send corresponding reporting and invoices from DV360 to Mediaocean for the purposes of budget planning, billing, and reconciliation for this advertiser.',
        ),
        'servingConfig?': AdvertiserTargetingConfigSchema.describe(
          'Targeting settings related to ad serving of the advertiser.',
        ),
        'updateTime?': type('string').describe(
          'Output only. The timestamp when the advertiser was last updated. Assigned by the system.',
        ),
      }),
    )
    .output(AdvertiserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdAssets: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
      }),
    )
    .output(CreateAssetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdCampaigns: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListCampaignsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdCampaigns: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        'campaignBudgets?': type(CampaignBudgetSchema)
          .array()
          .describe(
            'The list of budgets available to this campaign. If this field is not set, the campaign uses an unlimited budget.',
          ),
        'campaignFlight?': CampaignFlightSchema.describe(
          'Required. The planned spend and duration of the campaign.',
        ),
        'campaignGoal?': CampaignGoalSchema.describe('Required. The goal of the campaign.'),
        'campaignId?': type('string').describe(
          'Output only. The unique ID of the campaign. Assigned by the system.',
        ),
        'displayName?': type('string').describe(
          'Required. The display name of the campaign. Must be UTF-8 encoded with a maximum size of 240 bytes.',
        ),
        'entityStatus?': type(
          "'ENTITY_STATUS_UNSPECIFIED' | 'ENTITY_STATUS_ACTIVE' | 'ENTITY_STATUS_ARCHIVED' | 'ENTITY_STATUS_DRAFT' | 'ENTITY_STATUS_PAUSED' | 'ENTITY_STATUS_SCHEDULED_FOR_DELETION'",
        ).describe(
          'Required. Controls whether or not the insertion orders under this campaign can spend their budgets and bid on inventory. * Accepted values are `ENTITY_STATUS_ACTIVE`, `ENTITY_STATUS_ARCHIVED`, and `ENTITY_STATUS_PAUSED`. * For CreateCampaign method, `ENTITY_STATUS_ARCHIVED` is not allowed.',
        ),
        'frequencyCap?': FrequencyCapSchema.describe(
          'Required. The frequency cap setting of the campaign.',
        ),
        'name?': type('string').describe('Output only. The resource name of the campaign.'),
        'updateTime?': type('string').describe(
          'Output only. The timestamp when the campaign was last updated. Assigned by the system.',
        ),
      }),
    )
    .output(CampaignSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdCampaignsCampaignId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        campaignId: 'string',
      }),
    )
    .output(CampaignSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2AdvertisersAdvertiserIdCampaignsCampaignId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        campaignId: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2AdvertisersAdvertiserIdCampaignsCampaignId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        campaignId: 'string',
        'updateMask?': 'string',
        'campaignBudgets?': type(CampaignBudgetSchema)
          .array()
          .describe(
            'The list of budgets available to this campaign. If this field is not set, the campaign uses an unlimited budget.',
          ),
        'campaignFlight?': CampaignFlightSchema.describe(
          'Required. The planned spend and duration of the campaign.',
        ),
        'campaignGoal?': CampaignGoalSchema.describe('Required. The goal of the campaign.'),
        'displayName?': type('string').describe(
          'Required. The display name of the campaign. Must be UTF-8 encoded with a maximum size of 240 bytes.',
        ),
        'entityStatus?': type(
          "'ENTITY_STATUS_UNSPECIFIED' | 'ENTITY_STATUS_ACTIVE' | 'ENTITY_STATUS_ARCHIVED' | 'ENTITY_STATUS_DRAFT' | 'ENTITY_STATUS_PAUSED' | 'ENTITY_STATUS_SCHEDULED_FOR_DELETION'",
        ).describe(
          'Required. Controls whether or not the insertion orders under this campaign can spend their budgets and bid on inventory. * Accepted values are `ENTITY_STATUS_ACTIVE`, `ENTITY_STATUS_ARCHIVED`, and `ENTITY_STATUS_PAUSED`. * For CreateCampaign method, `ENTITY_STATUS_ARCHIVED` is not allowed.',
        ),
        'frequencyCap?': FrequencyCapSchema.describe(
          'Required. The frequency cap setting of the campaign.',
        ),
        'name?': type('string').describe('Output only. The resource name of the campaign.'),
        'updateTime?': type('string').describe(
          'Output only. The timestamp when the campaign was last updated. Assigned by the system.',
        ),
      }),
    )
    .output(CampaignSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdCampaignsCampaignIdTargetingTypesTargetingTypeAssignedTargetingOptions:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          advertiserId: 'string',
          campaignId: 'string',
          targetingType: type.enumerated(
            'TARGETING_TYPE_UNSPECIFIED',
            'TARGETING_TYPE_CHANNEL',
            'TARGETING_TYPE_APP_CATEGORY',
            'TARGETING_TYPE_APP',
            'TARGETING_TYPE_URL',
            'TARGETING_TYPE_DAY_AND_TIME',
            'TARGETING_TYPE_AGE_RANGE',
            'TARGETING_TYPE_REGIONAL_LOCATION_LIST',
            'TARGETING_TYPE_PROXIMITY_LOCATION_LIST',
            'TARGETING_TYPE_GENDER',
            'TARGETING_TYPE_VIDEO_PLAYER_SIZE',
            'TARGETING_TYPE_USER_REWARDED_CONTENT',
            'TARGETING_TYPE_PARENTAL_STATUS',
            'TARGETING_TYPE_CONTENT_INSTREAM_POSITION',
            'TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION',
            'TARGETING_TYPE_DEVICE_TYPE',
            'TARGETING_TYPE_AUDIENCE_GROUP',
            'TARGETING_TYPE_BROWSER',
            'TARGETING_TYPE_HOUSEHOLD_INCOME',
            'TARGETING_TYPE_ON_SCREEN_POSITION',
            'TARGETING_TYPE_THIRD_PARTY_VERIFIER',
            'TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION',
            'TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION',
            'TARGETING_TYPE_ENVIRONMENT',
            'TARGETING_TYPE_CARRIER_AND_ISP',
            'TARGETING_TYPE_OPERATING_SYSTEM',
            'TARGETING_TYPE_DEVICE_MAKE_MODEL',
            'TARGETING_TYPE_KEYWORD',
            'TARGETING_TYPE_NEGATIVE_KEYWORD_LIST',
            'TARGETING_TYPE_VIEWABILITY',
            'TARGETING_TYPE_CATEGORY',
            'TARGETING_TYPE_INVENTORY_SOURCE',
            'TARGETING_TYPE_LANGUAGE',
            'TARGETING_TYPE_AUTHORIZED_SELLER_STATUS',
            'TARGETING_TYPE_GEO_REGION',
            'TARGETING_TYPE_INVENTORY_SOURCE_GROUP',
            'TARGETING_TYPE_EXCHANGE',
            'TARGETING_TYPE_SUB_EXCHANGE',
            'TARGETING_TYPE_POI',
            'TARGETING_TYPE_BUSINESS_CHAIN',
            'TARGETING_TYPE_CONTENT_DURATION',
            'TARGETING_TYPE_CONTENT_STREAM_TYPE',
            'TARGETING_TYPE_NATIVE_CONTENT_POSITION',
            'TARGETING_TYPE_OMID',
            'TARGETING_TYPE_AUDIO_CONTENT_TYPE',
            'TARGETING_TYPE_CONTENT_GENRE',
            'TARGETING_TYPE_YOUTUBE_VIDEO',
            'TARGETING_TYPE_YOUTUBE_CHANNEL',
            'TARGETING_TYPE_SESSION_POSITION',
          ),
          'filter?': 'string',
          'orderBy?': 'string',
          'pageSize?': 'number.integer',
          'pageToken?': 'string',
        }),
      )
      .output(ListCampaignAssignedTargetingOptionsResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV2AdvertisersAdvertiserIdCampaignsCampaignIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          advertiserId: 'string',
          campaignId: 'string',
          targetingType: type.enumerated(
            'TARGETING_TYPE_UNSPECIFIED',
            'TARGETING_TYPE_CHANNEL',
            'TARGETING_TYPE_APP_CATEGORY',
            'TARGETING_TYPE_APP',
            'TARGETING_TYPE_URL',
            'TARGETING_TYPE_DAY_AND_TIME',
            'TARGETING_TYPE_AGE_RANGE',
            'TARGETING_TYPE_REGIONAL_LOCATION_LIST',
            'TARGETING_TYPE_PROXIMITY_LOCATION_LIST',
            'TARGETING_TYPE_GENDER',
            'TARGETING_TYPE_VIDEO_PLAYER_SIZE',
            'TARGETING_TYPE_USER_REWARDED_CONTENT',
            'TARGETING_TYPE_PARENTAL_STATUS',
            'TARGETING_TYPE_CONTENT_INSTREAM_POSITION',
            'TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION',
            'TARGETING_TYPE_DEVICE_TYPE',
            'TARGETING_TYPE_AUDIENCE_GROUP',
            'TARGETING_TYPE_BROWSER',
            'TARGETING_TYPE_HOUSEHOLD_INCOME',
            'TARGETING_TYPE_ON_SCREEN_POSITION',
            'TARGETING_TYPE_THIRD_PARTY_VERIFIER',
            'TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION',
            'TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION',
            'TARGETING_TYPE_ENVIRONMENT',
            'TARGETING_TYPE_CARRIER_AND_ISP',
            'TARGETING_TYPE_OPERATING_SYSTEM',
            'TARGETING_TYPE_DEVICE_MAKE_MODEL',
            'TARGETING_TYPE_KEYWORD',
            'TARGETING_TYPE_NEGATIVE_KEYWORD_LIST',
            'TARGETING_TYPE_VIEWABILITY',
            'TARGETING_TYPE_CATEGORY',
            'TARGETING_TYPE_INVENTORY_SOURCE',
            'TARGETING_TYPE_LANGUAGE',
            'TARGETING_TYPE_AUTHORIZED_SELLER_STATUS',
            'TARGETING_TYPE_GEO_REGION',
            'TARGETING_TYPE_INVENTORY_SOURCE_GROUP',
            'TARGETING_TYPE_EXCHANGE',
            'TARGETING_TYPE_SUB_EXCHANGE',
            'TARGETING_TYPE_POI',
            'TARGETING_TYPE_BUSINESS_CHAIN',
            'TARGETING_TYPE_CONTENT_DURATION',
            'TARGETING_TYPE_CONTENT_STREAM_TYPE',
            'TARGETING_TYPE_NATIVE_CONTENT_POSITION',
            'TARGETING_TYPE_OMID',
            'TARGETING_TYPE_AUDIO_CONTENT_TYPE',
            'TARGETING_TYPE_CONTENT_GENRE',
            'TARGETING_TYPE_YOUTUBE_VIDEO',
            'TARGETING_TYPE_YOUTUBE_CHANNEL',
            'TARGETING_TYPE_SESSION_POSITION',
          ),
          assignedTargetingOptionId: 'string',
        }),
      )
      .output(AssignedTargetingOptionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV2AdvertisersAdvertiserIdCampaignsCampaignIdListAssignedTargetingOptions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        campaignId: 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(BulkListCampaignAssignedTargetingOptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdChannels: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'partnerId?': 'string',
      }),
    )
    .output(ListChannelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdChannels: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        'partnerId?': 'string',
        'channelId?': type('string').describe(
          'Output only. The unique ID of the channel. Assigned by the system.',
        ),
        'displayName?': type('string').describe(
          'Required. The display name of the channel. Must be UTF-8 encoded with a maximum length of 240 bytes.',
        ),
        'name?': type('string').describe('Output only. The resource name of the channel.'),
        'negativelyTargetedLineItemCount?': type('string').describe(
          'Output only. Number of line items that are directly targeting this channel negatively.',
        ),
        'positivelyTargetedLineItemCount?': type('string').describe(
          'Output only. Number of line items that are directly targeting this channel positively.',
        ),
      }),
    )
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2AdvertisersAdvertiserIdChannelsChannelId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        channelId: 'string',
        'partnerId?': 'string',
        'updateMask?': 'string',
        'displayName?': type('string').describe(
          'Required. The display name of the channel. Must be UTF-8 encoded with a maximum length of 240 bytes.',
        ),
        'name?': type('string').describe('Output only. The resource name of the channel.'),
        'negativelyTargetedLineItemCount?': type('string').describe(
          'Output only. Number of line items that are directly targeting this channel negatively.',
        ),
        'positivelyTargetedLineItemCount?': type('string').describe(
          'Output only. Number of line items that are directly targeting this channel positively.',
        ),
      }),
    )
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdChannelsChannelIdSites: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        channelId: 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'partnerId?': 'string',
      }),
    )
    .output(ListSitesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2AdvertisersAdvertiserIdChannelsChannelIdSitesUrlOrAppId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        channelId: 'string',
        urlOrAppId: 'string',
        'partnerId?': 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdChannelsChannelIdSitesBulkEdit: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        channelId: 'string',
        'createdSites?': type(SiteSchema)
          .array()
          .describe('The sites to create in batch, specified as a list of Sites.'),
        'deletedSites?': type('string[]').describe(
          'The sites to delete in batch, specified as a list of site url_or_app_ids.',
        ),
        'partnerId?': type('string').describe(
          'The ID of the partner that owns the parent channel.',
        ),
      }),
    )
    .output(BulkEditSitesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdChannelsChannelIdSitesReplace: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        channelId: 'string',
        'newSites?': type(SiteSchema)
          .array()
          .describe(
            'The sites that will replace the existing sites assigned to the channel, specified as a list of Sites.',
          ),
        'partnerId?': type('string').describe(
          'The ID of the partner that owns the parent channel.',
        ),
      }),
    )
    .output(ReplaceSitesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdCreatives: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListCreativesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdCreatives: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        'additionalDimensions?': type(DimensionsSchema)
          .array()
          .describe(
            'Additional dimensions. Applicable when creative_type is one of: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE` * `CREATIVE_TYPE_NATIVE` * `CREATIVE_TYPE_NATIVE_SITE_SQUARE` * `CREATIVE_TYPE_LIGHTBOX` * `CREATIVE_TYPE_PUBLISHER_HOSTED` If this field is specified, width_pixels and height_pixels are both required and must be greater than or equal to 0.',
          ),
        'appendedTag?': type('string').describe(
          'Third-party HTML tracking tag to be appended to the creative tag.',
        ),
        'assets?': type(AssetAssociationSchema)
          .array()
          .describe('Required. Assets associated to this creative.'),
        'cmPlacementId?': type('string').describe(
          'Output only. The unique ID of the Campaign Manager 360 placement associated with the creative. This field is only applicable for creatives that are synced from Campaign Manager.',
        ),
        'cmTrackingAd?': CmTrackingAdSchema.describe(
          'The Campaign Manager 360 tracking ad associated with the creative. Optional for the following creative_type when created by an advertiser that uses both Campaign Manager 360 and third-party ad serving: * `CREATIVE_TYPE_NATIVE` * `CREATIVE_TYPE_NATIVE_SITE_SQUARE` Output only for other cases.',
        ),
        'companionCreativeIds?': type('string[]').describe(
          "The IDs of companion creatives for a video creative. You can assign existing display creatives (with image or HTML5 assets) to serve surrounding the publisher's video player. Companions display around the video player while the video is playing and remain after the video has completed. Creatives contain additional dimensions can not be companion creatives. This field is only supported for following creative_type: * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_VIDEO`",
        ),
        'counterEvents?': type(CounterEventSchema)
          .array()
          .describe(
            'Counter events for a rich media creative. Counters track the number of times that a user interacts with any part of a rich media creative in a specified way (mouse-overs, mouse-outs, clicks, taps, data loading, keyboard entries, etc.). Any event that can be captured in the creative can be recorded as a counter. Leave it empty or unset for creatives containing image assets only.',
          ),
        'createTime?': type('string').describe(
          'Output only. The timestamp when the creative was created. Assigned by the system.',
        ),
        'creativeAttributes?': type(
          "'CREATIVE_ATTRIBUTE_UNSPECIFIED' | 'CREATIVE_ATTRIBUTE_VAST' | 'CREATIVE_ATTRIBUTE_VPAID_LINEAR' | 'CREATIVE_ATTRIBUTE_VPAID_NON_LINEAR'",
        )
          .array()
          .describe(
            'Output only. A list of attributes of the creative that is generated by the system.',
          ),
        'creativeId?': type('string').describe(
          'Output only. The unique ID of the creative. Assigned by the system.',
        ),
        'creativeType?': type(
          "'CREATIVE_TYPE_UNSPECIFIED' | 'CREATIVE_TYPE_STANDARD' | 'CREATIVE_TYPE_EXPANDABLE' | 'CREATIVE_TYPE_VIDEO' | 'CREATIVE_TYPE_NATIVE' | 'CREATIVE_TYPE_TEMPLATED_APP_INSTALL' | 'CREATIVE_TYPE_NATIVE_SITE_SQUARE' | 'CREATIVE_TYPE_TEMPLATED_APP_INSTALL_INTERSTITIAL' | 'CREATIVE_TYPE_LIGHTBOX' | 'CREATIVE_TYPE_NATIVE_APP_INSTALL' | 'CREATIVE_TYPE_NATIVE_APP_INSTALL_SQUARE' | 'CREATIVE_TYPE_AUDIO' | 'CREATIVE_TYPE_PUBLISHER_HOSTED' | 'CREATIVE_TYPE_NATIVE_VIDEO' | 'CREATIVE_TYPE_TEMPLATED_APP_INSTALL_VIDEO'",
        ).describe('Required. Immutable. The type of the creative.'),
        'dimensions?': DimensionsSchema.describe(
          'Required. Primary dimensions of the creative. Applicable to all creative types. The value of width_pixels and height_pixels defaults to `0` when creative_type is one of: * `CREATIVE_TYPE_VIDEO` * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_NATIVE_VIDEO`',
        ),
        'displayName?': type('string').describe(
          'Required. The display name of the creative. Must be UTF-8 encoded with a maximum size of 240 bytes.',
        ),
        'dynamic?': type('boolean').describe(
          'Output only. Indicates whether the creative is dynamic.',
        ),
        'entityStatus?': type(
          "'ENTITY_STATUS_UNSPECIFIED' | 'ENTITY_STATUS_ACTIVE' | 'ENTITY_STATUS_ARCHIVED' | 'ENTITY_STATUS_DRAFT' | 'ENTITY_STATUS_PAUSED' | 'ENTITY_STATUS_SCHEDULED_FOR_DELETION'",
        ).describe(
          'Required. Controls whether or not the creative can serve. Accepted values are: * `ENTITY_STATUS_ACTIVE` * `ENTITY_STATUS_ARCHIVED` * `ENTITY_STATUS_PAUSED`',
        ),
        'exitEvents?': type(ExitEventSchema)
          .array()
          .describe(
            'Required. Exit events for this creative. An exit (also known as a click tag) is any area in your creative that someone can click or tap to open an advertiser\'s landing page. Every creative must include at least one exit. You can add an exit to your creative in any of the following ways: * Use Google Web Designer\'s tap area. * Define a JavaScript variable called "clickTag". * Use the Enabler (Enabler.exit()) to track exits in rich media formats.',
          ),
        'expandOnHover?': type('boolean').describe(
          'Optional. Indicates the creative will automatically expand on hover. Optional and only valid for third-party expandable creatives. Third-party expandable creatives are creatives with following hosting source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_EXPANDABLE`',
        ),
        'expandingDirection?': type(
          "'EXPANDING_DIRECTION_UNSPECIFIED' | 'EXPANDING_DIRECTION_NONE' | 'EXPANDING_DIRECTION_UP' | 'EXPANDING_DIRECTION_DOWN' | 'EXPANDING_DIRECTION_LEFT' | 'EXPANDING_DIRECTION_RIGHT' | 'EXPANDING_DIRECTION_UP_AND_LEFT' | 'EXPANDING_DIRECTION_UP_AND_RIGHT' | 'EXPANDING_DIRECTION_DOWN_AND_LEFT' | 'EXPANDING_DIRECTION_DOWN_AND_RIGHT' | 'EXPANDING_DIRECTION_UP_OR_DOWN' | 'EXPANDING_DIRECTION_LEFT_OR_RIGHT' | 'EXPANDING_DIRECTION_ANY_DIAGONAL'",
        ).describe(
          'Optional. Specifies the expanding direction of the creative. Required and only valid for third-party expandable creatives. Third-party expandable creatives are creatives with following hosting source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_EXPANDABLE`',
        ),
        'hostingSource?': type(
          "'HOSTING_SOURCE_UNSPECIFIED' | 'HOSTING_SOURCE_CM' | 'HOSTING_SOURCE_THIRD_PARTY' | 'HOSTING_SOURCE_HOSTED' | 'HOSTING_SOURCE_RICH_MEDIA'",
        ).describe('Required. Indicates where the creative is hosted.'),
        'html5Video?': type('boolean').describe(
          'Output only. Indicates the third-party VAST tag creative requires HTML5 Video support. Output only and only valid for third-party VAST tag creatives. Third-party VAST tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_VIDEO`',
        ),
        'iasCampaignMonitoring?': type('boolean').describe(
          'Indicates whether Integral Ad Science (IAS) campaign monitoring is enabled. To enable this for the creative, make sure the Advertiser.creative_config.ias_client_id has been set to your IAS client ID.',
        ),
        'integrationCode?': type('string').describe(
          'ID information used to link this creative to an external system. Must be UTF-8 encoded with a length of no more than 10,000 characters.',
        ),
        'jsTrackerUrl?': type('string').describe(
          'JavaScript measurement URL from supported third-party verification providers (ComScore, DoubleVerify, IAS, Moat). HTML script tags are not supported. This field is only writeable in following creative_type: * `CREATIVE_TYPE_NATIVE` * `CREATIVE_TYPE_NATIVE_SITE_SQUARE` * `CREATIVE_TYPE_NATIVE_VIDEO`',
        ),
        'lineItemIds?': type('string[]').describe(
          'Output only. The IDs of the line items this creative is associated with. To associate a creative to a line item, use LineItem.creative_ids instead.',
        ),
        'mediaDuration?': type('string').describe(
          'Output only. Media duration of the creative. Applicable when creative_type is one of: * `CREATIVE_TYPE_VIDEO` * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_NATIVE_VIDEO` * `CREATIVE_TYPE_PUBLISHER_HOSTED`',
        ),
        'mp3Audio?': type('boolean').describe(
          'Output only. Indicates the third-party audio creative supports MP3. Output only and only valid for third-party audio creatives. Third-party audio creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_AUDIO`',
        ),
        'name?': type('string').describe('Output only. The resource name of the creative.'),
        'notes?': type('string').describe(
          'User notes for this creative. Must be UTF-8 encoded with a length of no more than 20,000 characters.',
        ),
        'obaIcon?': ObaIconSchema.describe(
          'Specifies the OBA icon for a video creative. This field is only supported in following creative_type: * `CREATIVE_TYPE_VIDEO`',
        ),
        'oggAudio?': type('boolean').describe(
          'Output only. Indicates the third-party audio creative supports OGG. Output only and only valid for third-party audio creatives. Third-party audio creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_AUDIO`',
        ),
        'progressOffset?': AudioVideoOffsetSchema.describe(
          'Amount of time to play the video before counting a view. This field is required when skippable is true. This field is only supported for the following creative_type: * `CREATIVE_TYPE_VIDEO`',
        ),
        'requireHtml5?': type('boolean').describe(
          'Optional. Indicates that the creative relies on HTML5 to render properly. Optional and only valid for third-party tag creatives. Third-party tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE`',
        ),
        'requireMraid?': type('boolean').describe(
          'Optional. Indicates that the creative requires MRAID (Mobile Rich Media Ad Interface Definitions system). Set this if the creative relies on mobile gestures for interactivity, such as swiping or tapping. Optional and only valid for third-party tag creatives. Third-party tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE`',
        ),
        'requirePingForAttribution?': type('boolean').describe(
          'Optional. Indicates that the creative will wait for a return ping for attribution. Only valid when using a Campaign Manager 360 tracking ad with a third-party ad server parameter and the ${DC_DBM_TOKEN} macro. Optional and only valid for third-party tag creatives or third-party VAST tag creatives. Third-party tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE` Third-party VAST tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_VIDEO`',
        ),
        'reviewStatus?': ReviewStatusInfoSchema.describe(
          'Output only. The current status of the creative review process.',
        ),
        'skipOffset?': AudioVideoOffsetSchema.describe(
          'Amount of time to play the video before the skip button appears. This field is required when skippable is true. This field is only supported for the following creative_type: * `CREATIVE_TYPE_VIDEO`',
        ),
        'skippable?': type('boolean').describe(
          'Whether the user can choose to skip a video creative. This field is only supported for the following creative_type: * `CREATIVE_TYPE_VIDEO`',
        ),
        'thirdPartyTag?': type('string').describe(
          'Optional. The original third-party tag used for the creative. Required and only valid for third-party tag creatives. Third-party tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE`',
        ),
        'thirdPartyUrls?': type(ThirdPartyUrlSchema)
          .array()
          .describe(
            'Tracking URLs from third parties to track interactions with a video creative. This field is only supported for the following creative_type: * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_VIDEO` * `CREATIVE_TYPE_NATIVE_VIDEO`',
          ),
        'timerEvents?': type(TimerEventSchema)
          .array()
          .describe(
            'Timer custom events for a rich media creative. Timers track the time during which a user views and interacts with a specified part of a rich media creative. A creative can have multiple timer events, each timed independently. Leave it empty or unset for creatives containing image assets only.',
          ),
        'trackerUrls?': type('string[]').describe(
          "Tracking URLs for analytics providers or third-party ad technology vendors. The URLs must start with https (except on inventory that doesn't require SSL compliance). If using macros in your URL, use only macros supported by Display & Video 360. Standard URLs only, no IMG or SCRIPT tags. This field is only writeable in following creative_type: * `CREATIVE_TYPE_NATIVE` * `CREATIVE_TYPE_NATIVE_SITE_SQUARE` * `CREATIVE_TYPE_NATIVE_VIDEO`",
        ),
        'transcodes?': type(TranscodeSchema)
          .array()
          .describe(
            "Output only. Audio/Video transcodes. Display & Video 360 transcodes the main asset into a number of alternative versions that use different file formats or have different properties (resolution, audio bit rate, and video bit rate), each designed for specific video players or bandwidths. These transcodes give a publisher's system more options to choose from for each impression on your video and ensures that the appropriate file serves based on the viewer’s connection and screen size. This field is only supported in following creative_type: * `CREATIVE_TYPE_VIDEO` * `CREATIVE_TYPE_NATIVE_VIDEO` * `CREATIVE_TYPE_AUDIO`",
          ),
        'universalAdId?': UniversalAdIdSchema.describe(
          'Optional. An optional creative identifier provided by a registry that is unique across all platforms. Universal Ad ID is part of the VAST 4.0 standard. It can be modified after the creative is created. This field is only supported for the following creative_type: * `CREATIVE_TYPE_VIDEO`',
        ),
        'updateTime?': type('string').describe(
          'Output only. The timestamp when the creative was last updated, either by the user or system (e.g. creative review). Assigned by the system.',
        ),
        'vastTagUrl?': type('string').describe(
          'Optional. The URL of the VAST tag for a third-party VAST tag creative. Required and only valid for third-party VAST tag creatives. Third-party VAST tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_VIDEO`',
        ),
        'vpaid?': type('boolean').describe(
          'Output only. Indicates the third-party VAST tag creative requires VPAID (Digital Video Player-Ad Interface). Output only and only valid for third-party VAST tag creatives. Third-party VAST tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_VIDEO`',
        ),
      }),
    )
    .output(CreativeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdCreativesCreativeId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        creativeId: 'string',
      }),
    )
    .output(CreativeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2AdvertisersAdvertiserIdCreativesCreativeId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        creativeId: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2AdvertisersAdvertiserIdCreativesCreativeId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        creativeId: 'string',
        'updateMask?': 'string',
        'additionalDimensions?': type(DimensionsSchema)
          .array()
          .describe(
            'Additional dimensions. Applicable when creative_type is one of: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE` * `CREATIVE_TYPE_NATIVE` * `CREATIVE_TYPE_NATIVE_SITE_SQUARE` * `CREATIVE_TYPE_LIGHTBOX` * `CREATIVE_TYPE_PUBLISHER_HOSTED` If this field is specified, width_pixels and height_pixels are both required and must be greater than or equal to 0.',
          ),
        'appendedTag?': type('string').describe(
          'Third-party HTML tracking tag to be appended to the creative tag.',
        ),
        'assets?': type(AssetAssociationSchema)
          .array()
          .describe('Required. Assets associated to this creative.'),
        'cmPlacementId?': type('string').describe(
          'Output only. The unique ID of the Campaign Manager 360 placement associated with the creative. This field is only applicable for creatives that are synced from Campaign Manager.',
        ),
        'cmTrackingAd?': CmTrackingAdSchema.describe(
          'The Campaign Manager 360 tracking ad associated with the creative. Optional for the following creative_type when created by an advertiser that uses both Campaign Manager 360 and third-party ad serving: * `CREATIVE_TYPE_NATIVE` * `CREATIVE_TYPE_NATIVE_SITE_SQUARE` Output only for other cases.',
        ),
        'companionCreativeIds?': type('string[]').describe(
          "The IDs of companion creatives for a video creative. You can assign existing display creatives (with image or HTML5 assets) to serve surrounding the publisher's video player. Companions display around the video player while the video is playing and remain after the video has completed. Creatives contain additional dimensions can not be companion creatives. This field is only supported for following creative_type: * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_VIDEO`",
        ),
        'counterEvents?': type(CounterEventSchema)
          .array()
          .describe(
            'Counter events for a rich media creative. Counters track the number of times that a user interacts with any part of a rich media creative in a specified way (mouse-overs, mouse-outs, clicks, taps, data loading, keyboard entries, etc.). Any event that can be captured in the creative can be recorded as a counter. Leave it empty or unset for creatives containing image assets only.',
          ),
        'createTime?': type('string').describe(
          'Output only. The timestamp when the creative was created. Assigned by the system.',
        ),
        'creativeAttributes?': type(
          "'CREATIVE_ATTRIBUTE_UNSPECIFIED' | 'CREATIVE_ATTRIBUTE_VAST' | 'CREATIVE_ATTRIBUTE_VPAID_LINEAR' | 'CREATIVE_ATTRIBUTE_VPAID_NON_LINEAR'",
        )
          .array()
          .describe(
            'Output only. A list of attributes of the creative that is generated by the system.',
          ),
        'creativeType?': type(
          "'CREATIVE_TYPE_UNSPECIFIED' | 'CREATIVE_TYPE_STANDARD' | 'CREATIVE_TYPE_EXPANDABLE' | 'CREATIVE_TYPE_VIDEO' | 'CREATIVE_TYPE_NATIVE' | 'CREATIVE_TYPE_TEMPLATED_APP_INSTALL' | 'CREATIVE_TYPE_NATIVE_SITE_SQUARE' | 'CREATIVE_TYPE_TEMPLATED_APP_INSTALL_INTERSTITIAL' | 'CREATIVE_TYPE_LIGHTBOX' | 'CREATIVE_TYPE_NATIVE_APP_INSTALL' | 'CREATIVE_TYPE_NATIVE_APP_INSTALL_SQUARE' | 'CREATIVE_TYPE_AUDIO' | 'CREATIVE_TYPE_PUBLISHER_HOSTED' | 'CREATIVE_TYPE_NATIVE_VIDEO' | 'CREATIVE_TYPE_TEMPLATED_APP_INSTALL_VIDEO'",
        ).describe('Required. Immutable. The type of the creative.'),
        'dimensions?': DimensionsSchema.describe(
          'Required. Primary dimensions of the creative. Applicable to all creative types. The value of width_pixels and height_pixels defaults to `0` when creative_type is one of: * `CREATIVE_TYPE_VIDEO` * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_NATIVE_VIDEO`',
        ),
        'displayName?': type('string').describe(
          'Required. The display name of the creative. Must be UTF-8 encoded with a maximum size of 240 bytes.',
        ),
        'dynamic?': type('boolean').describe(
          'Output only. Indicates whether the creative is dynamic.',
        ),
        'entityStatus?': type(
          "'ENTITY_STATUS_UNSPECIFIED' | 'ENTITY_STATUS_ACTIVE' | 'ENTITY_STATUS_ARCHIVED' | 'ENTITY_STATUS_DRAFT' | 'ENTITY_STATUS_PAUSED' | 'ENTITY_STATUS_SCHEDULED_FOR_DELETION'",
        ).describe(
          'Required. Controls whether or not the creative can serve. Accepted values are: * `ENTITY_STATUS_ACTIVE` * `ENTITY_STATUS_ARCHIVED` * `ENTITY_STATUS_PAUSED`',
        ),
        'exitEvents?': type(ExitEventSchema)
          .array()
          .describe(
            'Required. Exit events for this creative. An exit (also known as a click tag) is any area in your creative that someone can click or tap to open an advertiser\'s landing page. Every creative must include at least one exit. You can add an exit to your creative in any of the following ways: * Use Google Web Designer\'s tap area. * Define a JavaScript variable called "clickTag". * Use the Enabler (Enabler.exit()) to track exits in rich media formats.',
          ),
        'expandOnHover?': type('boolean').describe(
          'Optional. Indicates the creative will automatically expand on hover. Optional and only valid for third-party expandable creatives. Third-party expandable creatives are creatives with following hosting source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_EXPANDABLE`',
        ),
        'expandingDirection?': type(
          "'EXPANDING_DIRECTION_UNSPECIFIED' | 'EXPANDING_DIRECTION_NONE' | 'EXPANDING_DIRECTION_UP' | 'EXPANDING_DIRECTION_DOWN' | 'EXPANDING_DIRECTION_LEFT' | 'EXPANDING_DIRECTION_RIGHT' | 'EXPANDING_DIRECTION_UP_AND_LEFT' | 'EXPANDING_DIRECTION_UP_AND_RIGHT' | 'EXPANDING_DIRECTION_DOWN_AND_LEFT' | 'EXPANDING_DIRECTION_DOWN_AND_RIGHT' | 'EXPANDING_DIRECTION_UP_OR_DOWN' | 'EXPANDING_DIRECTION_LEFT_OR_RIGHT' | 'EXPANDING_DIRECTION_ANY_DIAGONAL'",
        ).describe(
          'Optional. Specifies the expanding direction of the creative. Required and only valid for third-party expandable creatives. Third-party expandable creatives are creatives with following hosting source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_EXPANDABLE`',
        ),
        'hostingSource?': type(
          "'HOSTING_SOURCE_UNSPECIFIED' | 'HOSTING_SOURCE_CM' | 'HOSTING_SOURCE_THIRD_PARTY' | 'HOSTING_SOURCE_HOSTED' | 'HOSTING_SOURCE_RICH_MEDIA'",
        ).describe('Required. Indicates where the creative is hosted.'),
        'html5Video?': type('boolean').describe(
          'Output only. Indicates the third-party VAST tag creative requires HTML5 Video support. Output only and only valid for third-party VAST tag creatives. Third-party VAST tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_VIDEO`',
        ),
        'iasCampaignMonitoring?': type('boolean').describe(
          'Indicates whether Integral Ad Science (IAS) campaign monitoring is enabled. To enable this for the creative, make sure the Advertiser.creative_config.ias_client_id has been set to your IAS client ID.',
        ),
        'integrationCode?': type('string').describe(
          'ID information used to link this creative to an external system. Must be UTF-8 encoded with a length of no more than 10,000 characters.',
        ),
        'jsTrackerUrl?': type('string').describe(
          'JavaScript measurement URL from supported third-party verification providers (ComScore, DoubleVerify, IAS, Moat). HTML script tags are not supported. This field is only writeable in following creative_type: * `CREATIVE_TYPE_NATIVE` * `CREATIVE_TYPE_NATIVE_SITE_SQUARE` * `CREATIVE_TYPE_NATIVE_VIDEO`',
        ),
        'lineItemIds?': type('string[]').describe(
          'Output only. The IDs of the line items this creative is associated with. To associate a creative to a line item, use LineItem.creative_ids instead.',
        ),
        'mediaDuration?': type('string').describe(
          'Output only. Media duration of the creative. Applicable when creative_type is one of: * `CREATIVE_TYPE_VIDEO` * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_NATIVE_VIDEO` * `CREATIVE_TYPE_PUBLISHER_HOSTED`',
        ),
        'mp3Audio?': type('boolean').describe(
          'Output only. Indicates the third-party audio creative supports MP3. Output only and only valid for third-party audio creatives. Third-party audio creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_AUDIO`',
        ),
        'name?': type('string').describe('Output only. The resource name of the creative.'),
        'notes?': type('string').describe(
          'User notes for this creative. Must be UTF-8 encoded with a length of no more than 20,000 characters.',
        ),
        'obaIcon?': ObaIconSchema.describe(
          'Specifies the OBA icon for a video creative. This field is only supported in following creative_type: * `CREATIVE_TYPE_VIDEO`',
        ),
        'oggAudio?': type('boolean').describe(
          'Output only. Indicates the third-party audio creative supports OGG. Output only and only valid for third-party audio creatives. Third-party audio creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_AUDIO`',
        ),
        'progressOffset?': AudioVideoOffsetSchema.describe(
          'Amount of time to play the video before counting a view. This field is required when skippable is true. This field is only supported for the following creative_type: * `CREATIVE_TYPE_VIDEO`',
        ),
        'requireHtml5?': type('boolean').describe(
          'Optional. Indicates that the creative relies on HTML5 to render properly. Optional and only valid for third-party tag creatives. Third-party tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE`',
        ),
        'requireMraid?': type('boolean').describe(
          'Optional. Indicates that the creative requires MRAID (Mobile Rich Media Ad Interface Definitions system). Set this if the creative relies on mobile gestures for interactivity, such as swiping or tapping. Optional and only valid for third-party tag creatives. Third-party tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE`',
        ),
        'requirePingForAttribution?': type('boolean').describe(
          'Optional. Indicates that the creative will wait for a return ping for attribution. Only valid when using a Campaign Manager 360 tracking ad with a third-party ad server parameter and the ${DC_DBM_TOKEN} macro. Optional and only valid for third-party tag creatives or third-party VAST tag creatives. Third-party tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE` Third-party VAST tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_VIDEO`',
        ),
        'reviewStatus?': ReviewStatusInfoSchema.describe(
          'Output only. The current status of the creative review process.',
        ),
        'skipOffset?': AudioVideoOffsetSchema.describe(
          'Amount of time to play the video before the skip button appears. This field is required when skippable is true. This field is only supported for the following creative_type: * `CREATIVE_TYPE_VIDEO`',
        ),
        'skippable?': type('boolean').describe(
          'Whether the user can choose to skip a video creative. This field is only supported for the following creative_type: * `CREATIVE_TYPE_VIDEO`',
        ),
        'thirdPartyTag?': type('string').describe(
          'Optional. The original third-party tag used for the creative. Required and only valid for third-party tag creatives. Third-party tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE`',
        ),
        'thirdPartyUrls?': type(ThirdPartyUrlSchema)
          .array()
          .describe(
            'Tracking URLs from third parties to track interactions with a video creative. This field is only supported for the following creative_type: * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_VIDEO` * `CREATIVE_TYPE_NATIVE_VIDEO`',
          ),
        'timerEvents?': type(TimerEventSchema)
          .array()
          .describe(
            'Timer custom events for a rich media creative. Timers track the time during which a user views and interacts with a specified part of a rich media creative. A creative can have multiple timer events, each timed independently. Leave it empty or unset for creatives containing image assets only.',
          ),
        'trackerUrls?': type('string[]').describe(
          "Tracking URLs for analytics providers or third-party ad technology vendors. The URLs must start with https (except on inventory that doesn't require SSL compliance). If using macros in your URL, use only macros supported by Display & Video 360. Standard URLs only, no IMG or SCRIPT tags. This field is only writeable in following creative_type: * `CREATIVE_TYPE_NATIVE` * `CREATIVE_TYPE_NATIVE_SITE_SQUARE` * `CREATIVE_TYPE_NATIVE_VIDEO`",
        ),
        'transcodes?': type(TranscodeSchema)
          .array()
          .describe(
            "Output only. Audio/Video transcodes. Display & Video 360 transcodes the main asset into a number of alternative versions that use different file formats or have different properties (resolution, audio bit rate, and video bit rate), each designed for specific video players or bandwidths. These transcodes give a publisher's system more options to choose from for each impression on your video and ensures that the appropriate file serves based on the viewer’s connection and screen size. This field is only supported in following creative_type: * `CREATIVE_TYPE_VIDEO` * `CREATIVE_TYPE_NATIVE_VIDEO` * `CREATIVE_TYPE_AUDIO`",
          ),
        'universalAdId?': UniversalAdIdSchema.describe(
          'Optional. An optional creative identifier provided by a registry that is unique across all platforms. Universal Ad ID is part of the VAST 4.0 standard. It can be modified after the creative is created. This field is only supported for the following creative_type: * `CREATIVE_TYPE_VIDEO`',
        ),
        'updateTime?': type('string').describe(
          'Output only. The timestamp when the creative was last updated, either by the user or system (e.g. creative review). Assigned by the system.',
        ),
        'vastTagUrl?': type('string').describe(
          'Optional. The URL of the VAST tag for a third-party VAST tag creative. Required and only valid for third-party VAST tag creatives. Third-party VAST tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_VIDEO`',
        ),
        'vpaid?': type('boolean').describe(
          'Output only. Indicates the third-party VAST tag creative requires VPAID (Digital Video Player-Ad Interface). Output only and only valid for third-party VAST tag creatives. Third-party VAST tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_VIDEO`',
        ),
      }),
    )
    .output(CreativeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdInsertionOrders: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListInsertionOrdersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdInsertionOrders: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        'bidStrategy?': BiddingStrategySchema.describe(
          'The bidding strategy of the insertion order. By default, fixed_bid is set.',
        ),
        'billableOutcome?': type(
          "'BILLABLE_OUTCOME_UNSPECIFIED' | 'BILLABLE_OUTCOME_PAY_PER_IMPRESSION' | 'BILLABLE_OUTCOME_PAY_PER_CLICK' | 'BILLABLE_OUTCOME_PAY_PER_VIEWABLE_IMPRESSION'",
        ).describe('Immutable. The billable outcome of the insertion order.'),
        'budget?': InsertionOrderBudgetSchema.describe(
          'Required. The budget allocation settings of the insertion order.',
        ),
        'campaignId?': type('string').describe(
          'Required. Immutable. The unique ID of the campaign that the insertion order belongs to.',
        ),
        'displayName?': type('string').describe(
          'Required. The display name of the insertion order. Must be UTF-8 encoded with a maximum size of 240 bytes.',
        ),
        'entityStatus?': type(
          "'ENTITY_STATUS_UNSPECIFIED' | 'ENTITY_STATUS_ACTIVE' | 'ENTITY_STATUS_ARCHIVED' | 'ENTITY_STATUS_DRAFT' | 'ENTITY_STATUS_PAUSED' | 'ENTITY_STATUS_SCHEDULED_FOR_DELETION'",
        ).describe(
          'Required. Controls whether or not the insertion order can spend its budget and bid on inventory. * For CreateInsertionOrder method, only `ENTITY_STATUS_DRAFT` is allowed. To activate an insertion order, use UpdateInsertionOrder method and update the status to `ENTITY_STATUS_ACTIVE` after creation. * An insertion order cannot be changed back to `ENTITY_STATUS_DRAFT` status from any other status. * An insertion order cannot be set to `ENTITY_STATUS_ACTIVE` if its parent campaign is not active.',
        ),
        'frequencyCap?': FrequencyCapSchema.describe(
          'Required. The frequency capping setting of the insertion order.',
        ),
        'insertionOrderId?': type('string').describe(
          'Output only. The unique ID of the insertion order. Assigned by the system.',
        ),
        'insertionOrderType?': type(
          "'INSERTION_ORDER_TYPE_UNSPECIFIED' | 'RTB' | 'OVER_THE_TOP'",
        ).describe(
          'The type of insertion order. If this field is unspecified in creation, the value defaults to `RTB`.',
        ),
        'integrationDetails?': IntegrationDetailsSchema.describe(
          'Additional integration details of the insertion order.',
        ),
        'name?': type('string').describe('Output only. The resource name of the insertion order.'),
        'pacing?': PacingSchema.describe(
          'Required. The budget spending speed setting of the insertion order.',
        ),
        'partnerCosts?': type(PartnerCostSchema)
          .array()
          .describe(
            'The partner costs associated with the insertion order. If absent or empty in CreateInsertionOrder method, the newly created insertion order will inherit partner costs from the partner settings.',
          ),
        'performanceGoal?': PerformanceGoalSchema.describe(
          'Required. Performance goal of the insertion order.',
        ),
        'reservationType?': type(
          "'RESERVATION_TYPE_UNSPECIFIED' | 'RESERVATION_TYPE_NOT_GUARANTEED' | 'RESERVATION_TYPE_PROGRAMMATIC_GUARANTEED' | 'RESERVATION_TYPE_TAG_GUARANTEED' | 'RESERVATION_TYPE_PETRA_VIRAL' | 'RESERVATION_TYPE_INSTANT_RESERVE'",
        ).describe('Output only. The reservation type of the insertion order.'),
        'updateTime?': type('string').describe(
          'Output only. The timestamp when the insertion order was last updated. Assigned by the system.',
        ),
      }),
    )
    .output(InsertionOrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        insertionOrderId: 'string',
      }),
    )
    .output(InsertionOrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        insertionOrderId: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        insertionOrderId: 'string',
        'updateMask?': 'string',
        'bidStrategy?': BiddingStrategySchema.describe(
          'The bidding strategy of the insertion order. By default, fixed_bid is set.',
        ),
        'billableOutcome?': type(
          "'BILLABLE_OUTCOME_UNSPECIFIED' | 'BILLABLE_OUTCOME_PAY_PER_IMPRESSION' | 'BILLABLE_OUTCOME_PAY_PER_CLICK' | 'BILLABLE_OUTCOME_PAY_PER_VIEWABLE_IMPRESSION'",
        ).describe('Immutable. The billable outcome of the insertion order.'),
        'budget?': InsertionOrderBudgetSchema.describe(
          'Required. The budget allocation settings of the insertion order.',
        ),
        'campaignId?': type('string').describe(
          'Required. Immutable. The unique ID of the campaign that the insertion order belongs to.',
        ),
        'displayName?': type('string').describe(
          'Required. The display name of the insertion order. Must be UTF-8 encoded with a maximum size of 240 bytes.',
        ),
        'entityStatus?': type(
          "'ENTITY_STATUS_UNSPECIFIED' | 'ENTITY_STATUS_ACTIVE' | 'ENTITY_STATUS_ARCHIVED' | 'ENTITY_STATUS_DRAFT' | 'ENTITY_STATUS_PAUSED' | 'ENTITY_STATUS_SCHEDULED_FOR_DELETION'",
        ).describe(
          'Required. Controls whether or not the insertion order can spend its budget and bid on inventory. * For CreateInsertionOrder method, only `ENTITY_STATUS_DRAFT` is allowed. To activate an insertion order, use UpdateInsertionOrder method and update the status to `ENTITY_STATUS_ACTIVE` after creation. * An insertion order cannot be changed back to `ENTITY_STATUS_DRAFT` status from any other status. * An insertion order cannot be set to `ENTITY_STATUS_ACTIVE` if its parent campaign is not active.',
        ),
        'frequencyCap?': FrequencyCapSchema.describe(
          'Required. The frequency capping setting of the insertion order.',
        ),
        'insertionOrderType?': type(
          "'INSERTION_ORDER_TYPE_UNSPECIFIED' | 'RTB' | 'OVER_THE_TOP'",
        ).describe(
          'The type of insertion order. If this field is unspecified in creation, the value defaults to `RTB`.',
        ),
        'integrationDetails?': IntegrationDetailsSchema.describe(
          'Additional integration details of the insertion order.',
        ),
        'name?': type('string').describe('Output only. The resource name of the insertion order.'),
        'pacing?': PacingSchema.describe(
          'Required. The budget spending speed setting of the insertion order.',
        ),
        'partnerCosts?': type(PartnerCostSchema)
          .array()
          .describe(
            'The partner costs associated with the insertion order. If absent or empty in CreateInsertionOrder method, the newly created insertion order will inherit partner costs from the partner settings.',
          ),
        'performanceGoal?': PerformanceGoalSchema.describe(
          'Required. Performance goal of the insertion order.',
        ),
        'reservationType?': type(
          "'RESERVATION_TYPE_UNSPECIFIED' | 'RESERVATION_TYPE_NOT_GUARANTEED' | 'RESERVATION_TYPE_PROGRAMMATIC_GUARANTEED' | 'RESERVATION_TYPE_TAG_GUARANTEED' | 'RESERVATION_TYPE_PETRA_VIRAL' | 'RESERVATION_TYPE_INSTANT_RESERVE'",
        ).describe('Output only. The reservation type of the insertion order.'),
        'updateTime?': type('string').describe(
          'Output only. The timestamp when the insertion order was last updated. Assigned by the system.',
        ),
      }),
    )
    .output(InsertionOrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptions:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          advertiserId: 'string',
          insertionOrderId: 'string',
          targetingType: type.enumerated(
            'TARGETING_TYPE_UNSPECIFIED',
            'TARGETING_TYPE_CHANNEL',
            'TARGETING_TYPE_APP_CATEGORY',
            'TARGETING_TYPE_APP',
            'TARGETING_TYPE_URL',
            'TARGETING_TYPE_DAY_AND_TIME',
            'TARGETING_TYPE_AGE_RANGE',
            'TARGETING_TYPE_REGIONAL_LOCATION_LIST',
            'TARGETING_TYPE_PROXIMITY_LOCATION_LIST',
            'TARGETING_TYPE_GENDER',
            'TARGETING_TYPE_VIDEO_PLAYER_SIZE',
            'TARGETING_TYPE_USER_REWARDED_CONTENT',
            'TARGETING_TYPE_PARENTAL_STATUS',
            'TARGETING_TYPE_CONTENT_INSTREAM_POSITION',
            'TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION',
            'TARGETING_TYPE_DEVICE_TYPE',
            'TARGETING_TYPE_AUDIENCE_GROUP',
            'TARGETING_TYPE_BROWSER',
            'TARGETING_TYPE_HOUSEHOLD_INCOME',
            'TARGETING_TYPE_ON_SCREEN_POSITION',
            'TARGETING_TYPE_THIRD_PARTY_VERIFIER',
            'TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION',
            'TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION',
            'TARGETING_TYPE_ENVIRONMENT',
            'TARGETING_TYPE_CARRIER_AND_ISP',
            'TARGETING_TYPE_OPERATING_SYSTEM',
            'TARGETING_TYPE_DEVICE_MAKE_MODEL',
            'TARGETING_TYPE_KEYWORD',
            'TARGETING_TYPE_NEGATIVE_KEYWORD_LIST',
            'TARGETING_TYPE_VIEWABILITY',
            'TARGETING_TYPE_CATEGORY',
            'TARGETING_TYPE_INVENTORY_SOURCE',
            'TARGETING_TYPE_LANGUAGE',
            'TARGETING_TYPE_AUTHORIZED_SELLER_STATUS',
            'TARGETING_TYPE_GEO_REGION',
            'TARGETING_TYPE_INVENTORY_SOURCE_GROUP',
            'TARGETING_TYPE_EXCHANGE',
            'TARGETING_TYPE_SUB_EXCHANGE',
            'TARGETING_TYPE_POI',
            'TARGETING_TYPE_BUSINESS_CHAIN',
            'TARGETING_TYPE_CONTENT_DURATION',
            'TARGETING_TYPE_CONTENT_STREAM_TYPE',
            'TARGETING_TYPE_NATIVE_CONTENT_POSITION',
            'TARGETING_TYPE_OMID',
            'TARGETING_TYPE_AUDIO_CONTENT_TYPE',
            'TARGETING_TYPE_CONTENT_GENRE',
            'TARGETING_TYPE_YOUTUBE_VIDEO',
            'TARGETING_TYPE_YOUTUBE_CHANNEL',
            'TARGETING_TYPE_SESSION_POSITION',
          ),
          'filter?': 'string',
          'orderBy?': 'string',
          'pageSize?': 'number.integer',
          'pageToken?': 'string',
        }),
      )
      .output(ListInsertionOrderAssignedTargetingOptionsResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptions:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          advertiserId: 'string',
          insertionOrderId: 'string',
          targetingType: type.enumerated(
            'TARGETING_TYPE_UNSPECIFIED',
            'TARGETING_TYPE_CHANNEL',
            'TARGETING_TYPE_APP_CATEGORY',
            'TARGETING_TYPE_APP',
            'TARGETING_TYPE_URL',
            'TARGETING_TYPE_DAY_AND_TIME',
            'TARGETING_TYPE_AGE_RANGE',
            'TARGETING_TYPE_REGIONAL_LOCATION_LIST',
            'TARGETING_TYPE_PROXIMITY_LOCATION_LIST',
            'TARGETING_TYPE_GENDER',
            'TARGETING_TYPE_VIDEO_PLAYER_SIZE',
            'TARGETING_TYPE_USER_REWARDED_CONTENT',
            'TARGETING_TYPE_PARENTAL_STATUS',
            'TARGETING_TYPE_CONTENT_INSTREAM_POSITION',
            'TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION',
            'TARGETING_TYPE_DEVICE_TYPE',
            'TARGETING_TYPE_AUDIENCE_GROUP',
            'TARGETING_TYPE_BROWSER',
            'TARGETING_TYPE_HOUSEHOLD_INCOME',
            'TARGETING_TYPE_ON_SCREEN_POSITION',
            'TARGETING_TYPE_THIRD_PARTY_VERIFIER',
            'TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION',
            'TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION',
            'TARGETING_TYPE_ENVIRONMENT',
            'TARGETING_TYPE_CARRIER_AND_ISP',
            'TARGETING_TYPE_OPERATING_SYSTEM',
            'TARGETING_TYPE_DEVICE_MAKE_MODEL',
            'TARGETING_TYPE_KEYWORD',
            'TARGETING_TYPE_NEGATIVE_KEYWORD_LIST',
            'TARGETING_TYPE_VIEWABILITY',
            'TARGETING_TYPE_CATEGORY',
            'TARGETING_TYPE_INVENTORY_SOURCE',
            'TARGETING_TYPE_LANGUAGE',
            'TARGETING_TYPE_AUTHORIZED_SELLER_STATUS',
            'TARGETING_TYPE_GEO_REGION',
            'TARGETING_TYPE_INVENTORY_SOURCE_GROUP',
            'TARGETING_TYPE_EXCHANGE',
            'TARGETING_TYPE_SUB_EXCHANGE',
            'TARGETING_TYPE_POI',
            'TARGETING_TYPE_BUSINESS_CHAIN',
            'TARGETING_TYPE_CONTENT_DURATION',
            'TARGETING_TYPE_CONTENT_STREAM_TYPE',
            'TARGETING_TYPE_NATIVE_CONTENT_POSITION',
            'TARGETING_TYPE_OMID',
            'TARGETING_TYPE_AUDIO_CONTENT_TYPE',
            'TARGETING_TYPE_CONTENT_GENRE',
            'TARGETING_TYPE_YOUTUBE_VIDEO',
            'TARGETING_TYPE_YOUTUBE_CHANNEL',
            'TARGETING_TYPE_SESSION_POSITION',
          ),
          'ageRangeDetails?': AgeRangeAssignedTargetingOptionDetailsSchema.describe(
            'Age range details. This field will be populated when the targeting_type is `TARGETING_TYPE_AGE_RANGE`.',
          ),
          'appCategoryDetails?': AppCategoryAssignedTargetingOptionDetailsSchema.describe(
            'App category details. This field will be populated when the targeting_type is `TARGETING_TYPE_APP_CATEGORY`.',
          ),
          'appDetails?': AppAssignedTargetingOptionDetailsSchema.describe(
            'App details. This field will be populated when the targeting_type is `TARGETING_TYPE_APP`.',
          ),
          'assignedTargetingOptionId?': type('string').describe(
            'Output only. The unique ID of the assigned targeting option. The ID is only unique within a given resource and targeting type. It may be reused in other contexts.',
          ),
          'assignedTargetingOptionIdAlias?': type('string').describe(
            'Output only. An alias for the assigned_targeting_option_id. This value can be used in place of `assignedTargetingOptionId` when retrieving or deleting existing targeting. This field will only be supported for all assigned targeting options of the following targeting types: * `TARGETING_TYPE_AGE_RANGE` * `TARGETING_TYPE_DEVICE_TYPE` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_ENVIRONMENT` * `TARGETING_TYPE_EXCHANGE` * `TARGETING_TYPE_GENDER` * `TARGETING_TYPE_HOUSEHOLD_INCOME` * `TARGETING_TYPE_NATIVE_CONTENT_POSITION` * `TARGETING_TYPE_OMID` * `TARGETING_TYPE_PARENTAL_STATUS` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION` * `TARGETING_TYPE_VIDEO_PLAYER_SIZE` * `TARGETING_TYPE_VIEWABILITY` This field is also supported for line item assigned targeting options of the following targeting types: * `TARGETING_TYPE_CONTENT_INSTREAM_POSITION` * `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION`',
          ),
          'audienceGroupDetails?': AudienceGroupAssignedTargetingOptionDetailsSchema.describe(
            'Audience targeting details. This field will be populated when the targeting_type is `TARGETING_TYPE_AUDIENCE_GROUP`. You can only target one audience group option per resource.',
          ),
          'audioContentTypeDetails?': AudioContentTypeAssignedTargetingOptionDetailsSchema.describe(
            'Audio content type details. This field will be populated when the targeting_type is `TARGETING_TYPE_AUDIO_CONTENT_TYPE`.',
          ),
          'authorizedSellerStatusDetails?':
            AuthorizedSellerStatusAssignedTargetingOptionDetailsSchema.describe(
              "Authorized seller status details. This field will be populated when the targeting_type is `TARGETING_TYPE_AUTHORIZED_SELLER_STATUS`. You can only target one authorized seller status option per resource. If a resource doesn't have an authorized seller status option, all authorized sellers indicated as DIRECT or RESELLER in the ads.txt file are targeted by default.",
            ),
          'browserDetails?': BrowserAssignedTargetingOptionDetailsSchema.describe(
            'Browser details. This field will be populated when the targeting_type is `TARGETING_TYPE_BROWSER`.',
          ),
          'businessChainDetails?': BusinessChainAssignedTargetingOptionDetailsSchema.describe(
            'Business chain details. This field will be populated when the targeting_type is `TARGETING_TYPE_BUSINESS_CHAIN`.',
          ),
          'carrierAndIspDetails?': CarrierAndIspAssignedTargetingOptionDetailsSchema.describe(
            'Carrier and ISP details. This field will be populated when the targeting_type is `TARGETING_TYPE_CARRIER_AND_ISP`.',
          ),
          'categoryDetails?': CategoryAssignedTargetingOptionDetailsSchema.describe(
            'Category details. This field will be populated when the targeting_type is `TARGETING_TYPE_CATEGORY`. Targeting a category will also target its subcategories. If a category is excluded from targeting and a subcategory is included, the exclusion will take precedence.',
          ),
          'channelDetails?': ChannelAssignedTargetingOptionDetailsSchema.describe(
            'Channel details. This field will be populated when the targeting_type is `TARGETING_TYPE_CHANNEL`.',
          ),
          'contentDurationDetails?': ContentDurationAssignedTargetingOptionDetailsSchema.describe(
            'Content duration details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_DURATION`.',
          ),
          'contentGenreDetails?': ContentGenreAssignedTargetingOptionDetailsSchema.describe(
            'Content genre details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_GENRE`.',
          ),
          'contentInstreamPositionDetails?':
            ContentInstreamPositionAssignedTargetingOptionDetailsSchema.describe(
              'Content instream position details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_INSTREAM_POSITION`.',
            ),
          'contentOutstreamPositionDetails?':
            ContentOutstreamPositionAssignedTargetingOptionDetailsSchema.describe(
              'Content outstream position details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION`.',
            ),
          'contentStreamTypeDetails?':
            ContentStreamTypeAssignedTargetingOptionDetailsSchema.describe(
              'Content duration details. This field will be populated when the TargetingType is `TARGETING_TYPE_CONTENT_STREAM_TYPE`.',
            ),
          'dayAndTimeDetails?': DayAndTimeAssignedTargetingOptionDetailsSchema.describe(
            'Day and time details. This field will be populated when the targeting_type is `TARGETING_TYPE_DAY_AND_TIME`.',
          ),
          'deviceMakeModelDetails?': DeviceMakeModelAssignedTargetingOptionDetailsSchema.describe(
            'Device make and model details. This field will be populated when the targeting_type is `TARGETING_TYPE_DEVICE_MAKE_MODEL`.',
          ),
          'deviceTypeDetails?': DeviceTypeAssignedTargetingOptionDetailsSchema.describe(
            'Device Type details. This field will be populated when the targeting_type is `TARGETING_TYPE_DEVICE_TYPE`.',
          ),
          'digitalContentLabelExclusionDetails?':
            DigitalContentLabelAssignedTargetingOptionDetailsSchema.describe(
              "Digital content label details. This field will be populated when the targeting_type is `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION`. Digital content labels are targeting exclusions. Advertiser level digital content label exclusions, if set, are always applied in serving (even though they aren't visible in resource settings). Resource settings can exclude content labels in addition to advertiser exclusions, but can't override them. A line item won't serve if all the digital content labels are excluded.",
            ),
          'environmentDetails?': EnvironmentAssignedTargetingOptionDetailsSchema.describe(
            'Environment details. This field will be populated when the targeting_type is `TARGETING_TYPE_ENVIRONMENT`.',
          ),
          'exchangeDetails?': ExchangeAssignedTargetingOptionDetailsSchema.describe(
            'Exchange details. This field will be populated when the targeting_type is `TARGETING_TYPE_EXCHANGE`.',
          ),
          'genderDetails?': GenderAssignedTargetingOptionDetailsSchema.describe(
            'Gender details. This field will be populated when the targeting_type is `TARGETING_TYPE_GENDER`.',
          ),
          'geoRegionDetails?': GeoRegionAssignedTargetingOptionDetailsSchema.describe(
            'Geographic region details. This field will be populated when the targeting_type is `TARGETING_TYPE_GEO_REGION`.',
          ),
          'householdIncomeDetails?': HouseholdIncomeAssignedTargetingOptionDetailsSchema.describe(
            'Household income details. This field will be populated when the targeting_type is `TARGETING_TYPE_HOUSEHOLD_INCOME`.',
          ),
          'inheritance?': type(
            "'INHERITANCE_UNSPECIFIED' | 'NOT_INHERITED' | 'INHERITED_FROM_PARTNER' | 'INHERITED_FROM_ADVERTISER'",
          ).describe('Output only. The inheritance status of the assigned targeting option.'),
          'inventorySourceDetails?': InventorySourceAssignedTargetingOptionDetailsSchema.describe(
            'Inventory source details. This field will be populated when the targeting_type is `TARGETING_TYPE_INVENTORY_SOURCE`.',
          ),
          'inventorySourceGroupDetails?':
            InventorySourceGroupAssignedTargetingOptionDetailsSchema.describe(
              'Inventory source group details. This field will be populated when the targeting_type is `TARGETING_TYPE_INVENTORY_SOURCE_GROUP`.',
            ),
          'keywordDetails?': KeywordAssignedTargetingOptionDetailsSchema.describe(
            'Keyword details. This field will be populated when the targeting_type is `TARGETING_TYPE_KEYWORD`. A maximum of 5000 direct negative keywords can be assigned to a resource. No limit on number of positive keywords that can be assigned.',
          ),
          'languageDetails?': LanguageAssignedTargetingOptionDetailsSchema.describe(
            'Language details. This field will be populated when the targeting_type is `TARGETING_TYPE_LANGUAGE`.',
          ),
          'name?': type('string').describe(
            'Output only. The resource name for this assigned targeting option.',
          ),
          'nativeContentPositionDetails?':
            NativeContentPositionAssignedTargetingOptionDetailsSchema.describe(
              'Native content position details. This field will be populated when the targeting_type is `TARGETING_TYPE_NATIVE_CONTENT_POSITION`.',
            ),
          'negativeKeywordListDetails?':
            NegativeKeywordListAssignedTargetingOptionDetailsSchema.describe(
              'Keyword details. This field will be populated when the targeting_type is `TARGETING_TYPE_NEGATIVE_KEYWORD_LIST`. A maximum of 4 negative keyword lists can be assigned to a resource.',
            ),
          'omidDetails?': OmidAssignedTargetingOptionDetailsSchema.describe(
            'Open Measurement enabled inventory details. This field will be populated when the targeting_type is `TARGETING_TYPE_OMID`.',
          ),
          'onScreenPositionDetails?': OnScreenPositionAssignedTargetingOptionDetailsSchema.describe(
            'On screen position details. This field will be populated when the targeting_type is `TARGETING_TYPE_ON_SCREEN_POSITION`.',
          ),
          'operatingSystemDetails?': OperatingSystemAssignedTargetingOptionDetailsSchema.describe(
            'Operating system details. This field will be populated when the targeting_type is `TARGETING_TYPE_OPERATING_SYSTEM`.',
          ),
          'parentalStatusDetails?': ParentalStatusAssignedTargetingOptionDetailsSchema.describe(
            'Parental status details. This field will be populated when the targeting_type is `TARGETING_TYPE_PARENTAL_STATUS`.',
          ),
          'poiDetails?': PoiAssignedTargetingOptionDetailsSchema.describe(
            'POI details. This field will be populated when the targeting_type is `TARGETING_TYPE_POI`.',
          ),
          'proximityLocationListDetails?':
            ProximityLocationListAssignedTargetingOptionDetailsSchema.describe(
              'Proximity location list details. This field will be populated when the targeting_type is `TARGETING_TYPE_PROXIMITY_LOCATION_LIST`.',
            ),
          'regionalLocationListDetails?':
            RegionalLocationListAssignedTargetingOptionDetailsSchema.describe(
              'Regional location list details. This field will be populated when the targeting_type is `TARGETING_TYPE_REGIONAL_LOCATION_LIST`.',
            ),
          'sensitiveCategoryExclusionDetails?':
            SensitiveCategoryAssignedTargetingOptionDetailsSchema.describe(
              "Sensitive category details. This field will be populated when the targeting_type is `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION`. Sensitive categories are targeting exclusions. Advertiser level sensitive category exclusions, if set, are always applied in serving (even though they aren't visible in resource settings). Resource settings can exclude sensitive categories in addition to advertiser exclusions, but can't override them.",
            ),
          'sessionPositionDetails?': SessionPositionAssignedTargetingOptionDetailsSchema.describe(
            'Session position details. This field will be populated when the targeting_type is `TARGETING_TYPE_SESSION_POSITION`.',
          ),
          'subExchangeDetails?': SubExchangeAssignedTargetingOptionDetailsSchema.describe(
            'Sub-exchange details. This field will be populated when the targeting_type is `TARGETING_TYPE_SUB_EXCHANGE`.',
          ),
          'thirdPartyVerifierDetails?':
            ThirdPartyVerifierAssignedTargetingOptionDetailsSchema.describe(
              'Third party verification details. This field will be populated when the targeting_type is `TARGETING_TYPE_THIRD_PARTY_VERIFIER`.',
            ),
          'urlDetails?': UrlAssignedTargetingOptionDetailsSchema.describe(
            'URL details. This field will be populated when the targeting_type is `TARGETING_TYPE_URL`.',
          ),
          'userRewardedContentDetails?':
            UserRewardedContentAssignedTargetingOptionDetailsSchema.describe(
              'User rewarded content details. This field will be populated when the targeting_type is `TARGETING_TYPE_USER_REWARDED_CONTENT`.',
            ),
          'videoPlayerSizeDetails?': VideoPlayerSizeAssignedTargetingOptionDetailsSchema.describe(
            'Video player size details. This field will be populated when the targeting_type is `TARGETING_TYPE_VIDEO_PLAYER_SIZE`.',
          ),
          'viewabilityDetails?': ViewabilityAssignedTargetingOptionDetailsSchema.describe(
            'Viewability details. This field will be populated when the targeting_type is `TARGETING_TYPE_VIEWABILITY`. You can only target one viewability option per resource.',
          ),
          'youtubeChannelDetails?': YoutubeChannelAssignedTargetingOptionDetailsSchema.describe(
            'YouTube channel details. This field will be populated when the targeting_type is `TARGETING_TYPE_YOUTUBE_CHANNEL`.',
          ),
          'youtubeVideoDetails?': YoutubeVideoAssignedTargetingOptionDetailsSchema.describe(
            'YouTube video details. This field will be populated when the targeting_type is `TARGETING_TYPE_YOUTUBE_VIDEO`.',
          ),
        }),
      )
      .output(AssignedTargetingOptionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          advertiserId: 'string',
          insertionOrderId: 'string',
          targetingType: type.enumerated(
            'TARGETING_TYPE_UNSPECIFIED',
            'TARGETING_TYPE_CHANNEL',
            'TARGETING_TYPE_APP_CATEGORY',
            'TARGETING_TYPE_APP',
            'TARGETING_TYPE_URL',
            'TARGETING_TYPE_DAY_AND_TIME',
            'TARGETING_TYPE_AGE_RANGE',
            'TARGETING_TYPE_REGIONAL_LOCATION_LIST',
            'TARGETING_TYPE_PROXIMITY_LOCATION_LIST',
            'TARGETING_TYPE_GENDER',
            'TARGETING_TYPE_VIDEO_PLAYER_SIZE',
            'TARGETING_TYPE_USER_REWARDED_CONTENT',
            'TARGETING_TYPE_PARENTAL_STATUS',
            'TARGETING_TYPE_CONTENT_INSTREAM_POSITION',
            'TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION',
            'TARGETING_TYPE_DEVICE_TYPE',
            'TARGETING_TYPE_AUDIENCE_GROUP',
            'TARGETING_TYPE_BROWSER',
            'TARGETING_TYPE_HOUSEHOLD_INCOME',
            'TARGETING_TYPE_ON_SCREEN_POSITION',
            'TARGETING_TYPE_THIRD_PARTY_VERIFIER',
            'TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION',
            'TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION',
            'TARGETING_TYPE_ENVIRONMENT',
            'TARGETING_TYPE_CARRIER_AND_ISP',
            'TARGETING_TYPE_OPERATING_SYSTEM',
            'TARGETING_TYPE_DEVICE_MAKE_MODEL',
            'TARGETING_TYPE_KEYWORD',
            'TARGETING_TYPE_NEGATIVE_KEYWORD_LIST',
            'TARGETING_TYPE_VIEWABILITY',
            'TARGETING_TYPE_CATEGORY',
            'TARGETING_TYPE_INVENTORY_SOURCE',
            'TARGETING_TYPE_LANGUAGE',
            'TARGETING_TYPE_AUTHORIZED_SELLER_STATUS',
            'TARGETING_TYPE_GEO_REGION',
            'TARGETING_TYPE_INVENTORY_SOURCE_GROUP',
            'TARGETING_TYPE_EXCHANGE',
            'TARGETING_TYPE_SUB_EXCHANGE',
            'TARGETING_TYPE_POI',
            'TARGETING_TYPE_BUSINESS_CHAIN',
            'TARGETING_TYPE_CONTENT_DURATION',
            'TARGETING_TYPE_CONTENT_STREAM_TYPE',
            'TARGETING_TYPE_NATIVE_CONTENT_POSITION',
            'TARGETING_TYPE_OMID',
            'TARGETING_TYPE_AUDIO_CONTENT_TYPE',
            'TARGETING_TYPE_CONTENT_GENRE',
            'TARGETING_TYPE_YOUTUBE_VIDEO',
            'TARGETING_TYPE_YOUTUBE_CHANNEL',
            'TARGETING_TYPE_SESSION_POSITION',
          ),
          assignedTargetingOptionId: 'string',
        }),
      )
      .output(AssignedTargetingOptionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          advertiserId: 'string',
          insertionOrderId: 'string',
          targetingType: type.enumerated(
            'TARGETING_TYPE_UNSPECIFIED',
            'TARGETING_TYPE_CHANNEL',
            'TARGETING_TYPE_APP_CATEGORY',
            'TARGETING_TYPE_APP',
            'TARGETING_TYPE_URL',
            'TARGETING_TYPE_DAY_AND_TIME',
            'TARGETING_TYPE_AGE_RANGE',
            'TARGETING_TYPE_REGIONAL_LOCATION_LIST',
            'TARGETING_TYPE_PROXIMITY_LOCATION_LIST',
            'TARGETING_TYPE_GENDER',
            'TARGETING_TYPE_VIDEO_PLAYER_SIZE',
            'TARGETING_TYPE_USER_REWARDED_CONTENT',
            'TARGETING_TYPE_PARENTAL_STATUS',
            'TARGETING_TYPE_CONTENT_INSTREAM_POSITION',
            'TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION',
            'TARGETING_TYPE_DEVICE_TYPE',
            'TARGETING_TYPE_AUDIENCE_GROUP',
            'TARGETING_TYPE_BROWSER',
            'TARGETING_TYPE_HOUSEHOLD_INCOME',
            'TARGETING_TYPE_ON_SCREEN_POSITION',
            'TARGETING_TYPE_THIRD_PARTY_VERIFIER',
            'TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION',
            'TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION',
            'TARGETING_TYPE_ENVIRONMENT',
            'TARGETING_TYPE_CARRIER_AND_ISP',
            'TARGETING_TYPE_OPERATING_SYSTEM',
            'TARGETING_TYPE_DEVICE_MAKE_MODEL',
            'TARGETING_TYPE_KEYWORD',
            'TARGETING_TYPE_NEGATIVE_KEYWORD_LIST',
            'TARGETING_TYPE_VIEWABILITY',
            'TARGETING_TYPE_CATEGORY',
            'TARGETING_TYPE_INVENTORY_SOURCE',
            'TARGETING_TYPE_LANGUAGE',
            'TARGETING_TYPE_AUTHORIZED_SELLER_STATUS',
            'TARGETING_TYPE_GEO_REGION',
            'TARGETING_TYPE_INVENTORY_SOURCE_GROUP',
            'TARGETING_TYPE_EXCHANGE',
            'TARGETING_TYPE_SUB_EXCHANGE',
            'TARGETING_TYPE_POI',
            'TARGETING_TYPE_BUSINESS_CHAIN',
            'TARGETING_TYPE_CONTENT_DURATION',
            'TARGETING_TYPE_CONTENT_STREAM_TYPE',
            'TARGETING_TYPE_NATIVE_CONTENT_POSITION',
            'TARGETING_TYPE_OMID',
            'TARGETING_TYPE_AUDIO_CONTENT_TYPE',
            'TARGETING_TYPE_CONTENT_GENRE',
            'TARGETING_TYPE_YOUTUBE_VIDEO',
            'TARGETING_TYPE_YOUTUBE_CHANNEL',
            'TARGETING_TYPE_SESSION_POSITION',
          ),
          assignedTargetingOptionId: 'string',
        }),
      )
      .output(EmptySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdListAssignedTargetingOptions:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          advertiserId: 'string',
          insertionOrderId: 'string',
          'filter?': 'string',
          'orderBy?': 'string',
          'pageSize?': 'number.integer',
          'pageToken?': 'string',
        }),
      )
      .output(BulkListInsertionOrderAssignedTargetingOptionsResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV2AdvertisersAdvertiserIdInvoices: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        'issueMonth?': 'string',
        'loiSapinInvoiceType?':
          "'LOI_SAPIN_INVOICE_TYPE_UNSPECIFIED' | 'LOI_SAPIN_INVOICE_TYPE_MEDIA' | 'LOI_SAPIN_INVOICE_TYPE_PLATFORM'",
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListInvoicesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdInvoicesLookupInvoiceCurrency: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        'invoiceMonth?': 'string',
      }),
    )
    .output(LookupInvoiceCurrencyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdLineItems: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListLineItemsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdLineItems: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        'bidStrategy?': BiddingStrategySchema.describe(
          'Required. The bidding strategy of the line item.',
        ),
        'budget?': LineItemBudgetSchema.describe(
          'Required. The budget allocation setting of the line item.',
        ),
        'campaignId?': type('string').describe(
          'Output only. The unique ID of the campaign that the line item belongs to.',
        ),
        'conversionCounting?': ConversionCountingConfigSchema.describe(
          'The conversion tracking setting of the line item.',
        ),
        'creativeIds?': type('string[]').describe(
          'The IDs of the creatives associated with the line item.',
        ),
        'displayName?': type('string').describe(
          'Required. The display name of the line item. Must be UTF-8 encoded with a maximum size of 240 bytes.',
        ),
        'entityStatus?': type(
          "'ENTITY_STATUS_UNSPECIFIED' | 'ENTITY_STATUS_ACTIVE' | 'ENTITY_STATUS_ARCHIVED' | 'ENTITY_STATUS_DRAFT' | 'ENTITY_STATUS_PAUSED' | 'ENTITY_STATUS_SCHEDULED_FOR_DELETION'",
        ).describe(
          "Required. Controls whether or not the line item can spend its budget and bid on inventory. * For CreateLineItem method, only `ENTITY_STATUS_DRAFT` is allowed. To activate a line item, use UpdateLineItem method and update the status to `ENTITY_STATUS_ACTIVE` after creation. * A line item cannot be changed back to `ENTITY_STATUS_DRAFT` status from any other status. * If the line item's parent insertion order is not active, the line item can't spend its budget even if its own status is `ENTITY_STATUS_ACTIVE`.",
        ),
        'excludeNewExchanges?': type('boolean').describe(
          'Whether to exclude new exchanges from automatically being targeted by the line item. This field is false by default.',
        ),
        'flight?': LineItemFlightSchema.describe(
          "Required. The start and end time of the line item's flight.",
        ),
        'frequencyCap?': FrequencyCapSchema.describe(
          'Required. The impression frequency cap settings of the line item. The max_impressions field in this settings object must be used if assigning a limited cap.',
        ),
        'insertionOrderId?': type('string').describe(
          'Required. Immutable. The unique ID of the insertion order that the line item belongs to.',
        ),
        'integrationDetails?': IntegrationDetailsSchema.describe(
          'Integration details of the line item.',
        ),
        'lineItemId?': type('string').describe(
          'Output only. The unique ID of the line item. Assigned by the system.',
        ),
        'lineItemType?': type
          .enumerated(
            'LINE_ITEM_TYPE_UNSPECIFIED',
            'LINE_ITEM_TYPE_DISPLAY_DEFAULT',
            'LINE_ITEM_TYPE_DISPLAY_MOBILE_APP_INSTALL',
            'LINE_ITEM_TYPE_VIDEO_DEFAULT',
            'LINE_ITEM_TYPE_VIDEO_MOBILE_APP_INSTALL',
            'LINE_ITEM_TYPE_DISPLAY_MOBILE_APP_INVENTORY',
            'LINE_ITEM_TYPE_VIDEO_MOBILE_APP_INVENTORY',
            'LINE_ITEM_TYPE_AUDIO_DEFAULT',
            'LINE_ITEM_TYPE_VIDEO_OVER_THE_TOP',
            'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_ACTION',
            'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_NON_SKIPPABLE',
            'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_VIDEO_SEQUENCE',
            'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_AUDIO',
            'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_REACH',
            'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_SIMPLE',
            'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_NON_SKIPPABLE_OVER_THE_TOP',
            'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_REACH_OVER_THE_TOP',
            'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_SIMPLE_OVER_THE_TOP',
            'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_TARGET_FREQUENCY',
          )
          .describe('Required. Immutable. The type of the line item.'),
        'mobileApp?': MobileAppSchema.describe(
          'The mobile app promoted by the line item. This is applicable only when line_item_type is either `LINE_ITEM_TYPE_DISPLAY_MOBILE_APP_INSTALL` or `LINE_ITEM_TYPE_VIDEO_MOBILE_APP_INSTALL`.',
        ),
        'name?': type('string').describe('Output only. The resource name of the line item.'),
        'pacing?': PacingSchema.describe(
          'Required. The budget spending speed setting of the line item.',
        ),
        'partnerCosts?': type(PartnerCostSchema)
          .array()
          .describe(
            'The partner costs associated with the line item. If absent or empty in CreateLineItem method, the newly created line item will inherit partner costs from its parent insertion order.',
          ),
        'partnerRevenueModel?': PartnerRevenueModelSchema.describe(
          'Required. The partner revenue model setting of the line item.',
        ),
        'reservationType?': type(
          "'RESERVATION_TYPE_UNSPECIFIED' | 'RESERVATION_TYPE_NOT_GUARANTEED' | 'RESERVATION_TYPE_PROGRAMMATIC_GUARANTEED' | 'RESERVATION_TYPE_TAG_GUARANTEED' | 'RESERVATION_TYPE_PETRA_VIRAL' | 'RESERVATION_TYPE_INSTANT_RESERVE'",
        ).describe('Output only. The reservation type of the line item.'),
        'targetingExpansion?': TargetingExpansionConfigSchema.describe(
          'The [targeting expansion](//support.google.com/displayvideo/answer/10191558) settings of the line item. This config is only applicable when eligible audience list targeting is assigned to the line item. Beginning **March 25, 2023**, these settings may represent the [optimized targeting feature](//support.google.com/displayvideo/answer/12060859) in place of targeting expansion. This feature will be rolled out to all partners by early May 2023.',
        ),
        'updateTime?': type('string').describe(
          'Output only. The timestamp when the line item was last updated. Assigned by the system.',
        ),
        'warningMessages?': type(
          "'LINE_ITEM_WARNING_MESSAGE_UNSPECIFIED' | 'INVALID_FLIGHT_DATES' | 'EXPIRED' | 'PENDING_FLIGHT' | 'ALL_PARTNER_ENABLED_EXCHANGES_NEGATIVELY_TARGETED' | 'INVALID_INVENTORY_SOURCE' | 'APP_INVENTORY_INVALID_SITE_TARGETING' | 'APP_INVENTORY_INVALID_AUDIENCE_LISTS' | 'NO_VALID_CREATIVE' | 'PARENT_INSERTION_ORDER_PAUSED' | 'PARENT_INSERTION_ORDER_EXPIRED' | 'DEPRECATED_FIRST_PARTY_AUDIENCE_EXCLUSION'",
        )
          .array()
          .describe(
            'Output only. The warning messages generated by the line item. These warnings do not block saving the line item, but some may block the line item from running.',
          ),
        'youtubeAndPartnersSettings?': YoutubeAndPartnersSettingsSchema.describe(
          'Output only. Settings specific to YouTube and Partners line items.',
        ),
      }),
    )
    .output(LineItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdLineItemsLineItemId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        lineItemId: 'string',
      }),
    )
    .output(LineItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2AdvertisersAdvertiserIdLineItemsLineItemId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        lineItemId: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2AdvertisersAdvertiserIdLineItemsLineItemId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        lineItemId: 'string',
        'updateMask?': 'string',
        'bidStrategy?': BiddingStrategySchema.describe(
          'Required. The bidding strategy of the line item.',
        ),
        'budget?': LineItemBudgetSchema.describe(
          'Required. The budget allocation setting of the line item.',
        ),
        'campaignId?': type('string').describe(
          'Output only. The unique ID of the campaign that the line item belongs to.',
        ),
        'conversionCounting?': ConversionCountingConfigSchema.describe(
          'The conversion tracking setting of the line item.',
        ),
        'creativeIds?': type('string[]').describe(
          'The IDs of the creatives associated with the line item.',
        ),
        'displayName?': type('string').describe(
          'Required. The display name of the line item. Must be UTF-8 encoded with a maximum size of 240 bytes.',
        ),
        'entityStatus?': type(
          "'ENTITY_STATUS_UNSPECIFIED' | 'ENTITY_STATUS_ACTIVE' | 'ENTITY_STATUS_ARCHIVED' | 'ENTITY_STATUS_DRAFT' | 'ENTITY_STATUS_PAUSED' | 'ENTITY_STATUS_SCHEDULED_FOR_DELETION'",
        ).describe(
          "Required. Controls whether or not the line item can spend its budget and bid on inventory. * For CreateLineItem method, only `ENTITY_STATUS_DRAFT` is allowed. To activate a line item, use UpdateLineItem method and update the status to `ENTITY_STATUS_ACTIVE` after creation. * A line item cannot be changed back to `ENTITY_STATUS_DRAFT` status from any other status. * If the line item's parent insertion order is not active, the line item can't spend its budget even if its own status is `ENTITY_STATUS_ACTIVE`.",
        ),
        'excludeNewExchanges?': type('boolean').describe(
          'Whether to exclude new exchanges from automatically being targeted by the line item. This field is false by default.',
        ),
        'flight?': LineItemFlightSchema.describe(
          "Required. The start and end time of the line item's flight.",
        ),
        'frequencyCap?': FrequencyCapSchema.describe(
          'Required. The impression frequency cap settings of the line item. The max_impressions field in this settings object must be used if assigning a limited cap.',
        ),
        'insertionOrderId?': type('string').describe(
          'Required. Immutable. The unique ID of the insertion order that the line item belongs to.',
        ),
        'integrationDetails?': IntegrationDetailsSchema.describe(
          'Integration details of the line item.',
        ),
        'lineItemType?': type
          .enumerated(
            'LINE_ITEM_TYPE_UNSPECIFIED',
            'LINE_ITEM_TYPE_DISPLAY_DEFAULT',
            'LINE_ITEM_TYPE_DISPLAY_MOBILE_APP_INSTALL',
            'LINE_ITEM_TYPE_VIDEO_DEFAULT',
            'LINE_ITEM_TYPE_VIDEO_MOBILE_APP_INSTALL',
            'LINE_ITEM_TYPE_DISPLAY_MOBILE_APP_INVENTORY',
            'LINE_ITEM_TYPE_VIDEO_MOBILE_APP_INVENTORY',
            'LINE_ITEM_TYPE_AUDIO_DEFAULT',
            'LINE_ITEM_TYPE_VIDEO_OVER_THE_TOP',
            'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_ACTION',
            'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_NON_SKIPPABLE',
            'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_VIDEO_SEQUENCE',
            'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_AUDIO',
            'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_REACH',
            'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_SIMPLE',
            'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_NON_SKIPPABLE_OVER_THE_TOP',
            'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_REACH_OVER_THE_TOP',
            'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_SIMPLE_OVER_THE_TOP',
            'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_TARGET_FREQUENCY',
          )
          .describe('Required. Immutable. The type of the line item.'),
        'mobileApp?': MobileAppSchema.describe(
          'The mobile app promoted by the line item. This is applicable only when line_item_type is either `LINE_ITEM_TYPE_DISPLAY_MOBILE_APP_INSTALL` or `LINE_ITEM_TYPE_VIDEO_MOBILE_APP_INSTALL`.',
        ),
        'name?': type('string').describe('Output only. The resource name of the line item.'),
        'pacing?': PacingSchema.describe(
          'Required. The budget spending speed setting of the line item.',
        ),
        'partnerCosts?': type(PartnerCostSchema)
          .array()
          .describe(
            'The partner costs associated with the line item. If absent or empty in CreateLineItem method, the newly created line item will inherit partner costs from its parent insertion order.',
          ),
        'partnerRevenueModel?': PartnerRevenueModelSchema.describe(
          'Required. The partner revenue model setting of the line item.',
        ),
        'reservationType?': type(
          "'RESERVATION_TYPE_UNSPECIFIED' | 'RESERVATION_TYPE_NOT_GUARANTEED' | 'RESERVATION_TYPE_PROGRAMMATIC_GUARANTEED' | 'RESERVATION_TYPE_TAG_GUARANTEED' | 'RESERVATION_TYPE_PETRA_VIRAL' | 'RESERVATION_TYPE_INSTANT_RESERVE'",
        ).describe('Output only. The reservation type of the line item.'),
        'targetingExpansion?': TargetingExpansionConfigSchema.describe(
          'The [targeting expansion](//support.google.com/displayvideo/answer/10191558) settings of the line item. This config is only applicable when eligible audience list targeting is assigned to the line item. Beginning **March 25, 2023**, these settings may represent the [optimized targeting feature](//support.google.com/displayvideo/answer/12060859) in place of targeting expansion. This feature will be rolled out to all partners by early May 2023.',
        ),
        'updateTime?': type('string').describe(
          'Output only. The timestamp when the line item was last updated. Assigned by the system.',
        ),
        'warningMessages?': type(
          "'LINE_ITEM_WARNING_MESSAGE_UNSPECIFIED' | 'INVALID_FLIGHT_DATES' | 'EXPIRED' | 'PENDING_FLIGHT' | 'ALL_PARTNER_ENABLED_EXCHANGES_NEGATIVELY_TARGETED' | 'INVALID_INVENTORY_SOURCE' | 'APP_INVENTORY_INVALID_SITE_TARGETING' | 'APP_INVENTORY_INVALID_AUDIENCE_LISTS' | 'NO_VALID_CREATIVE' | 'PARENT_INSERTION_ORDER_PAUSED' | 'PARENT_INSERTION_ORDER_EXPIRED' | 'DEPRECATED_FIRST_PARTY_AUDIENCE_EXCLUSION'",
        )
          .array()
          .describe(
            'Output only. The warning messages generated by the line item. These warnings do not block saving the line item, but some may block the line item from running.',
          ),
        'youtubeAndPartnersSettings?': YoutubeAndPartnersSettingsSchema.describe(
          'Output only. Settings specific to YouTube and Partners line items.',
        ),
      }),
    )
    .output(LineItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptions:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          advertiserId: 'string',
          lineItemId: 'string',
          targetingType: type.enumerated(
            'TARGETING_TYPE_UNSPECIFIED',
            'TARGETING_TYPE_CHANNEL',
            'TARGETING_TYPE_APP_CATEGORY',
            'TARGETING_TYPE_APP',
            'TARGETING_TYPE_URL',
            'TARGETING_TYPE_DAY_AND_TIME',
            'TARGETING_TYPE_AGE_RANGE',
            'TARGETING_TYPE_REGIONAL_LOCATION_LIST',
            'TARGETING_TYPE_PROXIMITY_LOCATION_LIST',
            'TARGETING_TYPE_GENDER',
            'TARGETING_TYPE_VIDEO_PLAYER_SIZE',
            'TARGETING_TYPE_USER_REWARDED_CONTENT',
            'TARGETING_TYPE_PARENTAL_STATUS',
            'TARGETING_TYPE_CONTENT_INSTREAM_POSITION',
            'TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION',
            'TARGETING_TYPE_DEVICE_TYPE',
            'TARGETING_TYPE_AUDIENCE_GROUP',
            'TARGETING_TYPE_BROWSER',
            'TARGETING_TYPE_HOUSEHOLD_INCOME',
            'TARGETING_TYPE_ON_SCREEN_POSITION',
            'TARGETING_TYPE_THIRD_PARTY_VERIFIER',
            'TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION',
            'TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION',
            'TARGETING_TYPE_ENVIRONMENT',
            'TARGETING_TYPE_CARRIER_AND_ISP',
            'TARGETING_TYPE_OPERATING_SYSTEM',
            'TARGETING_TYPE_DEVICE_MAKE_MODEL',
            'TARGETING_TYPE_KEYWORD',
            'TARGETING_TYPE_NEGATIVE_KEYWORD_LIST',
            'TARGETING_TYPE_VIEWABILITY',
            'TARGETING_TYPE_CATEGORY',
            'TARGETING_TYPE_INVENTORY_SOURCE',
            'TARGETING_TYPE_LANGUAGE',
            'TARGETING_TYPE_AUTHORIZED_SELLER_STATUS',
            'TARGETING_TYPE_GEO_REGION',
            'TARGETING_TYPE_INVENTORY_SOURCE_GROUP',
            'TARGETING_TYPE_EXCHANGE',
            'TARGETING_TYPE_SUB_EXCHANGE',
            'TARGETING_TYPE_POI',
            'TARGETING_TYPE_BUSINESS_CHAIN',
            'TARGETING_TYPE_CONTENT_DURATION',
            'TARGETING_TYPE_CONTENT_STREAM_TYPE',
            'TARGETING_TYPE_NATIVE_CONTENT_POSITION',
            'TARGETING_TYPE_OMID',
            'TARGETING_TYPE_AUDIO_CONTENT_TYPE',
            'TARGETING_TYPE_CONTENT_GENRE',
            'TARGETING_TYPE_YOUTUBE_VIDEO',
            'TARGETING_TYPE_YOUTUBE_CHANNEL',
            'TARGETING_TYPE_SESSION_POSITION',
          ),
          'filter?': 'string',
          'orderBy?': 'string',
          'pageSize?': 'number.integer',
          'pageToken?': 'string',
        }),
      )
      .output(ListLineItemAssignedTargetingOptionsResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptions:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          advertiserId: 'string',
          lineItemId: 'string',
          targetingType: type.enumerated(
            'TARGETING_TYPE_UNSPECIFIED',
            'TARGETING_TYPE_CHANNEL',
            'TARGETING_TYPE_APP_CATEGORY',
            'TARGETING_TYPE_APP',
            'TARGETING_TYPE_URL',
            'TARGETING_TYPE_DAY_AND_TIME',
            'TARGETING_TYPE_AGE_RANGE',
            'TARGETING_TYPE_REGIONAL_LOCATION_LIST',
            'TARGETING_TYPE_PROXIMITY_LOCATION_LIST',
            'TARGETING_TYPE_GENDER',
            'TARGETING_TYPE_VIDEO_PLAYER_SIZE',
            'TARGETING_TYPE_USER_REWARDED_CONTENT',
            'TARGETING_TYPE_PARENTAL_STATUS',
            'TARGETING_TYPE_CONTENT_INSTREAM_POSITION',
            'TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION',
            'TARGETING_TYPE_DEVICE_TYPE',
            'TARGETING_TYPE_AUDIENCE_GROUP',
            'TARGETING_TYPE_BROWSER',
            'TARGETING_TYPE_HOUSEHOLD_INCOME',
            'TARGETING_TYPE_ON_SCREEN_POSITION',
            'TARGETING_TYPE_THIRD_PARTY_VERIFIER',
            'TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION',
            'TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION',
            'TARGETING_TYPE_ENVIRONMENT',
            'TARGETING_TYPE_CARRIER_AND_ISP',
            'TARGETING_TYPE_OPERATING_SYSTEM',
            'TARGETING_TYPE_DEVICE_MAKE_MODEL',
            'TARGETING_TYPE_KEYWORD',
            'TARGETING_TYPE_NEGATIVE_KEYWORD_LIST',
            'TARGETING_TYPE_VIEWABILITY',
            'TARGETING_TYPE_CATEGORY',
            'TARGETING_TYPE_INVENTORY_SOURCE',
            'TARGETING_TYPE_LANGUAGE',
            'TARGETING_TYPE_AUTHORIZED_SELLER_STATUS',
            'TARGETING_TYPE_GEO_REGION',
            'TARGETING_TYPE_INVENTORY_SOURCE_GROUP',
            'TARGETING_TYPE_EXCHANGE',
            'TARGETING_TYPE_SUB_EXCHANGE',
            'TARGETING_TYPE_POI',
            'TARGETING_TYPE_BUSINESS_CHAIN',
            'TARGETING_TYPE_CONTENT_DURATION',
            'TARGETING_TYPE_CONTENT_STREAM_TYPE',
            'TARGETING_TYPE_NATIVE_CONTENT_POSITION',
            'TARGETING_TYPE_OMID',
            'TARGETING_TYPE_AUDIO_CONTENT_TYPE',
            'TARGETING_TYPE_CONTENT_GENRE',
            'TARGETING_TYPE_YOUTUBE_VIDEO',
            'TARGETING_TYPE_YOUTUBE_CHANNEL',
            'TARGETING_TYPE_SESSION_POSITION',
          ),
          'ageRangeDetails?': AgeRangeAssignedTargetingOptionDetailsSchema.describe(
            'Age range details. This field will be populated when the targeting_type is `TARGETING_TYPE_AGE_RANGE`.',
          ),
          'appCategoryDetails?': AppCategoryAssignedTargetingOptionDetailsSchema.describe(
            'App category details. This field will be populated when the targeting_type is `TARGETING_TYPE_APP_CATEGORY`.',
          ),
          'appDetails?': AppAssignedTargetingOptionDetailsSchema.describe(
            'App details. This field will be populated when the targeting_type is `TARGETING_TYPE_APP`.',
          ),
          'assignedTargetingOptionId?': type('string').describe(
            'Output only. The unique ID of the assigned targeting option. The ID is only unique within a given resource and targeting type. It may be reused in other contexts.',
          ),
          'assignedTargetingOptionIdAlias?': type('string').describe(
            'Output only. An alias for the assigned_targeting_option_id. This value can be used in place of `assignedTargetingOptionId` when retrieving or deleting existing targeting. This field will only be supported for all assigned targeting options of the following targeting types: * `TARGETING_TYPE_AGE_RANGE` * `TARGETING_TYPE_DEVICE_TYPE` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_ENVIRONMENT` * `TARGETING_TYPE_EXCHANGE` * `TARGETING_TYPE_GENDER` * `TARGETING_TYPE_HOUSEHOLD_INCOME` * `TARGETING_TYPE_NATIVE_CONTENT_POSITION` * `TARGETING_TYPE_OMID` * `TARGETING_TYPE_PARENTAL_STATUS` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION` * `TARGETING_TYPE_VIDEO_PLAYER_SIZE` * `TARGETING_TYPE_VIEWABILITY` This field is also supported for line item assigned targeting options of the following targeting types: * `TARGETING_TYPE_CONTENT_INSTREAM_POSITION` * `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION`',
          ),
          'audienceGroupDetails?': AudienceGroupAssignedTargetingOptionDetailsSchema.describe(
            'Audience targeting details. This field will be populated when the targeting_type is `TARGETING_TYPE_AUDIENCE_GROUP`. You can only target one audience group option per resource.',
          ),
          'audioContentTypeDetails?': AudioContentTypeAssignedTargetingOptionDetailsSchema.describe(
            'Audio content type details. This field will be populated when the targeting_type is `TARGETING_TYPE_AUDIO_CONTENT_TYPE`.',
          ),
          'authorizedSellerStatusDetails?':
            AuthorizedSellerStatusAssignedTargetingOptionDetailsSchema.describe(
              "Authorized seller status details. This field will be populated when the targeting_type is `TARGETING_TYPE_AUTHORIZED_SELLER_STATUS`. You can only target one authorized seller status option per resource. If a resource doesn't have an authorized seller status option, all authorized sellers indicated as DIRECT or RESELLER in the ads.txt file are targeted by default.",
            ),
          'browserDetails?': BrowserAssignedTargetingOptionDetailsSchema.describe(
            'Browser details. This field will be populated when the targeting_type is `TARGETING_TYPE_BROWSER`.',
          ),
          'businessChainDetails?': BusinessChainAssignedTargetingOptionDetailsSchema.describe(
            'Business chain details. This field will be populated when the targeting_type is `TARGETING_TYPE_BUSINESS_CHAIN`.',
          ),
          'carrierAndIspDetails?': CarrierAndIspAssignedTargetingOptionDetailsSchema.describe(
            'Carrier and ISP details. This field will be populated when the targeting_type is `TARGETING_TYPE_CARRIER_AND_ISP`.',
          ),
          'categoryDetails?': CategoryAssignedTargetingOptionDetailsSchema.describe(
            'Category details. This field will be populated when the targeting_type is `TARGETING_TYPE_CATEGORY`. Targeting a category will also target its subcategories. If a category is excluded from targeting and a subcategory is included, the exclusion will take precedence.',
          ),
          'channelDetails?': ChannelAssignedTargetingOptionDetailsSchema.describe(
            'Channel details. This field will be populated when the targeting_type is `TARGETING_TYPE_CHANNEL`.',
          ),
          'contentDurationDetails?': ContentDurationAssignedTargetingOptionDetailsSchema.describe(
            'Content duration details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_DURATION`.',
          ),
          'contentGenreDetails?': ContentGenreAssignedTargetingOptionDetailsSchema.describe(
            'Content genre details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_GENRE`.',
          ),
          'contentInstreamPositionDetails?':
            ContentInstreamPositionAssignedTargetingOptionDetailsSchema.describe(
              'Content instream position details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_INSTREAM_POSITION`.',
            ),
          'contentOutstreamPositionDetails?':
            ContentOutstreamPositionAssignedTargetingOptionDetailsSchema.describe(
              'Content outstream position details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION`.',
            ),
          'contentStreamTypeDetails?':
            ContentStreamTypeAssignedTargetingOptionDetailsSchema.describe(
              'Content duration details. This field will be populated when the TargetingType is `TARGETING_TYPE_CONTENT_STREAM_TYPE`.',
            ),
          'dayAndTimeDetails?': DayAndTimeAssignedTargetingOptionDetailsSchema.describe(
            'Day and time details. This field will be populated when the targeting_type is `TARGETING_TYPE_DAY_AND_TIME`.',
          ),
          'deviceMakeModelDetails?': DeviceMakeModelAssignedTargetingOptionDetailsSchema.describe(
            'Device make and model details. This field will be populated when the targeting_type is `TARGETING_TYPE_DEVICE_MAKE_MODEL`.',
          ),
          'deviceTypeDetails?': DeviceTypeAssignedTargetingOptionDetailsSchema.describe(
            'Device Type details. This field will be populated when the targeting_type is `TARGETING_TYPE_DEVICE_TYPE`.',
          ),
          'digitalContentLabelExclusionDetails?':
            DigitalContentLabelAssignedTargetingOptionDetailsSchema.describe(
              "Digital content label details. This field will be populated when the targeting_type is `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION`. Digital content labels are targeting exclusions. Advertiser level digital content label exclusions, if set, are always applied in serving (even though they aren't visible in resource settings). Resource settings can exclude content labels in addition to advertiser exclusions, but can't override them. A line item won't serve if all the digital content labels are excluded.",
            ),
          'environmentDetails?': EnvironmentAssignedTargetingOptionDetailsSchema.describe(
            'Environment details. This field will be populated when the targeting_type is `TARGETING_TYPE_ENVIRONMENT`.',
          ),
          'exchangeDetails?': ExchangeAssignedTargetingOptionDetailsSchema.describe(
            'Exchange details. This field will be populated when the targeting_type is `TARGETING_TYPE_EXCHANGE`.',
          ),
          'genderDetails?': GenderAssignedTargetingOptionDetailsSchema.describe(
            'Gender details. This field will be populated when the targeting_type is `TARGETING_TYPE_GENDER`.',
          ),
          'geoRegionDetails?': GeoRegionAssignedTargetingOptionDetailsSchema.describe(
            'Geographic region details. This field will be populated when the targeting_type is `TARGETING_TYPE_GEO_REGION`.',
          ),
          'householdIncomeDetails?': HouseholdIncomeAssignedTargetingOptionDetailsSchema.describe(
            'Household income details. This field will be populated when the targeting_type is `TARGETING_TYPE_HOUSEHOLD_INCOME`.',
          ),
          'inheritance?': type(
            "'INHERITANCE_UNSPECIFIED' | 'NOT_INHERITED' | 'INHERITED_FROM_PARTNER' | 'INHERITED_FROM_ADVERTISER'",
          ).describe('Output only. The inheritance status of the assigned targeting option.'),
          'inventorySourceDetails?': InventorySourceAssignedTargetingOptionDetailsSchema.describe(
            'Inventory source details. This field will be populated when the targeting_type is `TARGETING_TYPE_INVENTORY_SOURCE`.',
          ),
          'inventorySourceGroupDetails?':
            InventorySourceGroupAssignedTargetingOptionDetailsSchema.describe(
              'Inventory source group details. This field will be populated when the targeting_type is `TARGETING_TYPE_INVENTORY_SOURCE_GROUP`.',
            ),
          'keywordDetails?': KeywordAssignedTargetingOptionDetailsSchema.describe(
            'Keyword details. This field will be populated when the targeting_type is `TARGETING_TYPE_KEYWORD`. A maximum of 5000 direct negative keywords can be assigned to a resource. No limit on number of positive keywords that can be assigned.',
          ),
          'languageDetails?': LanguageAssignedTargetingOptionDetailsSchema.describe(
            'Language details. This field will be populated when the targeting_type is `TARGETING_TYPE_LANGUAGE`.',
          ),
          'name?': type('string').describe(
            'Output only. The resource name for this assigned targeting option.',
          ),
          'nativeContentPositionDetails?':
            NativeContentPositionAssignedTargetingOptionDetailsSchema.describe(
              'Native content position details. This field will be populated when the targeting_type is `TARGETING_TYPE_NATIVE_CONTENT_POSITION`.',
            ),
          'negativeKeywordListDetails?':
            NegativeKeywordListAssignedTargetingOptionDetailsSchema.describe(
              'Keyword details. This field will be populated when the targeting_type is `TARGETING_TYPE_NEGATIVE_KEYWORD_LIST`. A maximum of 4 negative keyword lists can be assigned to a resource.',
            ),
          'omidDetails?': OmidAssignedTargetingOptionDetailsSchema.describe(
            'Open Measurement enabled inventory details. This field will be populated when the targeting_type is `TARGETING_TYPE_OMID`.',
          ),
          'onScreenPositionDetails?': OnScreenPositionAssignedTargetingOptionDetailsSchema.describe(
            'On screen position details. This field will be populated when the targeting_type is `TARGETING_TYPE_ON_SCREEN_POSITION`.',
          ),
          'operatingSystemDetails?': OperatingSystemAssignedTargetingOptionDetailsSchema.describe(
            'Operating system details. This field will be populated when the targeting_type is `TARGETING_TYPE_OPERATING_SYSTEM`.',
          ),
          'parentalStatusDetails?': ParentalStatusAssignedTargetingOptionDetailsSchema.describe(
            'Parental status details. This field will be populated when the targeting_type is `TARGETING_TYPE_PARENTAL_STATUS`.',
          ),
          'poiDetails?': PoiAssignedTargetingOptionDetailsSchema.describe(
            'POI details. This field will be populated when the targeting_type is `TARGETING_TYPE_POI`.',
          ),
          'proximityLocationListDetails?':
            ProximityLocationListAssignedTargetingOptionDetailsSchema.describe(
              'Proximity location list details. This field will be populated when the targeting_type is `TARGETING_TYPE_PROXIMITY_LOCATION_LIST`.',
            ),
          'regionalLocationListDetails?':
            RegionalLocationListAssignedTargetingOptionDetailsSchema.describe(
              'Regional location list details. This field will be populated when the targeting_type is `TARGETING_TYPE_REGIONAL_LOCATION_LIST`.',
            ),
          'sensitiveCategoryExclusionDetails?':
            SensitiveCategoryAssignedTargetingOptionDetailsSchema.describe(
              "Sensitive category details. This field will be populated when the targeting_type is `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION`. Sensitive categories are targeting exclusions. Advertiser level sensitive category exclusions, if set, are always applied in serving (even though they aren't visible in resource settings). Resource settings can exclude sensitive categories in addition to advertiser exclusions, but can't override them.",
            ),
          'sessionPositionDetails?': SessionPositionAssignedTargetingOptionDetailsSchema.describe(
            'Session position details. This field will be populated when the targeting_type is `TARGETING_TYPE_SESSION_POSITION`.',
          ),
          'subExchangeDetails?': SubExchangeAssignedTargetingOptionDetailsSchema.describe(
            'Sub-exchange details. This field will be populated when the targeting_type is `TARGETING_TYPE_SUB_EXCHANGE`.',
          ),
          'thirdPartyVerifierDetails?':
            ThirdPartyVerifierAssignedTargetingOptionDetailsSchema.describe(
              'Third party verification details. This field will be populated when the targeting_type is `TARGETING_TYPE_THIRD_PARTY_VERIFIER`.',
            ),
          'urlDetails?': UrlAssignedTargetingOptionDetailsSchema.describe(
            'URL details. This field will be populated when the targeting_type is `TARGETING_TYPE_URL`.',
          ),
          'userRewardedContentDetails?':
            UserRewardedContentAssignedTargetingOptionDetailsSchema.describe(
              'User rewarded content details. This field will be populated when the targeting_type is `TARGETING_TYPE_USER_REWARDED_CONTENT`.',
            ),
          'videoPlayerSizeDetails?': VideoPlayerSizeAssignedTargetingOptionDetailsSchema.describe(
            'Video player size details. This field will be populated when the targeting_type is `TARGETING_TYPE_VIDEO_PLAYER_SIZE`.',
          ),
          'viewabilityDetails?': ViewabilityAssignedTargetingOptionDetailsSchema.describe(
            'Viewability details. This field will be populated when the targeting_type is `TARGETING_TYPE_VIEWABILITY`. You can only target one viewability option per resource.',
          ),
          'youtubeChannelDetails?': YoutubeChannelAssignedTargetingOptionDetailsSchema.describe(
            'YouTube channel details. This field will be populated when the targeting_type is `TARGETING_TYPE_YOUTUBE_CHANNEL`.',
          ),
          'youtubeVideoDetails?': YoutubeVideoAssignedTargetingOptionDetailsSchema.describe(
            'YouTube video details. This field will be populated when the targeting_type is `TARGETING_TYPE_YOUTUBE_VIDEO`.',
          ),
        }),
      )
      .output(AssignedTargetingOptionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          advertiserId: 'string',
          lineItemId: 'string',
          targetingType: type.enumerated(
            'TARGETING_TYPE_UNSPECIFIED',
            'TARGETING_TYPE_CHANNEL',
            'TARGETING_TYPE_APP_CATEGORY',
            'TARGETING_TYPE_APP',
            'TARGETING_TYPE_URL',
            'TARGETING_TYPE_DAY_AND_TIME',
            'TARGETING_TYPE_AGE_RANGE',
            'TARGETING_TYPE_REGIONAL_LOCATION_LIST',
            'TARGETING_TYPE_PROXIMITY_LOCATION_LIST',
            'TARGETING_TYPE_GENDER',
            'TARGETING_TYPE_VIDEO_PLAYER_SIZE',
            'TARGETING_TYPE_USER_REWARDED_CONTENT',
            'TARGETING_TYPE_PARENTAL_STATUS',
            'TARGETING_TYPE_CONTENT_INSTREAM_POSITION',
            'TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION',
            'TARGETING_TYPE_DEVICE_TYPE',
            'TARGETING_TYPE_AUDIENCE_GROUP',
            'TARGETING_TYPE_BROWSER',
            'TARGETING_TYPE_HOUSEHOLD_INCOME',
            'TARGETING_TYPE_ON_SCREEN_POSITION',
            'TARGETING_TYPE_THIRD_PARTY_VERIFIER',
            'TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION',
            'TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION',
            'TARGETING_TYPE_ENVIRONMENT',
            'TARGETING_TYPE_CARRIER_AND_ISP',
            'TARGETING_TYPE_OPERATING_SYSTEM',
            'TARGETING_TYPE_DEVICE_MAKE_MODEL',
            'TARGETING_TYPE_KEYWORD',
            'TARGETING_TYPE_NEGATIVE_KEYWORD_LIST',
            'TARGETING_TYPE_VIEWABILITY',
            'TARGETING_TYPE_CATEGORY',
            'TARGETING_TYPE_INVENTORY_SOURCE',
            'TARGETING_TYPE_LANGUAGE',
            'TARGETING_TYPE_AUTHORIZED_SELLER_STATUS',
            'TARGETING_TYPE_GEO_REGION',
            'TARGETING_TYPE_INVENTORY_SOURCE_GROUP',
            'TARGETING_TYPE_EXCHANGE',
            'TARGETING_TYPE_SUB_EXCHANGE',
            'TARGETING_TYPE_POI',
            'TARGETING_TYPE_BUSINESS_CHAIN',
            'TARGETING_TYPE_CONTENT_DURATION',
            'TARGETING_TYPE_CONTENT_STREAM_TYPE',
            'TARGETING_TYPE_NATIVE_CONTENT_POSITION',
            'TARGETING_TYPE_OMID',
            'TARGETING_TYPE_AUDIO_CONTENT_TYPE',
            'TARGETING_TYPE_CONTENT_GENRE',
            'TARGETING_TYPE_YOUTUBE_VIDEO',
            'TARGETING_TYPE_YOUTUBE_CHANNEL',
            'TARGETING_TYPE_SESSION_POSITION',
          ),
          assignedTargetingOptionId: 'string',
        }),
      )
      .output(AssignedTargetingOptionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          advertiserId: 'string',
          lineItemId: 'string',
          targetingType: type.enumerated(
            'TARGETING_TYPE_UNSPECIFIED',
            'TARGETING_TYPE_CHANNEL',
            'TARGETING_TYPE_APP_CATEGORY',
            'TARGETING_TYPE_APP',
            'TARGETING_TYPE_URL',
            'TARGETING_TYPE_DAY_AND_TIME',
            'TARGETING_TYPE_AGE_RANGE',
            'TARGETING_TYPE_REGIONAL_LOCATION_LIST',
            'TARGETING_TYPE_PROXIMITY_LOCATION_LIST',
            'TARGETING_TYPE_GENDER',
            'TARGETING_TYPE_VIDEO_PLAYER_SIZE',
            'TARGETING_TYPE_USER_REWARDED_CONTENT',
            'TARGETING_TYPE_PARENTAL_STATUS',
            'TARGETING_TYPE_CONTENT_INSTREAM_POSITION',
            'TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION',
            'TARGETING_TYPE_DEVICE_TYPE',
            'TARGETING_TYPE_AUDIENCE_GROUP',
            'TARGETING_TYPE_BROWSER',
            'TARGETING_TYPE_HOUSEHOLD_INCOME',
            'TARGETING_TYPE_ON_SCREEN_POSITION',
            'TARGETING_TYPE_THIRD_PARTY_VERIFIER',
            'TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION',
            'TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION',
            'TARGETING_TYPE_ENVIRONMENT',
            'TARGETING_TYPE_CARRIER_AND_ISP',
            'TARGETING_TYPE_OPERATING_SYSTEM',
            'TARGETING_TYPE_DEVICE_MAKE_MODEL',
            'TARGETING_TYPE_KEYWORD',
            'TARGETING_TYPE_NEGATIVE_KEYWORD_LIST',
            'TARGETING_TYPE_VIEWABILITY',
            'TARGETING_TYPE_CATEGORY',
            'TARGETING_TYPE_INVENTORY_SOURCE',
            'TARGETING_TYPE_LANGUAGE',
            'TARGETING_TYPE_AUTHORIZED_SELLER_STATUS',
            'TARGETING_TYPE_GEO_REGION',
            'TARGETING_TYPE_INVENTORY_SOURCE_GROUP',
            'TARGETING_TYPE_EXCHANGE',
            'TARGETING_TYPE_SUB_EXCHANGE',
            'TARGETING_TYPE_POI',
            'TARGETING_TYPE_BUSINESS_CHAIN',
            'TARGETING_TYPE_CONTENT_DURATION',
            'TARGETING_TYPE_CONTENT_STREAM_TYPE',
            'TARGETING_TYPE_NATIVE_CONTENT_POSITION',
            'TARGETING_TYPE_OMID',
            'TARGETING_TYPE_AUDIO_CONTENT_TYPE',
            'TARGETING_TYPE_CONTENT_GENRE',
            'TARGETING_TYPE_YOUTUBE_VIDEO',
            'TARGETING_TYPE_YOUTUBE_CHANNEL',
            'TARGETING_TYPE_SESSION_POSITION',
          ),
          assignedTargetingOptionId: 'string',
        }),
      )
      .output(EmptySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV2AdvertisersAdvertiserIdLineItemsLineItemIdDuplicate: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        lineItemId: 'string',
        'targetDisplayName?': type('string').describe(
          'The display name of the new line item. Must be UTF-8 encoded with a maximum size of 240 bytes.',
        ),
      }),
    )
    .output(DuplicateLineItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdLineItemsBulkEditAssignedTargetingOptions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        'createRequests?': type(CreateAssignedTargetingOptionsRequestSchema)
          .array()
          .describe(
            'The assigned targeting options to create in batch, specified as a list of CreateAssignedTargetingOptionsRequest. Supported targeting types include: * `TARGETING_TYPE_AGE_RANGE` * `TARGETING_TYPE_APP` * `TARGETING_TYPE_APP_CATEGORY` * `TARGETING_TYPE_AUDIENCE_GROUP` * `TARGETING_TYPE_AUDIO_CONTENT_TYPE` * `TARGETING_TYPE_AUTHORIZED_SELLER_STATUS` * `TARGETING_TYPE_BROWSER` * `TARGETING_TYPE_BUSINESS_CHAIN` * `TARGETING_TYPE_CARRIER_AND_ISP` * `TARGETING_TYPE_CATEGORY` * `TARGETING_TYPE_CHANNEL` * `TARGETING_TYPE_CONTENT_DURATION` * `TARGETING_TYPE_CONTENT_GENRE` * `TARGETING_TYPE_CONTENT_INSTREAM_POSITION` * `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION` * `TARGETING_TYPE_CONTENT_STREAM_TYPE` * `TARGETING_TYPE_DAY_AND_TIME` * `TARGETING_TYPE_DEVICE_MAKE_MODEL` * `TARGETING_TYPE_DEVICE_TYPE` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_ENVIRONMENT` * `TARGETING_TYPE_EXCHANGE` * `TARGETING_TYPE_GENDER` * `TARGETING_TYPE_GEO_REGION` * `TARGETING_TYPE_HOUSEHOLD_INCOME` * `TARGETING_TYPE_INVENTORY_SOURCE` * `TARGETING_TYPE_INVENTORY_SOURCE_GROUP` * `TARGETING_TYPE_KEYWORD` * `TARGETING_TYPE_LANGUAGE` * `TARGETING_TYPE_NATIVE_CONTENT_POSITION` * `TARGETING_TYPE_NEGATIVE_KEYWORD_LIST` * `TARGETING_TYPE_OMID` * `TARGETING_TYPE_ON_SCREEN_POSITION` * `TARGETING_TYPE_OPERATING_SYSTEM` * `TARGETING_TYPE_PARENTAL_STATUS` * `TARGETING_TYPE_POI` * `TARGETING_TYPE_PROXIMITY_LOCATION_LIST` * `TARGETING_TYPE_REGIONAL_LOCATION_LIST` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION` * `TARGETING_TYPE_SUB_EXCHANGE` * `TARGETING_TYPE_THIRD_PARTY_VERIFIER` * `TARGETING_TYPE_URL` * `TARGETING_TYPE_USER_REWARDED_CONTENT` * `TARGETING_TYPE_VIDEO_PLAYER_SIZE` * `TARGETING_TYPE_VIEWABILITY`',
          ),
        'deleteRequests?': type(DeleteAssignedTargetingOptionsRequestSchema)
          .array()
          .describe(
            'The assigned targeting options to delete in batch, specified as a list of DeleteAssignedTargetingOptionsRequest. Supported targeting types include: * `TARGETING_TYPE_AGE_RANGE` * `TARGETING_TYPE_APP` * `TARGETING_TYPE_APP_CATEGORY` * `TARGETING_TYPE_AUDIENCE_GROUP` * `TARGETING_TYPE_AUDIO_CONTENT_TYPE` * `TARGETING_TYPE_AUTHORIZED_SELLER_STATUS` * `TARGETING_TYPE_BROWSER` * `TARGETING_TYPE_BUSINESS_CHAIN` * `TARGETING_TYPE_CARRIER_AND_ISP` * `TARGETING_TYPE_CATEGORY` * `TARGETING_TYPE_CHANNEL` * `TARGETING_TYPE_CONTENT_DURATION` * `TARGETING_TYPE_CONTENT_GENRE` * `TARGETING_TYPE_CONTENT_INSTREAM_POSITION` * `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION` * `TARGETING_TYPE_CONTENT_STREAM_TYPE` * `TARGETING_TYPE_DAY_AND_TIME` * `TARGETING_TYPE_DEVICE_MAKE_MODEL` * `TARGETING_TYPE_DEVICE_TYPE` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_ENVIRONMENT` * `TARGETING_TYPE_EXCHANGE` * `TARGETING_TYPE_GENDER` * `TARGETING_TYPE_GEO_REGION` * `TARGETING_TYPE_HOUSEHOLD_INCOME` * `TARGETING_TYPE_INVENTORY_SOURCE` * `TARGETING_TYPE_INVENTORY_SOURCE_GROUP` * `TARGETING_TYPE_KEYWORD` * `TARGETING_TYPE_LANGUAGE` * `TARGETING_TYPE_NATIVE_CONTENT_POSITION` * `TARGETING_TYPE_NEGATIVE_KEYWORD_LIST` * `TARGETING_TYPE_OMID` * `TARGETING_TYPE_ON_SCREEN_POSITION` * `TARGETING_TYPE_OPERATING_SYSTEM` * `TARGETING_TYPE_PARENTAL_STATUS` * `TARGETING_TYPE_POI` * `TARGETING_TYPE_PROXIMITY_LOCATION_LIST` * `TARGETING_TYPE_REGIONAL_LOCATION_LIST` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION` * `TARGETING_TYPE_SUB_EXCHANGE` * `TARGETING_TYPE_THIRD_PARTY_VERIFIER` * `TARGETING_TYPE_URL` * `TARGETING_TYPE_USER_REWARDED_CONTENT` * `TARGETING_TYPE_VIDEO_PLAYER_SIZE` * `TARGETING_TYPE_VIEWABILITY`',
          ),
        'lineItemIds?': type('string[]').describe(
          'Required. The ID of the line items whose targeting is being updated.',
        ),
      }),
    )
    .output(BulkEditAssignedTargetingOptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdLineItemsBulkListAssignedTargetingOptions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        'filter?': 'string',
        'lineItemIds?': 'string[]',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(BulkListAssignedTargetingOptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdLineItemsBulkUpdate: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        'lineItemIds?': type('string[]').describe('Required. IDs of line items to update.'),
        'targetLineItem?': LineItemSchema.describe(
          'Required. A line item object containing the fields to be updated and the new values to assign to all line items specified in line_item_ids."',
        ),
        'updateMask?': type('string').describe(
          'Required. A field mask identifying which fields to update. Only the following fields are currently supported: * entityStatus',
        ),
      }),
    )
    .output(BulkUpdateLineItemsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdLineItemsGenerateDefault: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        'displayName?': type('string').describe(
          'Required. The display name of the line item. Must be UTF-8 encoded with a maximum size of 240 bytes.',
        ),
        'insertionOrderId?': type('string').describe(
          'Required. The unique ID of the insertion order that the line item belongs to.',
        ),
        'lineItemType?': type
          .enumerated(
            'LINE_ITEM_TYPE_UNSPECIFIED',
            'LINE_ITEM_TYPE_DISPLAY_DEFAULT',
            'LINE_ITEM_TYPE_DISPLAY_MOBILE_APP_INSTALL',
            'LINE_ITEM_TYPE_VIDEO_DEFAULT',
            'LINE_ITEM_TYPE_VIDEO_MOBILE_APP_INSTALL',
            'LINE_ITEM_TYPE_DISPLAY_MOBILE_APP_INVENTORY',
            'LINE_ITEM_TYPE_VIDEO_MOBILE_APP_INVENTORY',
            'LINE_ITEM_TYPE_AUDIO_DEFAULT',
            'LINE_ITEM_TYPE_VIDEO_OVER_THE_TOP',
            'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_ACTION',
            'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_NON_SKIPPABLE',
            'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_VIDEO_SEQUENCE',
            'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_AUDIO',
            'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_REACH',
            'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_SIMPLE',
            'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_NON_SKIPPABLE_OVER_THE_TOP',
            'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_REACH_OVER_THE_TOP',
            'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_SIMPLE_OVER_THE_TOP',
            'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_TARGET_FREQUENCY',
          )
          .describe('Required. The type of the line item.'),
        'mobileApp?': MobileAppSchema.describe(
          'The mobile app promoted by the line item. This is applicable only when line_item_type is either `LINE_ITEM_TYPE_DISPLAY_MOBILE_APP_INSTALL` or `LINE_ITEM_TYPE_VIDEO_MOBILE_APP_INSTALL`.',
        ),
      }),
    )
    .output(LineItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdLocationLists: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListLocationListsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdLocationLists: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        'displayName?': type('string').describe(
          'Required. The display name of the location list. Must be UTF-8 encoded with a maximum size of 240 bytes.',
        ),
        'locationListId?': type('string').describe(
          'Output only. The unique ID of the location list. Assigned by the system.',
        ),
        'locationType?': type(
          "'TARGETING_LOCATION_TYPE_UNSPECIFIED' | 'TARGETING_LOCATION_TYPE_PROXIMITY' | 'TARGETING_LOCATION_TYPE_REGIONAL'",
        ).describe(
          'Required. Immutable. The type of location. All locations in the list will share this type.',
        ),
        'name?': type('string').describe('Output only. The resource name of the location list.'),
      }),
    )
    .output(LocationListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2AdvertisersAdvertiserIdLocationListsLocationListId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        locationListId: 'string',
        'updateMask?': 'string',
        'displayName?': type('string').describe(
          'Required. The display name of the location list. Must be UTF-8 encoded with a maximum size of 240 bytes.',
        ),
        'locationType?': type(
          "'TARGETING_LOCATION_TYPE_UNSPECIFIED' | 'TARGETING_LOCATION_TYPE_PROXIMITY' | 'TARGETING_LOCATION_TYPE_REGIONAL'",
        ).describe(
          'Required. Immutable. The type of location. All locations in the list will share this type.',
        ),
        'name?': type('string').describe('Output only. The resource name of the location list.'),
      }),
    )
    .output(LocationListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocations: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        locationListId: 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListAssignedLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocations: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        locationListId: 'string',
        'assignedLocationId?': type('string').describe(
          'Output only. The unique ID of the assigned location. The ID is only unique within a location list. It may be reused in other contexts.',
        ),
        'name?': type('string').describe(
          'Output only. The resource name of the assigned location.',
        ),
        'targetingOptionId?': type('string').describe(
          'Required. The ID of the targeting option assigned to the location list. Must be of type TARGETING_TYPE_GEO_REGION.',
        ),
      }),
    )
    .output(AssignedLocationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsAssignedLocationId:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          advertiserId: 'string',
          locationListId: 'string',
          assignedLocationId: 'string',
        }),
      )
      .output(EmptySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsBulkEdit: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        locationListId: 'string',
        'createdAssignedLocations?': type(AssignedLocationSchema)
          .array()
          .describe(
            'The assigned locations to create in bulk, specified as a list of AssignedLocations.',
          ),
        'deletedAssignedLocations?': type('string[]').describe(
          'The IDs of the assigned locations to delete in bulk, specified as a list of assigned_location_ids.',
        ),
      }),
    )
    .output(BulkEditAssignedLocationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdManualTriggers: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListManualTriggersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdManualTriggers: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        'activationDurationMinutes?': type('string').describe(
          'Required. The maximum duration of each activation in minutes. Must be between 1 and 360 inclusive. After this duration, the trigger will be automatically deactivated.',
        ),
        'displayName?': type('string').describe(
          'Required. The display name of the manual trigger. Must be UTF-8 encoded with a maximum size of 240 bytes.',
        ),
        'latestActivationTime?': type('string').describe(
          "Output only. The timestamp of the trigger's latest activation.",
        ),
        'name?': type('string').describe('Output only. The resource name of the manual trigger.'),
        'state?': type("'STATE_UNSPECIFIED' | 'INACTIVE' | 'ACTIVE'").describe(
          'Output only. The state of the manual trigger. Will be set to the `INACTIVE` state upon creation.',
        ),
        'triggerId?': type('string').describe('Output only. The unique ID of the manual trigger.'),
      }),
    )
    .output(ManualTriggerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdManualTriggersTriggerId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        triggerId: 'string',
      }),
    )
    .output(ManualTriggerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2AdvertisersAdvertiserIdManualTriggersTriggerId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        triggerId: 'string',
        'updateMask?': 'string',
        'activationDurationMinutes?': type('string').describe(
          'Required. The maximum duration of each activation in minutes. Must be between 1 and 360 inclusive. After this duration, the trigger will be automatically deactivated.',
        ),
        'displayName?': type('string').describe(
          'Required. The display name of the manual trigger. Must be UTF-8 encoded with a maximum size of 240 bytes.',
        ),
        'latestActivationTime?': type('string').describe(
          "Output only. The timestamp of the trigger's latest activation.",
        ),
        'name?': type('string').describe('Output only. The resource name of the manual trigger.'),
        'state?': type("'STATE_UNSPECIFIED' | 'INACTIVE' | 'ACTIVE'").describe(
          'Output only. The state of the manual trigger. Will be set to the `INACTIVE` state upon creation.',
        ),
      }),
    )
    .output(ManualTriggerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdManualTriggersTriggerIdActivate: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        triggerId: 'string',
      }),
    )
    .output(ManualTriggerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdManualTriggersTriggerIdDeactivate: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        triggerId: 'string',
      }),
    )
    .output(ManualTriggerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdNegativeKeywordLists: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListNegativeKeywordListsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdNegativeKeywordLists: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        'displayName?': type('string').describe(
          'Required. The display name of the negative keyword list. Must be UTF-8 encoded with a maximum size of 255 bytes.',
        ),
        'name?': type('string').describe(
          'Output only. The resource name of the negative keyword list.',
        ),
        'negativeKeywordListId?': type('string').describe(
          'Output only. The unique ID of the negative keyword list. Assigned by the system.',
        ),
        'targetedLineItemCount?': type('string').describe(
          'Output only. Number of line items that are directly targeting this negative keyword list.',
        ),
      }),
    )
    .output(NegativeKeywordListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        negativeKeywordListId: 'string',
        'updateMask?': 'string',
        'displayName?': type('string').describe(
          'Required. The display name of the negative keyword list. Must be UTF-8 encoded with a maximum size of 255 bytes.',
        ),
        'name?': type('string').describe(
          'Output only. The resource name of the negative keyword list.',
        ),
        'targetedLineItemCount?': type('string').describe(
          'Output only. Number of line items that are directly targeting this negative keyword list.',
        ),
      }),
    )
    .output(NegativeKeywordListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywords: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        negativeKeywordListId: 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListNegativeKeywordsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsKeywordValue:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          advertiserId: 'string',
          negativeKeywordListId: 'string',
          keywordValue: 'string',
        }),
      )
      .output(EmptySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsBulkEdit:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          advertiserId: 'string',
          negativeKeywordListId: 'string',
          'createdNegativeKeywords?': type(NegativeKeywordSchema)
            .array()
            .describe(
              'The negative keywords to create in batch, specified as a list of NegativeKeywords.',
            ),
          'deletedNegativeKeywords?': type('string[]').describe(
            'The negative keywords to delete in batch, specified as a list of keyword_values.',
          ),
        }),
      )
      .output(BulkEditNegativeKeywordsResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsReplace:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          advertiserId: 'string',
          negativeKeywordListId: 'string',
          'newNegativeKeywords?': type(NegativeKeywordSchema)
            .array()
            .describe(
              'The negative keywords that will replace the existing keywords in the negative keyword list, specified as a list of NegativeKeywords.',
            ),
        }),
      )
      .output(ReplaceNegativeKeywordsResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        targetingType: type.enumerated(
          'TARGETING_TYPE_UNSPECIFIED',
          'TARGETING_TYPE_CHANNEL',
          'TARGETING_TYPE_APP_CATEGORY',
          'TARGETING_TYPE_APP',
          'TARGETING_TYPE_URL',
          'TARGETING_TYPE_DAY_AND_TIME',
          'TARGETING_TYPE_AGE_RANGE',
          'TARGETING_TYPE_REGIONAL_LOCATION_LIST',
          'TARGETING_TYPE_PROXIMITY_LOCATION_LIST',
          'TARGETING_TYPE_GENDER',
          'TARGETING_TYPE_VIDEO_PLAYER_SIZE',
          'TARGETING_TYPE_USER_REWARDED_CONTENT',
          'TARGETING_TYPE_PARENTAL_STATUS',
          'TARGETING_TYPE_CONTENT_INSTREAM_POSITION',
          'TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION',
          'TARGETING_TYPE_DEVICE_TYPE',
          'TARGETING_TYPE_AUDIENCE_GROUP',
          'TARGETING_TYPE_BROWSER',
          'TARGETING_TYPE_HOUSEHOLD_INCOME',
          'TARGETING_TYPE_ON_SCREEN_POSITION',
          'TARGETING_TYPE_THIRD_PARTY_VERIFIER',
          'TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION',
          'TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION',
          'TARGETING_TYPE_ENVIRONMENT',
          'TARGETING_TYPE_CARRIER_AND_ISP',
          'TARGETING_TYPE_OPERATING_SYSTEM',
          'TARGETING_TYPE_DEVICE_MAKE_MODEL',
          'TARGETING_TYPE_KEYWORD',
          'TARGETING_TYPE_NEGATIVE_KEYWORD_LIST',
          'TARGETING_TYPE_VIEWABILITY',
          'TARGETING_TYPE_CATEGORY',
          'TARGETING_TYPE_INVENTORY_SOURCE',
          'TARGETING_TYPE_LANGUAGE',
          'TARGETING_TYPE_AUTHORIZED_SELLER_STATUS',
          'TARGETING_TYPE_GEO_REGION',
          'TARGETING_TYPE_INVENTORY_SOURCE_GROUP',
          'TARGETING_TYPE_EXCHANGE',
          'TARGETING_TYPE_SUB_EXCHANGE',
          'TARGETING_TYPE_POI',
          'TARGETING_TYPE_BUSINESS_CHAIN',
          'TARGETING_TYPE_CONTENT_DURATION',
          'TARGETING_TYPE_CONTENT_STREAM_TYPE',
          'TARGETING_TYPE_NATIVE_CONTENT_POSITION',
          'TARGETING_TYPE_OMID',
          'TARGETING_TYPE_AUDIO_CONTENT_TYPE',
          'TARGETING_TYPE_CONTENT_GENRE',
          'TARGETING_TYPE_YOUTUBE_VIDEO',
          'TARGETING_TYPE_YOUTUBE_CHANNEL',
          'TARGETING_TYPE_SESSION_POSITION',
        ),
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListAdvertiserAssignedTargetingOptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        targetingType: type.enumerated(
          'TARGETING_TYPE_UNSPECIFIED',
          'TARGETING_TYPE_CHANNEL',
          'TARGETING_TYPE_APP_CATEGORY',
          'TARGETING_TYPE_APP',
          'TARGETING_TYPE_URL',
          'TARGETING_TYPE_DAY_AND_TIME',
          'TARGETING_TYPE_AGE_RANGE',
          'TARGETING_TYPE_REGIONAL_LOCATION_LIST',
          'TARGETING_TYPE_PROXIMITY_LOCATION_LIST',
          'TARGETING_TYPE_GENDER',
          'TARGETING_TYPE_VIDEO_PLAYER_SIZE',
          'TARGETING_TYPE_USER_REWARDED_CONTENT',
          'TARGETING_TYPE_PARENTAL_STATUS',
          'TARGETING_TYPE_CONTENT_INSTREAM_POSITION',
          'TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION',
          'TARGETING_TYPE_DEVICE_TYPE',
          'TARGETING_TYPE_AUDIENCE_GROUP',
          'TARGETING_TYPE_BROWSER',
          'TARGETING_TYPE_HOUSEHOLD_INCOME',
          'TARGETING_TYPE_ON_SCREEN_POSITION',
          'TARGETING_TYPE_THIRD_PARTY_VERIFIER',
          'TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION',
          'TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION',
          'TARGETING_TYPE_ENVIRONMENT',
          'TARGETING_TYPE_CARRIER_AND_ISP',
          'TARGETING_TYPE_OPERATING_SYSTEM',
          'TARGETING_TYPE_DEVICE_MAKE_MODEL',
          'TARGETING_TYPE_KEYWORD',
          'TARGETING_TYPE_NEGATIVE_KEYWORD_LIST',
          'TARGETING_TYPE_VIEWABILITY',
          'TARGETING_TYPE_CATEGORY',
          'TARGETING_TYPE_INVENTORY_SOURCE',
          'TARGETING_TYPE_LANGUAGE',
          'TARGETING_TYPE_AUTHORIZED_SELLER_STATUS',
          'TARGETING_TYPE_GEO_REGION',
          'TARGETING_TYPE_INVENTORY_SOURCE_GROUP',
          'TARGETING_TYPE_EXCHANGE',
          'TARGETING_TYPE_SUB_EXCHANGE',
          'TARGETING_TYPE_POI',
          'TARGETING_TYPE_BUSINESS_CHAIN',
          'TARGETING_TYPE_CONTENT_DURATION',
          'TARGETING_TYPE_CONTENT_STREAM_TYPE',
          'TARGETING_TYPE_NATIVE_CONTENT_POSITION',
          'TARGETING_TYPE_OMID',
          'TARGETING_TYPE_AUDIO_CONTENT_TYPE',
          'TARGETING_TYPE_CONTENT_GENRE',
          'TARGETING_TYPE_YOUTUBE_VIDEO',
          'TARGETING_TYPE_YOUTUBE_CHANNEL',
          'TARGETING_TYPE_SESSION_POSITION',
        ),
        'ageRangeDetails?': AgeRangeAssignedTargetingOptionDetailsSchema.describe(
          'Age range details. This field will be populated when the targeting_type is `TARGETING_TYPE_AGE_RANGE`.',
        ),
        'appCategoryDetails?': AppCategoryAssignedTargetingOptionDetailsSchema.describe(
          'App category details. This field will be populated when the targeting_type is `TARGETING_TYPE_APP_CATEGORY`.',
        ),
        'appDetails?': AppAssignedTargetingOptionDetailsSchema.describe(
          'App details. This field will be populated when the targeting_type is `TARGETING_TYPE_APP`.',
        ),
        'assignedTargetingOptionId?': type('string').describe(
          'Output only. The unique ID of the assigned targeting option. The ID is only unique within a given resource and targeting type. It may be reused in other contexts.',
        ),
        'assignedTargetingOptionIdAlias?': type('string').describe(
          'Output only. An alias for the assigned_targeting_option_id. This value can be used in place of `assignedTargetingOptionId` when retrieving or deleting existing targeting. This field will only be supported for all assigned targeting options of the following targeting types: * `TARGETING_TYPE_AGE_RANGE` * `TARGETING_TYPE_DEVICE_TYPE` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_ENVIRONMENT` * `TARGETING_TYPE_EXCHANGE` * `TARGETING_TYPE_GENDER` * `TARGETING_TYPE_HOUSEHOLD_INCOME` * `TARGETING_TYPE_NATIVE_CONTENT_POSITION` * `TARGETING_TYPE_OMID` * `TARGETING_TYPE_PARENTAL_STATUS` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION` * `TARGETING_TYPE_VIDEO_PLAYER_SIZE` * `TARGETING_TYPE_VIEWABILITY` This field is also supported for line item assigned targeting options of the following targeting types: * `TARGETING_TYPE_CONTENT_INSTREAM_POSITION` * `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION`',
        ),
        'audienceGroupDetails?': AudienceGroupAssignedTargetingOptionDetailsSchema.describe(
          'Audience targeting details. This field will be populated when the targeting_type is `TARGETING_TYPE_AUDIENCE_GROUP`. You can only target one audience group option per resource.',
        ),
        'audioContentTypeDetails?': AudioContentTypeAssignedTargetingOptionDetailsSchema.describe(
          'Audio content type details. This field will be populated when the targeting_type is `TARGETING_TYPE_AUDIO_CONTENT_TYPE`.',
        ),
        'authorizedSellerStatusDetails?':
          AuthorizedSellerStatusAssignedTargetingOptionDetailsSchema.describe(
            "Authorized seller status details. This field will be populated when the targeting_type is `TARGETING_TYPE_AUTHORIZED_SELLER_STATUS`. You can only target one authorized seller status option per resource. If a resource doesn't have an authorized seller status option, all authorized sellers indicated as DIRECT or RESELLER in the ads.txt file are targeted by default.",
          ),
        'browserDetails?': BrowserAssignedTargetingOptionDetailsSchema.describe(
          'Browser details. This field will be populated when the targeting_type is `TARGETING_TYPE_BROWSER`.',
        ),
        'businessChainDetails?': BusinessChainAssignedTargetingOptionDetailsSchema.describe(
          'Business chain details. This field will be populated when the targeting_type is `TARGETING_TYPE_BUSINESS_CHAIN`.',
        ),
        'carrierAndIspDetails?': CarrierAndIspAssignedTargetingOptionDetailsSchema.describe(
          'Carrier and ISP details. This field will be populated when the targeting_type is `TARGETING_TYPE_CARRIER_AND_ISP`.',
        ),
        'categoryDetails?': CategoryAssignedTargetingOptionDetailsSchema.describe(
          'Category details. This field will be populated when the targeting_type is `TARGETING_TYPE_CATEGORY`. Targeting a category will also target its subcategories. If a category is excluded from targeting and a subcategory is included, the exclusion will take precedence.',
        ),
        'channelDetails?': ChannelAssignedTargetingOptionDetailsSchema.describe(
          'Channel details. This field will be populated when the targeting_type is `TARGETING_TYPE_CHANNEL`.',
        ),
        'contentDurationDetails?': ContentDurationAssignedTargetingOptionDetailsSchema.describe(
          'Content duration details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_DURATION`.',
        ),
        'contentGenreDetails?': ContentGenreAssignedTargetingOptionDetailsSchema.describe(
          'Content genre details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_GENRE`.',
        ),
        'contentInstreamPositionDetails?':
          ContentInstreamPositionAssignedTargetingOptionDetailsSchema.describe(
            'Content instream position details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_INSTREAM_POSITION`.',
          ),
        'contentOutstreamPositionDetails?':
          ContentOutstreamPositionAssignedTargetingOptionDetailsSchema.describe(
            'Content outstream position details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION`.',
          ),
        'contentStreamTypeDetails?': ContentStreamTypeAssignedTargetingOptionDetailsSchema.describe(
          'Content duration details. This field will be populated when the TargetingType is `TARGETING_TYPE_CONTENT_STREAM_TYPE`.',
        ),
        'dayAndTimeDetails?': DayAndTimeAssignedTargetingOptionDetailsSchema.describe(
          'Day and time details. This field will be populated when the targeting_type is `TARGETING_TYPE_DAY_AND_TIME`.',
        ),
        'deviceMakeModelDetails?': DeviceMakeModelAssignedTargetingOptionDetailsSchema.describe(
          'Device make and model details. This field will be populated when the targeting_type is `TARGETING_TYPE_DEVICE_MAKE_MODEL`.',
        ),
        'deviceTypeDetails?': DeviceTypeAssignedTargetingOptionDetailsSchema.describe(
          'Device Type details. This field will be populated when the targeting_type is `TARGETING_TYPE_DEVICE_TYPE`.',
        ),
        'digitalContentLabelExclusionDetails?':
          DigitalContentLabelAssignedTargetingOptionDetailsSchema.describe(
            "Digital content label details. This field will be populated when the targeting_type is `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION`. Digital content labels are targeting exclusions. Advertiser level digital content label exclusions, if set, are always applied in serving (even though they aren't visible in resource settings). Resource settings can exclude content labels in addition to advertiser exclusions, but can't override them. A line item won't serve if all the digital content labels are excluded.",
          ),
        'environmentDetails?': EnvironmentAssignedTargetingOptionDetailsSchema.describe(
          'Environment details. This field will be populated when the targeting_type is `TARGETING_TYPE_ENVIRONMENT`.',
        ),
        'exchangeDetails?': ExchangeAssignedTargetingOptionDetailsSchema.describe(
          'Exchange details. This field will be populated when the targeting_type is `TARGETING_TYPE_EXCHANGE`.',
        ),
        'genderDetails?': GenderAssignedTargetingOptionDetailsSchema.describe(
          'Gender details. This field will be populated when the targeting_type is `TARGETING_TYPE_GENDER`.',
        ),
        'geoRegionDetails?': GeoRegionAssignedTargetingOptionDetailsSchema.describe(
          'Geographic region details. This field will be populated when the targeting_type is `TARGETING_TYPE_GEO_REGION`.',
        ),
        'householdIncomeDetails?': HouseholdIncomeAssignedTargetingOptionDetailsSchema.describe(
          'Household income details. This field will be populated when the targeting_type is `TARGETING_TYPE_HOUSEHOLD_INCOME`.',
        ),
        'inheritance?': type(
          "'INHERITANCE_UNSPECIFIED' | 'NOT_INHERITED' | 'INHERITED_FROM_PARTNER' | 'INHERITED_FROM_ADVERTISER'",
        ).describe('Output only. The inheritance status of the assigned targeting option.'),
        'inventorySourceDetails?': InventorySourceAssignedTargetingOptionDetailsSchema.describe(
          'Inventory source details. This field will be populated when the targeting_type is `TARGETING_TYPE_INVENTORY_SOURCE`.',
        ),
        'inventorySourceGroupDetails?':
          InventorySourceGroupAssignedTargetingOptionDetailsSchema.describe(
            'Inventory source group details. This field will be populated when the targeting_type is `TARGETING_TYPE_INVENTORY_SOURCE_GROUP`.',
          ),
        'keywordDetails?': KeywordAssignedTargetingOptionDetailsSchema.describe(
          'Keyword details. This field will be populated when the targeting_type is `TARGETING_TYPE_KEYWORD`. A maximum of 5000 direct negative keywords can be assigned to a resource. No limit on number of positive keywords that can be assigned.',
        ),
        'languageDetails?': LanguageAssignedTargetingOptionDetailsSchema.describe(
          'Language details. This field will be populated when the targeting_type is `TARGETING_TYPE_LANGUAGE`.',
        ),
        'name?': type('string').describe(
          'Output only. The resource name for this assigned targeting option.',
        ),
        'nativeContentPositionDetails?':
          NativeContentPositionAssignedTargetingOptionDetailsSchema.describe(
            'Native content position details. This field will be populated when the targeting_type is `TARGETING_TYPE_NATIVE_CONTENT_POSITION`.',
          ),
        'negativeKeywordListDetails?':
          NegativeKeywordListAssignedTargetingOptionDetailsSchema.describe(
            'Keyword details. This field will be populated when the targeting_type is `TARGETING_TYPE_NEGATIVE_KEYWORD_LIST`. A maximum of 4 negative keyword lists can be assigned to a resource.',
          ),
        'omidDetails?': OmidAssignedTargetingOptionDetailsSchema.describe(
          'Open Measurement enabled inventory details. This field will be populated when the targeting_type is `TARGETING_TYPE_OMID`.',
        ),
        'onScreenPositionDetails?': OnScreenPositionAssignedTargetingOptionDetailsSchema.describe(
          'On screen position details. This field will be populated when the targeting_type is `TARGETING_TYPE_ON_SCREEN_POSITION`.',
        ),
        'operatingSystemDetails?': OperatingSystemAssignedTargetingOptionDetailsSchema.describe(
          'Operating system details. This field will be populated when the targeting_type is `TARGETING_TYPE_OPERATING_SYSTEM`.',
        ),
        'parentalStatusDetails?': ParentalStatusAssignedTargetingOptionDetailsSchema.describe(
          'Parental status details. This field will be populated when the targeting_type is `TARGETING_TYPE_PARENTAL_STATUS`.',
        ),
        'poiDetails?': PoiAssignedTargetingOptionDetailsSchema.describe(
          'POI details. This field will be populated when the targeting_type is `TARGETING_TYPE_POI`.',
        ),
        'proximityLocationListDetails?':
          ProximityLocationListAssignedTargetingOptionDetailsSchema.describe(
            'Proximity location list details. This field will be populated when the targeting_type is `TARGETING_TYPE_PROXIMITY_LOCATION_LIST`.',
          ),
        'regionalLocationListDetails?':
          RegionalLocationListAssignedTargetingOptionDetailsSchema.describe(
            'Regional location list details. This field will be populated when the targeting_type is `TARGETING_TYPE_REGIONAL_LOCATION_LIST`.',
          ),
        'sensitiveCategoryExclusionDetails?':
          SensitiveCategoryAssignedTargetingOptionDetailsSchema.describe(
            "Sensitive category details. This field will be populated when the targeting_type is `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION`. Sensitive categories are targeting exclusions. Advertiser level sensitive category exclusions, if set, are always applied in serving (even though they aren't visible in resource settings). Resource settings can exclude sensitive categories in addition to advertiser exclusions, but can't override them.",
          ),
        'sessionPositionDetails?': SessionPositionAssignedTargetingOptionDetailsSchema.describe(
          'Session position details. This field will be populated when the targeting_type is `TARGETING_TYPE_SESSION_POSITION`.',
        ),
        'subExchangeDetails?': SubExchangeAssignedTargetingOptionDetailsSchema.describe(
          'Sub-exchange details. This field will be populated when the targeting_type is `TARGETING_TYPE_SUB_EXCHANGE`.',
        ),
        'thirdPartyVerifierDetails?':
          ThirdPartyVerifierAssignedTargetingOptionDetailsSchema.describe(
            'Third party verification details. This field will be populated when the targeting_type is `TARGETING_TYPE_THIRD_PARTY_VERIFIER`.',
          ),
        'urlDetails?': UrlAssignedTargetingOptionDetailsSchema.describe(
          'URL details. This field will be populated when the targeting_type is `TARGETING_TYPE_URL`.',
        ),
        'userRewardedContentDetails?':
          UserRewardedContentAssignedTargetingOptionDetailsSchema.describe(
            'User rewarded content details. This field will be populated when the targeting_type is `TARGETING_TYPE_USER_REWARDED_CONTENT`.',
          ),
        'videoPlayerSizeDetails?': VideoPlayerSizeAssignedTargetingOptionDetailsSchema.describe(
          'Video player size details. This field will be populated when the targeting_type is `TARGETING_TYPE_VIDEO_PLAYER_SIZE`.',
        ),
        'viewabilityDetails?': ViewabilityAssignedTargetingOptionDetailsSchema.describe(
          'Viewability details. This field will be populated when the targeting_type is `TARGETING_TYPE_VIEWABILITY`. You can only target one viewability option per resource.',
        ),
        'youtubeChannelDetails?': YoutubeChannelAssignedTargetingOptionDetailsSchema.describe(
          'YouTube channel details. This field will be populated when the targeting_type is `TARGETING_TYPE_YOUTUBE_CHANNEL`.',
        ),
        'youtubeVideoDetails?': YoutubeVideoAssignedTargetingOptionDetailsSchema.describe(
          'YouTube video details. This field will be populated when the targeting_type is `TARGETING_TYPE_YOUTUBE_VIDEO`.',
        ),
      }),
    )
    .output(AssignedTargetingOptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          advertiserId: 'string',
          targetingType: type.enumerated(
            'TARGETING_TYPE_UNSPECIFIED',
            'TARGETING_TYPE_CHANNEL',
            'TARGETING_TYPE_APP_CATEGORY',
            'TARGETING_TYPE_APP',
            'TARGETING_TYPE_URL',
            'TARGETING_TYPE_DAY_AND_TIME',
            'TARGETING_TYPE_AGE_RANGE',
            'TARGETING_TYPE_REGIONAL_LOCATION_LIST',
            'TARGETING_TYPE_PROXIMITY_LOCATION_LIST',
            'TARGETING_TYPE_GENDER',
            'TARGETING_TYPE_VIDEO_PLAYER_SIZE',
            'TARGETING_TYPE_USER_REWARDED_CONTENT',
            'TARGETING_TYPE_PARENTAL_STATUS',
            'TARGETING_TYPE_CONTENT_INSTREAM_POSITION',
            'TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION',
            'TARGETING_TYPE_DEVICE_TYPE',
            'TARGETING_TYPE_AUDIENCE_GROUP',
            'TARGETING_TYPE_BROWSER',
            'TARGETING_TYPE_HOUSEHOLD_INCOME',
            'TARGETING_TYPE_ON_SCREEN_POSITION',
            'TARGETING_TYPE_THIRD_PARTY_VERIFIER',
            'TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION',
            'TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION',
            'TARGETING_TYPE_ENVIRONMENT',
            'TARGETING_TYPE_CARRIER_AND_ISP',
            'TARGETING_TYPE_OPERATING_SYSTEM',
            'TARGETING_TYPE_DEVICE_MAKE_MODEL',
            'TARGETING_TYPE_KEYWORD',
            'TARGETING_TYPE_NEGATIVE_KEYWORD_LIST',
            'TARGETING_TYPE_VIEWABILITY',
            'TARGETING_TYPE_CATEGORY',
            'TARGETING_TYPE_INVENTORY_SOURCE',
            'TARGETING_TYPE_LANGUAGE',
            'TARGETING_TYPE_AUTHORIZED_SELLER_STATUS',
            'TARGETING_TYPE_GEO_REGION',
            'TARGETING_TYPE_INVENTORY_SOURCE_GROUP',
            'TARGETING_TYPE_EXCHANGE',
            'TARGETING_TYPE_SUB_EXCHANGE',
            'TARGETING_TYPE_POI',
            'TARGETING_TYPE_BUSINESS_CHAIN',
            'TARGETING_TYPE_CONTENT_DURATION',
            'TARGETING_TYPE_CONTENT_STREAM_TYPE',
            'TARGETING_TYPE_NATIVE_CONTENT_POSITION',
            'TARGETING_TYPE_OMID',
            'TARGETING_TYPE_AUDIO_CONTENT_TYPE',
            'TARGETING_TYPE_CONTENT_GENRE',
            'TARGETING_TYPE_YOUTUBE_VIDEO',
            'TARGETING_TYPE_YOUTUBE_CHANNEL',
            'TARGETING_TYPE_SESSION_POSITION',
          ),
          assignedTargetingOptionId: 'string',
        }),
      )
      .output(AssignedTargetingOptionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          advertiserId: 'string',
          targetingType: type.enumerated(
            'TARGETING_TYPE_UNSPECIFIED',
            'TARGETING_TYPE_CHANNEL',
            'TARGETING_TYPE_APP_CATEGORY',
            'TARGETING_TYPE_APP',
            'TARGETING_TYPE_URL',
            'TARGETING_TYPE_DAY_AND_TIME',
            'TARGETING_TYPE_AGE_RANGE',
            'TARGETING_TYPE_REGIONAL_LOCATION_LIST',
            'TARGETING_TYPE_PROXIMITY_LOCATION_LIST',
            'TARGETING_TYPE_GENDER',
            'TARGETING_TYPE_VIDEO_PLAYER_SIZE',
            'TARGETING_TYPE_USER_REWARDED_CONTENT',
            'TARGETING_TYPE_PARENTAL_STATUS',
            'TARGETING_TYPE_CONTENT_INSTREAM_POSITION',
            'TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION',
            'TARGETING_TYPE_DEVICE_TYPE',
            'TARGETING_TYPE_AUDIENCE_GROUP',
            'TARGETING_TYPE_BROWSER',
            'TARGETING_TYPE_HOUSEHOLD_INCOME',
            'TARGETING_TYPE_ON_SCREEN_POSITION',
            'TARGETING_TYPE_THIRD_PARTY_VERIFIER',
            'TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION',
            'TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION',
            'TARGETING_TYPE_ENVIRONMENT',
            'TARGETING_TYPE_CARRIER_AND_ISP',
            'TARGETING_TYPE_OPERATING_SYSTEM',
            'TARGETING_TYPE_DEVICE_MAKE_MODEL',
            'TARGETING_TYPE_KEYWORD',
            'TARGETING_TYPE_NEGATIVE_KEYWORD_LIST',
            'TARGETING_TYPE_VIEWABILITY',
            'TARGETING_TYPE_CATEGORY',
            'TARGETING_TYPE_INVENTORY_SOURCE',
            'TARGETING_TYPE_LANGUAGE',
            'TARGETING_TYPE_AUTHORIZED_SELLER_STATUS',
            'TARGETING_TYPE_GEO_REGION',
            'TARGETING_TYPE_INVENTORY_SOURCE_GROUP',
            'TARGETING_TYPE_EXCHANGE',
            'TARGETING_TYPE_SUB_EXCHANGE',
            'TARGETING_TYPE_POI',
            'TARGETING_TYPE_BUSINESS_CHAIN',
            'TARGETING_TYPE_CONTENT_DURATION',
            'TARGETING_TYPE_CONTENT_STREAM_TYPE',
            'TARGETING_TYPE_NATIVE_CONTENT_POSITION',
            'TARGETING_TYPE_OMID',
            'TARGETING_TYPE_AUDIO_CONTENT_TYPE',
            'TARGETING_TYPE_CONTENT_GENRE',
            'TARGETING_TYPE_YOUTUBE_VIDEO',
            'TARGETING_TYPE_YOUTUBE_CHANNEL',
            'TARGETING_TYPE_SESSION_POSITION',
          ),
          assignedTargetingOptionId: 'string',
        }),
      )
      .output(EmptySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV2AdvertisersAdvertiserIdYoutubeAdGroupAds: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListYoutubeAdGroupAdsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdYoutubeAdGroupAdsYoutubeAdGroupAdId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        youtubeAdGroupAdId: 'string',
      }),
    )
    .output(YoutubeAdGroupAdSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdYoutubeAdGroups: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListYoutubeAdGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        youtubeAdGroupId: 'string',
      }),
    )
    .output(YoutubeAdGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdTargetingTypesTargetingTypeAssignedTargetingOptions:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          advertiserId: 'string',
          youtubeAdGroupId: 'string',
          targetingType: type.enumerated(
            'TARGETING_TYPE_UNSPECIFIED',
            'TARGETING_TYPE_CHANNEL',
            'TARGETING_TYPE_APP_CATEGORY',
            'TARGETING_TYPE_APP',
            'TARGETING_TYPE_URL',
            'TARGETING_TYPE_DAY_AND_TIME',
            'TARGETING_TYPE_AGE_RANGE',
            'TARGETING_TYPE_REGIONAL_LOCATION_LIST',
            'TARGETING_TYPE_PROXIMITY_LOCATION_LIST',
            'TARGETING_TYPE_GENDER',
            'TARGETING_TYPE_VIDEO_PLAYER_SIZE',
            'TARGETING_TYPE_USER_REWARDED_CONTENT',
            'TARGETING_TYPE_PARENTAL_STATUS',
            'TARGETING_TYPE_CONTENT_INSTREAM_POSITION',
            'TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION',
            'TARGETING_TYPE_DEVICE_TYPE',
            'TARGETING_TYPE_AUDIENCE_GROUP',
            'TARGETING_TYPE_BROWSER',
            'TARGETING_TYPE_HOUSEHOLD_INCOME',
            'TARGETING_TYPE_ON_SCREEN_POSITION',
            'TARGETING_TYPE_THIRD_PARTY_VERIFIER',
            'TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION',
            'TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION',
            'TARGETING_TYPE_ENVIRONMENT',
            'TARGETING_TYPE_CARRIER_AND_ISP',
            'TARGETING_TYPE_OPERATING_SYSTEM',
            'TARGETING_TYPE_DEVICE_MAKE_MODEL',
            'TARGETING_TYPE_KEYWORD',
            'TARGETING_TYPE_NEGATIVE_KEYWORD_LIST',
            'TARGETING_TYPE_VIEWABILITY',
            'TARGETING_TYPE_CATEGORY',
            'TARGETING_TYPE_INVENTORY_SOURCE',
            'TARGETING_TYPE_LANGUAGE',
            'TARGETING_TYPE_AUTHORIZED_SELLER_STATUS',
            'TARGETING_TYPE_GEO_REGION',
            'TARGETING_TYPE_INVENTORY_SOURCE_GROUP',
            'TARGETING_TYPE_EXCHANGE',
            'TARGETING_TYPE_SUB_EXCHANGE',
            'TARGETING_TYPE_POI',
            'TARGETING_TYPE_BUSINESS_CHAIN',
            'TARGETING_TYPE_CONTENT_DURATION',
            'TARGETING_TYPE_CONTENT_STREAM_TYPE',
            'TARGETING_TYPE_NATIVE_CONTENT_POSITION',
            'TARGETING_TYPE_OMID',
            'TARGETING_TYPE_AUDIO_CONTENT_TYPE',
            'TARGETING_TYPE_CONTENT_GENRE',
            'TARGETING_TYPE_YOUTUBE_VIDEO',
            'TARGETING_TYPE_YOUTUBE_CHANNEL',
            'TARGETING_TYPE_SESSION_POSITION',
          ),
          'filter?': 'string',
          'orderBy?': 'string',
          'pageSize?': 'number.integer',
          'pageToken?': 'string',
        }),
      )
      .output(ListYoutubeAdGroupAssignedTargetingOptionsResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          advertiserId: 'string',
          youtubeAdGroupId: 'string',
          targetingType: type.enumerated(
            'TARGETING_TYPE_UNSPECIFIED',
            'TARGETING_TYPE_CHANNEL',
            'TARGETING_TYPE_APP_CATEGORY',
            'TARGETING_TYPE_APP',
            'TARGETING_TYPE_URL',
            'TARGETING_TYPE_DAY_AND_TIME',
            'TARGETING_TYPE_AGE_RANGE',
            'TARGETING_TYPE_REGIONAL_LOCATION_LIST',
            'TARGETING_TYPE_PROXIMITY_LOCATION_LIST',
            'TARGETING_TYPE_GENDER',
            'TARGETING_TYPE_VIDEO_PLAYER_SIZE',
            'TARGETING_TYPE_USER_REWARDED_CONTENT',
            'TARGETING_TYPE_PARENTAL_STATUS',
            'TARGETING_TYPE_CONTENT_INSTREAM_POSITION',
            'TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION',
            'TARGETING_TYPE_DEVICE_TYPE',
            'TARGETING_TYPE_AUDIENCE_GROUP',
            'TARGETING_TYPE_BROWSER',
            'TARGETING_TYPE_HOUSEHOLD_INCOME',
            'TARGETING_TYPE_ON_SCREEN_POSITION',
            'TARGETING_TYPE_THIRD_PARTY_VERIFIER',
            'TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION',
            'TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION',
            'TARGETING_TYPE_ENVIRONMENT',
            'TARGETING_TYPE_CARRIER_AND_ISP',
            'TARGETING_TYPE_OPERATING_SYSTEM',
            'TARGETING_TYPE_DEVICE_MAKE_MODEL',
            'TARGETING_TYPE_KEYWORD',
            'TARGETING_TYPE_NEGATIVE_KEYWORD_LIST',
            'TARGETING_TYPE_VIEWABILITY',
            'TARGETING_TYPE_CATEGORY',
            'TARGETING_TYPE_INVENTORY_SOURCE',
            'TARGETING_TYPE_LANGUAGE',
            'TARGETING_TYPE_AUTHORIZED_SELLER_STATUS',
            'TARGETING_TYPE_GEO_REGION',
            'TARGETING_TYPE_INVENTORY_SOURCE_GROUP',
            'TARGETING_TYPE_EXCHANGE',
            'TARGETING_TYPE_SUB_EXCHANGE',
            'TARGETING_TYPE_POI',
            'TARGETING_TYPE_BUSINESS_CHAIN',
            'TARGETING_TYPE_CONTENT_DURATION',
            'TARGETING_TYPE_CONTENT_STREAM_TYPE',
            'TARGETING_TYPE_NATIVE_CONTENT_POSITION',
            'TARGETING_TYPE_OMID',
            'TARGETING_TYPE_AUDIO_CONTENT_TYPE',
            'TARGETING_TYPE_CONTENT_GENRE',
            'TARGETING_TYPE_YOUTUBE_VIDEO',
            'TARGETING_TYPE_YOUTUBE_CHANNEL',
            'TARGETING_TYPE_SESSION_POSITION',
          ),
          assignedTargetingOptionId: 'string',
        }),
      )
      .output(AssignedTargetingOptionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV2AdvertisersAdvertiserIdYoutubeAdGroupsBulkListAdGroupAssignedTargetingOptions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'youtubeAdGroupIds?': 'string[]',
      }),
    )
    .output(BulkListAdGroupAssignedTargetingOptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdAudit: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        'readMask?': 'string',
      }),
    )
    .output(AuditAdvertiserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdEditAssignedTargetingOptions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        'createRequests?': type(CreateAssignedTargetingOptionsRequestSchema)
          .array()
          .describe(
            'The assigned targeting options to create in batch, specified as a list of `CreateAssignedTargetingOptionsRequest`. Supported targeting types: * `TARGETING_TYPE_CHANNEL` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_OMID` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION`',
          ),
        'deleteRequests?': type(DeleteAssignedTargetingOptionsRequestSchema)
          .array()
          .describe(
            'The assigned targeting options to delete in batch, specified as a list of `DeleteAssignedTargetingOptionsRequest`. Supported targeting types: * `TARGETING_TYPE_CHANNEL` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_OMID` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION`',
          ),
      }),
    )
    .output(BulkEditAdvertiserAssignedTargetingOptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdListAssignedTargetingOptions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        advertiserId: 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(BulkListAdvertiserAssignedTargetingOptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CombinedAudiences: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'advertiserId?': 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'partnerId?': 'string',
      }),
    )
    .output(ListCombinedAudiencesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CombinedAudiencesCombinedAudienceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        combinedAudienceId: 'string',
        'advertiserId?': 'string',
        'partnerId?': 'string',
      }),
    )
    .output(CombinedAudienceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomBiddingAlgorithms: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'advertiserId?': 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'partnerId?': 'string',
      }),
    )
    .output(ListCustomBiddingAlgorithmsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CustomBiddingAlgorithms: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'advertiserId?': type('string').describe(
          'Immutable. The unique ID of the advertiser that owns the custom bidding algorithm.',
        ),
        'customBiddingAlgorithmId?': type('string').describe(
          'Output only. The unique ID of the custom bidding algorithm. Assigned by the system.',
        ),
        'customBiddingAlgorithmType?': type(
          "'CUSTOM_BIDDING_ALGORITHM_TYPE_UNSPECIFIED' | 'SCRIPT_BASED' | 'ADS_DATA_HUB_BASED' | 'GOAL_BUILDER_BASED'",
        ).describe('Required. Immutable. The type of custom bidding algorithm.'),
        'displayName?': type('string').describe(
          'Required. The display name of the custom bidding algorithm. Must be UTF-8 encoded with a maximum size of 240 bytes.',
        ),
        'entityStatus?': type(
          "'ENTITY_STATUS_UNSPECIFIED' | 'ENTITY_STATUS_ACTIVE' | 'ENTITY_STATUS_ARCHIVED' | 'ENTITY_STATUS_DRAFT' | 'ENTITY_STATUS_PAUSED' | 'ENTITY_STATUS_SCHEDULED_FOR_DELETION'",
        ).describe(
          'Controls whether or not the custom bidding algorithm can be used as a bidding strategy. Accepted values are: * `ENTITY_STATUS_ACTIVE` * `ENTITY_STATUS_ARCHIVED`',
        ),
        'modelDetails?': type(CustomBiddingModelDetailsSchema)
          .array()
          .describe(
            'Output only. The details of custom bidding models for each advertiser who has access. This field may only include the details of the queried advertiser if the algorithm [`owner`](/display-video/api/reference/rest/v1/customBiddingAlgorithms#CustomBiddingAlgorithm.FIELDS.oneof_owner) is a partner and is being retrieved using an advertiser [`accessor`](/display-video/api/reference/rest/v1/customBiddingAlgorithms/list#body.QUERY_PARAMETERS.oneof_accessor).',
          ),
        'name?': type('string').describe(
          'Output only. The resource name of the custom bidding algorithm.',
        ),
        'partnerId?': type('string').describe(
          'Immutable. The unique ID of the partner that owns the custom bidding algorithm.',
        ),
        'sharedAdvertiserIds?': type('string[]').describe(
          'The IDs of the advertisers who have access to this algorithm. If advertiser_id is set, this field will only consist of that value. This field will not be set if the algorithm [`owner`](/display-video/api/reference/rest/v1/customBiddingAlgorithms#CustomBiddingAlgorithm.FIELDS.oneof_owner) is a partner and is being retrieved using an advertiser [`accessor`](/display-video/api/reference/rest/v1/customBiddingAlgorithms/list#body.QUERY_PARAMETERS.oneof_accessor).',
        ),
      }),
    )
    .output(CustomBiddingAlgorithmSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customBiddingAlgorithmId: 'string',
        'advertiserId?': 'string',
        'partnerId?': 'string',
      }),
    )
    .output(CustomBiddingAlgorithmSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2CustomBiddingAlgorithmsCustomBiddingAlgorithmId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customBiddingAlgorithmId: 'string',
        'updateMask?': 'string',
        'advertiserId?': type('string').describe(
          'Immutable. The unique ID of the advertiser that owns the custom bidding algorithm.',
        ),
        'customBiddingAlgorithmType?': type(
          "'CUSTOM_BIDDING_ALGORITHM_TYPE_UNSPECIFIED' | 'SCRIPT_BASED' | 'ADS_DATA_HUB_BASED' | 'GOAL_BUILDER_BASED'",
        ).describe('Required. Immutable. The type of custom bidding algorithm.'),
        'displayName?': type('string').describe(
          'Required. The display name of the custom bidding algorithm. Must be UTF-8 encoded with a maximum size of 240 bytes.',
        ),
        'entityStatus?': type(
          "'ENTITY_STATUS_UNSPECIFIED' | 'ENTITY_STATUS_ACTIVE' | 'ENTITY_STATUS_ARCHIVED' | 'ENTITY_STATUS_DRAFT' | 'ENTITY_STATUS_PAUSED' | 'ENTITY_STATUS_SCHEDULED_FOR_DELETION'",
        ).describe(
          'Controls whether or not the custom bidding algorithm can be used as a bidding strategy. Accepted values are: * `ENTITY_STATUS_ACTIVE` * `ENTITY_STATUS_ARCHIVED`',
        ),
        'modelDetails?': type(CustomBiddingModelDetailsSchema)
          .array()
          .describe(
            'Output only. The details of custom bidding models for each advertiser who has access. This field may only include the details of the queried advertiser if the algorithm [`owner`](/display-video/api/reference/rest/v1/customBiddingAlgorithms#CustomBiddingAlgorithm.FIELDS.oneof_owner) is a partner and is being retrieved using an advertiser [`accessor`](/display-video/api/reference/rest/v1/customBiddingAlgorithms/list#body.QUERY_PARAMETERS.oneof_accessor).',
          ),
        'name?': type('string').describe(
          'Output only. The resource name of the custom bidding algorithm.',
        ),
        'partnerId?': type('string').describe(
          'Immutable. The unique ID of the partner that owns the custom bidding algorithm.',
        ),
        'sharedAdvertiserIds?': type('string[]').describe(
          'The IDs of the advertisers who have access to this algorithm. If advertiser_id is set, this field will only consist of that value. This field will not be set if the algorithm [`owner`](/display-video/api/reference/rest/v1/customBiddingAlgorithms#CustomBiddingAlgorithm.FIELDS.oneof_owner) is a partner and is being retrieved using an advertiser [`accessor`](/display-video/api/reference/rest/v1/customBiddingAlgorithms/list#body.QUERY_PARAMETERS.oneof_accessor).',
        ),
      }),
    )
    .output(CustomBiddingAlgorithmSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScripts: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customBiddingAlgorithmId: 'string',
        'advertiserId?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'partnerId?': 'string',
      }),
    )
    .output(ListCustomBiddingScriptsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScripts: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customBiddingAlgorithmId: 'string',
        'advertiserId?': 'string',
        'partnerId?': 'string',
        'active?': type('boolean').describe(
          'Output only. Whether the script is currently being used for scoring by the parent algorithm.',
        ),
        'createTime?': type('string').describe(
          'Output only. The time when the script was created.',
        ),
        'customBiddingScriptId?': type('string').describe(
          'Output only. The unique ID of the custom bidding script.',
        ),
        'errors?': type(ScriptErrorSchema)
          .array()
          .describe(
            'Output only. Error details of a rejected custom bidding script. This field will only be populated when Script.state is REJECTED.',
          ),
        'name?': type('string').describe(
          'Output only. The resource name of the custom bidding script.',
        ),
        'script?': CustomBiddingScriptRefSchema.describe(
          'The reference to the uploaded script file.',
        ),
        'state?': type("'STATE_UNSPECIFIED' | 'ACCEPTED' | 'REJECTED' | 'PENDING'").describe(
          'Output only. The state of the custom bidding script.',
        ),
      }),
    )
    .output(CustomBiddingScriptSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScriptsCustomBiddingScriptId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customBiddingAlgorithmId: 'string',
        customBiddingScriptId: 'string',
        'advertiserId?': 'string',
        'partnerId?': 'string',
      }),
    )
    .output(CustomBiddingScriptSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdUploadScript: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customBiddingAlgorithmId: 'string',
        'advertiserId?': 'string',
        'partnerId?': 'string',
      }),
    )
    .output(CustomBiddingScriptRefSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomLists: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'advertiserId?': 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListCustomListsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomListsCustomListId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customListId: 'string',
        'advertiserId?': 'string',
      }),
    )
    .output(CustomListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2FirstAndThirdPartyAudiences: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'advertiserId?': 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'partnerId?': 'string',
      }),
    )
    .output(ListFirstAndThirdPartyAudiencesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FirstAndThirdPartyAudiences: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'advertiserId?': 'string',
        'activeDisplayAudienceSize?': type('string').describe(
          'Output only. The estimated audience size for the Display network in the past month. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only returned in GET request.',
        ),
        'appId?': type('string').describe(
          'The app_id matches with the type of the mobile_device_ids being uploaded. Only applicable to audience_type `CUSTOMER_MATCH_DEVICE_ID`',
        ),
        'audienceSource?': type(
          "'AUDIENCE_SOURCE_UNSPECIFIED' | 'DISPLAY_VIDEO_360' | 'CAMPAIGN_MANAGER' | 'AD_MANAGER' | 'SEARCH_ADS_360' | 'YOUTUBE' | 'ADS_DATA_HUB'",
        ).describe('Output only. The source of the audience.'),
        'audienceType?': type(
          "'AUDIENCE_TYPE_UNSPECIFIED' | 'CUSTOMER_MATCH_CONTACT_INFO' | 'CUSTOMER_MATCH_DEVICE_ID' | 'CUSTOMER_MATCH_USER_ID' | 'ACTIVITY_BASED' | 'FREQUENCY_CAP' | 'TAG_BASED' | 'YOUTUBE_USERS' | 'LICENSED'",
        ).describe('The type of the audience.'),
        'contactInfoList?': ContactInfoListSchema.describe(
          'Input only. A list of contact information to define the initial audience members. Only applicable to audience_type `CUSTOMER_MATCH_CONTACT_INFO`',
        ),
        'description?': type('string').describe(
          'The user-provided description of the audience. Only applicable to first party audiences.',
        ),
        'displayAudienceSize?': type('string').describe(
          'Output only. The estimated audience size for the Display network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only returned in GET request.',
        ),
        'displayDesktopAudienceSize?': type('string').describe(
          'Output only. The estimated desktop audience size in Display network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
        ),
        'displayMobileAppAudienceSize?': type('string').describe(
          'Output only. The estimated mobile app audience size in Display network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
        ),
        'displayMobileWebAudienceSize?': type('string').describe(
          'Output only. The estimated mobile web audience size in Display network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
        ),
        'displayName?': type('string').describe(
          'The display name of the first and third party audience.',
        ),
        'firstAndThirdPartyAudienceId?': type('string').describe(
          'Output only. The unique ID of the first and third party audience. Assigned by the system.',
        ),
        'firstAndThirdPartyAudienceType?': type(
          "'FIRST_AND_THIRD_PARTY_AUDIENCE_TYPE_UNSPECIFIED' | 'FIRST_AND_THIRD_PARTY_AUDIENCE_TYPE_FIRST_PARTY' | 'FIRST_AND_THIRD_PARTY_AUDIENCE_TYPE_THIRD_PARTY'",
        ).describe('Whether the audience is a first or third party audience.'),
        'gmailAudienceSize?': type('string').describe(
          'Output only. The estimated audience size for Gmail network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
        ),
        'membershipDurationDays?': type('string').describe(
          'The duration in days that an entry remains in the audience after the qualifying event. If the audience has no expiration, set the value of this field to 10000. Otherwise, the set value must be greater than 0 and less than or equal to 540. Only applicable to first party audiences. This field is required if one of the following audience_type is used: * `CUSTOMER_MATCH_CONTACT_INFO` * `CUSTOMER_MATCH_DEVICE_ID`',
        ),
        'mobileDeviceIdList?': MobileDeviceIdListSchema.describe(
          'Input only. A list of mobile device IDs to define the initial audience members. Only applicable to audience_type `CUSTOMER_MATCH_DEVICE_ID`',
        ),
        'name?': type('string').describe(
          'Output only. The resource name of the first and third party audience.',
        ),
        'youtubeAudienceSize?': type('string').describe(
          'Output only. The estimated audience size for YouTube network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
        ),
      }),
    )
    .output(FirstAndThirdPartyAudienceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2FirstAndThirdPartyAudiencesFirstAndThirdPartyAudienceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        firstAndThirdPartyAudienceId: 'string',
        'advertiserId?': 'string',
        'partnerId?': 'string',
      }),
    )
    .output(FirstAndThirdPartyAudienceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2FirstAndThirdPartyAudiencesFirstAndThirdPartyAudienceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        firstAndThirdPartyAudienceId: 'string',
        'advertiserId?': 'string',
        'updateMask?': 'string',
        'activeDisplayAudienceSize?': type('string').describe(
          'Output only. The estimated audience size for the Display network in the past month. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only returned in GET request.',
        ),
        'appId?': type('string').describe(
          'The app_id matches with the type of the mobile_device_ids being uploaded. Only applicable to audience_type `CUSTOMER_MATCH_DEVICE_ID`',
        ),
        'audienceSource?': type(
          "'AUDIENCE_SOURCE_UNSPECIFIED' | 'DISPLAY_VIDEO_360' | 'CAMPAIGN_MANAGER' | 'AD_MANAGER' | 'SEARCH_ADS_360' | 'YOUTUBE' | 'ADS_DATA_HUB'",
        ).describe('Output only. The source of the audience.'),
        'audienceType?': type(
          "'AUDIENCE_TYPE_UNSPECIFIED' | 'CUSTOMER_MATCH_CONTACT_INFO' | 'CUSTOMER_MATCH_DEVICE_ID' | 'CUSTOMER_MATCH_USER_ID' | 'ACTIVITY_BASED' | 'FREQUENCY_CAP' | 'TAG_BASED' | 'YOUTUBE_USERS' | 'LICENSED'",
        ).describe('The type of the audience.'),
        'contactInfoList?': ContactInfoListSchema.describe(
          'Input only. A list of contact information to define the initial audience members. Only applicable to audience_type `CUSTOMER_MATCH_CONTACT_INFO`',
        ),
        'description?': type('string').describe(
          'The user-provided description of the audience. Only applicable to first party audiences.',
        ),
        'displayAudienceSize?': type('string').describe(
          'Output only. The estimated audience size for the Display network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only returned in GET request.',
        ),
        'displayDesktopAudienceSize?': type('string').describe(
          'Output only. The estimated desktop audience size in Display network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
        ),
        'displayMobileAppAudienceSize?': type('string').describe(
          'Output only. The estimated mobile app audience size in Display network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
        ),
        'displayMobileWebAudienceSize?': type('string').describe(
          'Output only. The estimated mobile web audience size in Display network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
        ),
        'displayName?': type('string').describe(
          'The display name of the first and third party audience.',
        ),
        'firstAndThirdPartyAudienceType?': type(
          "'FIRST_AND_THIRD_PARTY_AUDIENCE_TYPE_UNSPECIFIED' | 'FIRST_AND_THIRD_PARTY_AUDIENCE_TYPE_FIRST_PARTY' | 'FIRST_AND_THIRD_PARTY_AUDIENCE_TYPE_THIRD_PARTY'",
        ).describe('Whether the audience is a first or third party audience.'),
        'gmailAudienceSize?': type('string').describe(
          'Output only. The estimated audience size for Gmail network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
        ),
        'membershipDurationDays?': type('string').describe(
          'The duration in days that an entry remains in the audience after the qualifying event. If the audience has no expiration, set the value of this field to 10000. Otherwise, the set value must be greater than 0 and less than or equal to 540. Only applicable to first party audiences. This field is required if one of the following audience_type is used: * `CUSTOMER_MATCH_CONTACT_INFO` * `CUSTOMER_MATCH_DEVICE_ID`',
        ),
        'mobileDeviceIdList?': MobileDeviceIdListSchema.describe(
          'Input only. A list of mobile device IDs to define the initial audience members. Only applicable to audience_type `CUSTOMER_MATCH_DEVICE_ID`',
        ),
        'name?': type('string').describe(
          'Output only. The resource name of the first and third party audience.',
        ),
        'youtubeAudienceSize?': type('string').describe(
          'Output only. The estimated audience size for YouTube network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
        ),
      }),
    )
    .output(FirstAndThirdPartyAudienceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FirstAndThirdPartyAudiencesFirstAndThirdPartyAudienceIdEditCustomerMatchMembers: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        firstAndThirdPartyAudienceId: 'string',
        'addedContactInfoList?': ContactInfoListSchema.describe(
          'Input only. A list of contact information to define the members to be added.',
        ),
        'addedMobileDeviceIdList?': MobileDeviceIdListSchema.describe(
          'Input only. A list of mobile device IDs to define the members to be added.',
        ),
        'advertiserId?': type('string').describe(
          'Required. The ID of the owner advertiser of the updated Customer Match FirstAndThirdPartyAudience.',
        ),
      }),
    )
    .output(EditCustomerMatchMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2FloodlightGroupsFloodlightGroupId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        floodlightGroupId: 'string',
        'partnerId?': 'string',
      }),
    )
    .output(FloodlightGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2GoogleAudiences: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'advertiserId?': 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'partnerId?': 'string',
      }),
    )
    .output(ListGoogleAudiencesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2GoogleAudiencesGoogleAudienceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        googleAudienceId: 'string',
        'advertiserId?': 'string',
        'partnerId?': 'string',
      }),
    )
    .output(GoogleAudienceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2GuaranteedOrders: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'advertiserId?': 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'partnerId?': 'string',
      }),
    )
    .output(ListGuaranteedOrdersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2GuaranteedOrders: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'advertiserId?': 'string',
        'partnerId?': 'string',
        'defaultAdvertiserId?': type('string').describe(
          'Output only. The ID of default advertiser of the guaranteed order. The default advertiser is either the read_write_advertiser_id or, if that is not set, the first advertiser listed in read_advertiser_ids. Otherwise, there is no default advertiser.',
        ),
        'defaultCampaignId?': type('string').describe(
          'The ID of the default campaign that is assigned to the guaranteed order. The default campaign must belong to the default advertiser.',
        ),
        'displayName?': type('string').describe(
          'Required. The display name of the guaranteed order. Must be UTF-8 encoded with a maximum size of 240 bytes.',
        ),
        'exchange?': type
          .enumerated(
            'EXCHANGE_UNSPECIFIED',
            'EXCHANGE_GOOGLE_AD_MANAGER',
            'EXCHANGE_APPNEXUS',
            'EXCHANGE_BRIGHTROLL',
            'EXCHANGE_ADFORM',
            'EXCHANGE_ADMETA',
            'EXCHANGE_ADMIXER',
            'EXCHANGE_ADSMOGO',
            'EXCHANGE_ADSWIZZ',
            'EXCHANGE_BIDSWITCH',
            'EXCHANGE_BRIGHTROLL_DISPLAY',
            'EXCHANGE_CADREON',
            'EXCHANGE_DAILYMOTION',
            'EXCHANGE_FIVE',
            'EXCHANGE_FLUCT',
            'EXCHANGE_FREEWHEEL',
            'EXCHANGE_GENIEE',
            'EXCHANGE_GUMGUM',
            'EXCHANGE_IMOBILE',
            'EXCHANGE_IBILLBOARD',
            'EXCHANGE_IMPROVE_DIGITAL',
            'EXCHANGE_INDEX',
            'EXCHANGE_KARGO',
            'EXCHANGE_MICROAD',
            'EXCHANGE_MOPUB',
            'EXCHANGE_NEND',
            'EXCHANGE_ONE_BY_AOL_DISPLAY',
            'EXCHANGE_ONE_BY_AOL_MOBILE',
            'EXCHANGE_ONE_BY_AOL_VIDEO',
            'EXCHANGE_OOYALA',
            'EXCHANGE_OPENX',
            'EXCHANGE_PERMODO',
            'EXCHANGE_PLATFORMONE',
            'EXCHANGE_PLATFORMID',
            'EXCHANGE_PUBMATIC',
            'EXCHANGE_PULSEPOINT',
            'EXCHANGE_REVENUEMAX',
            'EXCHANGE_RUBICON',
            'EXCHANGE_SMARTCLIP',
            'EXCHANGE_SMARTRTB',
            'EXCHANGE_SMARTSTREAMTV',
            'EXCHANGE_SOVRN',
            'EXCHANGE_SPOTXCHANGE',
            'EXCHANGE_STROER',
            'EXCHANGE_TEADSTV',
            'EXCHANGE_TELARIA',
            'EXCHANGE_TVN',
            'EXCHANGE_UNITED',
            'EXCHANGE_YIELDLAB',
            'EXCHANGE_YIELDMO',
            'EXCHANGE_UNRULYX',
            'EXCHANGE_OPEN8',
            'EXCHANGE_TRITON',
            'EXCHANGE_TRIPLELIFT',
            'EXCHANGE_TABOOLA',
            'EXCHANGE_INMOBI',
            'EXCHANGE_SMAATO',
            'EXCHANGE_AJA',
            'EXCHANGE_SUPERSHIP',
            'EXCHANGE_NEXSTAR_DIGITAL',
            'EXCHANGE_WAZE',
            'EXCHANGE_SOUNDCAST',
            'EXCHANGE_SHARETHROUGH',
            'EXCHANGE_FYBER',
            'EXCHANGE_RED_FOR_PUBLISHERS',
            'EXCHANGE_MEDIANET',
            'EXCHANGE_TAPJOY',
            'EXCHANGE_VISTAR',
            'EXCHANGE_DAX',
            'EXCHANGE_JCD',
            'EXCHANGE_PLACE_EXCHANGE',
            'EXCHANGE_APPLOVIN',
            'EXCHANGE_CONNATIX',
            'EXCHANGE_RESET_DIGITAL',
            'EXCHANGE_HIVESTACK',
          )
          .describe('Required. Immutable. The exchange where the guaranteed order originated.'),
        'guaranteedOrderId?': type('string').describe(
          'Output only. The unique identifier of the guaranteed order. The guaranteed order IDs have the format `{exchange}-{legacy_guaranteed_order_id}`.',
        ),
        'legacyGuaranteedOrderId?': type('string').describe(
          'Output only. The legacy ID of the guaranteed order. Assigned by the original exchange. The legacy ID is unique within one exchange, but is not guaranteed to be unique across all guaranteed orders. This ID is used in SDF and UI.',
        ),
        'name?': type('string').describe('Output only. The resource name of the guaranteed order.'),
        'publisherName?': type('string').describe(
          'Required. The publisher name of the guaranteed order. Must be UTF-8 encoded with a maximum size of 240 bytes.',
        ),
        'readAccessInherited?': type('boolean').describe(
          'Whether all advertisers of read_write_partner_id have read access to the guaranteed order. Only applicable if read_write_partner_id is set. If True, overrides read_advertiser_ids.',
        ),
        'readAdvertiserIds?': type('string[]').describe(
          'The IDs of advertisers with read access to the guaranteed order. This field must not include the advertiser assigned to read_write_advertiser_id if it is set. All advertisers in this field must belong to read_write_partner_id or the same partner as read_write_advertiser_id.',
        ),
        'readWriteAdvertiserId?': type('string').describe(
          'The advertiser with read/write access to the guaranteed order. This is also the default advertiser of the guaranteed order.',
        ),
        'readWritePartnerId?': type('string').describe(
          'The partner with read/write access to the guaranteed order.',
        ),
        'status?': GuaranteedOrderStatusSchema.describe(
          'The status settings of the guaranteed order.',
        ),
        'updateTime?': type('string').describe(
          'Output only. The timestamp when the guaranteed order was last updated. Assigned by the system.',
        ),
      }),
    )
    .output(GuaranteedOrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2GuaranteedOrdersGuaranteedOrderId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        guaranteedOrderId: 'string',
        'advertiserId?': 'string',
        'partnerId?': 'string',
      }),
    )
    .output(GuaranteedOrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2GuaranteedOrdersGuaranteedOrderId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        guaranteedOrderId: 'string',
        'advertiserId?': 'string',
        'partnerId?': 'string',
        'updateMask?': 'string',
        'defaultAdvertiserId?': type('string').describe(
          'Output only. The ID of default advertiser of the guaranteed order. The default advertiser is either the read_write_advertiser_id or, if that is not set, the first advertiser listed in read_advertiser_ids. Otherwise, there is no default advertiser.',
        ),
        'defaultCampaignId?': type('string').describe(
          'The ID of the default campaign that is assigned to the guaranteed order. The default campaign must belong to the default advertiser.',
        ),
        'displayName?': type('string').describe(
          'Required. The display name of the guaranteed order. Must be UTF-8 encoded with a maximum size of 240 bytes.',
        ),
        'exchange?': type
          .enumerated(
            'EXCHANGE_UNSPECIFIED',
            'EXCHANGE_GOOGLE_AD_MANAGER',
            'EXCHANGE_APPNEXUS',
            'EXCHANGE_BRIGHTROLL',
            'EXCHANGE_ADFORM',
            'EXCHANGE_ADMETA',
            'EXCHANGE_ADMIXER',
            'EXCHANGE_ADSMOGO',
            'EXCHANGE_ADSWIZZ',
            'EXCHANGE_BIDSWITCH',
            'EXCHANGE_BRIGHTROLL_DISPLAY',
            'EXCHANGE_CADREON',
            'EXCHANGE_DAILYMOTION',
            'EXCHANGE_FIVE',
            'EXCHANGE_FLUCT',
            'EXCHANGE_FREEWHEEL',
            'EXCHANGE_GENIEE',
            'EXCHANGE_GUMGUM',
            'EXCHANGE_IMOBILE',
            'EXCHANGE_IBILLBOARD',
            'EXCHANGE_IMPROVE_DIGITAL',
            'EXCHANGE_INDEX',
            'EXCHANGE_KARGO',
            'EXCHANGE_MICROAD',
            'EXCHANGE_MOPUB',
            'EXCHANGE_NEND',
            'EXCHANGE_ONE_BY_AOL_DISPLAY',
            'EXCHANGE_ONE_BY_AOL_MOBILE',
            'EXCHANGE_ONE_BY_AOL_VIDEO',
            'EXCHANGE_OOYALA',
            'EXCHANGE_OPENX',
            'EXCHANGE_PERMODO',
            'EXCHANGE_PLATFORMONE',
            'EXCHANGE_PLATFORMID',
            'EXCHANGE_PUBMATIC',
            'EXCHANGE_PULSEPOINT',
            'EXCHANGE_REVENUEMAX',
            'EXCHANGE_RUBICON',
            'EXCHANGE_SMARTCLIP',
            'EXCHANGE_SMARTRTB',
            'EXCHANGE_SMARTSTREAMTV',
            'EXCHANGE_SOVRN',
            'EXCHANGE_SPOTXCHANGE',
            'EXCHANGE_STROER',
            'EXCHANGE_TEADSTV',
            'EXCHANGE_TELARIA',
            'EXCHANGE_TVN',
            'EXCHANGE_UNITED',
            'EXCHANGE_YIELDLAB',
            'EXCHANGE_YIELDMO',
            'EXCHANGE_UNRULYX',
            'EXCHANGE_OPEN8',
            'EXCHANGE_TRITON',
            'EXCHANGE_TRIPLELIFT',
            'EXCHANGE_TABOOLA',
            'EXCHANGE_INMOBI',
            'EXCHANGE_SMAATO',
            'EXCHANGE_AJA',
            'EXCHANGE_SUPERSHIP',
            'EXCHANGE_NEXSTAR_DIGITAL',
            'EXCHANGE_WAZE',
            'EXCHANGE_SOUNDCAST',
            'EXCHANGE_SHARETHROUGH',
            'EXCHANGE_FYBER',
            'EXCHANGE_RED_FOR_PUBLISHERS',
            'EXCHANGE_MEDIANET',
            'EXCHANGE_TAPJOY',
            'EXCHANGE_VISTAR',
            'EXCHANGE_DAX',
            'EXCHANGE_JCD',
            'EXCHANGE_PLACE_EXCHANGE',
            'EXCHANGE_APPLOVIN',
            'EXCHANGE_CONNATIX',
            'EXCHANGE_RESET_DIGITAL',
            'EXCHANGE_HIVESTACK',
          )
          .describe('Required. Immutable. The exchange where the guaranteed order originated.'),
        'legacyGuaranteedOrderId?': type('string').describe(
          'Output only. The legacy ID of the guaranteed order. Assigned by the original exchange. The legacy ID is unique within one exchange, but is not guaranteed to be unique across all guaranteed orders. This ID is used in SDF and UI.',
        ),
        'name?': type('string').describe('Output only. The resource name of the guaranteed order.'),
        'publisherName?': type('string').describe(
          'Required. The publisher name of the guaranteed order. Must be UTF-8 encoded with a maximum size of 240 bytes.',
        ),
        'readAccessInherited?': type('boolean').describe(
          'Whether all advertisers of read_write_partner_id have read access to the guaranteed order. Only applicable if read_write_partner_id is set. If True, overrides read_advertiser_ids.',
        ),
        'readAdvertiserIds?': type('string[]').describe(
          'The IDs of advertisers with read access to the guaranteed order. This field must not include the advertiser assigned to read_write_advertiser_id if it is set. All advertisers in this field must belong to read_write_partner_id or the same partner as read_write_advertiser_id.',
        ),
        'readWriteAdvertiserId?': type('string').describe(
          'The advertiser with read/write access to the guaranteed order. This is also the default advertiser of the guaranteed order.',
        ),
        'readWritePartnerId?': type('string').describe(
          'The partner with read/write access to the guaranteed order.',
        ),
        'status?': GuaranteedOrderStatusSchema.describe(
          'The status settings of the guaranteed order.',
        ),
        'updateTime?': type('string').describe(
          'Output only. The timestamp when the guaranteed order was last updated. Assigned by the system.',
        ),
      }),
    )
    .output(GuaranteedOrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2GuaranteedOrdersGuaranteedOrderIdEditGuaranteedOrderReadAccessors: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        guaranteedOrderId: 'string',
        'addedAdvertisers?': type('string[]').describe(
          'The advertisers to add as read accessors to the guaranteed order.',
        ),
        'partnerId?': type('string').describe(
          'Required. The partner context in which the change is being made.',
        ),
        'readAccessInherited?': type('boolean').describe(
          'Whether to give all advertisers of the read/write accessor partner read access to the guaranteed order. Only applicable if read_write_partner_id is set in the guaranteed order.',
        ),
        'removedAdvertisers?': type('string[]').describe(
          'The advertisers to remove as read accessors to the guaranteed order.',
        ),
      }),
    )
    .output(EditGuaranteedOrderReadAccessorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InventorySourceGroups: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'advertiserId?': 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'partnerId?': 'string',
      }),
    )
    .output(ListInventorySourceGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InventorySourceGroups: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'advertiserId?': 'string',
        'partnerId?': 'string',
        'displayName?': type('string').describe(
          'Required. The display name of the inventory source group. Must be UTF-8 encoded with a maximum size of 240 bytes.',
        ),
        'inventorySourceGroupId?': type('string').describe(
          'Output only. The unique ID of the inventory source group. Assigned by the system.',
        ),
        'name?': type('string').describe(
          'Output only. The resource name of the inventory source group.',
        ),
      }),
    )
    .output(InventorySourceGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InventorySourceGroupsInventorySourceGroupId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        inventorySourceGroupId: 'string',
        'advertiserId?': 'string',
        'partnerId?': 'string',
      }),
    )
    .output(InventorySourceGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2InventorySourceGroupsInventorySourceGroupId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        inventorySourceGroupId: 'string',
        'advertiserId?': 'string',
        'partnerId?': 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySources: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        inventorySourceGroupId: 'string',
        'advertiserId?': 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'partnerId?': 'string',
      }),
    )
    .output(ListAssignedInventorySourcesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySources: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        inventorySourceGroupId: 'string',
        'advertiserId?': 'string',
        'partnerId?': 'string',
        'assignedInventorySourceId?': type('string').describe(
          'Output only. The unique ID of the assigned inventory source. The ID is only unique within a given inventory source group. It may be reused in other contexts.',
        ),
        'inventorySourceId?': type('string').describe(
          'Required. The ID of the inventory source entity being targeted.',
        ),
        'name?': type('string').describe(
          'Output only. The resource name of the assigned inventory source.',
        ),
      }),
    )
    .output(AssignedInventorySourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesAssignedInventorySourceId:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          inventorySourceGroupId: 'string',
          assignedInventorySourceId: 'string',
          'advertiserId?': 'string',
          'partnerId?': 'string',
        }),
      )
      .output(EmptySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesBulkEdit: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        inventorySourceGroupId: 'string',
        'advertiserId?': type('string').describe(
          'The ID of the advertiser that owns the parent inventory source group. The parent partner does not have access to these assigned inventory sources.',
        ),
        'createdAssignedInventorySources?': type(AssignedInventorySourceSchema)
          .array()
          .describe(
            'The assigned inventory sources to create in bulk, specified as a list of AssignedInventorySources.',
          ),
        'deletedAssignedInventorySources?': type('string[]').describe(
          'The IDs of the assigned inventory sources to delete in bulk, specified as a list of assigned_inventory_source_ids.',
        ),
        'partnerId?': type('string').describe(
          'The ID of the partner that owns the inventory source group. Only this partner has write access to these assigned inventory sources.',
        ),
      }),
    )
    .output(BulkEditAssignedInventorySourcesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InventorySources: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'advertiserId?': 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'partnerId?': 'string',
      }),
    )
    .output(ListInventorySourcesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InventorySources: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'advertiserId?': 'string',
        'partnerId?': 'string',
        'commitment?': type(
          "'INVENTORY_SOURCE_COMMITMENT_UNSPECIFIED' | 'INVENTORY_SOURCE_COMMITMENT_GUARANTEED' | 'INVENTORY_SOURCE_COMMITMENT_NON_GUARANTEED'",
        ).describe('Whether the inventory source has a guaranteed or non-guaranteed delivery.'),
        'creativeConfigs?': type(CreativeConfigSchema)
          .array()
          .describe(
            'The creative requirements of the inventory source. Not applicable for auction packages.',
          ),
        'dealId?': type('string').describe(
          'The ID in the exchange space that uniquely identifies the inventory source. Must be unique across buyers within each exchange but not necessarily unique across exchanges.',
        ),
        'deliveryMethod?': type(
          "'INVENTORY_SOURCE_DELIVERY_METHOD_UNSPECIFIED' | 'INVENTORY_SOURCE_DELIVERY_METHOD_PROGRAMMATIC' | 'INVENTORY_SOURCE_DELIVERY_METHOD_TAG'",
        ).describe(
          'The delivery method of the inventory source. * For non-guaranteed inventory sources, the only acceptable value is `INVENTORY_SOURCE_DELIVERY_METHOD_PROGRAMMATIC`. * For guaranteed inventory sources, acceptable values are `INVENTORY_SOURCE_DELIVERY_METHOD_TAG` and `INVENTORY_SOURCE_DELIVERY_METHOD_PROGRAMMATIC`.',
        ),
        'displayName?': type('string').describe(
          'The display name of the inventory source. Must be UTF-8 encoded with a maximum size of 240 bytes.',
        ),
        'exchange?': type
          .enumerated(
            'EXCHANGE_UNSPECIFIED',
            'EXCHANGE_GOOGLE_AD_MANAGER',
            'EXCHANGE_APPNEXUS',
            'EXCHANGE_BRIGHTROLL',
            'EXCHANGE_ADFORM',
            'EXCHANGE_ADMETA',
            'EXCHANGE_ADMIXER',
            'EXCHANGE_ADSMOGO',
            'EXCHANGE_ADSWIZZ',
            'EXCHANGE_BIDSWITCH',
            'EXCHANGE_BRIGHTROLL_DISPLAY',
            'EXCHANGE_CADREON',
            'EXCHANGE_DAILYMOTION',
            'EXCHANGE_FIVE',
            'EXCHANGE_FLUCT',
            'EXCHANGE_FREEWHEEL',
            'EXCHANGE_GENIEE',
            'EXCHANGE_GUMGUM',
            'EXCHANGE_IMOBILE',
            'EXCHANGE_IBILLBOARD',
            'EXCHANGE_IMPROVE_DIGITAL',
            'EXCHANGE_INDEX',
            'EXCHANGE_KARGO',
            'EXCHANGE_MICROAD',
            'EXCHANGE_MOPUB',
            'EXCHANGE_NEND',
            'EXCHANGE_ONE_BY_AOL_DISPLAY',
            'EXCHANGE_ONE_BY_AOL_MOBILE',
            'EXCHANGE_ONE_BY_AOL_VIDEO',
            'EXCHANGE_OOYALA',
            'EXCHANGE_OPENX',
            'EXCHANGE_PERMODO',
            'EXCHANGE_PLATFORMONE',
            'EXCHANGE_PLATFORMID',
            'EXCHANGE_PUBMATIC',
            'EXCHANGE_PULSEPOINT',
            'EXCHANGE_REVENUEMAX',
            'EXCHANGE_RUBICON',
            'EXCHANGE_SMARTCLIP',
            'EXCHANGE_SMARTRTB',
            'EXCHANGE_SMARTSTREAMTV',
            'EXCHANGE_SOVRN',
            'EXCHANGE_SPOTXCHANGE',
            'EXCHANGE_STROER',
            'EXCHANGE_TEADSTV',
            'EXCHANGE_TELARIA',
            'EXCHANGE_TVN',
            'EXCHANGE_UNITED',
            'EXCHANGE_YIELDLAB',
            'EXCHANGE_YIELDMO',
            'EXCHANGE_UNRULYX',
            'EXCHANGE_OPEN8',
            'EXCHANGE_TRITON',
            'EXCHANGE_TRIPLELIFT',
            'EXCHANGE_TABOOLA',
            'EXCHANGE_INMOBI',
            'EXCHANGE_SMAATO',
            'EXCHANGE_AJA',
            'EXCHANGE_SUPERSHIP',
            'EXCHANGE_NEXSTAR_DIGITAL',
            'EXCHANGE_WAZE',
            'EXCHANGE_SOUNDCAST',
            'EXCHANGE_SHARETHROUGH',
            'EXCHANGE_FYBER',
            'EXCHANGE_RED_FOR_PUBLISHERS',
            'EXCHANGE_MEDIANET',
            'EXCHANGE_TAPJOY',
            'EXCHANGE_VISTAR',
            'EXCHANGE_DAX',
            'EXCHANGE_JCD',
            'EXCHANGE_PLACE_EXCHANGE',
            'EXCHANGE_APPLOVIN',
            'EXCHANGE_CONNATIX',
            'EXCHANGE_RESET_DIGITAL',
            'EXCHANGE_HIVESTACK',
          )
          .describe('The exchange to which the inventory source belongs.'),
        'guaranteedOrderId?': type('string').describe(
          'Immutable. The ID of the guaranteed order that this inventory source belongs to. Only applicable when commitment is `INVENTORY_SOURCE_COMMITMENT_GUARANTEED`.',
        ),
        'inventorySourceId?': type('string').describe(
          'Output only. The unique ID of the inventory source. Assigned by the system.',
        ),
        'inventorySourceProductType?': type(
          "'INVENTORY_SOURCE_PRODUCT_TYPE_UNSPECIFIED' | 'PREFERRED_DEAL' | 'PRIVATE_AUCTION' | 'PROGRAMMATIC_GUARANTEED' | 'TAG_GUARANTEED' | 'YOUTUBE_RESERVE' | 'INSTANT_RESERVE' | 'GUARANTEED_PACKAGE' | 'PROGRAMMATIC_TV' | 'AUCTION_PACKAGE'",
        ).describe(
          'Output only. The product type of the inventory source, denoting the way through which it sells inventory.',
        ),
        'inventorySourceType?': type(
          "'INVENTORY_SOURCE_TYPE_UNSPECIFIED' | 'INVENTORY_SOURCE_TYPE_PRIVATE' | 'INVENTORY_SOURCE_TYPE_AUCTION_PACKAGE'",
        ).describe('Denotes the type of the inventory source.'),
        'name?': type('string').describe('Output only. The resource name of the inventory source.'),
        'publisherName?': type('string').describe(
          'The publisher/seller name of the inventory source.',
        ),
        'rateDetails?': RateDetailsSchema.describe(
          'Required. The rate details of the inventory source.',
        ),
        'readAdvertiserIds?': type('string[]').describe(
          'Output only. The IDs of advertisers with read-only access to the inventory source.',
        ),
        'readPartnerIds?': type('string[]').describe(
          'Output only. The IDs of partners with read-only access to the inventory source. All advertisers of partners in this field inherit read-only access to the inventory source.',
        ),
        'readWriteAccessors?': InventorySourceAccessorsSchema.describe(
          'The partner or advertisers that have read/write access to the inventory source. Output only when commitment is `INVENTORY_SOURCE_COMMITMENT_GUARANTEED`, in which case the read/write accessors are inherited from the parent guaranteed order. Required when commitment is `INVENTORY_SOURCE_COMMITMENT_NON_GUARANTEED`. If commitment is `INVENTORY_SOURCE_COMMITMENT_NON_GUARANTEED` and a partner is set in this field, all advertisers under this partner will automatically have read-only access to the inventory source. These advertisers will not be included in read_advertiser_ids.',
        ),
        'status?': InventorySourceStatusSchema.describe(
          'The status settings of the inventory source.',
        ),
        'subSitePropertyId?': type('string').describe(
          'Immutable. The unique ID of the sub-site property assigned to this inventory source.',
        ),
        'timeRange?': TimeRangeSchema.describe(
          'The time range when this inventory source starts and stops serving.',
        ),
        'updateTime?': type('string').describe(
          'Output only. The timestamp when the inventory source was last updated. Assigned by the system.',
        ),
      }),
    )
    .output(InventorySourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InventorySourcesInventorySourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        inventorySourceId: 'string',
        'partnerId?': 'string',
      }),
    )
    .output(InventorySourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2InventorySourcesInventorySourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        inventorySourceId: 'string',
        'advertiserId?': 'string',
        'partnerId?': 'string',
        'updateMask?': 'string',
        'commitment?': type(
          "'INVENTORY_SOURCE_COMMITMENT_UNSPECIFIED' | 'INVENTORY_SOURCE_COMMITMENT_GUARANTEED' | 'INVENTORY_SOURCE_COMMITMENT_NON_GUARANTEED'",
        ).describe('Whether the inventory source has a guaranteed or non-guaranteed delivery.'),
        'creativeConfigs?': type(CreativeConfigSchema)
          .array()
          .describe(
            'The creative requirements of the inventory source. Not applicable for auction packages.',
          ),
        'dealId?': type('string').describe(
          'The ID in the exchange space that uniquely identifies the inventory source. Must be unique across buyers within each exchange but not necessarily unique across exchanges.',
        ),
        'deliveryMethod?': type(
          "'INVENTORY_SOURCE_DELIVERY_METHOD_UNSPECIFIED' | 'INVENTORY_SOURCE_DELIVERY_METHOD_PROGRAMMATIC' | 'INVENTORY_SOURCE_DELIVERY_METHOD_TAG'",
        ).describe(
          'The delivery method of the inventory source. * For non-guaranteed inventory sources, the only acceptable value is `INVENTORY_SOURCE_DELIVERY_METHOD_PROGRAMMATIC`. * For guaranteed inventory sources, acceptable values are `INVENTORY_SOURCE_DELIVERY_METHOD_TAG` and `INVENTORY_SOURCE_DELIVERY_METHOD_PROGRAMMATIC`.',
        ),
        'displayName?': type('string').describe(
          'The display name of the inventory source. Must be UTF-8 encoded with a maximum size of 240 bytes.',
        ),
        'exchange?': type
          .enumerated(
            'EXCHANGE_UNSPECIFIED',
            'EXCHANGE_GOOGLE_AD_MANAGER',
            'EXCHANGE_APPNEXUS',
            'EXCHANGE_BRIGHTROLL',
            'EXCHANGE_ADFORM',
            'EXCHANGE_ADMETA',
            'EXCHANGE_ADMIXER',
            'EXCHANGE_ADSMOGO',
            'EXCHANGE_ADSWIZZ',
            'EXCHANGE_BIDSWITCH',
            'EXCHANGE_BRIGHTROLL_DISPLAY',
            'EXCHANGE_CADREON',
            'EXCHANGE_DAILYMOTION',
            'EXCHANGE_FIVE',
            'EXCHANGE_FLUCT',
            'EXCHANGE_FREEWHEEL',
            'EXCHANGE_GENIEE',
            'EXCHANGE_GUMGUM',
            'EXCHANGE_IMOBILE',
            'EXCHANGE_IBILLBOARD',
            'EXCHANGE_IMPROVE_DIGITAL',
            'EXCHANGE_INDEX',
            'EXCHANGE_KARGO',
            'EXCHANGE_MICROAD',
            'EXCHANGE_MOPUB',
            'EXCHANGE_NEND',
            'EXCHANGE_ONE_BY_AOL_DISPLAY',
            'EXCHANGE_ONE_BY_AOL_MOBILE',
            'EXCHANGE_ONE_BY_AOL_VIDEO',
            'EXCHANGE_OOYALA',
            'EXCHANGE_OPENX',
            'EXCHANGE_PERMODO',
            'EXCHANGE_PLATFORMONE',
            'EXCHANGE_PLATFORMID',
            'EXCHANGE_PUBMATIC',
            'EXCHANGE_PULSEPOINT',
            'EXCHANGE_REVENUEMAX',
            'EXCHANGE_RUBICON',
            'EXCHANGE_SMARTCLIP',
            'EXCHANGE_SMARTRTB',
            'EXCHANGE_SMARTSTREAMTV',
            'EXCHANGE_SOVRN',
            'EXCHANGE_SPOTXCHANGE',
            'EXCHANGE_STROER',
            'EXCHANGE_TEADSTV',
            'EXCHANGE_TELARIA',
            'EXCHANGE_TVN',
            'EXCHANGE_UNITED',
            'EXCHANGE_YIELDLAB',
            'EXCHANGE_YIELDMO',
            'EXCHANGE_UNRULYX',
            'EXCHANGE_OPEN8',
            'EXCHANGE_TRITON',
            'EXCHANGE_TRIPLELIFT',
            'EXCHANGE_TABOOLA',
            'EXCHANGE_INMOBI',
            'EXCHANGE_SMAATO',
            'EXCHANGE_AJA',
            'EXCHANGE_SUPERSHIP',
            'EXCHANGE_NEXSTAR_DIGITAL',
            'EXCHANGE_WAZE',
            'EXCHANGE_SOUNDCAST',
            'EXCHANGE_SHARETHROUGH',
            'EXCHANGE_FYBER',
            'EXCHANGE_RED_FOR_PUBLISHERS',
            'EXCHANGE_MEDIANET',
            'EXCHANGE_TAPJOY',
            'EXCHANGE_VISTAR',
            'EXCHANGE_DAX',
            'EXCHANGE_JCD',
            'EXCHANGE_PLACE_EXCHANGE',
            'EXCHANGE_APPLOVIN',
            'EXCHANGE_CONNATIX',
            'EXCHANGE_RESET_DIGITAL',
            'EXCHANGE_HIVESTACK',
          )
          .describe('The exchange to which the inventory source belongs.'),
        'guaranteedOrderId?': type('string').describe(
          'Immutable. The ID of the guaranteed order that this inventory source belongs to. Only applicable when commitment is `INVENTORY_SOURCE_COMMITMENT_GUARANTEED`.',
        ),
        'inventorySourceProductType?': type(
          "'INVENTORY_SOURCE_PRODUCT_TYPE_UNSPECIFIED' | 'PREFERRED_DEAL' | 'PRIVATE_AUCTION' | 'PROGRAMMATIC_GUARANTEED' | 'TAG_GUARANTEED' | 'YOUTUBE_RESERVE' | 'INSTANT_RESERVE' | 'GUARANTEED_PACKAGE' | 'PROGRAMMATIC_TV' | 'AUCTION_PACKAGE'",
        ).describe(
          'Output only. The product type of the inventory source, denoting the way through which it sells inventory.',
        ),
        'inventorySourceType?': type(
          "'INVENTORY_SOURCE_TYPE_UNSPECIFIED' | 'INVENTORY_SOURCE_TYPE_PRIVATE' | 'INVENTORY_SOURCE_TYPE_AUCTION_PACKAGE'",
        ).describe('Denotes the type of the inventory source.'),
        'name?': type('string').describe('Output only. The resource name of the inventory source.'),
        'publisherName?': type('string').describe(
          'The publisher/seller name of the inventory source.',
        ),
        'rateDetails?': RateDetailsSchema.describe(
          'Required. The rate details of the inventory source.',
        ),
        'readAdvertiserIds?': type('string[]').describe(
          'Output only. The IDs of advertisers with read-only access to the inventory source.',
        ),
        'readPartnerIds?': type('string[]').describe(
          'Output only. The IDs of partners with read-only access to the inventory source. All advertisers of partners in this field inherit read-only access to the inventory source.',
        ),
        'readWriteAccessors?': InventorySourceAccessorsSchema.describe(
          'The partner or advertisers that have read/write access to the inventory source. Output only when commitment is `INVENTORY_SOURCE_COMMITMENT_GUARANTEED`, in which case the read/write accessors are inherited from the parent guaranteed order. Required when commitment is `INVENTORY_SOURCE_COMMITMENT_NON_GUARANTEED`. If commitment is `INVENTORY_SOURCE_COMMITMENT_NON_GUARANTEED` and a partner is set in this field, all advertisers under this partner will automatically have read-only access to the inventory source. These advertisers will not be included in read_advertiser_ids.',
        ),
        'status?': InventorySourceStatusSchema.describe(
          'The status settings of the inventory source.',
        ),
        'subSitePropertyId?': type('string').describe(
          'Immutable. The unique ID of the sub-site property assigned to this inventory source.',
        ),
        'timeRange?': TimeRangeSchema.describe(
          'The time range when this inventory source starts and stops serving.',
        ),
        'updateTime?': type('string').describe(
          'Output only. The timestamp when the inventory source was last updated. Assigned by the system.',
        ),
      }),
    )
    .output(InventorySourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InventorySourcesInventorySourceIdEditInventorySourceReadWriteAccessors: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        inventorySourceId: 'string',
        'advertisersUpdate?':
          EditInventorySourceReadWriteAccessorsRequestAdvertisersUpdateSchema.describe(
            'The advertisers to add or remove from the list of advertisers that have read/write access to the inventory source. This change will remove an existing partner read/write accessor.',
          ),
        'assignPartner?': type('boolean').describe(
          'Set the partner context as read/write accessor of the inventory source. This will remove all other current read/write advertiser accessors.',
        ),
        'partnerId?': type('string').describe(
          'Required. The partner context by which the accessors change is being made.',
        ),
      }),
    )
    .output(InventorySourceAccessorsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Partners: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListPartnersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PartnersPartnerId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        partnerId: 'string',
      }),
    )
    .output(PartnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PartnersPartnerIdChannels: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        partnerId: 'string',
        'advertiserId?': 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListChannelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PartnersPartnerIdChannels: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        partnerId: 'string',
        'advertiserId?': 'string',
        'channelId?': type('string').describe(
          'Output only. The unique ID of the channel. Assigned by the system.',
        ),
        'displayName?': type('string').describe(
          'Required. The display name of the channel. Must be UTF-8 encoded with a maximum length of 240 bytes.',
        ),
        'name?': type('string').describe('Output only. The resource name of the channel.'),
        'negativelyTargetedLineItemCount?': type('string').describe(
          'Output only. Number of line items that are directly targeting this channel negatively.',
        ),
        'positivelyTargetedLineItemCount?': type('string').describe(
          'Output only. Number of line items that are directly targeting this channel positively.',
        ),
      }),
    )
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2PartnersPartnerIdChannelsChannelId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        partnerId: 'string',
        channelId: 'string',
        'advertiserId?': 'string',
        'updateMask?': 'string',
        'displayName?': type('string').describe(
          'Required. The display name of the channel. Must be UTF-8 encoded with a maximum length of 240 bytes.',
        ),
        'name?': type('string').describe('Output only. The resource name of the channel.'),
        'negativelyTargetedLineItemCount?': type('string').describe(
          'Output only. Number of line items that are directly targeting this channel negatively.',
        ),
        'positivelyTargetedLineItemCount?': type('string').describe(
          'Output only. Number of line items that are directly targeting this channel positively.',
        ),
      }),
    )
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PartnersPartnerIdChannelsChannelIdSites: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        partnerId: 'string',
        channelId: 'string',
        'advertiserId?': 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListSitesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2PartnersPartnerIdChannelsChannelIdSitesUrlOrAppId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        partnerId: 'string',
        channelId: 'string',
        urlOrAppId: 'string',
        'advertiserId?': 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PartnersPartnerIdChannelsChannelIdSitesBulkEdit: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        partnerId: 'string',
        channelId: 'string',
        'advertiserId?': type('string').describe(
          'The ID of the advertiser that owns the parent channel.',
        ),
        'createdSites?': type(SiteSchema)
          .array()
          .describe('The sites to create in batch, specified as a list of Sites.'),
        'deletedSites?': type('string[]').describe(
          'The sites to delete in batch, specified as a list of site url_or_app_ids.',
        ),
      }),
    )
    .output(BulkEditSitesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PartnersPartnerIdChannelsChannelIdSitesReplace: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        partnerId: 'string',
        channelId: 'string',
        'advertiserId?': type('string').describe(
          'The ID of the advertiser that owns the parent channel.',
        ),
        'newSites?': type(SiteSchema)
          .array()
          .describe(
            'The sites that will replace the existing sites assigned to the channel, specified as a list of Sites.',
          ),
      }),
    )
    .output(ReplaceSitesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        partnerId: 'string',
        targetingType: type.enumerated(
          'TARGETING_TYPE_UNSPECIFIED',
          'TARGETING_TYPE_CHANNEL',
          'TARGETING_TYPE_APP_CATEGORY',
          'TARGETING_TYPE_APP',
          'TARGETING_TYPE_URL',
          'TARGETING_TYPE_DAY_AND_TIME',
          'TARGETING_TYPE_AGE_RANGE',
          'TARGETING_TYPE_REGIONAL_LOCATION_LIST',
          'TARGETING_TYPE_PROXIMITY_LOCATION_LIST',
          'TARGETING_TYPE_GENDER',
          'TARGETING_TYPE_VIDEO_PLAYER_SIZE',
          'TARGETING_TYPE_USER_REWARDED_CONTENT',
          'TARGETING_TYPE_PARENTAL_STATUS',
          'TARGETING_TYPE_CONTENT_INSTREAM_POSITION',
          'TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION',
          'TARGETING_TYPE_DEVICE_TYPE',
          'TARGETING_TYPE_AUDIENCE_GROUP',
          'TARGETING_TYPE_BROWSER',
          'TARGETING_TYPE_HOUSEHOLD_INCOME',
          'TARGETING_TYPE_ON_SCREEN_POSITION',
          'TARGETING_TYPE_THIRD_PARTY_VERIFIER',
          'TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION',
          'TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION',
          'TARGETING_TYPE_ENVIRONMENT',
          'TARGETING_TYPE_CARRIER_AND_ISP',
          'TARGETING_TYPE_OPERATING_SYSTEM',
          'TARGETING_TYPE_DEVICE_MAKE_MODEL',
          'TARGETING_TYPE_KEYWORD',
          'TARGETING_TYPE_NEGATIVE_KEYWORD_LIST',
          'TARGETING_TYPE_VIEWABILITY',
          'TARGETING_TYPE_CATEGORY',
          'TARGETING_TYPE_INVENTORY_SOURCE',
          'TARGETING_TYPE_LANGUAGE',
          'TARGETING_TYPE_AUTHORIZED_SELLER_STATUS',
          'TARGETING_TYPE_GEO_REGION',
          'TARGETING_TYPE_INVENTORY_SOURCE_GROUP',
          'TARGETING_TYPE_EXCHANGE',
          'TARGETING_TYPE_SUB_EXCHANGE',
          'TARGETING_TYPE_POI',
          'TARGETING_TYPE_BUSINESS_CHAIN',
          'TARGETING_TYPE_CONTENT_DURATION',
          'TARGETING_TYPE_CONTENT_STREAM_TYPE',
          'TARGETING_TYPE_NATIVE_CONTENT_POSITION',
          'TARGETING_TYPE_OMID',
          'TARGETING_TYPE_AUDIO_CONTENT_TYPE',
          'TARGETING_TYPE_CONTENT_GENRE',
          'TARGETING_TYPE_YOUTUBE_VIDEO',
          'TARGETING_TYPE_YOUTUBE_CHANNEL',
          'TARGETING_TYPE_SESSION_POSITION',
        ),
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListPartnerAssignedTargetingOptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        partnerId: 'string',
        targetingType: type.enumerated(
          'TARGETING_TYPE_UNSPECIFIED',
          'TARGETING_TYPE_CHANNEL',
          'TARGETING_TYPE_APP_CATEGORY',
          'TARGETING_TYPE_APP',
          'TARGETING_TYPE_URL',
          'TARGETING_TYPE_DAY_AND_TIME',
          'TARGETING_TYPE_AGE_RANGE',
          'TARGETING_TYPE_REGIONAL_LOCATION_LIST',
          'TARGETING_TYPE_PROXIMITY_LOCATION_LIST',
          'TARGETING_TYPE_GENDER',
          'TARGETING_TYPE_VIDEO_PLAYER_SIZE',
          'TARGETING_TYPE_USER_REWARDED_CONTENT',
          'TARGETING_TYPE_PARENTAL_STATUS',
          'TARGETING_TYPE_CONTENT_INSTREAM_POSITION',
          'TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION',
          'TARGETING_TYPE_DEVICE_TYPE',
          'TARGETING_TYPE_AUDIENCE_GROUP',
          'TARGETING_TYPE_BROWSER',
          'TARGETING_TYPE_HOUSEHOLD_INCOME',
          'TARGETING_TYPE_ON_SCREEN_POSITION',
          'TARGETING_TYPE_THIRD_PARTY_VERIFIER',
          'TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION',
          'TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION',
          'TARGETING_TYPE_ENVIRONMENT',
          'TARGETING_TYPE_CARRIER_AND_ISP',
          'TARGETING_TYPE_OPERATING_SYSTEM',
          'TARGETING_TYPE_DEVICE_MAKE_MODEL',
          'TARGETING_TYPE_KEYWORD',
          'TARGETING_TYPE_NEGATIVE_KEYWORD_LIST',
          'TARGETING_TYPE_VIEWABILITY',
          'TARGETING_TYPE_CATEGORY',
          'TARGETING_TYPE_INVENTORY_SOURCE',
          'TARGETING_TYPE_LANGUAGE',
          'TARGETING_TYPE_AUTHORIZED_SELLER_STATUS',
          'TARGETING_TYPE_GEO_REGION',
          'TARGETING_TYPE_INVENTORY_SOURCE_GROUP',
          'TARGETING_TYPE_EXCHANGE',
          'TARGETING_TYPE_SUB_EXCHANGE',
          'TARGETING_TYPE_POI',
          'TARGETING_TYPE_BUSINESS_CHAIN',
          'TARGETING_TYPE_CONTENT_DURATION',
          'TARGETING_TYPE_CONTENT_STREAM_TYPE',
          'TARGETING_TYPE_NATIVE_CONTENT_POSITION',
          'TARGETING_TYPE_OMID',
          'TARGETING_TYPE_AUDIO_CONTENT_TYPE',
          'TARGETING_TYPE_CONTENT_GENRE',
          'TARGETING_TYPE_YOUTUBE_VIDEO',
          'TARGETING_TYPE_YOUTUBE_CHANNEL',
          'TARGETING_TYPE_SESSION_POSITION',
        ),
        'ageRangeDetails?': AgeRangeAssignedTargetingOptionDetailsSchema.describe(
          'Age range details. This field will be populated when the targeting_type is `TARGETING_TYPE_AGE_RANGE`.',
        ),
        'appCategoryDetails?': AppCategoryAssignedTargetingOptionDetailsSchema.describe(
          'App category details. This field will be populated when the targeting_type is `TARGETING_TYPE_APP_CATEGORY`.',
        ),
        'appDetails?': AppAssignedTargetingOptionDetailsSchema.describe(
          'App details. This field will be populated when the targeting_type is `TARGETING_TYPE_APP`.',
        ),
        'assignedTargetingOptionId?': type('string').describe(
          'Output only. The unique ID of the assigned targeting option. The ID is only unique within a given resource and targeting type. It may be reused in other contexts.',
        ),
        'assignedTargetingOptionIdAlias?': type('string').describe(
          'Output only. An alias for the assigned_targeting_option_id. This value can be used in place of `assignedTargetingOptionId` when retrieving or deleting existing targeting. This field will only be supported for all assigned targeting options of the following targeting types: * `TARGETING_TYPE_AGE_RANGE` * `TARGETING_TYPE_DEVICE_TYPE` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_ENVIRONMENT` * `TARGETING_TYPE_EXCHANGE` * `TARGETING_TYPE_GENDER` * `TARGETING_TYPE_HOUSEHOLD_INCOME` * `TARGETING_TYPE_NATIVE_CONTENT_POSITION` * `TARGETING_TYPE_OMID` * `TARGETING_TYPE_PARENTAL_STATUS` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION` * `TARGETING_TYPE_VIDEO_PLAYER_SIZE` * `TARGETING_TYPE_VIEWABILITY` This field is also supported for line item assigned targeting options of the following targeting types: * `TARGETING_TYPE_CONTENT_INSTREAM_POSITION` * `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION`',
        ),
        'audienceGroupDetails?': AudienceGroupAssignedTargetingOptionDetailsSchema.describe(
          'Audience targeting details. This field will be populated when the targeting_type is `TARGETING_TYPE_AUDIENCE_GROUP`. You can only target one audience group option per resource.',
        ),
        'audioContentTypeDetails?': AudioContentTypeAssignedTargetingOptionDetailsSchema.describe(
          'Audio content type details. This field will be populated when the targeting_type is `TARGETING_TYPE_AUDIO_CONTENT_TYPE`.',
        ),
        'authorizedSellerStatusDetails?':
          AuthorizedSellerStatusAssignedTargetingOptionDetailsSchema.describe(
            "Authorized seller status details. This field will be populated when the targeting_type is `TARGETING_TYPE_AUTHORIZED_SELLER_STATUS`. You can only target one authorized seller status option per resource. If a resource doesn't have an authorized seller status option, all authorized sellers indicated as DIRECT or RESELLER in the ads.txt file are targeted by default.",
          ),
        'browserDetails?': BrowserAssignedTargetingOptionDetailsSchema.describe(
          'Browser details. This field will be populated when the targeting_type is `TARGETING_TYPE_BROWSER`.',
        ),
        'businessChainDetails?': BusinessChainAssignedTargetingOptionDetailsSchema.describe(
          'Business chain details. This field will be populated when the targeting_type is `TARGETING_TYPE_BUSINESS_CHAIN`.',
        ),
        'carrierAndIspDetails?': CarrierAndIspAssignedTargetingOptionDetailsSchema.describe(
          'Carrier and ISP details. This field will be populated when the targeting_type is `TARGETING_TYPE_CARRIER_AND_ISP`.',
        ),
        'categoryDetails?': CategoryAssignedTargetingOptionDetailsSchema.describe(
          'Category details. This field will be populated when the targeting_type is `TARGETING_TYPE_CATEGORY`. Targeting a category will also target its subcategories. If a category is excluded from targeting and a subcategory is included, the exclusion will take precedence.',
        ),
        'channelDetails?': ChannelAssignedTargetingOptionDetailsSchema.describe(
          'Channel details. This field will be populated when the targeting_type is `TARGETING_TYPE_CHANNEL`.',
        ),
        'contentDurationDetails?': ContentDurationAssignedTargetingOptionDetailsSchema.describe(
          'Content duration details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_DURATION`.',
        ),
        'contentGenreDetails?': ContentGenreAssignedTargetingOptionDetailsSchema.describe(
          'Content genre details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_GENRE`.',
        ),
        'contentInstreamPositionDetails?':
          ContentInstreamPositionAssignedTargetingOptionDetailsSchema.describe(
            'Content instream position details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_INSTREAM_POSITION`.',
          ),
        'contentOutstreamPositionDetails?':
          ContentOutstreamPositionAssignedTargetingOptionDetailsSchema.describe(
            'Content outstream position details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION`.',
          ),
        'contentStreamTypeDetails?': ContentStreamTypeAssignedTargetingOptionDetailsSchema.describe(
          'Content duration details. This field will be populated when the TargetingType is `TARGETING_TYPE_CONTENT_STREAM_TYPE`.',
        ),
        'dayAndTimeDetails?': DayAndTimeAssignedTargetingOptionDetailsSchema.describe(
          'Day and time details. This field will be populated when the targeting_type is `TARGETING_TYPE_DAY_AND_TIME`.',
        ),
        'deviceMakeModelDetails?': DeviceMakeModelAssignedTargetingOptionDetailsSchema.describe(
          'Device make and model details. This field will be populated when the targeting_type is `TARGETING_TYPE_DEVICE_MAKE_MODEL`.',
        ),
        'deviceTypeDetails?': DeviceTypeAssignedTargetingOptionDetailsSchema.describe(
          'Device Type details. This field will be populated when the targeting_type is `TARGETING_TYPE_DEVICE_TYPE`.',
        ),
        'digitalContentLabelExclusionDetails?':
          DigitalContentLabelAssignedTargetingOptionDetailsSchema.describe(
            "Digital content label details. This field will be populated when the targeting_type is `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION`. Digital content labels are targeting exclusions. Advertiser level digital content label exclusions, if set, are always applied in serving (even though they aren't visible in resource settings). Resource settings can exclude content labels in addition to advertiser exclusions, but can't override them. A line item won't serve if all the digital content labels are excluded.",
          ),
        'environmentDetails?': EnvironmentAssignedTargetingOptionDetailsSchema.describe(
          'Environment details. This field will be populated when the targeting_type is `TARGETING_TYPE_ENVIRONMENT`.',
        ),
        'exchangeDetails?': ExchangeAssignedTargetingOptionDetailsSchema.describe(
          'Exchange details. This field will be populated when the targeting_type is `TARGETING_TYPE_EXCHANGE`.',
        ),
        'genderDetails?': GenderAssignedTargetingOptionDetailsSchema.describe(
          'Gender details. This field will be populated when the targeting_type is `TARGETING_TYPE_GENDER`.',
        ),
        'geoRegionDetails?': GeoRegionAssignedTargetingOptionDetailsSchema.describe(
          'Geographic region details. This field will be populated when the targeting_type is `TARGETING_TYPE_GEO_REGION`.',
        ),
        'householdIncomeDetails?': HouseholdIncomeAssignedTargetingOptionDetailsSchema.describe(
          'Household income details. This field will be populated when the targeting_type is `TARGETING_TYPE_HOUSEHOLD_INCOME`.',
        ),
        'inheritance?': type(
          "'INHERITANCE_UNSPECIFIED' | 'NOT_INHERITED' | 'INHERITED_FROM_PARTNER' | 'INHERITED_FROM_ADVERTISER'",
        ).describe('Output only. The inheritance status of the assigned targeting option.'),
        'inventorySourceDetails?': InventorySourceAssignedTargetingOptionDetailsSchema.describe(
          'Inventory source details. This field will be populated when the targeting_type is `TARGETING_TYPE_INVENTORY_SOURCE`.',
        ),
        'inventorySourceGroupDetails?':
          InventorySourceGroupAssignedTargetingOptionDetailsSchema.describe(
            'Inventory source group details. This field will be populated when the targeting_type is `TARGETING_TYPE_INVENTORY_SOURCE_GROUP`.',
          ),
        'keywordDetails?': KeywordAssignedTargetingOptionDetailsSchema.describe(
          'Keyword details. This field will be populated when the targeting_type is `TARGETING_TYPE_KEYWORD`. A maximum of 5000 direct negative keywords can be assigned to a resource. No limit on number of positive keywords that can be assigned.',
        ),
        'languageDetails?': LanguageAssignedTargetingOptionDetailsSchema.describe(
          'Language details. This field will be populated when the targeting_type is `TARGETING_TYPE_LANGUAGE`.',
        ),
        'name?': type('string').describe(
          'Output only. The resource name for this assigned targeting option.',
        ),
        'nativeContentPositionDetails?':
          NativeContentPositionAssignedTargetingOptionDetailsSchema.describe(
            'Native content position details. This field will be populated when the targeting_type is `TARGETING_TYPE_NATIVE_CONTENT_POSITION`.',
          ),
        'negativeKeywordListDetails?':
          NegativeKeywordListAssignedTargetingOptionDetailsSchema.describe(
            'Keyword details. This field will be populated when the targeting_type is `TARGETING_TYPE_NEGATIVE_KEYWORD_LIST`. A maximum of 4 negative keyword lists can be assigned to a resource.',
          ),
        'omidDetails?': OmidAssignedTargetingOptionDetailsSchema.describe(
          'Open Measurement enabled inventory details. This field will be populated when the targeting_type is `TARGETING_TYPE_OMID`.',
        ),
        'onScreenPositionDetails?': OnScreenPositionAssignedTargetingOptionDetailsSchema.describe(
          'On screen position details. This field will be populated when the targeting_type is `TARGETING_TYPE_ON_SCREEN_POSITION`.',
        ),
        'operatingSystemDetails?': OperatingSystemAssignedTargetingOptionDetailsSchema.describe(
          'Operating system details. This field will be populated when the targeting_type is `TARGETING_TYPE_OPERATING_SYSTEM`.',
        ),
        'parentalStatusDetails?': ParentalStatusAssignedTargetingOptionDetailsSchema.describe(
          'Parental status details. This field will be populated when the targeting_type is `TARGETING_TYPE_PARENTAL_STATUS`.',
        ),
        'poiDetails?': PoiAssignedTargetingOptionDetailsSchema.describe(
          'POI details. This field will be populated when the targeting_type is `TARGETING_TYPE_POI`.',
        ),
        'proximityLocationListDetails?':
          ProximityLocationListAssignedTargetingOptionDetailsSchema.describe(
            'Proximity location list details. This field will be populated when the targeting_type is `TARGETING_TYPE_PROXIMITY_LOCATION_LIST`.',
          ),
        'regionalLocationListDetails?':
          RegionalLocationListAssignedTargetingOptionDetailsSchema.describe(
            'Regional location list details. This field will be populated when the targeting_type is `TARGETING_TYPE_REGIONAL_LOCATION_LIST`.',
          ),
        'sensitiveCategoryExclusionDetails?':
          SensitiveCategoryAssignedTargetingOptionDetailsSchema.describe(
            "Sensitive category details. This field will be populated when the targeting_type is `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION`. Sensitive categories are targeting exclusions. Advertiser level sensitive category exclusions, if set, are always applied in serving (even though they aren't visible in resource settings). Resource settings can exclude sensitive categories in addition to advertiser exclusions, but can't override them.",
          ),
        'sessionPositionDetails?': SessionPositionAssignedTargetingOptionDetailsSchema.describe(
          'Session position details. This field will be populated when the targeting_type is `TARGETING_TYPE_SESSION_POSITION`.',
        ),
        'subExchangeDetails?': SubExchangeAssignedTargetingOptionDetailsSchema.describe(
          'Sub-exchange details. This field will be populated when the targeting_type is `TARGETING_TYPE_SUB_EXCHANGE`.',
        ),
        'thirdPartyVerifierDetails?':
          ThirdPartyVerifierAssignedTargetingOptionDetailsSchema.describe(
            'Third party verification details. This field will be populated when the targeting_type is `TARGETING_TYPE_THIRD_PARTY_VERIFIER`.',
          ),
        'urlDetails?': UrlAssignedTargetingOptionDetailsSchema.describe(
          'URL details. This field will be populated when the targeting_type is `TARGETING_TYPE_URL`.',
        ),
        'userRewardedContentDetails?':
          UserRewardedContentAssignedTargetingOptionDetailsSchema.describe(
            'User rewarded content details. This field will be populated when the targeting_type is `TARGETING_TYPE_USER_REWARDED_CONTENT`.',
          ),
        'videoPlayerSizeDetails?': VideoPlayerSizeAssignedTargetingOptionDetailsSchema.describe(
          'Video player size details. This field will be populated when the targeting_type is `TARGETING_TYPE_VIDEO_PLAYER_SIZE`.',
        ),
        'viewabilityDetails?': ViewabilityAssignedTargetingOptionDetailsSchema.describe(
          'Viewability details. This field will be populated when the targeting_type is `TARGETING_TYPE_VIEWABILITY`. You can only target one viewability option per resource.',
        ),
        'youtubeChannelDetails?': YoutubeChannelAssignedTargetingOptionDetailsSchema.describe(
          'YouTube channel details. This field will be populated when the targeting_type is `TARGETING_TYPE_YOUTUBE_CHANNEL`.',
        ),
        'youtubeVideoDetails?': YoutubeVideoAssignedTargetingOptionDetailsSchema.describe(
          'YouTube video details. This field will be populated when the targeting_type is `TARGETING_TYPE_YOUTUBE_VIDEO`.',
        ),
      }),
    )
    .output(AssignedTargetingOptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          partnerId: 'string',
          targetingType: type.enumerated(
            'TARGETING_TYPE_UNSPECIFIED',
            'TARGETING_TYPE_CHANNEL',
            'TARGETING_TYPE_APP_CATEGORY',
            'TARGETING_TYPE_APP',
            'TARGETING_TYPE_URL',
            'TARGETING_TYPE_DAY_AND_TIME',
            'TARGETING_TYPE_AGE_RANGE',
            'TARGETING_TYPE_REGIONAL_LOCATION_LIST',
            'TARGETING_TYPE_PROXIMITY_LOCATION_LIST',
            'TARGETING_TYPE_GENDER',
            'TARGETING_TYPE_VIDEO_PLAYER_SIZE',
            'TARGETING_TYPE_USER_REWARDED_CONTENT',
            'TARGETING_TYPE_PARENTAL_STATUS',
            'TARGETING_TYPE_CONTENT_INSTREAM_POSITION',
            'TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION',
            'TARGETING_TYPE_DEVICE_TYPE',
            'TARGETING_TYPE_AUDIENCE_GROUP',
            'TARGETING_TYPE_BROWSER',
            'TARGETING_TYPE_HOUSEHOLD_INCOME',
            'TARGETING_TYPE_ON_SCREEN_POSITION',
            'TARGETING_TYPE_THIRD_PARTY_VERIFIER',
            'TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION',
            'TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION',
            'TARGETING_TYPE_ENVIRONMENT',
            'TARGETING_TYPE_CARRIER_AND_ISP',
            'TARGETING_TYPE_OPERATING_SYSTEM',
            'TARGETING_TYPE_DEVICE_MAKE_MODEL',
            'TARGETING_TYPE_KEYWORD',
            'TARGETING_TYPE_NEGATIVE_KEYWORD_LIST',
            'TARGETING_TYPE_VIEWABILITY',
            'TARGETING_TYPE_CATEGORY',
            'TARGETING_TYPE_INVENTORY_SOURCE',
            'TARGETING_TYPE_LANGUAGE',
            'TARGETING_TYPE_AUTHORIZED_SELLER_STATUS',
            'TARGETING_TYPE_GEO_REGION',
            'TARGETING_TYPE_INVENTORY_SOURCE_GROUP',
            'TARGETING_TYPE_EXCHANGE',
            'TARGETING_TYPE_SUB_EXCHANGE',
            'TARGETING_TYPE_POI',
            'TARGETING_TYPE_BUSINESS_CHAIN',
            'TARGETING_TYPE_CONTENT_DURATION',
            'TARGETING_TYPE_CONTENT_STREAM_TYPE',
            'TARGETING_TYPE_NATIVE_CONTENT_POSITION',
            'TARGETING_TYPE_OMID',
            'TARGETING_TYPE_AUDIO_CONTENT_TYPE',
            'TARGETING_TYPE_CONTENT_GENRE',
            'TARGETING_TYPE_YOUTUBE_VIDEO',
            'TARGETING_TYPE_YOUTUBE_CHANNEL',
            'TARGETING_TYPE_SESSION_POSITION',
          ),
          assignedTargetingOptionId: 'string',
        }),
      )
      .output(AssignedTargetingOptionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          partnerId: 'string',
          targetingType: type.enumerated(
            'TARGETING_TYPE_UNSPECIFIED',
            'TARGETING_TYPE_CHANNEL',
            'TARGETING_TYPE_APP_CATEGORY',
            'TARGETING_TYPE_APP',
            'TARGETING_TYPE_URL',
            'TARGETING_TYPE_DAY_AND_TIME',
            'TARGETING_TYPE_AGE_RANGE',
            'TARGETING_TYPE_REGIONAL_LOCATION_LIST',
            'TARGETING_TYPE_PROXIMITY_LOCATION_LIST',
            'TARGETING_TYPE_GENDER',
            'TARGETING_TYPE_VIDEO_PLAYER_SIZE',
            'TARGETING_TYPE_USER_REWARDED_CONTENT',
            'TARGETING_TYPE_PARENTAL_STATUS',
            'TARGETING_TYPE_CONTENT_INSTREAM_POSITION',
            'TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION',
            'TARGETING_TYPE_DEVICE_TYPE',
            'TARGETING_TYPE_AUDIENCE_GROUP',
            'TARGETING_TYPE_BROWSER',
            'TARGETING_TYPE_HOUSEHOLD_INCOME',
            'TARGETING_TYPE_ON_SCREEN_POSITION',
            'TARGETING_TYPE_THIRD_PARTY_VERIFIER',
            'TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION',
            'TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION',
            'TARGETING_TYPE_ENVIRONMENT',
            'TARGETING_TYPE_CARRIER_AND_ISP',
            'TARGETING_TYPE_OPERATING_SYSTEM',
            'TARGETING_TYPE_DEVICE_MAKE_MODEL',
            'TARGETING_TYPE_KEYWORD',
            'TARGETING_TYPE_NEGATIVE_KEYWORD_LIST',
            'TARGETING_TYPE_VIEWABILITY',
            'TARGETING_TYPE_CATEGORY',
            'TARGETING_TYPE_INVENTORY_SOURCE',
            'TARGETING_TYPE_LANGUAGE',
            'TARGETING_TYPE_AUTHORIZED_SELLER_STATUS',
            'TARGETING_TYPE_GEO_REGION',
            'TARGETING_TYPE_INVENTORY_SOURCE_GROUP',
            'TARGETING_TYPE_EXCHANGE',
            'TARGETING_TYPE_SUB_EXCHANGE',
            'TARGETING_TYPE_POI',
            'TARGETING_TYPE_BUSINESS_CHAIN',
            'TARGETING_TYPE_CONTENT_DURATION',
            'TARGETING_TYPE_CONTENT_STREAM_TYPE',
            'TARGETING_TYPE_NATIVE_CONTENT_POSITION',
            'TARGETING_TYPE_OMID',
            'TARGETING_TYPE_AUDIO_CONTENT_TYPE',
            'TARGETING_TYPE_CONTENT_GENRE',
            'TARGETING_TYPE_YOUTUBE_VIDEO',
            'TARGETING_TYPE_YOUTUBE_CHANNEL',
            'TARGETING_TYPE_SESSION_POSITION',
          ),
          assignedTargetingOptionId: 'string',
        }),
      )
      .output(EmptySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV2PartnersPartnerIdEditAssignedTargetingOptions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        partnerId: 'string',
        'createRequests?': type(CreateAssignedTargetingOptionsRequestSchema)
          .array()
          .describe(
            'The assigned targeting options to create in batch, specified as a list of `CreateAssignedTargetingOptionsRequest`. Supported targeting types: * `TARGETING_TYPE_CHANNEL`',
          ),
        'deleteRequests?': type(DeleteAssignedTargetingOptionsRequestSchema)
          .array()
          .describe(
            'The assigned targeting options to delete in batch, specified as a list of `DeleteAssignedTargetingOptionsRequest`. Supported targeting types: * `TARGETING_TYPE_CHANNEL`',
          ),
      }),
    )
    .output(BulkEditPartnerAssignedTargetingOptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Sdfdownloadtasks: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'advertiserId?': type('string').describe('The ID of the advertiser to download SDF for.'),
        'idFilter?': IdFilterSchema.describe('Filters on entities by their entity IDs.'),
        'inventorySourceFilter?': InventorySourceFilterSchema.describe(
          'Filters on Inventory Sources by their IDs.',
        ),
        'parentEntityFilter?': ParentEntityFilterSchema.describe(
          'Filters on selected file types. The entities in each file are filtered by a chosen set of filter entities. The filter entities must be the same type as, or a parent type of, the selected file types.',
        ),
        'partnerId?': type('string').describe('The ID of the partner to download SDF for.'),
        'version?': type(
          "'SDF_VERSION_UNSPECIFIED' | 'SDF_VERSION_3_1' | 'SDF_VERSION_4' | 'SDF_VERSION_4_1' | 'SDF_VERSION_4_2' | 'SDF_VERSION_5' | 'SDF_VERSION_5_1' | 'SDF_VERSION_5_2' | 'SDF_VERSION_5_3' | 'SDF_VERSION_5_4' | 'SDF_VERSION_5_5'",
        ).describe(
          'Required. The SDF version of the downloaded file. If set to `SDF_VERSION_UNSPECIFIED`, this will default to the version specified by the advertiser or partner identified by `root_id`. An advertiser inherits its SDF version from its partner unless configured otherwise.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TargetingTypesTargetingTypeTargetingOptions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        targetingType: type.enumerated(
          'TARGETING_TYPE_UNSPECIFIED',
          'TARGETING_TYPE_CHANNEL',
          'TARGETING_TYPE_APP_CATEGORY',
          'TARGETING_TYPE_APP',
          'TARGETING_TYPE_URL',
          'TARGETING_TYPE_DAY_AND_TIME',
          'TARGETING_TYPE_AGE_RANGE',
          'TARGETING_TYPE_REGIONAL_LOCATION_LIST',
          'TARGETING_TYPE_PROXIMITY_LOCATION_LIST',
          'TARGETING_TYPE_GENDER',
          'TARGETING_TYPE_VIDEO_PLAYER_SIZE',
          'TARGETING_TYPE_USER_REWARDED_CONTENT',
          'TARGETING_TYPE_PARENTAL_STATUS',
          'TARGETING_TYPE_CONTENT_INSTREAM_POSITION',
          'TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION',
          'TARGETING_TYPE_DEVICE_TYPE',
          'TARGETING_TYPE_AUDIENCE_GROUP',
          'TARGETING_TYPE_BROWSER',
          'TARGETING_TYPE_HOUSEHOLD_INCOME',
          'TARGETING_TYPE_ON_SCREEN_POSITION',
          'TARGETING_TYPE_THIRD_PARTY_VERIFIER',
          'TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION',
          'TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION',
          'TARGETING_TYPE_ENVIRONMENT',
          'TARGETING_TYPE_CARRIER_AND_ISP',
          'TARGETING_TYPE_OPERATING_SYSTEM',
          'TARGETING_TYPE_DEVICE_MAKE_MODEL',
          'TARGETING_TYPE_KEYWORD',
          'TARGETING_TYPE_NEGATIVE_KEYWORD_LIST',
          'TARGETING_TYPE_VIEWABILITY',
          'TARGETING_TYPE_CATEGORY',
          'TARGETING_TYPE_INVENTORY_SOURCE',
          'TARGETING_TYPE_LANGUAGE',
          'TARGETING_TYPE_AUTHORIZED_SELLER_STATUS',
          'TARGETING_TYPE_GEO_REGION',
          'TARGETING_TYPE_INVENTORY_SOURCE_GROUP',
          'TARGETING_TYPE_EXCHANGE',
          'TARGETING_TYPE_SUB_EXCHANGE',
          'TARGETING_TYPE_POI',
          'TARGETING_TYPE_BUSINESS_CHAIN',
          'TARGETING_TYPE_CONTENT_DURATION',
          'TARGETING_TYPE_CONTENT_STREAM_TYPE',
          'TARGETING_TYPE_NATIVE_CONTENT_POSITION',
          'TARGETING_TYPE_OMID',
          'TARGETING_TYPE_AUDIO_CONTENT_TYPE',
          'TARGETING_TYPE_CONTENT_GENRE',
          'TARGETING_TYPE_YOUTUBE_VIDEO',
          'TARGETING_TYPE_YOUTUBE_CHANNEL',
          'TARGETING_TYPE_SESSION_POSITION',
        ),
        'advertiserId?': 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListTargetingOptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TargetingTypesTargetingTypeTargetingOptionsTargetingOptionId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        targetingType: type.enumerated(
          'TARGETING_TYPE_UNSPECIFIED',
          'TARGETING_TYPE_CHANNEL',
          'TARGETING_TYPE_APP_CATEGORY',
          'TARGETING_TYPE_APP',
          'TARGETING_TYPE_URL',
          'TARGETING_TYPE_DAY_AND_TIME',
          'TARGETING_TYPE_AGE_RANGE',
          'TARGETING_TYPE_REGIONAL_LOCATION_LIST',
          'TARGETING_TYPE_PROXIMITY_LOCATION_LIST',
          'TARGETING_TYPE_GENDER',
          'TARGETING_TYPE_VIDEO_PLAYER_SIZE',
          'TARGETING_TYPE_USER_REWARDED_CONTENT',
          'TARGETING_TYPE_PARENTAL_STATUS',
          'TARGETING_TYPE_CONTENT_INSTREAM_POSITION',
          'TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION',
          'TARGETING_TYPE_DEVICE_TYPE',
          'TARGETING_TYPE_AUDIENCE_GROUP',
          'TARGETING_TYPE_BROWSER',
          'TARGETING_TYPE_HOUSEHOLD_INCOME',
          'TARGETING_TYPE_ON_SCREEN_POSITION',
          'TARGETING_TYPE_THIRD_PARTY_VERIFIER',
          'TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION',
          'TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION',
          'TARGETING_TYPE_ENVIRONMENT',
          'TARGETING_TYPE_CARRIER_AND_ISP',
          'TARGETING_TYPE_OPERATING_SYSTEM',
          'TARGETING_TYPE_DEVICE_MAKE_MODEL',
          'TARGETING_TYPE_KEYWORD',
          'TARGETING_TYPE_NEGATIVE_KEYWORD_LIST',
          'TARGETING_TYPE_VIEWABILITY',
          'TARGETING_TYPE_CATEGORY',
          'TARGETING_TYPE_INVENTORY_SOURCE',
          'TARGETING_TYPE_LANGUAGE',
          'TARGETING_TYPE_AUTHORIZED_SELLER_STATUS',
          'TARGETING_TYPE_GEO_REGION',
          'TARGETING_TYPE_INVENTORY_SOURCE_GROUP',
          'TARGETING_TYPE_EXCHANGE',
          'TARGETING_TYPE_SUB_EXCHANGE',
          'TARGETING_TYPE_POI',
          'TARGETING_TYPE_BUSINESS_CHAIN',
          'TARGETING_TYPE_CONTENT_DURATION',
          'TARGETING_TYPE_CONTENT_STREAM_TYPE',
          'TARGETING_TYPE_NATIVE_CONTENT_POSITION',
          'TARGETING_TYPE_OMID',
          'TARGETING_TYPE_AUDIO_CONTENT_TYPE',
          'TARGETING_TYPE_CONTENT_GENRE',
          'TARGETING_TYPE_YOUTUBE_VIDEO',
          'TARGETING_TYPE_YOUTUBE_CHANNEL',
          'TARGETING_TYPE_SESSION_POSITION',
        ),
        targetingOptionId: 'string',
        'advertiserId?': 'string',
      }),
    )
    .output(TargetingOptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TargetingTypesTargetingTypeTargetingOptionsSearch: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        targetingType: type.enumerated(
          'TARGETING_TYPE_UNSPECIFIED',
          'TARGETING_TYPE_CHANNEL',
          'TARGETING_TYPE_APP_CATEGORY',
          'TARGETING_TYPE_APP',
          'TARGETING_TYPE_URL',
          'TARGETING_TYPE_DAY_AND_TIME',
          'TARGETING_TYPE_AGE_RANGE',
          'TARGETING_TYPE_REGIONAL_LOCATION_LIST',
          'TARGETING_TYPE_PROXIMITY_LOCATION_LIST',
          'TARGETING_TYPE_GENDER',
          'TARGETING_TYPE_VIDEO_PLAYER_SIZE',
          'TARGETING_TYPE_USER_REWARDED_CONTENT',
          'TARGETING_TYPE_PARENTAL_STATUS',
          'TARGETING_TYPE_CONTENT_INSTREAM_POSITION',
          'TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION',
          'TARGETING_TYPE_DEVICE_TYPE',
          'TARGETING_TYPE_AUDIENCE_GROUP',
          'TARGETING_TYPE_BROWSER',
          'TARGETING_TYPE_HOUSEHOLD_INCOME',
          'TARGETING_TYPE_ON_SCREEN_POSITION',
          'TARGETING_TYPE_THIRD_PARTY_VERIFIER',
          'TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION',
          'TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION',
          'TARGETING_TYPE_ENVIRONMENT',
          'TARGETING_TYPE_CARRIER_AND_ISP',
          'TARGETING_TYPE_OPERATING_SYSTEM',
          'TARGETING_TYPE_DEVICE_MAKE_MODEL',
          'TARGETING_TYPE_KEYWORD',
          'TARGETING_TYPE_NEGATIVE_KEYWORD_LIST',
          'TARGETING_TYPE_VIEWABILITY',
          'TARGETING_TYPE_CATEGORY',
          'TARGETING_TYPE_INVENTORY_SOURCE',
          'TARGETING_TYPE_LANGUAGE',
          'TARGETING_TYPE_AUTHORIZED_SELLER_STATUS',
          'TARGETING_TYPE_GEO_REGION',
          'TARGETING_TYPE_INVENTORY_SOURCE_GROUP',
          'TARGETING_TYPE_EXCHANGE',
          'TARGETING_TYPE_SUB_EXCHANGE',
          'TARGETING_TYPE_POI',
          'TARGETING_TYPE_BUSINESS_CHAIN',
          'TARGETING_TYPE_CONTENT_DURATION',
          'TARGETING_TYPE_CONTENT_STREAM_TYPE',
          'TARGETING_TYPE_NATIVE_CONTENT_POSITION',
          'TARGETING_TYPE_OMID',
          'TARGETING_TYPE_AUDIO_CONTENT_TYPE',
          'TARGETING_TYPE_CONTENT_GENRE',
          'TARGETING_TYPE_YOUTUBE_VIDEO',
          'TARGETING_TYPE_YOUTUBE_CHANNEL',
          'TARGETING_TYPE_SESSION_POSITION',
        ),
        'advertiserId?': type('string').describe(
          'Required. The Advertiser this request is being made in the context of.',
        ),
        'businessChainSearchTerms?': BusinessChainSearchTermsSchema.describe(
          'Search terms for Business Chain targeting options. Can only be used when targeting_type is `TARGETING_TYPE_BUSINESS_CHAIN`.',
        ),
        'geoRegionSearchTerms?': GeoRegionSearchTermsSchema.describe(
          'Search terms for geo region targeting options. Can only be used when targeting_type is `TARGETING_TYPE_GEO_REGION`.',
        ),
        'pageSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Requested page size. Must be between `1` and `200`. If unspecified will default to `100`. Returns error code `INVALID_ARGUMENT` if an invalid value is specified.',
        ),
        'pageToken?': type('string').describe(
          'A token identifying a page of results the server should return. Typically, this is the value of next_page_token returned from the previous call to `SearchTargetingOptions` method. If not specified, the first page of results will be returned.',
        ),
        'poiSearchTerms?': PoiSearchTermsSchema.describe(
          'Search terms for POI targeting options. Can only be used when targeting_type is `TARGETING_TYPE_POI`.',
        ),
      }),
    )
    .output(SearchTargetingOptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Users: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Users: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'assignedUserRoles?': type(AssignedUserRoleSchema)
          .array()
          .describe(
            'The assigned user roles. Required in CreateUser. Output only in UpdateUser. Can only be updated through BulkEditAssignedUserRoles.',
          ),
        'displayName?': type('string').describe(
          'Required. The display name of the user. Must be UTF-8 encoded with a maximum size of 240 bytes.',
        ),
        'email?': type('string').describe(
          'Required. Immutable. The email address used to identify the user.',
        ),
        'name?': type('string').describe('Output only. The resource name of the user.'),
        'userId?': type('string').describe(
          'Output only. The unique ID of the user. Assigned by the system.',
        ),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UsersUserId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
      }),
    )
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2UsersUserId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2UsersUserId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        'updateMask?': 'string',
        'assignedUserRoles?': type(AssignedUserRoleSchema)
          .array()
          .describe(
            'The assigned user roles. Required in CreateUser. Output only in UpdateUser. Can only be updated through BulkEditAssignedUserRoles.',
          ),
        'displayName?': type('string').describe(
          'Required. The display name of the user. Must be UTF-8 encoded with a maximum size of 240 bytes.',
        ),
        'email?': type('string').describe(
          'Required. Immutable. The email address used to identify the user.',
        ),
        'name?': type('string').describe('Output only. The resource name of the user.'),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UsersUserIdBulkEditAssignedUserRoles: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        'createdAssignedUserRoles?': type(AssignedUserRoleSchema)
          .array()
          .describe(
            'The assigned user roles to create in batch, specified as a list of AssignedUserRoles.',
          ),
        'deletedAssignedUserRoles?': type('string[]').describe(
          'The assigned user roles to delete in batch, specified as a list of assigned_user_role_ids. The format of assigned_user_role_id is `entityType-entityid`, for example `partner-123`.',
        ),
      }),
    )
    .output(BulkEditAssignedUserRolesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(OperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
