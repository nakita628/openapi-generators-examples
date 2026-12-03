import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountActiveAdSummarySchema,
  AccountPermissionGroupSchema,
  AccountPermissionGroupsListResponseSchema,
  AccountPermissionSchema,
  AccountPermissionsListResponseSchema,
  AccountSchema,
  AccountUserProfileSchema,
  AccountUserProfilesListResponseSchema,
  AccountsListResponseSchema,
  ActivitiesSchema,
  AdBlockingConfigurationSchema,
  AdSchema,
  AdsListResponseSchema,
  AdvertiserGroupSchema,
  AdvertiserGroupsListResponseSchema,
  AdvertiserLandingPagesListResponseSchema,
  AdvertiserSchema,
  AdvertisersListResponseSchema,
  AudienceSegmentGroupSchema,
  BrowsersListResponseSchema,
  CampaignCreativeAssociationSchema,
  CampaignCreativeAssociationsListResponseSchema,
  CampaignSchema,
  CampaignsListResponseSchema,
  ChangeLogSchema,
  ChangeLogsListResponseSchema,
  ChannelGroupingSchema,
  CitiesListResponseSchema,
  ClickTagSchema,
  ClickThroughUrlSchema,
  ClickThroughUrlSuffixPropertiesSchema,
  CompatibleFieldsSchema,
  ConnectionTypeSchema,
  ConnectionTypesListResponseSchema,
  ContentCategoriesListResponseSchema,
  ContentCategorySchema,
  ConversionSchema,
  ConversionsBatchInsertResponseSchema,
  ConversionsBatchUpdateResponseSchema,
  CountriesListResponseSchema,
  CountrySchema,
  CreativeAssetMetadataSchema,
  CreativeAssetSchema,
  CreativeAssetSelectionSchema,
  CreativeClickThroughUrlSchema,
  CreativeCustomEventSchema,
  CreativeFieldAssignmentSchema,
  CreativeFieldSchema,
  CreativeFieldValueSchema,
  CreativeFieldValuesListResponseSchema,
  CreativeFieldsListResponseSchema,
  CreativeGroupAssignmentSchema,
  CreativeGroupSchema,
  CreativeGroupsListResponseSchema,
  CreativeOptimizationConfigurationSchema,
  CreativeRotationSchema,
  CreativeSchema,
  CreativesListResponseSchema,
  CustomEventSchema,
  CustomEventsBatchInsertResponseSchema,
  CustomRichMediaEventsSchema,
  CustomViewabilityMetricSchema,
  DateRangeSchema,
  DayPartTargetingSchema,
  DeepLinkSchema,
  DefaultClickThroughEventTagPropertiesSchema,
  DeliveryScheduleSchema,
  DimensionFilterSchema,
  DimensionValueListSchema,
  DimensionValueSchema,
  DirectorySiteSchema,
  DirectorySiteSettingsSchema,
  DirectorySitesListResponseSchema,
  DynamicTargetingKeySchema,
  DynamicTargetingKeysListResponseSchema,
  EncryptionInfoSchema,
  EventTagOverrideSchema,
  EventTagSchema,
  EventTagsListResponseSchema,
  FileListSchema,
  FileSchema,
  FloodlightActivitiesGenerateTagResponseSchema,
  FloodlightActivitiesListResponseSchema,
  FloodlightActivityDynamicTagSchema,
  FloodlightActivityGroupSchema,
  FloodlightActivityGroupsListResponseSchema,
  FloodlightActivityPublisherDynamicTagSchema,
  FloodlightActivitySchema,
  FloodlightConfigurationSchema,
  FloodlightConfigurationsListResponseSchema,
  FsCommandSchema,
  GeoTargetingSchema,
  InventoryItemSchema,
  InventoryItemsListResponseSchema,
  KeyValueTargetingExpressionSchema,
  LandingPageSchema,
  LanguageTargetingSchema,
  LanguagesListResponseSchema,
  LastModifiedInfoSchema,
  ListPopulationRuleSchema,
  ListTargetingExpressionSchema,
  LookbackConfigurationSchema,
  MetrosListResponseSchema,
  MobileAppSchema,
  MobileAppsListResponseSchema,
  MobileCarrierSchema,
  MobileCarriersListResponseSchema,
  ObaIconSchema,
  ObjectFilterSchema,
  OmnitureSettingsSchema,
  OperatingSystemSchema,
  OperatingSystemVersionSchema,
  OperatingSystemVersionsListResponseSchema,
  OperatingSystemsListResponseSchema,
  OrderDocumentSchema,
  OrderDocumentsListResponseSchema,
  OrderSchema,
  OrdersListResponseSchema,
  PathFilterSchema,
  PlacementAssignmentSchema,
  PlacementGroupSchema,
  PlacementGroupsListResponseSchema,
  PlacementSchema,
  PlacementStrategiesListResponseSchema,
  PlacementStrategySchema,
  PlacementsGenerateTagsResponseSchema,
  PlacementsListResponseSchema,
  PlatformTypeSchema,
  PlatformTypesListResponseSchema,
  PostalCodeSchema,
  PostalCodesListResponseSchema,
  PricingScheduleSchema,
  ProjectSchema,
  ProjectsListResponseSchema,
  RecipientSchema,
  RegionsListResponseSchema,
  RemarketingListSchema,
  RemarketingListShareSchema,
  RemarketingListsListResponseSchema,
  ReportListSchema,
  ReportSchema,
  ReportsConfigurationSchema,
  SiteContactSchema,
  SiteSchema,
  SiteSettingsSchema,
  SiteVideoSettingsSchema,
  SitesListResponseSchema,
  SizeSchema,
  SizesListResponseSchema,
  SortedDimensionSchema,
  SubaccountSchema,
  SubaccountsListResponseSchema,
  TagSettingSchema,
  TagSettingsSchema,
  TargetWindowSchema,
  TargetableRemarketingListSchema,
  TargetableRemarketingListsListResponseSchema,
  TargetingTemplateSchema,
  TargetingTemplatesListResponseSchema,
  TechnologyTargetingSchema,
  ThirdPartyAuthenticationTokenSchema,
  ThirdPartyTrackingUrlSchema,
  UniversalAdIdSchema,
  UserDefinedVariableConfigurationSchema,
  UserProfileListSchema,
  UserProfileSchema,
  UserRolePermissionGroupSchema,
  UserRolePermissionGroupsListResponseSchema,
  UserRolePermissionSchema,
  UserRolePermissionsListResponseSchema,
  UserRoleSchema,
  UserRolesListResponseSchema,
  VideoFormatSchema,
  VideoFormatsListResponseSchema,
  VideoOffsetSchema,
  VideoSettingsSchema,
} from '../components'

const t = initTRPC.create()

export const userprofilesRouter = t.router({
  getUserprofiles: t.procedure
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
      }),
    )
    .output(UserProfileListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileId: t.procedure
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
        profileId: 'string',
      }),
    )
    .output(UserProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdAccountActiveAdSummariesSummaryAccountId: t.procedure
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
        profileId: 'string',
        summaryAccountId: 'string',
      }),
    )
    .output(AccountActiveAdSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdAccountPermissionGroups: t.procedure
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
        profileId: 'string',
      }),
    )
    .output(AccountPermissionGroupsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdAccountPermissionGroupsId: t.procedure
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
        profileId: 'string',
        id: 'string',
      }),
    )
    .output(AccountPermissionGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdAccountPermissions: t.procedure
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
        profileId: 'string',
      }),
    )
    .output(AccountPermissionsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdAccountPermissionsId: t.procedure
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
        profileId: 'string',
        id: 'string',
      }),
    )
    .output(AccountPermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdAccountUserProfiles: t.procedure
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
        profileId: 'string',
        'active?': 'boolean',
        'ids?': 'string[]',
        'maxResults?': 'number.integer >= 0 & number.integer <= 1000',
        'pageToken?': 'string',
        'searchString?': 'string',
        'sortField?': "'ID' | 'NAME'",
        'sortOrder?': "'ASCENDING' | 'DESCENDING'",
        'subaccountId?': 'string',
        'userRoleId?': 'string',
      }),
    )
    .output(AccountUserProfilesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdAccountUserProfiles: t.procedure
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
        profileId: 'string',
        'accountId?': type('string').describe(
          'Account ID of the user profile. This is a read-only field that can be left blank.',
        ),
        'active?': type('boolean').describe(
          'Whether this user profile is active. This defaults to false, and must be set true on insert for the user profile to be usable.',
        ),
        'advertiserFilter?': ObjectFilterSchema.describe(
          'Filter that describes which advertisers are visible to the user profile.',
        ),
        'campaignFilter?': ObjectFilterSchema.describe(
          'Filter that describes which campaigns are visible to the user profile.',
        ),
        'comments?': type('string').describe('Comments for this user profile.'),
        'email?': type('string').describe(
          'Email of the user profile. The email addresss must be linked to a Google Account. This field is required on insertion and is read-only after insertion.',
        ),
        'id?': type('string').describe(
          'ID of the user profile. This is a read-only, auto-generated field.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountUserProfile".',
        ),
        'locale?': type('string').describe(
          'Locale of the user profile. This is a required field. Acceptable values are: - "cs" (Czech) - "de" (German) - "en" (English) - "en-GB" (English United Kingdom) - "es" (Spanish) - "fr" (French) - "it" (Italian) - "ja" (Japanese) - "ko" (Korean) - "pl" (Polish) - "pt-BR" (Portuguese Brazil) - "ru" (Russian) - "sv" (Swedish) - "tr" (Turkish) - "zh-CN" (Chinese Simplified) - "zh-TW" (Chinese Traditional) ',
        ),
        'name?': type('string').describe(
          'Name of the user profile. This is a required field. Must be less than 64 characters long, must be globally unique, and cannot contain whitespace or any of the following characters: "&;<>"#%,".',
        ),
        'siteFilter?': ObjectFilterSchema.describe(
          'Filter that describes which sites are visible to the user profile.',
        ),
        'subaccountId?': type('string').describe(
          'Subaccount ID of the user profile. This is a read-only field that can be left blank.',
        ),
        'traffickerType?': type(
          "'INTERNAL_NON_TRAFFICKER' | 'INTERNAL_TRAFFICKER' | 'EXTERNAL_TRAFFICKER'",
        ).describe('Trafficker type of this user profile. This is a read-only field.'),
        'userAccessType?': type(
          "'NORMAL_USER' | 'SUPER_USER' | 'INTERNAL_ADMINISTRATOR' | 'READ_ONLY_SUPER_USER'",
        ).describe(
          'User type of the user profile. This is a read-only field that can be left blank.',
        ),
        'userRoleFilter?': ObjectFilterSchema.describe(
          'Filter that describes which user roles are visible to the user profile.',
        ),
        'userRoleId?': type('string').describe(
          'User role ID of the user profile. This is a required field.',
        ),
      }),
    )
    .output(AccountUserProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdAccountUserProfiles: t.procedure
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
        profileId: 'string',
        'accountId?': type('string').describe(
          'Account ID of the user profile. This is a read-only field that can be left blank.',
        ),
        'active?': type('boolean').describe(
          'Whether this user profile is active. This defaults to false, and must be set true on insert for the user profile to be usable.',
        ),
        'advertiserFilter?': ObjectFilterSchema.describe(
          'Filter that describes which advertisers are visible to the user profile.',
        ),
        'campaignFilter?': ObjectFilterSchema.describe(
          'Filter that describes which campaigns are visible to the user profile.',
        ),
        'comments?': type('string').describe('Comments for this user profile.'),
        'email?': type('string').describe(
          'Email of the user profile. The email addresss must be linked to a Google Account. This field is required on insertion and is read-only after insertion.',
        ),
        'id?': type('string').describe(
          'ID of the user profile. This is a read-only, auto-generated field.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountUserProfile".',
        ),
        'locale?': type('string').describe(
          'Locale of the user profile. This is a required field. Acceptable values are: - "cs" (Czech) - "de" (German) - "en" (English) - "en-GB" (English United Kingdom) - "es" (Spanish) - "fr" (French) - "it" (Italian) - "ja" (Japanese) - "ko" (Korean) - "pl" (Polish) - "pt-BR" (Portuguese Brazil) - "ru" (Russian) - "sv" (Swedish) - "tr" (Turkish) - "zh-CN" (Chinese Simplified) - "zh-TW" (Chinese Traditional) ',
        ),
        'name?': type('string').describe(
          'Name of the user profile. This is a required field. Must be less than 64 characters long, must be globally unique, and cannot contain whitespace or any of the following characters: "&;<>"#%,".',
        ),
        'siteFilter?': ObjectFilterSchema.describe(
          'Filter that describes which sites are visible to the user profile.',
        ),
        'subaccountId?': type('string').describe(
          'Subaccount ID of the user profile. This is a read-only field that can be left blank.',
        ),
        'traffickerType?': type(
          "'INTERNAL_NON_TRAFFICKER' | 'INTERNAL_TRAFFICKER' | 'EXTERNAL_TRAFFICKER'",
        ).describe('Trafficker type of this user profile. This is a read-only field.'),
        'userAccessType?': type(
          "'NORMAL_USER' | 'SUPER_USER' | 'INTERNAL_ADMINISTRATOR' | 'READ_ONLY_SUPER_USER'",
        ).describe(
          'User type of the user profile. This is a read-only field that can be left blank.',
        ),
        'userRoleFilter?': ObjectFilterSchema.describe(
          'Filter that describes which user roles are visible to the user profile.',
        ),
        'userRoleId?': type('string').describe(
          'User role ID of the user profile. This is a required field.',
        ),
      }),
    )
    .output(AccountUserProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdAccountUserProfiles: t.procedure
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
        profileId: 'string',
        id: 'string',
        'accountId?': type('string').describe(
          'Account ID of the user profile. This is a read-only field that can be left blank.',
        ),
        'active?': type('boolean').describe(
          'Whether this user profile is active. This defaults to false, and must be set true on insert for the user profile to be usable.',
        ),
        'advertiserFilter?': ObjectFilterSchema.describe(
          'Filter that describes which advertisers are visible to the user profile.',
        ),
        'campaignFilter?': ObjectFilterSchema.describe(
          'Filter that describes which campaigns are visible to the user profile.',
        ),
        'comments?': type('string').describe('Comments for this user profile.'),
        'email?': type('string').describe(
          'Email of the user profile. The email addresss must be linked to a Google Account. This field is required on insertion and is read-only after insertion.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountUserProfile".',
        ),
        'locale?': type('string').describe(
          'Locale of the user profile. This is a required field. Acceptable values are: - "cs" (Czech) - "de" (German) - "en" (English) - "en-GB" (English United Kingdom) - "es" (Spanish) - "fr" (French) - "it" (Italian) - "ja" (Japanese) - "ko" (Korean) - "pl" (Polish) - "pt-BR" (Portuguese Brazil) - "ru" (Russian) - "sv" (Swedish) - "tr" (Turkish) - "zh-CN" (Chinese Simplified) - "zh-TW" (Chinese Traditional) ',
        ),
        'name?': type('string').describe(
          'Name of the user profile. This is a required field. Must be less than 64 characters long, must be globally unique, and cannot contain whitespace or any of the following characters: "&;<>"#%,".',
        ),
        'siteFilter?': ObjectFilterSchema.describe(
          'Filter that describes which sites are visible to the user profile.',
        ),
        'subaccountId?': type('string').describe(
          'Subaccount ID of the user profile. This is a read-only field that can be left blank.',
        ),
        'traffickerType?': type(
          "'INTERNAL_NON_TRAFFICKER' | 'INTERNAL_TRAFFICKER' | 'EXTERNAL_TRAFFICKER'",
        ).describe('Trafficker type of this user profile. This is a read-only field.'),
        'userAccessType?': type(
          "'NORMAL_USER' | 'SUPER_USER' | 'INTERNAL_ADMINISTRATOR' | 'READ_ONLY_SUPER_USER'",
        ).describe(
          'User type of the user profile. This is a read-only field that can be left blank.',
        ),
        'userRoleFilter?': ObjectFilterSchema.describe(
          'Filter that describes which user roles are visible to the user profile.',
        ),
        'userRoleId?': type('string').describe(
          'User role ID of the user profile. This is a required field.',
        ),
      }),
    )
    .output(AccountUserProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdAccountUserProfilesId: t.procedure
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
        profileId: 'string',
        id: 'string',
      }),
    )
    .output(AccountUserProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdAccounts: t.procedure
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
        profileId: 'string',
        'active?': 'boolean',
        'ids?': 'string[]',
        'maxResults?': 'number.integer >= 0 & number.integer <= 1000',
        'pageToken?': 'string',
        'searchString?': 'string',
        'sortField?': "'ID' | 'NAME'",
        'sortOrder?': "'ASCENDING' | 'DESCENDING'",
      }),
    )
    .output(AccountsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdAccounts: t.procedure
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
        profileId: 'string',
        'accountPermissionIds?': type('string[]').describe(
          'Account permissions assigned to this account.',
        ),
        'accountProfile?': type("'ACCOUNT_PROFILE_BASIC' | 'ACCOUNT_PROFILE_STANDARD'").describe(
          'Profile for this account. This is a read-only field that can be left blank.',
        ),
        'active?': type('boolean').describe('Whether this account is active.'),
        'activeAdsLimitTier?': type(
          "'ACTIVE_ADS_TIER_40K' | 'ACTIVE_ADS_TIER_75K' | 'ACTIVE_ADS_TIER_100K' | 'ACTIVE_ADS_TIER_200K' | 'ACTIVE_ADS_TIER_300K' | 'ACTIVE_ADS_TIER_500K' | 'ACTIVE_ADS_TIER_750K' | 'ACTIVE_ADS_TIER_1M'",
        ).describe('Maximum number of active ads allowed for this account.'),
        'activeViewOptOut?': type('boolean').describe(
          'Whether to serve creatives with Active View tags. If disabled, viewability data will not be available for any impressions.',
        ),
        'availablePermissionIds?': type('string[]').describe(
          'User role permissions available to the user roles of this account.',
        ),
        'countryId?': type('string').describe('ID of the country associated with this account.'),
        'currencyId?': type('string').describe(
          'ID of currency associated with this account. This is a required field. Acceptable values are: - "1" for USD - "2" for GBP - "3" for ESP - "4" for SEK - "5" for CAD - "6" for JPY - "7" for DEM - "8" for AUD - "9" for FRF - "10" for ITL - "11" for DKK - "12" for NOK - "13" for FIM - "14" for ZAR - "15" for IEP - "16" for NLG - "17" for EUR - "18" for KRW - "19" for TWD - "20" for SGD - "21" for CNY - "22" for HKD - "23" for NZD - "24" for MYR - "25" for BRL - "26" for PTE - "28" for CLP - "29" for TRY - "30" for ARS - "31" for PEN - "32" for ILS - "33" for CHF - "34" for VEF - "35" for COP - "36" for GTQ - "37" for PLN - "39" for INR - "40" for THB - "41" for IDR - "42" for CZK - "43" for RON - "44" for HUF - "45" for RUB - "46" for AED - "47" for BGN - "48" for HRK - "49" for MXN - "50" for NGN - "51" for EGP ',
        ),
        'defaultCreativeSizeId?': type('string').describe(
          'Default placement dimensions for this account.',
        ),
        'description?': type('string').describe('Description of this account.'),
        'id?': type('string').describe(
          'ID of this account. This is a read-only, auto-generated field.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#account".',
        ),
        'locale?': type('string').describe(
          'Locale of this account. Acceptable values are: - "cs" (Czech) - "de" (German) - "en" (English) - "en-GB" (English United Kingdom) - "es" (Spanish) - "fr" (French) - "it" (Italian) - "ja" (Japanese) - "ko" (Korean) - "pl" (Polish) - "pt-BR" (Portuguese Brazil) - "ru" (Russian) - "sv" (Swedish) - "tr" (Turkish) - "zh-CN" (Chinese Simplified) - "zh-TW" (Chinese Traditional) ',
        ),
        'maximumImageSize?': type('string').describe(
          'Maximum image size allowed for this account, in kilobytes. Value must be greater than or equal to 1.',
        ),
        'name?': type('string').describe(
          'Name of this account. This is a required field, and must be less than 128 characters long and be globally unique.',
        ),
        'nielsenOcrEnabled?': type('boolean').describe(
          'Whether campaigns created in this account will be enabled for Nielsen OCR reach ratings by default.',
        ),
        'reportsConfiguration?': ReportsConfigurationSchema.describe(
          'Reporting configuration of this account.',
        ),
        'shareReportsWithTwitter?': type('boolean').describe(
          'Share Path to Conversion reports with Twitter.',
        ),
        'teaserSizeLimit?': type('string').describe(
          'File size limit in kilobytes of Rich Media teaser creatives. Acceptable values are 1 to 10240, inclusive.',
        ),
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdAccounts: t.procedure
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
        profileId: 'string',
        id: 'string',
        'accountPermissionIds?': type('string[]').describe(
          'Account permissions assigned to this account.',
        ),
        'accountProfile?': type("'ACCOUNT_PROFILE_BASIC' | 'ACCOUNT_PROFILE_STANDARD'").describe(
          'Profile for this account. This is a read-only field that can be left blank.',
        ),
        'active?': type('boolean').describe('Whether this account is active.'),
        'activeAdsLimitTier?': type(
          "'ACTIVE_ADS_TIER_40K' | 'ACTIVE_ADS_TIER_75K' | 'ACTIVE_ADS_TIER_100K' | 'ACTIVE_ADS_TIER_200K' | 'ACTIVE_ADS_TIER_300K' | 'ACTIVE_ADS_TIER_500K' | 'ACTIVE_ADS_TIER_750K' | 'ACTIVE_ADS_TIER_1M'",
        ).describe('Maximum number of active ads allowed for this account.'),
        'activeViewOptOut?': type('boolean').describe(
          'Whether to serve creatives with Active View tags. If disabled, viewability data will not be available for any impressions.',
        ),
        'availablePermissionIds?': type('string[]').describe(
          'User role permissions available to the user roles of this account.',
        ),
        'countryId?': type('string').describe('ID of the country associated with this account.'),
        'currencyId?': type('string').describe(
          'ID of currency associated with this account. This is a required field. Acceptable values are: - "1" for USD - "2" for GBP - "3" for ESP - "4" for SEK - "5" for CAD - "6" for JPY - "7" for DEM - "8" for AUD - "9" for FRF - "10" for ITL - "11" for DKK - "12" for NOK - "13" for FIM - "14" for ZAR - "15" for IEP - "16" for NLG - "17" for EUR - "18" for KRW - "19" for TWD - "20" for SGD - "21" for CNY - "22" for HKD - "23" for NZD - "24" for MYR - "25" for BRL - "26" for PTE - "28" for CLP - "29" for TRY - "30" for ARS - "31" for PEN - "32" for ILS - "33" for CHF - "34" for VEF - "35" for COP - "36" for GTQ - "37" for PLN - "39" for INR - "40" for THB - "41" for IDR - "42" for CZK - "43" for RON - "44" for HUF - "45" for RUB - "46" for AED - "47" for BGN - "48" for HRK - "49" for MXN - "50" for NGN - "51" for EGP ',
        ),
        'defaultCreativeSizeId?': type('string').describe(
          'Default placement dimensions for this account.',
        ),
        'description?': type('string').describe('Description of this account.'),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#account".',
        ),
        'locale?': type('string').describe(
          'Locale of this account. Acceptable values are: - "cs" (Czech) - "de" (German) - "en" (English) - "en-GB" (English United Kingdom) - "es" (Spanish) - "fr" (French) - "it" (Italian) - "ja" (Japanese) - "ko" (Korean) - "pl" (Polish) - "pt-BR" (Portuguese Brazil) - "ru" (Russian) - "sv" (Swedish) - "tr" (Turkish) - "zh-CN" (Chinese Simplified) - "zh-TW" (Chinese Traditional) ',
        ),
        'maximumImageSize?': type('string').describe(
          'Maximum image size allowed for this account, in kilobytes. Value must be greater than or equal to 1.',
        ),
        'name?': type('string').describe(
          'Name of this account. This is a required field, and must be less than 128 characters long and be globally unique.',
        ),
        'nielsenOcrEnabled?': type('boolean').describe(
          'Whether campaigns created in this account will be enabled for Nielsen OCR reach ratings by default.',
        ),
        'reportsConfiguration?': ReportsConfigurationSchema.describe(
          'Reporting configuration of this account.',
        ),
        'shareReportsWithTwitter?': type('boolean').describe(
          'Share Path to Conversion reports with Twitter.',
        ),
        'teaserSizeLimit?': type('string').describe(
          'File size limit in kilobytes of Rich Media teaser creatives. Acceptable values are 1 to 10240, inclusive.',
        ),
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdAccountsId: t.procedure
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
        profileId: 'string',
        id: 'string',
      }),
    )
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdAds: t.procedure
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
        profileId: 'string',
        'active?': 'boolean',
        'advertiserId?': 'string',
        'archived?': 'boolean',
        'audienceSegmentIds?': 'string[]',
        'campaignIds?': 'string[]',
        'compatibility?':
          "'DISPLAY' | 'DISPLAY_INTERSTITIAL' | 'APP' | 'APP_INTERSTITIAL' | 'IN_STREAM_VIDEO' | 'IN_STREAM_AUDIO'",
        'creativeIds?': 'string[]',
        'creativeOptimizationConfigurationIds?': 'string[]',
        'dynamicClickTracker?': 'boolean',
        'ids?': 'string[]',
        'landingPageIds?': 'string[]',
        'maxResults?': 'number.integer >= 0 & number.integer <= 1000',
        'overriddenEventTagId?': 'string',
        'pageToken?': 'string',
        'placementIds?': 'string[]',
        'remarketingListIds?': 'string[]',
        'searchString?': 'string',
        'sizeIds?': 'string[]',
        'sortField?': "'ID' | 'NAME'",
        'sortOrder?': "'ASCENDING' | 'DESCENDING'",
        'sslCompliant?': 'boolean',
        'sslRequired?': 'boolean',
        'type?': type(
          "'AD_SERVING_STANDARD_AD' | 'AD_SERVING_DEFAULT_AD' | 'AD_SERVING_CLICK_TRACKER' | 'AD_SERVING_TRACKING' | 'AD_SERVING_BRAND_SAFE_AD'",
        ).array(),
      }),
    )
    .output(AdsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdAds: t.procedure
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
        profileId: 'string',
        'accountId?': type('string').describe(
          'Account ID of this ad. This is a read-only field that can be left blank.',
        ),
        'active?': type('boolean').describe(
          'Whether this ad is active. When true, archived must be false.',
        ),
        'advertiserId?': type('string').describe(
          'Advertiser ID of this ad. This is a required field on insertion.',
        ),
        'advertiserIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
        ),
        'archived?': type('boolean').describe(
          'Whether this ad is archived. When true, active must be false.',
        ),
        'audienceSegmentId?': type('string').describe(
          'Audience segment ID that is being targeted for this ad. Applicable when type is AD_SERVING_STANDARD_AD.',
        ),
        'campaignId?': type('string').describe(
          'Campaign ID of this ad. This is a required field on insertion.',
        ),
        'campaignIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the campaign. This is a read-only, auto-generated field.',
        ),
        'clickThroughUrl?': ClickThroughUrlSchema.describe(
          'Click-through URL for this ad. This is a required field on insertion. Applicable when type is AD_SERVING_CLICK_TRACKER.',
        ),
        'clickThroughUrlSuffixProperties?': ClickThroughUrlSuffixPropertiesSchema.describe(
          'Click-through URL suffix properties for this ad. Applies to the URL in the ad or (if overriding ad properties) the URL in the creative.',
        ),
        'comments?': type('string').describe('Comments for this ad.'),
        'compatibility?': type(
          "'DISPLAY' | 'DISPLAY_INTERSTITIAL' | 'APP' | 'APP_INTERSTITIAL' | 'IN_STREAM_VIDEO' | 'IN_STREAM_AUDIO'",
        ).describe(
          'Compatibility of this ad. Applicable when type is AD_SERVING_DEFAULT_AD. DISPLAY and DISPLAY_INTERSTITIAL refer to either rendering on desktop or on mobile devices or in mobile apps for regular or interstitial ads, respectively. APP and APP_INTERSTITIAL are only used for existing default ads. New mobile placements must be assigned DISPLAY or DISPLAY_INTERSTITIAL and default ads created for those placements will be limited to those compatibility types. IN_STREAM_VIDEO refers to rendering in-stream video ads developed with the VAST standard.',
        ),
        'createInfo?': LastModifiedInfoSchema.describe(
          'Information about the creation of this ad. This is a read-only field.',
        ),
        'creativeGroupAssignments?': type(CreativeGroupAssignmentSchema)
          .array()
          .describe(
            'Creative group assignments for this ad. Applicable when type is AD_SERVING_CLICK_TRACKER. Only one assignment per creative group number is allowed for a maximum of two assignments.',
          ),
        'creativeRotation?': CreativeRotationSchema.describe(
          'Creative rotation for this ad. Applicable when type is AD_SERVING_DEFAULT_AD, AD_SERVING_STANDARD_AD, or AD_SERVING_TRACKING. When type is AD_SERVING_DEFAULT_AD, this field should have exactly one creativeAssignment .',
        ),
        'dayPartTargeting?': DayPartTargetingSchema.describe(
          'Time and day targeting information for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
        ),
        'defaultClickThroughEventTagProperties?':
          DefaultClickThroughEventTagPropertiesSchema.describe(
            'Default click-through event tag properties for this ad.',
          ),
        'deliverySchedule?': DeliveryScheduleSchema.describe(
          'Delivery schedule information for this ad. Applicable when type is AD_SERVING_STANDARD_AD or AD_SERVING_TRACKING. This field along with subfields priority and impressionRatio are required on insertion when type is AD_SERVING_STANDARD_AD.',
        ),
        'dynamicClickTracker?': type('boolean').describe(
          'Whether this ad is a dynamic click tracker. Applicable when type is AD_SERVING_CLICK_TRACKER. This is a required field on insert, and is read-only after insert.',
        ),
        'endTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'eventTagOverrides?': type(EventTagOverrideSchema)
          .array()
          .describe('Event tag overrides for this ad.'),
        'geoTargeting?': GeoTargetingSchema.describe(
          'Geographical targeting information for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
        ),
        'id?': type('string').describe('ID of this ad. This is a read-only, auto-generated field.'),
        'idDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of this ad. This is a read-only, auto-generated field.',
        ),
        'keyValueTargetingExpression?': KeyValueTargetingExpressionSchema.describe(
          'Key-value targeting information for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#ad".',
        ),
        'languageTargeting?': LanguageTargetingSchema.describe(
          'Language targeting information for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
        ),
        'lastModifiedInfo?': LastModifiedInfoSchema.describe(
          'Information about the most recent modification of this ad. This is a read-only field.',
        ),
        'name?': type('string').describe(
          'Name of this ad. This is a required field and must be less than 256 characters long.',
        ),
        'placementAssignments?': type(PlacementAssignmentSchema)
          .array()
          .describe('Placement assignments for this ad.'),
        'remarketingListExpression?': ListTargetingExpressionSchema.describe(
          'Remarketing list targeting expression for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
        ),
        'size?': SizeSchema.describe(
          'Size of this ad. Applicable when type is AD_SERVING_DEFAULT_AD.',
        ),
        'sslCompliant?': type('boolean').describe(
          'Whether this ad is ssl compliant. This is a read-only field that is auto-generated when the ad is inserted or updated.',
        ),
        'sslRequired?': type('boolean').describe(
          'Whether this ad requires ssl. This is a read-only field that is auto-generated when the ad is inserted or updated.',
        ),
        'startTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'subaccountId?': type('string').describe(
          'Subaccount ID of this ad. This is a read-only field that can be left blank.',
        ),
        'targetingTemplateId?': type('string').describe(
          'Targeting template ID, used to apply preconfigured targeting information to this ad. This cannot be set while any of dayPartTargeting, geoTargeting, keyValueTargetingExpression, languageTargeting, remarketingListExpression, or technologyTargeting are set. Applicable when type is AD_SERVING_STANDARD_AD.',
        ),
        'technologyTargeting?': TechnologyTargetingSchema.describe(
          'Technology platform targeting information for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
        ),
        'type?': type(
          "'AD_SERVING_STANDARD_AD' | 'AD_SERVING_DEFAULT_AD' | 'AD_SERVING_CLICK_TRACKER' | 'AD_SERVING_TRACKING' | 'AD_SERVING_BRAND_SAFE_AD'",
        ).describe(
          'Type of ad. This is a required field on insertion. Note that default ads ( AD_SERVING_DEFAULT_AD) cannot be created directly (see Creative resource).',
        ),
      }),
    )
    .output(AdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdAds: t.procedure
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
        profileId: 'string',
        'accountId?': type('string').describe(
          'Account ID of this ad. This is a read-only field that can be left blank.',
        ),
        'active?': type('boolean').describe(
          'Whether this ad is active. When true, archived must be false.',
        ),
        'advertiserId?': type('string').describe(
          'Advertiser ID of this ad. This is a required field on insertion.',
        ),
        'advertiserIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
        ),
        'archived?': type('boolean').describe(
          'Whether this ad is archived. When true, active must be false.',
        ),
        'audienceSegmentId?': type('string').describe(
          'Audience segment ID that is being targeted for this ad. Applicable when type is AD_SERVING_STANDARD_AD.',
        ),
        'campaignId?': type('string').describe(
          'Campaign ID of this ad. This is a required field on insertion.',
        ),
        'campaignIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the campaign. This is a read-only, auto-generated field.',
        ),
        'clickThroughUrl?': ClickThroughUrlSchema.describe(
          'Click-through URL for this ad. This is a required field on insertion. Applicable when type is AD_SERVING_CLICK_TRACKER.',
        ),
        'clickThroughUrlSuffixProperties?': ClickThroughUrlSuffixPropertiesSchema.describe(
          'Click-through URL suffix properties for this ad. Applies to the URL in the ad or (if overriding ad properties) the URL in the creative.',
        ),
        'comments?': type('string').describe('Comments for this ad.'),
        'compatibility?': type(
          "'DISPLAY' | 'DISPLAY_INTERSTITIAL' | 'APP' | 'APP_INTERSTITIAL' | 'IN_STREAM_VIDEO' | 'IN_STREAM_AUDIO'",
        ).describe(
          'Compatibility of this ad. Applicable when type is AD_SERVING_DEFAULT_AD. DISPLAY and DISPLAY_INTERSTITIAL refer to either rendering on desktop or on mobile devices or in mobile apps for regular or interstitial ads, respectively. APP and APP_INTERSTITIAL are only used for existing default ads. New mobile placements must be assigned DISPLAY or DISPLAY_INTERSTITIAL and default ads created for those placements will be limited to those compatibility types. IN_STREAM_VIDEO refers to rendering in-stream video ads developed with the VAST standard.',
        ),
        'createInfo?': LastModifiedInfoSchema.describe(
          'Information about the creation of this ad. This is a read-only field.',
        ),
        'creativeGroupAssignments?': type(CreativeGroupAssignmentSchema)
          .array()
          .describe(
            'Creative group assignments for this ad. Applicable when type is AD_SERVING_CLICK_TRACKER. Only one assignment per creative group number is allowed for a maximum of two assignments.',
          ),
        'creativeRotation?': CreativeRotationSchema.describe(
          'Creative rotation for this ad. Applicable when type is AD_SERVING_DEFAULT_AD, AD_SERVING_STANDARD_AD, or AD_SERVING_TRACKING. When type is AD_SERVING_DEFAULT_AD, this field should have exactly one creativeAssignment .',
        ),
        'dayPartTargeting?': DayPartTargetingSchema.describe(
          'Time and day targeting information for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
        ),
        'defaultClickThroughEventTagProperties?':
          DefaultClickThroughEventTagPropertiesSchema.describe(
            'Default click-through event tag properties for this ad.',
          ),
        'deliverySchedule?': DeliveryScheduleSchema.describe(
          'Delivery schedule information for this ad. Applicable when type is AD_SERVING_STANDARD_AD or AD_SERVING_TRACKING. This field along with subfields priority and impressionRatio are required on insertion when type is AD_SERVING_STANDARD_AD.',
        ),
        'dynamicClickTracker?': type('boolean').describe(
          'Whether this ad is a dynamic click tracker. Applicable when type is AD_SERVING_CLICK_TRACKER. This is a required field on insert, and is read-only after insert.',
        ),
        'endTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'eventTagOverrides?': type(EventTagOverrideSchema)
          .array()
          .describe('Event tag overrides for this ad.'),
        'geoTargeting?': GeoTargetingSchema.describe(
          'Geographical targeting information for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
        ),
        'id?': type('string').describe('ID of this ad. This is a read-only, auto-generated field.'),
        'idDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of this ad. This is a read-only, auto-generated field.',
        ),
        'keyValueTargetingExpression?': KeyValueTargetingExpressionSchema.describe(
          'Key-value targeting information for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#ad".',
        ),
        'languageTargeting?': LanguageTargetingSchema.describe(
          'Language targeting information for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
        ),
        'lastModifiedInfo?': LastModifiedInfoSchema.describe(
          'Information about the most recent modification of this ad. This is a read-only field.',
        ),
        'name?': type('string').describe(
          'Name of this ad. This is a required field and must be less than 256 characters long.',
        ),
        'placementAssignments?': type(PlacementAssignmentSchema)
          .array()
          .describe('Placement assignments for this ad.'),
        'remarketingListExpression?': ListTargetingExpressionSchema.describe(
          'Remarketing list targeting expression for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
        ),
        'size?': SizeSchema.describe(
          'Size of this ad. Applicable when type is AD_SERVING_DEFAULT_AD.',
        ),
        'sslCompliant?': type('boolean').describe(
          'Whether this ad is ssl compliant. This is a read-only field that is auto-generated when the ad is inserted or updated.',
        ),
        'sslRequired?': type('boolean').describe(
          'Whether this ad requires ssl. This is a read-only field that is auto-generated when the ad is inserted or updated.',
        ),
        'startTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'subaccountId?': type('string').describe(
          'Subaccount ID of this ad. This is a read-only field that can be left blank.',
        ),
        'targetingTemplateId?': type('string').describe(
          'Targeting template ID, used to apply preconfigured targeting information to this ad. This cannot be set while any of dayPartTargeting, geoTargeting, keyValueTargetingExpression, languageTargeting, remarketingListExpression, or technologyTargeting are set. Applicable when type is AD_SERVING_STANDARD_AD.',
        ),
        'technologyTargeting?': TechnologyTargetingSchema.describe(
          'Technology platform targeting information for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
        ),
        'type?': type(
          "'AD_SERVING_STANDARD_AD' | 'AD_SERVING_DEFAULT_AD' | 'AD_SERVING_CLICK_TRACKER' | 'AD_SERVING_TRACKING' | 'AD_SERVING_BRAND_SAFE_AD'",
        ).describe(
          'Type of ad. This is a required field on insertion. Note that default ads ( AD_SERVING_DEFAULT_AD) cannot be created directly (see Creative resource).',
        ),
      }),
    )
    .output(AdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdAds: t.procedure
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
        profileId: 'string',
        id: 'string',
        'accountId?': type('string').describe(
          'Account ID of this ad. This is a read-only field that can be left blank.',
        ),
        'active?': type('boolean').describe(
          'Whether this ad is active. When true, archived must be false.',
        ),
        'advertiserId?': type('string').describe(
          'Advertiser ID of this ad. This is a required field on insertion.',
        ),
        'advertiserIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
        ),
        'archived?': type('boolean').describe(
          'Whether this ad is archived. When true, active must be false.',
        ),
        'audienceSegmentId?': type('string').describe(
          'Audience segment ID that is being targeted for this ad. Applicable when type is AD_SERVING_STANDARD_AD.',
        ),
        'campaignId?': type('string').describe(
          'Campaign ID of this ad. This is a required field on insertion.',
        ),
        'campaignIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the campaign. This is a read-only, auto-generated field.',
        ),
        'clickThroughUrl?': ClickThroughUrlSchema.describe(
          'Click-through URL for this ad. This is a required field on insertion. Applicable when type is AD_SERVING_CLICK_TRACKER.',
        ),
        'clickThroughUrlSuffixProperties?': ClickThroughUrlSuffixPropertiesSchema.describe(
          'Click-through URL suffix properties for this ad. Applies to the URL in the ad or (if overriding ad properties) the URL in the creative.',
        ),
        'comments?': type('string').describe('Comments for this ad.'),
        'compatibility?': type(
          "'DISPLAY' | 'DISPLAY_INTERSTITIAL' | 'APP' | 'APP_INTERSTITIAL' | 'IN_STREAM_VIDEO' | 'IN_STREAM_AUDIO'",
        ).describe(
          'Compatibility of this ad. Applicable when type is AD_SERVING_DEFAULT_AD. DISPLAY and DISPLAY_INTERSTITIAL refer to either rendering on desktop or on mobile devices or in mobile apps for regular or interstitial ads, respectively. APP and APP_INTERSTITIAL are only used for existing default ads. New mobile placements must be assigned DISPLAY or DISPLAY_INTERSTITIAL and default ads created for those placements will be limited to those compatibility types. IN_STREAM_VIDEO refers to rendering in-stream video ads developed with the VAST standard.',
        ),
        'createInfo?': LastModifiedInfoSchema.describe(
          'Information about the creation of this ad. This is a read-only field.',
        ),
        'creativeGroupAssignments?': type(CreativeGroupAssignmentSchema)
          .array()
          .describe(
            'Creative group assignments for this ad. Applicable when type is AD_SERVING_CLICK_TRACKER. Only one assignment per creative group number is allowed for a maximum of two assignments.',
          ),
        'creativeRotation?': CreativeRotationSchema.describe(
          'Creative rotation for this ad. Applicable when type is AD_SERVING_DEFAULT_AD, AD_SERVING_STANDARD_AD, or AD_SERVING_TRACKING. When type is AD_SERVING_DEFAULT_AD, this field should have exactly one creativeAssignment .',
        ),
        'dayPartTargeting?': DayPartTargetingSchema.describe(
          'Time and day targeting information for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
        ),
        'defaultClickThroughEventTagProperties?':
          DefaultClickThroughEventTagPropertiesSchema.describe(
            'Default click-through event tag properties for this ad.',
          ),
        'deliverySchedule?': DeliveryScheduleSchema.describe(
          'Delivery schedule information for this ad. Applicable when type is AD_SERVING_STANDARD_AD or AD_SERVING_TRACKING. This field along with subfields priority and impressionRatio are required on insertion when type is AD_SERVING_STANDARD_AD.',
        ),
        'dynamicClickTracker?': type('boolean').describe(
          'Whether this ad is a dynamic click tracker. Applicable when type is AD_SERVING_CLICK_TRACKER. This is a required field on insert, and is read-only after insert.',
        ),
        'endTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'eventTagOverrides?': type(EventTagOverrideSchema)
          .array()
          .describe('Event tag overrides for this ad.'),
        'geoTargeting?': GeoTargetingSchema.describe(
          'Geographical targeting information for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
        ),
        'idDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of this ad. This is a read-only, auto-generated field.',
        ),
        'keyValueTargetingExpression?': KeyValueTargetingExpressionSchema.describe(
          'Key-value targeting information for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#ad".',
        ),
        'languageTargeting?': LanguageTargetingSchema.describe(
          'Language targeting information for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
        ),
        'lastModifiedInfo?': LastModifiedInfoSchema.describe(
          'Information about the most recent modification of this ad. This is a read-only field.',
        ),
        'name?': type('string').describe(
          'Name of this ad. This is a required field and must be less than 256 characters long.',
        ),
        'placementAssignments?': type(PlacementAssignmentSchema)
          .array()
          .describe('Placement assignments for this ad.'),
        'remarketingListExpression?': ListTargetingExpressionSchema.describe(
          'Remarketing list targeting expression for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
        ),
        'size?': SizeSchema.describe(
          'Size of this ad. Applicable when type is AD_SERVING_DEFAULT_AD.',
        ),
        'sslCompliant?': type('boolean').describe(
          'Whether this ad is ssl compliant. This is a read-only field that is auto-generated when the ad is inserted or updated.',
        ),
        'sslRequired?': type('boolean').describe(
          'Whether this ad requires ssl. This is a read-only field that is auto-generated when the ad is inserted or updated.',
        ),
        'startTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'subaccountId?': type('string').describe(
          'Subaccount ID of this ad. This is a read-only field that can be left blank.',
        ),
        'targetingTemplateId?': type('string').describe(
          'Targeting template ID, used to apply preconfigured targeting information to this ad. This cannot be set while any of dayPartTargeting, geoTargeting, keyValueTargetingExpression, languageTargeting, remarketingListExpression, or technologyTargeting are set. Applicable when type is AD_SERVING_STANDARD_AD.',
        ),
        'technologyTargeting?': TechnologyTargetingSchema.describe(
          'Technology platform targeting information for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
        ),
        'type?': type(
          "'AD_SERVING_STANDARD_AD' | 'AD_SERVING_DEFAULT_AD' | 'AD_SERVING_CLICK_TRACKER' | 'AD_SERVING_TRACKING' | 'AD_SERVING_BRAND_SAFE_AD'",
        ).describe(
          'Type of ad. This is a required field on insertion. Note that default ads ( AD_SERVING_DEFAULT_AD) cannot be created directly (see Creative resource).',
        ),
      }),
    )
    .output(AdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdAdsId: t.procedure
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
        profileId: 'string',
        id: 'string',
      }),
    )
    .output(AdSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdAdvertiserGroups: t.procedure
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
        profileId: 'string',
        'ids?': 'string[]',
        'maxResults?': 'number.integer >= 0 & number.integer <= 1000',
        'pageToken?': 'string',
        'searchString?': 'string',
        'sortField?': "'ID' | 'NAME'",
        'sortOrder?': "'ASCENDING' | 'DESCENDING'",
      }),
    )
    .output(AdvertiserGroupsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdAdvertiserGroups: t.procedure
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
        profileId: 'string',
        'accountId?': type('string').describe(
          'Account ID of this advertiser group. This is a read-only field that can be left blank.',
        ),
        'id?': type('string').describe(
          'ID of this advertiser group. This is a read-only, auto-generated field.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#advertiserGroup".',
        ),
        'name?': type('string').describe(
          'Name of this advertiser group. This is a required field and must be less than 256 characters long and unique among advertiser groups of the same account.',
        ),
      }),
    )
    .output(AdvertiserGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdAdvertiserGroups: t.procedure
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
        profileId: 'string',
        'accountId?': type('string').describe(
          'Account ID of this advertiser group. This is a read-only field that can be left blank.',
        ),
        'id?': type('string').describe(
          'ID of this advertiser group. This is a read-only, auto-generated field.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#advertiserGroup".',
        ),
        'name?': type('string').describe(
          'Name of this advertiser group. This is a required field and must be less than 256 characters long and unique among advertiser groups of the same account.',
        ),
      }),
    )
    .output(AdvertiserGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdAdvertiserGroups: t.procedure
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
        profileId: 'string',
        id: 'string',
        'accountId?': type('string').describe(
          'Account ID of this advertiser group. This is a read-only field that can be left blank.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#advertiserGroup".',
        ),
        'name?': type('string').describe(
          'Name of this advertiser group. This is a required field and must be less than 256 characters long and unique among advertiser groups of the same account.',
        ),
      }),
    )
    .output(AdvertiserGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdAdvertiserGroupsId: t.procedure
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
        profileId: 'string',
        id: 'string',
      }),
    )
    .output(AdvertiserGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserprofilesProfileIdAdvertiserGroupsId: t.procedure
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
        profileId: 'string',
        id: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdAdvertiserLandingPages: t.procedure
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
        profileId: 'string',
        'advertiserIds?': 'string[]',
        'archived?': 'boolean',
        'campaignIds?': 'string[]',
        'ids?': 'string[]',
        'maxResults?': 'number.integer >= 0 & number.integer <= 1000',
        'pageToken?': 'string',
        'searchString?': 'string',
        'sortField?': "'ID' | 'NAME'",
        'sortOrder?': "'ASCENDING' | 'DESCENDING'",
        'subaccountId?': 'string',
      }),
    )
    .output(AdvertiserLandingPagesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdAdvertiserLandingPages: t.procedure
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
        profileId: 'string',
        'advertiserId?': type('string').describe(
          'Advertiser ID of this landing page. This is a required field.',
        ),
        'archived?': type('boolean').describe('Whether this landing page has been archived.'),
        'deepLinks?': type(DeepLinkSchema)
          .array()
          .describe('Links that will direct the user to a mobile app, if installed.'),
        'id?': type('string').describe(
          'ID of this landing page. This is a read-only, auto-generated field.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#landingPage".',
        ),
        'name?': type('string').describe(
          'Name of this landing page. This is a required field. It must be less than 256 characters long.',
        ),
        'url?': type('string').describe('URL of this landing page. This is a required field.'),
      }),
    )
    .output(LandingPageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdAdvertiserLandingPages: t.procedure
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
        profileId: 'string',
        'advertiserId?': type('string').describe(
          'Advertiser ID of this landing page. This is a required field.',
        ),
        'archived?': type('boolean').describe('Whether this landing page has been archived.'),
        'deepLinks?': type(DeepLinkSchema)
          .array()
          .describe('Links that will direct the user to a mobile app, if installed.'),
        'id?': type('string').describe(
          'ID of this landing page. This is a read-only, auto-generated field.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#landingPage".',
        ),
        'name?': type('string').describe(
          'Name of this landing page. This is a required field. It must be less than 256 characters long.',
        ),
        'url?': type('string').describe('URL of this landing page. This is a required field.'),
      }),
    )
    .output(LandingPageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdAdvertiserLandingPages: t.procedure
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
        profileId: 'string',
        id: 'string',
        'advertiserId?': type('string').describe(
          'Advertiser ID of this landing page. This is a required field.',
        ),
        'archived?': type('boolean').describe('Whether this landing page has been archived.'),
        'deepLinks?': type(DeepLinkSchema)
          .array()
          .describe('Links that will direct the user to a mobile app, if installed.'),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#landingPage".',
        ),
        'name?': type('string').describe(
          'Name of this landing page. This is a required field. It must be less than 256 characters long.',
        ),
        'url?': type('string').describe('URL of this landing page. This is a required field.'),
      }),
    )
    .output(LandingPageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdAdvertiserLandingPagesId: t.procedure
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
        profileId: 'string',
        id: 'string',
      }),
    )
    .output(LandingPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdAdvertisers: t.procedure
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
        profileId: 'string',
        'advertiserGroupIds?': 'string[]',
        'floodlightConfigurationIds?': 'string[]',
        'ids?': 'string[]',
        'includeAdvertisersWithoutGroupsOnly?': 'boolean',
        'maxResults?': 'number.integer >= 0 & number.integer <= 1000',
        'onlyParent?': 'boolean',
        'pageToken?': 'string',
        'searchString?': 'string',
        'sortField?': "'ID' | 'NAME'",
        'sortOrder?': "'ASCENDING' | 'DESCENDING'",
        'status?': "'APPROVED' | 'ON_HOLD'",
        'subaccountId?': 'string',
      }),
    )
    .output(AdvertisersListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdAdvertisers: t.procedure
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
        profileId: 'string',
        'accountId?': type('string').describe(
          'Account ID of this advertiser.This is a read-only field that can be left blank.',
        ),
        'advertiserGroupId?': type('string').describe(
          'ID of the advertiser group this advertiser belongs to. You can group advertisers for reporting purposes, allowing you to see aggregated information for all advertisers in each group.',
        ),
        'clickThroughUrlSuffix?': type('string').describe(
          'Suffix added to click-through URL of ad creative associations under this advertiser. Must be less than 129 characters long.',
        ),
        'defaultClickThroughEventTagId?': type('string').describe(
          "ID of the click-through event tag to apply by default to the landing pages of this advertiser's campaigns.",
        ),
        'defaultEmail?': type('string').describe(
          'Default email address used in sender field for tag emails.',
        ),
        'floodlightConfigurationId?': type('string').describe(
          "Floodlight configuration ID of this advertiser. The floodlight configuration ID will be created automatically, so on insert this field should be left blank. This field can be set to another advertiser's floodlight configuration ID in order to share that advertiser's floodlight configuration with this advertiser, so long as: - This advertiser's original floodlight configuration is not already associated with floodlight activities or floodlight activity groups. - This advertiser's original floodlight configuration is not already shared with another advertiser. ",
        ),
        'floodlightConfigurationIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the floodlight configuration. This is a read-only, auto-generated field.',
        ),
        'id?': type('string').describe(
          'ID of this advertiser. This is a read-only, auto-generated field.',
        ),
        'idDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of this advertiser. This is a read-only, auto-generated field.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#advertiser".',
        ),
        'name?': type('string').describe(
          'Name of this advertiser. This is a required field and must be less than 256 characters long and unique among advertisers of the same account.',
        ),
        'originalFloodlightConfigurationId?': type('string').describe(
          "Original floodlight configuration before any sharing occurred. Set the floodlightConfigurationId of this advertiser to originalFloodlightConfigurationId to unshare the advertiser's current floodlight configuration. You cannot unshare an advertiser's floodlight configuration if the shared configuration has activities associated with any campaign or placement.",
        ),
        'status?': type("'APPROVED' | 'ON_HOLD'").describe('Status of this advertiser.'),
        'subaccountId?': type('string').describe(
          'Subaccount ID of this advertiser.This is a read-only field that can be left blank.',
        ),
        'suspended?': type('boolean').describe('Suspension status of this advertiser.'),
      }),
    )
    .output(AdvertiserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdAdvertisers: t.procedure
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
        profileId: 'string',
        'accountId?': type('string').describe(
          'Account ID of this advertiser.This is a read-only field that can be left blank.',
        ),
        'advertiserGroupId?': type('string').describe(
          'ID of the advertiser group this advertiser belongs to. You can group advertisers for reporting purposes, allowing you to see aggregated information for all advertisers in each group.',
        ),
        'clickThroughUrlSuffix?': type('string').describe(
          'Suffix added to click-through URL of ad creative associations under this advertiser. Must be less than 129 characters long.',
        ),
        'defaultClickThroughEventTagId?': type('string').describe(
          "ID of the click-through event tag to apply by default to the landing pages of this advertiser's campaigns.",
        ),
        'defaultEmail?': type('string').describe(
          'Default email address used in sender field for tag emails.',
        ),
        'floodlightConfigurationId?': type('string').describe(
          "Floodlight configuration ID of this advertiser. The floodlight configuration ID will be created automatically, so on insert this field should be left blank. This field can be set to another advertiser's floodlight configuration ID in order to share that advertiser's floodlight configuration with this advertiser, so long as: - This advertiser's original floodlight configuration is not already associated with floodlight activities or floodlight activity groups. - This advertiser's original floodlight configuration is not already shared with another advertiser. ",
        ),
        'floodlightConfigurationIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the floodlight configuration. This is a read-only, auto-generated field.',
        ),
        'id?': type('string').describe(
          'ID of this advertiser. This is a read-only, auto-generated field.',
        ),
        'idDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of this advertiser. This is a read-only, auto-generated field.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#advertiser".',
        ),
        'name?': type('string').describe(
          'Name of this advertiser. This is a required field and must be less than 256 characters long and unique among advertisers of the same account.',
        ),
        'originalFloodlightConfigurationId?': type('string').describe(
          "Original floodlight configuration before any sharing occurred. Set the floodlightConfigurationId of this advertiser to originalFloodlightConfigurationId to unshare the advertiser's current floodlight configuration. You cannot unshare an advertiser's floodlight configuration if the shared configuration has activities associated with any campaign or placement.",
        ),
        'status?': type("'APPROVED' | 'ON_HOLD'").describe('Status of this advertiser.'),
        'subaccountId?': type('string').describe(
          'Subaccount ID of this advertiser.This is a read-only field that can be left blank.',
        ),
        'suspended?': type('boolean').describe('Suspension status of this advertiser.'),
      }),
    )
    .output(AdvertiserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdAdvertisers: t.procedure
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
        profileId: 'string',
        id: 'string',
        'accountId?': type('string').describe(
          'Account ID of this advertiser.This is a read-only field that can be left blank.',
        ),
        'advertiserGroupId?': type('string').describe(
          'ID of the advertiser group this advertiser belongs to. You can group advertisers for reporting purposes, allowing you to see aggregated information for all advertisers in each group.',
        ),
        'clickThroughUrlSuffix?': type('string').describe(
          'Suffix added to click-through URL of ad creative associations under this advertiser. Must be less than 129 characters long.',
        ),
        'defaultClickThroughEventTagId?': type('string').describe(
          "ID of the click-through event tag to apply by default to the landing pages of this advertiser's campaigns.",
        ),
        'defaultEmail?': type('string').describe(
          'Default email address used in sender field for tag emails.',
        ),
        'floodlightConfigurationId?': type('string').describe(
          "Floodlight configuration ID of this advertiser. The floodlight configuration ID will be created automatically, so on insert this field should be left blank. This field can be set to another advertiser's floodlight configuration ID in order to share that advertiser's floodlight configuration with this advertiser, so long as: - This advertiser's original floodlight configuration is not already associated with floodlight activities or floodlight activity groups. - This advertiser's original floodlight configuration is not already shared with another advertiser. ",
        ),
        'floodlightConfigurationIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the floodlight configuration. This is a read-only, auto-generated field.',
        ),
        'idDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of this advertiser. This is a read-only, auto-generated field.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#advertiser".',
        ),
        'name?': type('string').describe(
          'Name of this advertiser. This is a required field and must be less than 256 characters long and unique among advertisers of the same account.',
        ),
        'originalFloodlightConfigurationId?': type('string').describe(
          "Original floodlight configuration before any sharing occurred. Set the floodlightConfigurationId of this advertiser to originalFloodlightConfigurationId to unshare the advertiser's current floodlight configuration. You cannot unshare an advertiser's floodlight configuration if the shared configuration has activities associated with any campaign or placement.",
        ),
        'status?': type("'APPROVED' | 'ON_HOLD'").describe('Status of this advertiser.'),
        'subaccountId?': type('string').describe(
          'Subaccount ID of this advertiser.This is a read-only field that can be left blank.',
        ),
        'suspended?': type('boolean').describe('Suspension status of this advertiser.'),
      }),
    )
    .output(AdvertiserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdAdvertisersId: t.procedure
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
        profileId: 'string',
        id: 'string',
      }),
    )
    .output(AdvertiserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdBrowsers: t.procedure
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
        profileId: 'string',
      }),
    )
    .output(BrowsersListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdCampaigns: t.procedure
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
        profileId: 'string',
        'advertiserGroupIds?': 'string[]',
        'advertiserIds?': 'string[]',
        'archived?': 'boolean',
        'atLeastOneOptimizationActivity?': 'boolean',
        'excludedIds?': 'string[]',
        'ids?': 'string[]',
        'maxResults?': 'number.integer >= 0 & number.integer <= 1000',
        'overriddenEventTagId?': 'string',
        'pageToken?': 'string',
        'searchString?': 'string',
        'sortField?': "'ID' | 'NAME'",
        'sortOrder?': "'ASCENDING' | 'DESCENDING'",
        'subaccountId?': 'string',
      }),
    )
    .output(CampaignsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdCampaigns: t.procedure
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
        profileId: 'string',
        'accountId?': type('string').describe(
          'Account ID of this campaign. This is a read-only field that can be left blank.',
        ),
        'adBlockingConfiguration?': AdBlockingConfigurationSchema.describe(
          'Ad blocking settings for this campaign.',
        ),
        'additionalCreativeOptimizationConfigurations?': type(
          CreativeOptimizationConfigurationSchema,
        )
          .array()
          .describe('Additional creative optimization configurations for the campaign.'),
        'advertiserGroupId?': type('string').describe(
          'Advertiser group ID of the associated advertiser.',
        ),
        'advertiserId?': type('string').describe(
          'Advertiser ID of this campaign. This is a required field.',
        ),
        'advertiserIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the advertiser ID of this campaign. This is a read-only, auto-generated field.',
        ),
        'archived?': type('boolean').describe('Whether this campaign has been archived.'),
        'audienceSegmentGroups?': type(AudienceSegmentGroupSchema)
          .array()
          .describe(
            'Audience segment groups assigned to this campaign. Cannot have more than 300 segment groups.',
          ),
        'billingInvoiceCode?': type('string').describe(
          'Billing invoice code included in the Campaign Manager client billing invoices associated with the campaign.',
        ),
        'clickThroughUrlSuffixProperties?': ClickThroughUrlSuffixPropertiesSchema.describe(
          'Click-through URL suffix override properties for this campaign.',
        ),
        'comment?': type('string').describe(
          'Arbitrary comments about this campaign. Must be less than 256 characters long.',
        ),
        'createInfo?': LastModifiedInfoSchema.describe(
          'Information about the creation of this campaign. This is a read-only field.',
        ),
        'creativeGroupIds?': type('string[]').describe(
          'List of creative group IDs that are assigned to the campaign.',
        ),
        'creativeOptimizationConfiguration?': CreativeOptimizationConfigurationSchema.describe(
          'Creative optimization configuration for the campaign.',
        ),
        'defaultClickThroughEventTagProperties?':
          DefaultClickThroughEventTagPropertiesSchema.describe(
            'Click-through event tag ID override properties for this campaign.',
          ),
        'defaultLandingPageId?': type('string').describe(
          'The default landing page ID for this campaign.',
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'eventTagOverrides?': type(EventTagOverrideSchema)
          .array()
          .describe('Overrides that can be used to activate or deactivate advertiser event tags.'),
        'externalId?': type('string').describe('External ID for this campaign.'),
        'id?': type('string').describe(
          'ID of this campaign. This is a read-only auto-generated field.',
        ),
        'idDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of this campaign. This is a read-only, auto-generated field.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#campaign".',
        ),
        'lastModifiedInfo?': LastModifiedInfoSchema.describe(
          'Information about the most recent modification of this campaign. This is a read-only field.',
        ),
        'name?': type('string').describe(
          'Name of this campaign. This is a required field and must be less than 512 characters long and unique among campaigns of the same advertiser.',
        ),
        'nielsenOcrEnabled?': type('boolean').describe(
          'Whether Nielsen reports are enabled for this campaign.',
        ),
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'subaccountId?': type('string').describe(
          'Subaccount ID of this campaign. This is a read-only field that can be left blank.',
        ),
        'traffickerEmails?': type('string[]').describe('Campaign trafficker contact emails.'),
      }),
    )
    .output(CampaignSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdCampaigns: t.procedure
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
        profileId: 'string',
        'accountId?': type('string').describe(
          'Account ID of this campaign. This is a read-only field that can be left blank.',
        ),
        'adBlockingConfiguration?': AdBlockingConfigurationSchema.describe(
          'Ad blocking settings for this campaign.',
        ),
        'additionalCreativeOptimizationConfigurations?': type(
          CreativeOptimizationConfigurationSchema,
        )
          .array()
          .describe('Additional creative optimization configurations for the campaign.'),
        'advertiserGroupId?': type('string').describe(
          'Advertiser group ID of the associated advertiser.',
        ),
        'advertiserId?': type('string').describe(
          'Advertiser ID of this campaign. This is a required field.',
        ),
        'advertiserIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the advertiser ID of this campaign. This is a read-only, auto-generated field.',
        ),
        'archived?': type('boolean').describe('Whether this campaign has been archived.'),
        'audienceSegmentGroups?': type(AudienceSegmentGroupSchema)
          .array()
          .describe(
            'Audience segment groups assigned to this campaign. Cannot have more than 300 segment groups.',
          ),
        'billingInvoiceCode?': type('string').describe(
          'Billing invoice code included in the Campaign Manager client billing invoices associated with the campaign.',
        ),
        'clickThroughUrlSuffixProperties?': ClickThroughUrlSuffixPropertiesSchema.describe(
          'Click-through URL suffix override properties for this campaign.',
        ),
        'comment?': type('string').describe(
          'Arbitrary comments about this campaign. Must be less than 256 characters long.',
        ),
        'createInfo?': LastModifiedInfoSchema.describe(
          'Information about the creation of this campaign. This is a read-only field.',
        ),
        'creativeGroupIds?': type('string[]').describe(
          'List of creative group IDs that are assigned to the campaign.',
        ),
        'creativeOptimizationConfiguration?': CreativeOptimizationConfigurationSchema.describe(
          'Creative optimization configuration for the campaign.',
        ),
        'defaultClickThroughEventTagProperties?':
          DefaultClickThroughEventTagPropertiesSchema.describe(
            'Click-through event tag ID override properties for this campaign.',
          ),
        'defaultLandingPageId?': type('string').describe(
          'The default landing page ID for this campaign.',
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'eventTagOverrides?': type(EventTagOverrideSchema)
          .array()
          .describe('Overrides that can be used to activate or deactivate advertiser event tags.'),
        'externalId?': type('string').describe('External ID for this campaign.'),
        'id?': type('string').describe(
          'ID of this campaign. This is a read-only auto-generated field.',
        ),
        'idDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of this campaign. This is a read-only, auto-generated field.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#campaign".',
        ),
        'lastModifiedInfo?': LastModifiedInfoSchema.describe(
          'Information about the most recent modification of this campaign. This is a read-only field.',
        ),
        'name?': type('string').describe(
          'Name of this campaign. This is a required field and must be less than 512 characters long and unique among campaigns of the same advertiser.',
        ),
        'nielsenOcrEnabled?': type('boolean').describe(
          'Whether Nielsen reports are enabled for this campaign.',
        ),
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'subaccountId?': type('string').describe(
          'Subaccount ID of this campaign. This is a read-only field that can be left blank.',
        ),
        'traffickerEmails?': type('string[]').describe('Campaign trafficker contact emails.'),
      }),
    )
    .output(CampaignSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdCampaigns: t.procedure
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
        profileId: 'string',
        id: 'string',
        'accountId?': type('string').describe(
          'Account ID of this campaign. This is a read-only field that can be left blank.',
        ),
        'adBlockingConfiguration?': AdBlockingConfigurationSchema.describe(
          'Ad blocking settings for this campaign.',
        ),
        'additionalCreativeOptimizationConfigurations?': type(
          CreativeOptimizationConfigurationSchema,
        )
          .array()
          .describe('Additional creative optimization configurations for the campaign.'),
        'advertiserGroupId?': type('string').describe(
          'Advertiser group ID of the associated advertiser.',
        ),
        'advertiserId?': type('string').describe(
          'Advertiser ID of this campaign. This is a required field.',
        ),
        'advertiserIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the advertiser ID of this campaign. This is a read-only, auto-generated field.',
        ),
        'archived?': type('boolean').describe('Whether this campaign has been archived.'),
        'audienceSegmentGroups?': type(AudienceSegmentGroupSchema)
          .array()
          .describe(
            'Audience segment groups assigned to this campaign. Cannot have more than 300 segment groups.',
          ),
        'billingInvoiceCode?': type('string').describe(
          'Billing invoice code included in the Campaign Manager client billing invoices associated with the campaign.',
        ),
        'clickThroughUrlSuffixProperties?': ClickThroughUrlSuffixPropertiesSchema.describe(
          'Click-through URL suffix override properties for this campaign.',
        ),
        'comment?': type('string').describe(
          'Arbitrary comments about this campaign. Must be less than 256 characters long.',
        ),
        'createInfo?': LastModifiedInfoSchema.describe(
          'Information about the creation of this campaign. This is a read-only field.',
        ),
        'creativeGroupIds?': type('string[]').describe(
          'List of creative group IDs that are assigned to the campaign.',
        ),
        'creativeOptimizationConfiguration?': CreativeOptimizationConfigurationSchema.describe(
          'Creative optimization configuration for the campaign.',
        ),
        'defaultClickThroughEventTagProperties?':
          DefaultClickThroughEventTagPropertiesSchema.describe(
            'Click-through event tag ID override properties for this campaign.',
          ),
        'defaultLandingPageId?': type('string').describe(
          'The default landing page ID for this campaign.',
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'eventTagOverrides?': type(EventTagOverrideSchema)
          .array()
          .describe('Overrides that can be used to activate or deactivate advertiser event tags.'),
        'externalId?': type('string').describe('External ID for this campaign.'),
        'idDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of this campaign. This is a read-only, auto-generated field.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#campaign".',
        ),
        'lastModifiedInfo?': LastModifiedInfoSchema.describe(
          'Information about the most recent modification of this campaign. This is a read-only field.',
        ),
        'name?': type('string').describe(
          'Name of this campaign. This is a required field and must be less than 512 characters long and unique among campaigns of the same advertiser.',
        ),
        'nielsenOcrEnabled?': type('boolean').describe(
          'Whether Nielsen reports are enabled for this campaign.',
        ),
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'subaccountId?': type('string').describe(
          'Subaccount ID of this campaign. This is a read-only field that can be left blank.',
        ),
        'traffickerEmails?': type('string[]').describe('Campaign trafficker contact emails.'),
      }),
    )
    .output(CampaignSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociations: t.procedure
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
        profileId: 'string',
        campaignId: 'string',
        'maxResults?': 'number.integer >= 0 & number.integer <= 1000',
        'pageToken?': 'string',
        'sortOrder?': "'ASCENDING' | 'DESCENDING'",
      }),
    )
    .output(CampaignCreativeAssociationsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociations: t.procedure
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
        profileId: 'string',
        campaignId: 'string',
        'creativeId?': type('string').describe(
          'ID of the creative associated with the campaign. This is a required field.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#campaignCreativeAssociation".',
        ),
      }),
    )
    .output(CampaignCreativeAssociationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdCampaignsId: t.procedure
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
        profileId: 'string',
        id: 'string',
      }),
    )
    .output(CampaignSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdChangeLogs: t.procedure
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
        profileId: 'string',
        'action?': type.enumerated(
          'ACTION_CREATE',
          'ACTION_UPDATE',
          'ACTION_DELETE',
          'ACTION_ENABLE',
          'ACTION_DISABLE',
          'ACTION_ADD',
          'ACTION_REMOVE',
          'ACTION_MARK_AS_DEFAULT',
          'ACTION_ASSOCIATE',
          'ACTION_ASSIGN',
          'ACTION_UNASSIGN',
          'ACTION_SEND',
          'ACTION_LINK',
          'ACTION_UNLINK',
          'ACTION_PUSH',
          'ACTION_EMAIL_TAGS',
          'ACTION_SHARE',
        ),
        'ids?': 'string[]',
        'maxChangeTime?': 'string',
        'maxResults?': 'number.integer >= 0 & number.integer <= 1000',
        'minChangeTime?': 'string',
        'objectIds?': 'string[]',
        'objectType?': type.enumerated(
          'OBJECT_ADVERTISER',
          'OBJECT_FLOODLIGHT_CONFIGURATION',
          'OBJECT_AD',
          'OBJECT_FLOODLIGHT_ACTVITY',
          'OBJECT_CAMPAIGN',
          'OBJECT_FLOODLIGHT_ACTIVITY_GROUP',
          'OBJECT_CREATIVE',
          'OBJECT_PLACEMENT',
          'OBJECT_DFA_SITE',
          'OBJECT_USER_ROLE',
          'OBJECT_USER_PROFILE',
          'OBJECT_ADVERTISER_GROUP',
          'OBJECT_ACCOUNT',
          'OBJECT_SUBACCOUNT',
          'OBJECT_RICHMEDIA_CREATIVE',
          'OBJECT_INSTREAM_CREATIVE',
          'OBJECT_MEDIA_ORDER',
          'OBJECT_CONTENT_CATEGORY',
          'OBJECT_PLACEMENT_STRATEGY',
          'OBJECT_SD_SITE',
          'OBJECT_SIZE',
          'OBJECT_CREATIVE_GROUP',
          'OBJECT_CREATIVE_ASSET',
          'OBJECT_USER_PROFILE_FILTER',
          'OBJECT_LANDING_PAGE',
          'OBJECT_CREATIVE_FIELD',
          'OBJECT_REMARKETING_LIST',
          'OBJECT_PROVIDED_LIST_CLIENT',
          'OBJECT_EVENT_TAG',
          'OBJECT_CREATIVE_BUNDLE',
          'OBJECT_BILLING_ACCOUNT_GROUP',
          'OBJECT_BILLING_FEATURE',
          'OBJECT_RATE_CARD',
          'OBJECT_ACCOUNT_BILLING_FEATURE',
          'OBJECT_BILLING_MINIMUM_FEE',
          'OBJECT_BILLING_PROFILE',
          'OBJECT_PLAYSTORE_LINK',
          'OBJECT_TARGETING_TEMPLATE',
          'OBJECT_SEARCH_LIFT_STUDY',
          'OBJECT_FLOODLIGHT_DV360_LINK',
          'OBJECT_ADVERTISER_CUSTOMER_LINK',
        ),
        'pageToken?': 'string',
        'searchString?': 'string',
        'userProfileIds?': 'string[]',
      }),
    )
    .output(ChangeLogsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdChangeLogsId: t.procedure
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
        profileId: 'string',
        id: 'string',
      }),
    )
    .output(ChangeLogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdCities: t.procedure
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
        profileId: 'string',
        'countryDartIds?': 'string[]',
        'dartIds?': 'string[]',
        'namePrefix?': 'string',
        'regionDartIds?': 'string[]',
      }),
    )
    .output(CitiesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdConnectionTypes: t.procedure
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
        profileId: 'string',
      }),
    )
    .output(ConnectionTypesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdConnectionTypesId: t.procedure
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
        profileId: 'string',
        id: 'string',
      }),
    )
    .output(ConnectionTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdContentCategories: t.procedure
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
        profileId: 'string',
        'ids?': 'string[]',
        'maxResults?': 'number.integer >= 0 & number.integer <= 1000',
        'pageToken?': 'string',
        'searchString?': 'string',
        'sortField?': "'ID' | 'NAME'",
        'sortOrder?': "'ASCENDING' | 'DESCENDING'",
      }),
    )
    .output(ContentCategoriesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdContentCategories: t.procedure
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
        profileId: 'string',
        'accountId?': type('string').describe(
          'Account ID of this content category. This is a read-only field that can be left blank.',
        ),
        'id?': type('string').describe(
          'ID of this content category. This is a read-only, auto-generated field.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#contentCategory".',
        ),
        'name?': type('string').describe(
          'Name of this content category. This is a required field and must be less than 256 characters long and unique among content categories of the same account.',
        ),
      }),
    )
    .output(ContentCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdContentCategories: t.procedure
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
        profileId: 'string',
        'accountId?': type('string').describe(
          'Account ID of this content category. This is a read-only field that can be left blank.',
        ),
        'id?': type('string').describe(
          'ID of this content category. This is a read-only, auto-generated field.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#contentCategory".',
        ),
        'name?': type('string').describe(
          'Name of this content category. This is a required field and must be less than 256 characters long and unique among content categories of the same account.',
        ),
      }),
    )
    .output(ContentCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdContentCategories: t.procedure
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
        profileId: 'string',
        id: 'string',
        'accountId?': type('string').describe(
          'Account ID of this content category. This is a read-only field that can be left blank.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#contentCategory".',
        ),
        'name?': type('string').describe(
          'Name of this content category. This is a required field and must be less than 256 characters long and unique among content categories of the same account.',
        ),
      }),
    )
    .output(ContentCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdContentCategoriesId: t.procedure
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
        profileId: 'string',
        id: 'string',
      }),
    )
    .output(ContentCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserprofilesProfileIdContentCategoriesId: t.procedure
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
        profileId: 'string',
        id: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdConversionsBatchinsert: t.procedure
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
        profileId: 'string',
        'conversions?': type(ConversionSchema)
          .array()
          .describe('The set of conversions to insert.'),
        'encryptionInfo?': EncryptionInfoSchema.describe(
          'Describes how encryptedUserId or encryptedUserIdCandidates[] is encrypted. This is a required field if encryptedUserId or encryptedUserIdCandidates[] is used.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#conversionsBatchInsertRequest".',
        ),
      }),
    )
    .output(ConversionsBatchInsertResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdConversionsBatchupdate: t.procedure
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
        profileId: 'string',
        'conversions?': type(ConversionSchema)
          .array()
          .describe('The set of conversions to update.'),
        'encryptionInfo?': EncryptionInfoSchema.describe(
          'Describes how encryptedUserId is encrypted. This is a required field if encryptedUserId is used.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#conversionsBatchUpdateRequest".',
        ),
      }),
    )
    .output(ConversionsBatchUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdCountries: t.procedure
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
        profileId: 'string',
      }),
    )
    .output(CountriesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdCountriesDartId: t.procedure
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
        profileId: 'string',
        dartId: 'string',
      }),
    )
    .output(CountrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdCreativeAssetsAdvertiserIdCreativeAssets: t.procedure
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
        profileId: 'string',
        advertiserId: 'string',
      }),
    )
    .output(CreativeAssetMetadataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdCreativeFields: t.procedure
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
        profileId: 'string',
        'advertiserIds?': 'string[]',
        'ids?': 'string[]',
        'maxResults?': 'number.integer >= 0 & number.integer <= 1000',
        'pageToken?': 'string',
        'searchString?': 'string',
        'sortField?': "'ID' | 'NAME'",
        'sortOrder?': "'ASCENDING' | 'DESCENDING'",
      }),
    )
    .output(CreativeFieldsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdCreativeFields: t.procedure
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
        profileId: 'string',
        'accountId?': type('string').describe(
          'Account ID of this creative field. This is a read-only field that can be left blank.',
        ),
        'advertiserId?': type('string').describe(
          'Advertiser ID of this creative field. This is a required field on insertion.',
        ),
        'advertiserIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
        ),
        'id?': type('string').describe(
          'ID of this creative field. This is a read-only, auto-generated field.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeField".',
        ),
        'name?': type('string').describe(
          'Name of this creative field. This is a required field and must be less than 256 characters long and unique among creative fields of the same advertiser.',
        ),
        'subaccountId?': type('string').describe(
          'Subaccount ID of this creative field. This is a read-only field that can be left blank.',
        ),
      }),
    )
    .output(CreativeFieldSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdCreativeFields: t.procedure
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
        profileId: 'string',
        'accountId?': type('string').describe(
          'Account ID of this creative field. This is a read-only field that can be left blank.',
        ),
        'advertiserId?': type('string').describe(
          'Advertiser ID of this creative field. This is a required field on insertion.',
        ),
        'advertiserIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
        ),
        'id?': type('string').describe(
          'ID of this creative field. This is a read-only, auto-generated field.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeField".',
        ),
        'name?': type('string').describe(
          'Name of this creative field. This is a required field and must be less than 256 characters long and unique among creative fields of the same advertiser.',
        ),
        'subaccountId?': type('string').describe(
          'Subaccount ID of this creative field. This is a read-only field that can be left blank.',
        ),
      }),
    )
    .output(CreativeFieldSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdCreativeFields: t.procedure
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
        profileId: 'string',
        id: 'string',
        'accountId?': type('string').describe(
          'Account ID of this creative field. This is a read-only field that can be left blank.',
        ),
        'advertiserId?': type('string').describe(
          'Advertiser ID of this creative field. This is a required field on insertion.',
        ),
        'advertiserIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeField".',
        ),
        'name?': type('string').describe(
          'Name of this creative field. This is a required field and must be less than 256 characters long and unique among creative fields of the same advertiser.',
        ),
        'subaccountId?': type('string').describe(
          'Subaccount ID of this creative field. This is a read-only field that can be left blank.',
        ),
      }),
    )
    .output(CreativeFieldSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValues: t.procedure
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
        profileId: 'string',
        creativeFieldId: 'string',
        'ids?': 'string[]',
        'maxResults?': 'number.integer >= 0 & number.integer <= 1000',
        'pageToken?': 'string',
        'searchString?': 'string',
        'sortField?': "'ID' | 'VALUE'",
        'sortOrder?': "'ASCENDING' | 'DESCENDING'",
      }),
    )
    .output(CreativeFieldValuesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValues: t.procedure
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
        profileId: 'string',
        creativeFieldId: 'string',
        'id?': type('string').describe(
          'ID of this creative field value. This is a read-only, auto-generated field.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeFieldValue".',
        ),
        'value?': type('string').describe(
          'Value of this creative field value. It needs to be less than 256 characters in length and unique per creative field.',
        ),
      }),
    )
    .output(CreativeFieldValueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValues: t.procedure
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
        profileId: 'string',
        creativeFieldId: 'string',
        'id?': type('string').describe(
          'ID of this creative field value. This is a read-only, auto-generated field.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeFieldValue".',
        ),
        'value?': type('string').describe(
          'Value of this creative field value. It needs to be less than 256 characters in length and unique per creative field.',
        ),
      }),
    )
    .output(CreativeFieldValueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValues: t.procedure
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
        profileId: 'string',
        creativeFieldId: 'string',
        id: 'string',
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeFieldValue".',
        ),
        'value?': type('string').describe(
          'Value of this creative field value. It needs to be less than 256 characters in length and unique per creative field.',
        ),
      }),
    )
    .output(CreativeFieldValueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesId: t.procedure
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
        profileId: 'string',
        creativeFieldId: 'string',
        id: 'string',
      }),
    )
    .output(CreativeFieldValueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesId: t.procedure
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
        profileId: 'string',
        creativeFieldId: 'string',
        id: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdCreativeFieldsId: t.procedure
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
        profileId: 'string',
        id: 'string',
      }),
    )
    .output(CreativeFieldSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserprofilesProfileIdCreativeFieldsId: t.procedure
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
        profileId: 'string',
        id: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdCreativeGroups: t.procedure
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
        profileId: 'string',
        'advertiserIds?': 'string[]',
        'groupNumber?': 'number.integer >= 1 & number.integer <= 2',
        'ids?': 'string[]',
        'maxResults?': 'number.integer >= 0 & number.integer <= 1000',
        'pageToken?': 'string',
        'searchString?': 'string',
        'sortField?': "'ID' | 'NAME'",
        'sortOrder?': "'ASCENDING' | 'DESCENDING'",
      }),
    )
    .output(CreativeGroupsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdCreativeGroups: t.procedure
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
        profileId: 'string',
        'accountId?': type('string').describe(
          'Account ID of this creative group. This is a read-only field that can be left blank.',
        ),
        'advertiserId?': type('string').describe(
          'Advertiser ID of this creative group. This is a required field on insertion.',
        ),
        'advertiserIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
        ),
        'groupNumber?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Subgroup of the creative group. Assign your creative groups to a subgroup in order to filter or manage them more easily. This field is required on insertion and is read-only after insertion. Acceptable values are 1 to 2, inclusive.',
        ),
        'id?': type('string').describe(
          'ID of this creative group. This is a read-only, auto-generated field.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeGroup".',
        ),
        'name?': type('string').describe(
          'Name of this creative group. This is a required field and must be less than 256 characters long and unique among creative groups of the same advertiser.',
        ),
        'subaccountId?': type('string').describe(
          'Subaccount ID of this creative group. This is a read-only field that can be left blank.',
        ),
      }),
    )
    .output(CreativeGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdCreativeGroups: t.procedure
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
        profileId: 'string',
        'accountId?': type('string').describe(
          'Account ID of this creative group. This is a read-only field that can be left blank.',
        ),
        'advertiserId?': type('string').describe(
          'Advertiser ID of this creative group. This is a required field on insertion.',
        ),
        'advertiserIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
        ),
        'groupNumber?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Subgroup of the creative group. Assign your creative groups to a subgroup in order to filter or manage them more easily. This field is required on insertion and is read-only after insertion. Acceptable values are 1 to 2, inclusive.',
        ),
        'id?': type('string').describe(
          'ID of this creative group. This is a read-only, auto-generated field.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeGroup".',
        ),
        'name?': type('string').describe(
          'Name of this creative group. This is a required field and must be less than 256 characters long and unique among creative groups of the same advertiser.',
        ),
        'subaccountId?': type('string').describe(
          'Subaccount ID of this creative group. This is a read-only field that can be left blank.',
        ),
      }),
    )
    .output(CreativeGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdCreativeGroups: t.procedure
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
        profileId: 'string',
        id: 'string',
        'accountId?': type('string').describe(
          'Account ID of this creative group. This is a read-only field that can be left blank.',
        ),
        'advertiserId?': type('string').describe(
          'Advertiser ID of this creative group. This is a required field on insertion.',
        ),
        'advertiserIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
        ),
        'groupNumber?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Subgroup of the creative group. Assign your creative groups to a subgroup in order to filter or manage them more easily. This field is required on insertion and is read-only after insertion. Acceptable values are 1 to 2, inclusive.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeGroup".',
        ),
        'name?': type('string').describe(
          'Name of this creative group. This is a required field and must be less than 256 characters long and unique among creative groups of the same advertiser.',
        ),
        'subaccountId?': type('string').describe(
          'Subaccount ID of this creative group. This is a read-only field that can be left blank.',
        ),
      }),
    )
    .output(CreativeGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdCreativeGroupsId: t.procedure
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
        profileId: 'string',
        id: 'string',
      }),
    )
    .output(CreativeGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdCreatives: t.procedure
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
        profileId: 'string',
        'active?': 'boolean',
        'advertiserId?': 'string',
        'archived?': 'boolean',
        'campaignId?': 'string',
        'companionCreativeIds?': 'string[]',
        'creativeFieldIds?': 'string[]',
        'ids?': 'string[]',
        'maxResults?': 'number.integer >= 0 & number.integer <= 1000',
        'pageToken?': 'string',
        'renderingIds?': 'string[]',
        'searchString?': 'string',
        'sizeIds?': 'string[]',
        'sortField?': "'ID' | 'NAME'",
        'sortOrder?': "'ASCENDING' | 'DESCENDING'",
        'studioCreativeId?': 'string',
        'types?': type(
          type.enumerated(
            'IMAGE',
            'DISPLAY_REDIRECT',
            'CUSTOM_DISPLAY',
            'INTERNAL_REDIRECT',
            'CUSTOM_DISPLAY_INTERSTITIAL',
            'INTERSTITIAL_INTERNAL_REDIRECT',
            'TRACKING_TEXT',
            'RICH_MEDIA_DISPLAY_BANNER',
            'RICH_MEDIA_INPAGE_FLOATING',
            'RICH_MEDIA_IM_EXPAND',
            'RICH_MEDIA_DISPLAY_EXPANDING',
            'RICH_MEDIA_DISPLAY_INTERSTITIAL',
            'RICH_MEDIA_DISPLAY_MULTI_FLOATING_INTERSTITIAL',
            'RICH_MEDIA_MOBILE_IN_APP',
            'FLASH_INPAGE',
            'INSTREAM_VIDEO',
            'VPAID_LINEAR_VIDEO',
            'VPAID_NON_LINEAR_VIDEO',
            'INSTREAM_VIDEO_REDIRECT',
            'RICH_MEDIA_PEEL_DOWN',
            'HTML5_BANNER',
            'DISPLAY',
            'DISPLAY_IMAGE_GALLERY',
            'BRAND_SAFE_DEFAULT_INSTREAM_VIDEO',
            'INSTREAM_AUDIO',
          ),
        ).array(),
      }),
    )
    .output(CreativesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdCreatives: t.procedure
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
        profileId: 'string',
        'accountId?': type('string').describe(
          'Account ID of this creative. This field, if left unset, will be auto-generated for both insert and update operations. Applicable to all creative types.',
        ),
        'active?': type('boolean').describe(
          'Whether the creative is active. Applicable to all creative types.',
        ),
        'adParameters?': type('string').describe(
          'Ad parameters user for VPAID creative. This is a read-only field. Applicable to the following creative types: all VPAID.',
        ),
        'adTagKeys?': type('string[]').describe(
          'Keywords for a Rich Media creative. Keywords let you customize the creative settings of a Rich Media ad running on your site without having to contact the advertiser. You can use keywords to dynamically change the look or functionality of a creative. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
        ),
        'additionalSizes?': type(SizeSchema)
          .array()
          .describe(
            'Additional sizes associated with a responsive creative. When inserting or updating a creative either the size ID field or size width and height fields can be used. Applicable to DISPLAY creatives when the primary asset type is HTML_IMAGE.',
          ),
        'advertiserId?': type('string').describe(
          'Advertiser ID of this creative. This is a required field. Applicable to all creative types.',
        ),
        'allowScriptAccess?': type('boolean').describe(
          'Whether script access is allowed for this creative. This is a read-only and deprecated field which will automatically be set to true on update. Applicable to the following creative types: FLASH_INPAGE.',
        ),
        'archived?': type('boolean').describe(
          'Whether the creative is archived. Applicable to all creative types.',
        ),
        'artworkType?': type(
          "'ARTWORK_TYPE_FLASH' | 'ARTWORK_TYPE_HTML5' | 'ARTWORK_TYPE_MIXED' | 'ARTWORK_TYPE_IMAGE'",
        ).describe(
          'Type of artwork used for the creative. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
        ),
        'authoringSource?': type(
          "'CREATIVE_AUTHORING_SOURCE_DCM' | 'CREATIVE_AUTHORING_SOURCE_DBM' | 'CREATIVE_AUTHORING_SOURCE_STUDIO' | 'CREATIVE_AUTHORING_SOURCE_GWD' | 'CREATIVE_AUTHORING_SOURCE_ACS'",
        ).describe(
          'Source application where creative was authored. Presently, only DBM authored creatives will have this field set. Applicable to all creative types.',
        ),
        'authoringTool?': type("'NINJA' | 'SWIFFY'").describe(
          'Authoring tool for HTML5 banner creatives. This is a read-only field. Applicable to the following creative types: HTML5_BANNER.',
        ),
        'autoAdvanceImages?': type('boolean').describe(
          'Whether images are automatically advanced for image gallery creatives. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY.',
        ),
        'backgroundColor?': type('string').describe(
          'The 6-character HTML color code, beginning with #, for the background of the window area where the Flash file is displayed. Default is white. Applicable to the following creative types: FLASH_INPAGE.',
        ),
        'backupImageClickThroughUrl?': CreativeClickThroughUrlSchema.describe(
          'Click-through URL for backup image. Applicable to ENHANCED_BANNER when the primary asset type is not HTML_IMAGE.',
        ),
        'backupImageFeatures?': type(
          type.enumerated(
            'CSS_FONT_FACE',
            'CSS_BACKGROUND_SIZE',
            'CSS_BORDER_IMAGE',
            'CSS_BORDER_RADIUS',
            'CSS_BOX_SHADOW',
            'CSS_FLEX_BOX',
            'CSS_HSLA',
            'CSS_MULTIPLE_BGS',
            'CSS_OPACITY',
            'CSS_RGBA',
            'CSS_TEXT_SHADOW',
            'CSS_ANIMATIONS',
            'CSS_COLUMNS',
            'CSS_GENERATED_CONTENT',
            'CSS_GRADIENTS',
            'CSS_REFLECTIONS',
            'CSS_TRANSFORMS',
            'CSS_TRANSFORMS3D',
            'CSS_TRANSITIONS',
            'APPLICATION_CACHE',
            'CANVAS',
            'CANVAS_TEXT',
            'DRAG_AND_DROP',
            'HASH_CHANGE',
            'HISTORY',
            'AUDIO',
            'VIDEO',
            'INDEXED_DB',
            'INPUT_ATTR_AUTOCOMPLETE',
            'INPUT_ATTR_AUTOFOCUS',
            'INPUT_ATTR_LIST',
            'INPUT_ATTR_PLACEHOLDER',
            'INPUT_ATTR_MAX',
            'INPUT_ATTR_MIN',
            'INPUT_ATTR_MULTIPLE',
            'INPUT_ATTR_PATTERN',
            'INPUT_ATTR_REQUIRED',
            'INPUT_ATTR_STEP',
            'INPUT_TYPE_SEARCH',
            'INPUT_TYPE_TEL',
            'INPUT_TYPE_URL',
            'INPUT_TYPE_EMAIL',
            'INPUT_TYPE_DATETIME',
            'INPUT_TYPE_DATE',
            'INPUT_TYPE_MONTH',
            'INPUT_TYPE_WEEK',
            'INPUT_TYPE_TIME',
            'INPUT_TYPE_DATETIME_LOCAL',
            'INPUT_TYPE_NUMBER',
            'INPUT_TYPE_RANGE',
            'INPUT_TYPE_COLOR',
            'LOCAL_STORAGE',
            'POST_MESSAGE',
            'SESSION_STORAGE',
            'WEB_SOCKETS',
            'WEB_SQL_DATABASE',
            'WEB_WORKERS',
            'GEO_LOCATION',
            'INLINE_SVG',
            'SMIL',
            'SVG_HREF',
            'SVG_CLIP_PATHS',
            'TOUCH',
            'WEBGL',
            'SVG_FILTERS',
            'SVG_FE_IMAGE',
          ),
        )
          .array()
          .describe(
            "List of feature dependencies that will cause a backup image to be served if the browser that serves the ad does not support them. Feature dependencies are features that a browser must be able to support in order to render your HTML5 creative asset correctly. This field is initially auto-generated to contain all features detected by Campaign Manager for all the assets of this creative and can then be modified by the client. To reset this field, copy over all the creativeAssets' detected features. Applicable to the following creative types: HTML5_BANNER. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.",
          ),
        'backupImageReportingLabel?': type('string').describe(
          'Reporting label used for HTML5 banner backup image. Applicable to the following creative types: DISPLAY when the primary asset type is not HTML_IMAGE.',
        ),
        'backupImageTargetWindow?': TargetWindowSchema.describe(
          'Target window for backup image. Applicable to the following creative types: FLASH_INPAGE and HTML5_BANNER. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
        ),
        'clickTags?': type(ClickTagSchema)
          .array()
          .describe(
            'Click tags of the creative. For DISPLAY, FLASH_INPAGE, and HTML5_BANNER creatives, this is a subset of detected click tags for the assets associated with this creative. After creating a flash asset, detected click tags will be returned in the creativeAssetMetadata. When inserting the creative, populate the creative clickTags field using the creativeAssetMetadata.clickTags field. For DISPLAY_IMAGE_GALLERY creatives, there should be exactly one entry in this list for each image creative asset. A click tag is matched with a corresponding creative asset by matching the clickTag.name field with the creativeAsset.assetIdentifier.name field. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, FLASH_INPAGE, HTML5_BANNER. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
          ),
        'commercialId?': type('string').describe(
          'Industry standard ID assigned to creative for reach and frequency. Applicable to INSTREAM_VIDEO_REDIRECT creatives.',
        ),
        'companionCreatives?': type('string[]').describe(
          'List of companion creatives assigned to an in-Stream video creative. Acceptable values include IDs of existing flash and image creatives. Applicable to the following creative types: all VPAID, all INSTREAM_AUDIO and all INSTREAM_VIDEO with dynamicAssetSelection set to false.',
        ),
        'compatibility?': type(
          "'DISPLAY' | 'DISPLAY_INTERSTITIAL' | 'APP' | 'APP_INTERSTITIAL' | 'IN_STREAM_VIDEO' | 'IN_STREAM_AUDIO'",
        )
          .array()
          .describe(
            'Compatibilities associated with this creative. This is a read-only field. DISPLAY and DISPLAY_INTERSTITIAL refer to rendering either on desktop or on mobile devices or in mobile apps for regular or interstitial ads, respectively. APP and APP_INTERSTITIAL are for rendering in mobile apps. Only pre-existing creatives may have these compatibilities since new creatives will either be assigned DISPLAY or DISPLAY_INTERSTITIAL instead. IN_STREAM_VIDEO refers to rendering in in-stream video ads developed with the VAST standard. IN_STREAM_AUDIO refers to rendering in in-stream audio ads developed with the VAST standard. Applicable to all creative types. Acceptable values are: - "APP" - "APP_INTERSTITIAL" - "IN_STREAM_VIDEO" - "IN_STREAM_AUDIO" - "DISPLAY" - "DISPLAY_INTERSTITIAL" ',
          ),
        'convertFlashToHtml5?': type('boolean').describe(
          "Whether Flash assets associated with the creative need to be automatically converted to HTML5. This flag is enabled by default and users can choose to disable it if they don't want the system to generate and use HTML5 asset for this creative. Applicable to the following creative type: FLASH_INPAGE. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.",
        ),
        'counterCustomEvents?': type(CreativeCustomEventSchema)
          .array()
          .describe(
            'List of counter events configured for the creative. For DISPLAY_IMAGE_GALLERY creatives, these are read-only and auto-generated from clickTags. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, all RICH_MEDIA, and all VPAID.',
          ),
        'creativeAssetSelection?': CreativeAssetSelectionSchema.describe(
          'Required if dynamicAssetSelection is true.',
        ),
        'creativeAssets?': type(CreativeAssetSchema)
          .array()
          .describe(
            'Assets associated with a creative. Applicable to all but the following creative types: INTERNAL_REDIRECT, INTERSTITIAL_INTERNAL_REDIRECT, and REDIRECT',
          ),
        'creativeFieldAssignments?': type(CreativeFieldAssignmentSchema)
          .array()
          .describe(
            'Creative field assignments for this creative. Applicable to all creative types.',
          ),
        'customKeyValues?': type('string[]').describe(
          'Custom key-values for a Rich Media creative. Key-values let you customize the creative settings of a Rich Media ad running on your site without having to contact the advertiser. You can use key-values to dynamically change the look or functionality of a creative. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
        ),
        'dynamicAssetSelection?': type('boolean').describe(
          'Set this to true to enable the use of rules to target individual assets in this creative. When set to true creativeAssetSelection must be set. This also controls asset-level companions. When this is true, companion creatives should be assigned to creative assets. Learn more. Applicable to INSTREAM_VIDEO creatives.',
        ),
        'exitCustomEvents?': type(CreativeCustomEventSchema)
          .array()
          .describe(
            'List of exit events configured for the creative. For DISPLAY and DISPLAY_IMAGE_GALLERY creatives, these are read-only and auto-generated from clickTags, For DISPLAY, an event is also created from the backupImageReportingLabel. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, all RICH_MEDIA, and all VPAID. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
          ),
        'fsCommand?': FsCommandSchema.describe(
          'OpenWindow FSCommand of this creative. This lets the SWF file communicate with either Flash Player or the program hosting Flash Player, such as a web browser. This is only triggered if allowScriptAccess field is true. Applicable to the following creative types: FLASH_INPAGE.',
        ),
        'htmlCode?': type('string').describe(
          'HTML code for the creative. This is a required field when applicable. This field is ignored if htmlCodeLocked is true. Applicable to the following creative types: all CUSTOM, FLASH_INPAGE, and HTML5_BANNER, and all RICH_MEDIA.',
        ),
        'htmlCodeLocked?': type('boolean').describe(
          'Whether HTML code is generated by Campaign Manager or manually entered. Set to true to ignore changes to htmlCode. Applicable to the following creative types: FLASH_INPAGE and HTML5_BANNER.',
        ),
        'id?': type('string').describe(
          'ID of this creative. This is a read-only, auto-generated field. Applicable to all creative types.',
        ),
        'idDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of this creative. This is a read-only field. Applicable to all creative types.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creative".',
        ),
        'lastModifiedInfo?': LastModifiedInfoSchema.describe(
          'Creative last modification information. This is a read-only field. Applicable to all creative types.',
        ),
        'latestTraffickedCreativeId?': type('string').describe(
          'Latest Studio trafficked creative ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
        ),
        'mediaDescription?': type('string').describe(
          'Description of the audio or video ad. Applicable to the following creative types: all INSTREAM_VIDEO, INSTREAM_AUDIO, and all VPAID.',
        ),
        'mediaDuration?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe(
            'Creative audio or video duration in seconds. This is a read-only field. Applicable to the following creative types: INSTREAM_VIDEO, INSTREAM_AUDIO, all RICH_MEDIA, and all VPAID.',
          ),
        'name?': type('string').describe(
          'Name of the creative. This is a required field and must be less than 256 characters long. Applicable to all creative types.',
        ),
        'obaIcon?': ObaIconSchema.describe(
          'Online behavioral advertising icon to be added to the creative. Applicable to the following creative types: all INSTREAM_VIDEO.',
        ),
        'overrideCss?': type('string').describe(
          'Override CSS value for rich media creatives. Applicable to the following creative types: all RICH_MEDIA.',
        ),
        'progressOffset?': VideoOffsetSchema.describe(
          'Amount of time to play the video before counting a view. Applicable to the following creative types: all INSTREAM_VIDEO.',
        ),
        'redirectUrl?': type('string').describe(
          'URL of hosted image or hosted video or another ad tag. For INSTREAM_VIDEO_REDIRECT creatives this is the in-stream video redirect URL. The standard for a VAST (Video Ad Serving Template) ad response allows for a redirect link to another VAST 2.0 or 3.0 call. This is a required field when applicable. Applicable to the following creative types: DISPLAY_REDIRECT, INTERNAL_REDIRECT, INTERSTITIAL_INTERNAL_REDIRECT, and INSTREAM_VIDEO_REDIRECT',
        ),
        'renderingId?': type('string').describe(
          'ID of current rendering version. This is a read-only field. Applicable to all creative types.',
        ),
        'renderingIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the rendering ID of this creative. This is a read-only field. Applicable to all creative types.',
        ),
        'requiredFlashPluginVersion?': type('string').describe(
          'The minimum required Flash plugin version for this creative. For example, 11.2.202.235. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
        ),
        'requiredFlashVersion?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The internal Flash version for this creative as calculated by Studio. This is a read-only field. Applicable to the following creative types: FLASH_INPAGE all RICH_MEDIA, and all VPAID. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
        ),
        'size?': SizeSchema.describe(
          'Size associated with this creative. When inserting or updating a creative either the size ID field or size width and height fields can be used. This is a required field when applicable; however for IMAGE, FLASH_INPAGE creatives, and for DISPLAY creatives with a primary asset of type HTML_IMAGE, if left blank, this field will be automatically set using the actual size of the associated image assets. Applicable to the following creative types: DISPLAY, DISPLAY_IMAGE_GALLERY, FLASH_INPAGE, HTML5_BANNER, IMAGE, and all RICH_MEDIA.',
        ),
        'skipOffset?': VideoOffsetSchema.describe(
          'Amount of time to play the video before the skip button appears. Applicable to the following creative types: all INSTREAM_VIDEO.',
        ),
        'skippable?': type('boolean').describe(
          'Whether the user can choose to skip the creative. Applicable to the following creative types: all INSTREAM_VIDEO and all VPAID.',
        ),
        'sslCompliant?': type('boolean').describe(
          'Whether the creative is SSL-compliant. This is a read-only field. Applicable to all creative types.',
        ),
        'sslOverride?': type('boolean').describe(
          "Whether creative should be treated as SSL compliant even if the system scan shows it's not. Applicable to all creative types.",
        ),
        'studioAdvertiserId?': type('string').describe(
          'Studio advertiser ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
        ),
        'studioCreativeId?': type('string').describe(
          'Studio creative ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
        ),
        'studioTraffickedCreativeId?': type('string').describe(
          'Studio trafficked creative ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
        ),
        'subaccountId?': type('string').describe(
          'Subaccount ID of this creative. This field, if left unset, will be auto-generated for both insert and update operations. Applicable to all creative types.',
        ),
        'thirdPartyBackupImageImpressionsUrl?': type('string').describe(
          'Third-party URL used to record backup image impressions. Applicable to the following creative types: all RICH_MEDIA.',
        ),
        'thirdPartyRichMediaImpressionsUrl?': type('string').describe(
          'Third-party URL used to record rich media impressions. Applicable to the following creative types: all RICH_MEDIA.',
        ),
        'thirdPartyUrls?': type(ThirdPartyTrackingUrlSchema)
          .array()
          .describe(
            'Third-party URLs for tracking in-stream creative events. Applicable to the following creative types: all INSTREAM_VIDEO, all INSTREAM_AUDIO, and all VPAID.',
          ),
        'timerCustomEvents?': type(CreativeCustomEventSchema)
          .array()
          .describe(
            'List of timer events configured for the creative. For DISPLAY_IMAGE_GALLERY creatives, these are read-only and auto-generated from clickTags. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, all RICH_MEDIA, and all VPAID. Applicable to DISPLAY when the primary asset is not HTML_IMAGE.',
          ),
        'totalFileSize?': type('string').describe(
          'Combined size of all creative assets. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
        ),
        'type?': type
          .enumerated(
            'IMAGE',
            'DISPLAY_REDIRECT',
            'CUSTOM_DISPLAY',
            'INTERNAL_REDIRECT',
            'CUSTOM_DISPLAY_INTERSTITIAL',
            'INTERSTITIAL_INTERNAL_REDIRECT',
            'TRACKING_TEXT',
            'RICH_MEDIA_DISPLAY_BANNER',
            'RICH_MEDIA_INPAGE_FLOATING',
            'RICH_MEDIA_IM_EXPAND',
            'RICH_MEDIA_DISPLAY_EXPANDING',
            'RICH_MEDIA_DISPLAY_INTERSTITIAL',
            'RICH_MEDIA_DISPLAY_MULTI_FLOATING_INTERSTITIAL',
            'RICH_MEDIA_MOBILE_IN_APP',
            'FLASH_INPAGE',
            'INSTREAM_VIDEO',
            'VPAID_LINEAR_VIDEO',
            'VPAID_NON_LINEAR_VIDEO',
            'INSTREAM_VIDEO_REDIRECT',
            'RICH_MEDIA_PEEL_DOWN',
            'HTML5_BANNER',
            'DISPLAY',
            'DISPLAY_IMAGE_GALLERY',
            'BRAND_SAFE_DEFAULT_INSTREAM_VIDEO',
            'INSTREAM_AUDIO',
          )
          .describe(
            'Type of this creative. This is a required field. Applicable to all creative types. *Note:* FLASH_INPAGE, HTML5_BANNER, and IMAGE are only used for existing creatives. New creatives should use DISPLAY as a replacement for these types.',
          ),
        'universalAdId?': UniversalAdIdSchema.describe(
          'A Universal Ad ID as per the VAST 4.0 spec. Applicable to the following creative types: INSTREAM_AUDIO and INSTREAM_VIDEO and VPAID.',
        ),
        'version?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The version number helps you keep track of multiple versions of your creative in your reports. The version number will always be auto-generated during insert operations to start at 1. For tracking creatives the version cannot be incremented and will always remain at 1. For all other creative types the version can be incremented only by 1 during update operations. In addition, the version will be automatically incremented by 1 when undergoing Rich Media creative merging. Applicable to all creative types.',
        ),
      }),
    )
    .output(CreativeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdCreatives: t.procedure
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
        profileId: 'string',
        'accountId?': type('string').describe(
          'Account ID of this creative. This field, if left unset, will be auto-generated for both insert and update operations. Applicable to all creative types.',
        ),
        'active?': type('boolean').describe(
          'Whether the creative is active. Applicable to all creative types.',
        ),
        'adParameters?': type('string').describe(
          'Ad parameters user for VPAID creative. This is a read-only field. Applicable to the following creative types: all VPAID.',
        ),
        'adTagKeys?': type('string[]').describe(
          'Keywords for a Rich Media creative. Keywords let you customize the creative settings of a Rich Media ad running on your site without having to contact the advertiser. You can use keywords to dynamically change the look or functionality of a creative. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
        ),
        'additionalSizes?': type(SizeSchema)
          .array()
          .describe(
            'Additional sizes associated with a responsive creative. When inserting or updating a creative either the size ID field or size width and height fields can be used. Applicable to DISPLAY creatives when the primary asset type is HTML_IMAGE.',
          ),
        'advertiserId?': type('string').describe(
          'Advertiser ID of this creative. This is a required field. Applicable to all creative types.',
        ),
        'allowScriptAccess?': type('boolean').describe(
          'Whether script access is allowed for this creative. This is a read-only and deprecated field which will automatically be set to true on update. Applicable to the following creative types: FLASH_INPAGE.',
        ),
        'archived?': type('boolean').describe(
          'Whether the creative is archived. Applicable to all creative types.',
        ),
        'artworkType?': type(
          "'ARTWORK_TYPE_FLASH' | 'ARTWORK_TYPE_HTML5' | 'ARTWORK_TYPE_MIXED' | 'ARTWORK_TYPE_IMAGE'",
        ).describe(
          'Type of artwork used for the creative. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
        ),
        'authoringSource?': type(
          "'CREATIVE_AUTHORING_SOURCE_DCM' | 'CREATIVE_AUTHORING_SOURCE_DBM' | 'CREATIVE_AUTHORING_SOURCE_STUDIO' | 'CREATIVE_AUTHORING_SOURCE_GWD' | 'CREATIVE_AUTHORING_SOURCE_ACS'",
        ).describe(
          'Source application where creative was authored. Presently, only DBM authored creatives will have this field set. Applicable to all creative types.',
        ),
        'authoringTool?': type("'NINJA' | 'SWIFFY'").describe(
          'Authoring tool for HTML5 banner creatives. This is a read-only field. Applicable to the following creative types: HTML5_BANNER.',
        ),
        'autoAdvanceImages?': type('boolean').describe(
          'Whether images are automatically advanced for image gallery creatives. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY.',
        ),
        'backgroundColor?': type('string').describe(
          'The 6-character HTML color code, beginning with #, for the background of the window area where the Flash file is displayed. Default is white. Applicable to the following creative types: FLASH_INPAGE.',
        ),
        'backupImageClickThroughUrl?': CreativeClickThroughUrlSchema.describe(
          'Click-through URL for backup image. Applicable to ENHANCED_BANNER when the primary asset type is not HTML_IMAGE.',
        ),
        'backupImageFeatures?': type(
          type.enumerated(
            'CSS_FONT_FACE',
            'CSS_BACKGROUND_SIZE',
            'CSS_BORDER_IMAGE',
            'CSS_BORDER_RADIUS',
            'CSS_BOX_SHADOW',
            'CSS_FLEX_BOX',
            'CSS_HSLA',
            'CSS_MULTIPLE_BGS',
            'CSS_OPACITY',
            'CSS_RGBA',
            'CSS_TEXT_SHADOW',
            'CSS_ANIMATIONS',
            'CSS_COLUMNS',
            'CSS_GENERATED_CONTENT',
            'CSS_GRADIENTS',
            'CSS_REFLECTIONS',
            'CSS_TRANSFORMS',
            'CSS_TRANSFORMS3D',
            'CSS_TRANSITIONS',
            'APPLICATION_CACHE',
            'CANVAS',
            'CANVAS_TEXT',
            'DRAG_AND_DROP',
            'HASH_CHANGE',
            'HISTORY',
            'AUDIO',
            'VIDEO',
            'INDEXED_DB',
            'INPUT_ATTR_AUTOCOMPLETE',
            'INPUT_ATTR_AUTOFOCUS',
            'INPUT_ATTR_LIST',
            'INPUT_ATTR_PLACEHOLDER',
            'INPUT_ATTR_MAX',
            'INPUT_ATTR_MIN',
            'INPUT_ATTR_MULTIPLE',
            'INPUT_ATTR_PATTERN',
            'INPUT_ATTR_REQUIRED',
            'INPUT_ATTR_STEP',
            'INPUT_TYPE_SEARCH',
            'INPUT_TYPE_TEL',
            'INPUT_TYPE_URL',
            'INPUT_TYPE_EMAIL',
            'INPUT_TYPE_DATETIME',
            'INPUT_TYPE_DATE',
            'INPUT_TYPE_MONTH',
            'INPUT_TYPE_WEEK',
            'INPUT_TYPE_TIME',
            'INPUT_TYPE_DATETIME_LOCAL',
            'INPUT_TYPE_NUMBER',
            'INPUT_TYPE_RANGE',
            'INPUT_TYPE_COLOR',
            'LOCAL_STORAGE',
            'POST_MESSAGE',
            'SESSION_STORAGE',
            'WEB_SOCKETS',
            'WEB_SQL_DATABASE',
            'WEB_WORKERS',
            'GEO_LOCATION',
            'INLINE_SVG',
            'SMIL',
            'SVG_HREF',
            'SVG_CLIP_PATHS',
            'TOUCH',
            'WEBGL',
            'SVG_FILTERS',
            'SVG_FE_IMAGE',
          ),
        )
          .array()
          .describe(
            "List of feature dependencies that will cause a backup image to be served if the browser that serves the ad does not support them. Feature dependencies are features that a browser must be able to support in order to render your HTML5 creative asset correctly. This field is initially auto-generated to contain all features detected by Campaign Manager for all the assets of this creative and can then be modified by the client. To reset this field, copy over all the creativeAssets' detected features. Applicable to the following creative types: HTML5_BANNER. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.",
          ),
        'backupImageReportingLabel?': type('string').describe(
          'Reporting label used for HTML5 banner backup image. Applicable to the following creative types: DISPLAY when the primary asset type is not HTML_IMAGE.',
        ),
        'backupImageTargetWindow?': TargetWindowSchema.describe(
          'Target window for backup image. Applicable to the following creative types: FLASH_INPAGE and HTML5_BANNER. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
        ),
        'clickTags?': type(ClickTagSchema)
          .array()
          .describe(
            'Click tags of the creative. For DISPLAY, FLASH_INPAGE, and HTML5_BANNER creatives, this is a subset of detected click tags for the assets associated with this creative. After creating a flash asset, detected click tags will be returned in the creativeAssetMetadata. When inserting the creative, populate the creative clickTags field using the creativeAssetMetadata.clickTags field. For DISPLAY_IMAGE_GALLERY creatives, there should be exactly one entry in this list for each image creative asset. A click tag is matched with a corresponding creative asset by matching the clickTag.name field with the creativeAsset.assetIdentifier.name field. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, FLASH_INPAGE, HTML5_BANNER. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
          ),
        'commercialId?': type('string').describe(
          'Industry standard ID assigned to creative for reach and frequency. Applicable to INSTREAM_VIDEO_REDIRECT creatives.',
        ),
        'companionCreatives?': type('string[]').describe(
          'List of companion creatives assigned to an in-Stream video creative. Acceptable values include IDs of existing flash and image creatives. Applicable to the following creative types: all VPAID, all INSTREAM_AUDIO and all INSTREAM_VIDEO with dynamicAssetSelection set to false.',
        ),
        'compatibility?': type(
          "'DISPLAY' | 'DISPLAY_INTERSTITIAL' | 'APP' | 'APP_INTERSTITIAL' | 'IN_STREAM_VIDEO' | 'IN_STREAM_AUDIO'",
        )
          .array()
          .describe(
            'Compatibilities associated with this creative. This is a read-only field. DISPLAY and DISPLAY_INTERSTITIAL refer to rendering either on desktop or on mobile devices or in mobile apps for regular or interstitial ads, respectively. APP and APP_INTERSTITIAL are for rendering in mobile apps. Only pre-existing creatives may have these compatibilities since new creatives will either be assigned DISPLAY or DISPLAY_INTERSTITIAL instead. IN_STREAM_VIDEO refers to rendering in in-stream video ads developed with the VAST standard. IN_STREAM_AUDIO refers to rendering in in-stream audio ads developed with the VAST standard. Applicable to all creative types. Acceptable values are: - "APP" - "APP_INTERSTITIAL" - "IN_STREAM_VIDEO" - "IN_STREAM_AUDIO" - "DISPLAY" - "DISPLAY_INTERSTITIAL" ',
          ),
        'convertFlashToHtml5?': type('boolean').describe(
          "Whether Flash assets associated with the creative need to be automatically converted to HTML5. This flag is enabled by default and users can choose to disable it if they don't want the system to generate and use HTML5 asset for this creative. Applicable to the following creative type: FLASH_INPAGE. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.",
        ),
        'counterCustomEvents?': type(CreativeCustomEventSchema)
          .array()
          .describe(
            'List of counter events configured for the creative. For DISPLAY_IMAGE_GALLERY creatives, these are read-only and auto-generated from clickTags. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, all RICH_MEDIA, and all VPAID.',
          ),
        'creativeAssetSelection?': CreativeAssetSelectionSchema.describe(
          'Required if dynamicAssetSelection is true.',
        ),
        'creativeAssets?': type(CreativeAssetSchema)
          .array()
          .describe(
            'Assets associated with a creative. Applicable to all but the following creative types: INTERNAL_REDIRECT, INTERSTITIAL_INTERNAL_REDIRECT, and REDIRECT',
          ),
        'creativeFieldAssignments?': type(CreativeFieldAssignmentSchema)
          .array()
          .describe(
            'Creative field assignments for this creative. Applicable to all creative types.',
          ),
        'customKeyValues?': type('string[]').describe(
          'Custom key-values for a Rich Media creative. Key-values let you customize the creative settings of a Rich Media ad running on your site without having to contact the advertiser. You can use key-values to dynamically change the look or functionality of a creative. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
        ),
        'dynamicAssetSelection?': type('boolean').describe(
          'Set this to true to enable the use of rules to target individual assets in this creative. When set to true creativeAssetSelection must be set. This also controls asset-level companions. When this is true, companion creatives should be assigned to creative assets. Learn more. Applicable to INSTREAM_VIDEO creatives.',
        ),
        'exitCustomEvents?': type(CreativeCustomEventSchema)
          .array()
          .describe(
            'List of exit events configured for the creative. For DISPLAY and DISPLAY_IMAGE_GALLERY creatives, these are read-only and auto-generated from clickTags, For DISPLAY, an event is also created from the backupImageReportingLabel. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, all RICH_MEDIA, and all VPAID. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
          ),
        'fsCommand?': FsCommandSchema.describe(
          'OpenWindow FSCommand of this creative. This lets the SWF file communicate with either Flash Player or the program hosting Flash Player, such as a web browser. This is only triggered if allowScriptAccess field is true. Applicable to the following creative types: FLASH_INPAGE.',
        ),
        'htmlCode?': type('string').describe(
          'HTML code for the creative. This is a required field when applicable. This field is ignored if htmlCodeLocked is true. Applicable to the following creative types: all CUSTOM, FLASH_INPAGE, and HTML5_BANNER, and all RICH_MEDIA.',
        ),
        'htmlCodeLocked?': type('boolean').describe(
          'Whether HTML code is generated by Campaign Manager or manually entered. Set to true to ignore changes to htmlCode. Applicable to the following creative types: FLASH_INPAGE and HTML5_BANNER.',
        ),
        'id?': type('string').describe(
          'ID of this creative. This is a read-only, auto-generated field. Applicable to all creative types.',
        ),
        'idDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of this creative. This is a read-only field. Applicable to all creative types.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creative".',
        ),
        'lastModifiedInfo?': LastModifiedInfoSchema.describe(
          'Creative last modification information. This is a read-only field. Applicable to all creative types.',
        ),
        'latestTraffickedCreativeId?': type('string').describe(
          'Latest Studio trafficked creative ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
        ),
        'mediaDescription?': type('string').describe(
          'Description of the audio or video ad. Applicable to the following creative types: all INSTREAM_VIDEO, INSTREAM_AUDIO, and all VPAID.',
        ),
        'mediaDuration?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe(
            'Creative audio or video duration in seconds. This is a read-only field. Applicable to the following creative types: INSTREAM_VIDEO, INSTREAM_AUDIO, all RICH_MEDIA, and all VPAID.',
          ),
        'name?': type('string').describe(
          'Name of the creative. This is a required field and must be less than 256 characters long. Applicable to all creative types.',
        ),
        'obaIcon?': ObaIconSchema.describe(
          'Online behavioral advertising icon to be added to the creative. Applicable to the following creative types: all INSTREAM_VIDEO.',
        ),
        'overrideCss?': type('string').describe(
          'Override CSS value for rich media creatives. Applicable to the following creative types: all RICH_MEDIA.',
        ),
        'progressOffset?': VideoOffsetSchema.describe(
          'Amount of time to play the video before counting a view. Applicable to the following creative types: all INSTREAM_VIDEO.',
        ),
        'redirectUrl?': type('string').describe(
          'URL of hosted image or hosted video or another ad tag. For INSTREAM_VIDEO_REDIRECT creatives this is the in-stream video redirect URL. The standard for a VAST (Video Ad Serving Template) ad response allows for a redirect link to another VAST 2.0 or 3.0 call. This is a required field when applicable. Applicable to the following creative types: DISPLAY_REDIRECT, INTERNAL_REDIRECT, INTERSTITIAL_INTERNAL_REDIRECT, and INSTREAM_VIDEO_REDIRECT',
        ),
        'renderingId?': type('string').describe(
          'ID of current rendering version. This is a read-only field. Applicable to all creative types.',
        ),
        'renderingIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the rendering ID of this creative. This is a read-only field. Applicable to all creative types.',
        ),
        'requiredFlashPluginVersion?': type('string').describe(
          'The minimum required Flash plugin version for this creative. For example, 11.2.202.235. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
        ),
        'requiredFlashVersion?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The internal Flash version for this creative as calculated by Studio. This is a read-only field. Applicable to the following creative types: FLASH_INPAGE all RICH_MEDIA, and all VPAID. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
        ),
        'size?': SizeSchema.describe(
          'Size associated with this creative. When inserting or updating a creative either the size ID field or size width and height fields can be used. This is a required field when applicable; however for IMAGE, FLASH_INPAGE creatives, and for DISPLAY creatives with a primary asset of type HTML_IMAGE, if left blank, this field will be automatically set using the actual size of the associated image assets. Applicable to the following creative types: DISPLAY, DISPLAY_IMAGE_GALLERY, FLASH_INPAGE, HTML5_BANNER, IMAGE, and all RICH_MEDIA.',
        ),
        'skipOffset?': VideoOffsetSchema.describe(
          'Amount of time to play the video before the skip button appears. Applicable to the following creative types: all INSTREAM_VIDEO.',
        ),
        'skippable?': type('boolean').describe(
          'Whether the user can choose to skip the creative. Applicable to the following creative types: all INSTREAM_VIDEO and all VPAID.',
        ),
        'sslCompliant?': type('boolean').describe(
          'Whether the creative is SSL-compliant. This is a read-only field. Applicable to all creative types.',
        ),
        'sslOverride?': type('boolean').describe(
          "Whether creative should be treated as SSL compliant even if the system scan shows it's not. Applicable to all creative types.",
        ),
        'studioAdvertiserId?': type('string').describe(
          'Studio advertiser ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
        ),
        'studioCreativeId?': type('string').describe(
          'Studio creative ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
        ),
        'studioTraffickedCreativeId?': type('string').describe(
          'Studio trafficked creative ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
        ),
        'subaccountId?': type('string').describe(
          'Subaccount ID of this creative. This field, if left unset, will be auto-generated for both insert and update operations. Applicable to all creative types.',
        ),
        'thirdPartyBackupImageImpressionsUrl?': type('string').describe(
          'Third-party URL used to record backup image impressions. Applicable to the following creative types: all RICH_MEDIA.',
        ),
        'thirdPartyRichMediaImpressionsUrl?': type('string').describe(
          'Third-party URL used to record rich media impressions. Applicable to the following creative types: all RICH_MEDIA.',
        ),
        'thirdPartyUrls?': type(ThirdPartyTrackingUrlSchema)
          .array()
          .describe(
            'Third-party URLs for tracking in-stream creative events. Applicable to the following creative types: all INSTREAM_VIDEO, all INSTREAM_AUDIO, and all VPAID.',
          ),
        'timerCustomEvents?': type(CreativeCustomEventSchema)
          .array()
          .describe(
            'List of timer events configured for the creative. For DISPLAY_IMAGE_GALLERY creatives, these are read-only and auto-generated from clickTags. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, all RICH_MEDIA, and all VPAID. Applicable to DISPLAY when the primary asset is not HTML_IMAGE.',
          ),
        'totalFileSize?': type('string').describe(
          'Combined size of all creative assets. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
        ),
        'type?': type
          .enumerated(
            'IMAGE',
            'DISPLAY_REDIRECT',
            'CUSTOM_DISPLAY',
            'INTERNAL_REDIRECT',
            'CUSTOM_DISPLAY_INTERSTITIAL',
            'INTERSTITIAL_INTERNAL_REDIRECT',
            'TRACKING_TEXT',
            'RICH_MEDIA_DISPLAY_BANNER',
            'RICH_MEDIA_INPAGE_FLOATING',
            'RICH_MEDIA_IM_EXPAND',
            'RICH_MEDIA_DISPLAY_EXPANDING',
            'RICH_MEDIA_DISPLAY_INTERSTITIAL',
            'RICH_MEDIA_DISPLAY_MULTI_FLOATING_INTERSTITIAL',
            'RICH_MEDIA_MOBILE_IN_APP',
            'FLASH_INPAGE',
            'INSTREAM_VIDEO',
            'VPAID_LINEAR_VIDEO',
            'VPAID_NON_LINEAR_VIDEO',
            'INSTREAM_VIDEO_REDIRECT',
            'RICH_MEDIA_PEEL_DOWN',
            'HTML5_BANNER',
            'DISPLAY',
            'DISPLAY_IMAGE_GALLERY',
            'BRAND_SAFE_DEFAULT_INSTREAM_VIDEO',
            'INSTREAM_AUDIO',
          )
          .describe(
            'Type of this creative. This is a required field. Applicable to all creative types. *Note:* FLASH_INPAGE, HTML5_BANNER, and IMAGE are only used for existing creatives. New creatives should use DISPLAY as a replacement for these types.',
          ),
        'universalAdId?': UniversalAdIdSchema.describe(
          'A Universal Ad ID as per the VAST 4.0 spec. Applicable to the following creative types: INSTREAM_AUDIO and INSTREAM_VIDEO and VPAID.',
        ),
        'version?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The version number helps you keep track of multiple versions of your creative in your reports. The version number will always be auto-generated during insert operations to start at 1. For tracking creatives the version cannot be incremented and will always remain at 1. For all other creative types the version can be incremented only by 1 during update operations. In addition, the version will be automatically incremented by 1 when undergoing Rich Media creative merging. Applicable to all creative types.',
        ),
      }),
    )
    .output(CreativeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdCreatives: t.procedure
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
        profileId: 'string',
        id: 'string',
        'accountId?': type('string').describe(
          'Account ID of this creative. This field, if left unset, will be auto-generated for both insert and update operations. Applicable to all creative types.',
        ),
        'active?': type('boolean').describe(
          'Whether the creative is active. Applicable to all creative types.',
        ),
        'adParameters?': type('string').describe(
          'Ad parameters user for VPAID creative. This is a read-only field. Applicable to the following creative types: all VPAID.',
        ),
        'adTagKeys?': type('string[]').describe(
          'Keywords for a Rich Media creative. Keywords let you customize the creative settings of a Rich Media ad running on your site without having to contact the advertiser. You can use keywords to dynamically change the look or functionality of a creative. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
        ),
        'additionalSizes?': type(SizeSchema)
          .array()
          .describe(
            'Additional sizes associated with a responsive creative. When inserting or updating a creative either the size ID field or size width and height fields can be used. Applicable to DISPLAY creatives when the primary asset type is HTML_IMAGE.',
          ),
        'advertiserId?': type('string').describe(
          'Advertiser ID of this creative. This is a required field. Applicable to all creative types.',
        ),
        'allowScriptAccess?': type('boolean').describe(
          'Whether script access is allowed for this creative. This is a read-only and deprecated field which will automatically be set to true on update. Applicable to the following creative types: FLASH_INPAGE.',
        ),
        'archived?': type('boolean').describe(
          'Whether the creative is archived. Applicable to all creative types.',
        ),
        'artworkType?': type(
          "'ARTWORK_TYPE_FLASH' | 'ARTWORK_TYPE_HTML5' | 'ARTWORK_TYPE_MIXED' | 'ARTWORK_TYPE_IMAGE'",
        ).describe(
          'Type of artwork used for the creative. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
        ),
        'authoringSource?': type(
          "'CREATIVE_AUTHORING_SOURCE_DCM' | 'CREATIVE_AUTHORING_SOURCE_DBM' | 'CREATIVE_AUTHORING_SOURCE_STUDIO' | 'CREATIVE_AUTHORING_SOURCE_GWD' | 'CREATIVE_AUTHORING_SOURCE_ACS'",
        ).describe(
          'Source application where creative was authored. Presently, only DBM authored creatives will have this field set. Applicable to all creative types.',
        ),
        'authoringTool?': type("'NINJA' | 'SWIFFY'").describe(
          'Authoring tool for HTML5 banner creatives. This is a read-only field. Applicable to the following creative types: HTML5_BANNER.',
        ),
        'autoAdvanceImages?': type('boolean').describe(
          'Whether images are automatically advanced for image gallery creatives. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY.',
        ),
        'backgroundColor?': type('string').describe(
          'The 6-character HTML color code, beginning with #, for the background of the window area where the Flash file is displayed. Default is white. Applicable to the following creative types: FLASH_INPAGE.',
        ),
        'backupImageClickThroughUrl?': CreativeClickThroughUrlSchema.describe(
          'Click-through URL for backup image. Applicable to ENHANCED_BANNER when the primary asset type is not HTML_IMAGE.',
        ),
        'backupImageFeatures?': type(
          type.enumerated(
            'CSS_FONT_FACE',
            'CSS_BACKGROUND_SIZE',
            'CSS_BORDER_IMAGE',
            'CSS_BORDER_RADIUS',
            'CSS_BOX_SHADOW',
            'CSS_FLEX_BOX',
            'CSS_HSLA',
            'CSS_MULTIPLE_BGS',
            'CSS_OPACITY',
            'CSS_RGBA',
            'CSS_TEXT_SHADOW',
            'CSS_ANIMATIONS',
            'CSS_COLUMNS',
            'CSS_GENERATED_CONTENT',
            'CSS_GRADIENTS',
            'CSS_REFLECTIONS',
            'CSS_TRANSFORMS',
            'CSS_TRANSFORMS3D',
            'CSS_TRANSITIONS',
            'APPLICATION_CACHE',
            'CANVAS',
            'CANVAS_TEXT',
            'DRAG_AND_DROP',
            'HASH_CHANGE',
            'HISTORY',
            'AUDIO',
            'VIDEO',
            'INDEXED_DB',
            'INPUT_ATTR_AUTOCOMPLETE',
            'INPUT_ATTR_AUTOFOCUS',
            'INPUT_ATTR_LIST',
            'INPUT_ATTR_PLACEHOLDER',
            'INPUT_ATTR_MAX',
            'INPUT_ATTR_MIN',
            'INPUT_ATTR_MULTIPLE',
            'INPUT_ATTR_PATTERN',
            'INPUT_ATTR_REQUIRED',
            'INPUT_ATTR_STEP',
            'INPUT_TYPE_SEARCH',
            'INPUT_TYPE_TEL',
            'INPUT_TYPE_URL',
            'INPUT_TYPE_EMAIL',
            'INPUT_TYPE_DATETIME',
            'INPUT_TYPE_DATE',
            'INPUT_TYPE_MONTH',
            'INPUT_TYPE_WEEK',
            'INPUT_TYPE_TIME',
            'INPUT_TYPE_DATETIME_LOCAL',
            'INPUT_TYPE_NUMBER',
            'INPUT_TYPE_RANGE',
            'INPUT_TYPE_COLOR',
            'LOCAL_STORAGE',
            'POST_MESSAGE',
            'SESSION_STORAGE',
            'WEB_SOCKETS',
            'WEB_SQL_DATABASE',
            'WEB_WORKERS',
            'GEO_LOCATION',
            'INLINE_SVG',
            'SMIL',
            'SVG_HREF',
            'SVG_CLIP_PATHS',
            'TOUCH',
            'WEBGL',
            'SVG_FILTERS',
            'SVG_FE_IMAGE',
          ),
        )
          .array()
          .describe(
            "List of feature dependencies that will cause a backup image to be served if the browser that serves the ad does not support them. Feature dependencies are features that a browser must be able to support in order to render your HTML5 creative asset correctly. This field is initially auto-generated to contain all features detected by Campaign Manager for all the assets of this creative and can then be modified by the client. To reset this field, copy over all the creativeAssets' detected features. Applicable to the following creative types: HTML5_BANNER. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.",
          ),
        'backupImageReportingLabel?': type('string').describe(
          'Reporting label used for HTML5 banner backup image. Applicable to the following creative types: DISPLAY when the primary asset type is not HTML_IMAGE.',
        ),
        'backupImageTargetWindow?': TargetWindowSchema.describe(
          'Target window for backup image. Applicable to the following creative types: FLASH_INPAGE and HTML5_BANNER. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
        ),
        'clickTags?': type(ClickTagSchema)
          .array()
          .describe(
            'Click tags of the creative. For DISPLAY, FLASH_INPAGE, and HTML5_BANNER creatives, this is a subset of detected click tags for the assets associated with this creative. After creating a flash asset, detected click tags will be returned in the creativeAssetMetadata. When inserting the creative, populate the creative clickTags field using the creativeAssetMetadata.clickTags field. For DISPLAY_IMAGE_GALLERY creatives, there should be exactly one entry in this list for each image creative asset. A click tag is matched with a corresponding creative asset by matching the clickTag.name field with the creativeAsset.assetIdentifier.name field. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, FLASH_INPAGE, HTML5_BANNER. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
          ),
        'commercialId?': type('string').describe(
          'Industry standard ID assigned to creative for reach and frequency. Applicable to INSTREAM_VIDEO_REDIRECT creatives.',
        ),
        'companionCreatives?': type('string[]').describe(
          'List of companion creatives assigned to an in-Stream video creative. Acceptable values include IDs of existing flash and image creatives. Applicable to the following creative types: all VPAID, all INSTREAM_AUDIO and all INSTREAM_VIDEO with dynamicAssetSelection set to false.',
        ),
        'compatibility?': type(
          "'DISPLAY' | 'DISPLAY_INTERSTITIAL' | 'APP' | 'APP_INTERSTITIAL' | 'IN_STREAM_VIDEO' | 'IN_STREAM_AUDIO'",
        )
          .array()
          .describe(
            'Compatibilities associated with this creative. This is a read-only field. DISPLAY and DISPLAY_INTERSTITIAL refer to rendering either on desktop or on mobile devices or in mobile apps for regular or interstitial ads, respectively. APP and APP_INTERSTITIAL are for rendering in mobile apps. Only pre-existing creatives may have these compatibilities since new creatives will either be assigned DISPLAY or DISPLAY_INTERSTITIAL instead. IN_STREAM_VIDEO refers to rendering in in-stream video ads developed with the VAST standard. IN_STREAM_AUDIO refers to rendering in in-stream audio ads developed with the VAST standard. Applicable to all creative types. Acceptable values are: - "APP" - "APP_INTERSTITIAL" - "IN_STREAM_VIDEO" - "IN_STREAM_AUDIO" - "DISPLAY" - "DISPLAY_INTERSTITIAL" ',
          ),
        'convertFlashToHtml5?': type('boolean').describe(
          "Whether Flash assets associated with the creative need to be automatically converted to HTML5. This flag is enabled by default and users can choose to disable it if they don't want the system to generate and use HTML5 asset for this creative. Applicable to the following creative type: FLASH_INPAGE. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.",
        ),
        'counterCustomEvents?': type(CreativeCustomEventSchema)
          .array()
          .describe(
            'List of counter events configured for the creative. For DISPLAY_IMAGE_GALLERY creatives, these are read-only and auto-generated from clickTags. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, all RICH_MEDIA, and all VPAID.',
          ),
        'creativeAssetSelection?': CreativeAssetSelectionSchema.describe(
          'Required if dynamicAssetSelection is true.',
        ),
        'creativeAssets?': type(CreativeAssetSchema)
          .array()
          .describe(
            'Assets associated with a creative. Applicable to all but the following creative types: INTERNAL_REDIRECT, INTERSTITIAL_INTERNAL_REDIRECT, and REDIRECT',
          ),
        'creativeFieldAssignments?': type(CreativeFieldAssignmentSchema)
          .array()
          .describe(
            'Creative field assignments for this creative. Applicable to all creative types.',
          ),
        'customKeyValues?': type('string[]').describe(
          'Custom key-values for a Rich Media creative. Key-values let you customize the creative settings of a Rich Media ad running on your site without having to contact the advertiser. You can use key-values to dynamically change the look or functionality of a creative. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
        ),
        'dynamicAssetSelection?': type('boolean').describe(
          'Set this to true to enable the use of rules to target individual assets in this creative. When set to true creativeAssetSelection must be set. This also controls asset-level companions. When this is true, companion creatives should be assigned to creative assets. Learn more. Applicable to INSTREAM_VIDEO creatives.',
        ),
        'exitCustomEvents?': type(CreativeCustomEventSchema)
          .array()
          .describe(
            'List of exit events configured for the creative. For DISPLAY and DISPLAY_IMAGE_GALLERY creatives, these are read-only and auto-generated from clickTags, For DISPLAY, an event is also created from the backupImageReportingLabel. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, all RICH_MEDIA, and all VPAID. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
          ),
        'fsCommand?': FsCommandSchema.describe(
          'OpenWindow FSCommand of this creative. This lets the SWF file communicate with either Flash Player or the program hosting Flash Player, such as a web browser. This is only triggered if allowScriptAccess field is true. Applicable to the following creative types: FLASH_INPAGE.',
        ),
        'htmlCode?': type('string').describe(
          'HTML code for the creative. This is a required field when applicable. This field is ignored if htmlCodeLocked is true. Applicable to the following creative types: all CUSTOM, FLASH_INPAGE, and HTML5_BANNER, and all RICH_MEDIA.',
        ),
        'htmlCodeLocked?': type('boolean').describe(
          'Whether HTML code is generated by Campaign Manager or manually entered. Set to true to ignore changes to htmlCode. Applicable to the following creative types: FLASH_INPAGE and HTML5_BANNER.',
        ),
        'idDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of this creative. This is a read-only field. Applicable to all creative types.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creative".',
        ),
        'lastModifiedInfo?': LastModifiedInfoSchema.describe(
          'Creative last modification information. This is a read-only field. Applicable to all creative types.',
        ),
        'latestTraffickedCreativeId?': type('string').describe(
          'Latest Studio trafficked creative ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
        ),
        'mediaDescription?': type('string').describe(
          'Description of the audio or video ad. Applicable to the following creative types: all INSTREAM_VIDEO, INSTREAM_AUDIO, and all VPAID.',
        ),
        'mediaDuration?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe(
            'Creative audio or video duration in seconds. This is a read-only field. Applicable to the following creative types: INSTREAM_VIDEO, INSTREAM_AUDIO, all RICH_MEDIA, and all VPAID.',
          ),
        'name?': type('string').describe(
          'Name of the creative. This is a required field and must be less than 256 characters long. Applicable to all creative types.',
        ),
        'obaIcon?': ObaIconSchema.describe(
          'Online behavioral advertising icon to be added to the creative. Applicable to the following creative types: all INSTREAM_VIDEO.',
        ),
        'overrideCss?': type('string').describe(
          'Override CSS value for rich media creatives. Applicable to the following creative types: all RICH_MEDIA.',
        ),
        'progressOffset?': VideoOffsetSchema.describe(
          'Amount of time to play the video before counting a view. Applicable to the following creative types: all INSTREAM_VIDEO.',
        ),
        'redirectUrl?': type('string').describe(
          'URL of hosted image or hosted video or another ad tag. For INSTREAM_VIDEO_REDIRECT creatives this is the in-stream video redirect URL. The standard for a VAST (Video Ad Serving Template) ad response allows for a redirect link to another VAST 2.0 or 3.0 call. This is a required field when applicable. Applicable to the following creative types: DISPLAY_REDIRECT, INTERNAL_REDIRECT, INTERSTITIAL_INTERNAL_REDIRECT, and INSTREAM_VIDEO_REDIRECT',
        ),
        'renderingId?': type('string').describe(
          'ID of current rendering version. This is a read-only field. Applicable to all creative types.',
        ),
        'renderingIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the rendering ID of this creative. This is a read-only field. Applicable to all creative types.',
        ),
        'requiredFlashPluginVersion?': type('string').describe(
          'The minimum required Flash plugin version for this creative. For example, 11.2.202.235. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
        ),
        'requiredFlashVersion?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The internal Flash version for this creative as calculated by Studio. This is a read-only field. Applicable to the following creative types: FLASH_INPAGE all RICH_MEDIA, and all VPAID. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
        ),
        'size?': SizeSchema.describe(
          'Size associated with this creative. When inserting or updating a creative either the size ID field or size width and height fields can be used. This is a required field when applicable; however for IMAGE, FLASH_INPAGE creatives, and for DISPLAY creatives with a primary asset of type HTML_IMAGE, if left blank, this field will be automatically set using the actual size of the associated image assets. Applicable to the following creative types: DISPLAY, DISPLAY_IMAGE_GALLERY, FLASH_INPAGE, HTML5_BANNER, IMAGE, and all RICH_MEDIA.',
        ),
        'skipOffset?': VideoOffsetSchema.describe(
          'Amount of time to play the video before the skip button appears. Applicable to the following creative types: all INSTREAM_VIDEO.',
        ),
        'skippable?': type('boolean').describe(
          'Whether the user can choose to skip the creative. Applicable to the following creative types: all INSTREAM_VIDEO and all VPAID.',
        ),
        'sslCompliant?': type('boolean').describe(
          'Whether the creative is SSL-compliant. This is a read-only field. Applicable to all creative types.',
        ),
        'sslOverride?': type('boolean').describe(
          "Whether creative should be treated as SSL compliant even if the system scan shows it's not. Applicable to all creative types.",
        ),
        'studioAdvertiserId?': type('string').describe(
          'Studio advertiser ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
        ),
        'studioCreativeId?': type('string').describe(
          'Studio creative ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
        ),
        'studioTraffickedCreativeId?': type('string').describe(
          'Studio trafficked creative ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
        ),
        'subaccountId?': type('string').describe(
          'Subaccount ID of this creative. This field, if left unset, will be auto-generated for both insert and update operations. Applicable to all creative types.',
        ),
        'thirdPartyBackupImageImpressionsUrl?': type('string').describe(
          'Third-party URL used to record backup image impressions. Applicable to the following creative types: all RICH_MEDIA.',
        ),
        'thirdPartyRichMediaImpressionsUrl?': type('string').describe(
          'Third-party URL used to record rich media impressions. Applicable to the following creative types: all RICH_MEDIA.',
        ),
        'thirdPartyUrls?': type(ThirdPartyTrackingUrlSchema)
          .array()
          .describe(
            'Third-party URLs for tracking in-stream creative events. Applicable to the following creative types: all INSTREAM_VIDEO, all INSTREAM_AUDIO, and all VPAID.',
          ),
        'timerCustomEvents?': type(CreativeCustomEventSchema)
          .array()
          .describe(
            'List of timer events configured for the creative. For DISPLAY_IMAGE_GALLERY creatives, these are read-only and auto-generated from clickTags. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, all RICH_MEDIA, and all VPAID. Applicable to DISPLAY when the primary asset is not HTML_IMAGE.',
          ),
        'totalFileSize?': type('string').describe(
          'Combined size of all creative assets. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
        ),
        'type?': type
          .enumerated(
            'IMAGE',
            'DISPLAY_REDIRECT',
            'CUSTOM_DISPLAY',
            'INTERNAL_REDIRECT',
            'CUSTOM_DISPLAY_INTERSTITIAL',
            'INTERSTITIAL_INTERNAL_REDIRECT',
            'TRACKING_TEXT',
            'RICH_MEDIA_DISPLAY_BANNER',
            'RICH_MEDIA_INPAGE_FLOATING',
            'RICH_MEDIA_IM_EXPAND',
            'RICH_MEDIA_DISPLAY_EXPANDING',
            'RICH_MEDIA_DISPLAY_INTERSTITIAL',
            'RICH_MEDIA_DISPLAY_MULTI_FLOATING_INTERSTITIAL',
            'RICH_MEDIA_MOBILE_IN_APP',
            'FLASH_INPAGE',
            'INSTREAM_VIDEO',
            'VPAID_LINEAR_VIDEO',
            'VPAID_NON_LINEAR_VIDEO',
            'INSTREAM_VIDEO_REDIRECT',
            'RICH_MEDIA_PEEL_DOWN',
            'HTML5_BANNER',
            'DISPLAY',
            'DISPLAY_IMAGE_GALLERY',
            'BRAND_SAFE_DEFAULT_INSTREAM_VIDEO',
            'INSTREAM_AUDIO',
          )
          .describe(
            'Type of this creative. This is a required field. Applicable to all creative types. *Note:* FLASH_INPAGE, HTML5_BANNER, and IMAGE are only used for existing creatives. New creatives should use DISPLAY as a replacement for these types.',
          ),
        'universalAdId?': UniversalAdIdSchema.describe(
          'A Universal Ad ID as per the VAST 4.0 spec. Applicable to the following creative types: INSTREAM_AUDIO and INSTREAM_VIDEO and VPAID.',
        ),
        'version?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The version number helps you keep track of multiple versions of your creative in your reports. The version number will always be auto-generated during insert operations to start at 1. For tracking creatives the version cannot be incremented and will always remain at 1. For all other creative types the version can be incremented only by 1 during update operations. In addition, the version will be automatically incremented by 1 when undergoing Rich Media creative merging. Applicable to all creative types.',
        ),
      }),
    )
    .output(CreativeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdCreativesId: t.procedure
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
        profileId: 'string',
        id: 'string',
      }),
    )
    .output(CreativeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdCustomEventsBatchinsert: t.procedure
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
        profileId: 'string',
        'customEvents?': type(CustomEventSchema)
          .array()
          .describe('The set of custom events to insert.'),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEventsBatchInsertRequest".',
        ),
      }),
    )
    .output(CustomEventsBatchInsertResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdDimensionvaluesQuery: t.procedure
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
        profileId: 'string',
        'maxResults?': 'number.integer >= 0 & number.integer <= 100',
        'pageToken?': 'string',
        'dimensionName?': type('string').describe(
          'The name of the dimension for which values should be requested.',
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filters?': type(DimensionFilterSchema)
          .array()
          .describe('The list of filters by which to filter values. The filters are ANDed.'),
        'kind?': type('string').describe(
          'The kind of request this is, in this case dfareporting#dimensionValueRequest .',
        ),
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(DimensionValueListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdDirectorySites: t.procedure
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
        profileId: 'string',
        'acceptsInStreamVideoPlacements?': 'boolean',
        'acceptsInterstitialPlacements?': 'boolean',
        'acceptsPublisherPaidPlacements?': 'boolean',
        'active?': 'boolean',
        'dfpNetworkCode?': 'string',
        'ids?': 'string[]',
        'maxResults?': 'number.integer >= 0 & number.integer <= 1000',
        'pageToken?': 'string',
        'searchString?': 'string',
        'sortField?': "'ID' | 'NAME'",
        'sortOrder?': "'ASCENDING' | 'DESCENDING'",
      }),
    )
    .output(DirectorySitesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdDirectorySites: t.procedure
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
        profileId: 'string',
        'id?': type('string').describe(
          'ID of this directory site. This is a read-only, auto-generated field.',
        ),
        'idDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of this directory site. This is a read-only, auto-generated field.',
        ),
        'inpageTagFormats?': type(
          "'STANDARD' | 'IFRAME_JAVASCRIPT_INPAGE' | 'INTERNAL_REDIRECT_INPAGE' | 'JAVASCRIPT_INPAGE'",
        )
          .array()
          .describe(
            'Tag types for regular placements. Acceptable values are: - "STANDARD" - "IFRAME_JAVASCRIPT_INPAGE" - "INTERNAL_REDIRECT_INPAGE" - "JAVASCRIPT_INPAGE" ',
          ),
        'interstitialTagFormats?': type(
          "'IFRAME_JAVASCRIPT_INTERSTITIAL' | 'INTERNAL_REDIRECT_INTERSTITIAL' | 'JAVASCRIPT_INTERSTITIAL'",
        )
          .array()
          .describe(
            'Tag types for interstitial placements. Acceptable values are: - "IFRAME_JAVASCRIPT_INTERSTITIAL" - "INTERNAL_REDIRECT_INTERSTITIAL" - "JAVASCRIPT_INTERSTITIAL" ',
          ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#directorySite".',
        ),
        'name?': type('string').describe('Name of this directory site.'),
        'settings?': DirectorySiteSettingsSchema.describe('Directory site settings.'),
        'url?': type('string').describe('URL of this directory site.'),
      }),
    )
    .output(DirectorySiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdDirectorySitesId: t.procedure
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
        profileId: 'string',
        id: 'string',
      }),
    )
    .output(DirectorySiteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdDynamicTargetingKeys: t.procedure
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
        profileId: 'string',
        'advertiserId?': 'string',
        'names?': 'string[]',
        'objectId?': 'string',
        'objectType?': "'OBJECT_ADVERTISER' | 'OBJECT_AD' | 'OBJECT_CREATIVE' | 'OBJECT_PLACEMENT'",
      }),
    )
    .output(DynamicTargetingKeysListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdDynamicTargetingKeys: t.procedure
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
        profileId: 'string',
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#dynamicTargetingKey".',
        ),
        'name?': type('string').describe(
          'Name of this dynamic targeting key. This is a required field. Must be less than 256 characters long and cannot contain commas. All characters are converted to lowercase.',
        ),
        'objectId?': type('string').describe(
          'ID of the object of this dynamic targeting key. This is a required field.',
        ),
        'objectType?': type(
          "'OBJECT_ADVERTISER' | 'OBJECT_AD' | 'OBJECT_CREATIVE' | 'OBJECT_PLACEMENT'",
        ).describe('Type of the object of this dynamic targeting key. This is a required field.'),
      }),
    )
    .output(DynamicTargetingKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserprofilesProfileIdDynamicTargetingKeysObjectId: t.procedure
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
        profileId: 'string',
        objectId: 'string',
        name: 'string',
        objectType: "'OBJECT_ADVERTISER' | 'OBJECT_AD' | 'OBJECT_CREATIVE' | 'OBJECT_PLACEMENT'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdEventTags: t.procedure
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
        profileId: 'string',
        'adId?': 'string',
        'advertiserId?': 'string',
        'campaignId?': 'string',
        'definitionsOnly?': 'boolean',
        'enabled?': 'boolean',
        'eventTagTypes?': type(
          "'IMPRESSION_IMAGE_EVENT_TAG' | 'IMPRESSION_JAVASCRIPT_EVENT_TAG' | 'CLICK_THROUGH_EVENT_TAG'",
        ).array(),
        'ids?': 'string[]',
        'searchString?': 'string',
        'sortField?': "'ID' | 'NAME'",
        'sortOrder?': "'ASCENDING' | 'DESCENDING'",
      }),
    )
    .output(EventTagsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdEventTags: t.procedure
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
        profileId: 'string',
        'accountId?': type('string').describe(
          'Account ID of this event tag. This is a read-only field that can be left blank.',
        ),
        'advertiserId?': type('string').describe(
          'Advertiser ID of this event tag. This field or the campaignId field is required on insertion.',
        ),
        'advertiserIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
        ),
        'campaignId?': type('string').describe(
          'Campaign ID of this event tag. This field or the advertiserId field is required on insertion.',
        ),
        'campaignIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the campaign. This is a read-only, auto-generated field.',
        ),
        'enabledByDefault?': type('boolean').describe(
          "Whether this event tag should be automatically enabled for all of the advertiser's campaigns and ads.",
        ),
        'excludeFromAdxRequests?': type('boolean').describe(
          'Whether to remove this event tag from ads that are trafficked through Display & Video 360 to Ad Exchange. This may be useful if the event tag uses a pixel that is unapproved for Ad Exchange bids on one or more networks, such as the Google Display Network.',
        ),
        'id?': type('string').describe(
          'ID of this event tag. This is a read-only, auto-generated field.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#eventTag".',
        ),
        'name?': type('string').describe(
          'Name of this event tag. This is a required field and must be less than 256 characters long.',
        ),
        'siteFilterType?': type("'WHITELIST' | 'BLACKLIST'").describe(
          'Site filter type for this event tag. If no type is specified then the event tag will be applied to all sites.',
        ),
        'siteIds?': type('string[]').describe(
          'Filter list of site IDs associated with this event tag. The siteFilterType determines whether this is a allowlist or blocklist filter.',
        ),
        'sslCompliant?': type('boolean').describe(
          'Whether this tag is SSL-compliant or not. This is a read-only field.',
        ),
        'status?': type("'ENABLED' | 'DISABLED'").describe(
          'Status of this event tag. Must be ENABLED for this event tag to fire. This is a required field.',
        ),
        'subaccountId?': type('string').describe(
          'Subaccount ID of this event tag. This is a read-only field that can be left blank.',
        ),
        'type?': type(
          "'IMPRESSION_IMAGE_EVENT_TAG' | 'IMPRESSION_JAVASCRIPT_EVENT_TAG' | 'CLICK_THROUGH_EVENT_TAG'",
        ).describe(
          'Event tag type. Can be used to specify whether to use a third-party pixel, a third-party JavaScript URL, or a third-party click-through URL for either impression or click tracking. This is a required field.',
        ),
        'url?': type('string').describe(
          'Payload URL for this event tag. The URL on a click-through event tag should have a landing page URL appended to the end of it. This field is required on insertion.',
        ),
        'urlEscapeLevels?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Number of times the landing page URL should be URL-escaped before being appended to the click-through event tag URL. Only applies to click-through event tags as specified by the event tag type.',
        ),
      }),
    )
    .output(EventTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdEventTags: t.procedure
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
        profileId: 'string',
        'accountId?': type('string').describe(
          'Account ID of this event tag. This is a read-only field that can be left blank.',
        ),
        'advertiserId?': type('string').describe(
          'Advertiser ID of this event tag. This field or the campaignId field is required on insertion.',
        ),
        'advertiserIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
        ),
        'campaignId?': type('string').describe(
          'Campaign ID of this event tag. This field or the advertiserId field is required on insertion.',
        ),
        'campaignIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the campaign. This is a read-only, auto-generated field.',
        ),
        'enabledByDefault?': type('boolean').describe(
          "Whether this event tag should be automatically enabled for all of the advertiser's campaigns and ads.",
        ),
        'excludeFromAdxRequests?': type('boolean').describe(
          'Whether to remove this event tag from ads that are trafficked through Display & Video 360 to Ad Exchange. This may be useful if the event tag uses a pixel that is unapproved for Ad Exchange bids on one or more networks, such as the Google Display Network.',
        ),
        'id?': type('string').describe(
          'ID of this event tag. This is a read-only, auto-generated field.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#eventTag".',
        ),
        'name?': type('string').describe(
          'Name of this event tag. This is a required field and must be less than 256 characters long.',
        ),
        'siteFilterType?': type("'WHITELIST' | 'BLACKLIST'").describe(
          'Site filter type for this event tag. If no type is specified then the event tag will be applied to all sites.',
        ),
        'siteIds?': type('string[]').describe(
          'Filter list of site IDs associated with this event tag. The siteFilterType determines whether this is a allowlist or blocklist filter.',
        ),
        'sslCompliant?': type('boolean').describe(
          'Whether this tag is SSL-compliant or not. This is a read-only field.',
        ),
        'status?': type("'ENABLED' | 'DISABLED'").describe(
          'Status of this event tag. Must be ENABLED for this event tag to fire. This is a required field.',
        ),
        'subaccountId?': type('string').describe(
          'Subaccount ID of this event tag. This is a read-only field that can be left blank.',
        ),
        'type?': type(
          "'IMPRESSION_IMAGE_EVENT_TAG' | 'IMPRESSION_JAVASCRIPT_EVENT_TAG' | 'CLICK_THROUGH_EVENT_TAG'",
        ).describe(
          'Event tag type. Can be used to specify whether to use a third-party pixel, a third-party JavaScript URL, or a third-party click-through URL for either impression or click tracking. This is a required field.',
        ),
        'url?': type('string').describe(
          'Payload URL for this event tag. The URL on a click-through event tag should have a landing page URL appended to the end of it. This field is required on insertion.',
        ),
        'urlEscapeLevels?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Number of times the landing page URL should be URL-escaped before being appended to the click-through event tag URL. Only applies to click-through event tags as specified by the event tag type.',
        ),
      }),
    )
    .output(EventTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdEventTags: t.procedure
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
        profileId: 'string',
        id: 'string',
        'accountId?': type('string').describe(
          'Account ID of this event tag. This is a read-only field that can be left blank.',
        ),
        'advertiserId?': type('string').describe(
          'Advertiser ID of this event tag. This field or the campaignId field is required on insertion.',
        ),
        'advertiserIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
        ),
        'campaignId?': type('string').describe(
          'Campaign ID of this event tag. This field or the advertiserId field is required on insertion.',
        ),
        'campaignIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the campaign. This is a read-only, auto-generated field.',
        ),
        'enabledByDefault?': type('boolean').describe(
          "Whether this event tag should be automatically enabled for all of the advertiser's campaigns and ads.",
        ),
        'excludeFromAdxRequests?': type('boolean').describe(
          'Whether to remove this event tag from ads that are trafficked through Display & Video 360 to Ad Exchange. This may be useful if the event tag uses a pixel that is unapproved for Ad Exchange bids on one or more networks, such as the Google Display Network.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#eventTag".',
        ),
        'name?': type('string').describe(
          'Name of this event tag. This is a required field and must be less than 256 characters long.',
        ),
        'siteFilterType?': type("'WHITELIST' | 'BLACKLIST'").describe(
          'Site filter type for this event tag. If no type is specified then the event tag will be applied to all sites.',
        ),
        'siteIds?': type('string[]').describe(
          'Filter list of site IDs associated with this event tag. The siteFilterType determines whether this is a allowlist or blocklist filter.',
        ),
        'sslCompliant?': type('boolean').describe(
          'Whether this tag is SSL-compliant or not. This is a read-only field.',
        ),
        'status?': type("'ENABLED' | 'DISABLED'").describe(
          'Status of this event tag. Must be ENABLED for this event tag to fire. This is a required field.',
        ),
        'subaccountId?': type('string').describe(
          'Subaccount ID of this event tag. This is a read-only field that can be left blank.',
        ),
        'type?': type(
          "'IMPRESSION_IMAGE_EVENT_TAG' | 'IMPRESSION_JAVASCRIPT_EVENT_TAG' | 'CLICK_THROUGH_EVENT_TAG'",
        ).describe(
          'Event tag type. Can be used to specify whether to use a third-party pixel, a third-party JavaScript URL, or a third-party click-through URL for either impression or click tracking. This is a required field.',
        ),
        'url?': type('string').describe(
          'Payload URL for this event tag. The URL on a click-through event tag should have a landing page URL appended to the end of it. This field is required on insertion.',
        ),
        'urlEscapeLevels?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Number of times the landing page URL should be URL-escaped before being appended to the click-through event tag URL. Only applies to click-through event tags as specified by the event tag type.',
        ),
      }),
    )
    .output(EventTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdEventTagsId: t.procedure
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
        profileId: 'string',
        id: 'string',
      }),
    )
    .output(EventTagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserprofilesProfileIdEventTagsId: t.procedure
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
        profileId: 'string',
        id: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdFiles: t.procedure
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
        profileId: 'string',
        'maxResults?': 'number.integer >= 0 & number.integer <= 10',
        'pageToken?': 'string',
        'scope?': "'ALL' | 'MINE' | 'SHARED_WITH_ME'",
        'sortField?': "'ID' | 'LAST_MODIFIED_TIME'",
        'sortOrder?': "'ASCENDING' | 'DESCENDING'",
      }),
    )
    .output(FileListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdFloodlightActivities: t.procedure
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
        profileId: 'string',
        'advertiserId?': 'string',
        'floodlightActivityGroupIds?': 'string[]',
        'floodlightActivityGroupName?': 'string',
        'floodlightActivityGroupTagString?': 'string',
        'floodlightActivityGroupType?': "'COUNTER' | 'SALE'",
        'floodlightConfigurationId?': 'string',
        'ids?': 'string[]',
        'maxResults?': 'number.integer >= 0 & number.integer <= 1000',
        'pageToken?': 'string',
        'searchString?': 'string',
        'sortField?': "'ID' | 'NAME'",
        'sortOrder?': "'ASCENDING' | 'DESCENDING'",
        'tagString?': 'string',
      }),
    )
    .output(FloodlightActivitiesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdFloodlightActivities: t.procedure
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
        profileId: 'string',
        'accountId?': type('string').describe(
          'Account ID of this floodlight activity. This is a read-only field that can be left blank.',
        ),
        'advertiserId?': type('string').describe(
          "Advertiser ID of this floodlight activity. If this field is left blank, the value will be copied over either from the activity group's advertiser or the existing activity's advertiser.",
        ),
        'advertiserIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
        ),
        'attributionEnabled?': type('boolean').describe(
          'Whether the activity is enabled for attribution.',
        ),
        'cacheBustingType?': type(
          "'JAVASCRIPT' | 'ACTIVE_SERVER_PAGE' | 'JSP' | 'PHP' | 'COLD_FUSION'",
        ).describe(
          'Code type used for cache busting in the generated tag. Applicable only when floodlightActivityGroupType is COUNTER and countingMethod is STANDARD_COUNTING or UNIQUE_COUNTING.',
        ),
        'countingMethod?': type(
          "'STANDARD_COUNTING' | 'UNIQUE_COUNTING' | 'SESSION_COUNTING' | 'TRANSACTIONS_COUNTING' | 'ITEMS_SOLD_COUNTING'",
        ).describe(
          'Counting method for conversions for this floodlight activity. This is a required field.',
        ),
        'defaultTags?': type(FloodlightActivityDynamicTagSchema)
          .array()
          .describe('Dynamic floodlight tags.'),
        'expectedUrl?': type('string').describe(
          'URL where this tag will be deployed. If specified, must be less than 256 characters long.',
        ),
        'floodlightActivityGroupId?': type('string').describe(
          'Floodlight activity group ID of this floodlight activity. This is a required field.',
        ),
        'floodlightActivityGroupName?': type('string').describe(
          'Name of the associated floodlight activity group. This is a read-only field.',
        ),
        'floodlightActivityGroupTagString?': type('string').describe(
          'Tag string of the associated floodlight activity group. This is a read-only field.',
        ),
        'floodlightActivityGroupType?': type("'COUNTER' | 'SALE'").describe(
          'Type of the associated floodlight activity group. This is a read-only field.',
        ),
        'floodlightConfigurationId?': type('string').describe(
          "Floodlight configuration ID of this floodlight activity. If this field is left blank, the value will be copied over either from the activity group's floodlight configuration or from the existing activity's floodlight configuration.",
        ),
        'floodlightConfigurationIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the floodlight configuration. This is a read-only, auto-generated field.',
        ),
        'floodlightTagType?': type("'IFRAME' | 'IMAGE' | 'GLOBAL_SITE_TAG'").describe(
          'The type of Floodlight tag this activity will generate. This is a required field.',
        ),
        'id?': type('string').describe(
          'ID of this floodlight activity. This is a read-only, auto-generated field.',
        ),
        'idDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of this floodlight activity. This is a read-only, auto-generated field.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightActivity".',
        ),
        'name?': type('string').describe(
          'Name of this floodlight activity. This is a required field. Must be less than 129 characters long and cannot contain quotes.',
        ),
        'notes?': type('string').describe(
          'General notes or implementation instructions for the tag.',
        ),
        'publisherTags?': type(FloodlightActivityPublisherDynamicTagSchema)
          .array()
          .describe('Publisher dynamic floodlight tags.'),
        'secure?': type('boolean').describe('Whether this tag should use SSL.'),
        'sslCompliant?': type('boolean').describe(
          'Whether the floodlight activity is SSL-compliant. This is a read-only field, its value detected by the system from the floodlight tags.',
        ),
        'sslRequired?': type('boolean').describe(
          'Whether this floodlight activity must be SSL-compliant.',
        ),
        'status?': type(
          "'ACTIVE' | 'ARCHIVED_AND_DISABLED' | 'ARCHIVED' | 'DISABLED_POLICY'",
        ).describe(
          'The status of the activity. This can only be set to ACTIVE or ARCHIVED_AND_DISABLED. The ARCHIVED status is no longer supported and cannot be set for Floodlight activities. The DISABLED_POLICY status indicates that a Floodlight activity is violating Google policy. Contact your account manager for more information.',
        ),
        'subaccountId?': type('string').describe(
          'Subaccount ID of this floodlight activity. This is a read-only field that can be left blank.',
        ),
        'tagFormat?': type("'HTML' | 'XHTML'").describe(
          'Tag format type for the floodlight activity. If left blank, the tag format will default to HTML.',
        ),
        'tagString?': type('string').describe(
          'Value of the cat= parameter in the floodlight tag, which the ad servers use to identify the activity. This is optional: if empty, a new tag string will be generated for you. This string must be 1 to 8 characters long, with valid characters being a-z0-9[ _ ]. This tag string must also be unique among activities of the same activity group. This field is read-only after insertion.',
        ),
        'userDefinedVariableTypes?': type(
          type.enumerated(
            'U1',
            'U2',
            'U3',
            'U4',
            'U5',
            'U6',
            'U7',
            'U8',
            'U9',
            'U10',
            'U11',
            'U12',
            'U13',
            'U14',
            'U15',
            'U16',
            'U17',
            'U18',
            'U19',
            'U20',
            'U21',
            'U22',
            'U23',
            'U24',
            'U25',
            'U26',
            'U27',
            'U28',
            'U29',
            'U30',
            'U31',
            'U32',
            'U33',
            'U34',
            'U35',
            'U36',
            'U37',
            'U38',
            'U39',
            'U40',
            'U41',
            'U42',
            'U43',
            'U44',
            'U45',
            'U46',
            'U47',
            'U48',
            'U49',
            'U50',
            'U51',
            'U52',
            'U53',
            'U54',
            'U55',
            'U56',
            'U57',
            'U58',
            'U59',
            'U60',
            'U61',
            'U62',
            'U63',
            'U64',
            'U65',
            'U66',
            'U67',
            'U68',
            'U69',
            'U70',
            'U71',
            'U72',
            'U73',
            'U74',
            'U75',
            'U76',
            'U77',
            'U78',
            'U79',
            'U80',
            'U81',
            'U82',
            'U83',
            'U84',
            'U85',
            'U86',
            'U87',
            'U88',
            'U89',
            'U90',
            'U91',
            'U92',
            'U93',
            'U94',
            'U95',
            'U96',
            'U97',
            'U98',
            'U99',
            'U100',
          ),
        )
          .array()
          .describe(
            'List of the user-defined variables used by this conversion tag. These map to the "u[1-100]=" in the tags. Each of these can have a user defined type. Acceptable values are U1 to U100, inclusive. ',
          ),
      }),
    )
    .output(FloodlightActivitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdFloodlightActivities: t.procedure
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
        profileId: 'string',
        'accountId?': type('string').describe(
          'Account ID of this floodlight activity. This is a read-only field that can be left blank.',
        ),
        'advertiserId?': type('string').describe(
          "Advertiser ID of this floodlight activity. If this field is left blank, the value will be copied over either from the activity group's advertiser or the existing activity's advertiser.",
        ),
        'advertiserIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
        ),
        'attributionEnabled?': type('boolean').describe(
          'Whether the activity is enabled for attribution.',
        ),
        'cacheBustingType?': type(
          "'JAVASCRIPT' | 'ACTIVE_SERVER_PAGE' | 'JSP' | 'PHP' | 'COLD_FUSION'",
        ).describe(
          'Code type used for cache busting in the generated tag. Applicable only when floodlightActivityGroupType is COUNTER and countingMethod is STANDARD_COUNTING or UNIQUE_COUNTING.',
        ),
        'countingMethod?': type(
          "'STANDARD_COUNTING' | 'UNIQUE_COUNTING' | 'SESSION_COUNTING' | 'TRANSACTIONS_COUNTING' | 'ITEMS_SOLD_COUNTING'",
        ).describe(
          'Counting method for conversions for this floodlight activity. This is a required field.',
        ),
        'defaultTags?': type(FloodlightActivityDynamicTagSchema)
          .array()
          .describe('Dynamic floodlight tags.'),
        'expectedUrl?': type('string').describe(
          'URL where this tag will be deployed. If specified, must be less than 256 characters long.',
        ),
        'floodlightActivityGroupId?': type('string').describe(
          'Floodlight activity group ID of this floodlight activity. This is a required field.',
        ),
        'floodlightActivityGroupName?': type('string').describe(
          'Name of the associated floodlight activity group. This is a read-only field.',
        ),
        'floodlightActivityGroupTagString?': type('string').describe(
          'Tag string of the associated floodlight activity group. This is a read-only field.',
        ),
        'floodlightActivityGroupType?': type("'COUNTER' | 'SALE'").describe(
          'Type of the associated floodlight activity group. This is a read-only field.',
        ),
        'floodlightConfigurationId?': type('string').describe(
          "Floodlight configuration ID of this floodlight activity. If this field is left blank, the value will be copied over either from the activity group's floodlight configuration or from the existing activity's floodlight configuration.",
        ),
        'floodlightConfigurationIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the floodlight configuration. This is a read-only, auto-generated field.',
        ),
        'floodlightTagType?': type("'IFRAME' | 'IMAGE' | 'GLOBAL_SITE_TAG'").describe(
          'The type of Floodlight tag this activity will generate. This is a required field.',
        ),
        'id?': type('string').describe(
          'ID of this floodlight activity. This is a read-only, auto-generated field.',
        ),
        'idDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of this floodlight activity. This is a read-only, auto-generated field.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightActivity".',
        ),
        'name?': type('string').describe(
          'Name of this floodlight activity. This is a required field. Must be less than 129 characters long and cannot contain quotes.',
        ),
        'notes?': type('string').describe(
          'General notes or implementation instructions for the tag.',
        ),
        'publisherTags?': type(FloodlightActivityPublisherDynamicTagSchema)
          .array()
          .describe('Publisher dynamic floodlight tags.'),
        'secure?': type('boolean').describe('Whether this tag should use SSL.'),
        'sslCompliant?': type('boolean').describe(
          'Whether the floodlight activity is SSL-compliant. This is a read-only field, its value detected by the system from the floodlight tags.',
        ),
        'sslRequired?': type('boolean').describe(
          'Whether this floodlight activity must be SSL-compliant.',
        ),
        'status?': type(
          "'ACTIVE' | 'ARCHIVED_AND_DISABLED' | 'ARCHIVED' | 'DISABLED_POLICY'",
        ).describe(
          'The status of the activity. This can only be set to ACTIVE or ARCHIVED_AND_DISABLED. The ARCHIVED status is no longer supported and cannot be set for Floodlight activities. The DISABLED_POLICY status indicates that a Floodlight activity is violating Google policy. Contact your account manager for more information.',
        ),
        'subaccountId?': type('string').describe(
          'Subaccount ID of this floodlight activity. This is a read-only field that can be left blank.',
        ),
        'tagFormat?': type("'HTML' | 'XHTML'").describe(
          'Tag format type for the floodlight activity. If left blank, the tag format will default to HTML.',
        ),
        'tagString?': type('string').describe(
          'Value of the cat= parameter in the floodlight tag, which the ad servers use to identify the activity. This is optional: if empty, a new tag string will be generated for you. This string must be 1 to 8 characters long, with valid characters being a-z0-9[ _ ]. This tag string must also be unique among activities of the same activity group. This field is read-only after insertion.',
        ),
        'userDefinedVariableTypes?': type(
          type.enumerated(
            'U1',
            'U2',
            'U3',
            'U4',
            'U5',
            'U6',
            'U7',
            'U8',
            'U9',
            'U10',
            'U11',
            'U12',
            'U13',
            'U14',
            'U15',
            'U16',
            'U17',
            'U18',
            'U19',
            'U20',
            'U21',
            'U22',
            'U23',
            'U24',
            'U25',
            'U26',
            'U27',
            'U28',
            'U29',
            'U30',
            'U31',
            'U32',
            'U33',
            'U34',
            'U35',
            'U36',
            'U37',
            'U38',
            'U39',
            'U40',
            'U41',
            'U42',
            'U43',
            'U44',
            'U45',
            'U46',
            'U47',
            'U48',
            'U49',
            'U50',
            'U51',
            'U52',
            'U53',
            'U54',
            'U55',
            'U56',
            'U57',
            'U58',
            'U59',
            'U60',
            'U61',
            'U62',
            'U63',
            'U64',
            'U65',
            'U66',
            'U67',
            'U68',
            'U69',
            'U70',
            'U71',
            'U72',
            'U73',
            'U74',
            'U75',
            'U76',
            'U77',
            'U78',
            'U79',
            'U80',
            'U81',
            'U82',
            'U83',
            'U84',
            'U85',
            'U86',
            'U87',
            'U88',
            'U89',
            'U90',
            'U91',
            'U92',
            'U93',
            'U94',
            'U95',
            'U96',
            'U97',
            'U98',
            'U99',
            'U100',
          ),
        )
          .array()
          .describe(
            'List of the user-defined variables used by this conversion tag. These map to the "u[1-100]=" in the tags. Each of these can have a user defined type. Acceptable values are U1 to U100, inclusive. ',
          ),
      }),
    )
    .output(FloodlightActivitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdFloodlightActivities: t.procedure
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
        profileId: 'string',
        id: 'string',
        'accountId?': type('string').describe(
          'Account ID of this floodlight activity. This is a read-only field that can be left blank.',
        ),
        'advertiserId?': type('string').describe(
          "Advertiser ID of this floodlight activity. If this field is left blank, the value will be copied over either from the activity group's advertiser or the existing activity's advertiser.",
        ),
        'advertiserIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
        ),
        'attributionEnabled?': type('boolean').describe(
          'Whether the activity is enabled for attribution.',
        ),
        'cacheBustingType?': type(
          "'JAVASCRIPT' | 'ACTIVE_SERVER_PAGE' | 'JSP' | 'PHP' | 'COLD_FUSION'",
        ).describe(
          'Code type used for cache busting in the generated tag. Applicable only when floodlightActivityGroupType is COUNTER and countingMethod is STANDARD_COUNTING or UNIQUE_COUNTING.',
        ),
        'countingMethod?': type(
          "'STANDARD_COUNTING' | 'UNIQUE_COUNTING' | 'SESSION_COUNTING' | 'TRANSACTIONS_COUNTING' | 'ITEMS_SOLD_COUNTING'",
        ).describe(
          'Counting method for conversions for this floodlight activity. This is a required field.',
        ),
        'defaultTags?': type(FloodlightActivityDynamicTagSchema)
          .array()
          .describe('Dynamic floodlight tags.'),
        'expectedUrl?': type('string').describe(
          'URL where this tag will be deployed. If specified, must be less than 256 characters long.',
        ),
        'floodlightActivityGroupId?': type('string').describe(
          'Floodlight activity group ID of this floodlight activity. This is a required field.',
        ),
        'floodlightActivityGroupName?': type('string').describe(
          'Name of the associated floodlight activity group. This is a read-only field.',
        ),
        'floodlightActivityGroupTagString?': type('string').describe(
          'Tag string of the associated floodlight activity group. This is a read-only field.',
        ),
        'floodlightActivityGroupType?': type("'COUNTER' | 'SALE'").describe(
          'Type of the associated floodlight activity group. This is a read-only field.',
        ),
        'floodlightConfigurationId?': type('string').describe(
          "Floodlight configuration ID of this floodlight activity. If this field is left blank, the value will be copied over either from the activity group's floodlight configuration or from the existing activity's floodlight configuration.",
        ),
        'floodlightConfigurationIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the floodlight configuration. This is a read-only, auto-generated field.',
        ),
        'floodlightTagType?': type("'IFRAME' | 'IMAGE' | 'GLOBAL_SITE_TAG'").describe(
          'The type of Floodlight tag this activity will generate. This is a required field.',
        ),
        'idDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of this floodlight activity. This is a read-only, auto-generated field.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightActivity".',
        ),
        'name?': type('string').describe(
          'Name of this floodlight activity. This is a required field. Must be less than 129 characters long and cannot contain quotes.',
        ),
        'notes?': type('string').describe(
          'General notes or implementation instructions for the tag.',
        ),
        'publisherTags?': type(FloodlightActivityPublisherDynamicTagSchema)
          .array()
          .describe('Publisher dynamic floodlight tags.'),
        'secure?': type('boolean').describe('Whether this tag should use SSL.'),
        'sslCompliant?': type('boolean').describe(
          'Whether the floodlight activity is SSL-compliant. This is a read-only field, its value detected by the system from the floodlight tags.',
        ),
        'sslRequired?': type('boolean').describe(
          'Whether this floodlight activity must be SSL-compliant.',
        ),
        'status?': type(
          "'ACTIVE' | 'ARCHIVED_AND_DISABLED' | 'ARCHIVED' | 'DISABLED_POLICY'",
        ).describe(
          'The status of the activity. This can only be set to ACTIVE or ARCHIVED_AND_DISABLED. The ARCHIVED status is no longer supported and cannot be set for Floodlight activities. The DISABLED_POLICY status indicates that a Floodlight activity is violating Google policy. Contact your account manager for more information.',
        ),
        'subaccountId?': type('string').describe(
          'Subaccount ID of this floodlight activity. This is a read-only field that can be left blank.',
        ),
        'tagFormat?': type("'HTML' | 'XHTML'").describe(
          'Tag format type for the floodlight activity. If left blank, the tag format will default to HTML.',
        ),
        'tagString?': type('string').describe(
          'Value of the cat= parameter in the floodlight tag, which the ad servers use to identify the activity. This is optional: if empty, a new tag string will be generated for you. This string must be 1 to 8 characters long, with valid characters being a-z0-9[ _ ]. This tag string must also be unique among activities of the same activity group. This field is read-only after insertion.',
        ),
        'userDefinedVariableTypes?': type(
          type.enumerated(
            'U1',
            'U2',
            'U3',
            'U4',
            'U5',
            'U6',
            'U7',
            'U8',
            'U9',
            'U10',
            'U11',
            'U12',
            'U13',
            'U14',
            'U15',
            'U16',
            'U17',
            'U18',
            'U19',
            'U20',
            'U21',
            'U22',
            'U23',
            'U24',
            'U25',
            'U26',
            'U27',
            'U28',
            'U29',
            'U30',
            'U31',
            'U32',
            'U33',
            'U34',
            'U35',
            'U36',
            'U37',
            'U38',
            'U39',
            'U40',
            'U41',
            'U42',
            'U43',
            'U44',
            'U45',
            'U46',
            'U47',
            'U48',
            'U49',
            'U50',
            'U51',
            'U52',
            'U53',
            'U54',
            'U55',
            'U56',
            'U57',
            'U58',
            'U59',
            'U60',
            'U61',
            'U62',
            'U63',
            'U64',
            'U65',
            'U66',
            'U67',
            'U68',
            'U69',
            'U70',
            'U71',
            'U72',
            'U73',
            'U74',
            'U75',
            'U76',
            'U77',
            'U78',
            'U79',
            'U80',
            'U81',
            'U82',
            'U83',
            'U84',
            'U85',
            'U86',
            'U87',
            'U88',
            'U89',
            'U90',
            'U91',
            'U92',
            'U93',
            'U94',
            'U95',
            'U96',
            'U97',
            'U98',
            'U99',
            'U100',
          ),
        )
          .array()
          .describe(
            'List of the user-defined variables used by this conversion tag. These map to the "u[1-100]=" in the tags. Each of these can have a user defined type. Acceptable values are U1 to U100, inclusive. ',
          ),
      }),
    )
    .output(FloodlightActivitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdFloodlightActivitiesGeneratetag: t.procedure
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
        profileId: 'string',
        'floodlightActivityId?': 'string',
      }),
    )
    .output(FloodlightActivitiesGenerateTagResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdFloodlightActivitiesId: t.procedure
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
        profileId: 'string',
        id: 'string',
      }),
    )
    .output(FloodlightActivitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserprofilesProfileIdFloodlightActivitiesId: t.procedure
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
        profileId: 'string',
        id: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdFloodlightActivityGroups: t.procedure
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
        profileId: 'string',
        'advertiserId?': 'string',
        'floodlightConfigurationId?': 'string',
        'ids?': 'string[]',
        'maxResults?': 'number.integer >= 0 & number.integer <= 1000',
        'pageToken?': 'string',
        'searchString?': 'string',
        'sortField?': "'ID' | 'NAME'",
        'sortOrder?': "'ASCENDING' | 'DESCENDING'",
        'type?': "'COUNTER' | 'SALE'",
      }),
    )
    .output(FloodlightActivityGroupsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdFloodlightActivityGroups: t.procedure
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
        profileId: 'string',
        'accountId?': type('string').describe(
          'Account ID of this floodlight activity group. This is a read-only field that can be left blank.',
        ),
        'advertiserId?': type('string').describe(
          "Advertiser ID of this floodlight activity group. If this field is left blank, the value will be copied over either from the floodlight configuration's advertiser or from the existing activity group's advertiser.",
        ),
        'advertiserIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
        ),
        'floodlightConfigurationId?': type('string').describe(
          'Floodlight configuration ID of this floodlight activity group. This is a required field.',
        ),
        'floodlightConfigurationIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the floodlight configuration. This is a read-only, auto-generated field.',
        ),
        'id?': type('string').describe(
          'ID of this floodlight activity group. This is a read-only, auto-generated field.',
        ),
        'idDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of this floodlight activity group. This is a read-only, auto-generated field.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightActivityGroup".',
        ),
        'name?': type('string').describe(
          'Name of this floodlight activity group. This is a required field. Must be less than 65 characters long and cannot contain quotes.',
        ),
        'subaccountId?': type('string').describe(
          'Subaccount ID of this floodlight activity group. This is a read-only field that can be left blank.',
        ),
        'tagString?': type('string').describe(
          'Value of the type= parameter in the floodlight tag, which the ad servers use to identify the activity group that the activity belongs to. This is optional: if empty, a new tag string will be generated for you. This string must be 1 to 8 characters long, with valid characters being a-z0-9[ _ ]. This tag string must also be unique among activity groups of the same floodlight configuration. This field is read-only after insertion.',
        ),
        'type?': type("'COUNTER' | 'SALE'").describe(
          'Type of the floodlight activity group. This is a required field that is read-only after insertion.',
        ),
      }),
    )
    .output(FloodlightActivityGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdFloodlightActivityGroups: t.procedure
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
        profileId: 'string',
        'accountId?': type('string').describe(
          'Account ID of this floodlight activity group. This is a read-only field that can be left blank.',
        ),
        'advertiserId?': type('string').describe(
          "Advertiser ID of this floodlight activity group. If this field is left blank, the value will be copied over either from the floodlight configuration's advertiser or from the existing activity group's advertiser.",
        ),
        'advertiserIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
        ),
        'floodlightConfigurationId?': type('string').describe(
          'Floodlight configuration ID of this floodlight activity group. This is a required field.',
        ),
        'floodlightConfigurationIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the floodlight configuration. This is a read-only, auto-generated field.',
        ),
        'id?': type('string').describe(
          'ID of this floodlight activity group. This is a read-only, auto-generated field.',
        ),
        'idDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of this floodlight activity group. This is a read-only, auto-generated field.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightActivityGroup".',
        ),
        'name?': type('string').describe(
          'Name of this floodlight activity group. This is a required field. Must be less than 65 characters long and cannot contain quotes.',
        ),
        'subaccountId?': type('string').describe(
          'Subaccount ID of this floodlight activity group. This is a read-only field that can be left blank.',
        ),
        'tagString?': type('string').describe(
          'Value of the type= parameter in the floodlight tag, which the ad servers use to identify the activity group that the activity belongs to. This is optional: if empty, a new tag string will be generated for you. This string must be 1 to 8 characters long, with valid characters being a-z0-9[ _ ]. This tag string must also be unique among activity groups of the same floodlight configuration. This field is read-only after insertion.',
        ),
        'type?': type("'COUNTER' | 'SALE'").describe(
          'Type of the floodlight activity group. This is a required field that is read-only after insertion.',
        ),
      }),
    )
    .output(FloodlightActivityGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdFloodlightActivityGroups: t.procedure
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
        profileId: 'string',
        id: 'string',
        'accountId?': type('string').describe(
          'Account ID of this floodlight activity group. This is a read-only field that can be left blank.',
        ),
        'advertiserId?': type('string').describe(
          "Advertiser ID of this floodlight activity group. If this field is left blank, the value will be copied over either from the floodlight configuration's advertiser or from the existing activity group's advertiser.",
        ),
        'advertiserIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
        ),
        'floodlightConfigurationId?': type('string').describe(
          'Floodlight configuration ID of this floodlight activity group. This is a required field.',
        ),
        'floodlightConfigurationIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the floodlight configuration. This is a read-only, auto-generated field.',
        ),
        'idDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of this floodlight activity group. This is a read-only, auto-generated field.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightActivityGroup".',
        ),
        'name?': type('string').describe(
          'Name of this floodlight activity group. This is a required field. Must be less than 65 characters long and cannot contain quotes.',
        ),
        'subaccountId?': type('string').describe(
          'Subaccount ID of this floodlight activity group. This is a read-only field that can be left blank.',
        ),
        'tagString?': type('string').describe(
          'Value of the type= parameter in the floodlight tag, which the ad servers use to identify the activity group that the activity belongs to. This is optional: if empty, a new tag string will be generated for you. This string must be 1 to 8 characters long, with valid characters being a-z0-9[ _ ]. This tag string must also be unique among activity groups of the same floodlight configuration. This field is read-only after insertion.',
        ),
        'type?': type("'COUNTER' | 'SALE'").describe(
          'Type of the floodlight activity group. This is a required field that is read-only after insertion.',
        ),
      }),
    )
    .output(FloodlightActivityGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdFloodlightActivityGroupsId: t.procedure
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
        profileId: 'string',
        id: 'string',
      }),
    )
    .output(FloodlightActivityGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdFloodlightConfigurations: t.procedure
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
        profileId: 'string',
        'ids?': 'string[]',
      }),
    )
    .output(FloodlightConfigurationsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdFloodlightConfigurations: t.procedure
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
        profileId: 'string',
        'accountId?': type('string').describe(
          'Account ID of this floodlight configuration. This is a read-only field that can be left blank.',
        ),
        'advertiserId?': type('string').describe(
          'Advertiser ID of the parent advertiser of this floodlight configuration.',
        ),
        'advertiserIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
        ),
        'analyticsDataSharingEnabled?': type('boolean').describe(
          'Whether advertiser data is shared with Google Analytics.',
        ),
        'customViewabilityMetric?': CustomViewabilityMetricSchema.describe(
          'Custom Viewability metric for the floodlight configuration.',
        ),
        'exposureToConversionEnabled?': type('boolean').describe(
          'Whether the exposure-to-conversion report is enabled. This report shows detailed pathway information on up to 10 of the most recent ad exposures seen by a user before converting.',
        ),
        'firstDayOfWeek?': type("'MONDAY' | 'SUNDAY'").describe(
          'Day that will be counted as the first day of the week in reports. This is a required field.',
        ),
        'id?': type('string').describe(
          'ID of this floodlight configuration. This is a read-only, auto-generated field.',
        ),
        'idDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of this floodlight configuration. This is a read-only, auto-generated field.',
        ),
        'inAppAttributionTrackingEnabled?': type('boolean').describe(
          'Whether in-app attribution tracking is enabled.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightConfiguration".',
        ),
        'lookbackConfiguration?': LookbackConfigurationSchema.describe(
          'Lookback window settings for this floodlight configuration.',
        ),
        'naturalSearchConversionAttributionOption?': type(
          "'EXCLUDE_NATURAL_SEARCH_CONVERSION_ATTRIBUTION' | 'INCLUDE_NATURAL_SEARCH_CONVERSION_ATTRIBUTION' | 'INCLUDE_NATURAL_SEARCH_TIERED_CONVERSION_ATTRIBUTION'",
        ).describe('Types of attribution options for natural search conversions.'),
        'omnitureSettings?': OmnitureSettingsSchema.describe(
          'Settings for Campaign Manager Omniture integration.',
        ),
        'subaccountId?': type('string').describe(
          'Subaccount ID of this floodlight configuration. This is a read-only field that can be left blank.',
        ),
        'tagSettings?': TagSettingsSchema.describe(
          'Configuration settings for dynamic and image floodlight tags.',
        ),
        'thirdPartyAuthenticationTokens?': type(ThirdPartyAuthenticationTokenSchema)
          .array()
          .describe('List of third-party authentication tokens enabled for this configuration.'),
        'userDefinedVariableConfigurations?': type(UserDefinedVariableConfigurationSchema)
          .array()
          .describe('List of user defined variables enabled for this configuration.'),
      }),
    )
    .output(FloodlightConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdFloodlightConfigurations: t.procedure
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
        profileId: 'string',
        id: 'string',
        'accountId?': type('string').describe(
          'Account ID of this floodlight configuration. This is a read-only field that can be left blank.',
        ),
        'advertiserId?': type('string').describe(
          'Advertiser ID of the parent advertiser of this floodlight configuration.',
        ),
        'advertiserIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
        ),
        'analyticsDataSharingEnabled?': type('boolean').describe(
          'Whether advertiser data is shared with Google Analytics.',
        ),
        'customViewabilityMetric?': CustomViewabilityMetricSchema.describe(
          'Custom Viewability metric for the floodlight configuration.',
        ),
        'exposureToConversionEnabled?': type('boolean').describe(
          'Whether the exposure-to-conversion report is enabled. This report shows detailed pathway information on up to 10 of the most recent ad exposures seen by a user before converting.',
        ),
        'firstDayOfWeek?': type("'MONDAY' | 'SUNDAY'").describe(
          'Day that will be counted as the first day of the week in reports. This is a required field.',
        ),
        'idDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of this floodlight configuration. This is a read-only, auto-generated field.',
        ),
        'inAppAttributionTrackingEnabled?': type('boolean').describe(
          'Whether in-app attribution tracking is enabled.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightConfiguration".',
        ),
        'lookbackConfiguration?': LookbackConfigurationSchema.describe(
          'Lookback window settings for this floodlight configuration.',
        ),
        'naturalSearchConversionAttributionOption?': type(
          "'EXCLUDE_NATURAL_SEARCH_CONVERSION_ATTRIBUTION' | 'INCLUDE_NATURAL_SEARCH_CONVERSION_ATTRIBUTION' | 'INCLUDE_NATURAL_SEARCH_TIERED_CONVERSION_ATTRIBUTION'",
        ).describe('Types of attribution options for natural search conversions.'),
        'omnitureSettings?': OmnitureSettingsSchema.describe(
          'Settings for Campaign Manager Omniture integration.',
        ),
        'subaccountId?': type('string').describe(
          'Subaccount ID of this floodlight configuration. This is a read-only field that can be left blank.',
        ),
        'tagSettings?': TagSettingsSchema.describe(
          'Configuration settings for dynamic and image floodlight tags.',
        ),
        'thirdPartyAuthenticationTokens?': type(ThirdPartyAuthenticationTokenSchema)
          .array()
          .describe('List of third-party authentication tokens enabled for this configuration.'),
        'userDefinedVariableConfigurations?': type(UserDefinedVariableConfigurationSchema)
          .array()
          .describe('List of user defined variables enabled for this configuration.'),
      }),
    )
    .output(FloodlightConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdFloodlightConfigurationsId: t.procedure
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
        profileId: 'string',
        id: 'string',
      }),
    )
    .output(FloodlightConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdLanguages: t.procedure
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
        profileId: 'string',
      }),
    )
    .output(LanguagesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdMetros: t.procedure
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
        profileId: 'string',
      }),
    )
    .output(MetrosListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdMobileApps: t.procedure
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
        profileId: 'string',
        'directories?': type(
          "'UNKNOWN' | 'APPLE_APP_STORE' | 'GOOGLE_PLAY_STORE' | 'ROKU_APP_STORE' | 'AMAZON_FIRETV_APP_STORE' | 'PLAYSTATION_APP_STORE' | 'APPLE_TV_APP_STORE' | 'XBOX_APP_STORE' | 'SAMSUNG_TV_APP_STORE' | 'ANDROID_TV_APP_STORE' | 'GENERIC_CTV_APP_STORE'",
        ).array(),
        'ids?': 'string[]',
        'maxResults?': 'number.integer >= 0 & number.integer <= 1000',
        'pageToken?': 'string',
        'searchString?': 'string',
      }),
    )
    .output(MobileAppsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdMobileAppsId: t.procedure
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
        profileId: 'string',
        id: 'string',
      }),
    )
    .output(MobileAppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdMobileCarriers: t.procedure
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
        profileId: 'string',
      }),
    )
    .output(MobileCarriersListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdMobileCarriersId: t.procedure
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
        profileId: 'string',
        id: 'string',
      }),
    )
    .output(MobileCarrierSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdOperatingSystemVersions: t.procedure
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
        profileId: 'string',
      }),
    )
    .output(OperatingSystemVersionsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdOperatingSystemVersionsId: t.procedure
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
        profileId: 'string',
        id: 'string',
      }),
    )
    .output(OperatingSystemVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdOperatingSystems: t.procedure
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
        profileId: 'string',
      }),
    )
    .output(OperatingSystemsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdOperatingSystemsDartId: t.procedure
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
        profileId: 'string',
        dartId: 'string',
      }),
    )
    .output(OperatingSystemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdPlacementGroups: t.procedure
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
        profileId: 'string',
        'advertiserIds?': 'string[]',
        'archived?': 'boolean',
        'campaignIds?': 'string[]',
        'contentCategoryIds?': 'string[]',
        'directorySiteIds?': 'string[]',
        'ids?': 'string[]',
        'maxEndDate?': 'string',
        'maxResults?': 'number.integer >= 0 & number.integer <= 800',
        'maxStartDate?': 'string',
        'minEndDate?': 'string',
        'minStartDate?': 'string',
        'pageToken?': 'string',
        'placementGroupType?': "'PLACEMENT_PACKAGE' | 'PLACEMENT_ROADBLOCK'",
        'placementStrategyIds?': 'string[]',
        'pricingTypes?': type(
          "'PRICING_TYPE_CPM' | 'PRICING_TYPE_CPC' | 'PRICING_TYPE_CPA' | 'PRICING_TYPE_FLAT_RATE_IMPRESSIONS' | 'PRICING_TYPE_FLAT_RATE_CLICKS' | 'PRICING_TYPE_CPM_ACTIVEVIEW'",
        ).array(),
        'searchString?': 'string',
        'siteIds?': 'string[]',
        'sortField?': "'ID' | 'NAME'",
        'sortOrder?': "'ASCENDING' | 'DESCENDING'",
      }),
    )
    .output(PlacementGroupsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdPlacementGroups: t.procedure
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
        profileId: 'string',
        'accountId?': type('string').describe(
          'Account ID of this placement group. This is a read-only field that can be left blank.',
        ),
        'advertiserId?': type('string').describe(
          'Advertiser ID of this placement group. This is a required field on insertion.',
        ),
        'advertiserIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
        ),
        'archived?': type('boolean').describe('Whether this placement group is archived.'),
        'campaignId?': type('string').describe(
          'Campaign ID of this placement group. This field is required on insertion.',
        ),
        'campaignIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the campaign. This is a read-only, auto-generated field.',
        ),
        'childPlacementIds?': type('string[]').describe(
          'IDs of placements which are assigned to this placement group. This is a read-only, auto-generated field.',
        ),
        'comment?': type('string').describe('Comments for this placement group.'),
        'contentCategoryId?': type('string').describe(
          'ID of the content category assigned to this placement group.',
        ),
        'createInfo?': LastModifiedInfoSchema.describe(
          'Information about the creation of this placement group. This is a read-only field.',
        ),
        'directorySiteId?': type('string').describe(
          'Directory site ID associated with this placement group. On insert, you must set either this field or the site_id field to specify the site associated with this placement group. This is a required field that is read-only after insertion.',
        ),
        'directorySiteIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the directory site. This is a read-only, auto-generated field.',
        ),
        'externalId?': type('string').describe('External ID for this placement.'),
        'id?': type('string').describe(
          'ID of this placement group. This is a read-only, auto-generated field.',
        ),
        'idDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of this placement group. This is a read-only, auto-generated field.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementGroup".',
        ),
        'lastModifiedInfo?': LastModifiedInfoSchema.describe(
          'Information about the most recent modification of this placement group. This is a read-only field.',
        ),
        'name?': type('string').describe(
          'Name of this placement group. This is a required field and must be less than 256 characters long.',
        ),
        'placementGroupType?': type("'PLACEMENT_PACKAGE' | 'PLACEMENT_ROADBLOCK'").describe(
          'Type of this placement group. A package is a simple group of placements that acts as a single pricing point for a group of tags. A roadblock is a group of placements that not only acts as a single pricing point, but also assumes that all the tags in it will be served at the same time. A roadblock requires one of its assigned placements to be marked as primary for reporting. This field is required on insertion.',
        ),
        'placementStrategyId?': type('string').describe(
          'ID of the placement strategy assigned to this placement group.',
        ),
        'pricingSchedule?': PricingScheduleSchema.describe(
          'Pricing schedule of this placement group. This field is required on insertion.',
        ),
        'primaryPlacementId?': type('string').describe(
          'ID of the primary placement, used to calculate the media cost of a roadblock (placement group). Modifying this field will automatically modify the primary field on all affected roadblock child placements.',
        ),
        'primaryPlacementIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the primary placement. This is a read-only, auto-generated field.',
        ),
        'siteId?': type('string').describe(
          'Site ID associated with this placement group. On insert, you must set either this field or the directorySiteId field to specify the site associated with this placement group. This is a required field that is read-only after insertion.',
        ),
        'siteIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the site. This is a read-only, auto-generated field.',
        ),
        'subaccountId?': type('string').describe(
          'Subaccount ID of this placement group. This is a read-only field that can be left blank.',
        ),
      }),
    )
    .output(PlacementGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdPlacementGroups: t.procedure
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
        profileId: 'string',
        'accountId?': type('string').describe(
          'Account ID of this placement group. This is a read-only field that can be left blank.',
        ),
        'advertiserId?': type('string').describe(
          'Advertiser ID of this placement group. This is a required field on insertion.',
        ),
        'advertiserIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
        ),
        'archived?': type('boolean').describe('Whether this placement group is archived.'),
        'campaignId?': type('string').describe(
          'Campaign ID of this placement group. This field is required on insertion.',
        ),
        'campaignIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the campaign. This is a read-only, auto-generated field.',
        ),
        'childPlacementIds?': type('string[]').describe(
          'IDs of placements which are assigned to this placement group. This is a read-only, auto-generated field.',
        ),
        'comment?': type('string').describe('Comments for this placement group.'),
        'contentCategoryId?': type('string').describe(
          'ID of the content category assigned to this placement group.',
        ),
        'createInfo?': LastModifiedInfoSchema.describe(
          'Information about the creation of this placement group. This is a read-only field.',
        ),
        'directorySiteId?': type('string').describe(
          'Directory site ID associated with this placement group. On insert, you must set either this field or the site_id field to specify the site associated with this placement group. This is a required field that is read-only after insertion.',
        ),
        'directorySiteIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the directory site. This is a read-only, auto-generated field.',
        ),
        'externalId?': type('string').describe('External ID for this placement.'),
        'id?': type('string').describe(
          'ID of this placement group. This is a read-only, auto-generated field.',
        ),
        'idDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of this placement group. This is a read-only, auto-generated field.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementGroup".',
        ),
        'lastModifiedInfo?': LastModifiedInfoSchema.describe(
          'Information about the most recent modification of this placement group. This is a read-only field.',
        ),
        'name?': type('string').describe(
          'Name of this placement group. This is a required field and must be less than 256 characters long.',
        ),
        'placementGroupType?': type("'PLACEMENT_PACKAGE' | 'PLACEMENT_ROADBLOCK'").describe(
          'Type of this placement group. A package is a simple group of placements that acts as a single pricing point for a group of tags. A roadblock is a group of placements that not only acts as a single pricing point, but also assumes that all the tags in it will be served at the same time. A roadblock requires one of its assigned placements to be marked as primary for reporting. This field is required on insertion.',
        ),
        'placementStrategyId?': type('string').describe(
          'ID of the placement strategy assigned to this placement group.',
        ),
        'pricingSchedule?': PricingScheduleSchema.describe(
          'Pricing schedule of this placement group. This field is required on insertion.',
        ),
        'primaryPlacementId?': type('string').describe(
          'ID of the primary placement, used to calculate the media cost of a roadblock (placement group). Modifying this field will automatically modify the primary field on all affected roadblock child placements.',
        ),
        'primaryPlacementIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the primary placement. This is a read-only, auto-generated field.',
        ),
        'siteId?': type('string').describe(
          'Site ID associated with this placement group. On insert, you must set either this field or the directorySiteId field to specify the site associated with this placement group. This is a required field that is read-only after insertion.',
        ),
        'siteIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the site. This is a read-only, auto-generated field.',
        ),
        'subaccountId?': type('string').describe(
          'Subaccount ID of this placement group. This is a read-only field that can be left blank.',
        ),
      }),
    )
    .output(PlacementGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdPlacementGroups: t.procedure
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
        profileId: 'string',
        id: 'string',
        'accountId?': type('string').describe(
          'Account ID of this placement group. This is a read-only field that can be left blank.',
        ),
        'advertiserId?': type('string').describe(
          'Advertiser ID of this placement group. This is a required field on insertion.',
        ),
        'advertiserIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
        ),
        'archived?': type('boolean').describe('Whether this placement group is archived.'),
        'campaignId?': type('string').describe(
          'Campaign ID of this placement group. This field is required on insertion.',
        ),
        'campaignIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the campaign. This is a read-only, auto-generated field.',
        ),
        'childPlacementIds?': type('string[]').describe(
          'IDs of placements which are assigned to this placement group. This is a read-only, auto-generated field.',
        ),
        'comment?': type('string').describe('Comments for this placement group.'),
        'contentCategoryId?': type('string').describe(
          'ID of the content category assigned to this placement group.',
        ),
        'createInfo?': LastModifiedInfoSchema.describe(
          'Information about the creation of this placement group. This is a read-only field.',
        ),
        'directorySiteId?': type('string').describe(
          'Directory site ID associated with this placement group. On insert, you must set either this field or the site_id field to specify the site associated with this placement group. This is a required field that is read-only after insertion.',
        ),
        'directorySiteIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the directory site. This is a read-only, auto-generated field.',
        ),
        'externalId?': type('string').describe('External ID for this placement.'),
        'idDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of this placement group. This is a read-only, auto-generated field.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementGroup".',
        ),
        'lastModifiedInfo?': LastModifiedInfoSchema.describe(
          'Information about the most recent modification of this placement group. This is a read-only field.',
        ),
        'name?': type('string').describe(
          'Name of this placement group. This is a required field and must be less than 256 characters long.',
        ),
        'placementGroupType?': type("'PLACEMENT_PACKAGE' | 'PLACEMENT_ROADBLOCK'").describe(
          'Type of this placement group. A package is a simple group of placements that acts as a single pricing point for a group of tags. A roadblock is a group of placements that not only acts as a single pricing point, but also assumes that all the tags in it will be served at the same time. A roadblock requires one of its assigned placements to be marked as primary for reporting. This field is required on insertion.',
        ),
        'placementStrategyId?': type('string').describe(
          'ID of the placement strategy assigned to this placement group.',
        ),
        'pricingSchedule?': PricingScheduleSchema.describe(
          'Pricing schedule of this placement group. This field is required on insertion.',
        ),
        'primaryPlacementId?': type('string').describe(
          'ID of the primary placement, used to calculate the media cost of a roadblock (placement group). Modifying this field will automatically modify the primary field on all affected roadblock child placements.',
        ),
        'primaryPlacementIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the primary placement. This is a read-only, auto-generated field.',
        ),
        'siteId?': type('string').describe(
          'Site ID associated with this placement group. On insert, you must set either this field or the directorySiteId field to specify the site associated with this placement group. This is a required field that is read-only after insertion.',
        ),
        'siteIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the site. This is a read-only, auto-generated field.',
        ),
        'subaccountId?': type('string').describe(
          'Subaccount ID of this placement group. This is a read-only field that can be left blank.',
        ),
      }),
    )
    .output(PlacementGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdPlacementGroupsId: t.procedure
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
        profileId: 'string',
        id: 'string',
      }),
    )
    .output(PlacementGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdPlacementStrategies: t.procedure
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
        profileId: 'string',
        'ids?': 'string[]',
        'maxResults?': 'number.integer >= 0 & number.integer <= 1000',
        'pageToken?': 'string',
        'searchString?': 'string',
        'sortField?': "'ID' | 'NAME'",
        'sortOrder?': "'ASCENDING' | 'DESCENDING'",
      }),
    )
    .output(PlacementStrategiesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdPlacementStrategies: t.procedure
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
        profileId: 'string',
        'accountId?': type('string').describe(
          'Account ID of this placement strategy.This is a read-only field that can be left blank.',
        ),
        'id?': type('string').describe(
          'ID of this placement strategy. This is a read-only, auto-generated field.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementStrategy".',
        ),
        'name?': type('string').describe(
          'Name of this placement strategy. This is a required field. It must be less than 256 characters long and unique among placement strategies of the same account.',
        ),
      }),
    )
    .output(PlacementStrategySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdPlacementStrategies: t.procedure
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
        profileId: 'string',
        'accountId?': type('string').describe(
          'Account ID of this placement strategy.This is a read-only field that can be left blank.',
        ),
        'id?': type('string').describe(
          'ID of this placement strategy. This is a read-only, auto-generated field.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementStrategy".',
        ),
        'name?': type('string').describe(
          'Name of this placement strategy. This is a required field. It must be less than 256 characters long and unique among placement strategies of the same account.',
        ),
      }),
    )
    .output(PlacementStrategySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdPlacementStrategies: t.procedure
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
        profileId: 'string',
        id: 'string',
        'accountId?': type('string').describe(
          'Account ID of this placement strategy.This is a read-only field that can be left blank.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementStrategy".',
        ),
        'name?': type('string').describe(
          'Name of this placement strategy. This is a required field. It must be less than 256 characters long and unique among placement strategies of the same account.',
        ),
      }),
    )
    .output(PlacementStrategySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdPlacementStrategiesId: t.procedure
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
        profileId: 'string',
        id: 'string',
      }),
    )
    .output(PlacementStrategySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserprofilesProfileIdPlacementStrategiesId: t.procedure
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
        profileId: 'string',
        id: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdPlacements: t.procedure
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
        profileId: 'string',
        'advertiserIds?': 'string[]',
        'archived?': 'boolean',
        'campaignIds?': 'string[]',
        'compatibilities?': type(
          "'DISPLAY' | 'DISPLAY_INTERSTITIAL' | 'APP' | 'APP_INTERSTITIAL' | 'IN_STREAM_VIDEO' | 'IN_STREAM_AUDIO'",
        ).array(),
        'contentCategoryIds?': 'string[]',
        'directorySiteIds?': 'string[]',
        'groupIds?': 'string[]',
        'ids?': 'string[]',
        'maxEndDate?': 'string',
        'maxResults?': 'number.integer >= 0 & number.integer <= 1000',
        'maxStartDate?': 'string',
        'minEndDate?': 'string',
        'minStartDate?': 'string',
        'pageToken?': 'string',
        'paymentSource?': "'PLACEMENT_AGENCY_PAID' | 'PLACEMENT_PUBLISHER_PAID'",
        'placementStrategyIds?': 'string[]',
        'pricingTypes?': type(
          "'PRICING_TYPE_CPM' | 'PRICING_TYPE_CPC' | 'PRICING_TYPE_CPA' | 'PRICING_TYPE_FLAT_RATE_IMPRESSIONS' | 'PRICING_TYPE_FLAT_RATE_CLICKS' | 'PRICING_TYPE_CPM_ACTIVEVIEW'",
        ).array(),
        'searchString?': 'string',
        'siteIds?': 'string[]',
        'sizeIds?': 'string[]',
        'sortField?': "'ID' | 'NAME'",
        'sortOrder?': "'ASCENDING' | 'DESCENDING'",
      }),
    )
    .output(PlacementsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdPlacements: t.procedure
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
        profileId: 'string',
        'accountId?': type('string').describe(
          'Account ID of this placement. This field can be left blank.',
        ),
        'adBlockingOptOut?': type('boolean').describe(
          'Whether this placement opts out of ad blocking. When true, ad blocking is disabled for this placement. When false, the campaign and site settings take effect.',
        ),
        'additionalSizes?': type(SizeSchema)
          .array()
          .describe(
            'Additional sizes associated with this placement. When inserting or updating a placement, only the size ID field is used.',
          ),
        'advertiserId?': type('string').describe(
          'Advertiser ID of this placement. This field can be left blank.',
        ),
        'advertiserIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
        ),
        'archived?': type('boolean').describe('Whether this placement is archived.'),
        'campaignId?': type('string').describe(
          'Campaign ID of this placement. This field is a required field on insertion.',
        ),
        'campaignIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the campaign. This is a read-only, auto-generated field.',
        ),
        'comment?': type('string').describe('Comments for this placement.'),
        'compatibility?': type(
          "'DISPLAY' | 'DISPLAY_INTERSTITIAL' | 'APP' | 'APP_INTERSTITIAL' | 'IN_STREAM_VIDEO' | 'IN_STREAM_AUDIO'",
        ).describe(
          'Placement compatibility. DISPLAY and DISPLAY_INTERSTITIAL refer to rendering on desktop, on mobile devices or in mobile apps for regular or interstitial ads respectively. APP and APP_INTERSTITIAL are no longer allowed for new placement insertions. Instead, use DISPLAY or DISPLAY_INTERSTITIAL. IN_STREAM_VIDEO refers to rendering in in-stream video ads developed with the VAST standard. This field is required on insertion.',
        ),
        'contentCategoryId?': type('string').describe(
          'ID of the content category assigned to this placement.',
        ),
        'createInfo?': LastModifiedInfoSchema.describe(
          'Information about the creation of this placement. This is a read-only field.',
        ),
        'directorySiteId?': type('string').describe(
          'Directory site ID of this placement. On insert, you must set either this field or the siteId field to specify the site associated with this placement. This is a required field that is read-only after insertion.',
        ),
        'directorySiteIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the directory site. This is a read-only, auto-generated field.',
        ),
        'externalId?': type('string').describe('External ID for this placement.'),
        'id?': type('string').describe(
          'ID of this placement. This is a read-only, auto-generated field.',
        ),
        'idDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of this placement. This is a read-only, auto-generated field.',
        ),
        'keyName?': type('string').describe(
          'Key name of this placement. This is a read-only, auto-generated field.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placement".',
        ),
        'lastModifiedInfo?': LastModifiedInfoSchema.describe(
          'Information about the most recent modification of this placement. This is a read-only field.',
        ),
        'lookbackConfiguration?': LookbackConfigurationSchema.describe(
          'Lookback window settings for this placement.',
        ),
        'name?': type('string').describe(
          'Name of this placement.This is a required field and must be less than or equal to 512 characters long.',
        ),
        'paymentApproved?': type('boolean').describe(
          'Whether payment was approved for this placement. This is a read-only field relevant only to publisher-paid placements.',
        ),
        'paymentSource?': type("'PLACEMENT_AGENCY_PAID' | 'PLACEMENT_PUBLISHER_PAID'").describe(
          'Payment source for this placement. This is a required field that is read-only after insertion.',
        ),
        'placementGroupId?': type('string').describe(
          "ID of this placement's group, if applicable.",
        ),
        'placementGroupIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the placement group. This is a read-only, auto-generated field.',
        ),
        'placementStrategyId?': type('string').describe(
          'ID of the placement strategy assigned to this placement.',
        ),
        'pricingSchedule?': PricingScheduleSchema.describe(
          'Pricing schedule of this placement. This field is required on insertion, specifically subfields startDate, endDate and pricingType.',
        ),
        'primary?': type('boolean').describe(
          "Whether this placement is the primary placement of a roadblock (placement group). You cannot change this field from true to false. Setting this field to true will automatically set the primary field on the original primary placement of the roadblock to false, and it will automatically set the roadblock's primaryPlacementId field to the ID of this placement.",
        ),
        'publisherUpdateInfo?': LastModifiedInfoSchema.describe(
          'Information about the last publisher update. This is a read-only field.',
        ),
        'siteId?': type('string').describe(
          'Site ID associated with this placement. On insert, you must set either this field or the directorySiteId field to specify the site associated with this placement. This is a required field that is read-only after insertion.',
        ),
        'siteIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the site. This is a read-only, auto-generated field.',
        ),
        'size?': SizeSchema.describe(
          'Size associated with this placement. When inserting or updating a placement, only the size ID field is used. This field is required on insertion.',
        ),
        'sslRequired?': type('boolean').describe(
          'Whether creatives assigned to this placement must be SSL-compliant.',
        ),
        'status?': type(
          "'PENDING_REVIEW' | 'PAYMENT_ACCEPTED' | 'PAYMENT_REJECTED' | 'ACKNOWLEDGE_REJECTION' | 'ACKNOWLEDGE_ACCEPTANCE' | 'DRAFT'",
        ).describe('Third-party placement status.'),
        'subaccountId?': type('string').describe(
          'Subaccount ID of this placement. This field can be left blank.',
        ),
        'tagFormats?': type(
          type.enumerated(
            'PLACEMENT_TAG_STANDARD',
            'PLACEMENT_TAG_IFRAME_JAVASCRIPT',
            'PLACEMENT_TAG_IFRAME_ILAYER',
            'PLACEMENT_TAG_INTERNAL_REDIRECT',
            'PLACEMENT_TAG_JAVASCRIPT',
            'PLACEMENT_TAG_INTERSTITIAL_IFRAME_JAVASCRIPT',
            'PLACEMENT_TAG_INTERSTITIAL_INTERNAL_REDIRECT',
            'PLACEMENT_TAG_INTERSTITIAL_JAVASCRIPT',
            'PLACEMENT_TAG_CLICK_COMMANDS',
            'PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH',
            'PLACEMENT_TAG_TRACKING',
            'PLACEMENT_TAG_TRACKING_IFRAME',
            'PLACEMENT_TAG_TRACKING_JAVASCRIPT',
            'PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_3',
            'PLACEMENT_TAG_IFRAME_JAVASCRIPT_LEGACY',
            'PLACEMENT_TAG_JAVASCRIPT_LEGACY',
            'PLACEMENT_TAG_INTERSTITIAL_IFRAME_JAVASCRIPT_LEGACY',
            'PLACEMENT_TAG_INTERSTITIAL_JAVASCRIPT_LEGACY',
            'PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_4',
            'PLACEMENT_TAG_TRACKING_THIRD_PARTY_MEASUREMENT',
          ),
        )
          .array()
          .describe(
            'Tag formats to generate for this placement. This field is required on insertion. Acceptable values are: - "PLACEMENT_TAG_STANDARD" - "PLACEMENT_TAG_IFRAME_JAVASCRIPT" - "PLACEMENT_TAG_IFRAME_ILAYER" - "PLACEMENT_TAG_INTERNAL_REDIRECT" - "PLACEMENT_TAG_JAVASCRIPT" - "PLACEMENT_TAG_INTERSTITIAL_IFRAME_JAVASCRIPT" - "PLACEMENT_TAG_INTERSTITIAL_INTERNAL_REDIRECT" - "PLACEMENT_TAG_INTERSTITIAL_JAVASCRIPT" - "PLACEMENT_TAG_CLICK_COMMANDS" - "PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH" - "PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_3" - "PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_4" - "PLACEMENT_TAG_TRACKING" - "PLACEMENT_TAG_TRACKING_IFRAME" - "PLACEMENT_TAG_TRACKING_JAVASCRIPT" ',
          ),
        'tagSetting?': TagSettingSchema.describe('Tag settings for this placement.'),
        'videoActiveViewOptOut?': type('boolean').describe(
          'Whether Verification and ActiveView are disabled for in-stream video creatives for this placement. The same setting videoActiveViewOptOut exists on the site level -- the opt out occurs if either of these settings are true. These settings are distinct from DirectorySites.settings.activeViewOptOut or Sites.siteSettings.activeViewOptOut which only apply to display ads. However, Accounts.activeViewOptOut opts out both video traffic, as well as display ads, from Verification and ActiveView.',
        ),
        'videoSettings?': VideoSettingsSchema.describe(
          'A collection of settings which affect video creatives served through this placement. Applicable to placements with IN_STREAM_VIDEO compatibility.',
        ),
        'vpaidAdapterChoice?': type("'DEFAULT' | 'FLASH' | 'HTML5' | 'BOTH'").describe(
          'VPAID adapter setting for this placement. Controls which VPAID format the measurement adapter will use for in-stream video creatives assigned to this placement. *Note:* Flash is no longer supported. This field now defaults to HTML5 when the following values are provided: FLASH, BOTH.',
        ),
      }),
    )
    .output(PlacementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdPlacements: t.procedure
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
        profileId: 'string',
        'accountId?': type('string').describe(
          'Account ID of this placement. This field can be left blank.',
        ),
        'adBlockingOptOut?': type('boolean').describe(
          'Whether this placement opts out of ad blocking. When true, ad blocking is disabled for this placement. When false, the campaign and site settings take effect.',
        ),
        'additionalSizes?': type(SizeSchema)
          .array()
          .describe(
            'Additional sizes associated with this placement. When inserting or updating a placement, only the size ID field is used.',
          ),
        'advertiserId?': type('string').describe(
          'Advertiser ID of this placement. This field can be left blank.',
        ),
        'advertiserIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
        ),
        'archived?': type('boolean').describe('Whether this placement is archived.'),
        'campaignId?': type('string').describe(
          'Campaign ID of this placement. This field is a required field on insertion.',
        ),
        'campaignIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the campaign. This is a read-only, auto-generated field.',
        ),
        'comment?': type('string').describe('Comments for this placement.'),
        'compatibility?': type(
          "'DISPLAY' | 'DISPLAY_INTERSTITIAL' | 'APP' | 'APP_INTERSTITIAL' | 'IN_STREAM_VIDEO' | 'IN_STREAM_AUDIO'",
        ).describe(
          'Placement compatibility. DISPLAY and DISPLAY_INTERSTITIAL refer to rendering on desktop, on mobile devices or in mobile apps for regular or interstitial ads respectively. APP and APP_INTERSTITIAL are no longer allowed for new placement insertions. Instead, use DISPLAY or DISPLAY_INTERSTITIAL. IN_STREAM_VIDEO refers to rendering in in-stream video ads developed with the VAST standard. This field is required on insertion.',
        ),
        'contentCategoryId?': type('string').describe(
          'ID of the content category assigned to this placement.',
        ),
        'createInfo?': LastModifiedInfoSchema.describe(
          'Information about the creation of this placement. This is a read-only field.',
        ),
        'directorySiteId?': type('string').describe(
          'Directory site ID of this placement. On insert, you must set either this field or the siteId field to specify the site associated with this placement. This is a required field that is read-only after insertion.',
        ),
        'directorySiteIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the directory site. This is a read-only, auto-generated field.',
        ),
        'externalId?': type('string').describe('External ID for this placement.'),
        'id?': type('string').describe(
          'ID of this placement. This is a read-only, auto-generated field.',
        ),
        'idDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of this placement. This is a read-only, auto-generated field.',
        ),
        'keyName?': type('string').describe(
          'Key name of this placement. This is a read-only, auto-generated field.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placement".',
        ),
        'lastModifiedInfo?': LastModifiedInfoSchema.describe(
          'Information about the most recent modification of this placement. This is a read-only field.',
        ),
        'lookbackConfiguration?': LookbackConfigurationSchema.describe(
          'Lookback window settings for this placement.',
        ),
        'name?': type('string').describe(
          'Name of this placement.This is a required field and must be less than or equal to 512 characters long.',
        ),
        'paymentApproved?': type('boolean').describe(
          'Whether payment was approved for this placement. This is a read-only field relevant only to publisher-paid placements.',
        ),
        'paymentSource?': type("'PLACEMENT_AGENCY_PAID' | 'PLACEMENT_PUBLISHER_PAID'").describe(
          'Payment source for this placement. This is a required field that is read-only after insertion.',
        ),
        'placementGroupId?': type('string').describe(
          "ID of this placement's group, if applicable.",
        ),
        'placementGroupIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the placement group. This is a read-only, auto-generated field.',
        ),
        'placementStrategyId?': type('string').describe(
          'ID of the placement strategy assigned to this placement.',
        ),
        'pricingSchedule?': PricingScheduleSchema.describe(
          'Pricing schedule of this placement. This field is required on insertion, specifically subfields startDate, endDate and pricingType.',
        ),
        'primary?': type('boolean').describe(
          "Whether this placement is the primary placement of a roadblock (placement group). You cannot change this field from true to false. Setting this field to true will automatically set the primary field on the original primary placement of the roadblock to false, and it will automatically set the roadblock's primaryPlacementId field to the ID of this placement.",
        ),
        'publisherUpdateInfo?': LastModifiedInfoSchema.describe(
          'Information about the last publisher update. This is a read-only field.',
        ),
        'siteId?': type('string').describe(
          'Site ID associated with this placement. On insert, you must set either this field or the directorySiteId field to specify the site associated with this placement. This is a required field that is read-only after insertion.',
        ),
        'siteIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the site. This is a read-only, auto-generated field.',
        ),
        'size?': SizeSchema.describe(
          'Size associated with this placement. When inserting or updating a placement, only the size ID field is used. This field is required on insertion.',
        ),
        'sslRequired?': type('boolean').describe(
          'Whether creatives assigned to this placement must be SSL-compliant.',
        ),
        'status?': type(
          "'PENDING_REVIEW' | 'PAYMENT_ACCEPTED' | 'PAYMENT_REJECTED' | 'ACKNOWLEDGE_REJECTION' | 'ACKNOWLEDGE_ACCEPTANCE' | 'DRAFT'",
        ).describe('Third-party placement status.'),
        'subaccountId?': type('string').describe(
          'Subaccount ID of this placement. This field can be left blank.',
        ),
        'tagFormats?': type(
          type.enumerated(
            'PLACEMENT_TAG_STANDARD',
            'PLACEMENT_TAG_IFRAME_JAVASCRIPT',
            'PLACEMENT_TAG_IFRAME_ILAYER',
            'PLACEMENT_TAG_INTERNAL_REDIRECT',
            'PLACEMENT_TAG_JAVASCRIPT',
            'PLACEMENT_TAG_INTERSTITIAL_IFRAME_JAVASCRIPT',
            'PLACEMENT_TAG_INTERSTITIAL_INTERNAL_REDIRECT',
            'PLACEMENT_TAG_INTERSTITIAL_JAVASCRIPT',
            'PLACEMENT_TAG_CLICK_COMMANDS',
            'PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH',
            'PLACEMENT_TAG_TRACKING',
            'PLACEMENT_TAG_TRACKING_IFRAME',
            'PLACEMENT_TAG_TRACKING_JAVASCRIPT',
            'PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_3',
            'PLACEMENT_TAG_IFRAME_JAVASCRIPT_LEGACY',
            'PLACEMENT_TAG_JAVASCRIPT_LEGACY',
            'PLACEMENT_TAG_INTERSTITIAL_IFRAME_JAVASCRIPT_LEGACY',
            'PLACEMENT_TAG_INTERSTITIAL_JAVASCRIPT_LEGACY',
            'PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_4',
            'PLACEMENT_TAG_TRACKING_THIRD_PARTY_MEASUREMENT',
          ),
        )
          .array()
          .describe(
            'Tag formats to generate for this placement. This field is required on insertion. Acceptable values are: - "PLACEMENT_TAG_STANDARD" - "PLACEMENT_TAG_IFRAME_JAVASCRIPT" - "PLACEMENT_TAG_IFRAME_ILAYER" - "PLACEMENT_TAG_INTERNAL_REDIRECT" - "PLACEMENT_TAG_JAVASCRIPT" - "PLACEMENT_TAG_INTERSTITIAL_IFRAME_JAVASCRIPT" - "PLACEMENT_TAG_INTERSTITIAL_INTERNAL_REDIRECT" - "PLACEMENT_TAG_INTERSTITIAL_JAVASCRIPT" - "PLACEMENT_TAG_CLICK_COMMANDS" - "PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH" - "PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_3" - "PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_4" - "PLACEMENT_TAG_TRACKING" - "PLACEMENT_TAG_TRACKING_IFRAME" - "PLACEMENT_TAG_TRACKING_JAVASCRIPT" ',
          ),
        'tagSetting?': TagSettingSchema.describe('Tag settings for this placement.'),
        'videoActiveViewOptOut?': type('boolean').describe(
          'Whether Verification and ActiveView are disabled for in-stream video creatives for this placement. The same setting videoActiveViewOptOut exists on the site level -- the opt out occurs if either of these settings are true. These settings are distinct from DirectorySites.settings.activeViewOptOut or Sites.siteSettings.activeViewOptOut which only apply to display ads. However, Accounts.activeViewOptOut opts out both video traffic, as well as display ads, from Verification and ActiveView.',
        ),
        'videoSettings?': VideoSettingsSchema.describe(
          'A collection of settings which affect video creatives served through this placement. Applicable to placements with IN_STREAM_VIDEO compatibility.',
        ),
        'vpaidAdapterChoice?': type("'DEFAULT' | 'FLASH' | 'HTML5' | 'BOTH'").describe(
          'VPAID adapter setting for this placement. Controls which VPAID format the measurement adapter will use for in-stream video creatives assigned to this placement. *Note:* Flash is no longer supported. This field now defaults to HTML5 when the following values are provided: FLASH, BOTH.',
        ),
      }),
    )
    .output(PlacementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdPlacements: t.procedure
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
        profileId: 'string',
        id: 'string',
        'accountId?': type('string').describe(
          'Account ID of this placement. This field can be left blank.',
        ),
        'adBlockingOptOut?': type('boolean').describe(
          'Whether this placement opts out of ad blocking. When true, ad blocking is disabled for this placement. When false, the campaign and site settings take effect.',
        ),
        'additionalSizes?': type(SizeSchema)
          .array()
          .describe(
            'Additional sizes associated with this placement. When inserting or updating a placement, only the size ID field is used.',
          ),
        'advertiserId?': type('string').describe(
          'Advertiser ID of this placement. This field can be left blank.',
        ),
        'advertiserIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
        ),
        'archived?': type('boolean').describe('Whether this placement is archived.'),
        'campaignId?': type('string').describe(
          'Campaign ID of this placement. This field is a required field on insertion.',
        ),
        'campaignIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the campaign. This is a read-only, auto-generated field.',
        ),
        'comment?': type('string').describe('Comments for this placement.'),
        'compatibility?': type(
          "'DISPLAY' | 'DISPLAY_INTERSTITIAL' | 'APP' | 'APP_INTERSTITIAL' | 'IN_STREAM_VIDEO' | 'IN_STREAM_AUDIO'",
        ).describe(
          'Placement compatibility. DISPLAY and DISPLAY_INTERSTITIAL refer to rendering on desktop, on mobile devices or in mobile apps for regular or interstitial ads respectively. APP and APP_INTERSTITIAL are no longer allowed for new placement insertions. Instead, use DISPLAY or DISPLAY_INTERSTITIAL. IN_STREAM_VIDEO refers to rendering in in-stream video ads developed with the VAST standard. This field is required on insertion.',
        ),
        'contentCategoryId?': type('string').describe(
          'ID of the content category assigned to this placement.',
        ),
        'createInfo?': LastModifiedInfoSchema.describe(
          'Information about the creation of this placement. This is a read-only field.',
        ),
        'directorySiteId?': type('string').describe(
          'Directory site ID of this placement. On insert, you must set either this field or the siteId field to specify the site associated with this placement. This is a required field that is read-only after insertion.',
        ),
        'directorySiteIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the directory site. This is a read-only, auto-generated field.',
        ),
        'externalId?': type('string').describe('External ID for this placement.'),
        'idDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of this placement. This is a read-only, auto-generated field.',
        ),
        'keyName?': type('string').describe(
          'Key name of this placement. This is a read-only, auto-generated field.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placement".',
        ),
        'lastModifiedInfo?': LastModifiedInfoSchema.describe(
          'Information about the most recent modification of this placement. This is a read-only field.',
        ),
        'lookbackConfiguration?': LookbackConfigurationSchema.describe(
          'Lookback window settings for this placement.',
        ),
        'name?': type('string').describe(
          'Name of this placement.This is a required field and must be less than or equal to 512 characters long.',
        ),
        'paymentApproved?': type('boolean').describe(
          'Whether payment was approved for this placement. This is a read-only field relevant only to publisher-paid placements.',
        ),
        'paymentSource?': type("'PLACEMENT_AGENCY_PAID' | 'PLACEMENT_PUBLISHER_PAID'").describe(
          'Payment source for this placement. This is a required field that is read-only after insertion.',
        ),
        'placementGroupId?': type('string').describe(
          "ID of this placement's group, if applicable.",
        ),
        'placementGroupIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the placement group. This is a read-only, auto-generated field.',
        ),
        'placementStrategyId?': type('string').describe(
          'ID of the placement strategy assigned to this placement.',
        ),
        'pricingSchedule?': PricingScheduleSchema.describe(
          'Pricing schedule of this placement. This field is required on insertion, specifically subfields startDate, endDate and pricingType.',
        ),
        'primary?': type('boolean').describe(
          "Whether this placement is the primary placement of a roadblock (placement group). You cannot change this field from true to false. Setting this field to true will automatically set the primary field on the original primary placement of the roadblock to false, and it will automatically set the roadblock's primaryPlacementId field to the ID of this placement.",
        ),
        'publisherUpdateInfo?': LastModifiedInfoSchema.describe(
          'Information about the last publisher update. This is a read-only field.',
        ),
        'siteId?': type('string').describe(
          'Site ID associated with this placement. On insert, you must set either this field or the directorySiteId field to specify the site associated with this placement. This is a required field that is read-only after insertion.',
        ),
        'siteIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the site. This is a read-only, auto-generated field.',
        ),
        'size?': SizeSchema.describe(
          'Size associated with this placement. When inserting or updating a placement, only the size ID field is used. This field is required on insertion.',
        ),
        'sslRequired?': type('boolean').describe(
          'Whether creatives assigned to this placement must be SSL-compliant.',
        ),
        'status?': type(
          "'PENDING_REVIEW' | 'PAYMENT_ACCEPTED' | 'PAYMENT_REJECTED' | 'ACKNOWLEDGE_REJECTION' | 'ACKNOWLEDGE_ACCEPTANCE' | 'DRAFT'",
        ).describe('Third-party placement status.'),
        'subaccountId?': type('string').describe(
          'Subaccount ID of this placement. This field can be left blank.',
        ),
        'tagFormats?': type(
          type.enumerated(
            'PLACEMENT_TAG_STANDARD',
            'PLACEMENT_TAG_IFRAME_JAVASCRIPT',
            'PLACEMENT_TAG_IFRAME_ILAYER',
            'PLACEMENT_TAG_INTERNAL_REDIRECT',
            'PLACEMENT_TAG_JAVASCRIPT',
            'PLACEMENT_TAG_INTERSTITIAL_IFRAME_JAVASCRIPT',
            'PLACEMENT_TAG_INTERSTITIAL_INTERNAL_REDIRECT',
            'PLACEMENT_TAG_INTERSTITIAL_JAVASCRIPT',
            'PLACEMENT_TAG_CLICK_COMMANDS',
            'PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH',
            'PLACEMENT_TAG_TRACKING',
            'PLACEMENT_TAG_TRACKING_IFRAME',
            'PLACEMENT_TAG_TRACKING_JAVASCRIPT',
            'PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_3',
            'PLACEMENT_TAG_IFRAME_JAVASCRIPT_LEGACY',
            'PLACEMENT_TAG_JAVASCRIPT_LEGACY',
            'PLACEMENT_TAG_INTERSTITIAL_IFRAME_JAVASCRIPT_LEGACY',
            'PLACEMENT_TAG_INTERSTITIAL_JAVASCRIPT_LEGACY',
            'PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_4',
            'PLACEMENT_TAG_TRACKING_THIRD_PARTY_MEASUREMENT',
          ),
        )
          .array()
          .describe(
            'Tag formats to generate for this placement. This field is required on insertion. Acceptable values are: - "PLACEMENT_TAG_STANDARD" - "PLACEMENT_TAG_IFRAME_JAVASCRIPT" - "PLACEMENT_TAG_IFRAME_ILAYER" - "PLACEMENT_TAG_INTERNAL_REDIRECT" - "PLACEMENT_TAG_JAVASCRIPT" - "PLACEMENT_TAG_INTERSTITIAL_IFRAME_JAVASCRIPT" - "PLACEMENT_TAG_INTERSTITIAL_INTERNAL_REDIRECT" - "PLACEMENT_TAG_INTERSTITIAL_JAVASCRIPT" - "PLACEMENT_TAG_CLICK_COMMANDS" - "PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH" - "PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_3" - "PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_4" - "PLACEMENT_TAG_TRACKING" - "PLACEMENT_TAG_TRACKING_IFRAME" - "PLACEMENT_TAG_TRACKING_JAVASCRIPT" ',
          ),
        'tagSetting?': TagSettingSchema.describe('Tag settings for this placement.'),
        'videoActiveViewOptOut?': type('boolean').describe(
          'Whether Verification and ActiveView are disabled for in-stream video creatives for this placement. The same setting videoActiveViewOptOut exists on the site level -- the opt out occurs if either of these settings are true. These settings are distinct from DirectorySites.settings.activeViewOptOut or Sites.siteSettings.activeViewOptOut which only apply to display ads. However, Accounts.activeViewOptOut opts out both video traffic, as well as display ads, from Verification and ActiveView.',
        ),
        'videoSettings?': VideoSettingsSchema.describe(
          'A collection of settings which affect video creatives served through this placement. Applicable to placements with IN_STREAM_VIDEO compatibility.',
        ),
        'vpaidAdapterChoice?': type("'DEFAULT' | 'FLASH' | 'HTML5' | 'BOTH'").describe(
          'VPAID adapter setting for this placement. Controls which VPAID format the measurement adapter will use for in-stream video creatives assigned to this placement. *Note:* Flash is no longer supported. This field now defaults to HTML5 when the following values are provided: FLASH, BOTH.',
        ),
      }),
    )
    .output(PlacementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdPlacementsGeneratetags: t.procedure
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
        profileId: 'string',
        'campaignId?': 'string',
        'placementIds?': 'string[]',
        'tagFormats?': type(
          type.enumerated(
            'PLACEMENT_TAG_STANDARD',
            'PLACEMENT_TAG_IFRAME_JAVASCRIPT',
            'PLACEMENT_TAG_IFRAME_ILAYER',
            'PLACEMENT_TAG_INTERNAL_REDIRECT',
            'PLACEMENT_TAG_JAVASCRIPT',
            'PLACEMENT_TAG_INTERSTITIAL_IFRAME_JAVASCRIPT',
            'PLACEMENT_TAG_INTERSTITIAL_INTERNAL_REDIRECT',
            'PLACEMENT_TAG_INTERSTITIAL_JAVASCRIPT',
            'PLACEMENT_TAG_CLICK_COMMANDS',
            'PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH',
            'PLACEMENT_TAG_TRACKING',
            'PLACEMENT_TAG_TRACKING_IFRAME',
            'PLACEMENT_TAG_TRACKING_JAVASCRIPT',
            'PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_3',
            'PLACEMENT_TAG_IFRAME_JAVASCRIPT_LEGACY',
            'PLACEMENT_TAG_JAVASCRIPT_LEGACY',
            'PLACEMENT_TAG_INTERSTITIAL_IFRAME_JAVASCRIPT_LEGACY',
            'PLACEMENT_TAG_INTERSTITIAL_JAVASCRIPT_LEGACY',
            'PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_4',
            'PLACEMENT_TAG_TRACKING_THIRD_PARTY_MEASUREMENT',
          ),
        ).array(),
      }),
    )
    .output(PlacementsGenerateTagsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdPlacementsId: t.procedure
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
        profileId: 'string',
        id: 'string',
      }),
    )
    .output(PlacementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdPlatformTypes: t.procedure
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
        profileId: 'string',
      }),
    )
    .output(PlatformTypesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdPlatformTypesId: t.procedure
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
        profileId: 'string',
        id: 'string',
      }),
    )
    .output(PlatformTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdPostalCodes: t.procedure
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
        profileId: 'string',
      }),
    )
    .output(PostalCodesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdPostalCodesCode: t.procedure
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
        profileId: 'string',
        code: 'string',
      }),
    )
    .output(PostalCodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdProjects: t.procedure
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
        profileId: 'string',
        'advertiserIds?': 'string[]',
        'ids?': 'string[]',
        'maxResults?': 'number.integer >= 0 & number.integer <= 1000',
        'pageToken?': 'string',
        'searchString?': 'string',
        'sortField?': "'ID' | 'NAME'",
        'sortOrder?': "'ASCENDING' | 'DESCENDING'",
      }),
    )
    .output(ProjectsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdProjectsId: t.procedure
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
        profileId: 'string',
        id: 'string',
      }),
    )
    .output(ProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdProjectsProjectIdInventoryItems: t.procedure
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
        profileId: 'string',
        projectId: 'string',
        'ids?': 'string[]',
        'inPlan?': 'boolean',
        'maxResults?': 'number.integer >= 0 & number.integer <= 1000',
        'orderId?': 'string[]',
        'pageToken?': 'string',
        'siteId?': 'string[]',
        'sortField?': "'ID' | 'NAME'",
        'sortOrder?': "'ASCENDING' | 'DESCENDING'",
        'type?': "'PLANNING_PLACEMENT_TYPE_REGULAR' | 'PLANNING_PLACEMENT_TYPE_CREDIT'",
      }),
    )
    .output(InventoryItemsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdProjectsProjectIdInventoryItemsId: t.procedure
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
        profileId: 'string',
        projectId: 'string',
        id: 'string',
      }),
    )
    .output(InventoryItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdProjectsProjectIdOrderDocuments: t.procedure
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
        profileId: 'string',
        projectId: 'string',
        'approved?': 'boolean',
        'ids?': 'string[]',
        'maxResults?': 'number.integer >= 0 & number.integer <= 1000',
        'orderId?': 'string[]',
        'pageToken?': 'string',
        'searchString?': 'string',
        'siteId?': 'string[]',
        'sortField?': "'ID' | 'NAME'",
        'sortOrder?': "'ASCENDING' | 'DESCENDING'",
      }),
    )
    .output(OrderDocumentsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdProjectsProjectIdOrderDocumentsId: t.procedure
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
        profileId: 'string',
        projectId: 'string',
        id: 'string',
      }),
    )
    .output(OrderDocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdProjectsProjectIdOrders: t.procedure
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
        profileId: 'string',
        projectId: 'string',
        'ids?': 'string[]',
        'maxResults?': 'number.integer >= 0 & number.integer <= 1000',
        'pageToken?': 'string',
        'searchString?': 'string',
        'siteId?': 'string[]',
        'sortField?': "'ID' | 'NAME'",
        'sortOrder?': "'ASCENDING' | 'DESCENDING'",
      }),
    )
    .output(OrdersListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdProjectsProjectIdOrdersId: t.procedure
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
        profileId: 'string',
        projectId: 'string',
        id: 'string',
      }),
    )
    .output(OrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdRegions: t.procedure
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
        profileId: 'string',
      }),
    )
    .output(RegionsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdRemarketingListShares: t.procedure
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
        profileId: 'string',
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#remarketingListShare".',
        ),
        'remarketingListId?': type('string').describe(
          'Remarketing list ID. This is a read-only, auto-generated field.',
        ),
        'sharedAccountIds?': type('string[]').describe(
          'Accounts that the remarketing list is shared with.',
        ),
        'sharedAdvertiserIds?': type('string[]').describe(
          'Advertisers that the remarketing list is shared with.',
        ),
      }),
    )
    .output(RemarketingListShareSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdRemarketingListShares: t.procedure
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
        profileId: 'string',
        id: 'string',
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#remarketingListShare".',
        ),
        'remarketingListId?': type('string').describe(
          'Remarketing list ID. This is a read-only, auto-generated field.',
        ),
        'sharedAccountIds?': type('string[]').describe(
          'Accounts that the remarketing list is shared with.',
        ),
        'sharedAdvertiserIds?': type('string[]').describe(
          'Advertisers that the remarketing list is shared with.',
        ),
      }),
    )
    .output(RemarketingListShareSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdRemarketingListSharesRemarketingListId: t.procedure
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
        profileId: 'string',
        remarketingListId: 'string',
      }),
    )
    .output(RemarketingListShareSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdRemarketingLists: t.procedure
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
        profileId: 'string',
        advertiserId: 'string',
        'active?': 'boolean',
        'floodlightActivityId?': 'string',
        'maxResults?': 'number.integer >= 0 & number.integer <= 1000',
        'name?': 'string',
        'pageToken?': 'string',
        'sortField?': "'ID' | 'NAME'",
        'sortOrder?': "'ASCENDING' | 'DESCENDING'",
      }),
    )
    .output(RemarketingListsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdRemarketingLists: t.procedure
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
        profileId: 'string',
        'accountId?': type('string').describe(
          'Account ID of this remarketing list. This is a read-only, auto-generated field that is only returned in GET requests.',
        ),
        'active?': type('boolean').describe('Whether this remarketing list is active.'),
        'advertiserId?': type('string').describe(
          'Dimension value for the advertiser ID that owns this remarketing list. This is a required field.',
        ),
        'advertiserIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
        ),
        'description?': type('string').describe('Remarketing list description.'),
        'id?': type('string').describe(
          'Remarketing list ID. This is a read-only, auto-generated field.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#remarketingList".',
        ),
        'lifeSpan?': type('string').describe(
          'Number of days that a user should remain in the remarketing list without an impression. Acceptable values are 1 to 540, inclusive.',
        ),
        'listPopulationRule?': ListPopulationRuleSchema.describe(
          'Rule used to populate the remarketing list with users.',
        ),
        'listSize?': type('string').describe(
          'Number of users currently in the list. This is a read-only field.',
        ),
        'listSource?': type(
          "'REMARKETING_LIST_SOURCE_OTHER' | 'REMARKETING_LIST_SOURCE_ADX' | 'REMARKETING_LIST_SOURCE_DFP' | 'REMARKETING_LIST_SOURCE_XFP' | 'REMARKETING_LIST_SOURCE_DFA' | 'REMARKETING_LIST_SOURCE_GA' | 'REMARKETING_LIST_SOURCE_YOUTUBE' | 'REMARKETING_LIST_SOURCE_DBM' | 'REMARKETING_LIST_SOURCE_GPLUS' | 'REMARKETING_LIST_SOURCE_DMP' | 'REMARKETING_LIST_SOURCE_PLAY_STORE'",
        ).describe('Product from which this remarketing list was originated.'),
        'name?': type('string').describe(
          'Name of the remarketing list. This is a required field. Must be no greater than 128 characters long.',
        ),
        'subaccountId?': type('string').describe(
          'Subaccount ID of this remarketing list. This is a read-only, auto-generated field that is only returned in GET requests.',
        ),
      }),
    )
    .output(RemarketingListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdRemarketingLists: t.procedure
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
        profileId: 'string',
        'accountId?': type('string').describe(
          'Account ID of this remarketing list. This is a read-only, auto-generated field that is only returned in GET requests.',
        ),
        'active?': type('boolean').describe('Whether this remarketing list is active.'),
        'advertiserId?': type('string').describe(
          'Dimension value for the advertiser ID that owns this remarketing list. This is a required field.',
        ),
        'advertiserIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
        ),
        'description?': type('string').describe('Remarketing list description.'),
        'id?': type('string').describe(
          'Remarketing list ID. This is a read-only, auto-generated field.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#remarketingList".',
        ),
        'lifeSpan?': type('string').describe(
          'Number of days that a user should remain in the remarketing list without an impression. Acceptable values are 1 to 540, inclusive.',
        ),
        'listPopulationRule?': ListPopulationRuleSchema.describe(
          'Rule used to populate the remarketing list with users.',
        ),
        'listSize?': type('string').describe(
          'Number of users currently in the list. This is a read-only field.',
        ),
        'listSource?': type(
          "'REMARKETING_LIST_SOURCE_OTHER' | 'REMARKETING_LIST_SOURCE_ADX' | 'REMARKETING_LIST_SOURCE_DFP' | 'REMARKETING_LIST_SOURCE_XFP' | 'REMARKETING_LIST_SOURCE_DFA' | 'REMARKETING_LIST_SOURCE_GA' | 'REMARKETING_LIST_SOURCE_YOUTUBE' | 'REMARKETING_LIST_SOURCE_DBM' | 'REMARKETING_LIST_SOURCE_GPLUS' | 'REMARKETING_LIST_SOURCE_DMP' | 'REMARKETING_LIST_SOURCE_PLAY_STORE'",
        ).describe('Product from which this remarketing list was originated.'),
        'name?': type('string').describe(
          'Name of the remarketing list. This is a required field. Must be no greater than 128 characters long.',
        ),
        'subaccountId?': type('string').describe(
          'Subaccount ID of this remarketing list. This is a read-only, auto-generated field that is only returned in GET requests.',
        ),
      }),
    )
    .output(RemarketingListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdRemarketingLists: t.procedure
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
        profileId: 'string',
        id: 'string',
        'accountId?': type('string').describe(
          'Account ID of this remarketing list. This is a read-only, auto-generated field that is only returned in GET requests.',
        ),
        'active?': type('boolean').describe('Whether this remarketing list is active.'),
        'advertiserId?': type('string').describe(
          'Dimension value for the advertiser ID that owns this remarketing list. This is a required field.',
        ),
        'advertiserIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
        ),
        'description?': type('string').describe('Remarketing list description.'),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#remarketingList".',
        ),
        'lifeSpan?': type('string').describe(
          'Number of days that a user should remain in the remarketing list without an impression. Acceptable values are 1 to 540, inclusive.',
        ),
        'listPopulationRule?': ListPopulationRuleSchema.describe(
          'Rule used to populate the remarketing list with users.',
        ),
        'listSize?': type('string').describe(
          'Number of users currently in the list. This is a read-only field.',
        ),
        'listSource?': type(
          "'REMARKETING_LIST_SOURCE_OTHER' | 'REMARKETING_LIST_SOURCE_ADX' | 'REMARKETING_LIST_SOURCE_DFP' | 'REMARKETING_LIST_SOURCE_XFP' | 'REMARKETING_LIST_SOURCE_DFA' | 'REMARKETING_LIST_SOURCE_GA' | 'REMARKETING_LIST_SOURCE_YOUTUBE' | 'REMARKETING_LIST_SOURCE_DBM' | 'REMARKETING_LIST_SOURCE_GPLUS' | 'REMARKETING_LIST_SOURCE_DMP' | 'REMARKETING_LIST_SOURCE_PLAY_STORE'",
        ).describe('Product from which this remarketing list was originated.'),
        'name?': type('string').describe(
          'Name of the remarketing list. This is a required field. Must be no greater than 128 characters long.',
        ),
        'subaccountId?': type('string').describe(
          'Subaccount ID of this remarketing list. This is a read-only, auto-generated field that is only returned in GET requests.',
        ),
      }),
    )
    .output(RemarketingListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdRemarketingListsId: t.procedure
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
        profileId: 'string',
        id: 'string',
      }),
    )
    .output(RemarketingListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdReports: t.procedure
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
        profileId: 'string',
        'maxResults?': 'number.integer >= 0 & number.integer <= 10',
        'pageToken?': 'string',
        'scope?': "'ALL' | 'MINE'",
        'sortField?': "'ID' | 'LAST_MODIFIED_TIME' | 'NAME'",
        'sortOrder?': "'ASCENDING' | 'DESCENDING'",
      }),
    )
    .output(ReportListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdReports: t.procedure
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
        profileId: 'string',
        'accountId?': type('string').describe('The account ID to which this report belongs.'),
        'criteria?': type({
          'activities?': ActivitiesSchema.describe('Activity group.'),
          'customRichMediaEvents?': CustomRichMediaEventsSchema.describe(
            'Custom Rich Media Events group.',
          ),
          'dateRange?': DateRangeSchema.describe(
            'The date range for which this report should be run.',
          ),
          'dimensionFilters?': type(DimensionValueSchema)
            .array()
            .describe(
              'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
            ),
          'dimensions?': type(SortedDimensionSchema)
            .array()
            .describe('The list of standard dimensions the report should include.'),
          'metricNames?': type('string[]').describe(
            'The list of names of metrics the report should include.',
          ),
        }).describe('The report criteria for a report of type "STANDARD".'),
        'crossDimensionReachCriteria?': type({
          'breakdown?': type(SortedDimensionSchema)
            .array()
            .describe('The list of dimensions the report should include.'),
          'dateRange?': DateRangeSchema.describe('The date range this report should be run for.'),
          'dimension?': type(
            "'ADVERTISER' | 'CAMPAIGN' | 'SITE_BY_ADVERTISER' | 'SITE_BY_CAMPAIGN'",
          ).describe('The dimension option.'),
          'dimensionFilters?': type(DimensionValueSchema)
            .array()
            .describe('The list of filters on which dimensions are filtered.'),
          'metricNames?': type('string[]').describe(
            'The list of names of metrics the report should include.',
          ),
          'overlapMetricNames?': type('string[]').describe(
            'The list of names of overlap metrics the report should include.',
          ),
          'pivoted?': type('boolean').describe(
            'Whether the report is pivoted or not. Defaults to true.',
          ),
        }).describe('The report criteria for a report of type "CROSS_DIMENSION_REACH".'),
        'delivery?': type({
          'emailOwner?': type('boolean').describe(
            'Whether the report should be emailed to the report owner.',
          ),
          'emailOwnerDeliveryType?': type("'LINK' | 'ATTACHMENT'").describe(
            'The type of delivery for the owner to receive, if enabled.',
          ),
          'message?': type('string').describe('The message to be sent with each email.'),
          'recipients?': type(RecipientSchema)
            .array()
            .describe('The list of recipients to which to email the report.'),
        }).describe("The report's email delivery settings."),
        'etag?': type('string').describe('The eTag of this response for caching purposes.'),
        'fileName?': type('string').describe(
          'The filename used when generating report files for this report.',
        ),
        'floodlightCriteria?': type({
          'customRichMediaEvents?': type(DimensionValueSchema)
            .array()
            .describe('The list of custom rich media events to include.'),
          'dateRange?': DateRangeSchema.describe('The date range this report should be run for.'),
          'dimensionFilters?': type(DimensionValueSchema)
            .array()
            .describe(
              'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
            ),
          'dimensions?': type(SortedDimensionSchema)
            .array()
            .describe('The list of dimensions the report should include.'),
          'floodlightConfigId?': DimensionValueSchema.describe(
            "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
          ),
          'metricNames?': type('string[]').describe(
            'The list of names of metrics the report should include.',
          ),
          'reportProperties?': type({
            'includeAttributedIPConversions?': type('boolean').describe(
              'Include conversions that have no cookie, but do have an exposure path.',
            ),
            'includeUnattributedCookieConversions?': type('boolean').describe(
              'Include conversions of users with a DoubleClick cookie but without an exposure. That means the user did not click or see an ad from the advertiser within the Floodlight group, or that the interaction happened outside the lookback window.',
            ),
            'includeUnattributedIPConversions?': type('boolean').describe(
              'Include conversions that have no associated cookies and no exposures. It’s therefore impossible to know how the user was exposed to your ads during the lookback window prior to a conversion.',
            ),
          }).describe('The properties of the report.'),
        }).describe('The report criteria for a report of type "FLOODLIGHT".'),
        'format?': type("'CSV' | 'EXCEL'").describe(
          'The output format of the report. If not specified, default format is "CSV". Note that the actual format in the completed report file might differ if for instance the report\'s size exceeds the format\'s capabilities. "CSV" will then be the fallback format.',
        ),
        'id?': type('string').describe('The unique ID identifying this report resource.'),
        'kind?': type('string').describe(
          'The kind of resource this is, in this case dfareporting#report.',
        ),
        'lastModifiedTime?': type('string').describe(
          'The timestamp (in milliseconds since epoch) of when this report was last modified.',
        ),
        'name?': type('string').describe('The name of the report.'),
        'ownerProfileId?': type('string').describe(
          'The user profile id of the owner of this report.',
        ),
        'pathAttributionCriteria?': type({
          'activityFilters?': type(DimensionValueSchema)
            .array()
            .describe("The list of 'dfa:activity' values to filter on."),
          'customChannelGrouping?': ChannelGroupingSchema.describe('Channel Grouping.'),
          'dateRange?': DateRangeSchema.describe('The date range this report should be run for.'),
          'dimensions?': type(SortedDimensionSchema)
            .array()
            .describe('The list of dimensions the report should include.'),
          'floodlightConfigId?': DimensionValueSchema.describe(
            "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
          ),
          'metricNames?': type('string[]').describe(
            'The list of names of metrics the report should include.',
          ),
          'pathFilters?': type(PathFilterSchema).array().describe('Path Filters.'),
        }).describe('The report criteria for a report of type "PATH_ATTRIBUTION".'),
        'pathCriteria?': type({
          'activityFilters?': type(DimensionValueSchema)
            .array()
            .describe("The list of 'dfa:activity' values to filter on."),
          'customChannelGrouping?': ChannelGroupingSchema.describe('Channel Grouping.'),
          'dateRange?': DateRangeSchema.describe('The date range this report should be run for.'),
          'dimensions?': type(SortedDimensionSchema)
            .array()
            .describe('The list of dimensions the report should include.'),
          'floodlightConfigId?': DimensionValueSchema.describe(
            "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
          ),
          'metricNames?': type('string[]').describe(
            'The list of names of metrics the report should include.',
          ),
          'pathFilters?': type(PathFilterSchema).array().describe('Path Filters.'),
        }).describe('The report criteria for a report of type "PATH".'),
        'pathToConversionCriteria?': type({
          'activityFilters?': type(DimensionValueSchema)
            .array()
            .describe("The list of 'dfa:activity' values to filter on."),
          'conversionDimensions?': type(SortedDimensionSchema)
            .array()
            .describe('The list of conversion dimensions the report should include.'),
          'customFloodlightVariables?': type(SortedDimensionSchema)
            .array()
            .describe('The list of custom floodlight variables the report should include.'),
          'customRichMediaEvents?': type(DimensionValueSchema)
            .array()
            .describe('The list of custom rich media events to include.'),
          'dateRange?': DateRangeSchema.describe('The date range this report should be run for.'),
          'floodlightConfigId?': DimensionValueSchema.describe(
            "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
          ),
          'metricNames?': type('string[]').describe(
            'The list of names of metrics the report should include.',
          ),
          'perInteractionDimensions?': type(SortedDimensionSchema)
            .array()
            .describe('The list of per interaction dimensions the report should include.'),
          'reportProperties?': type({
            'clicksLookbackWindow?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe(
              'CM360 checks to see if a click interaction occurred within the specified period of time before a conversion. By default the value is pulled from Floodlight or you can manually enter a custom value. Valid values: 1-90.',
            ),
            'impressionsLookbackWindow?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe(
              'CM360 checks to see if an impression interaction occurred within the specified period of time before a conversion. By default the value is pulled from Floodlight or you can manually enter a custom value. Valid values: 1-90.',
            ),
            'includeAttributedIPConversions?': type('boolean').describe(
              'Deprecated: has no effect.',
            ),
            'includeUnattributedCookieConversions?': type('boolean').describe(
              'Include conversions of users with a DoubleClick cookie but without an exposure. That means the user did not click or see an ad from the advertiser within the Floodlight group, or that the interaction happened outside the lookback window.',
            ),
            'includeUnattributedIPConversions?': type('boolean').describe(
              'Include conversions that have no associated cookies and no exposures. It’s therefore impossible to know how the user was exposed to your ads during the lookback window prior to a conversion.',
            ),
            'maximumClickInteractions?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe(
              'The maximum number of click interactions to include in the report. Advertisers currently paying for E2C reports get up to 200 (100 clicks, 100 impressions). If another advertiser in your network is paying for E2C, you can have up to 5 total exposures per report.',
            ),
            'maximumImpressionInteractions?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe(
              'The maximum number of click interactions to include in the report. Advertisers currently paying for E2C reports get up to 200 (100 clicks, 100 impressions). If another advertiser in your network is paying for E2C, you can have up to 5 total exposures per report.',
            ),
            'maximumInteractionGap?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe(
              'The maximum amount of time that can take place between interactions (clicks or impressions) by the same user. Valid values: 1-90.',
            ),
            'pivotOnInteractionPath?': type('boolean').describe(
              'Enable pivoting on interaction path.',
            ),
          }).describe('The properties of the report.'),
        }).describe('The report criteria for a report of type "PATH_TO_CONVERSION".'),
        'reachCriteria?': type({
          'activities?': ActivitiesSchema.describe('Activity group.'),
          'customRichMediaEvents?': CustomRichMediaEventsSchema.describe(
            'Custom Rich Media Events group.',
          ),
          'dateRange?': DateRangeSchema.describe('The date range this report should be run for.'),
          'dimensionFilters?': type(DimensionValueSchema)
            .array()
            .describe(
              'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
            ),
          'dimensions?': type(SortedDimensionSchema)
            .array()
            .describe('The list of dimensions the report should include.'),
          'enableAllDimensionCombinations?': type('boolean').describe(
            'Whether to enable all reach dimension combinations in the report. Defaults to false. If enabled, the date range of the report should be within the last 42 days.',
          ),
          'metricNames?': type('string[]').describe(
            'The list of names of metrics the report should include.',
          ),
          'reachByFrequencyMetricNames?': type('string[]').describe(
            'The list of names of Reach By Frequency metrics the report should include.',
          ),
        }).describe('The report criteria for a report of type "REACH".'),
        'schedule?': type({
          'active?': type('boolean').describe(
            'Whether the schedule is active or not. Must be set to either true or false.',
          ),
          'every?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'Defines every how many days, weeks or months the report should be run. Needs to be set when "repeats" is either "DAILY", "WEEKLY" or "MONTHLY".',
          ),
          'expirationDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          'repeats?': type('string').describe(
            'The interval for which the report is repeated. Note: - "DAILY" also requires field "every" to be set. - "WEEKLY" also requires fields "every" and "repeatsOnWeekDays" to be set. - "MONTHLY" also requires fields "every" and "runsOnDayOfMonth" to be set. ',
          ),
          'repeatsOnWeekDays?': type(
            "'SUNDAY' | 'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY'",
          )
            .array()
            .describe('List of week days "WEEKLY" on which scheduled reports should run.'),
          'runsOnDayOfMonth?': type("'DAY_OF_MONTH' | 'WEEK_OF_MONTH'").describe(
            'Enum to define for "MONTHLY" scheduled reports whether reports should be repeated on the same day of the month as "startDate" or the same day of the week of the month. Example: If \'startDate\' is Monday, April 2nd 2012 (2012-04-02), "DAY_OF_MONTH" would run subsequent reports on the 2nd of every Month, and "WEEK_OF_MONTH" would run subsequent reports on the first Monday of the month.',
          ),
          'startDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        }).describe(
          "The report's schedule. Can only be set if the report's 'dateRange' is a relative date range and the relative date range is not \"TODAY\".",
        ),
        'subAccountId?': type('string').describe(
          'The subaccount ID to which this report belongs if applicable.',
        ),
        'type?': type(
          "'STANDARD' | 'REACH' | 'PATH_TO_CONVERSION' | 'CROSS_DIMENSION_REACH' | 'FLOODLIGHT' | 'PATH' | 'PATH_ATTRIBUTION'",
        ).describe('The type of the report.'),
      }),
    )
    .output(ReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdReportsCompatiblefieldsQuery: t.procedure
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
        profileId: 'string',
        'accountId?': type('string').describe('The account ID to which this report belongs.'),
        'criteria?': type({
          'activities?': ActivitiesSchema.describe('Activity group.'),
          'customRichMediaEvents?': CustomRichMediaEventsSchema.describe(
            'Custom Rich Media Events group.',
          ),
          'dateRange?': DateRangeSchema.describe(
            'The date range for which this report should be run.',
          ),
          'dimensionFilters?': type(DimensionValueSchema)
            .array()
            .describe(
              'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
            ),
          'dimensions?': type(SortedDimensionSchema)
            .array()
            .describe('The list of standard dimensions the report should include.'),
          'metricNames?': type('string[]').describe(
            'The list of names of metrics the report should include.',
          ),
        }).describe('The report criteria for a report of type "STANDARD".'),
        'crossDimensionReachCriteria?': type({
          'breakdown?': type(SortedDimensionSchema)
            .array()
            .describe('The list of dimensions the report should include.'),
          'dateRange?': DateRangeSchema.describe('The date range this report should be run for.'),
          'dimension?': type(
            "'ADVERTISER' | 'CAMPAIGN' | 'SITE_BY_ADVERTISER' | 'SITE_BY_CAMPAIGN'",
          ).describe('The dimension option.'),
          'dimensionFilters?': type(DimensionValueSchema)
            .array()
            .describe('The list of filters on which dimensions are filtered.'),
          'metricNames?': type('string[]').describe(
            'The list of names of metrics the report should include.',
          ),
          'overlapMetricNames?': type('string[]').describe(
            'The list of names of overlap metrics the report should include.',
          ),
          'pivoted?': type('boolean').describe(
            'Whether the report is pivoted or not. Defaults to true.',
          ),
        }).describe('The report criteria for a report of type "CROSS_DIMENSION_REACH".'),
        'delivery?': type({
          'emailOwner?': type('boolean').describe(
            'Whether the report should be emailed to the report owner.',
          ),
          'emailOwnerDeliveryType?': type("'LINK' | 'ATTACHMENT'").describe(
            'The type of delivery for the owner to receive, if enabled.',
          ),
          'message?': type('string').describe('The message to be sent with each email.'),
          'recipients?': type(RecipientSchema)
            .array()
            .describe('The list of recipients to which to email the report.'),
        }).describe("The report's email delivery settings."),
        'etag?': type('string').describe('The eTag of this response for caching purposes.'),
        'fileName?': type('string').describe(
          'The filename used when generating report files for this report.',
        ),
        'floodlightCriteria?': type({
          'customRichMediaEvents?': type(DimensionValueSchema)
            .array()
            .describe('The list of custom rich media events to include.'),
          'dateRange?': DateRangeSchema.describe('The date range this report should be run for.'),
          'dimensionFilters?': type(DimensionValueSchema)
            .array()
            .describe(
              'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
            ),
          'dimensions?': type(SortedDimensionSchema)
            .array()
            .describe('The list of dimensions the report should include.'),
          'floodlightConfigId?': DimensionValueSchema.describe(
            "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
          ),
          'metricNames?': type('string[]').describe(
            'The list of names of metrics the report should include.',
          ),
          'reportProperties?': type({
            'includeAttributedIPConversions?': type('boolean').describe(
              'Include conversions that have no cookie, but do have an exposure path.',
            ),
            'includeUnattributedCookieConversions?': type('boolean').describe(
              'Include conversions of users with a DoubleClick cookie but without an exposure. That means the user did not click or see an ad from the advertiser within the Floodlight group, or that the interaction happened outside the lookback window.',
            ),
            'includeUnattributedIPConversions?': type('boolean').describe(
              'Include conversions that have no associated cookies and no exposures. It’s therefore impossible to know how the user was exposed to your ads during the lookback window prior to a conversion.',
            ),
          }).describe('The properties of the report.'),
        }).describe('The report criteria for a report of type "FLOODLIGHT".'),
        'format?': type("'CSV' | 'EXCEL'").describe(
          'The output format of the report. If not specified, default format is "CSV". Note that the actual format in the completed report file might differ if for instance the report\'s size exceeds the format\'s capabilities. "CSV" will then be the fallback format.',
        ),
        'id?': type('string').describe('The unique ID identifying this report resource.'),
        'kind?': type('string').describe(
          'The kind of resource this is, in this case dfareporting#report.',
        ),
        'lastModifiedTime?': type('string').describe(
          'The timestamp (in milliseconds since epoch) of when this report was last modified.',
        ),
        'name?': type('string').describe('The name of the report.'),
        'ownerProfileId?': type('string').describe(
          'The user profile id of the owner of this report.',
        ),
        'pathAttributionCriteria?': type({
          'activityFilters?': type(DimensionValueSchema)
            .array()
            .describe("The list of 'dfa:activity' values to filter on."),
          'customChannelGrouping?': ChannelGroupingSchema.describe('Channel Grouping.'),
          'dateRange?': DateRangeSchema.describe('The date range this report should be run for.'),
          'dimensions?': type(SortedDimensionSchema)
            .array()
            .describe('The list of dimensions the report should include.'),
          'floodlightConfigId?': DimensionValueSchema.describe(
            "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
          ),
          'metricNames?': type('string[]').describe(
            'The list of names of metrics the report should include.',
          ),
          'pathFilters?': type(PathFilterSchema).array().describe('Path Filters.'),
        }).describe('The report criteria for a report of type "PATH_ATTRIBUTION".'),
        'pathCriteria?': type({
          'activityFilters?': type(DimensionValueSchema)
            .array()
            .describe("The list of 'dfa:activity' values to filter on."),
          'customChannelGrouping?': ChannelGroupingSchema.describe('Channel Grouping.'),
          'dateRange?': DateRangeSchema.describe('The date range this report should be run for.'),
          'dimensions?': type(SortedDimensionSchema)
            .array()
            .describe('The list of dimensions the report should include.'),
          'floodlightConfigId?': DimensionValueSchema.describe(
            "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
          ),
          'metricNames?': type('string[]').describe(
            'The list of names of metrics the report should include.',
          ),
          'pathFilters?': type(PathFilterSchema).array().describe('Path Filters.'),
        }).describe('The report criteria for a report of type "PATH".'),
        'pathToConversionCriteria?': type({
          'activityFilters?': type(DimensionValueSchema)
            .array()
            .describe("The list of 'dfa:activity' values to filter on."),
          'conversionDimensions?': type(SortedDimensionSchema)
            .array()
            .describe('The list of conversion dimensions the report should include.'),
          'customFloodlightVariables?': type(SortedDimensionSchema)
            .array()
            .describe('The list of custom floodlight variables the report should include.'),
          'customRichMediaEvents?': type(DimensionValueSchema)
            .array()
            .describe('The list of custom rich media events to include.'),
          'dateRange?': DateRangeSchema.describe('The date range this report should be run for.'),
          'floodlightConfigId?': DimensionValueSchema.describe(
            "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
          ),
          'metricNames?': type('string[]').describe(
            'The list of names of metrics the report should include.',
          ),
          'perInteractionDimensions?': type(SortedDimensionSchema)
            .array()
            .describe('The list of per interaction dimensions the report should include.'),
          'reportProperties?': type({
            'clicksLookbackWindow?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe(
              'CM360 checks to see if a click interaction occurred within the specified period of time before a conversion. By default the value is pulled from Floodlight or you can manually enter a custom value. Valid values: 1-90.',
            ),
            'impressionsLookbackWindow?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe(
              'CM360 checks to see if an impression interaction occurred within the specified period of time before a conversion. By default the value is pulled from Floodlight or you can manually enter a custom value. Valid values: 1-90.',
            ),
            'includeAttributedIPConversions?': type('boolean').describe(
              'Deprecated: has no effect.',
            ),
            'includeUnattributedCookieConversions?': type('boolean').describe(
              'Include conversions of users with a DoubleClick cookie but without an exposure. That means the user did not click or see an ad from the advertiser within the Floodlight group, or that the interaction happened outside the lookback window.',
            ),
            'includeUnattributedIPConversions?': type('boolean').describe(
              'Include conversions that have no associated cookies and no exposures. It’s therefore impossible to know how the user was exposed to your ads during the lookback window prior to a conversion.',
            ),
            'maximumClickInteractions?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe(
              'The maximum number of click interactions to include in the report. Advertisers currently paying for E2C reports get up to 200 (100 clicks, 100 impressions). If another advertiser in your network is paying for E2C, you can have up to 5 total exposures per report.',
            ),
            'maximumImpressionInteractions?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe(
              'The maximum number of click interactions to include in the report. Advertisers currently paying for E2C reports get up to 200 (100 clicks, 100 impressions). If another advertiser in your network is paying for E2C, you can have up to 5 total exposures per report.',
            ),
            'maximumInteractionGap?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe(
              'The maximum amount of time that can take place between interactions (clicks or impressions) by the same user. Valid values: 1-90.',
            ),
            'pivotOnInteractionPath?': type('boolean').describe(
              'Enable pivoting on interaction path.',
            ),
          }).describe('The properties of the report.'),
        }).describe('The report criteria for a report of type "PATH_TO_CONVERSION".'),
        'reachCriteria?': type({
          'activities?': ActivitiesSchema.describe('Activity group.'),
          'customRichMediaEvents?': CustomRichMediaEventsSchema.describe(
            'Custom Rich Media Events group.',
          ),
          'dateRange?': DateRangeSchema.describe('The date range this report should be run for.'),
          'dimensionFilters?': type(DimensionValueSchema)
            .array()
            .describe(
              'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
            ),
          'dimensions?': type(SortedDimensionSchema)
            .array()
            .describe('The list of dimensions the report should include.'),
          'enableAllDimensionCombinations?': type('boolean').describe(
            'Whether to enable all reach dimension combinations in the report. Defaults to false. If enabled, the date range of the report should be within the last 42 days.',
          ),
          'metricNames?': type('string[]').describe(
            'The list of names of metrics the report should include.',
          ),
          'reachByFrequencyMetricNames?': type('string[]').describe(
            'The list of names of Reach By Frequency metrics the report should include.',
          ),
        }).describe('The report criteria for a report of type "REACH".'),
        'schedule?': type({
          'active?': type('boolean').describe(
            'Whether the schedule is active or not. Must be set to either true or false.',
          ),
          'every?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'Defines every how many days, weeks or months the report should be run. Needs to be set when "repeats" is either "DAILY", "WEEKLY" or "MONTHLY".',
          ),
          'expirationDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          'repeats?': type('string').describe(
            'The interval for which the report is repeated. Note: - "DAILY" also requires field "every" to be set. - "WEEKLY" also requires fields "every" and "repeatsOnWeekDays" to be set. - "MONTHLY" also requires fields "every" and "runsOnDayOfMonth" to be set. ',
          ),
          'repeatsOnWeekDays?': type(
            "'SUNDAY' | 'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY'",
          )
            .array()
            .describe('List of week days "WEEKLY" on which scheduled reports should run.'),
          'runsOnDayOfMonth?': type("'DAY_OF_MONTH' | 'WEEK_OF_MONTH'").describe(
            'Enum to define for "MONTHLY" scheduled reports whether reports should be repeated on the same day of the month as "startDate" or the same day of the week of the month. Example: If \'startDate\' is Monday, April 2nd 2012 (2012-04-02), "DAY_OF_MONTH" would run subsequent reports on the 2nd of every Month, and "WEEK_OF_MONTH" would run subsequent reports on the first Monday of the month.',
          ),
          'startDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        }).describe(
          "The report's schedule. Can only be set if the report's 'dateRange' is a relative date range and the relative date range is not \"TODAY\".",
        ),
        'subAccountId?': type('string').describe(
          'The subaccount ID to which this report belongs if applicable.',
        ),
        'type?': type(
          "'STANDARD' | 'REACH' | 'PATH_TO_CONVERSION' | 'CROSS_DIMENSION_REACH' | 'FLOODLIGHT' | 'PATH' | 'PATH_ATTRIBUTION'",
        ).describe('The type of the report.'),
      }),
    )
    .output(CompatibleFieldsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdReportsReportId: t.procedure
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
        profileId: 'string',
        reportId: 'string',
      }),
    )
    .output(ReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdReportsReportId: t.procedure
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
        profileId: 'string',
        reportId: 'string',
        'accountId?': type('string').describe('The account ID to which this report belongs.'),
        'criteria?': type({
          'activities?': ActivitiesSchema.describe('Activity group.'),
          'customRichMediaEvents?': CustomRichMediaEventsSchema.describe(
            'Custom Rich Media Events group.',
          ),
          'dateRange?': DateRangeSchema.describe(
            'The date range for which this report should be run.',
          ),
          'dimensionFilters?': type(DimensionValueSchema)
            .array()
            .describe(
              'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
            ),
          'dimensions?': type(SortedDimensionSchema)
            .array()
            .describe('The list of standard dimensions the report should include.'),
          'metricNames?': type('string[]').describe(
            'The list of names of metrics the report should include.',
          ),
        }).describe('The report criteria for a report of type "STANDARD".'),
        'crossDimensionReachCriteria?': type({
          'breakdown?': type(SortedDimensionSchema)
            .array()
            .describe('The list of dimensions the report should include.'),
          'dateRange?': DateRangeSchema.describe('The date range this report should be run for.'),
          'dimension?': type(
            "'ADVERTISER' | 'CAMPAIGN' | 'SITE_BY_ADVERTISER' | 'SITE_BY_CAMPAIGN'",
          ).describe('The dimension option.'),
          'dimensionFilters?': type(DimensionValueSchema)
            .array()
            .describe('The list of filters on which dimensions are filtered.'),
          'metricNames?': type('string[]').describe(
            'The list of names of metrics the report should include.',
          ),
          'overlapMetricNames?': type('string[]').describe(
            'The list of names of overlap metrics the report should include.',
          ),
          'pivoted?': type('boolean').describe(
            'Whether the report is pivoted or not. Defaults to true.',
          ),
        }).describe('The report criteria for a report of type "CROSS_DIMENSION_REACH".'),
        'delivery?': type({
          'emailOwner?': type('boolean').describe(
            'Whether the report should be emailed to the report owner.',
          ),
          'emailOwnerDeliveryType?': type("'LINK' | 'ATTACHMENT'").describe(
            'The type of delivery for the owner to receive, if enabled.',
          ),
          'message?': type('string').describe('The message to be sent with each email.'),
          'recipients?': type(RecipientSchema)
            .array()
            .describe('The list of recipients to which to email the report.'),
        }).describe("The report's email delivery settings."),
        'etag?': type('string').describe('The eTag of this response for caching purposes.'),
        'fileName?': type('string').describe(
          'The filename used when generating report files for this report.',
        ),
        'floodlightCriteria?': type({
          'customRichMediaEvents?': type(DimensionValueSchema)
            .array()
            .describe('The list of custom rich media events to include.'),
          'dateRange?': DateRangeSchema.describe('The date range this report should be run for.'),
          'dimensionFilters?': type(DimensionValueSchema)
            .array()
            .describe(
              'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
            ),
          'dimensions?': type(SortedDimensionSchema)
            .array()
            .describe('The list of dimensions the report should include.'),
          'floodlightConfigId?': DimensionValueSchema.describe(
            "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
          ),
          'metricNames?': type('string[]').describe(
            'The list of names of metrics the report should include.',
          ),
          'reportProperties?': type({
            'includeAttributedIPConversions?': type('boolean').describe(
              'Include conversions that have no cookie, but do have an exposure path.',
            ),
            'includeUnattributedCookieConversions?': type('boolean').describe(
              'Include conversions of users with a DoubleClick cookie but without an exposure. That means the user did not click or see an ad from the advertiser within the Floodlight group, or that the interaction happened outside the lookback window.',
            ),
            'includeUnattributedIPConversions?': type('boolean').describe(
              'Include conversions that have no associated cookies and no exposures. It’s therefore impossible to know how the user was exposed to your ads during the lookback window prior to a conversion.',
            ),
          }).describe('The properties of the report.'),
        }).describe('The report criteria for a report of type "FLOODLIGHT".'),
        'format?': type("'CSV' | 'EXCEL'").describe(
          'The output format of the report. If not specified, default format is "CSV". Note that the actual format in the completed report file might differ if for instance the report\'s size exceeds the format\'s capabilities. "CSV" will then be the fallback format.',
        ),
        'id?': type('string').describe('The unique ID identifying this report resource.'),
        'kind?': type('string').describe(
          'The kind of resource this is, in this case dfareporting#report.',
        ),
        'lastModifiedTime?': type('string').describe(
          'The timestamp (in milliseconds since epoch) of when this report was last modified.',
        ),
        'name?': type('string').describe('The name of the report.'),
        'ownerProfileId?': type('string').describe(
          'The user profile id of the owner of this report.',
        ),
        'pathAttributionCriteria?': type({
          'activityFilters?': type(DimensionValueSchema)
            .array()
            .describe("The list of 'dfa:activity' values to filter on."),
          'customChannelGrouping?': ChannelGroupingSchema.describe('Channel Grouping.'),
          'dateRange?': DateRangeSchema.describe('The date range this report should be run for.'),
          'dimensions?': type(SortedDimensionSchema)
            .array()
            .describe('The list of dimensions the report should include.'),
          'floodlightConfigId?': DimensionValueSchema.describe(
            "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
          ),
          'metricNames?': type('string[]').describe(
            'The list of names of metrics the report should include.',
          ),
          'pathFilters?': type(PathFilterSchema).array().describe('Path Filters.'),
        }).describe('The report criteria for a report of type "PATH_ATTRIBUTION".'),
        'pathCriteria?': type({
          'activityFilters?': type(DimensionValueSchema)
            .array()
            .describe("The list of 'dfa:activity' values to filter on."),
          'customChannelGrouping?': ChannelGroupingSchema.describe('Channel Grouping.'),
          'dateRange?': DateRangeSchema.describe('The date range this report should be run for.'),
          'dimensions?': type(SortedDimensionSchema)
            .array()
            .describe('The list of dimensions the report should include.'),
          'floodlightConfigId?': DimensionValueSchema.describe(
            "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
          ),
          'metricNames?': type('string[]').describe(
            'The list of names of metrics the report should include.',
          ),
          'pathFilters?': type(PathFilterSchema).array().describe('Path Filters.'),
        }).describe('The report criteria for a report of type "PATH".'),
        'pathToConversionCriteria?': type({
          'activityFilters?': type(DimensionValueSchema)
            .array()
            .describe("The list of 'dfa:activity' values to filter on."),
          'conversionDimensions?': type(SortedDimensionSchema)
            .array()
            .describe('The list of conversion dimensions the report should include.'),
          'customFloodlightVariables?': type(SortedDimensionSchema)
            .array()
            .describe('The list of custom floodlight variables the report should include.'),
          'customRichMediaEvents?': type(DimensionValueSchema)
            .array()
            .describe('The list of custom rich media events to include.'),
          'dateRange?': DateRangeSchema.describe('The date range this report should be run for.'),
          'floodlightConfigId?': DimensionValueSchema.describe(
            "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
          ),
          'metricNames?': type('string[]').describe(
            'The list of names of metrics the report should include.',
          ),
          'perInteractionDimensions?': type(SortedDimensionSchema)
            .array()
            .describe('The list of per interaction dimensions the report should include.'),
          'reportProperties?': type({
            'clicksLookbackWindow?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe(
              'CM360 checks to see if a click interaction occurred within the specified period of time before a conversion. By default the value is pulled from Floodlight or you can manually enter a custom value. Valid values: 1-90.',
            ),
            'impressionsLookbackWindow?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe(
              'CM360 checks to see if an impression interaction occurred within the specified period of time before a conversion. By default the value is pulled from Floodlight or you can manually enter a custom value. Valid values: 1-90.',
            ),
            'includeAttributedIPConversions?': type('boolean').describe(
              'Deprecated: has no effect.',
            ),
            'includeUnattributedCookieConversions?': type('boolean').describe(
              'Include conversions of users with a DoubleClick cookie but without an exposure. That means the user did not click or see an ad from the advertiser within the Floodlight group, or that the interaction happened outside the lookback window.',
            ),
            'includeUnattributedIPConversions?': type('boolean').describe(
              'Include conversions that have no associated cookies and no exposures. It’s therefore impossible to know how the user was exposed to your ads during the lookback window prior to a conversion.',
            ),
            'maximumClickInteractions?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe(
              'The maximum number of click interactions to include in the report. Advertisers currently paying for E2C reports get up to 200 (100 clicks, 100 impressions). If another advertiser in your network is paying for E2C, you can have up to 5 total exposures per report.',
            ),
            'maximumImpressionInteractions?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe(
              'The maximum number of click interactions to include in the report. Advertisers currently paying for E2C reports get up to 200 (100 clicks, 100 impressions). If another advertiser in your network is paying for E2C, you can have up to 5 total exposures per report.',
            ),
            'maximumInteractionGap?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe(
              'The maximum amount of time that can take place between interactions (clicks or impressions) by the same user. Valid values: 1-90.',
            ),
            'pivotOnInteractionPath?': type('boolean').describe(
              'Enable pivoting on interaction path.',
            ),
          }).describe('The properties of the report.'),
        }).describe('The report criteria for a report of type "PATH_TO_CONVERSION".'),
        'reachCriteria?': type({
          'activities?': ActivitiesSchema.describe('Activity group.'),
          'customRichMediaEvents?': CustomRichMediaEventsSchema.describe(
            'Custom Rich Media Events group.',
          ),
          'dateRange?': DateRangeSchema.describe('The date range this report should be run for.'),
          'dimensionFilters?': type(DimensionValueSchema)
            .array()
            .describe(
              'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
            ),
          'dimensions?': type(SortedDimensionSchema)
            .array()
            .describe('The list of dimensions the report should include.'),
          'enableAllDimensionCombinations?': type('boolean').describe(
            'Whether to enable all reach dimension combinations in the report. Defaults to false. If enabled, the date range of the report should be within the last 42 days.',
          ),
          'metricNames?': type('string[]').describe(
            'The list of names of metrics the report should include.',
          ),
          'reachByFrequencyMetricNames?': type('string[]').describe(
            'The list of names of Reach By Frequency metrics the report should include.',
          ),
        }).describe('The report criteria for a report of type "REACH".'),
        'schedule?': type({
          'active?': type('boolean').describe(
            'Whether the schedule is active or not. Must be set to either true or false.',
          ),
          'every?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'Defines every how many days, weeks or months the report should be run. Needs to be set when "repeats" is either "DAILY", "WEEKLY" or "MONTHLY".',
          ),
          'expirationDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          'repeats?': type('string').describe(
            'The interval for which the report is repeated. Note: - "DAILY" also requires field "every" to be set. - "WEEKLY" also requires fields "every" and "repeatsOnWeekDays" to be set. - "MONTHLY" also requires fields "every" and "runsOnDayOfMonth" to be set. ',
          ),
          'repeatsOnWeekDays?': type(
            "'SUNDAY' | 'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY'",
          )
            .array()
            .describe('List of week days "WEEKLY" on which scheduled reports should run.'),
          'runsOnDayOfMonth?': type("'DAY_OF_MONTH' | 'WEEK_OF_MONTH'").describe(
            'Enum to define for "MONTHLY" scheduled reports whether reports should be repeated on the same day of the month as "startDate" or the same day of the week of the month. Example: If \'startDate\' is Monday, April 2nd 2012 (2012-04-02), "DAY_OF_MONTH" would run subsequent reports on the 2nd of every Month, and "WEEK_OF_MONTH" would run subsequent reports on the first Monday of the month.',
          ),
          'startDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        }).describe(
          "The report's schedule. Can only be set if the report's 'dateRange' is a relative date range and the relative date range is not \"TODAY\".",
        ),
        'subAccountId?': type('string').describe(
          'The subaccount ID to which this report belongs if applicable.',
        ),
        'type?': type(
          "'STANDARD' | 'REACH' | 'PATH_TO_CONVERSION' | 'CROSS_DIMENSION_REACH' | 'FLOODLIGHT' | 'PATH' | 'PATH_ATTRIBUTION'",
        ).describe('The type of the report.'),
      }),
    )
    .output(ReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserprofilesProfileIdReportsReportId: t.procedure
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
        profileId: 'string',
        reportId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdReportsReportId: t.procedure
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
        profileId: 'string',
        reportId: 'string',
        'accountId?': type('string').describe('The account ID to which this report belongs.'),
        'criteria?': type({
          'activities?': ActivitiesSchema.describe('Activity group.'),
          'customRichMediaEvents?': CustomRichMediaEventsSchema.describe(
            'Custom Rich Media Events group.',
          ),
          'dateRange?': DateRangeSchema.describe(
            'The date range for which this report should be run.',
          ),
          'dimensionFilters?': type(DimensionValueSchema)
            .array()
            .describe(
              'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
            ),
          'dimensions?': type(SortedDimensionSchema)
            .array()
            .describe('The list of standard dimensions the report should include.'),
          'metricNames?': type('string[]').describe(
            'The list of names of metrics the report should include.',
          ),
        }).describe('The report criteria for a report of type "STANDARD".'),
        'crossDimensionReachCriteria?': type({
          'breakdown?': type(SortedDimensionSchema)
            .array()
            .describe('The list of dimensions the report should include.'),
          'dateRange?': DateRangeSchema.describe('The date range this report should be run for.'),
          'dimension?': type(
            "'ADVERTISER' | 'CAMPAIGN' | 'SITE_BY_ADVERTISER' | 'SITE_BY_CAMPAIGN'",
          ).describe('The dimension option.'),
          'dimensionFilters?': type(DimensionValueSchema)
            .array()
            .describe('The list of filters on which dimensions are filtered.'),
          'metricNames?': type('string[]').describe(
            'The list of names of metrics the report should include.',
          ),
          'overlapMetricNames?': type('string[]').describe(
            'The list of names of overlap metrics the report should include.',
          ),
          'pivoted?': type('boolean').describe(
            'Whether the report is pivoted or not. Defaults to true.',
          ),
        }).describe('The report criteria for a report of type "CROSS_DIMENSION_REACH".'),
        'delivery?': type({
          'emailOwner?': type('boolean').describe(
            'Whether the report should be emailed to the report owner.',
          ),
          'emailOwnerDeliveryType?': type("'LINK' | 'ATTACHMENT'").describe(
            'The type of delivery for the owner to receive, if enabled.',
          ),
          'message?': type('string').describe('The message to be sent with each email.'),
          'recipients?': type(RecipientSchema)
            .array()
            .describe('The list of recipients to which to email the report.'),
        }).describe("The report's email delivery settings."),
        'etag?': type('string').describe('The eTag of this response for caching purposes.'),
        'fileName?': type('string').describe(
          'The filename used when generating report files for this report.',
        ),
        'floodlightCriteria?': type({
          'customRichMediaEvents?': type(DimensionValueSchema)
            .array()
            .describe('The list of custom rich media events to include.'),
          'dateRange?': DateRangeSchema.describe('The date range this report should be run for.'),
          'dimensionFilters?': type(DimensionValueSchema)
            .array()
            .describe(
              'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
            ),
          'dimensions?': type(SortedDimensionSchema)
            .array()
            .describe('The list of dimensions the report should include.'),
          'floodlightConfigId?': DimensionValueSchema.describe(
            "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
          ),
          'metricNames?': type('string[]').describe(
            'The list of names of metrics the report should include.',
          ),
          'reportProperties?': type({
            'includeAttributedIPConversions?': type('boolean').describe(
              'Include conversions that have no cookie, but do have an exposure path.',
            ),
            'includeUnattributedCookieConversions?': type('boolean').describe(
              'Include conversions of users with a DoubleClick cookie but without an exposure. That means the user did not click or see an ad from the advertiser within the Floodlight group, or that the interaction happened outside the lookback window.',
            ),
            'includeUnattributedIPConversions?': type('boolean').describe(
              'Include conversions that have no associated cookies and no exposures. It’s therefore impossible to know how the user was exposed to your ads during the lookback window prior to a conversion.',
            ),
          }).describe('The properties of the report.'),
        }).describe('The report criteria for a report of type "FLOODLIGHT".'),
        'format?': type("'CSV' | 'EXCEL'").describe(
          'The output format of the report. If not specified, default format is "CSV". Note that the actual format in the completed report file might differ if for instance the report\'s size exceeds the format\'s capabilities. "CSV" will then be the fallback format.',
        ),
        'id?': type('string').describe('The unique ID identifying this report resource.'),
        'kind?': type('string').describe(
          'The kind of resource this is, in this case dfareporting#report.',
        ),
        'lastModifiedTime?': type('string').describe(
          'The timestamp (in milliseconds since epoch) of when this report was last modified.',
        ),
        'name?': type('string').describe('The name of the report.'),
        'ownerProfileId?': type('string').describe(
          'The user profile id of the owner of this report.',
        ),
        'pathAttributionCriteria?': type({
          'activityFilters?': type(DimensionValueSchema)
            .array()
            .describe("The list of 'dfa:activity' values to filter on."),
          'customChannelGrouping?': ChannelGroupingSchema.describe('Channel Grouping.'),
          'dateRange?': DateRangeSchema.describe('The date range this report should be run for.'),
          'dimensions?': type(SortedDimensionSchema)
            .array()
            .describe('The list of dimensions the report should include.'),
          'floodlightConfigId?': DimensionValueSchema.describe(
            "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
          ),
          'metricNames?': type('string[]').describe(
            'The list of names of metrics the report should include.',
          ),
          'pathFilters?': type(PathFilterSchema).array().describe('Path Filters.'),
        }).describe('The report criteria for a report of type "PATH_ATTRIBUTION".'),
        'pathCriteria?': type({
          'activityFilters?': type(DimensionValueSchema)
            .array()
            .describe("The list of 'dfa:activity' values to filter on."),
          'customChannelGrouping?': ChannelGroupingSchema.describe('Channel Grouping.'),
          'dateRange?': DateRangeSchema.describe('The date range this report should be run for.'),
          'dimensions?': type(SortedDimensionSchema)
            .array()
            .describe('The list of dimensions the report should include.'),
          'floodlightConfigId?': DimensionValueSchema.describe(
            "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
          ),
          'metricNames?': type('string[]').describe(
            'The list of names of metrics the report should include.',
          ),
          'pathFilters?': type(PathFilterSchema).array().describe('Path Filters.'),
        }).describe('The report criteria for a report of type "PATH".'),
        'pathToConversionCriteria?': type({
          'activityFilters?': type(DimensionValueSchema)
            .array()
            .describe("The list of 'dfa:activity' values to filter on."),
          'conversionDimensions?': type(SortedDimensionSchema)
            .array()
            .describe('The list of conversion dimensions the report should include.'),
          'customFloodlightVariables?': type(SortedDimensionSchema)
            .array()
            .describe('The list of custom floodlight variables the report should include.'),
          'customRichMediaEvents?': type(DimensionValueSchema)
            .array()
            .describe('The list of custom rich media events to include.'),
          'dateRange?': DateRangeSchema.describe('The date range this report should be run for.'),
          'floodlightConfigId?': DimensionValueSchema.describe(
            "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
          ),
          'metricNames?': type('string[]').describe(
            'The list of names of metrics the report should include.',
          ),
          'perInteractionDimensions?': type(SortedDimensionSchema)
            .array()
            .describe('The list of per interaction dimensions the report should include.'),
          'reportProperties?': type({
            'clicksLookbackWindow?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe(
              'CM360 checks to see if a click interaction occurred within the specified period of time before a conversion. By default the value is pulled from Floodlight or you can manually enter a custom value. Valid values: 1-90.',
            ),
            'impressionsLookbackWindow?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe(
              'CM360 checks to see if an impression interaction occurred within the specified period of time before a conversion. By default the value is pulled from Floodlight or you can manually enter a custom value. Valid values: 1-90.',
            ),
            'includeAttributedIPConversions?': type('boolean').describe(
              'Deprecated: has no effect.',
            ),
            'includeUnattributedCookieConversions?': type('boolean').describe(
              'Include conversions of users with a DoubleClick cookie but without an exposure. That means the user did not click or see an ad from the advertiser within the Floodlight group, or that the interaction happened outside the lookback window.',
            ),
            'includeUnattributedIPConversions?': type('boolean').describe(
              'Include conversions that have no associated cookies and no exposures. It’s therefore impossible to know how the user was exposed to your ads during the lookback window prior to a conversion.',
            ),
            'maximumClickInteractions?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe(
              'The maximum number of click interactions to include in the report. Advertisers currently paying for E2C reports get up to 200 (100 clicks, 100 impressions). If another advertiser in your network is paying for E2C, you can have up to 5 total exposures per report.',
            ),
            'maximumImpressionInteractions?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe(
              'The maximum number of click interactions to include in the report. Advertisers currently paying for E2C reports get up to 200 (100 clicks, 100 impressions). If another advertiser in your network is paying for E2C, you can have up to 5 total exposures per report.',
            ),
            'maximumInteractionGap?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe(
              'The maximum amount of time that can take place between interactions (clicks or impressions) by the same user. Valid values: 1-90.',
            ),
            'pivotOnInteractionPath?': type('boolean').describe(
              'Enable pivoting on interaction path.',
            ),
          }).describe('The properties of the report.'),
        }).describe('The report criteria for a report of type "PATH_TO_CONVERSION".'),
        'reachCriteria?': type({
          'activities?': ActivitiesSchema.describe('Activity group.'),
          'customRichMediaEvents?': CustomRichMediaEventsSchema.describe(
            'Custom Rich Media Events group.',
          ),
          'dateRange?': DateRangeSchema.describe('The date range this report should be run for.'),
          'dimensionFilters?': type(DimensionValueSchema)
            .array()
            .describe(
              'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
            ),
          'dimensions?': type(SortedDimensionSchema)
            .array()
            .describe('The list of dimensions the report should include.'),
          'enableAllDimensionCombinations?': type('boolean').describe(
            'Whether to enable all reach dimension combinations in the report. Defaults to false. If enabled, the date range of the report should be within the last 42 days.',
          ),
          'metricNames?': type('string[]').describe(
            'The list of names of metrics the report should include.',
          ),
          'reachByFrequencyMetricNames?': type('string[]').describe(
            'The list of names of Reach By Frequency metrics the report should include.',
          ),
        }).describe('The report criteria for a report of type "REACH".'),
        'schedule?': type({
          'active?': type('boolean').describe(
            'Whether the schedule is active or not. Must be set to either true or false.',
          ),
          'every?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'Defines every how many days, weeks or months the report should be run. Needs to be set when "repeats" is either "DAILY", "WEEKLY" or "MONTHLY".',
          ),
          'expirationDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          'repeats?': type('string').describe(
            'The interval for which the report is repeated. Note: - "DAILY" also requires field "every" to be set. - "WEEKLY" also requires fields "every" and "repeatsOnWeekDays" to be set. - "MONTHLY" also requires fields "every" and "runsOnDayOfMonth" to be set. ',
          ),
          'repeatsOnWeekDays?': type(
            "'SUNDAY' | 'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY'",
          )
            .array()
            .describe('List of week days "WEEKLY" on which scheduled reports should run.'),
          'runsOnDayOfMonth?': type("'DAY_OF_MONTH' | 'WEEK_OF_MONTH'").describe(
            'Enum to define for "MONTHLY" scheduled reports whether reports should be repeated on the same day of the month as "startDate" or the same day of the week of the month. Example: If \'startDate\' is Monday, April 2nd 2012 (2012-04-02), "DAY_OF_MONTH" would run subsequent reports on the 2nd of every Month, and "WEEK_OF_MONTH" would run subsequent reports on the first Monday of the month.',
          ),
          'startDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        }).describe(
          "The report's schedule. Can only be set if the report's 'dateRange' is a relative date range and the relative date range is not \"TODAY\".",
        ),
        'subAccountId?': type('string').describe(
          'The subaccount ID to which this report belongs if applicable.',
        ),
        'type?': type(
          "'STANDARD' | 'REACH' | 'PATH_TO_CONVERSION' | 'CROSS_DIMENSION_REACH' | 'FLOODLIGHT' | 'PATH' | 'PATH_ATTRIBUTION'",
        ).describe('The type of the report.'),
      }),
    )
    .output(ReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdReportsReportIdFiles: t.procedure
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
        profileId: 'string',
        reportId: 'string',
        'maxResults?': 'number.integer >= 0 & number.integer <= 10',
        'pageToken?': 'string',
        'sortField?': "'ID' | 'LAST_MODIFIED_TIME'",
        'sortOrder?': "'ASCENDING' | 'DESCENDING'",
      }),
    )
    .output(FileListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdReportsReportIdFilesFileId: t.procedure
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
        profileId: 'string',
        reportId: 'string',
        fileId: 'string',
      }),
    )
    .output(FileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdReportsReportIdRun: t.procedure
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
        profileId: 'string',
        reportId: 'string',
        'synchronous?': 'boolean',
      }),
    )
    .output(FileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdSites: t.procedure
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
        profileId: 'string',
        'acceptsInStreamVideoPlacements?': 'boolean',
        'acceptsInterstitialPlacements?': 'boolean',
        'acceptsPublisherPaidPlacements?': 'boolean',
        'adWordsSite?': 'boolean',
        'approved?': 'boolean',
        'campaignIds?': 'string[]',
        'directorySiteIds?': 'string[]',
        'ids?': 'string[]',
        'maxResults?': 'number.integer >= 0 & number.integer <= 1000',
        'pageToken?': 'string',
        'searchString?': 'string',
        'sortField?': "'ID' | 'NAME'",
        'sortOrder?': "'ASCENDING' | 'DESCENDING'",
        'subaccountId?': 'string',
        'unmappedSite?': 'boolean',
      }),
    )
    .output(SitesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdSites: t.procedure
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
        profileId: 'string',
        'accountId?': type('string').describe(
          'Account ID of this site. This is a read-only field that can be left blank.',
        ),
        'approved?': type('boolean').describe('Whether this site is approved.'),
        'directorySiteId?': type('string').describe(
          'Directory site associated with this site. This is a required field that is read-only after insertion.',
        ),
        'directorySiteIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the directory site. This is a read-only, auto-generated field.',
        ),
        'id?': type('string').describe(
          'ID of this site. This is a read-only, auto-generated field.',
        ),
        'idDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of this site. This is a read-only, auto-generated field.',
        ),
        'keyName?': type('string').describe(
          'Key name of this site. This is a read-only, auto-generated field.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#site".',
        ),
        'name?': type('string').describe(
          'Name of this site.This is a required field. Must be less than 128 characters long. If this site is under a subaccount, the name must be unique among sites of the same subaccount. Otherwise, this site is a top-level site, and the name must be unique among top-level sites of the same account.',
        ),
        'siteContacts?': type(SiteContactSchema).array().describe('Site contacts.'),
        'siteSettings?': SiteSettingsSchema.describe('Site-wide settings.'),
        'subaccountId?': type('string').describe(
          'Subaccount ID of this site. This is a read-only field that can be left blank.',
        ),
        'videoSettings?': SiteVideoSettingsSchema.describe(
          'Default video settings for new placements created under this site. This value will be used to populate the placements.videoSettings field, when no value is specified for the new placement.',
        ),
      }),
    )
    .output(SiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdSites: t.procedure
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
        profileId: 'string',
        'accountId?': type('string').describe(
          'Account ID of this site. This is a read-only field that can be left blank.',
        ),
        'approved?': type('boolean').describe('Whether this site is approved.'),
        'directorySiteId?': type('string').describe(
          'Directory site associated with this site. This is a required field that is read-only after insertion.',
        ),
        'directorySiteIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the directory site. This is a read-only, auto-generated field.',
        ),
        'id?': type('string').describe(
          'ID of this site. This is a read-only, auto-generated field.',
        ),
        'idDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of this site. This is a read-only, auto-generated field.',
        ),
        'keyName?': type('string').describe(
          'Key name of this site. This is a read-only, auto-generated field.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#site".',
        ),
        'name?': type('string').describe(
          'Name of this site.This is a required field. Must be less than 128 characters long. If this site is under a subaccount, the name must be unique among sites of the same subaccount. Otherwise, this site is a top-level site, and the name must be unique among top-level sites of the same account.',
        ),
        'siteContacts?': type(SiteContactSchema).array().describe('Site contacts.'),
        'siteSettings?': SiteSettingsSchema.describe('Site-wide settings.'),
        'subaccountId?': type('string').describe(
          'Subaccount ID of this site. This is a read-only field that can be left blank.',
        ),
        'videoSettings?': SiteVideoSettingsSchema.describe(
          'Default video settings for new placements created under this site. This value will be used to populate the placements.videoSettings field, when no value is specified for the new placement.',
        ),
      }),
    )
    .output(SiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdSites: t.procedure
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
        profileId: 'string',
        id: 'string',
        'accountId?': type('string').describe(
          'Account ID of this site. This is a read-only field that can be left blank.',
        ),
        'approved?': type('boolean').describe('Whether this site is approved.'),
        'directorySiteId?': type('string').describe(
          'Directory site associated with this site. This is a required field that is read-only after insertion.',
        ),
        'directorySiteIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the directory site. This is a read-only, auto-generated field.',
        ),
        'idDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of this site. This is a read-only, auto-generated field.',
        ),
        'keyName?': type('string').describe(
          'Key name of this site. This is a read-only, auto-generated field.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#site".',
        ),
        'name?': type('string').describe(
          'Name of this site.This is a required field. Must be less than 128 characters long. If this site is under a subaccount, the name must be unique among sites of the same subaccount. Otherwise, this site is a top-level site, and the name must be unique among top-level sites of the same account.',
        ),
        'siteContacts?': type(SiteContactSchema).array().describe('Site contacts.'),
        'siteSettings?': SiteSettingsSchema.describe('Site-wide settings.'),
        'subaccountId?': type('string').describe(
          'Subaccount ID of this site. This is a read-only field that can be left blank.',
        ),
        'videoSettings?': SiteVideoSettingsSchema.describe(
          'Default video settings for new placements created under this site. This value will be used to populate the placements.videoSettings field, when no value is specified for the new placement.',
        ),
      }),
    )
    .output(SiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdSitesId: t.procedure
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
        profileId: 'string',
        id: 'string',
      }),
    )
    .output(SiteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdSizes: t.procedure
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
        profileId: 'string',
        'height?': 'number.integer >= 0 & number.integer <= 32767',
        'iabStandard?': 'boolean',
        'ids?': 'string[]',
        'width?': 'number.integer >= 0 & number.integer <= 32767',
      }),
    )
    .output(SizesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdSizes: t.procedure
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
        profileId: 'string',
        'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Height of this size. Acceptable values are 0 to 32767, inclusive.',
        ),
        'iab?': type('boolean').describe(
          'IAB standard size. This is a read-only, auto-generated field.',
        ),
        'id?': type('string').describe(
          'ID of this size. This is a read-only, auto-generated field.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#size".',
        ),
        'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Width of this size. Acceptable values are 0 to 32767, inclusive.',
        ),
      }),
    )
    .output(SizeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdSizesId: t.procedure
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
        profileId: 'string',
        id: 'string',
      }),
    )
    .output(SizeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdSubaccounts: t.procedure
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
        profileId: 'string',
        'ids?': 'string[]',
        'maxResults?': 'number.integer >= 0 & number.integer <= 1000',
        'pageToken?': 'string',
        'searchString?': 'string',
        'sortField?': "'ID' | 'NAME'",
        'sortOrder?': "'ASCENDING' | 'DESCENDING'",
      }),
    )
    .output(SubaccountsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdSubaccounts: t.procedure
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
        profileId: 'string',
        'accountId?': type('string').describe(
          'ID of the account that contains this subaccount. This is a read-only field that can be left blank.',
        ),
        'availablePermissionIds?': type('string[]').describe(
          'IDs of the available user role permissions for this subaccount.',
        ),
        'id?': type('string').describe(
          'ID of this subaccount. This is a read-only, auto-generated field.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#subaccount".',
        ),
        'name?': type('string').describe(
          'Name of this subaccount. This is a required field. Must be less than 128 characters long and be unique among subaccounts of the same account.',
        ),
      }),
    )
    .output(SubaccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdSubaccounts: t.procedure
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
        profileId: 'string',
        'accountId?': type('string').describe(
          'ID of the account that contains this subaccount. This is a read-only field that can be left blank.',
        ),
        'availablePermissionIds?': type('string[]').describe(
          'IDs of the available user role permissions for this subaccount.',
        ),
        'id?': type('string').describe(
          'ID of this subaccount. This is a read-only, auto-generated field.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#subaccount".',
        ),
        'name?': type('string').describe(
          'Name of this subaccount. This is a required field. Must be less than 128 characters long and be unique among subaccounts of the same account.',
        ),
      }),
    )
    .output(SubaccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdSubaccounts: t.procedure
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
        profileId: 'string',
        id: 'string',
        'accountId?': type('string').describe(
          'ID of the account that contains this subaccount. This is a read-only field that can be left blank.',
        ),
        'availablePermissionIds?': type('string[]').describe(
          'IDs of the available user role permissions for this subaccount.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#subaccount".',
        ),
        'name?': type('string').describe(
          'Name of this subaccount. This is a required field. Must be less than 128 characters long and be unique among subaccounts of the same account.',
        ),
      }),
    )
    .output(SubaccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdSubaccountsId: t.procedure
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
        profileId: 'string',
        id: 'string',
      }),
    )
    .output(SubaccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdTargetableRemarketingLists: t.procedure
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
        profileId: 'string',
        advertiserId: 'string',
        'active?': 'boolean',
        'maxResults?': 'number.integer >= 0 & number.integer <= 1000',
        'name?': 'string',
        'pageToken?': 'string',
        'sortField?': "'ID' | 'NAME'",
        'sortOrder?': "'ASCENDING' | 'DESCENDING'",
      }),
    )
    .output(TargetableRemarketingListsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdTargetableRemarketingListsId: t.procedure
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
        profileId: 'string',
        id: 'string',
      }),
    )
    .output(TargetableRemarketingListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdTargetingTemplates: t.procedure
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
        profileId: 'string',
        'advertiserId?': 'string',
        'ids?': 'string[]',
        'maxResults?': 'number.integer >= 0 & number.integer <= 1000',
        'pageToken?': 'string',
        'searchString?': 'string',
        'sortField?': "'ID' | 'NAME'",
        'sortOrder?': "'ASCENDING' | 'DESCENDING'",
      }),
    )
    .output(TargetingTemplatesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdTargetingTemplates: t.procedure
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
        profileId: 'string',
        'accountId?': type('string').describe(
          'Account ID of this targeting template. This field, if left unset, will be auto-generated on insert and is read-only after insert.',
        ),
        'advertiserId?': type('string').describe(
          'Advertiser ID of this targeting template. This is a required field on insert and is read-only after insert.',
        ),
        'advertiserIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
        ),
        'dayPartTargeting?': DayPartTargetingSchema.describe('Time and day targeting criteria.'),
        'geoTargeting?': GeoTargetingSchema.describe('Geographical targeting criteria.'),
        'id?': type('string').describe(
          'ID of this targeting template. This is a read-only, auto-generated field.',
        ),
        'keyValueTargetingExpression?': KeyValueTargetingExpressionSchema.describe(
          'Key-value targeting criteria.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#targetingTemplate".',
        ),
        'languageTargeting?': LanguageTargetingSchema.describe('Language targeting criteria.'),
        'listTargetingExpression?': ListTargetingExpressionSchema.describe(
          'Remarketing list targeting criteria.',
        ),
        'name?': type('string').describe(
          'Name of this targeting template. This field is required. It must be less than 256 characters long and unique within an advertiser.',
        ),
        'subaccountId?': type('string').describe(
          'Subaccount ID of this targeting template. This field, if left unset, will be auto-generated on insert and is read-only after insert.',
        ),
        'technologyTargeting?': TechnologyTargetingSchema.describe(
          'Technology platform targeting criteria.',
        ),
      }),
    )
    .output(TargetingTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdTargetingTemplates: t.procedure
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
        profileId: 'string',
        'accountId?': type('string').describe(
          'Account ID of this targeting template. This field, if left unset, will be auto-generated on insert and is read-only after insert.',
        ),
        'advertiserId?': type('string').describe(
          'Advertiser ID of this targeting template. This is a required field on insert and is read-only after insert.',
        ),
        'advertiserIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
        ),
        'dayPartTargeting?': DayPartTargetingSchema.describe('Time and day targeting criteria.'),
        'geoTargeting?': GeoTargetingSchema.describe('Geographical targeting criteria.'),
        'id?': type('string').describe(
          'ID of this targeting template. This is a read-only, auto-generated field.',
        ),
        'keyValueTargetingExpression?': KeyValueTargetingExpressionSchema.describe(
          'Key-value targeting criteria.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#targetingTemplate".',
        ),
        'languageTargeting?': LanguageTargetingSchema.describe('Language targeting criteria.'),
        'listTargetingExpression?': ListTargetingExpressionSchema.describe(
          'Remarketing list targeting criteria.',
        ),
        'name?': type('string').describe(
          'Name of this targeting template. This field is required. It must be less than 256 characters long and unique within an advertiser.',
        ),
        'subaccountId?': type('string').describe(
          'Subaccount ID of this targeting template. This field, if left unset, will be auto-generated on insert and is read-only after insert.',
        ),
        'technologyTargeting?': TechnologyTargetingSchema.describe(
          'Technology platform targeting criteria.',
        ),
      }),
    )
    .output(TargetingTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdTargetingTemplates: t.procedure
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
        profileId: 'string',
        id: 'string',
        'accountId?': type('string').describe(
          'Account ID of this targeting template. This field, if left unset, will be auto-generated on insert and is read-only after insert.',
        ),
        'advertiserId?': type('string').describe(
          'Advertiser ID of this targeting template. This is a required field on insert and is read-only after insert.',
        ),
        'advertiserIdDimensionValue?': DimensionValueSchema.describe(
          'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
        ),
        'dayPartTargeting?': DayPartTargetingSchema.describe('Time and day targeting criteria.'),
        'geoTargeting?': GeoTargetingSchema.describe('Geographical targeting criteria.'),
        'keyValueTargetingExpression?': KeyValueTargetingExpressionSchema.describe(
          'Key-value targeting criteria.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#targetingTemplate".',
        ),
        'languageTargeting?': LanguageTargetingSchema.describe('Language targeting criteria.'),
        'listTargetingExpression?': ListTargetingExpressionSchema.describe(
          'Remarketing list targeting criteria.',
        ),
        'name?': type('string').describe(
          'Name of this targeting template. This field is required. It must be less than 256 characters long and unique within an advertiser.',
        ),
        'subaccountId?': type('string').describe(
          'Subaccount ID of this targeting template. This field, if left unset, will be auto-generated on insert and is read-only after insert.',
        ),
        'technologyTargeting?': TechnologyTargetingSchema.describe(
          'Technology platform targeting criteria.',
        ),
      }),
    )
    .output(TargetingTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdTargetingTemplatesId: t.procedure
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
        profileId: 'string',
        id: 'string',
      }),
    )
    .output(TargetingTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdUserRolePermissionGroups: t.procedure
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
        profileId: 'string',
      }),
    )
    .output(UserRolePermissionGroupsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdUserRolePermissionGroupsId: t.procedure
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
        profileId: 'string',
        id: 'string',
      }),
    )
    .output(UserRolePermissionGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdUserRolePermissions: t.procedure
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
        profileId: 'string',
        'ids?': 'string[]',
      }),
    )
    .output(UserRolePermissionsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdUserRolePermissionsId: t.procedure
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
        profileId: 'string',
        id: 'string',
      }),
    )
    .output(UserRolePermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdUserRoles: t.procedure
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
        profileId: 'string',
        'accountUserRoleOnly?': 'boolean',
        'ids?': 'string[]',
        'maxResults?': 'number.integer >= 0 & number.integer <= 1000',
        'pageToken?': 'string',
        'searchString?': 'string',
        'sortField?': "'ID' | 'NAME'",
        'sortOrder?': "'ASCENDING' | 'DESCENDING'",
        'subaccountId?': 'string',
      }),
    )
    .output(UserRolesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdUserRoles: t.procedure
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
        profileId: 'string',
        'accountId?': type('string').describe(
          'Account ID of this user role. This is a read-only field that can be left blank.',
        ),
        'defaultUserRole?': type('boolean').describe(
          'Whether this is a default user role. Default user roles are created by the system for the account/subaccount and cannot be modified or deleted. Each default user role comes with a basic set of preassigned permissions.',
        ),
        'id?': type('string').describe(
          'ID of this user role. This is a read-only, auto-generated field.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userRole".',
        ),
        'name?': type('string').describe(
          'Name of this user role. This is a required field. Must be less than 256 characters long. If this user role is under a subaccount, the name must be unique among sites of the same subaccount. Otherwise, this user role is a top-level user role, and the name must be unique among top-level user roles of the same account.',
        ),
        'parentUserRoleId?': type('string').describe(
          'ID of the user role that this user role is based on or copied from. This is a required field.',
        ),
        'permissions?': type(UserRolePermissionSchema)
          .array()
          .describe('List of permissions associated with this user role.'),
        'subaccountId?': type('string').describe(
          'Subaccount ID of this user role. This is a read-only field that can be left blank.',
        ),
      }),
    )
    .output(UserRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdUserRoles: t.procedure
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
        profileId: 'string',
        'accountId?': type('string').describe(
          'Account ID of this user role. This is a read-only field that can be left blank.',
        ),
        'defaultUserRole?': type('boolean').describe(
          'Whether this is a default user role. Default user roles are created by the system for the account/subaccount and cannot be modified or deleted. Each default user role comes with a basic set of preassigned permissions.',
        ),
        'id?': type('string').describe(
          'ID of this user role. This is a read-only, auto-generated field.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userRole".',
        ),
        'name?': type('string').describe(
          'Name of this user role. This is a required field. Must be less than 256 characters long. If this user role is under a subaccount, the name must be unique among sites of the same subaccount. Otherwise, this user role is a top-level user role, and the name must be unique among top-level user roles of the same account.',
        ),
        'parentUserRoleId?': type('string').describe(
          'ID of the user role that this user role is based on or copied from. This is a required field.',
        ),
        'permissions?': type(UserRolePermissionSchema)
          .array()
          .describe('List of permissions associated with this user role.'),
        'subaccountId?': type('string').describe(
          'Subaccount ID of this user role. This is a read-only field that can be left blank.',
        ),
      }),
    )
    .output(UserRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdUserRoles: t.procedure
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
        profileId: 'string',
        id: 'string',
        'accountId?': type('string').describe(
          'Account ID of this user role. This is a read-only field that can be left blank.',
        ),
        'defaultUserRole?': type('boolean').describe(
          'Whether this is a default user role. Default user roles are created by the system for the account/subaccount and cannot be modified or deleted. Each default user role comes with a basic set of preassigned permissions.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userRole".',
        ),
        'name?': type('string').describe(
          'Name of this user role. This is a required field. Must be less than 256 characters long. If this user role is under a subaccount, the name must be unique among sites of the same subaccount. Otherwise, this user role is a top-level user role, and the name must be unique among top-level user roles of the same account.',
        ),
        'parentUserRoleId?': type('string').describe(
          'ID of the user role that this user role is based on or copied from. This is a required field.',
        ),
        'permissions?': type(UserRolePermissionSchema)
          .array()
          .describe('List of permissions associated with this user role.'),
        'subaccountId?': type('string').describe(
          'Subaccount ID of this user role. This is a read-only field that can be left blank.',
        ),
      }),
    )
    .output(UserRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdUserRolesId: t.procedure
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
        profileId: 'string',
        id: 'string',
      }),
    )
    .output(UserRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserprofilesProfileIdUserRolesId: t.procedure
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
        profileId: 'string',
        id: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdVideoFormats: t.procedure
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
        profileId: 'string',
      }),
    )
    .output(VideoFormatsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdVideoFormatsId: t.procedure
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
        profileId: 'string',
        id: 'number.integer',
      }),
    )
    .output(VideoFormatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
