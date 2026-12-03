import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const LookbackConfigurationSchema = Schema.Struct({
  clickDuration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Lookback window, in days, from the last time a given user clicked on one of your ads. If you enter 0, clicks will not be considered as triggering events for floodlight tracking. If you leave this field blank, the default value for your account will be used. Acceptable values are 0 to 90, inclusive.',
    }),
  ),
  postImpressionActivitiesDuration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Lookback window, in days, from the last time a given user viewed one of your ads. If you enter 0, impressions will not be considered as triggering events for floodlight tracking. If you leave this field blank, the default value for your account will be used. Acceptable values are 0 to 90, inclusive.',
    }),
  ),
}).annotate({ description: 'Lookback configuration settings.' })

export type LookbackConfiguration = Schema.Schema.Type<typeof LookbackConfigurationSchema>

export const ReportsConfigurationSchema = Schema.Struct({
  exposureToConversionEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the exposure to conversion report is enabled. This report shows detailed pathway information on up to 10 of the most recent ad exposures seen by a user before converting.',
    }),
  ),
  lookbackConfiguration: Schema.optionalKey(
    LookbackConfigurationSchema.annotate({
      description: 'Default lookback windows for new advertisers in this account.',
    }),
  ),
  reportGenerationTimeZoneId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Report generation time zone ID of this account. This is a required field that can only be changed by a superuser. Acceptable values are: - "1" for "America/New_York" - "2" for "Europe/London" - "3" for "Europe/Paris" - "4" for "Africa/Johannesburg" - "5" for "Asia/Jerusalem" - "6" for "Asia/Shanghai" - "7" for "Asia/Hong_Kong" - "8" for "Asia/Tokyo" - "9" for "Australia/Sydney" - "10" for "Asia/Dubai" - "11" for "America/Los_Angeles" - "12" for "Pacific/Auckland" - "13" for "America/Sao_Paulo" - "16" for "America/Asuncion" - "17" for "America/Chicago" - "18" for "America/Denver" - "19" for "America/St_Johns" - "20" for "Asia/Dhaka" - "21" for "Asia/Jakarta" - "22" for "Asia/Kabul" - "23" for "Asia/Karachi" - "24" for "Asia/Calcutta" - "25" for "Asia/Pyongyang" - "26" for "Asia/Rangoon" - "27" for "Atlantic/Cape_Verde" - "28" for "Atlantic/South_Georgia" - "29" for "Australia/Adelaide" - "30" for "Australia/Lord_Howe" - "31" for "Europe/Moscow" - "32" for "Pacific/Kiritimati" - "35" for "Pacific/Norfolk" - "36" for "Pacific/Tongatapu" ',
    }),
  ),
}).annotate({ description: 'Reporting Configuration' })

export type ReportsConfiguration = Schema.Schema.Type<typeof ReportsConfigurationSchema>

export const AccountSchema = Schema.Struct({
  accountPermissionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Account permissions assigned to this account.',
    }),
  ),
  accountProfile: Schema.optionalKey(
    Schema.Literals(['ACCOUNT_PROFILE_BASIC', 'ACCOUNT_PROFILE_STANDARD']).annotate({
      description: 'Profile for this account. This is a read-only field that can be left blank.',
    }),
  ),
  active: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this account is active.' }),
  ),
  activeAdsLimitTier: Schema.optionalKey(
    Schema.Literals([
      'ACTIVE_ADS_TIER_40K',
      'ACTIVE_ADS_TIER_75K',
      'ACTIVE_ADS_TIER_100K',
      'ACTIVE_ADS_TIER_200K',
      'ACTIVE_ADS_TIER_300K',
      'ACTIVE_ADS_TIER_500K',
      'ACTIVE_ADS_TIER_750K',
      'ACTIVE_ADS_TIER_1M',
    ]).annotate({ description: 'Maximum number of active ads allowed for this account.' }),
  ),
  activeViewOptOut: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to serve creatives with Active View tags. If disabled, viewability data will not be available for any impressions.',
    }),
  ),
  availablePermissionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'User role permissions available to the user roles of this account.',
    }),
  ),
  countryId: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the country associated with this account.' }),
  ),
  currencyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of currency associated with this account. This is a required field. Acceptable values are: - "1" for USD - "2" for GBP - "3" for ESP - "4" for SEK - "5" for CAD - "6" for JPY - "7" for DEM - "8" for AUD - "9" for FRF - "10" for ITL - "11" for DKK - "12" for NOK - "13" for FIM - "14" for ZAR - "15" for IEP - "16" for NLG - "17" for EUR - "18" for KRW - "19" for TWD - "20" for SGD - "21" for CNY - "22" for HKD - "23" for NZD - "24" for MYR - "25" for BRL - "26" for PTE - "28" for CLP - "29" for TRY - "30" for ARS - "31" for PEN - "32" for ILS - "33" for CHF - "34" for VEF - "35" for COP - "36" for GTQ - "37" for PLN - "39" for INR - "40" for THB - "41" for IDR - "42" for CZK - "43" for RON - "44" for HUF - "45" for RUB - "46" for AED - "47" for BGN - "48" for HRK - "49" for MXN - "50" for NGN - "51" for EGP ',
    }),
  ),
  defaultCreativeSizeId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Default placement dimensions for this account.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of this account.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of this account. This is a read-only, auto-generated field.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#account".',
    }),
  ),
  locale: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Locale of this account. Acceptable values are: - "cs" (Czech) - "de" (German) - "en" (English) - "en-GB" (English United Kingdom) - "es" (Spanish) - "fr" (French) - "it" (Italian) - "ja" (Japanese) - "ko" (Korean) - "pl" (Polish) - "pt-BR" (Portuguese Brazil) - "ru" (Russian) - "sv" (Swedish) - "tr" (Turkish) - "zh-CN" (Chinese Simplified) - "zh-TW" (Chinese Traditional) ',
    }),
  ),
  maximumImageSize: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Maximum image size allowed for this account, in kilobytes. Value must be greater than or equal to 1.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of this account. This is a required field, and must be less than 128 characters long and be globally unique.',
    }),
  ),
  nielsenOcrEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether campaigns created in this account will be enabled for Nielsen OCR reach ratings by default.',
    }),
  ),
  reportsConfiguration: Schema.optionalKey(
    ReportsConfigurationSchema.annotate({
      description: 'Reporting configuration of this account.',
    }),
  ),
  shareReportsWithTwitter: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Share Path to Conversion reports with Twitter.' }),
  ),
  teaserSizeLimit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'File size limit in kilobytes of Rich Media teaser creatives. Acceptable values are 1 to 10240, inclusive.',
    }),
  ),
}).annotate({ description: 'Contains properties of a Campaign Manager account.' })

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const AccountActiveAdSummarySchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the account.' })),
  activeAds: Schema.optionalKey(
    Schema.String.annotate({ description: 'Ads that have been activated for the account' }),
  ),
  activeAdsLimitTier: Schema.optionalKey(
    Schema.Literals([
      'ACTIVE_ADS_TIER_40K',
      'ACTIVE_ADS_TIER_75K',
      'ACTIVE_ADS_TIER_100K',
      'ACTIVE_ADS_TIER_200K',
      'ACTIVE_ADS_TIER_300K',
      'ACTIVE_ADS_TIER_500K',
      'ACTIVE_ADS_TIER_750K',
      'ACTIVE_ADS_TIER_1M',
    ]).annotate({ description: 'Maximum number of active ads allowed for the account.' }),
  ),
  availableAds: Schema.optionalKey(
    Schema.String.annotate({ description: 'Ads that can be activated for the account.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountActiveAdSummary".',
    }),
  ),
}).annotate({ description: 'Gets a summary of active ads in an account.' })

export type AccountActiveAdSummary = Schema.Schema.Type<typeof AccountActiveAdSummarySchema>

export const AccountPermissionSchema = Schema.Struct({
  accountProfiles: Schema.optionalKey(
    Schema.Array(Schema.Literals(['ACCOUNT_PROFILE_BASIC', 'ACCOUNT_PROFILE_STANDARD'])).annotate({
      description:
        'Account profiles associated with this account permission. Possible values are: - "ACCOUNT_PROFILE_BASIC" - "ACCOUNT_PROFILE_STANDARD" ',
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'ID of this account permission.' })),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountPermission".',
    }),
  ),
  level: Schema.optionalKey(
    Schema.Literals(['USER', 'ADMINISTRATOR']).annotate({
      description: 'Administrative level required to enable this account permission.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of this account permission.' }),
  ),
  permissionGroupId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Permission group of this account permission.' }),
  ),
}).annotate({
  description:
    'AccountPermissions contains information about a particular account permission. Some features of Campaign Manager require an account permission to be present in the account.',
})

export type AccountPermission = Schema.Schema.Type<typeof AccountPermissionSchema>

export const AccountPermissionGroupSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of this account permission group.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountPermissionGroup".',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of this account permission group.' }),
  ),
}).annotate({
  description:
    'AccountPermissionGroups contains a mapping of permission group IDs to names. A permission group is a grouping of account permissions.',
})

export type AccountPermissionGroup = Schema.Schema.Type<typeof AccountPermissionGroupSchema>

export const AccountPermissionGroupsListResponseSchema = Schema.Struct({
  accountPermissionGroups: Schema.optionalKey(
    Schema.Array(AccountPermissionGroupSchema).annotate({
      description: 'Account permission group collection.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountPermissionGroupsListResponse".',
    }),
  ),
}).annotate({ description: 'Account Permission Group List Response' })

export type AccountPermissionGroupsListResponse = Schema.Schema.Type<
  typeof AccountPermissionGroupsListResponseSchema
>

export const AccountPermissionsListResponseSchema = Schema.Struct({
  accountPermissions: Schema.optionalKey(
    Schema.Array(AccountPermissionSchema).annotate({
      description: 'Account permission collection.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountPermissionsListResponse".',
    }),
  ),
}).annotate({ description: 'Account Permission List Response' })

export type AccountPermissionsListResponse = Schema.Schema.Type<
  typeof AccountPermissionsListResponseSchema
>

export const ObjectFilterSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#objectFilter".',
    }),
  ),
  objectIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Applicable when status is ASSIGNED. The user has access to objects with these object IDs.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['NONE', 'ASSIGNED', 'ALL']).annotate({
      description:
        'Status of the filter. NONE means the user has access to none of the objects. ALL means the user has access to all objects. ASSIGNED means the user has access to the objects with IDs in the objectIds list.',
    }),
  ),
}).annotate({ description: 'Object Filter.' })

export type ObjectFilter = Schema.Schema.Type<typeof ObjectFilterSchema>

export const AccountUserProfileSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Account ID of the user profile. This is a read-only field that can be left blank.',
    }),
  ),
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this user profile is active. This defaults to false, and must be set true on insert for the user profile to be usable.',
    }),
  ),
  advertiserFilter: Schema.optionalKey(
    ObjectFilterSchema.annotate({
      description: 'Filter that describes which advertisers are visible to the user profile.',
    }),
  ),
  campaignFilter: Schema.optionalKey(
    ObjectFilterSchema.annotate({
      description: 'Filter that describes which campaigns are visible to the user profile.',
    }),
  ),
  comments: Schema.optionalKey(
    Schema.String.annotate({ description: 'Comments for this user profile.' }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Email of the user profile. The email addresss must be linked to a Google Account. This field is required on insertion and is read-only after insertion.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of the user profile. This is a read-only, auto-generated field.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountUserProfile".',
    }),
  ),
  locale: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Locale of the user profile. This is a required field. Acceptable values are: - "cs" (Czech) - "de" (German) - "en" (English) - "en-GB" (English United Kingdom) - "es" (Spanish) - "fr" (French) - "it" (Italian) - "ja" (Japanese) - "ko" (Korean) - "pl" (Polish) - "pt-BR" (Portuguese Brazil) - "ru" (Russian) - "sv" (Swedish) - "tr" (Turkish) - "zh-CN" (Chinese Simplified) - "zh-TW" (Chinese Traditional) ',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the user profile. This is a required field. Must be less than 64 characters long, must be globally unique, and cannot contain whitespace or any of the following characters: "&;<>"#%,".',
    }),
  ),
  siteFilter: Schema.optionalKey(
    ObjectFilterSchema.annotate({
      description: 'Filter that describes which sites are visible to the user profile.',
    }),
  ),
  subaccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Subaccount ID of the user profile. This is a read-only field that can be left blank.',
    }),
  ),
  traffickerType: Schema.optionalKey(
    Schema.Literals([
      'INTERNAL_NON_TRAFFICKER',
      'INTERNAL_TRAFFICKER',
      'EXTERNAL_TRAFFICKER',
    ]).annotate({
      description: 'Trafficker type of this user profile. This is a read-only field.',
    }),
  ),
  userAccessType: Schema.optionalKey(
    Schema.Literals([
      'NORMAL_USER',
      'SUPER_USER',
      'INTERNAL_ADMINISTRATOR',
      'READ_ONLY_SUPER_USER',
    ]).annotate({
      description:
        'User type of the user profile. This is a read-only field that can be left blank.',
    }),
  ),
  userRoleFilter: Schema.optionalKey(
    ObjectFilterSchema.annotate({
      description: 'Filter that describes which user roles are visible to the user profile.',
    }),
  ),
  userRoleId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'User role ID of the user profile. This is a required field.',
    }),
  ),
}).annotate({
  description:
    'AccountUserProfiles contains properties of a Campaign Manager user profile. This resource is specifically for managing user profiles, whereas UserProfiles is for accessing the API.',
})

export type AccountUserProfile = Schema.Schema.Type<typeof AccountUserProfileSchema>

export const AccountUserProfilesListResponseSchema = Schema.Struct({
  accountUserProfiles: Schema.optionalKey(
    Schema.Array(AccountUserProfileSchema).annotate({
      description: 'Account user profile collection.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountUserProfilesListResponse".',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Pagination token to be used for the next list operation.',
    }),
  ),
}).annotate({ description: 'Account User Profile List Response' })

export type AccountUserProfilesListResponse = Schema.Schema.Type<
  typeof AccountUserProfilesListResponseSchema
>

export const AccountsListResponseSchema = Schema.Struct({
  accounts: Schema.optionalKey(
    Schema.Array(AccountSchema).annotate({ description: 'Account collection.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountsListResponse".',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Pagination token to be used for the next list operation.',
    }),
  ),
}).annotate({ description: 'Account List Response' })

export type AccountsListResponse = Schema.Schema.Type<typeof AccountsListResponseSchema>

export const DimensionValueSchema = Schema.Struct({
  dimensionName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the dimension.' }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({ description: 'The eTag of this response for caching purposes.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID associated with the value if available.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The kind of resource this is, in this case dfareporting#dimensionValue.',
    }),
  ),
  matchType: Schema.optionalKey(
    Schema.Literals(['EXACT', 'BEGINS_WITH', 'CONTAINS', 'WILDCARD_EXPRESSION']).annotate({
      description:
        "Determines how the 'value' field is matched when filtering. If not specified, defaults to EXACT. If set to WILDCARD_EXPRESSION, '*' is allowed as a placeholder for variable length character sequences, and it can be escaped with a backslash. Note, only paid search dimensions ('dfa:paidSearch*') allow a matchType other than EXACT.",
    }),
  ),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'The value of the dimension.' })),
}).annotate({ description: 'Represents a DimensionValue resource.' })

export type DimensionValue = Schema.Schema.Type<typeof DimensionValueSchema>

export const ActivitiesSchema = Schema.Struct({
  filters: Schema.optionalKey(
    Schema.Array(DimensionValueSchema).annotate({
      description:
        'List of activity filters. The dimension values need to be all either of type "dfa:activity" or "dfa:activityGroup".',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The kind of resource this is, in this case dfareporting#activities.',
    }),
  ),
  metricNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of names of floodlight activity metrics.',
    }),
  ),
}).annotate({ description: 'Represents an activity group.' })

export type Activities = Schema.Schema.Type<typeof ActivitiesSchema>

export const ClickThroughUrlSchema = Schema.Struct({
  computedClickThroughUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Read-only convenience field representing the actual URL that will be used for this click-through. The URL is computed as follows: - If defaultLandingPage is enabled then the campaign's default landing page URL is assigned to this field. - If defaultLandingPage is not enabled and a landingPageId is specified then that landing page's URL is assigned to this field. - If neither of the above cases apply, then the customClickThroughUrl is assigned to this field. ",
    }),
  ),
  customClickThroughUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Custom click-through URL. Applicable if the defaultLandingPage field is set to false and the landingPageId field is left unset.',
    }),
  ),
  defaultLandingPage: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the campaign default landing page is used.' }),
  ),
  landingPageId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of the landing page for the click-through URL. Applicable if the defaultLandingPage field is set to false.',
    }),
  ),
}).annotate({ description: 'Click-through URL' })

export type ClickThroughUrl = Schema.Schema.Type<typeof ClickThroughUrlSchema>

export const ClickThroughUrlSuffixPropertiesSchema = Schema.Struct({
  clickThroughUrlSuffix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Click-through URL suffix to apply to all ads in this entity's scope. Must be less than 128 characters long.",
    }),
  ),
  overrideInheritedSuffix: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this entity should override the inherited click-through URL suffix with its own defined value.',
    }),
  ),
}).annotate({ description: 'Click Through URL Suffix settings.' })

export type ClickThroughUrlSuffixProperties = Schema.Schema.Type<
  typeof ClickThroughUrlSuffixPropertiesSchema
>

export const LastModifiedInfoSchema = Schema.Struct({
  time: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp of the last change in milliseconds since epoch.',
    }),
  ),
}).annotate({ description: 'Modification timestamp.' })

export type LastModifiedInfo = Schema.Schema.Type<typeof LastModifiedInfoSchema>

export const CreativeGroupAssignmentSchema = Schema.Struct({
  creativeGroupId: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the creative group to be assigned.' }),
  ),
  creativeGroupNumber: Schema.optionalKey(
    Schema.Literals(['CREATIVE_GROUP_ONE', 'CREATIVE_GROUP_TWO']).annotate({
      description: 'Creative group number of the creative group assignment.',
    }),
  ),
}).annotate({ description: 'Creative Group Assignment.' })

export type CreativeGroupAssignment = Schema.Schema.Type<typeof CreativeGroupAssignmentSchema>

export const CompanionClickThroughOverrideSchema = Schema.Struct({
  clickThroughUrl: Schema.optionalKey(
    ClickThroughUrlSchema.annotate({
      description: 'Click-through URL of this companion click-through override.',
    }),
  ),
  creativeId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of the creative for this companion click-through override.',
    }),
  ),
}).annotate({ description: 'Companion Click-through override.' })

export type CompanionClickThroughOverride = Schema.Schema.Type<
  typeof CompanionClickThroughOverrideSchema
>

export const RichMediaExitOverrideSchema = Schema.Struct({
  clickThroughUrl: Schema.optionalKey(
    ClickThroughUrlSchema.annotate({
      description:
        'Click-through URL of this rich media exit override. Applicable if the enabled field is set to true.',
    }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to use the clickThroughUrl. If false, the creative-level exit will be used.',
    }),
  ),
  exitId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID for the override to refer to a specific exit in the creative.',
    }),
  ),
}).annotate({ description: 'Rich Media Exit Override.' })

export type RichMediaExitOverride = Schema.Schema.Type<typeof RichMediaExitOverrideSchema>

export const CreativeAssignmentSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether this creative assignment is active. When true, the creative will be included in the ad's rotation.",
    }),
  ),
  applyEventTags: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether applicable event tags should fire when this creative assignment is rendered. If this value is unset when the ad is inserted or updated, it will default to true for all creative types EXCEPT for INTERNAL_REDIRECT, INTERSTITIAL_INTERNAL_REDIRECT, and INSTREAM_VIDEO.',
    }),
  ),
  clickThroughUrl: Schema.optionalKey(
    ClickThroughUrlSchema.annotate({
      description: 'Click-through URL of the creative assignment.',
    }),
  ),
  companionCreativeOverrides: Schema.optionalKey(
    Schema.Array(CompanionClickThroughOverrideSchema).annotate({
      description:
        'Companion creative overrides for this creative assignment. Applicable to video ads.',
    }),
  ),
  creativeGroupAssignments: Schema.optionalKey(
    Schema.Array(CreativeGroupAssignmentSchema).annotate({
      description:
        'Creative group assignments for this creative assignment. Only one assignment per creative group number is allowed for a maximum of two assignments.',
    }),
  ),
  creativeId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of the creative to be assigned. This is a required field.',
    }),
  ),
  creativeIdDimensionValue: Schema.optionalKey(
    DimensionValueSchema.annotate({
      description:
        'Dimension value for the ID of the creative. This is a read-only, auto-generated field.',
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  richMediaExitOverrides: Schema.optionalKey(
    Schema.Array(RichMediaExitOverrideSchema).annotate({
      description:
        'Rich media exit overrides for this creative assignment. Applicable when the creative type is any of the following: - DISPLAY - RICH_MEDIA_INPAGE - RICH_MEDIA_INPAGE_FLOATING - RICH_MEDIA_IM_EXPAND - RICH_MEDIA_EXPANDING - RICH_MEDIA_INTERSTITIAL_FLOAT - RICH_MEDIA_MOBILE_IN_APP - RICH_MEDIA_MULTI_FLOATING - RICH_MEDIA_PEEL_DOWN - VPAID_LINEAR - VPAID_NON_LINEAR ',
    }),
  ),
  sequence: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Sequence number of the creative assignment, applicable when the rotation type is CREATIVE_ROTATION_TYPE_SEQUENTIAL. Acceptable values are 1 to 65535, inclusive.',
    }),
  ),
  sslCompliant: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the creative to be assigned is SSL-compliant. This is a read-only field that is auto-generated when the ad is inserted or updated.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  weight: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Weight of the creative assignment, applicable when the rotation type is CREATIVE_ROTATION_TYPE_RANDOM. Value must be greater than or equal to 1.',
    }),
  ),
}).annotate({ description: 'Creative Assignment.' })

export type CreativeAssignment = Schema.Schema.Type<typeof CreativeAssignmentSchema>

export const CreativeRotationSchema = Schema.Struct({
  creativeAssignments: Schema.optionalKey(
    Schema.Array(CreativeAssignmentSchema).annotate({
      description: 'Creative assignments in this creative rotation.',
    }),
  ),
  creativeOptimizationConfigurationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Creative optimization configuration that is used by this ad. It should refer to one of the existing optimization configurations in the ad's campaign. If it is unset or set to 0, then the campaign's default optimization configuration will be used for this ad.",
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'CREATIVE_ROTATION_TYPE_SEQUENTIAL',
      'CREATIVE_ROTATION_TYPE_RANDOM',
    ]).annotate({
      description:
        'Type of creative rotation. Can be used to specify whether to use sequential or random rotation.',
    }),
  ),
  weightCalculationStrategy: Schema.optionalKey(
    Schema.Literals([
      'WEIGHT_STRATEGY_EQUAL',
      'WEIGHT_STRATEGY_CUSTOM',
      'WEIGHT_STRATEGY_HIGHEST_CTR',
      'WEIGHT_STRATEGY_OPTIMIZED',
    ]).annotate({
      description: 'Strategy for calculating weights. Used with CREATIVE_ROTATION_TYPE_RANDOM.',
    }),
  ),
}).annotate({ description: 'Creative Rotation.' })

export type CreativeRotation = Schema.Schema.Type<typeof CreativeRotationSchema>

export const DayPartTargetingSchema = Schema.Struct({
  daysOfWeek: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'MONDAY',
        'TUESDAY',
        'WEDNESDAY',
        'THURSDAY',
        'FRIDAY',
        'SATURDAY',
        'SUNDAY',
      ]),
    ).annotate({
      description:
        'Days of the week when the ad will serve. Acceptable values are: - "SUNDAY" - "MONDAY" - "TUESDAY" - "WEDNESDAY" - "THURSDAY" - "FRIDAY" - "SATURDAY" ',
    }),
  ),
  hoursOfDay: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'Hours of the day when the ad will serve, where 0 is midnight to 1 AM and 23 is 11 PM to midnight. Can be specified with days of week, in which case the ad would serve during these hours on the specified days. For example if Monday, Wednesday, Friday are the days of week specified and 9-10am, 3-5pm (hours 9, 15, and 16) is specified, the ad would serve Monday, Wednesdays, and Fridays at 9-10am and 3-5pm. Acceptable values are 0 to 23, inclusive.',
    }),
  ),
  userLocalTime: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether or not to use the user's local time. If false, the America/New York time zone applies.",
    }),
  ),
}).annotate({ description: 'Day Part Targeting.' })

export type DayPartTargeting = Schema.Schema.Type<typeof DayPartTargetingSchema>

export const DefaultClickThroughEventTagPropertiesSchema = Schema.Struct({
  defaultClickThroughEventTagId: Schema.optionalKey(
    Schema.String.annotate({
      description: "ID of the click-through event tag to apply to all ads in this entity's scope.",
    }),
  ),
  overrideInheritedEventTag: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this entity should override the inherited default click-through event tag with its own defined value.',
    }),
  ),
}).annotate({
  description:
    "Properties of inheriting and overriding the default click-through event tag. A campaign may override the event tag defined at the advertiser level, and an ad may also override the campaign's setting further.",
})

export type DefaultClickThroughEventTagProperties = Schema.Schema.Type<
  typeof DefaultClickThroughEventTagPropertiesSchema
>

export const FrequencyCapSchema = Schema.Struct({
  duration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Duration of time, in seconds, for this frequency cap. The maximum duration is 90 days. Acceptable values are 1 to 7776000, inclusive.',
    }),
  ),
  impressions: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Number of times an individual user can be served the ad within the specified duration. Acceptable values are 1 to 15, inclusive.',
    }),
  ),
}).annotate({ description: 'Frequency Cap.' })

export type FrequencyCap = Schema.Schema.Type<typeof FrequencyCapSchema>

export const DeliveryScheduleSchema = Schema.Struct({
  frequencyCap: Schema.optionalKey(
    FrequencyCapSchema.annotate({
      description:
        'Limit on the number of times an individual user can be served the ad within a specified period of time.',
    }),
  ),
  hardCutoff: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether or not hard cutoff is enabled. If true, the ad will not serve after the end date and time. Otherwise the ad will continue to be served until it has reached its delivery goals.',
    }),
  ),
  impressionRatio: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Impression ratio for this ad. This ratio determines how often each ad is served relative to the others. For example, if ad A has an impression ratio of 1 and ad B has an impression ratio of 3, then Campaign Manager will serve ad B three times as often as ad A. Acceptable values are 1 to 10, inclusive.',
    }),
  ),
  priority: Schema.optionalKey(
    Schema.Literals([
      'AD_PRIORITY_01',
      'AD_PRIORITY_02',
      'AD_PRIORITY_03',
      'AD_PRIORITY_04',
      'AD_PRIORITY_05',
      'AD_PRIORITY_06',
      'AD_PRIORITY_07',
      'AD_PRIORITY_08',
      'AD_PRIORITY_09',
      'AD_PRIORITY_10',
      'AD_PRIORITY_11',
      'AD_PRIORITY_12',
      'AD_PRIORITY_13',
      'AD_PRIORITY_14',
      'AD_PRIORITY_15',
      'AD_PRIORITY_16',
    ]).annotate({
      description:
        'Serving priority of an ad, with respect to other ads. The lower the priority number, the greater the priority with which it is served.',
    }),
  ),
}).annotate({ description: 'Delivery Schedule.' })

export type DeliverySchedule = Schema.Schema.Type<typeof DeliveryScheduleSchema>

export const EventTagOverrideSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this override is enabled.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of this event tag override. This is a read-only, auto-generated field.',
    }),
  ),
}).annotate({ description: 'Event tag override information.' })

export type EventTagOverride = Schema.Schema.Type<typeof EventTagOverrideSchema>

export const CitySchema = Schema.Struct({
  countryCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Country code of the country to which this city belongs.',
    }),
  ),
  countryDartId: Schema.optionalKey(
    Schema.String.annotate({ description: 'DART ID of the country to which this city belongs.' }),
  ),
  dartId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'DART ID of this city. This is the ID used for targeting and generating reports.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#city".',
    }),
  ),
  metroCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Metro region code of the metro region (DMA) to which this city belongs.',
    }),
  ),
  metroDmaId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of the metro region (DMA) to which this city belongs.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of this city.' })),
  regionCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Region code of the region to which this city belongs.',
    }),
  ),
  regionDartId: Schema.optionalKey(
    Schema.String.annotate({ description: 'DART ID of the region to which this city belongs.' }),
  ),
}).annotate({ description: 'Contains information about a city that can be targeted by ads.' })

export type City = Schema.Schema.Type<typeof CitySchema>

export const CountrySchema = Schema.Struct({
  countryCode: Schema.optionalKey(Schema.String.annotate({ description: 'Country code.' })),
  dartId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'DART ID of this country. This is the ID used for targeting and generating reports.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#country".',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of this country.' })),
  sslEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether ad serving supports secure servers in this country.',
    }),
  ),
}).annotate({ description: 'Contains information about a country that can be targeted by ads.' })

export type Country = Schema.Schema.Type<typeof CountrySchema>

export const MetroSchema = Schema.Struct({
  countryCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Country code of the country to which this metro region belongs.',
    }),
  ),
  countryDartId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'DART ID of the country to which this metro region belongs.',
    }),
  ),
  dartId: Schema.optionalKey(
    Schema.String.annotate({ description: 'DART ID of this metro region.' }),
  ),
  dmaId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'DMA ID of this metro region. This is the ID used for targeting and generating reports, and is equivalent to metro_code.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#metro".',
    }),
  ),
  metroCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Metro code of this metro region. This is equivalent to dma_id.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of this metro region.' })),
}).annotate({
  description: 'Contains information about a metro region that can be targeted by ads.',
})

export type Metro = Schema.Schema.Type<typeof MetroSchema>

export const PostalCodeSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({ description: 'Postal code. This is equivalent to the id field.' }),
  ),
  countryCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Country code of the country to which this postal code belongs.',
    }),
  ),
  countryDartId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'DART ID of the country to which this postal code belongs.',
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'ID of this postal code.' })),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#postalCode".',
    }),
  ),
}).annotate({
  description: 'Contains information about a postal code that can be targeted by ads.',
})

export type PostalCode = Schema.Schema.Type<typeof PostalCodeSchema>

export const RegionSchema = Schema.Struct({
  countryCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Country code of the country to which this region belongs.',
    }),
  ),
  countryDartId: Schema.optionalKey(
    Schema.String.annotate({ description: 'DART ID of the country to which this region belongs.' }),
  ),
  dartId: Schema.optionalKey(Schema.String.annotate({ description: 'DART ID of this region.' })),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#region".',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of this region.' })),
  regionCode: Schema.optionalKey(Schema.String.annotate({ description: 'Region code.' })),
}).annotate({ description: 'Contains information about a region that can be targeted by ads.' })

export type Region = Schema.Schema.Type<typeof RegionSchema>

export const GeoTargetingSchema = Schema.Struct({
  cities: Schema.optionalKey(
    Schema.Array(CitySchema).annotate({
      description:
        'Cities to be targeted. For each city only dartId is required. The other fields are populated automatically when the ad is inserted or updated. If targeting a city, do not target or exclude the country of the city, and do not target the metro or region of the city.',
    }),
  ),
  countries: Schema.optionalKey(
    Schema.Array(CountrySchema).annotate({
      description:
        'Countries to be targeted or excluded from targeting, depending on the setting of the excludeCountries field. For each country only dartId is required. The other fields are populated automatically when the ad is inserted or updated. If targeting or excluding a country, do not target regions, cities, metros, or postal codes in the same country.',
    }),
  ),
  excludeCountries: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether or not to exclude the countries in the countries field from targeting. If false, the countries field refers to countries which will be targeted by the ad.',
    }),
  ),
  metros: Schema.optionalKey(
    Schema.Array(MetroSchema).annotate({
      description:
        'Metros to be targeted. For each metro only dmaId is required. The other fields are populated automatically when the ad is inserted or updated. If targeting a metro, do not target or exclude the country of the metro.',
    }),
  ),
  postalCodes: Schema.optionalKey(
    Schema.Array(PostalCodeSchema).annotate({
      description:
        'Postal codes to be targeted. For each postal code only id is required. The other fields are populated automatically when the ad is inserted or updated. If targeting a postal code, do not target or exclude the country of the postal code.',
    }),
  ),
  regions: Schema.optionalKey(
    Schema.Array(RegionSchema).annotate({
      description:
        'Regions to be targeted. For each region only dartId is required. The other fields are populated automatically when the ad is inserted or updated. If targeting a region, do not target or exclude the country of the region.',
    }),
  ),
}).annotate({ description: 'Geographical Targeting.' })

export type GeoTargeting = Schema.Schema.Type<typeof GeoTargetingSchema>

export const KeyValueTargetingExpressionSchema = Schema.Struct({
  expression: Schema.optionalKey(
    Schema.String.annotate({ description: 'Keyword expression being targeted by the ad.' }),
  ),
}).annotate({ description: 'Key Value Targeting Expression.' })

export type KeyValueTargetingExpression = Schema.Schema.Type<
  typeof KeyValueTargetingExpressionSchema
>

export const LanguageSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Language ID of this language. This is the ID used for targeting and generating reports.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#language".',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Format of language code is an ISO 639 two-letter language code optionally followed by an underscore followed by an ISO 3166 code. Examples are "en" for English or "zh_CN" for Simplified Chinese.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of this language.' })),
}).annotate({ description: 'Contains information about a language that can be targeted by ads.' })

export type Language = Schema.Schema.Type<typeof LanguageSchema>

export const LanguageTargetingSchema = Schema.Struct({
  languages: Schema.optionalKey(
    Schema.Array(LanguageSchema).annotate({
      description:
        'Languages that this ad targets. For each language only languageId is required. The other fields are populated automatically when the ad is inserted or updated.',
    }),
  ),
}).annotate({ description: 'Language Targeting.' })

export type LanguageTargeting = Schema.Schema.Type<typeof LanguageTargetingSchema>

export const PlacementAssignmentSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether this placement assignment is active. When true, the placement will be included in the ad's rotation.",
    }),
  ),
  placementId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of the placement to be assigned. This is a required field.',
    }),
  ),
  placementIdDimensionValue: Schema.optionalKey(
    DimensionValueSchema.annotate({
      description:
        'Dimension value for the ID of the placement. This is a read-only, auto-generated field.',
    }),
  ),
  sslRequired: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the placement to be assigned requires SSL. This is a read-only field that is auto-generated when the ad is inserted or updated.',
    }),
  ),
}).annotate({ description: 'Placement Assignment.' })

export type PlacementAssignment = Schema.Schema.Type<typeof PlacementAssignmentSchema>

export const ListTargetingExpressionSchema = Schema.Struct({
  expression: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Expression describing which lists are being targeted by the ad.',
    }),
  ),
}).annotate({ description: 'Remarketing List Targeting Expression.' })

export type ListTargetingExpression = Schema.Schema.Type<typeof ListTargetingExpressionSchema>

export const SizeSchema = Schema.Struct({
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Height of this size. Acceptable values are 0 to 32767, inclusive.',
    }),
  ),
  iab: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'IAB standard size. This is a read-only, auto-generated field.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of this size. This is a read-only, auto-generated field.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#size".',
    }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Width of this size. Acceptable values are 0 to 32767, inclusive.',
    }),
  ),
}).annotate({
  description: 'Represents the dimensions of ads, placements, creatives, or creative assets.',
})

export type Size = Schema.Schema.Type<typeof SizeSchema>

export const BrowserSchema = Schema.Struct({
  browserVersionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID referring to this grouping of browser and version numbers. This is the ID used for targeting.',
    }),
  ),
  dartId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'DART ID of this browser. This is the ID used when generating reports.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#browser".',
    }),
  ),
  majorVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Major version number (leftmost number) of this browser. For example, for Chrome 5.0.376.86 beta, this field should be set to 5. An asterisk (*) may be used to target any version number, and a question mark (?) may be used to target cases where the version number cannot be identified. For example, Chrome *.* targets any version of Chrome: 1.2, 2.5, 3.5, and so on. Chrome 3.* targets Chrome 3.1, 3.5, but not 4.0. Firefox ?.? targets cases where the ad server knows the browser is Firefox but can't tell which version it is.",
    }),
  ),
  minorVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Minor version number (number after first dot on left) of this browser. For example, for Chrome 5.0.375.86 beta, this field should be set to 0. An asterisk (*) may be used to target any version number, and a question mark (?) may be used to target cases where the version number cannot be identified. For example, Chrome *.* targets any version of Chrome: 1.2, 2.5, 3.5, and so on. Chrome 3.* targets Chrome 3.1, 3.5, but not 4.0. Firefox ?.? targets cases where the ad server knows the browser is Firefox but can't tell which version it is.",
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of this browser.' })),
}).annotate({ description: 'Contains information about a browser that can be targeted by ads.' })

export type Browser = Schema.Schema.Type<typeof BrowserSchema>

export const ConnectionTypeSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'ID of this connection type.' })),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#connectionType".',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of this connection type.' }),
  ),
}).annotate({
  description:
    'Contains information about an internet connection type that can be targeted by ads. Clients can use the connection type to target mobile vs. broadband users.',
})

export type ConnectionType = Schema.Schema.Type<typeof ConnectionTypeSchema>

export const MobileCarrierSchema = Schema.Struct({
  countryCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Country code of the country to which this mobile carrier belongs.',
    }),
  ),
  countryDartId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'DART ID of the country to which this mobile carrier belongs.',
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'ID of this mobile carrier.' })),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#mobileCarrier".',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of this mobile carrier.' })),
}).annotate({
  description: 'Contains information about a mobile carrier that can be targeted by ads.',
})

export type MobileCarrier = Schema.Schema.Type<typeof MobileCarrierSchema>

export const OperatingSystemSchema = Schema.Struct({
  dartId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'DART ID of this operating system. This is the ID used for targeting.',
    }),
  ),
  desktop: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this operating system is for desktop.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#operatingSystem".',
    }),
  ),
  mobile: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this operating system is for mobile.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of this operating system.' }),
  ),
}).annotate({
  description: 'Contains information about an operating system that can be targeted by ads.',
})

export type OperatingSystem = Schema.Schema.Type<typeof OperatingSystemSchema>

export const OperatingSystemVersionSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of this operating system version.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#operatingSystemVersion".',
    }),
  ),
  majorVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Major version (leftmost number) of this operating system version.',
    }),
  ),
  minorVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Minor version (number after the first dot) of this operating system version.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of this operating system version.' }),
  ),
  operatingSystem: Schema.optionalKey(
    OperatingSystemSchema.annotate({
      description: 'Operating system of this operating system version.',
    }),
  ),
}).annotate({
  description:
    'Contains information about a particular version of an operating system that can be targeted by ads.',
})

export type OperatingSystemVersion = Schema.Schema.Type<typeof OperatingSystemVersionSchema>

export const PlatformTypeSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'ID of this platform type.' })),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#platformType".',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of this platform type.' })),
}).annotate({
  description: 'Contains information about a platform type that can be targeted by ads.',
})

export type PlatformType = Schema.Schema.Type<typeof PlatformTypeSchema>

export const TechnologyTargetingSchema = Schema.Struct({
  browsers: Schema.optionalKey(
    Schema.Array(BrowserSchema).annotate({
      description:
        'Browsers that this ad targets. For each browser either set browserVersionId or dartId along with the version numbers. If both are specified, only browserVersionId will be used. The other fields are populated automatically when the ad is inserted or updated.',
    }),
  ),
  connectionTypes: Schema.optionalKey(
    Schema.Array(ConnectionTypeSchema).annotate({
      description:
        'Connection types that this ad targets. For each connection type only id is required. The other fields are populated automatically when the ad is inserted or updated.',
    }),
  ),
  mobileCarriers: Schema.optionalKey(
    Schema.Array(MobileCarrierSchema).annotate({
      description:
        'Mobile carriers that this ad targets. For each mobile carrier only id is required, and the other fields are populated automatically when the ad is inserted or updated. If targeting a mobile carrier, do not set targeting for any zip codes.',
    }),
  ),
  operatingSystemVersions: Schema.optionalKey(
    Schema.Array(OperatingSystemVersionSchema).annotate({
      description:
        'Operating system versions that this ad targets. To target all versions, use operatingSystems. For each operating system version, only id is required. The other fields are populated automatically when the ad is inserted or updated. If targeting an operating system version, do not set targeting for the corresponding operating system in operatingSystems.',
    }),
  ),
  operatingSystems: Schema.optionalKey(
    Schema.Array(OperatingSystemSchema).annotate({
      description:
        'Operating systems that this ad targets. To target specific versions, use operatingSystemVersions. For each operating system only dartId is required. The other fields are populated automatically when the ad is inserted or updated. If targeting an operating system, do not set targeting for operating system versions for the same operating system.',
    }),
  ),
  platformTypes: Schema.optionalKey(
    Schema.Array(PlatformTypeSchema).annotate({
      description:
        'Platform types that this ad targets. For example, desktop, mobile, or tablet. For each platform type, only id is required, and the other fields are populated automatically when the ad is inserted or updated.',
    }),
  ),
}).annotate({ description: 'Technology Targeting.' })

export type TechnologyTargeting = Schema.Schema.Type<typeof TechnologyTargetingSchema>

export const AdSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Account ID of this ad. This is a read-only field that can be left blank.',
    }),
  ),
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this ad is active. When true, archived must be false.',
    }),
  ),
  advertiserId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Advertiser ID of this ad. This is a required field on insertion.',
    }),
  ),
  advertiserIdDimensionValue: Schema.optionalKey(
    DimensionValueSchema.annotate({
      description:
        'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
    }),
  ),
  archived: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this ad is archived. When true, active must be false.',
    }),
  ),
  audienceSegmentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Audience segment ID that is being targeted for this ad. Applicable when type is AD_SERVING_STANDARD_AD.',
    }),
  ),
  campaignId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Campaign ID of this ad. This is a required field on insertion.',
    }),
  ),
  campaignIdDimensionValue: Schema.optionalKey(
    DimensionValueSchema.annotate({
      description:
        'Dimension value for the ID of the campaign. This is a read-only, auto-generated field.',
    }),
  ),
  clickThroughUrl: Schema.optionalKey(
    ClickThroughUrlSchema.annotate({
      description:
        'Click-through URL for this ad. This is a required field on insertion. Applicable when type is AD_SERVING_CLICK_TRACKER.',
    }),
  ),
  clickThroughUrlSuffixProperties: Schema.optionalKey(
    ClickThroughUrlSuffixPropertiesSchema.annotate({
      description:
        'Click-through URL suffix properties for this ad. Applies to the URL in the ad or (if overriding ad properties) the URL in the creative.',
    }),
  ),
  comments: Schema.optionalKey(Schema.String.annotate({ description: 'Comments for this ad.' })),
  compatibility: Schema.optionalKey(
    Schema.Literals([
      'DISPLAY',
      'DISPLAY_INTERSTITIAL',
      'APP',
      'APP_INTERSTITIAL',
      'IN_STREAM_VIDEO',
      'IN_STREAM_AUDIO',
    ]).annotate({
      description:
        'Compatibility of this ad. Applicable when type is AD_SERVING_DEFAULT_AD. DISPLAY and DISPLAY_INTERSTITIAL refer to either rendering on desktop or on mobile devices or in mobile apps for regular or interstitial ads, respectively. APP and APP_INTERSTITIAL are only used for existing default ads. New mobile placements must be assigned DISPLAY or DISPLAY_INTERSTITIAL and default ads created for those placements will be limited to those compatibility types. IN_STREAM_VIDEO refers to rendering in-stream video ads developed with the VAST standard.',
    }),
  ),
  createInfo: Schema.optionalKey(
    LastModifiedInfoSchema.annotate({
      description: 'Information about the creation of this ad. This is a read-only field.',
    }),
  ),
  creativeGroupAssignments: Schema.optionalKey(
    Schema.Array(CreativeGroupAssignmentSchema).annotate({
      description:
        'Creative group assignments for this ad. Applicable when type is AD_SERVING_CLICK_TRACKER. Only one assignment per creative group number is allowed for a maximum of two assignments.',
    }),
  ),
  creativeRotation: Schema.optionalKey(
    CreativeRotationSchema.annotate({
      description:
        'Creative rotation for this ad. Applicable when type is AD_SERVING_DEFAULT_AD, AD_SERVING_STANDARD_AD, or AD_SERVING_TRACKING. When type is AD_SERVING_DEFAULT_AD, this field should have exactly one creativeAssignment .',
    }),
  ),
  dayPartTargeting: Schema.optionalKey(
    DayPartTargetingSchema.annotate({
      description:
        'Time and day targeting information for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
    }),
  ),
  defaultClickThroughEventTagProperties: Schema.optionalKey(
    DefaultClickThroughEventTagPropertiesSchema.annotate({
      description: 'Default click-through event tag properties for this ad.',
    }),
  ),
  deliverySchedule: Schema.optionalKey(
    DeliveryScheduleSchema.annotate({
      description:
        'Delivery schedule information for this ad. Applicable when type is AD_SERVING_STANDARD_AD or AD_SERVING_TRACKING. This field along with subfields priority and impressionRatio are required on insertion when type is AD_SERVING_STANDARD_AD.',
    }),
  ),
  dynamicClickTracker: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this ad is a dynamic click tracker. Applicable when type is AD_SERVING_CLICK_TRACKER. This is a required field on insert, and is read-only after insert.',
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  eventTagOverrides: Schema.optionalKey(
    Schema.Array(EventTagOverrideSchema).annotate({
      description: 'Event tag overrides for this ad.',
    }),
  ),
  geoTargeting: Schema.optionalKey(
    GeoTargetingSchema.annotate({
      description:
        'Geographical targeting information for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of this ad. This is a read-only, auto-generated field.',
    }),
  ),
  idDimensionValue: Schema.optionalKey(
    DimensionValueSchema.annotate({
      description:
        'Dimension value for the ID of this ad. This is a read-only, auto-generated field.',
    }),
  ),
  keyValueTargetingExpression: Schema.optionalKey(
    KeyValueTargetingExpressionSchema.annotate({
      description:
        'Key-value targeting information for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#ad".',
    }),
  ),
  languageTargeting: Schema.optionalKey(
    LanguageTargetingSchema.annotate({
      description:
        'Language targeting information for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
    }),
  ),
  lastModifiedInfo: Schema.optionalKey(
    LastModifiedInfoSchema.annotate({
      description:
        'Information about the most recent modification of this ad. This is a read-only field.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of this ad. This is a required field and must be less than 256 characters long.',
    }),
  ),
  placementAssignments: Schema.optionalKey(
    Schema.Array(PlacementAssignmentSchema).annotate({
      description: 'Placement assignments for this ad.',
    }),
  ),
  remarketingListExpression: Schema.optionalKey(
    ListTargetingExpressionSchema.annotate({
      description:
        'Remarketing list targeting expression for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
    }),
  ),
  size: Schema.optionalKey(
    SizeSchema.annotate({
      description: 'Size of this ad. Applicable when type is AD_SERVING_DEFAULT_AD.',
    }),
  ),
  sslCompliant: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this ad is ssl compliant. This is a read-only field that is auto-generated when the ad is inserted or updated.',
    }),
  ),
  sslRequired: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this ad requires ssl. This is a read-only field that is auto-generated when the ad is inserted or updated.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  subaccountId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Subaccount ID of this ad. This is a read-only field that can be left blank.',
    }),
  ),
  targetingTemplateId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Targeting template ID, used to apply preconfigured targeting information to this ad. This cannot be set while any of dayPartTargeting, geoTargeting, keyValueTargetingExpression, languageTargeting, remarketingListExpression, or technologyTargeting are set. Applicable when type is AD_SERVING_STANDARD_AD.',
    }),
  ),
  technologyTargeting: Schema.optionalKey(
    TechnologyTargetingSchema.annotate({
      description:
        'Technology platform targeting information for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'AD_SERVING_STANDARD_AD',
      'AD_SERVING_DEFAULT_AD',
      'AD_SERVING_CLICK_TRACKER',
      'AD_SERVING_TRACKING',
      'AD_SERVING_BRAND_SAFE_AD',
    ]).annotate({
      description:
        'Type of ad. This is a required field on insertion. Note that default ads ( AD_SERVING_DEFAULT_AD) cannot be created directly (see Creative resource).',
    }),
  ),
}).annotate({ description: 'Contains properties of a Campaign Manager ad.' })

export type Ad = Schema.Schema.Type<typeof AdSchema>

export const AdBlockingConfigurationSchema = Schema.Struct({
  clickThroughUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Click-through URL used by brand-neutral ads. This is a required field when overrideClickThroughUrl is set to true.',
    }),
  ),
  creativeBundleId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of a creative bundle to use for this campaign. If set, brand-neutral ads will select creatives from this bundle. Otherwise, a default transparent pixel will be used.',
    }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this campaign has enabled ad blocking. When true, ad blocking is enabled for placements in the campaign, but this may be overridden by site and placement settings. When false, ad blocking is disabled for all placements under the campaign, regardless of site and placement settings.',
    }),
  ),
  overrideClickThroughUrl: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether the brand-neutral ad's click-through URL comes from the campaign's creative bundle or the override URL. Must be set to true if ad blocking is enabled and no creative bundle is configured.",
    }),
  ),
}).annotate({ description: 'Campaign ad blocking settings.' })

export type AdBlockingConfiguration = Schema.Schema.Type<typeof AdBlockingConfigurationSchema>

export const AdSlotSchema = Schema.Struct({
  comment: Schema.optionalKey(Schema.String.annotate({ description: 'Comment for this ad slot.' })),
  compatibility: Schema.optionalKey(
    Schema.Literals([
      'DISPLAY',
      'DISPLAY_INTERSTITIAL',
      'APP',
      'APP_INTERSTITIAL',
      'IN_STREAM_VIDEO',
      'IN_STREAM_AUDIO',
    ]).annotate({
      description:
        'Ad slot compatibility. DISPLAY and DISPLAY_INTERSTITIAL refer to rendering either on desktop, mobile devices or in mobile apps for regular or interstitial ads respectively. APP and APP_INTERSTITIAL are for rendering in mobile apps. IN_STREAM_VIDEO refers to rendering in in-stream video ads developed with the VAST standard.',
    }),
  ),
  height: Schema.optionalKey(Schema.String.annotate({ description: 'Height of this ad slot.' })),
  linkedPlacementId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of the placement from an external platform that is linked to this ad slot.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of this ad slot.' })),
  paymentSourceType: Schema.optionalKey(
    Schema.Literals([
      'PLANNING_PAYMENT_SOURCE_TYPE_AGENCY_PAID',
      'PLANNING_PAYMENT_SOURCE_TYPE_PUBLISHER_PAID',
    ]).annotate({ description: 'Payment source type of this ad slot.' }),
  ),
  primary: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Primary ad slot of a roadblock inventory item.' }),
  ),
  width: Schema.optionalKey(Schema.String.annotate({ description: 'Width of this ad slot.' })),
}).annotate({ description: 'Ad Slot' })

export type AdSlot = Schema.Schema.Type<typeof AdSlotSchema>

export const AdsListResponseSchema = Schema.Struct({
  ads: Schema.optionalKey(Schema.Array(AdSchema).annotate({ description: 'Ad collection.' })),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#adsListResponse".',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Pagination token to be used for the next list operation.',
    }),
  ),
}).annotate({ description: 'Ad List Response' })

export type AdsListResponse = Schema.Schema.Type<typeof AdsListResponseSchema>

export const AdvertiserSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Account ID of this advertiser.This is a read-only field that can be left blank.',
    }),
  ),
  advertiserGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of the advertiser group this advertiser belongs to. You can group advertisers for reporting purposes, allowing you to see aggregated information for all advertisers in each group.',
    }),
  ),
  clickThroughUrlSuffix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Suffix added to click-through URL of ad creative associations under this advertiser. Must be less than 129 characters long.',
    }),
  ),
  defaultClickThroughEventTagId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "ID of the click-through event tag to apply by default to the landing pages of this advertiser's campaigns.",
    }),
  ),
  defaultEmail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Default email address used in sender field for tag emails.',
    }),
  ),
  floodlightConfigurationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Floodlight configuration ID of this advertiser. The floodlight configuration ID will be created automatically, so on insert this field should be left blank. This field can be set to another advertiser's floodlight configuration ID in order to share that advertiser's floodlight configuration with this advertiser, so long as: - This advertiser's original floodlight configuration is not already associated with floodlight activities or floodlight activity groups. - This advertiser's original floodlight configuration is not already shared with another advertiser. ",
    }),
  ),
  floodlightConfigurationIdDimensionValue: Schema.optionalKey(
    DimensionValueSchema.annotate({
      description:
        'Dimension value for the ID of the floodlight configuration. This is a read-only, auto-generated field.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of this advertiser. This is a read-only, auto-generated field.',
    }),
  ),
  idDimensionValue: Schema.optionalKey(
    DimensionValueSchema.annotate({
      description:
        'Dimension value for the ID of this advertiser. This is a read-only, auto-generated field.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#advertiser".',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of this advertiser. This is a required field and must be less than 256 characters long and unique among advertisers of the same account.',
    }),
  ),
  originalFloodlightConfigurationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Original floodlight configuration before any sharing occurred. Set the floodlightConfigurationId of this advertiser to originalFloodlightConfigurationId to unshare the advertiser's current floodlight configuration. You cannot unshare an advertiser's floodlight configuration if the shared configuration has activities associated with any campaign or placement.",
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['APPROVED', 'ON_HOLD']).annotate({
      description: 'Status of this advertiser.',
    }),
  ),
  subaccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Subaccount ID of this advertiser.This is a read-only field that can be left blank.',
    }),
  ),
  suspended: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Suspension status of this advertiser.' }),
  ),
}).annotate({ description: 'Contains properties of a Campaign Manager advertiser.' })

export type Advertiser = Schema.Schema.Type<typeof AdvertiserSchema>

export const AdvertiserGroupSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Account ID of this advertiser group. This is a read-only field that can be left blank.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of this advertiser group. This is a read-only, auto-generated field.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#advertiserGroup".',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of this advertiser group. This is a required field and must be less than 256 characters long and unique among advertiser groups of the same account.',
    }),
  ),
}).annotate({
  description:
    'Groups advertisers together so that reports can be generated for the entire group at once.',
})

export type AdvertiserGroup = Schema.Schema.Type<typeof AdvertiserGroupSchema>

export const AdvertiserGroupsListResponseSchema = Schema.Struct({
  advertiserGroups: Schema.optionalKey(
    Schema.Array(AdvertiserGroupSchema).annotate({ description: 'Advertiser group collection.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#advertiserGroupsListResponse".',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Pagination token to be used for the next list operation.',
    }),
  ),
}).annotate({ description: 'Advertiser Group List Response' })

export type AdvertiserGroupsListResponse = Schema.Schema.Type<
  typeof AdvertiserGroupsListResponseSchema
>

export const MobileAppSchema = Schema.Struct({
  directory: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'APPLE_APP_STORE',
      'GOOGLE_PLAY_STORE',
      'ROKU_APP_STORE',
      'AMAZON_FIRETV_APP_STORE',
      'PLAYSTATION_APP_STORE',
      'APPLE_TV_APP_STORE',
      'XBOX_APP_STORE',
      'SAMSUNG_TV_APP_STORE',
      'ANDROID_TV_APP_STORE',
      'GENERIC_CTV_APP_STORE',
    ]).annotate({ description: 'Mobile app directory.' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'ID of this mobile app.' })),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#mobileApp".',
    }),
  ),
  publisherName: Schema.optionalKey(Schema.String.annotate({ description: 'Publisher name.' })),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of this mobile app.' })),
}).annotate({
  description: 'Contains information about a mobile app. Used as a landing page deep link.',
})

export type MobileApp = Schema.Schema.Type<typeof MobileAppSchema>

export const DeepLinkSchema = Schema.Struct({
  appUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL of the mobile app being linked to.' }),
  ),
  fallbackUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fallback URL. This URL will be served to users who do not have the mobile app installed.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#deepLink".',
    }),
  ),
  mobileApp: Schema.optionalKey(
    MobileAppSchema.annotate({ description: 'The mobile app targeted by this deep link.' }),
  ),
  remarketingListIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Ads served to users on these remarketing lists will use this deep link. Applicable when mobileApp.directory is APPLE_APP_STORE.',
    }),
  ),
}).annotate({ description: 'Contains information about a landing page deep link.' })

export type DeepLink = Schema.Schema.Type<typeof DeepLinkSchema>

export const LandingPageSchema = Schema.Struct({
  advertiserId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Advertiser ID of this landing page. This is a required field.',
    }),
  ),
  archived: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this landing page has been archived.' }),
  ),
  deepLinks: Schema.optionalKey(
    Schema.Array(DeepLinkSchema).annotate({
      description: 'Links that will direct the user to a mobile app, if installed.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of this landing page. This is a read-only, auto-generated field.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#landingPage".',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of this landing page. This is a required field. It must be less than 256 characters long.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL of this landing page. This is a required field.' }),
  ),
}).annotate({
  description:
    "Contains information about where a user's browser is taken after the user clicks an ad.",
})

export type LandingPage = Schema.Schema.Type<typeof LandingPageSchema>

export const AdvertiserLandingPagesListResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#advertiserLandingPagesListResponse".',
    }),
  ),
  landingPages: Schema.optionalKey(
    Schema.Array(LandingPageSchema).annotate({ description: 'Landing page collection' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Pagination token to be used for the next list operation.',
    }),
  ),
}).annotate({ description: 'Landing Page List Response' })

export type AdvertiserLandingPagesListResponse = Schema.Schema.Type<
  typeof AdvertiserLandingPagesListResponseSchema
>

export const AdvertisersListResponseSchema = Schema.Struct({
  advertisers: Schema.optionalKey(
    Schema.Array(AdvertiserSchema).annotate({ description: 'Advertiser collection.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#advertisersListResponse".',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Pagination token to be used for the next list operation.',
    }),
  ),
}).annotate({ description: 'Advertiser List Response' })

export type AdvertisersListResponse = Schema.Schema.Type<typeof AdvertisersListResponseSchema>

export const AudienceSegmentSchema = Schema.Struct({
  allocation: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Weight allocated to this segment. The weight assigned will be understood in proportion to the weights assigned to other segments in the same segment group. Acceptable values are 1 to 1000, inclusive.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of this audience segment. This is a read-only, auto-generated field.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of this audience segment. This is a required field and must be less than 65 characters long.',
    }),
  ),
}).annotate({ description: 'Audience Segment.' })

export type AudienceSegment = Schema.Schema.Type<typeof AudienceSegmentSchema>

export const AudienceSegmentGroupSchema = Schema.Struct({
  audienceSegments: Schema.optionalKey(
    Schema.Array(AudienceSegmentSchema).annotate({
      description:
        'Audience segments assigned to this group. The number of segments must be between 2 and 100.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of this audience segment group. This is a read-only, auto-generated field.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of this audience segment group. This is a required field and must be less than 65 characters long.',
    }),
  ),
}).annotate({ description: 'Audience Segment Group.' })

export type AudienceSegmentGroup = Schema.Schema.Type<typeof AudienceSegmentGroupSchema>

export const BrowsersListResponseSchema = Schema.Struct({
  browsers: Schema.optionalKey(
    Schema.Array(BrowserSchema).annotate({ description: 'Browser collection.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#browsersListResponse".',
    }),
  ),
}).annotate({ description: 'Browser List Response' })

export type BrowsersListResponse = Schema.Schema.Type<typeof BrowsersListResponseSchema>

export const OptimizationActivitySchema = Schema.Struct({
  floodlightActivityId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Floodlight activity ID of this optimization activity. This is a required field.',
    }),
  ),
  floodlightActivityIdDimensionValue: Schema.optionalKey(
    DimensionValueSchema.annotate({
      description:
        'Dimension value for the ID of the floodlight activity. This is a read-only, auto-generated field.',
    }),
  ),
  weight: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Weight associated with this optimization. The weight assigned will be understood in proportion to the weights assigned to the other optimization activities. Value must be greater than or equal to 1.',
    }),
  ),
}).annotate({ description: 'Creative optimization activity.' })

export type OptimizationActivity = Schema.Schema.Type<typeof OptimizationActivitySchema>

export const CreativeOptimizationConfigurationSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of this creative optimization config. This field is auto-generated when the campaign is inserted or updated. It can be null for existing campaigns.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of this creative optimization config. This is a required field and must be less than 129 characters long.',
    }),
  ),
  optimizationActivitys: Schema.optionalKey(
    Schema.Array(OptimizationActivitySchema).annotate({
      description: 'List of optimization activities associated with this configuration.',
    }),
  ),
  optimizationModel: Schema.optionalKey(
    Schema.Literals([
      'CLICK',
      'POST_CLICK',
      'POST_IMPRESSION',
      'POST_CLICK_AND_IMPRESSION',
      'VIDEO_COMPLETION',
    ]).annotate({ description: 'Optimization model for this configuration.' }),
  ),
}).annotate({ description: 'Creative optimization settings.' })

export type CreativeOptimizationConfiguration = Schema.Schema.Type<
  typeof CreativeOptimizationConfigurationSchema
>

export const CampaignSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Account ID of this campaign. This is a read-only field that can be left blank.',
    }),
  ),
  adBlockingConfiguration: Schema.optionalKey(
    AdBlockingConfigurationSchema.annotate({
      description: 'Ad blocking settings for this campaign.',
    }),
  ),
  additionalCreativeOptimizationConfigurations: Schema.optionalKey(
    Schema.Array(CreativeOptimizationConfigurationSchema).annotate({
      description: 'Additional creative optimization configurations for the campaign.',
    }),
  ),
  advertiserGroupId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Advertiser group ID of the associated advertiser.' }),
  ),
  advertiserId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Advertiser ID of this campaign. This is a required field.',
    }),
  ),
  advertiserIdDimensionValue: Schema.optionalKey(
    DimensionValueSchema.annotate({
      description:
        'Dimension value for the advertiser ID of this campaign. This is a read-only, auto-generated field.',
    }),
  ),
  archived: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this campaign has been archived.' }),
  ),
  audienceSegmentGroups: Schema.optionalKey(
    Schema.Array(AudienceSegmentGroupSchema).annotate({
      description:
        'Audience segment groups assigned to this campaign. Cannot have more than 300 segment groups.',
    }),
  ),
  billingInvoiceCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Billing invoice code included in the Campaign Manager client billing invoices associated with the campaign.',
    }),
  ),
  clickThroughUrlSuffixProperties: Schema.optionalKey(
    ClickThroughUrlSuffixPropertiesSchema.annotate({
      description: 'Click-through URL suffix override properties for this campaign.',
    }),
  ),
  comment: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Arbitrary comments about this campaign. Must be less than 256 characters long.',
    }),
  ),
  createInfo: Schema.optionalKey(
    LastModifiedInfoSchema.annotate({
      description: 'Information about the creation of this campaign. This is a read-only field.',
    }),
  ),
  creativeGroupIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of creative group IDs that are assigned to the campaign.',
    }),
  ),
  creativeOptimizationConfiguration: Schema.optionalKey(
    CreativeOptimizationConfigurationSchema.annotate({
      description: 'Creative optimization configuration for the campaign.',
    }),
  ),
  defaultClickThroughEventTagProperties: Schema.optionalKey(
    DefaultClickThroughEventTagPropertiesSchema.annotate({
      description: 'Click-through event tag ID override properties for this campaign.',
    }),
  ),
  defaultLandingPageId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The default landing page ID for this campaign.' }),
  ),
  endDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  eventTagOverrides: Schema.optionalKey(
    Schema.Array(EventTagOverrideSchema).annotate({
      description: 'Overrides that can be used to activate or deactivate advertiser event tags.',
    }),
  ),
  externalId: Schema.optionalKey(
    Schema.String.annotate({ description: 'External ID for this campaign.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of this campaign. This is a read-only auto-generated field.',
    }),
  ),
  idDimensionValue: Schema.optionalKey(
    DimensionValueSchema.annotate({
      description:
        'Dimension value for the ID of this campaign. This is a read-only, auto-generated field.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#campaign".',
    }),
  ),
  lastModifiedInfo: Schema.optionalKey(
    LastModifiedInfoSchema.annotate({
      description:
        'Information about the most recent modification of this campaign. This is a read-only field.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of this campaign. This is a required field and must be less than 512 characters long and unique among campaigns of the same advertiser.',
    }),
  ),
  nielsenOcrEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether Nielsen reports are enabled for this campaign.',
    }),
  ),
  startDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  subaccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Subaccount ID of this campaign. This is a read-only field that can be left blank.',
    }),
  ),
  traffickerEmails: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Campaign trafficker contact emails.' }),
  ),
}).annotate({ description: 'Contains properties of a Campaign Manager campaign.' })

export type Campaign = Schema.Schema.Type<typeof CampaignSchema>

export const CampaignCreativeAssociationSchema = Schema.Struct({
  creativeId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of the creative associated with the campaign. This is a required field.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#campaignCreativeAssociation".',
    }),
  ),
}).annotate({
  description: 'Identifies a creative which has been associated with a given campaign.',
})

export type CampaignCreativeAssociation = Schema.Schema.Type<
  typeof CampaignCreativeAssociationSchema
>

export const CampaignCreativeAssociationsListResponseSchema = Schema.Struct({
  campaignCreativeAssociations: Schema.optionalKey(
    Schema.Array(CampaignCreativeAssociationSchema).annotate({
      description: 'Campaign creative association collection',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#campaignCreativeAssociationsListResponse".',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Pagination token to be used for the next list operation.',
    }),
  ),
}).annotate({ description: 'Campaign Creative Association List Response' })

export type CampaignCreativeAssociationsListResponse = Schema.Schema.Type<
  typeof CampaignCreativeAssociationsListResponseSchema
>

export const CampaignManagerIdsSchema = Schema.Struct({
  adId: Schema.optionalKey(Schema.String.annotate({ description: 'Ad ID for Campaign Manager.' })),
  campaignId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Campaign ID for Campaign Manager.' }),
  ),
  creativeId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Creative ID for Campaign Manager.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#campaignManagerIds".',
    }),
  ),
  placementId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Placement ID for Campaign Manager.' }),
  ),
  siteId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Site ID for Campaign Manager.' }),
  ),
}).annotate({ description: 'Campaign Manager IDs related to the custom event.' })

export type CampaignManagerIds = Schema.Schema.Type<typeof CampaignManagerIdsSchema>

export const CampaignsListResponseSchema = Schema.Struct({
  campaigns: Schema.optionalKey(
    Schema.Array(CampaignSchema).annotate({ description: 'Campaign collection.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#campaignsListResponse".',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Pagination token to be used for the next list operation.',
    }),
  ),
}).annotate({ description: 'Campaign List Response' })

export type CampaignsListResponse = Schema.Schema.Type<typeof CampaignsListResponseSchema>

export const ChangeLogSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Account ID of the modified object.' }),
  ),
  action: Schema.optionalKey(
    Schema.String.annotate({ description: 'Action which caused the change.' }),
  ),
  changeTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  fieldName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Field name of the object which changed.' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'ID of this change log.' })),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#changeLog".',
    }),
  ),
  newValue: Schema.optionalKey(
    Schema.String.annotate({ description: 'New value of the object field.' }),
  ),
  objectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of the object of this change log. The object could be a campaign, placement, ad, or other type.',
    }),
  ),
  objectType: Schema.optionalKey(
    Schema.String.annotate({ description: 'Object type of the change log.' }),
  ),
  oldValue: Schema.optionalKey(
    Schema.String.annotate({ description: 'Old value of the object field.' }),
  ),
  subaccountId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Subaccount ID of the modified object.' }),
  ),
  transactionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Transaction ID of this change log. When a single API call results in many changes, each change will have a separate ID in the change log but will share the same transactionId.',
    }),
  ),
  userProfileId: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the user who modified the object.' }),
  ),
  userProfileName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'User profile name of the user who modified the object.',
    }),
  ),
}).annotate({ description: 'Describes a change that a user has made to a resource.' })

export type ChangeLog = Schema.Schema.Type<typeof ChangeLogSchema>

export const ChangeLogsListResponseSchema = Schema.Struct({
  changeLogs: Schema.optionalKey(
    Schema.Array(ChangeLogSchema).annotate({ description: 'Change log collection.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#changeLogsListResponse".',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Pagination token to be used for the next list operation.',
    }),
  ),
}).annotate({ description: 'Change Log List Response' })

export type ChangeLogsListResponse = Schema.Schema.Type<typeof ChangeLogsListResponseSchema>

export const PathReportDimensionValueSchema = Schema.Struct({
  dimensionName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the dimension.' }),
  ),
  ids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "The possible ID's associated with the value if available.",
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The kind of resource this is, in this case dfareporting#pathReportDimensionValue.',
    }),
  ),
  matchType: Schema.optionalKey(
    Schema.Literals(['EXACT', 'BEGINS_WITH', 'CONTAINS', 'WILDCARD_EXPRESSION']).annotate({
      description:
        "Determines how the 'value' field is matched when filtering. If not specified, defaults to EXACT. If set to WILDCARD_EXPRESSION, '*' is allowed as a placeholder for variable length character sequences, and it can be escaped with a backslash. Note, only paid search dimensions ('dfa:paidSearch*') allow a matchType other than EXACT.",
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The possible values of the dimension.' }),
  ),
}).annotate({ description: 'Represents a PathReportDimensionValue resource.' })

export type PathReportDimensionValue = Schema.Schema.Type<typeof PathReportDimensionValueSchema>

export const EventFilterSchema = Schema.Struct({
  dimensionFilter: Schema.optionalKey(
    PathReportDimensionValueSchema.annotate({
      description: 'The dimension filter contained within this EventFilter.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The kind of resource this is, in this case dfareporting#eventFilter.',
    }),
  ),
}).annotate({ description: 'Represents a DfaReporting event filter.' })

export type EventFilter = Schema.Schema.Type<typeof EventFilterSchema>

export const DisjunctiveMatchStatementSchema = Schema.Struct({
  eventFilters: Schema.optionalKey(
    Schema.Array(EventFilterSchema).annotate({
      description: 'The event filters contained within this disjunctive match statement.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The kind of resource this is, in this case dfareporting#disjunctiveMatchStatement.',
    }),
  ),
}).annotate({
  description:
    'Represents a Disjunctive Match Statement resource, which is a conjunction (and) of disjunctive (or) boolean statements.',
})

export type DisjunctiveMatchStatement = Schema.Schema.Type<typeof DisjunctiveMatchStatementSchema>

export const ChannelGroupingRuleSchema = Schema.Struct({
  disjunctiveMatchStatements: Schema.optionalKey(
    Schema.Array(DisjunctiveMatchStatementSchema).annotate({
      description: 'The disjunctive match statements contained within this rule.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The kind of resource this is, in this case dfareporting#channelGroupingRule.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Rule name.' })),
}).annotate({ description: 'Represents a DfaReporting channel grouping rule.' })

export type ChannelGroupingRule = Schema.Schema.Type<typeof ChannelGroupingRuleSchema>

export const ChannelGroupingSchema = Schema.Struct({
  fallbackName: Schema.optionalKey(
    Schema.String.annotate({ description: 'ChannelGrouping fallback name.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The kind of resource this is, in this case dfareporting#channelGrouping.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'ChannelGrouping name.' })),
  rules: Schema.optionalKey(
    Schema.Array(ChannelGroupingRuleSchema).annotate({
      description: 'The rules contained within this channel grouping.',
    }),
  ),
}).annotate({ description: 'Represents a DfaReporting channel grouping.' })

export type ChannelGrouping = Schema.Schema.Type<typeof ChannelGroupingSchema>

export const CitiesListResponseSchema = Schema.Struct({
  cities: Schema.optionalKey(
    Schema.Array(CitySchema).annotate({ description: 'City collection.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#citiesListResponse".',
    }),
  ),
}).annotate({ description: 'City List Response' })

export type CitiesListResponse = Schema.Schema.Type<typeof CitiesListResponseSchema>

export const CreativeClickThroughUrlSchema = Schema.Struct({
  computedClickThroughUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Read-only convenience field representing the actual URL that will be used for this click-through. The URL is computed as follows: - If landingPageId is specified then that landing page's URL is assigned to this field. - Otherwise, the customClickThroughUrl is assigned to this field. ",
    }),
  ),
  customClickThroughUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom click-through URL. Applicable if the landingPageId field is left unset.',
    }),
  ),
  landingPageId: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the landing page for the click-through URL.' }),
  ),
}).annotate({ description: 'Click-through URL' })

export type CreativeClickThroughUrl = Schema.Schema.Type<typeof CreativeClickThroughUrlSchema>

export const ClickTagSchema = Schema.Struct({
  clickThroughUrl: Schema.optionalKey(
    CreativeClickThroughUrlSchema.annotate({
      description:
        'Parameter value for the specified click tag. This field contains a click-through url.',
    }),
  ),
  eventName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Advertiser event name associated with the click tag. This field is used by DISPLAY_IMAGE_GALLERY and HTML5_BANNER creatives. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Parameter name for the specified click tag. For DISPLAY_IMAGE_GALLERY creative assets, this field must match the value of the creative asset's creativeAssetId.name field.",
    }),
  ),
}).annotate({ description: 'Creative Click Tag.' })

export type ClickTag = Schema.Schema.Type<typeof ClickTagSchema>

export const CompanionSettingSchema = Schema.Struct({
  companionsDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether companions are disabled for this placement.' }),
  ),
  enabledSizes: Schema.optionalKey(
    Schema.Array(SizeSchema).annotate({
      description:
        'Allowlist of companion sizes to be served to this placement. Set this list to null or empty to serve all companion sizes.',
    }),
  ),
  imageOnly: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to serve only static images as companions.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#companionSetting".',
    }),
  ),
}).annotate({ description: 'Companion Settings' })

export type CompanionSetting = Schema.Schema.Type<typeof CompanionSettingSchema>

export const DimensionSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The kind of resource this is, in this case dfareporting#dimension.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The dimension name, e.g. dfa:advertiser' }),
  ),
}).annotate({ description: 'Represents a dimension.' })

export type Dimension = Schema.Schema.Type<typeof DimensionSchema>

export const MetricSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The kind of resource this is, in this case dfareporting#metric.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The metric name, e.g. dfa:impressions' }),
  ),
}).annotate({ description: 'Represents a metric.' })

export type Metric = Schema.Schema.Type<typeof MetricSchema>

export const CrossDimensionReachReportCompatibleFieldsSchema = Schema.Struct({
  breakdown: Schema.optionalKey(
    Schema.Array(DimensionSchema).annotate({
      description:
        'Dimensions which are compatible to be selected in the "breakdown" section of the report.',
    }),
  ),
  dimensionFilters: Schema.optionalKey(
    Schema.Array(DimensionSchema).annotate({
      description:
        'Dimensions which are compatible to be selected in the "dimensionFilters" section of the report.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The kind of resource this is, in this case dfareporting#crossDimensionReachReportCompatibleFields.',
    }),
  ),
  metrics: Schema.optionalKey(
    Schema.Array(MetricSchema).annotate({
      description:
        'Metrics which are compatible to be selected in the "metricNames" section of the report.',
    }),
  ),
  overlapMetrics: Schema.optionalKey(
    Schema.Array(MetricSchema).annotate({
      description:
        'Metrics which are compatible to be selected in the "overlapMetricNames" section of the report.',
    }),
  ),
}).annotate({
  description:
    'Represents fields that are compatible to be selected for a report of type "CROSS_DIMENSION_REACH".',
})

export type CrossDimensionReachReportCompatibleFields = Schema.Schema.Type<
  typeof CrossDimensionReachReportCompatibleFieldsSchema
>

export const FloodlightReportCompatibleFieldsSchema = Schema.Struct({
  dimensionFilters: Schema.optionalKey(
    Schema.Array(DimensionSchema).annotate({
      description:
        'Dimensions which are compatible to be selected in the "dimensionFilters" section of the report.',
    }),
  ),
  dimensions: Schema.optionalKey(
    Schema.Array(DimensionSchema).annotate({
      description:
        'Dimensions which are compatible to be selected in the "dimensions" section of the report.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The kind of resource this is, in this case dfareporting#floodlightReportCompatibleFields.',
    }),
  ),
  metrics: Schema.optionalKey(
    Schema.Array(MetricSchema).annotate({
      description:
        'Metrics which are compatible to be selected in the "metricNames" section of the report.',
    }),
  ),
}).annotate({
  description:
    'Represents fields that are compatible to be selected for a report of type "FlOODLIGHT".',
})

export type FloodlightReportCompatibleFields = Schema.Schema.Type<
  typeof FloodlightReportCompatibleFieldsSchema
>

export const PathReportCompatibleFieldsSchema = Schema.Struct({
  channelGroupings: Schema.optionalKey(
    Schema.Array(DimensionSchema).annotate({
      description:
        'Dimensions which are compatible to be selected in the "channelGroupings" section of the report.',
    }),
  ),
  dimensions: Schema.optionalKey(
    Schema.Array(DimensionSchema).annotate({
      description:
        'Dimensions which are compatible to be selected in the "dimensions" section of the report.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The kind of resource this is, in this case dfareporting#pathReportCompatibleFields.',
    }),
  ),
  metrics: Schema.optionalKey(
    Schema.Array(MetricSchema).annotate({
      description:
        'Metrics which are compatible to be selected in the "metricNames" section of the report.',
    }),
  ),
  pathFilters: Schema.optionalKey(
    Schema.Array(DimensionSchema).annotate({
      description:
        'Dimensions which are compatible to be selected in the "pathFilters" section of the report.',
    }),
  ),
}).annotate({
  description: 'Represents fields that are compatible to be selected for a report of type "PATH".',
})

export type PathReportCompatibleFields = Schema.Schema.Type<typeof PathReportCompatibleFieldsSchema>

export const PathToConversionReportCompatibleFieldsSchema = Schema.Struct({
  conversionDimensions: Schema.optionalKey(
    Schema.Array(DimensionSchema).annotate({
      description:
        'Conversion dimensions which are compatible to be selected in the "conversionDimensions" section of the report.',
    }),
  ),
  customFloodlightVariables: Schema.optionalKey(
    Schema.Array(DimensionSchema).annotate({
      description:
        'Custom floodlight variables which are compatible to be selected in the "customFloodlightVariables" section of the report.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The kind of resource this is, in this case dfareporting#pathToConversionReportCompatibleFields.',
    }),
  ),
  metrics: Schema.optionalKey(
    Schema.Array(MetricSchema).annotate({
      description:
        'Metrics which are compatible to be selected in the "metricNames" section of the report.',
    }),
  ),
  perInteractionDimensions: Schema.optionalKey(
    Schema.Array(DimensionSchema).annotate({
      description:
        'Per-interaction dimensions which are compatible to be selected in the "perInteractionDimensions" section of the report.',
    }),
  ),
}).annotate({
  description:
    'Represents fields that are compatible to be selected for a report of type "PATH_TO_CONVERSION".',
})

export type PathToConversionReportCompatibleFields = Schema.Schema.Type<
  typeof PathToConversionReportCompatibleFieldsSchema
>

export const ReachReportCompatibleFieldsSchema = Schema.Struct({
  dimensionFilters: Schema.optionalKey(
    Schema.Array(DimensionSchema).annotate({
      description:
        'Dimensions which are compatible to be selected in the "dimensionFilters" section of the report.',
    }),
  ),
  dimensions: Schema.optionalKey(
    Schema.Array(DimensionSchema).annotate({
      description:
        'Dimensions which are compatible to be selected in the "dimensions" section of the report.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The kind of resource this is, in this case dfareporting#reachReportCompatibleFields.',
    }),
  ),
  metrics: Schema.optionalKey(
    Schema.Array(MetricSchema).annotate({
      description:
        'Metrics which are compatible to be selected in the "metricNames" section of the report.',
    }),
  ),
  pivotedActivityMetrics: Schema.optionalKey(
    Schema.Array(MetricSchema).annotate({
      description:
        'Metrics which are compatible to be selected as activity metrics to pivot on in the "activities" section of the report.',
    }),
  ),
  reachByFrequencyMetrics: Schema.optionalKey(
    Schema.Array(MetricSchema).annotate({
      description:
        'Metrics which are compatible to be selected in the "reachByFrequencyMetricNames" section of the report.',
    }),
  ),
}).annotate({
  description: 'Represents fields that are compatible to be selected for a report of type "REACH".',
})

export type ReachReportCompatibleFields = Schema.Schema.Type<
  typeof ReachReportCompatibleFieldsSchema
>

export const ReportCompatibleFieldsSchema = Schema.Struct({
  dimensionFilters: Schema.optionalKey(
    Schema.Array(DimensionSchema).annotate({
      description:
        'Dimensions which are compatible to be selected in the "dimensionFilters" section of the report.',
    }),
  ),
  dimensions: Schema.optionalKey(
    Schema.Array(DimensionSchema).annotate({
      description:
        'Dimensions which are compatible to be selected in the "dimensions" section of the report.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The kind of resource this is, in this case dfareporting#reportCompatibleFields.',
    }),
  ),
  metrics: Schema.optionalKey(
    Schema.Array(MetricSchema).annotate({
      description:
        'Metrics which are compatible to be selected in the "metricNames" section of the report.',
    }),
  ),
  pivotedActivityMetrics: Schema.optionalKey(
    Schema.Array(MetricSchema).annotate({
      description:
        'Metrics which are compatible to be selected as activity metrics to pivot on in the "activities" section of the report.',
    }),
  ),
}).annotate({
  description:
    'Represents fields that are compatible to be selected for a report of type "STANDARD".',
})

export type ReportCompatibleFields = Schema.Schema.Type<typeof ReportCompatibleFieldsSchema>

export const CompatibleFieldsSchema = Schema.Struct({
  crossDimensionReachReportCompatibleFields: Schema.optionalKey(
    CrossDimensionReachReportCompatibleFieldsSchema.annotate({
      description:
        'Contains items that are compatible to be selected for a report of type "CROSS_DIMENSION_REACH".',
    }),
  ),
  floodlightReportCompatibleFields: Schema.optionalKey(
    FloodlightReportCompatibleFieldsSchema.annotate({
      description:
        'Contains items that are compatible to be selected for a report of type "FLOODLIGHT".',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The kind of resource this is, in this case dfareporting#compatibleFields.',
    }),
  ),
  pathAttributionReportCompatibleFields: Schema.optionalKey(
    PathReportCompatibleFieldsSchema.annotate({
      description:
        'Contains items that are compatible to be selected for a report of type "PATH_ATTRIBUTION".',
    }),
  ),
  pathReportCompatibleFields: Schema.optionalKey(
    PathReportCompatibleFieldsSchema.annotate({
      description: 'Contains items that are compatible to be selected for a report of type "PATH".',
    }),
  ),
  pathToConversionReportCompatibleFields: Schema.optionalKey(
    PathToConversionReportCompatibleFieldsSchema.annotate({
      description:
        'Contains items that are compatible to be selected for a report of type "PATH_TO_CONVERSION".',
    }),
  ),
  reachReportCompatibleFields: Schema.optionalKey(
    ReachReportCompatibleFieldsSchema.annotate({
      description:
        'Contains items that are compatible to be selected for a report of type "REACH".',
    }),
  ),
  reportCompatibleFields: Schema.optionalKey(
    ReportCompatibleFieldsSchema.annotate({
      description:
        'Contains items that are compatible to be selected for a report of type "STANDARD".',
    }),
  ),
}).annotate({ description: 'Represents a response to the queryCompatibleFields method.' })

export type CompatibleFields = Schema.Schema.Type<typeof CompatibleFieldsSchema>

export const ConnectionTypesListResponseSchema = Schema.Struct({
  connectionTypes: Schema.optionalKey(
    Schema.Array(ConnectionTypeSchema).annotate({
      description: 'Collection of connection types such as broadband and mobile.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#connectionTypesListResponse".',
    }),
  ),
}).annotate({ description: 'Connection Type List Response' })

export type ConnectionTypesListResponse = Schema.Schema.Type<
  typeof ConnectionTypesListResponseSchema
>

export const ContentCategorySchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Account ID of this content category. This is a read-only field that can be left blank.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of this content category. This is a read-only, auto-generated field.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#contentCategory".',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of this content category. This is a required field and must be less than 256 characters long and unique among content categories of the same account.',
    }),
  ),
}).annotate({
  description: 'Organizes placements according to the contents of their associated webpages.',
})

export type ContentCategory = Schema.Schema.Type<typeof ContentCategorySchema>

export const ContentCategoriesListResponseSchema = Schema.Struct({
  contentCategories: Schema.optionalKey(
    Schema.Array(ContentCategorySchema).annotate({ description: 'Content category collection.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#contentCategoriesListResponse".',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Pagination token to be used for the next list operation.',
    }),
  ),
}).annotate({ description: 'Content Category List Response' })

export type ContentCategoriesListResponse = Schema.Schema.Type<
  typeof ContentCategoriesListResponseSchema
>

export const CustomFloodlightVariableSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customFloodlightVariable".',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'The type of custom floodlight variable to supply a value for. These map to the "u[1-20]=" in the tags.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value of the custom floodlight variable. The length of string must not exceed 100 characters.',
    }),
  ),
}).annotate({
  description:
    'A custom floodlight variable. This field may only be used when calling batchinsert; it is not supported by batchupdate.',
})

export type CustomFloodlightVariable = Schema.Schema.Type<typeof CustomFloodlightVariableSchema>

export const ConversionSchema = Schema.Struct({
  childDirectedTreatment: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this particular request may come from a user under the age of 13, under COPPA compliance.',
    }),
  ),
  customVariables: Schema.optionalKey(
    Schema.Array(CustomFloodlightVariableSchema).annotate({
      description:
        'Custom floodlight variables. This field may only be used when calling batchinsert; it is not supported by batchupdate.',
    }),
  ),
  dclid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The display click ID. This field is mutually exclusive with encryptedUserId, encryptedUserIdCandidates[], matchId, mobileDeviceId and gclid. This or encryptedUserId or encryptedUserIdCandidates[] or matchId or mobileDeviceId or gclid is a required field.',
    }),
  ),
  encryptedUserId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The alphanumeric encrypted user ID. When set, encryptionInfo should also be specified. This field is mutually exclusive with encryptedUserIdCandidates[], matchId, mobileDeviceId, gclid and dclid. This or encryptedUserIdCandidates[] or matchId or mobileDeviceId or gclid or dclid is a required field.',
    }),
  ),
  encryptedUserIdCandidates: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of the alphanumeric encrypted user IDs. Any user ID with exposure prior to the conversion timestamp will be used in the inserted conversion. If no such user ID is found then the conversion will be rejected with INVALID_ARGUMENT error. When set, encryptionInfo should also be specified. This field may only be used when calling batchinsert; it is not supported by batchupdate. This field is mutually exclusive with encryptedUserId, matchId, mobileDeviceId, gclid and dclid. This or encryptedUserId or matchId or mobileDeviceId or gclid or dclid is a required field.',
    }),
  ),
  floodlightActivityId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Floodlight Activity ID of this conversion. This is a required field.',
    }),
  ),
  floodlightConfigurationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Floodlight Configuration ID of this conversion. This is a required field.',
    }),
  ),
  gclid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Google click ID. This field is mutually exclusive with encryptedUserId, encryptedUserIdCandidates[], matchId, mobileDeviceId and dclid. This or encryptedUserId or encryptedUserIdCandidates[] or matchId or mobileDeviceId or dclid is a required field.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#conversion".',
    }),
  ),
  limitAdTracking: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether Limit Ad Tracking is enabled. When set to true, the conversion will be used for reporting but not targeting. This will prevent remarketing.',
    }),
  ),
  matchId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The match ID field. A match ID is your own first-party identifier that has been synced with Google using the match ID feature in Floodlight. This field is mutually exclusive with encryptedUserId, encryptedUserIdCandidates[],mobileDeviceId, gclid and dclid. This or encryptedUserId or encryptedUserIdCandidates[] or mobileDeviceId or gclid or dclid is a required field.',
    }),
  ),
  mobileDeviceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The mobile device ID. This field is mutually exclusive with encryptedUserId, encryptedUserIdCandidates[], matchId, gclid and dclid. This or encryptedUserId or encryptedUserIdCandidates[] or matchId or gclid or dclid is a required field.',
    }),
  ),
  nonPersonalizedAd: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the conversion was for a non personalized ad.',
    }),
  ),
  ordinal: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ordinal of the conversion. Use this field to control how conversions of the same user and day are de-duplicated. This is a required field.',
    }),
  ),
  quantity: Schema.optionalKey(
    Schema.String.annotate({ description: 'The quantity of the conversion.' }),
  ),
  timestampMicros: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp of conversion, in Unix epoch micros. This is a required field.',
    }),
  ),
  treatmentForUnderage: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether this particular request may come from a user under the age of 16 (may differ by country), under compliance with the European Union's General Data Protection Regulation (GDPR).",
    }),
  ),
  value: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The value of the conversion.' }),
  ),
}).annotate({
  description:
    'A Conversion represents when a user successfully performs a desired action after seeing an ad.',
})

export type Conversion = Schema.Schema.Type<typeof ConversionSchema>

export const ConversionErrorSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Literals(['INVALID_ARGUMENT', 'INTERNAL', 'PERMISSION_DENIED', 'NOT_FOUND']).annotate({
      description: 'The error code.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#conversionError".',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'A description of the error.' }),
  ),
}).annotate({
  description: 'The error code and description for a conversion that failed to insert or update.',
})

export type ConversionError = Schema.Schema.Type<typeof ConversionErrorSchema>

export const ConversionStatusSchema = Schema.Struct({
  conversion: Schema.optionalKey(
    ConversionSchema.annotate({
      description: 'The original conversion that was inserted or updated.',
    }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(ConversionErrorSchema).annotate({
      description: 'A list of errors related to this conversion.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#conversionStatus".',
    }),
  ),
}).annotate({
  description:
    'The original conversion that was inserted or updated and whether there were any errors.',
})

export type ConversionStatus = Schema.Schema.Type<typeof ConversionStatusSchema>

export const EncryptionInfoSchema = Schema.Struct({
  encryptionEntityId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The encryption entity ID. This should match the encryption configuration for ad serving or Data Transfer.',
    }),
  ),
  encryptionEntityType: Schema.optionalKey(
    Schema.Literals([
      'ENCRYPTION_ENTITY_TYPE_UNKNOWN',
      'DCM_ACCOUNT',
      'DCM_ADVERTISER',
      'DBM_PARTNER',
      'DBM_ADVERTISER',
      'ADWORDS_CUSTOMER',
      'DFP_NETWORK_CODE',
    ]).annotate({
      description:
        'The encryption entity type. This should match the encryption configuration for ad serving or Data Transfer.',
    }),
  ),
  encryptionSource: Schema.optionalKey(
    Schema.Literals(['ENCRYPTION_SCOPE_UNKNOWN', 'AD_SERVING', 'DATA_TRANSFER']).annotate({
      description:
        'Describes whether the encrypted cookie was received from ad serving (the %m macro) or from Data Transfer.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#encryptionInfo".',
    }),
  ),
}).annotate({ description: 'A description of how user IDs are encrypted.' })

export type EncryptionInfo = Schema.Schema.Type<typeof EncryptionInfoSchema>

export const ConversionsBatchInsertRequestSchema = Schema.Struct({
  conversions: Schema.optionalKey(
    Schema.Array(ConversionSchema).annotate({ description: 'The set of conversions to insert.' }),
  ),
  encryptionInfo: Schema.optionalKey(
    EncryptionInfoSchema.annotate({
      description:
        'Describes how encryptedUserId or encryptedUserIdCandidates[] is encrypted. This is a required field if encryptedUserId or encryptedUserIdCandidates[] is used.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#conversionsBatchInsertRequest".',
    }),
  ),
}).annotate({ description: 'Insert Conversions Request.' })

export type ConversionsBatchInsertRequest = Schema.Schema.Type<
  typeof ConversionsBatchInsertRequestSchema
>

export const ConversionsBatchInsertResponseSchema = Schema.Struct({
  hasFailures: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates that some or all conversions failed to insert.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#conversionsBatchInsertResponse".',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Array(ConversionStatusSchema).annotate({
      description:
        'The insert status of each conversion. Statuses are returned in the same order that conversions are inserted.',
    }),
  ),
}).annotate({ description: 'Insert Conversions Response.' })

export type ConversionsBatchInsertResponse = Schema.Schema.Type<
  typeof ConversionsBatchInsertResponseSchema
>

export const ConversionsBatchUpdateRequestSchema = Schema.Struct({
  conversions: Schema.optionalKey(
    Schema.Array(ConversionSchema).annotate({ description: 'The set of conversions to update.' }),
  ),
  encryptionInfo: Schema.optionalKey(
    EncryptionInfoSchema.annotate({
      description:
        'Describes how encryptedUserId is encrypted. This is a required field if encryptedUserId is used.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#conversionsBatchUpdateRequest".',
    }),
  ),
}).annotate({ description: 'Update Conversions Request.' })

export type ConversionsBatchUpdateRequest = Schema.Schema.Type<
  typeof ConversionsBatchUpdateRequestSchema
>

export const ConversionsBatchUpdateResponseSchema = Schema.Struct({
  hasFailures: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates that some or all conversions failed to update.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#conversionsBatchUpdateResponse".',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Array(ConversionStatusSchema).annotate({
      description:
        'The update status of each conversion. Statuses are returned in the same order that conversions are updated.',
    }),
  ),
}).annotate({ description: 'Update Conversions Response.' })

export type ConversionsBatchUpdateResponse = Schema.Schema.Type<
  typeof ConversionsBatchUpdateResponseSchema
>

export const CountriesListResponseSchema = Schema.Struct({
  countries: Schema.optionalKey(
    Schema.Array(CountrySchema).annotate({ description: 'Country collection.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#countriesListResponse".',
    }),
  ),
}).annotate({ description: 'Country List Response' })

export type CountriesListResponse = Schema.Schema.Type<typeof CountriesListResponseSchema>

export const TargetWindowSchema = Schema.Struct({
  customHtml: Schema.optionalKey(Schema.String.annotate({ description: 'User-entered value.' })),
  targetWindowOption: Schema.optionalKey(
    Schema.Literals(['NEW_WINDOW', 'CURRENT_WINDOW', 'CUSTOM']).annotate({
      description:
        'Type of browser window for which the backup image of the flash creative can be displayed.',
    }),
  ),
}).annotate({ description: 'Target Window.' })

export type TargetWindow = Schema.Schema.Type<typeof TargetWindowSchema>

export const OffsetPositionSchema = Schema.Struct({
  left: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Offset distance from left side of an asset or a window.',
    }),
  ),
  top: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Offset distance from top side of an asset or a window.',
    }),
  ),
}).annotate({ description: 'Offset Position.' })

export type OffsetPosition = Schema.Schema.Type<typeof OffsetPositionSchema>

export const PopupWindowPropertiesSchema = Schema.Struct({
  dimension: Schema.optionalKey(
    SizeSchema.annotate({
      description:
        'Popup dimension for a creative. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA and all VPAID',
    }),
  ),
  offset: Schema.optionalKey(
    OffsetPositionSchema.annotate({
      description:
        'Upper-left corner coordinates of the popup window. Applicable if positionType is COORDINATES.',
    }),
  ),
  positionType: Schema.optionalKey(
    Schema.Literals(['CENTER', 'COORDINATES']).annotate({
      description: 'Popup window position either centered or at specific coordinate.',
    }),
  ),
  showAddressBar: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to display the browser address bar.' }),
  ),
  showMenuBar: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to display the browser menu bar.' }),
  ),
  showScrollBar: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to display the browser scroll bar.' }),
  ),
  showStatusBar: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to display the browser status bar.' }),
  ),
  showToolBar: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to display the browser tool bar.' }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of popup window.' })),
}).annotate({ description: 'Popup Window Properties.' })

export type PopupWindowProperties = Schema.Schema.Type<typeof PopupWindowPropertiesSchema>

export const CreativeCustomEventSchema = Schema.Struct({
  advertiserCustomEventId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique ID of this event used by Reporting and Data Transfer. This is a read-only field.',
    }),
  ),
  advertiserCustomEventName: Schema.optionalKey(
    Schema.String.annotate({ description: 'User-entered name for the event.' }),
  ),
  advertiserCustomEventType: Schema.optionalKey(
    Schema.Literals([
      'ADVERTISER_EVENT_TIMER',
      'ADVERTISER_EVENT_EXIT',
      'ADVERTISER_EVENT_COUNTER',
    ]).annotate({ description: 'Type of the event. This is a read-only field.' }),
  ),
  artworkLabel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Artwork label column, used to link events in Campaign Manager back to events in Studio. This is a required field and should not be modified after insertion.',
    }),
  ),
  artworkType: Schema.optionalKey(
    Schema.Literals([
      'ARTWORK_TYPE_FLASH',
      'ARTWORK_TYPE_HTML5',
      'ARTWORK_TYPE_MIXED',
      'ARTWORK_TYPE_IMAGE',
    ]).annotate({ description: 'Artwork type used by the creative.This is a read-only field.' }),
  ),
  exitClickThroughUrl: Schema.optionalKey(
    CreativeClickThroughUrlSchema.annotate({
      description: 'Exit click-through URL for the event. This field is used only for exit events.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of this event. This is a required field and should not be modified after insertion.',
    }),
  ),
  popupWindowProperties: Schema.optionalKey(
    PopupWindowPropertiesSchema.annotate({
      description:
        'Properties for rich media popup windows. This field is used only for exit events.',
    }),
  ),
  targetType: Schema.optionalKey(
    Schema.Literals([
      'TARGET_BLANK',
      'TARGET_TOP',
      'TARGET_SELF',
      'TARGET_PARENT',
      'TARGET_POPUP',
    ]).annotate({ description: 'Target type used by the event.' }),
  ),
  videoReportingId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Video reporting ID, used to differentiate multiple videos in a single creative. This is a read-only field.',
    }),
  ),
}).annotate({ description: 'Creative Custom Event.' })

export type CreativeCustomEvent = Schema.Schema.Type<typeof CreativeCustomEventSchema>

export const RuleSchema = Schema.Struct({
  assetId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A creativeAssets[].id. This should refer to one of the parent assets in this creative. This is a required field.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A user-friendly name for this rule. This is a required field.',
    }),
  ),
  targetingTemplateId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A targeting template ID. The targeting from the targeting template will be used to determine whether this asset should be served. This is a required field.',
    }),
  ),
}).annotate({
  description:
    'A rule associates an asset with a targeting template for asset-level targeting. Applicable to INSTREAM_VIDEO creatives.',
})

export type Rule = Schema.Schema.Type<typeof RuleSchema>

export const CreativeAssetSelectionSchema = Schema.Struct({
  defaultAssetId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A creativeAssets[].id. This should refer to one of the parent assets in this creative, and will be served if none of the rules match. This is a required field.',
    }),
  ),
  rules: Schema.optionalKey(
    Schema.Array(RuleSchema).annotate({
      description:
        'Rules determine which asset will be served to a viewer. Rules will be evaluated in the order in which they are stored in this list. This list must contain at least one rule. Applicable to INSTREAM_VIDEO creatives.',
    }),
  ),
}).annotate({
  description:
    'Encapsulates the list of rules for asset selection and a default asset in case none of the rules match. Applicable to INSTREAM_VIDEO creatives.',
})

export type CreativeAssetSelection = Schema.Schema.Type<typeof CreativeAssetSelectionSchema>

export const CreativeAssetIdSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the creative asset. This is a required field while inserting an asset. After insertion, this assetIdentifier is used to identify the uploaded asset. Characters in the name must be alphanumeric or one of the following: ".-_ ". Spaces are allowed.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['IMAGE', 'FLASH', 'VIDEO', 'HTML', 'HTML_IMAGE', 'AUDIO']).annotate({
      description:
        'Type of asset to upload. This is a required field. FLASH and IMAGE are no longer supported for new uploads. All image assets should use HTML_IMAGE.',
    }),
  ),
}).annotate({ description: 'Creative Asset ID.' })

export type CreativeAssetId = Schema.Schema.Type<typeof CreativeAssetIdSchema>

export const CreativeAssetSchema = Schema.Struct({
  actionScript3: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether ActionScript3 is enabled for the flash asset. This is a read-only field. Applicable to the following creative type: FLASH_INPAGE. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
    }),
  ),
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the video or audio asset is active. This is a read-only field for VPAID_NON_LINEAR_VIDEO assets. Applicable to the following creative types: INSTREAM_AUDIO, INSTREAM_VIDEO and all VPAID.',
    }),
  ),
  additionalSizes: Schema.optionalKey(
    Schema.Array(SizeSchema).annotate({
      description:
        'Additional sizes associated with this creative asset. HTML5 asset generated by compatible software such as GWD will be able to support more sizes this creative asset can render.',
    }),
  ),
  alignment: Schema.optionalKey(
    Schema.Literals([
      'ALIGNMENT_TOP',
      'ALIGNMENT_RIGHT',
      'ALIGNMENT_BOTTOM',
      'ALIGNMENT_LEFT',
    ]).annotate({
      description:
        'Possible alignments for an asset. This is a read-only field. Applicable to the following creative types: RICH_MEDIA_DISPLAY_MULTI_FLOATING_INTERSTITIAL .',
    }),
  ),
  artworkType: Schema.optionalKey(
    Schema.Literals([
      'ARTWORK_TYPE_FLASH',
      'ARTWORK_TYPE_HTML5',
      'ARTWORK_TYPE_MIXED',
      'ARTWORK_TYPE_IMAGE',
    ]).annotate({
      description:
        'Artwork type of rich media creative. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA.',
    }),
  ),
  assetIdentifier: Schema.optionalKey(
    CreativeAssetIdSchema.annotate({
      description:
        'Identifier of this asset. This is the same identifier returned during creative asset insert operation. This is a required field. Applicable to all but the following creative types: all REDIRECT and TRACKING_TEXT.',
    }),
  ),
  audioBitRate: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Audio stream bit rate in kbps. This is a read-only field. Applicable to the following creative types: INSTREAM_AUDIO, INSTREAM_VIDEO and all VPAID.',
    }),
  ),
  audioSampleRate: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Audio sample bit rate in hertz. This is a read-only field. Applicable to the following creative types: INSTREAM_AUDIO, INSTREAM_VIDEO and all VPAID.',
    }),
  ),
  backupImageExit: Schema.optionalKey(
    CreativeCustomEventSchema.annotate({
      description:
        'Exit event configured for the backup image. Applicable to the following creative types: all RICH_MEDIA.',
    }),
  ),
  bitRate: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Detected bit-rate for audio or video asset. This is a read-only field. Applicable to the following creative types: INSTREAM_AUDIO, INSTREAM_VIDEO and all VPAID.',
    }),
  ),
  childAssetType: Schema.optionalKey(
    Schema.Literals([
      'CHILD_ASSET_TYPE_FLASH',
      'CHILD_ASSET_TYPE_VIDEO',
      'CHILD_ASSET_TYPE_IMAGE',
      'CHILD_ASSET_TYPE_DATA',
    ]).annotate({
      description:
        'Rich media child asset type. This is a read-only field. Applicable to the following creative types: all VPAID.',
    }),
  ),
  collapsedSize: Schema.optionalKey(
    SizeSchema.annotate({
      description:
        'Size of an asset when collapsed. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA and all VPAID. Additionally, applicable to assets whose displayType is ASSET_DISPLAY_TYPE_EXPANDING or ASSET_DISPLAY_TYPE_PEEL_DOWN.',
    }),
  ),
  companionCreativeIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of companion creatives assigned to an in-stream video creative asset. Acceptable values include IDs of existing flash and image creatives. Applicable to INSTREAM_VIDEO creative type with dynamicAssetSelection set to true.',
    }),
  ),
  customStartTimeValue: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Custom start time in seconds for making the asset visible. Applicable to the following creative types: all RICH_MEDIA. Value must be greater than or equal to 0.',
    }),
  ),
  detectedFeatures: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
      ]),
    ).annotate({
      description:
        'List of feature dependencies for the creative asset that are detected by Campaign Manager. Feature dependencies are features that a browser must be able to support in order to render your HTML5 creative correctly. This is a read-only, auto-generated field. Applicable to the following creative types: HTML5_BANNER. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
    }),
  ),
  displayType: Schema.optionalKey(
    Schema.Literals([
      'ASSET_DISPLAY_TYPE_INPAGE',
      'ASSET_DISPLAY_TYPE_FLOATING',
      'ASSET_DISPLAY_TYPE_OVERLAY',
      'ASSET_DISPLAY_TYPE_EXPANDING',
      'ASSET_DISPLAY_TYPE_FLASH_IN_FLASH',
      'ASSET_DISPLAY_TYPE_FLASH_IN_FLASH_EXPANDING',
      'ASSET_DISPLAY_TYPE_PEEL_DOWN',
      'ASSET_DISPLAY_TYPE_VPAID_LINEAR',
      'ASSET_DISPLAY_TYPE_VPAID_NON_LINEAR',
      'ASSET_DISPLAY_TYPE_BACKDROP',
    ]).annotate({
      description:
        'Type of rich media asset. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA.',
    }),
  ),
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Duration in seconds for which an asset will be displayed. Applicable to the following creative types: INSTREAM_AUDIO, INSTREAM_VIDEO and VPAID_LINEAR_VIDEO. Value must be greater than or equal to 1.',
    }),
  ),
  durationType: Schema.optionalKey(
    Schema.Literals([
      'ASSET_DURATION_TYPE_AUTO',
      'ASSET_DURATION_TYPE_NONE',
      'ASSET_DURATION_TYPE_CUSTOM',
    ]).annotate({
      description:
        'Duration type for which an asset will be displayed. Applicable to the following creative types: all RICH_MEDIA.',
    }),
  ),
  expandedDimension: Schema.optionalKey(
    SizeSchema.annotate({
      description:
        'Detected expanded dimension for video asset. This is a read-only field. Applicable to the following creative types: INSTREAM_VIDEO and all VPAID.',
    }),
  ),
  fileSize: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'File size associated with this creative asset. This is a read-only field. Applicable to all but the following creative types: all REDIRECT and TRACKING_TEXT.',
    }),
  ),
  flashVersion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Flash version of the asset. This is a read-only field. Applicable to the following creative types: FLASH_INPAGE, all RICH_MEDIA, and all VPAID. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
    }),
  ),
  frameRate: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Video frame rate for video asset in frames per second. This is a read-only field. Applicable to the following creative types: INSTREAM_VIDEO and all VPAID.',
    }),
  ),
  hideFlashObjects: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to hide Flash objects flag for an asset. Applicable to the following creative types: all RICH_MEDIA.',
    }),
  ),
  hideSelectionBoxes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to hide selection boxes flag for an asset. Applicable to the following creative types: all RICH_MEDIA.',
    }),
  ),
  horizontallyLocked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the asset is horizontally locked. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Numeric ID of this creative asset. This is a required field and should not be modified. Applicable to all but the following creative types: all REDIRECT and TRACKING_TEXT.',
    }),
  ),
  idDimensionValue: Schema.optionalKey(
    DimensionValueSchema.annotate({
      description:
        'Dimension value for the ID of the asset. This is a read-only, auto-generated field.',
    }),
  ),
  mediaDuration: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Detected duration for audio or video asset. This is a read-only field. Applicable to the following creative types: INSTREAM_AUDIO, INSTREAM_VIDEO and all VPAID.',
    }),
  ),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Detected MIME type for audio or video asset. This is a read-only field. Applicable to the following creative types: INSTREAM_AUDIO, INSTREAM_VIDEO and all VPAID.',
    }),
  ),
  offset: Schema.optionalKey(
    OffsetPositionSchema.annotate({
      description:
        'Offset position for an asset in collapsed mode. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA and all VPAID. Additionally, only applicable to assets whose displayType is ASSET_DISPLAY_TYPE_EXPANDING or ASSET_DISPLAY_TYPE_PEEL_DOWN.',
    }),
  ),
  orientation: Schema.optionalKey(
    Schema.Literals(['LANDSCAPE', 'PORTRAIT', 'SQUARE']).annotate({
      description: 'Orientation of video asset. This is a read-only, auto-generated field.',
    }),
  ),
  originalBackup: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the backup asset is original or changed by the user in Campaign Manager. Applicable to the following creative types: all RICH_MEDIA.',
    }),
  ),
  politeLoad: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this asset is used as a polite load asset.' }),
  ),
  position: Schema.optionalKey(
    OffsetPositionSchema.annotate({
      description:
        'Offset position for an asset. Applicable to the following creative types: all RICH_MEDIA.',
    }),
  ),
  positionLeftUnit: Schema.optionalKey(
    Schema.Literals([
      'OFFSET_UNIT_PIXEL',
      'OFFSET_UNIT_PERCENT',
      'OFFSET_UNIT_PIXEL_FROM_CENTER',
    ]).annotate({
      description:
        'Offset left unit for an asset. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA.',
    }),
  ),
  positionTopUnit: Schema.optionalKey(
    Schema.Literals([
      'OFFSET_UNIT_PIXEL',
      'OFFSET_UNIT_PERCENT',
      'OFFSET_UNIT_PIXEL_FROM_CENTER',
    ]).annotate({
      description:
        'Offset top unit for an asset. This is a read-only field if the asset displayType is ASSET_DISPLAY_TYPE_OVERLAY. Applicable to the following creative types: all RICH_MEDIA.',
    }),
  ),
  progressiveServingUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Progressive URL for video asset. This is a read-only field. Applicable to the following creative types: INSTREAM_VIDEO and all VPAID.',
    }),
  ),
  pushdown: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the asset pushes down other content. Applicable to the following creative types: all RICH_MEDIA. Additionally, only applicable when the asset offsets are 0, the collapsedSize.width matches size.width, and the collapsedSize.height is less than size.height.',
    }),
  ),
  pushdownDuration: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Pushdown duration in seconds for an asset. Applicable to the following creative types: all RICH_MEDIA.Additionally, only applicable when the asset pushdown field is true, the offsets are 0, the collapsedSize.width matches size.width, and the collapsedSize.height is less than size.height. Acceptable values are 0 to 9.99, inclusive.',
    }),
  ),
  role: Schema.optionalKey(
    Schema.Literals([
      'PRIMARY',
      'BACKUP_IMAGE',
      'ADDITIONAL_IMAGE',
      'ADDITIONAL_FLASH',
      'PARENT_VIDEO',
      'TRANSCODED_VIDEO',
      'OTHER',
      'ALTERNATE_VIDEO',
      'PARENT_AUDIO',
      'TRANSCODED_AUDIO',
    ]).annotate({
      description:
        'Role of the asset in relation to creative. Applicable to all but the following creative types: all REDIRECT and TRACKING_TEXT. This is a required field. PRIMARY applies to DISPLAY, FLASH_INPAGE, HTML5_BANNER, IMAGE, DISPLAY_IMAGE_GALLERY, all RICH_MEDIA (which may contain multiple primary assets), and all VPAID creatives. BACKUP_IMAGE applies to FLASH_INPAGE, HTML5_BANNER, all RICH_MEDIA, and all VPAID creatives. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE. ADDITIONAL_IMAGE and ADDITIONAL_FLASH apply to FLASH_INPAGE creatives. OTHER refers to assets from sources other than Campaign Manager, such as Studio uploaded assets, applicable to all RICH_MEDIA and all VPAID creatives. PARENT_VIDEO refers to videos uploaded by the user in Campaign Manager and is applicable to INSTREAM_VIDEO and VPAID_LINEAR_VIDEO creatives. TRANSCODED_VIDEO refers to videos transcoded by Campaign Manager from PARENT_VIDEO assets and is applicable to INSTREAM_VIDEO and VPAID_LINEAR_VIDEO creatives. ALTERNATE_VIDEO refers to the Campaign Manager representation of child asset videos from Studio, and is applicable to VPAID_LINEAR_VIDEO creatives. These cannot be added or removed within Campaign Manager. For VPAID_LINEAR_VIDEO creatives, PARENT_VIDEO, TRANSCODED_VIDEO and ALTERNATE_VIDEO assets that are marked active serve as backup in case the VPAID creative cannot be served. Only PARENT_VIDEO assets can be added or removed for an INSTREAM_VIDEO or VPAID_LINEAR_VIDEO creative. PARENT_AUDIO refers to audios uploaded by the user in Campaign Manager and is applicable to INSTREAM_AUDIO creatives. TRANSCODED_AUDIO refers to audios transcoded by Campaign Manager from PARENT_AUDIO assets and is applicable to INSTREAM_AUDIO creatives. ',
    }),
  ),
  size: Schema.optionalKey(
    SizeSchema.annotate({
      description:
        'Size associated with this creative asset. This is a required field when applicable; however for IMAGE and FLASH_INPAGE, creatives if left blank, this field will be automatically set using the actual size of the associated image asset. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, FLASH_INPAGE, HTML5_BANNER, IMAGE, and all RICH_MEDIA. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
    }),
  ),
  sslCompliant: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the asset is SSL-compliant. This is a read-only field. Applicable to all but the following creative types: all REDIRECT and TRACKING_TEXT.',
    }),
  ),
  startTimeType: Schema.optionalKey(
    Schema.Literals(['ASSET_START_TIME_TYPE_NONE', 'ASSET_START_TIME_TYPE_CUSTOM']).annotate({
      description:
        'Initial wait time type before making the asset visible. Applicable to the following creative types: all RICH_MEDIA.',
    }),
  ),
  streamingServingUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Streaming URL for video asset. This is a read-only field. Applicable to the following creative types: INSTREAM_VIDEO and all VPAID.',
    }),
  ),
  transparency: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the asset is transparent. Applicable to the following creative types: all RICH_MEDIA. Additionally, only applicable to HTML5 assets.',
    }),
  ),
  verticallyLocked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the asset is vertically locked. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA.',
    }),
  ),
  windowMode: Schema.optionalKey(
    Schema.Literals(['OPAQUE', 'WINDOW', 'TRANSPARENT']).annotate({
      description:
        'Window mode options for flash assets. Applicable to the following creative types: FLASH_INPAGE, RICH_MEDIA_DISPLAY_EXPANDING, RICH_MEDIA_IM_EXPAND, RICH_MEDIA_DISPLAY_BANNER, and RICH_MEDIA_INPAGE_FLOATING.',
    }),
  ),
  zIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'zIndex value of an asset. Applicable to the following creative types: all RICH_MEDIA.Additionally, only applicable to assets whose displayType is NOT one of the following types: ASSET_DISPLAY_TYPE_INPAGE or ASSET_DISPLAY_TYPE_OVERLAY. Acceptable values are -999999999 to 999999999, inclusive.',
    }),
  ),
  zipFilename: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'File name of zip file. This is a read-only field. Applicable to the following creative types: HTML5_BANNER.',
    }),
  ),
  zipFilesize: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Size of zip file. This is a read-only field. Applicable to the following creative types: HTML5_BANNER.',
    }),
  ),
}).annotate({ description: 'Creative Asset.' })

export type CreativeAsset = Schema.Schema.Type<typeof CreativeAssetSchema>

export const CreativeFieldAssignmentSchema = Schema.Struct({
  creativeFieldId: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the creative field.' }),
  ),
  creativeFieldValueId: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the creative field value.' }),
  ),
}).annotate({ description: 'Creative Field Assignment.' })

export type CreativeFieldAssignment = Schema.Schema.Type<typeof CreativeFieldAssignmentSchema>

export const FsCommandSchema = Schema.Struct({
  left: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Distance from the left of the browser.Applicable when positionOption is DISTANCE_FROM_TOP_LEFT_CORNER.',
    }),
  ),
  positionOption: Schema.optionalKey(
    Schema.Literals(['CENTERED', 'DISTANCE_FROM_TOP_LEFT_CORNER']).annotate({
      description: 'Position in the browser where the window will open.',
    }),
  ),
  top: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Distance from the top of the browser. Applicable when positionOption is DISTANCE_FROM_TOP_LEFT_CORNER.',
    }),
  ),
  windowHeight: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Height of the window.' }),
  ),
  windowWidth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Width of the window.' }),
  ),
}).annotate({ description: 'FsCommand.' })

export type FsCommand = Schema.Schema.Type<typeof FsCommandSchema>

export const ObaIconSchema = Schema.Struct({
  iconClickThroughUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL to redirect to when an OBA icon is clicked.' }),
  ),
  iconClickTrackingUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL to track click when an OBA icon is clicked.' }),
  ),
  iconViewTrackingUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL to track view when an OBA icon is clicked.' }),
  ),
  program: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies the industry initiative that the icon supports. For example, AdChoices.',
    }),
  ),
  resourceUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OBA icon resource URL. Campaign Manager only supports image and JavaScript icons. Learn more',
    }),
  ),
  size: Schema.optionalKey(SizeSchema.annotate({ description: 'OBA icon size.' })),
  xPosition: Schema.optionalKey(
    Schema.String.annotate({
      description: 'OBA icon x coordinate position. Accepted values are left or right.',
    }),
  ),
  yPosition: Schema.optionalKey(
    Schema.String.annotate({
      description: 'OBA icon y coordinate position. Accepted values are top or bottom.',
    }),
  ),
}).annotate({ description: 'Online Behavioral Advertiser icon.' })

export type ObaIcon = Schema.Schema.Type<typeof ObaIconSchema>

export const VideoOffsetSchema = Schema.Struct({
  offsetPercentage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Duration, as a percentage of video duration. Do not set when offsetSeconds is set. Acceptable values are 0 to 100, inclusive.',
    }),
  ),
  offsetSeconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Duration, in seconds. Do not set when offsetPercentage is set. Acceptable values are 0 to 86399, inclusive.',
    }),
  ),
}).annotate({ description: 'Video Offset' })

export type VideoOffset = Schema.Schema.Type<typeof VideoOffsetSchema>

export const ThirdPartyTrackingUrlSchema = Schema.Struct({
  thirdPartyUrlType: Schema.optionalKey(
    Schema.Literals([
      'IMPRESSION',
      'CLICK_TRACKING',
      'VIDEO_START',
      'VIDEO_FIRST_QUARTILE',
      'VIDEO_MIDPOINT',
      'VIDEO_THIRD_QUARTILE',
      'VIDEO_COMPLETE',
      'VIDEO_MUTE',
      'VIDEO_PAUSE',
      'VIDEO_REWIND',
      'VIDEO_FULLSCREEN',
      'VIDEO_STOP',
      'VIDEO_CUSTOM',
      'SURVEY',
      'RICH_MEDIA_IMPRESSION',
      'RICH_MEDIA_RM_IMPRESSION',
      'RICH_MEDIA_BACKUP_IMPRESSION',
      'VIDEO_SKIP',
      'VIDEO_PROGRESS',
    ]).annotate({
      description: 'Third-party URL type for in-stream video and in-stream audio creatives.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL for the specified third-party URL type.' }),
  ),
}).annotate({ description: 'Third-party Tracking URL.' })

export type ThirdPartyTrackingUrl = Schema.Schema.Type<typeof ThirdPartyTrackingUrlSchema>

export const UniversalAdIdSchema = Schema.Struct({
  registry: Schema.optionalKey(
    Schema.Literals(['OTHER', 'AD_ID_OFFICIAL', 'CLEARCAST', 'DCM']).annotate({
      description: 'Registry used for the Ad ID value.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID value for this creative. Only alphanumeric characters and the following symbols are valid: "_/\\-". Maximum length is 64 characters. Read only when registry is DCM.',
    }),
  ),
}).annotate({
  description:
    'A Universal Ad ID as per the VAST 4.0 spec. Applicable to the following creative types: INSTREAM_AUDIO, INSTREAM_VIDEO and VPAID.',
})

export type UniversalAdId = Schema.Schema.Type<typeof UniversalAdIdSchema>

export const CreativeSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Account ID of this creative. This field, if left unset, will be auto-generated for both insert and update operations. Applicable to all creative types.',
    }),
  ),
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the creative is active. Applicable to all creative types.',
    }),
  ),
  adParameters: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Ad parameters user for VPAID creative. This is a read-only field. Applicable to the following creative types: all VPAID.',
    }),
  ),
  adTagKeys: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Keywords for a Rich Media creative. Keywords let you customize the creative settings of a Rich Media ad running on your site without having to contact the advertiser. You can use keywords to dynamically change the look or functionality of a creative. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
    }),
  ),
  additionalSizes: Schema.optionalKey(
    Schema.Array(SizeSchema).annotate({
      description:
        'Additional sizes associated with a responsive creative. When inserting or updating a creative either the size ID field or size width and height fields can be used. Applicable to DISPLAY creatives when the primary asset type is HTML_IMAGE.',
    }),
  ),
  advertiserId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Advertiser ID of this creative. This is a required field. Applicable to all creative types.',
    }),
  ),
  allowScriptAccess: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether script access is allowed for this creative. This is a read-only and deprecated field which will automatically be set to true on update. Applicable to the following creative types: FLASH_INPAGE.',
    }),
  ),
  archived: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the creative is archived. Applicable to all creative types.',
    }),
  ),
  artworkType: Schema.optionalKey(
    Schema.Literals([
      'ARTWORK_TYPE_FLASH',
      'ARTWORK_TYPE_HTML5',
      'ARTWORK_TYPE_MIXED',
      'ARTWORK_TYPE_IMAGE',
    ]).annotate({
      description:
        'Type of artwork used for the creative. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
    }),
  ),
  authoringSource: Schema.optionalKey(
    Schema.Literals([
      'CREATIVE_AUTHORING_SOURCE_DCM',
      'CREATIVE_AUTHORING_SOURCE_DBM',
      'CREATIVE_AUTHORING_SOURCE_STUDIO',
      'CREATIVE_AUTHORING_SOURCE_GWD',
      'CREATIVE_AUTHORING_SOURCE_ACS',
    ]).annotate({
      description:
        'Source application where creative was authored. Presently, only DBM authored creatives will have this field set. Applicable to all creative types.',
    }),
  ),
  authoringTool: Schema.optionalKey(
    Schema.Literals(['NINJA', 'SWIFFY']).annotate({
      description:
        'Authoring tool for HTML5 banner creatives. This is a read-only field. Applicable to the following creative types: HTML5_BANNER.',
    }),
  ),
  autoAdvanceImages: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether images are automatically advanced for image gallery creatives. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY.',
    }),
  ),
  backgroundColor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The 6-character HTML color code, beginning with #, for the background of the window area where the Flash file is displayed. Default is white. Applicable to the following creative types: FLASH_INPAGE.',
    }),
  ),
  backupImageClickThroughUrl: Schema.optionalKey(
    CreativeClickThroughUrlSchema.annotate({
      description:
        'Click-through URL for backup image. Applicable to ENHANCED_BANNER when the primary asset type is not HTML_IMAGE.',
    }),
  ),
  backupImageFeatures: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
      ]),
    ).annotate({
      description:
        "List of feature dependencies that will cause a backup image to be served if the browser that serves the ad does not support them. Feature dependencies are features that a browser must be able to support in order to render your HTML5 creative asset correctly. This field is initially auto-generated to contain all features detected by Campaign Manager for all the assets of this creative and can then be modified by the client. To reset this field, copy over all the creativeAssets' detected features. Applicable to the following creative types: HTML5_BANNER. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.",
    }),
  ),
  backupImageReportingLabel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Reporting label used for HTML5 banner backup image. Applicable to the following creative types: DISPLAY when the primary asset type is not HTML_IMAGE.',
    }),
  ),
  backupImageTargetWindow: Schema.optionalKey(
    TargetWindowSchema.annotate({
      description:
        'Target window for backup image. Applicable to the following creative types: FLASH_INPAGE and HTML5_BANNER. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
    }),
  ),
  clickTags: Schema.optionalKey(
    Schema.Array(ClickTagSchema).annotate({
      description:
        'Click tags of the creative. For DISPLAY, FLASH_INPAGE, and HTML5_BANNER creatives, this is a subset of detected click tags for the assets associated with this creative. After creating a flash asset, detected click tags will be returned in the creativeAssetMetadata. When inserting the creative, populate the creative clickTags field using the creativeAssetMetadata.clickTags field. For DISPLAY_IMAGE_GALLERY creatives, there should be exactly one entry in this list for each image creative asset. A click tag is matched with a corresponding creative asset by matching the clickTag.name field with the creativeAsset.assetIdentifier.name field. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, FLASH_INPAGE, HTML5_BANNER. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
    }),
  ),
  commercialId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Industry standard ID assigned to creative for reach and frequency. Applicable to INSTREAM_VIDEO_REDIRECT creatives.',
    }),
  ),
  companionCreatives: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of companion creatives assigned to an in-Stream video creative. Acceptable values include IDs of existing flash and image creatives. Applicable to the following creative types: all VPAID, all INSTREAM_AUDIO and all INSTREAM_VIDEO with dynamicAssetSelection set to false.',
    }),
  ),
  compatibility: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'DISPLAY',
        'DISPLAY_INTERSTITIAL',
        'APP',
        'APP_INTERSTITIAL',
        'IN_STREAM_VIDEO',
        'IN_STREAM_AUDIO',
      ]),
    ).annotate({
      description:
        'Compatibilities associated with this creative. This is a read-only field. DISPLAY and DISPLAY_INTERSTITIAL refer to rendering either on desktop or on mobile devices or in mobile apps for regular or interstitial ads, respectively. APP and APP_INTERSTITIAL are for rendering in mobile apps. Only pre-existing creatives may have these compatibilities since new creatives will either be assigned DISPLAY or DISPLAY_INTERSTITIAL instead. IN_STREAM_VIDEO refers to rendering in in-stream video ads developed with the VAST standard. IN_STREAM_AUDIO refers to rendering in in-stream audio ads developed with the VAST standard. Applicable to all creative types. Acceptable values are: - "APP" - "APP_INTERSTITIAL" - "IN_STREAM_VIDEO" - "IN_STREAM_AUDIO" - "DISPLAY" - "DISPLAY_INTERSTITIAL" ',
    }),
  ),
  convertFlashToHtml5: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether Flash assets associated with the creative need to be automatically converted to HTML5. This flag is enabled by default and users can choose to disable it if they don't want the system to generate and use HTML5 asset for this creative. Applicable to the following creative type: FLASH_INPAGE. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.",
    }),
  ),
  counterCustomEvents: Schema.optionalKey(
    Schema.Array(CreativeCustomEventSchema).annotate({
      description:
        'List of counter events configured for the creative. For DISPLAY_IMAGE_GALLERY creatives, these are read-only and auto-generated from clickTags. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, all RICH_MEDIA, and all VPAID.',
    }),
  ),
  creativeAssetSelection: Schema.optionalKey(
    CreativeAssetSelectionSchema.annotate({
      description: 'Required if dynamicAssetSelection is true.',
    }),
  ),
  creativeAssets: Schema.optionalKey(
    Schema.Array(CreativeAssetSchema).annotate({
      description:
        'Assets associated with a creative. Applicable to all but the following creative types: INTERNAL_REDIRECT, INTERSTITIAL_INTERNAL_REDIRECT, and REDIRECT',
    }),
  ),
  creativeFieldAssignments: Schema.optionalKey(
    Schema.Array(CreativeFieldAssignmentSchema).annotate({
      description:
        'Creative field assignments for this creative. Applicable to all creative types.',
    }),
  ),
  customKeyValues: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Custom key-values for a Rich Media creative. Key-values let you customize the creative settings of a Rich Media ad running on your site without having to contact the advertiser. You can use key-values to dynamically change the look or functionality of a creative. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
    }),
  ),
  dynamicAssetSelection: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Set this to true to enable the use of rules to target individual assets in this creative. When set to true creativeAssetSelection must be set. This also controls asset-level companions. When this is true, companion creatives should be assigned to creative assets. Learn more. Applicable to INSTREAM_VIDEO creatives.',
    }),
  ),
  exitCustomEvents: Schema.optionalKey(
    Schema.Array(CreativeCustomEventSchema).annotate({
      description:
        'List of exit events configured for the creative. For DISPLAY and DISPLAY_IMAGE_GALLERY creatives, these are read-only and auto-generated from clickTags, For DISPLAY, an event is also created from the backupImageReportingLabel. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, all RICH_MEDIA, and all VPAID. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
    }),
  ),
  fsCommand: Schema.optionalKey(
    FsCommandSchema.annotate({
      description:
        'OpenWindow FSCommand of this creative. This lets the SWF file communicate with either Flash Player or the program hosting Flash Player, such as a web browser. This is only triggered if allowScriptAccess field is true. Applicable to the following creative types: FLASH_INPAGE.',
    }),
  ),
  htmlCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'HTML code for the creative. This is a required field when applicable. This field is ignored if htmlCodeLocked is true. Applicable to the following creative types: all CUSTOM, FLASH_INPAGE, and HTML5_BANNER, and all RICH_MEDIA.',
    }),
  ),
  htmlCodeLocked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether HTML code is generated by Campaign Manager or manually entered. Set to true to ignore changes to htmlCode. Applicable to the following creative types: FLASH_INPAGE and HTML5_BANNER.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of this creative. This is a read-only, auto-generated field. Applicable to all creative types.',
    }),
  ),
  idDimensionValue: Schema.optionalKey(
    DimensionValueSchema.annotate({
      description:
        'Dimension value for the ID of this creative. This is a read-only field. Applicable to all creative types.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creative".',
    }),
  ),
  lastModifiedInfo: Schema.optionalKey(
    LastModifiedInfoSchema.annotate({
      description:
        'Creative last modification information. This is a read-only field. Applicable to all creative types.',
    }),
  ),
  latestTraffickedCreativeId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Latest Studio trafficked creative ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
    }),
  ),
  mediaDescription: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Description of the audio or video ad. Applicable to the following creative types: all INSTREAM_VIDEO, INSTREAM_AUDIO, and all VPAID.',
    }),
  ),
  mediaDuration: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Creative audio or video duration in seconds. This is a read-only field. Applicable to the following creative types: INSTREAM_VIDEO, INSTREAM_AUDIO, all RICH_MEDIA, and all VPAID.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the creative. This is a required field and must be less than 256 characters long. Applicable to all creative types.',
    }),
  ),
  obaIcon: Schema.optionalKey(
    ObaIconSchema.annotate({
      description:
        'Online behavioral advertising icon to be added to the creative. Applicable to the following creative types: all INSTREAM_VIDEO.',
    }),
  ),
  overrideCss: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Override CSS value for rich media creatives. Applicable to the following creative types: all RICH_MEDIA.',
    }),
  ),
  progressOffset: Schema.optionalKey(
    VideoOffsetSchema.annotate({
      description:
        'Amount of time to play the video before counting a view. Applicable to the following creative types: all INSTREAM_VIDEO.',
    }),
  ),
  redirectUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URL of hosted image or hosted video or another ad tag. For INSTREAM_VIDEO_REDIRECT creatives this is the in-stream video redirect URL. The standard for a VAST (Video Ad Serving Template) ad response allows for a redirect link to another VAST 2.0 or 3.0 call. This is a required field when applicable. Applicable to the following creative types: DISPLAY_REDIRECT, INTERNAL_REDIRECT, INTERSTITIAL_INTERNAL_REDIRECT, and INSTREAM_VIDEO_REDIRECT',
    }),
  ),
  renderingId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of current rendering version. This is a read-only field. Applicable to all creative types.',
    }),
  ),
  renderingIdDimensionValue: Schema.optionalKey(
    DimensionValueSchema.annotate({
      description:
        'Dimension value for the rendering ID of this creative. This is a read-only field. Applicable to all creative types.',
    }),
  ),
  requiredFlashPluginVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The minimum required Flash plugin version for this creative. For example, 11.2.202.235. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
    }),
  ),
  requiredFlashVersion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The internal Flash version for this creative as calculated by Studio. This is a read-only field. Applicable to the following creative types: FLASH_INPAGE all RICH_MEDIA, and all VPAID. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
    }),
  ),
  size: Schema.optionalKey(
    SizeSchema.annotate({
      description:
        'Size associated with this creative. When inserting or updating a creative either the size ID field or size width and height fields can be used. This is a required field when applicable; however for IMAGE, FLASH_INPAGE creatives, and for DISPLAY creatives with a primary asset of type HTML_IMAGE, if left blank, this field will be automatically set using the actual size of the associated image assets. Applicable to the following creative types: DISPLAY, DISPLAY_IMAGE_GALLERY, FLASH_INPAGE, HTML5_BANNER, IMAGE, and all RICH_MEDIA.',
    }),
  ),
  skipOffset: Schema.optionalKey(
    VideoOffsetSchema.annotate({
      description:
        'Amount of time to play the video before the skip button appears. Applicable to the following creative types: all INSTREAM_VIDEO.',
    }),
  ),
  skippable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the user can choose to skip the creative. Applicable to the following creative types: all INSTREAM_VIDEO and all VPAID.',
    }),
  ),
  sslCompliant: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the creative is SSL-compliant. This is a read-only field. Applicable to all creative types.',
    }),
  ),
  sslOverride: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether creative should be treated as SSL compliant even if the system scan shows it's not. Applicable to all creative types.",
    }),
  ),
  studioAdvertiserId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Studio advertiser ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
    }),
  ),
  studioCreativeId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Studio creative ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
    }),
  ),
  studioTraffickedCreativeId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Studio trafficked creative ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
    }),
  ),
  subaccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Subaccount ID of this creative. This field, if left unset, will be auto-generated for both insert and update operations. Applicable to all creative types.',
    }),
  ),
  thirdPartyBackupImageImpressionsUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Third-party URL used to record backup image impressions. Applicable to the following creative types: all RICH_MEDIA.',
    }),
  ),
  thirdPartyRichMediaImpressionsUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Third-party URL used to record rich media impressions. Applicable to the following creative types: all RICH_MEDIA.',
    }),
  ),
  thirdPartyUrls: Schema.optionalKey(
    Schema.Array(ThirdPartyTrackingUrlSchema).annotate({
      description:
        'Third-party URLs for tracking in-stream creative events. Applicable to the following creative types: all INSTREAM_VIDEO, all INSTREAM_AUDIO, and all VPAID.',
    }),
  ),
  timerCustomEvents: Schema.optionalKey(
    Schema.Array(CreativeCustomEventSchema).annotate({
      description:
        'List of timer events configured for the creative. For DISPLAY_IMAGE_GALLERY creatives, these are read-only and auto-generated from clickTags. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, all RICH_MEDIA, and all VPAID. Applicable to DISPLAY when the primary asset is not HTML_IMAGE.',
    }),
  ),
  totalFileSize: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Combined size of all creative assets. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'Type of this creative. This is a required field. Applicable to all creative types. *Note:* FLASH_INPAGE, HTML5_BANNER, and IMAGE are only used for existing creatives. New creatives should use DISPLAY as a replacement for these types.',
    }),
  ),
  universalAdId: Schema.optionalKey(
    UniversalAdIdSchema.annotate({
      description:
        'A Universal Ad ID as per the VAST 4.0 spec. Applicable to the following creative types: INSTREAM_AUDIO and INSTREAM_VIDEO and VPAID.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The version number helps you keep track of multiple versions of your creative in your reports. The version number will always be auto-generated during insert operations to start at 1. For tracking creatives the version cannot be incremented and will always remain at 1. For all other creative types the version can be incremented only by 1 during update operations. In addition, the version will be automatically incremented by 1 when undergoing Rich Media creative merging. Applicable to all creative types.',
    }),
  ),
}).annotate({ description: 'Contains properties of a Creative.' })

export type Creative = Schema.Schema.Type<typeof CreativeSchema>

export const CreativeAssetMetadataSchema = Schema.Struct({
  assetIdentifier: Schema.optionalKey(
    CreativeAssetIdSchema.annotate({
      description: 'ID of the creative asset. This is a required field.',
    }),
  ),
  clickTags: Schema.optionalKey(
    Schema.Array(ClickTagSchema).annotate({
      description:
        'List of detected click tags for assets. This is a read-only, auto-generated field. This field is empty for a rich media asset.',
    }),
  ),
  counterCustomEvents: Schema.optionalKey(
    Schema.Array(CreativeCustomEventSchema).annotate({
      description:
        'List of counter events configured for the asset. This is a read-only, auto-generated field and only applicable to a rich media asset.',
    }),
  ),
  detectedFeatures: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
      ]),
    ).annotate({
      description:
        'List of feature dependencies for the creative asset that are detected by Campaign Manager. Feature dependencies are features that a browser must be able to support in order to render your HTML5 creative correctly. This is a read-only, auto-generated field.',
    }),
  ),
  exitCustomEvents: Schema.optionalKey(
    Schema.Array(CreativeCustomEventSchema).annotate({
      description:
        'List of exit events configured for the asset. This is a read-only, auto-generated field and only applicable to a rich media asset.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Numeric ID of the asset. This is a read-only, auto-generated field.',
    }),
  ),
  idDimensionValue: Schema.optionalKey(
    DimensionValueSchema.annotate({
      description:
        'Dimension value for the numeric ID of the asset. This is a read-only, auto-generated field.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeAssetMetadata".',
    }),
  ),
  richMedia: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if the uploaded asset is a rich media asset. This is a read-only, auto-generated field.',
    }),
  ),
  timerCustomEvents: Schema.optionalKey(
    Schema.Array(CreativeCustomEventSchema).annotate({
      description:
        'List of timer events configured for the asset. This is a read-only, auto-generated field and only applicable to a rich media asset.',
    }),
  ),
  warnedValidationRules: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'CLICK_TAG_NON_TOP_LEVEL',
        'CLICK_TAG_MISSING',
        'CLICK_TAG_MORE_THAN_ONE',
        'CLICK_TAG_INVALID',
        'ORPHANED_ASSET',
        'PRIMARY_HTML_MISSING',
        'EXTERNAL_FILE_REFERENCED',
        'MRAID_REFERENCED',
        'ADMOB_REFERENCED',
        'FILE_TYPE_INVALID',
        'ZIP_INVALID',
        'LINKED_FILE_NOT_FOUND',
        'MAX_FLASH_VERSION_11',
        'NOT_SSL_COMPLIANT',
        'FILE_DETAIL_EMPTY',
        'ASSET_INVALID',
        'GWD_PROPERTIES_INVALID',
        'ENABLER_UNSUPPORTED_METHOD_DCM',
        'ASSET_FORMAT_UNSUPPORTED_DCM',
        'COMPONENT_UNSUPPORTED_DCM',
        'HTML5_FEATURE_UNSUPPORTED',
        'CLICK_TAG_IN_GWD',
        'CLICK_TAG_HARD_CODED',
        'SVG_INVALID',
        'CLICK_TAG_IN_RICH_MEDIA',
        'MISSING_ENABLER_REFERENCE',
      ]),
    ).annotate({
      description:
        'Rules validated during code generation that generated a warning. This is a read-only, auto-generated field. Possible values are: - "ADMOB_REFERENCED" - "ASSET_FORMAT_UNSUPPORTED_DCM" - "ASSET_INVALID" - "CLICK_TAG_HARD_CODED" - "CLICK_TAG_INVALID" - "CLICK_TAG_IN_GWD" - "CLICK_TAG_MISSING" - "CLICK_TAG_MORE_THAN_ONE" - "CLICK_TAG_NON_TOP_LEVEL" - "COMPONENT_UNSUPPORTED_DCM" - "ENABLER_UNSUPPORTED_METHOD_DCM" - "EXTERNAL_FILE_REFERENCED" - "FILE_DETAIL_EMPTY" - "FILE_TYPE_INVALID" - "GWD_PROPERTIES_INVALID" - "HTML5_FEATURE_UNSUPPORTED" - "LINKED_FILE_NOT_FOUND" - "MAX_FLASH_VERSION_11" - "MRAID_REFERENCED" - "NOT_SSL_COMPLIANT" - "ORPHANED_ASSET" - "PRIMARY_HTML_MISSING" - "SVG_INVALID" - "ZIP_INVALID" ',
    }),
  ),
}).annotate({
  description:
    'CreativeAssets contains properties of a creative asset file which will be uploaded or has already been uploaded. Refer to the creative sample code for how to upload assets and insert a creative.',
})

export type CreativeAssetMetadata = Schema.Schema.Type<typeof CreativeAssetMetadataSchema>

export const CreativeFieldSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Account ID of this creative field. This is a read-only field that can be left blank.',
    }),
  ),
  advertiserId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Advertiser ID of this creative field. This is a required field on insertion.',
    }),
  ),
  advertiserIdDimensionValue: Schema.optionalKey(
    DimensionValueSchema.annotate({
      description:
        'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of this creative field. This is a read-only, auto-generated field.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeField".',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of this creative field. This is a required field and must be less than 256 characters long and unique among creative fields of the same advertiser.',
    }),
  ),
  subaccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Subaccount ID of this creative field. This is a read-only field that can be left blank.',
    }),
  ),
}).annotate({ description: 'Contains properties of a creative field.' })

export type CreativeField = Schema.Schema.Type<typeof CreativeFieldSchema>

export const CreativeFieldValueSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of this creative field value. This is a read-only, auto-generated field.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeFieldValue".',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Value of this creative field value. It needs to be less than 256 characters in length and unique per creative field.',
    }),
  ),
}).annotate({ description: 'Contains properties of a creative field value.' })

export type CreativeFieldValue = Schema.Schema.Type<typeof CreativeFieldValueSchema>

export const CreativeFieldValuesListResponseSchema = Schema.Struct({
  creativeFieldValues: Schema.optionalKey(
    Schema.Array(CreativeFieldValueSchema).annotate({
      description: 'Creative field value collection.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeFieldValuesListResponse".',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Pagination token to be used for the next list operation.',
    }),
  ),
}).annotate({ description: 'Creative Field Value List Response' })

export type CreativeFieldValuesListResponse = Schema.Schema.Type<
  typeof CreativeFieldValuesListResponseSchema
>

export const CreativeFieldsListResponseSchema = Schema.Struct({
  creativeFields: Schema.optionalKey(
    Schema.Array(CreativeFieldSchema).annotate({ description: 'Creative field collection.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeFieldsListResponse".',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Pagination token to be used for the next list operation.',
    }),
  ),
}).annotate({ description: 'Creative Field List Response' })

export type CreativeFieldsListResponse = Schema.Schema.Type<typeof CreativeFieldsListResponseSchema>

export const CreativeGroupSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Account ID of this creative group. This is a read-only field that can be left blank.',
    }),
  ),
  advertiserId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Advertiser ID of this creative group. This is a required field on insertion.',
    }),
  ),
  advertiserIdDimensionValue: Schema.optionalKey(
    DimensionValueSchema.annotate({
      description:
        'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
    }),
  ),
  groupNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Subgroup of the creative group. Assign your creative groups to a subgroup in order to filter or manage them more easily. This field is required on insertion and is read-only after insertion. Acceptable values are 1 to 2, inclusive.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of this creative group. This is a read-only, auto-generated field.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeGroup".',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of this creative group. This is a required field and must be less than 256 characters long and unique among creative groups of the same advertiser.',
    }),
  ),
  subaccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Subaccount ID of this creative group. This is a read-only field that can be left blank.',
    }),
  ),
}).annotate({ description: 'Contains properties of a creative group.' })

export type CreativeGroup = Schema.Schema.Type<typeof CreativeGroupSchema>

export const CreativeGroupsListResponseSchema = Schema.Struct({
  creativeGroups: Schema.optionalKey(
    Schema.Array(CreativeGroupSchema).annotate({ description: 'Creative group collection.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeGroupsListResponse".',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Pagination token to be used for the next list operation.',
    }),
  ),
}).annotate({ description: 'Creative Group List Response' })

export type CreativeGroupsListResponse = Schema.Schema.Type<typeof CreativeGroupsListResponseSchema>

export const CreativesListResponseSchema = Schema.Struct({
  creatives: Schema.optionalKey(
    Schema.Array(CreativeSchema).annotate({ description: 'Creative collection.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativesListResponse".',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Pagination token to be used for the next list operation.',
    }),
  ),
}).annotate({ description: 'Creative List Response' })

export type CreativesListResponse = Schema.Schema.Type<typeof CreativesListResponseSchema>

export const CustomEventClickAnnotationSchema = Schema.Struct({
  gclid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Google click ID. Use this field to annotate the click associated with the gclid.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEventClickAnnotation".',
    }),
  ),
}).annotate({ description: 'Annotate a click event.' })

export type CustomEventClickAnnotation = Schema.Schema.Type<typeof CustomEventClickAnnotationSchema>

export const CustomEventImpressionAnnotationSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEventImpressionAnnotation".',
    }),
  ),
  pathImpressionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The path impression ID. Use this field to annotate the impression associated with the pathImpressionId.',
    }),
  ),
}).annotate({ description: 'Annotate an impression.' })

export type CustomEventImpressionAnnotation = Schema.Schema.Type<
  typeof CustomEventImpressionAnnotationSchema
>

export const CustomVariableSchema = Schema.Struct({
  index: Schema.optionalKey(
    Schema.String.annotate({ description: 'The index of the custom variable.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customVariable".',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value of the custom variable. The length of string must not exceed 50 characters.',
    }),
  ),
}).annotate({ description: 'Custom variable.' })

export type CustomVariable = Schema.Schema.Type<typeof CustomVariableSchema>

export const DV3IdsSchema = Schema.Struct({
  dvCampaignId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Campaign ID for DV360.' }),
  ),
  dvCreativeId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Creative ID for DV360.' }),
  ),
  dvInsertionOrderId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Insertion Order ID for DV360.' }),
  ),
  dvLineItemId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Line Item ID for DV360.' }),
  ),
  dvSiteId: Schema.optionalKey(Schema.String.annotate({ description: 'Site ID for DV360.' })),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#dV3Ids".',
    }),
  ),
}).annotate({ description: 'DV360 IDs related to the custom event.' })

export type DV3Ids = Schema.Schema.Type<typeof DV3IdsSchema>

export const CustomEventInsertSchema = Schema.Struct({
  cmDimensions: Schema.optionalKey(
    CampaignManagerIdsSchema.annotate({
      description: 'Campaign Manager dimensions associated with the event.',
    }),
  ),
  dv3Dimensions: Schema.optionalKey(
    DV3IdsSchema.annotate({ description: 'DV360 dimensions associated with the event.' }),
  ),
  insertEventType: Schema.optionalKey(
    Schema.Literals(['UNKNOWN', 'IMPRESSION', 'CLICK']).annotate({
      description: 'The type of event to insert.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEventInsert".',
    }),
  ),
  matchId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The match ID field. A match ID is your own first-party identifier that has been synced with Google using the match ID feature in Floodlight. This field is mutually exclusive with mobileDeviceId, and at least one of the two fields is required.',
    }),
  ),
  mobileDeviceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The mobile device ID. This field is mutually exclusive with matchId, and at least one of the two fields is required.',
    }),
  ),
}).annotate({ description: 'Custom event to be inserted.' })

export type CustomEventInsert = Schema.Schema.Type<typeof CustomEventInsertSchema>

export const CustomEventSchema = Schema.Struct({
  annotateClickEvent: Schema.optionalKey(
    CustomEventClickAnnotationSchema.annotate({
      description:
        'Annotate a click event. This field is mutually exclusive with insertEvent and annotateImpressionEvent. This or insertEvent and annotateImpressionEvent is a required field.',
    }),
  ),
  annotateImpressionEvent: Schema.optionalKey(
    CustomEventImpressionAnnotationSchema.annotate({
      description:
        'Annotate an impression. This field is mutually exclusive with insertEvent and annotateClickEvent. This or insertEvent and annotateClickEvent is a required field.',
    }),
  ),
  customVariables: Schema.optionalKey(
    Schema.Array(CustomVariableSchema).annotate({
      description: 'Custom variables associated with the event.',
    }),
  ),
  eventType: Schema.optionalKey(
    Schema.Literals(['UNKNOWN', 'INSERT', 'ANNOTATE']).annotate({
      description:
        'The type of event. If INSERT, the fields in insertEvent need to be populated. If ANNOTATE, the fields in either annotateClickEvent or annotateImpressionEvent need to be populated.',
    }),
  ),
  floodlightConfigurationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Floodlight configuration ID of the advertiser the event is linked to. This is a required field.',
    }),
  ),
  insertEvent: Schema.optionalKey(
    CustomEventInsertSchema.annotate({
      description:
        'Insert custom event. This field is mutually exclusive with annotateClickEvent and annotateImpressionEvent. This or annotateClickEvent and annotateImpressionEvent is a required field.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEvent".',
    }),
  ),
  ordinal: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ordinal of this custom event. This is a required field.',
    }),
  ),
  timestampMicros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The timestamp of this custom event, in Unix epoch micros. This is a required field.',
    }),
  ),
}).annotate({
  description:
    'Experimental feature (no support provided) A custom event represents a third party impression, a third party click, an annotation on a first party impression, or an annotation on a first party click.',
})

export type CustomEvent = Schema.Schema.Type<typeof CustomEventSchema>

export const CustomEventErrorSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'INVALID_ARGUMENT',
      'INTERNAL',
      'PERMISSION_DENIED',
      'NOT_FOUND',
    ]).annotate({ description: 'The error code.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEventError".',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'A description of the error.' }),
  ),
}).annotate({
  description: 'The error code and description for a custom event that failed to insert.',
})

export type CustomEventError = Schema.Schema.Type<typeof CustomEventErrorSchema>

export const CustomEventStatusSchema = Schema.Struct({
  customEvent: Schema.optionalKey(
    CustomEventSchema.annotate({ description: 'The original custom event that was inserted.' }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(CustomEventErrorSchema).annotate({
      description: 'A list of errors related to this custom event.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEventStatus".',
    }),
  ),
}).annotate({
  description: 'The original custom event that was inserted and whether there were any errors.',
})

export type CustomEventStatus = Schema.Schema.Type<typeof CustomEventStatusSchema>

export const CustomEventsBatchInsertRequestSchema = Schema.Struct({
  customEvents: Schema.optionalKey(
    Schema.Array(CustomEventSchema).annotate({
      description: 'The set of custom events to insert.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEventsBatchInsertRequest".',
    }),
  ),
}).annotate({ description: 'Insert Custom Events Request.' })

export type CustomEventsBatchInsertRequest = Schema.Schema.Type<
  typeof CustomEventsBatchInsertRequestSchema
>

export const CustomEventsBatchInsertResponseSchema = Schema.Struct({
  hasFailures: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates that some or all custom events failed to insert.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEventsBatchInsertResponse".',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Array(CustomEventStatusSchema).annotate({
      description:
        'The insert status of each custom event. Statuses are returned in the same order that conversions are inserted.',
    }),
  ),
}).annotate({ description: 'Insert Custom Events Response.' })

export type CustomEventsBatchInsertResponse = Schema.Schema.Type<
  typeof CustomEventsBatchInsertResponseSchema
>

export const CustomRichMediaEventsSchema = Schema.Struct({
  filteredEventIds: Schema.optionalKey(
    Schema.Array(DimensionValueSchema).annotate({
      description:
        'List of custom rich media event IDs. Dimension values must be all of type dfa:richMediaEventTypeIdAndName.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The kind of resource this is, in this case dfareporting#customRichMediaEvents.',
    }),
  ),
}).annotate({ description: 'Represents a Custom Rich Media Events group.' })

export type CustomRichMediaEvents = Schema.Schema.Type<typeof CustomRichMediaEventsSchema>

export const CustomViewabilityMetricConfigurationSchema = Schema.Struct({
  audible: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the video must be audible to count an impression.',
    }),
  ),
  timeMillis: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The time in milliseconds the video must play for the Custom Viewability Metric to count an impression. If both this and timePercent are specified, the earlier of the two will be used.',
    }),
  ),
  timePercent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The percentage of video that must play for the Custom Viewability Metric to count an impression. If both this and timeMillis are specified, the earlier of the two will be used.',
    }),
  ),
  viewabilityPercent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The percentage of video that must be on screen for the Custom Viewability Metric to count an impression.',
    }),
  ),
}).annotate({
  description:
    'The attributes, like playtime and percent onscreen, that define the Custom Viewability Metric.',
})

export type CustomViewabilityMetricConfiguration = Schema.Schema.Type<
  typeof CustomViewabilityMetricConfigurationSchema
>

export const CustomViewabilityMetricSchema = Schema.Struct({
  configuration: Schema.optionalKey(
    CustomViewabilityMetricConfigurationSchema.annotate({
      description: 'Configuration of the custom viewability metric.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the custom viewability metric.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the custom viewability metric.' }),
  ),
}).annotate({ description: 'Custom Viewability Metric' })

export type CustomViewabilityMetric = Schema.Schema.Type<typeof CustomViewabilityMetricSchema>

export const DateRangeSchema = Schema.Struct({
  endDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The kind of resource this is, in this case dfareporting#dateRange.',
    }),
  ),
  relativeDateRange: Schema.optionalKey(
    Schema.Literals([
      'TODAY',
      'YESTERDAY',
      'WEEK_TO_DATE',
      'MONTH_TO_DATE',
      'QUARTER_TO_DATE',
      'YEAR_TO_DATE',
      'PREVIOUS_WEEK',
      'PREVIOUS_MONTH',
      'PREVIOUS_QUARTER',
      'PREVIOUS_YEAR',
      'LAST_7_DAYS',
      'LAST_30_DAYS',
      'LAST_90_DAYS',
      'LAST_365_DAYS',
      'LAST_24_MONTHS',
      'LAST_14_DAYS',
      'LAST_60_DAYS',
    ]).annotate({ description: 'The date range relative to the date of when the report is run.' }),
  ),
  startDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
}).annotate({ description: 'Represents a date range.' })

export type DateRange = Schema.Schema.Type<typeof DateRangeSchema>

export const DfpSettingsSchema = Schema.Struct({
  dfpNetworkCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Ad Manager network code for this directory site.' }),
  ),
  dfpNetworkName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Ad Manager network name for this directory site.' }),
  ),
  programmaticPlacementAccepted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this directory site accepts programmatic placements.',
    }),
  ),
  pubPaidPlacementAccepted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this directory site accepts publisher-paid tags.',
    }),
  ),
  publisherPortalOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this directory site is available only via Publisher Portal.',
    }),
  ),
}).annotate({ description: 'Google Ad Manager Settings' })

export type DfpSettings = Schema.Schema.Type<typeof DfpSettingsSchema>

export const DimensionFilterSchema = Schema.Struct({
  dimensionName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the dimension to filter.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The kind of resource this is, in this case dfareporting#dimensionFilter.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'The value of the dimension to filter.' }),
  ),
}).annotate({ description: 'Represents a dimension filter.' })

export type DimensionFilter = Schema.Schema.Type<typeof DimensionFilterSchema>

export const DimensionValueListSchema = Schema.Struct({
  etag: Schema.optionalKey(
    Schema.String.annotate({ description: 'The eTag of this response for caching purposes.' }),
  ),
  items: Schema.optionalKey(
    Schema.Array(DimensionValueSchema).annotate({
      description: 'The dimension values returned in this response.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The kind of list this is, in this case dfareporting#dimensionValueList.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Continuation token used to page through dimension values. To retrieve the next page of results, set the next request\'s "pageToken" to the value of this field. The page token is only valid for a limited amount of time and should not be persisted.',
    }),
  ),
}).annotate({ description: 'Represents the list of DimensionValue resources.' })

export type DimensionValueList = Schema.Schema.Type<typeof DimensionValueListSchema>

export const DimensionValueRequestSchema = Schema.Struct({
  dimensionName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the dimension for which values should be requested.',
    }),
  ),
  endDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  filters: Schema.optionalKey(
    Schema.Array(DimensionFilterSchema).annotate({
      description: 'The list of filters by which to filter values. The filters are ANDed.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The kind of request this is, in this case dfareporting#dimensionValueRequest .',
    }),
  ),
  startDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
}).annotate({ description: 'Represents a DimensionValuesRequest.' })

export type DimensionValueRequest = Schema.Schema.Type<typeof DimensionValueRequestSchema>

export const DirectorySiteSettingsSchema = Schema.Struct({
  activeViewOptOut: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this directory site has disabled active view creatives.',
    }),
  ),
  dfpSettings: Schema.optionalKey(
    DfpSettingsSchema.annotate({ description: 'Directory site Ad Manager settings.' }),
  ),
  instreamVideoPlacementAccepted: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this site accepts in-stream video ads.' }),
  ),
  interstitialPlacementAccepted: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this site accepts interstitial ads.' }),
  ),
}).annotate({ description: 'Directory Site Settings' })

export type DirectorySiteSettings = Schema.Schema.Type<typeof DirectorySiteSettingsSchema>

export const DirectorySiteSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of this directory site. This is a read-only, auto-generated field.',
    }),
  ),
  idDimensionValue: Schema.optionalKey(
    DimensionValueSchema.annotate({
      description:
        'Dimension value for the ID of this directory site. This is a read-only, auto-generated field.',
    }),
  ),
  inpageTagFormats: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'STANDARD',
        'IFRAME_JAVASCRIPT_INPAGE',
        'INTERNAL_REDIRECT_INPAGE',
        'JAVASCRIPT_INPAGE',
      ]),
    ).annotate({
      description:
        'Tag types for regular placements. Acceptable values are: - "STANDARD" - "IFRAME_JAVASCRIPT_INPAGE" - "INTERNAL_REDIRECT_INPAGE" - "JAVASCRIPT_INPAGE" ',
    }),
  ),
  interstitialTagFormats: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'IFRAME_JAVASCRIPT_INTERSTITIAL',
        'INTERNAL_REDIRECT_INTERSTITIAL',
        'JAVASCRIPT_INTERSTITIAL',
      ]),
    ).annotate({
      description:
        'Tag types for interstitial placements. Acceptable values are: - "IFRAME_JAVASCRIPT_INTERSTITIAL" - "INTERNAL_REDIRECT_INTERSTITIAL" - "JAVASCRIPT_INTERSTITIAL" ',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#directorySite".',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of this directory site.' })),
  settings: Schema.optionalKey(
    DirectorySiteSettingsSchema.annotate({ description: 'Directory site settings.' }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'URL of this directory site.' })),
}).annotate({
  description:
    'DirectorySites contains properties of a website from the Site Directory. Sites need to be added to an account via the Sites resource before they can be assigned to a placement.',
})

export type DirectorySite = Schema.Schema.Type<typeof DirectorySiteSchema>

export const DirectorySitesListResponseSchema = Schema.Struct({
  directorySites: Schema.optionalKey(
    Schema.Array(DirectorySiteSchema).annotate({ description: 'Directory site collection.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#directorySitesListResponse".',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Pagination token to be used for the next list operation.',
    }),
  ),
}).annotate({ description: 'Directory Site List Response' })

export type DirectorySitesListResponse = Schema.Schema.Type<typeof DirectorySitesListResponseSchema>

export const DynamicTargetingKeySchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#dynamicTargetingKey".',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of this dynamic targeting key. This is a required field. Must be less than 256 characters long and cannot contain commas. All characters are converted to lowercase.',
    }),
  ),
  objectId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of the object of this dynamic targeting key. This is a required field.',
    }),
  ),
  objectType: Schema.optionalKey(
    Schema.Literals([
      'OBJECT_ADVERTISER',
      'OBJECT_AD',
      'OBJECT_CREATIVE',
      'OBJECT_PLACEMENT',
    ]).annotate({
      description: 'Type of the object of this dynamic targeting key. This is a required field.',
    }),
  ),
}).annotate({
  description:
    'Contains properties of a dynamic targeting key. Dynamic targeting keys are unique, user-friendly labels, created at the advertiser level in DCM, that can be assigned to ads, creatives, and placements and used for targeting with Studio dynamic creatives. Use these labels instead of numeric Campaign Manager IDs (such as placement IDs) to save time and avoid errors in your dynamic feeds.',
})

export type DynamicTargetingKey = Schema.Schema.Type<typeof DynamicTargetingKeySchema>

export const DynamicTargetingKeysListResponseSchema = Schema.Struct({
  dynamicTargetingKeys: Schema.optionalKey(
    Schema.Array(DynamicTargetingKeySchema).annotate({
      description: 'Dynamic targeting key collection.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#dynamicTargetingKeysListResponse".',
    }),
  ),
}).annotate({ description: 'Dynamic Targeting Key List Response' })

export type DynamicTargetingKeysListResponse = Schema.Schema.Type<
  typeof DynamicTargetingKeysListResponseSchema
>

export const EventTagSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Account ID of this event tag. This is a read-only field that can be left blank.',
    }),
  ),
  advertiserId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Advertiser ID of this event tag. This field or the campaignId field is required on insertion.',
    }),
  ),
  advertiserIdDimensionValue: Schema.optionalKey(
    DimensionValueSchema.annotate({
      description:
        'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
    }),
  ),
  campaignId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Campaign ID of this event tag. This field or the advertiserId field is required on insertion.',
    }),
  ),
  campaignIdDimensionValue: Schema.optionalKey(
    DimensionValueSchema.annotate({
      description:
        'Dimension value for the ID of the campaign. This is a read-only, auto-generated field.',
    }),
  ),
  enabledByDefault: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether this event tag should be automatically enabled for all of the advertiser's campaigns and ads.",
    }),
  ),
  excludeFromAdxRequests: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to remove this event tag from ads that are trafficked through Display & Video 360 to Ad Exchange. This may be useful if the event tag uses a pixel that is unapproved for Ad Exchange bids on one or more networks, such as the Google Display Network.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of this event tag. This is a read-only, auto-generated field.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#eventTag".',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of this event tag. This is a required field and must be less than 256 characters long.',
    }),
  ),
  siteFilterType: Schema.optionalKey(
    Schema.Literals(['WHITELIST', 'BLACKLIST']).annotate({
      description:
        'Site filter type for this event tag. If no type is specified then the event tag will be applied to all sites.',
    }),
  ),
  siteIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Filter list of site IDs associated with this event tag. The siteFilterType determines whether this is a allowlist or blocklist filter.',
    }),
  ),
  sslCompliant: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this tag is SSL-compliant or not. This is a read-only field.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['ENABLED', 'DISABLED']).annotate({
      description:
        'Status of this event tag. Must be ENABLED for this event tag to fire. This is a required field.',
    }),
  ),
  subaccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Subaccount ID of this event tag. This is a read-only field that can be left blank.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'IMPRESSION_IMAGE_EVENT_TAG',
      'IMPRESSION_JAVASCRIPT_EVENT_TAG',
      'CLICK_THROUGH_EVENT_TAG',
    ]).annotate({
      description:
        'Event tag type. Can be used to specify whether to use a third-party pixel, a third-party JavaScript URL, or a third-party click-through URL for either impression or click tracking. This is a required field.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Payload URL for this event tag. The URL on a click-through event tag should have a landing page URL appended to the end of it. This field is required on insertion.',
    }),
  ),
  urlEscapeLevels: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of times the landing page URL should be URL-escaped before being appended to the click-through event tag URL. Only applies to click-through event tags as specified by the event tag type.',
    }),
  ),
}).annotate({ description: 'Contains properties of an event tag.' })

export type EventTag = Schema.Schema.Type<typeof EventTagSchema>

export const EventTagsListResponseSchema = Schema.Struct({
  eventTags: Schema.optionalKey(
    Schema.Array(EventTagSchema).annotate({ description: 'Event tag collection.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#eventTagsListResponse".',
    }),
  ),
}).annotate({ description: 'Event Tag List Response' })

export type EventTagsListResponse = Schema.Schema.Type<typeof EventTagsListResponseSchema>

export const FileSchema = Schema.Struct({
  dateRange: Schema.optionalKey(
    DateRangeSchema.annotate({
      description:
        'The date range for which the file has report data. The date range will always be the absolute date range for which the report is run.',
    }),
  ),
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  fileName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The filename of the file.' }),
  ),
  format: Schema.optionalKey(
    Schema.Literals(['CSV', 'EXCEL']).annotate({
      description: 'The output format of the report. Only available once the file is available.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique ID of this report file.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#file".',
    }),
  ),
  lastModifiedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp in milliseconds since epoch when this file was last modified.',
    }),
  ),
  reportId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the report this file was generated from.' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['PROCESSING', 'REPORT_AVAILABLE', 'FAILED', 'CANCELLED']).annotate({
      description: 'The status of the report file.',
    }),
  ),
  urls: Schema.optionalKey(
    Schema.Struct({
      apiUrl: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The URL for downloading the report data through the API.',
        }),
      ),
      browserUrl: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The URL for downloading the report data through a browser.',
        }),
      ),
    }).annotate({ description: 'The URLs where the completed report file can be downloaded.' }),
  ),
}).annotate({
  description:
    'Represents a File resource. A file contains the metadata for a report run. It shows the status of the run and holds the URLs to the generated report data if the run is finished and the status is "REPORT_AVAILABLE".',
})

export type File = Schema.Schema.Type<typeof FileSchema>

export const FileListSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  items: Schema.optionalKey(
    Schema.Array(FileSchema).annotate({ description: 'The files returned in this response.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#fileList".',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Continuation token used to page through files. To retrieve the next page of results, set the next request\'s "pageToken" to the value of this field. The page token is only valid for a limited amount of time and should not be persisted.',
    }),
  ),
}).annotate({ description: 'List of files for a report.' })

export type FileList = Schema.Schema.Type<typeof FileListSchema>

export const FlightSchema = Schema.Struct({
  endDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  rateOrCost: Schema.optionalKey(
    Schema.String.annotate({ description: 'Rate or cost of this flight.' }),
  ),
  startDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  units: Schema.optionalKey(Schema.String.annotate({ description: 'Units of this flight.' })),
}).annotate({ description: 'Flight' })

export type Flight = Schema.Schema.Type<typeof FlightSchema>

export const FloodlightActivitiesGenerateTagResponseSchema = Schema.Struct({
  floodlightActivityTag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Generated tag for this Floodlight activity. For global site tags, this is the event snippet.',
    }),
  ),
  globalSiteTagGlobalSnippet: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The global snippet section of a global site tag. The global site tag sets new cookies on your domain, which will store a unique identifier for a user or the ad click that brought the user to your site. Learn more.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightActivitiesGenerateTagResponse".',
    }),
  ),
}).annotate({ description: 'Floodlight Activity GenerateTag Response' })

export type FloodlightActivitiesGenerateTagResponse = Schema.Schema.Type<
  typeof FloodlightActivitiesGenerateTagResponseSchema
>

export const FloodlightActivityDynamicTagSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of this dynamic tag. This is a read-only, auto-generated field.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of this tag.' })),
  tag: Schema.optionalKey(Schema.String.annotate({ description: 'Tag code.' })),
}).annotate({ description: 'Dynamic Tag' })

export type FloodlightActivityDynamicTag = Schema.Schema.Type<
  typeof FloodlightActivityDynamicTagSchema
>

export const FloodlightActivityPublisherDynamicTagSchema = Schema.Struct({
  clickThrough: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this tag is applicable only for click-throughs.',
    }),
  ),
  directorySiteId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Directory site ID of this dynamic tag. This is a write-only field that can be used as an alternative to the siteId field. When this resource is retrieved, only the siteId field will be populated.',
    }),
  ),
  dynamicTag: Schema.optionalKey(
    FloodlightActivityDynamicTagSchema.annotate({ description: 'Dynamic floodlight tag.' }),
  ),
  siteId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Site ID of this dynamic tag.' }),
  ),
  siteIdDimensionValue: Schema.optionalKey(
    DimensionValueSchema.annotate({
      description:
        'Dimension value for the ID of the site. This is a read-only, auto-generated field.',
    }),
  ),
  viewThrough: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this tag is applicable only for view-throughs.',
    }),
  ),
}).annotate({ description: 'Publisher Dynamic Tag' })

export type FloodlightActivityPublisherDynamicTag = Schema.Schema.Type<
  typeof FloodlightActivityPublisherDynamicTagSchema
>

export const FloodlightActivitySchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Account ID of this floodlight activity. This is a read-only field that can be left blank.',
    }),
  ),
  advertiserId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Advertiser ID of this floodlight activity. If this field is left blank, the value will be copied over either from the activity group's advertiser or the existing activity's advertiser.",
    }),
  ),
  advertiserIdDimensionValue: Schema.optionalKey(
    DimensionValueSchema.annotate({
      description:
        'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
    }),
  ),
  attributionEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the activity is enabled for attribution.' }),
  ),
  cacheBustingType: Schema.optionalKey(
    Schema.Literals(['JAVASCRIPT', 'ACTIVE_SERVER_PAGE', 'JSP', 'PHP', 'COLD_FUSION']).annotate({
      description:
        'Code type used for cache busting in the generated tag. Applicable only when floodlightActivityGroupType is COUNTER and countingMethod is STANDARD_COUNTING or UNIQUE_COUNTING.',
    }),
  ),
  countingMethod: Schema.optionalKey(
    Schema.Literals([
      'STANDARD_COUNTING',
      'UNIQUE_COUNTING',
      'SESSION_COUNTING',
      'TRANSACTIONS_COUNTING',
      'ITEMS_SOLD_COUNTING',
    ]).annotate({
      description:
        'Counting method for conversions for this floodlight activity. This is a required field.',
    }),
  ),
  defaultTags: Schema.optionalKey(
    Schema.Array(FloodlightActivityDynamicTagSchema).annotate({
      description: 'Dynamic floodlight tags.',
    }),
  ),
  expectedUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URL where this tag will be deployed. If specified, must be less than 256 characters long.',
    }),
  ),
  floodlightActivityGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Floodlight activity group ID of this floodlight activity. This is a required field.',
    }),
  ),
  floodlightActivityGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the associated floodlight activity group. This is a read-only field.',
    }),
  ),
  floodlightActivityGroupTagString: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Tag string of the associated floodlight activity group. This is a read-only field.',
    }),
  ),
  floodlightActivityGroupType: Schema.optionalKey(
    Schema.Literals(['COUNTER', 'SALE']).annotate({
      description: 'Type of the associated floodlight activity group. This is a read-only field.',
    }),
  ),
  floodlightConfigurationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Floodlight configuration ID of this floodlight activity. If this field is left blank, the value will be copied over either from the activity group's floodlight configuration or from the existing activity's floodlight configuration.",
    }),
  ),
  floodlightConfigurationIdDimensionValue: Schema.optionalKey(
    DimensionValueSchema.annotate({
      description:
        'Dimension value for the ID of the floodlight configuration. This is a read-only, auto-generated field.',
    }),
  ),
  floodlightTagType: Schema.optionalKey(
    Schema.Literals(['IFRAME', 'IMAGE', 'GLOBAL_SITE_TAG']).annotate({
      description:
        'The type of Floodlight tag this activity will generate. This is a required field.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of this floodlight activity. This is a read-only, auto-generated field.',
    }),
  ),
  idDimensionValue: Schema.optionalKey(
    DimensionValueSchema.annotate({
      description:
        'Dimension value for the ID of this floodlight activity. This is a read-only, auto-generated field.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightActivity".',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of this floodlight activity. This is a required field. Must be less than 129 characters long and cannot contain quotes.',
    }),
  ),
  notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'General notes or implementation instructions for the tag.',
    }),
  ),
  publisherTags: Schema.optionalKey(
    Schema.Array(FloodlightActivityPublisherDynamicTagSchema).annotate({
      description: 'Publisher dynamic floodlight tags.',
    }),
  ),
  secure: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this tag should use SSL.' }),
  ),
  sslCompliant: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the floodlight activity is SSL-compliant. This is a read-only field, its value detected by the system from the floodlight tags.',
    }),
  ),
  sslRequired: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this floodlight activity must be SSL-compliant.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['ACTIVE', 'ARCHIVED_AND_DISABLED', 'ARCHIVED', 'DISABLED_POLICY']).annotate({
      description:
        'The status of the activity. This can only be set to ACTIVE or ARCHIVED_AND_DISABLED. The ARCHIVED status is no longer supported and cannot be set for Floodlight activities. The DISABLED_POLICY status indicates that a Floodlight activity is violating Google policy. Contact your account manager for more information.',
    }),
  ),
  subaccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Subaccount ID of this floodlight activity. This is a read-only field that can be left blank.',
    }),
  ),
  tagFormat: Schema.optionalKey(
    Schema.Literals(['HTML', 'XHTML']).annotate({
      description:
        'Tag format type for the floodlight activity. If left blank, the tag format will default to HTML.',
    }),
  ),
  tagString: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Value of the cat= parameter in the floodlight tag, which the ad servers use to identify the activity. This is optional: if empty, a new tag string will be generated for you. This string must be 1 to 8 characters long, with valid characters being a-z0-9[ _ ]. This tag string must also be unique among activities of the same activity group. This field is read-only after insertion.',
    }),
  ),
  userDefinedVariableTypes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
      ]),
    ).annotate({
      description:
        'List of the user-defined variables used by this conversion tag. These map to the "u[1-100]=" in the tags. Each of these can have a user defined type. Acceptable values are U1 to U100, inclusive. ',
    }),
  ),
}).annotate({ description: 'Contains properties of a Floodlight activity.' })

export type FloodlightActivity = Schema.Schema.Type<typeof FloodlightActivitySchema>

export const FloodlightActivitiesListResponseSchema = Schema.Struct({
  floodlightActivities: Schema.optionalKey(
    Schema.Array(FloodlightActivitySchema).annotate({
      description: 'Floodlight activity collection.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightActivitiesListResponse".',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Pagination token to be used for the next list operation.',
    }),
  ),
}).annotate({ description: 'Floodlight Activity List Response' })

export type FloodlightActivitiesListResponse = Schema.Schema.Type<
  typeof FloodlightActivitiesListResponseSchema
>

export const FloodlightActivityGroupSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Account ID of this floodlight activity group. This is a read-only field that can be left blank.',
    }),
  ),
  advertiserId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Advertiser ID of this floodlight activity group. If this field is left blank, the value will be copied over either from the floodlight configuration's advertiser or from the existing activity group's advertiser.",
    }),
  ),
  advertiserIdDimensionValue: Schema.optionalKey(
    DimensionValueSchema.annotate({
      description:
        'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
    }),
  ),
  floodlightConfigurationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Floodlight configuration ID of this floodlight activity group. This is a required field.',
    }),
  ),
  floodlightConfigurationIdDimensionValue: Schema.optionalKey(
    DimensionValueSchema.annotate({
      description:
        'Dimension value for the ID of the floodlight configuration. This is a read-only, auto-generated field.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of this floodlight activity group. This is a read-only, auto-generated field.',
    }),
  ),
  idDimensionValue: Schema.optionalKey(
    DimensionValueSchema.annotate({
      description:
        'Dimension value for the ID of this floodlight activity group. This is a read-only, auto-generated field.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightActivityGroup".',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of this floodlight activity group. This is a required field. Must be less than 65 characters long and cannot contain quotes.',
    }),
  ),
  subaccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Subaccount ID of this floodlight activity group. This is a read-only field that can be left blank.',
    }),
  ),
  tagString: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Value of the type= parameter in the floodlight tag, which the ad servers use to identify the activity group that the activity belongs to. This is optional: if empty, a new tag string will be generated for you. This string must be 1 to 8 characters long, with valid characters being a-z0-9[ _ ]. This tag string must also be unique among activity groups of the same floodlight configuration. This field is read-only after insertion.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['COUNTER', 'SALE']).annotate({
      description:
        'Type of the floodlight activity group. This is a required field that is read-only after insertion.',
    }),
  ),
}).annotate({ description: 'Contains properties of a Floodlight activity group.' })

export type FloodlightActivityGroup = Schema.Schema.Type<typeof FloodlightActivityGroupSchema>

export const FloodlightActivityGroupsListResponseSchema = Schema.Struct({
  floodlightActivityGroups: Schema.optionalKey(
    Schema.Array(FloodlightActivityGroupSchema).annotate({
      description: 'Floodlight activity group collection.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightActivityGroupsListResponse".',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Pagination token to be used for the next list operation.',
    }),
  ),
}).annotate({ description: 'Floodlight Activity Group List Response' })

export type FloodlightActivityGroupsListResponse = Schema.Schema.Type<
  typeof FloodlightActivityGroupsListResponseSchema
>

export const OmnitureSettingsSchema = Schema.Struct({
  omnitureCostDataEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether placement cost data will be sent to Omniture. This property can be enabled only if omnitureIntegrationEnabled is true.',
    }),
  ),
  omnitureIntegrationEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether Omniture integration is enabled. This property can be enabled only when the "Advanced Ad Serving" account setting is enabled.',
    }),
  ),
}).annotate({ description: 'Omniture Integration Settings.' })

export type OmnitureSettings = Schema.Schema.Type<typeof OmnitureSettingsSchema>

export const TagSettingsSchema = Schema.Struct({
  dynamicTagEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether dynamic floodlight tags are enabled.' }),
  ),
  imageTagEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether image tags are enabled.' }),
  ),
}).annotate({ description: 'Dynamic and Image Tag Settings.' })

export type TagSettings = Schema.Schema.Type<typeof TagSettingsSchema>

export const ThirdPartyAuthenticationTokenSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the third-party authentication token.' }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Value of the third-party authentication token. This is a read-only, auto-generated field.',
    }),
  ),
}).annotate({ description: 'Third Party Authentication Token' })

export type ThirdPartyAuthenticationToken = Schema.Schema.Type<
  typeof ThirdPartyAuthenticationTokenSchema
>

export const UserDefinedVariableConfigurationSchema = Schema.Struct({
  dataType: Schema.optionalKey(
    Schema.Literals(['STRING', 'NUMBER']).annotate({
      description: 'Data type for the variable. This is a required field.',
    }),
  ),
  reportName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'User-friendly name for the variable which will appear in reports. This is a required field, must be less than 64 characters long, and cannot contain the following characters: ""<>".',
    }),
  ),
  variableType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Variable name in the tag. This is a required field.' }),
  ),
}).annotate({ description: 'User Defined Variable configuration.' })

export type UserDefinedVariableConfiguration = Schema.Schema.Type<
  typeof UserDefinedVariableConfigurationSchema
>

export const FloodlightConfigurationSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Account ID of this floodlight configuration. This is a read-only field that can be left blank.',
    }),
  ),
  advertiserId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Advertiser ID of the parent advertiser of this floodlight configuration.',
    }),
  ),
  advertiserIdDimensionValue: Schema.optionalKey(
    DimensionValueSchema.annotate({
      description:
        'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
    }),
  ),
  analyticsDataSharingEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether advertiser data is shared with Google Analytics.',
    }),
  ),
  customViewabilityMetric: Schema.optionalKey(
    CustomViewabilityMetricSchema.annotate({
      description: 'Custom Viewability metric for the floodlight configuration.',
    }),
  ),
  exposureToConversionEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the exposure-to-conversion report is enabled. This report shows detailed pathway information on up to 10 of the most recent ad exposures seen by a user before converting.',
    }),
  ),
  firstDayOfWeek: Schema.optionalKey(
    Schema.Literals(['MONDAY', 'SUNDAY']).annotate({
      description:
        'Day that will be counted as the first day of the week in reports. This is a required field.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of this floodlight configuration. This is a read-only, auto-generated field.',
    }),
  ),
  idDimensionValue: Schema.optionalKey(
    DimensionValueSchema.annotate({
      description:
        'Dimension value for the ID of this floodlight configuration. This is a read-only, auto-generated field.',
    }),
  ),
  inAppAttributionTrackingEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether in-app attribution tracking is enabled.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightConfiguration".',
    }),
  ),
  lookbackConfiguration: Schema.optionalKey(
    LookbackConfigurationSchema.annotate({
      description: 'Lookback window settings for this floodlight configuration.',
    }),
  ),
  naturalSearchConversionAttributionOption: Schema.optionalKey(
    Schema.Literals([
      'EXCLUDE_NATURAL_SEARCH_CONVERSION_ATTRIBUTION',
      'INCLUDE_NATURAL_SEARCH_CONVERSION_ATTRIBUTION',
      'INCLUDE_NATURAL_SEARCH_TIERED_CONVERSION_ATTRIBUTION',
    ]).annotate({ description: 'Types of attribution options for natural search conversions.' }),
  ),
  omnitureSettings: Schema.optionalKey(
    OmnitureSettingsSchema.annotate({
      description: 'Settings for Campaign Manager Omniture integration.',
    }),
  ),
  subaccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Subaccount ID of this floodlight configuration. This is a read-only field that can be left blank.',
    }),
  ),
  tagSettings: Schema.optionalKey(
    TagSettingsSchema.annotate({
      description: 'Configuration settings for dynamic and image floodlight tags.',
    }),
  ),
  thirdPartyAuthenticationTokens: Schema.optionalKey(
    Schema.Array(ThirdPartyAuthenticationTokenSchema).annotate({
      description: 'List of third-party authentication tokens enabled for this configuration.',
    }),
  ),
  userDefinedVariableConfigurations: Schema.optionalKey(
    Schema.Array(UserDefinedVariableConfigurationSchema).annotate({
      description: 'List of user defined variables enabled for this configuration.',
    }),
  ),
}).annotate({ description: 'Contains properties of a Floodlight configuration.' })

export type FloodlightConfiguration = Schema.Schema.Type<typeof FloodlightConfigurationSchema>

export const FloodlightConfigurationsListResponseSchema = Schema.Struct({
  floodlightConfigurations: Schema.optionalKey(
    Schema.Array(FloodlightConfigurationSchema).annotate({
      description: 'Floodlight configuration collection.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightConfigurationsListResponse".',
    }),
  ),
}).annotate({ description: 'Floodlight Configuration List Response' })

export type FloodlightConfigurationsListResponse = Schema.Schema.Type<
  typeof FloodlightConfigurationsListResponseSchema
>

export const PricingSchema = Schema.Struct({
  capCostType: Schema.optionalKey(
    Schema.Literals([
      'PLANNING_PLACEMENT_CAP_COST_TYPE_NONE',
      'PLANNING_PLACEMENT_CAP_COST_TYPE_MONTHLY',
      'PLANNING_PLACEMENT_CAP_COST_TYPE_CUMULATIVE',
    ]).annotate({ description: 'Cap cost type of this inventory item.' }),
  ),
  endDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  flights: Schema.optionalKey(
    Schema.Array(FlightSchema).annotate({
      description:
        'Flights of this inventory item. A flight (a.k.a. pricing period) represents the inventory item pricing information for a specific period of time.',
    }),
  ),
  groupType: Schema.optionalKey(
    Schema.Literals([
      'PLANNING_PLACEMENT_GROUP_TYPE_PACKAGE',
      'PLANNING_PLACEMENT_GROUP_TYPE_ROADBLOCK',
    ]).annotate({
      description:
        'Group type of this inventory item if it represents a placement group. Is null otherwise. There are two type of placement groups: PLANNING_PLACEMENT_GROUP_TYPE_PACKAGE is a simple group of inventory items that acts as a single pricing point for a group of tags. PLANNING_PLACEMENT_GROUP_TYPE_ROADBLOCK is a group of inventory items that not only acts as a single pricing point, but also assumes that all the tags in it will be served at the same time. A roadblock requires one of its assigned inventory items to be marked as primary.',
    }),
  ),
  pricingType: Schema.optionalKey(
    Schema.Literals([
      'PLANNING_PLACEMENT_PRICING_TYPE_IMPRESSIONS',
      'PLANNING_PLACEMENT_PRICING_TYPE_CPM',
      'PLANNING_PLACEMENT_PRICING_TYPE_CLICKS',
      'PLANNING_PLACEMENT_PRICING_TYPE_CPC',
      'PLANNING_PLACEMENT_PRICING_TYPE_CPA',
      'PLANNING_PLACEMENT_PRICING_TYPE_FLAT_RATE_IMPRESSIONS',
      'PLANNING_PLACEMENT_PRICING_TYPE_FLAT_RATE_CLICKS',
      'PLANNING_PLACEMENT_PRICING_TYPE_CPM_ACTIVEVIEW',
    ]).annotate({ description: 'Pricing type of this inventory item.' }),
  ),
  startDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
}).annotate({ description: 'Pricing Information' })

export type Pricing = Schema.Schema.Type<typeof PricingSchema>

export const InventoryItemSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Account ID of this inventory item.' }),
  ),
  adSlots: Schema.optionalKey(
    Schema.Array(AdSlotSchema).annotate({
      description:
        'Ad slots of this inventory item. If this inventory item represents a standalone placement, there will be exactly one ad slot. If this inventory item represents a placement group, there will be more than one ad slot, each representing one child placement in that placement group.',
    }),
  ),
  advertiserId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Advertiser ID of this inventory item.' }),
  ),
  contentCategoryId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Content category ID of this inventory item.' }),
  ),
  estimatedClickThroughRate: Schema.optionalKey(
    Schema.String.annotate({ description: 'Estimated click-through rate of this inventory item.' }),
  ),
  estimatedConversionRate: Schema.optionalKey(
    Schema.String.annotate({ description: 'Estimated conversion rate of this inventory item.' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'ID of this inventory item.' })),
  inPlan: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this inventory item is in plan.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#inventoryItem".',
    }),
  ),
  lastModifiedInfo: Schema.optionalKey(
    LastModifiedInfoSchema.annotate({
      description: 'Information about the most recent modification of this inventory item.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of this inventory item. For standalone inventory items, this is the same name as that of its only ad slot. For group inventory items, this can differ from the name of any of its ad slots.',
    }),
  ),
  negotiationChannelId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Negotiation channel ID of this inventory item.' }),
  ),
  orderId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Order ID of this inventory item.' }),
  ),
  placementStrategyId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Placement strategy ID of this inventory item.' }),
  ),
  pricing: Schema.optionalKey(
    PricingSchema.annotate({ description: 'Pricing of this inventory item.' }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Project ID of this inventory item.' }),
  ),
  rfpId: Schema.optionalKey(
    Schema.String.annotate({ description: 'RFP ID of this inventory item.' }),
  ),
  siteId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of the site this inventory item is associated with.',
    }),
  ),
  subaccountId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Subaccount ID of this inventory item.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['PLANNING_PLACEMENT_TYPE_REGULAR', 'PLANNING_PLACEMENT_TYPE_CREDIT']).annotate(
      { description: 'Type of inventory item.' },
    ),
  ),
}).annotate({ description: 'Represents a buy from the Planning inventory store.' })

export type InventoryItem = Schema.Schema.Type<typeof InventoryItemSchema>

export const InventoryItemsListResponseSchema = Schema.Struct({
  inventoryItems: Schema.optionalKey(
    Schema.Array(InventoryItemSchema).annotate({ description: 'Inventory item collection' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#inventoryItemsListResponse".',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Pagination token to be used for the next list operation.',
    }),
  ),
}).annotate({ description: 'Inventory item List Response' })

export type InventoryItemsListResponse = Schema.Schema.Type<typeof InventoryItemsListResponseSchema>

export const LanguagesListResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#languagesListResponse".',
    }),
  ),
  languages: Schema.optionalKey(
    Schema.Array(LanguageSchema).annotate({ description: 'Language collection.' }),
  ),
}).annotate({ description: 'Language List Response' })

export type LanguagesListResponse = Schema.Schema.Type<typeof LanguagesListResponseSchema>

export const ListPopulationTermSchema = Schema.Struct({
  contains: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Will be true if the term should check if the user is in the list and false if the term should check if the user is not in the list. This field is only relevant when type is set to LIST_MEMBERSHIP_TERM. False by default.',
    }),
  ),
  negation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to negate the comparison result of this term during rule evaluation. This field is only relevant when type is left unset or set to CUSTOM_VARIABLE_TERM or REFERRER_TERM.',
    }),
  ),
  operator: Schema.optionalKey(
    Schema.Literals([
      'NUM_EQUALS',
      'NUM_LESS_THAN',
      'NUM_LESS_THAN_EQUAL',
      'NUM_GREATER_THAN',
      'NUM_GREATER_THAN_EQUAL',
      'STRING_EQUALS',
      'STRING_CONTAINS',
    ]).annotate({
      description:
        'Comparison operator of this term. This field is only relevant when type is left unset or set to CUSTOM_VARIABLE_TERM or REFERRER_TERM.',
    }),
  ),
  remarketingListId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of the list in question. This field is only relevant when type is set to LIST_MEMBERSHIP_TERM.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['CUSTOM_VARIABLE_TERM', 'LIST_MEMBERSHIP_TERM', 'REFERRER_TERM']).annotate({
      description:
        'List population term type determines the applicable fields in this object. If left unset or set to CUSTOM_VARIABLE_TERM, then variableName, variableFriendlyName, operator, value, and negation are applicable. If set to LIST_MEMBERSHIP_TERM then remarketingListId and contains are applicable. If set to REFERRER_TERM then operator, value, and negation are applicable.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Literal to compare the variable to. This field is only relevant when type is left unset or set to CUSTOM_VARIABLE_TERM or REFERRER_TERM.',
    }),
  ),
  variableFriendlyName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Friendly name of this term's variable. This is a read-only, auto-generated field. This field is only relevant when type is left unset or set to CUSTOM_VARIABLE_TERM.",
    }),
  ),
  variableName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the variable (U1, U2, etc.) being compared in this term. This field is only relevant when type is set to null, CUSTOM_VARIABLE_TERM or REFERRER_TERM.',
    }),
  ),
}).annotate({ description: 'Remarketing List Population Rule Term.' })

export type ListPopulationTerm = Schema.Schema.Type<typeof ListPopulationTermSchema>

export const ListPopulationClauseSchema = Schema.Struct({
  terms: Schema.optionalKey(
    Schema.Array(ListPopulationTermSchema).annotate({
      description:
        'Terms of this list population clause. Each clause is made up of list population terms representing constraints and are joined by ORs.',
    }),
  ),
}).annotate({
  description:
    'A group clause made up of list population terms representing constraints joined by ORs.',
})

export type ListPopulationClause = Schema.Schema.Type<typeof ListPopulationClauseSchema>

export const ListPopulationRuleSchema = Schema.Struct({
  floodlightActivityId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Floodlight activity ID associated with this rule. This field can be left blank.',
    }),
  ),
  floodlightActivityName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of floodlight activity associated with this rule. This is a read-only, auto-generated field.',
    }),
  ),
  listPopulationClauses: Schema.optionalKey(
    Schema.Array(ListPopulationClauseSchema).annotate({
      description:
        'Clauses that make up this list population rule. Clauses are joined by ANDs, and the clauses themselves are made up of list population terms which are joined by ORs.',
    }),
  ),
}).annotate({ description: 'Remarketing List Population Rule.' })

export type ListPopulationRule = Schema.Schema.Type<typeof ListPopulationRuleSchema>

export const MetrosListResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#metrosListResponse".',
    }),
  ),
  metros: Schema.optionalKey(
    Schema.Array(MetroSchema).annotate({ description: 'Metro collection.' }),
  ),
}).annotate({ description: 'Metro List Response' })

export type MetrosListResponse = Schema.Schema.Type<typeof MetrosListResponseSchema>

export const MobileAppsListResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#mobileAppsListResponse".',
    }),
  ),
  mobileApps: Schema.optionalKey(
    Schema.Array(MobileAppSchema).annotate({ description: 'Mobile apps collection.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Pagination token to be used for the next list operation.',
    }),
  ),
}).annotate({ description: 'Mobile app List Response' })

export type MobileAppsListResponse = Schema.Schema.Type<typeof MobileAppsListResponseSchema>

export const MobileCarriersListResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#mobileCarriersListResponse".',
    }),
  ),
  mobileCarriers: Schema.optionalKey(
    Schema.Array(MobileCarrierSchema).annotate({ description: 'Mobile carrier collection.' }),
  ),
}).annotate({ description: 'Mobile Carrier List Response' })

export type MobileCarriersListResponse = Schema.Schema.Type<typeof MobileCarriersListResponseSchema>

export const OperatingSystemVersionsListResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#operatingSystemVersionsListResponse".',
    }),
  ),
  operatingSystemVersions: Schema.optionalKey(
    Schema.Array(OperatingSystemVersionSchema).annotate({
      description: 'Operating system version collection.',
    }),
  ),
}).annotate({ description: 'Operating System Version List Response' })

export type OperatingSystemVersionsListResponse = Schema.Schema.Type<
  typeof OperatingSystemVersionsListResponseSchema
>

export const OperatingSystemsListResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#operatingSystemsListResponse".',
    }),
  ),
  operatingSystems: Schema.optionalKey(
    Schema.Array(OperatingSystemSchema).annotate({ description: 'Operating system collection.' }),
  ),
}).annotate({ description: 'Operating System List Response' })

export type OperatingSystemsListResponse = Schema.Schema.Type<
  typeof OperatingSystemsListResponseSchema
>

export const OrderContactSchema = Schema.Struct({
  contactInfo: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Free-form information about this contact. It could be any information related to this contact in addition to type, title, name, and signature user profile ID.',
    }),
  ),
  contactName: Schema.optionalKey(Schema.String.annotate({ description: 'Name of this contact.' })),
  contactTitle: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title of this contact.' }),
  ),
  contactType: Schema.optionalKey(
    Schema.Literals([
      'PLANNING_ORDER_CONTACT_BUYER_CONTACT',
      'PLANNING_ORDER_CONTACT_BUYER_BILLING_CONTACT',
      'PLANNING_ORDER_CONTACT_SELLER_CONTACT',
    ]).annotate({ description: 'Type of this contact.' }),
  ),
  signatureUserProfileId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of the user profile containing the signature that will be embedded into order documents.',
    }),
  ),
}).annotate({ description: 'Contact of an order.' })

export type OrderContact = Schema.Schema.Type<typeof OrderContactSchema>

export const OrderSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Account ID of this order.' }),
  ),
  advertiserId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Advertiser ID of this order.' }),
  ),
  approverUserProfileIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'IDs for users that have to approve documents created for this order.',
    }),
  ),
  buyerInvoiceId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Buyer invoice ID associated with this order.' }),
  ),
  buyerOrganizationName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the buyer organization.' }),
  ),
  comments: Schema.optionalKey(Schema.String.annotate({ description: 'Comments in this order.' })),
  contacts: Schema.optionalKey(
    Schema.Array(OrderContactSchema).annotate({ description: 'Contacts for this order.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of this order. This is a read-only, auto-generated field.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#order".',
    }),
  ),
  lastModifiedInfo: Schema.optionalKey(
    LastModifiedInfoSchema.annotate({
      description: 'Information about the most recent modification of this order.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of this order.' })),
  notes: Schema.optionalKey(Schema.String.annotate({ description: 'Notes of this order.' })),
  planningTermId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of the terms and conditions template used in this order.',
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Project ID of this order.' }),
  ),
  sellerOrderId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Seller order ID associated with this order.' }),
  ),
  sellerOrganizationName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the seller organization.' }),
  ),
  siteId: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Site IDs this order is associated with.',
    }),
  ),
  siteNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Free-form site names this order is associated with.',
    }),
  ),
  subaccountId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Subaccount ID of this order.' }),
  ),
  termsAndConditions: Schema.optionalKey(
    Schema.String.annotate({ description: 'Terms and conditions of this order.' }),
  ),
}).annotate({ description: 'Describes properties of a Planning order.' })

export type Order = Schema.Schema.Type<typeof OrderSchema>

export const OrderDocumentSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Account ID of this order document.' }),
  ),
  advertiserId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Advertiser ID of this order document.' }),
  ),
  amendedOrderDocumentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The amended order document ID of this order document. An order document can be created by optionally amending another order document so that the change history can be preserved.',
    }),
  ),
  approvedByUserProfileIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'IDs of users who have approved this order document.',
    }),
  ),
  cancelled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this order document is cancelled.' }),
  ),
  createdInfo: Schema.optionalKey(
    LastModifiedInfoSchema.annotate({
      description: 'Information about the creation of this order document.',
    }),
  ),
  effectiveDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'ID of this order document.' })),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#orderDocument".',
    }),
  ),
  lastSentRecipients: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of email addresses that received the last sent document.',
    }),
  ),
  lastSentTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  orderId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of the order from which this order document is created.',
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Project ID of this order document.' }),
  ),
  signed: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this order document has been signed.' }),
  ),
  subaccountId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Subaccount ID of this order document.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title of this order document.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'PLANNING_ORDER_TYPE_INSERTION_ORDER',
      'PLANNING_ORDER_TYPE_CHANGE_ORDER',
    ]).annotate({ description: 'Type of this order document' }),
  ),
}).annotate({ description: 'Contains properties of a Planning order document.' })

export type OrderDocument = Schema.Schema.Type<typeof OrderDocumentSchema>

export const OrderDocumentsListResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#orderDocumentsListResponse".',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Pagination token to be used for the next list operation.',
    }),
  ),
  orderDocuments: Schema.optionalKey(
    Schema.Array(OrderDocumentSchema).annotate({ description: 'Order document collection' }),
  ),
}).annotate({ description: 'Order document List Response' })

export type OrderDocumentsListResponse = Schema.Schema.Type<typeof OrderDocumentsListResponseSchema>

export const OrdersListResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#ordersListResponse".',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Pagination token to be used for the next list operation.',
    }),
  ),
  orders: Schema.optionalKey(
    Schema.Array(OrderSchema).annotate({ description: 'Order collection.' }),
  ),
}).annotate({ description: 'Order List Response' })

export type OrdersListResponse = Schema.Schema.Type<typeof OrdersListResponseSchema>

export const PathFilterSchema = Schema.Struct({
  eventFilters: Schema.optionalKey(
    Schema.Array(EventFilterSchema).annotate({ description: 'Event filters in path report.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The kind of resource this is, in this case dfareporting#pathFilter.',
    }),
  ),
  pathMatchPosition: Schema.optionalKey(
    Schema.Literals(['PATH_MATCH_POSITION_UNSPECIFIED', 'ANY', 'FIRST', 'LAST']).annotate({
      description:
        "Determines how the 'value' field is matched when filtering. If not specified, defaults to EXACT. If set to WILDCARD_EXPRESSION, '*' is allowed as a placeholder for variable length character sequences, and it can be escaped with a backslash. Note, only paid search dimensions ('dfa:paidSearch*') allow a matchType other than EXACT.",
    }),
  ),
}).annotate({ description: 'Represents a DfaReporting path filter.' })

export type PathFilter = Schema.Schema.Type<typeof PathFilterSchema>

export const PricingSchedulePricingPeriodSchema = Schema.Struct({
  endDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  pricingComment: Schema.optionalKey(
    Schema.String.annotate({ description: 'Comments for this pricing period.' }),
  ),
  rateOrCostNanos: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Rate or cost of this pricing period in nanos (i.e., multipled by 1000000000). Acceptable values are 0 to 1000000000000000000, inclusive.',
    }),
  ),
  startDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  units: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Units of this pricing period. Acceptable values are 0 to 10000000000, inclusive.',
    }),
  ),
}).annotate({ description: 'Pricing Period' })

export type PricingSchedulePricingPeriod = Schema.Schema.Type<
  typeof PricingSchedulePricingPeriodSchema
>

export const PricingScheduleSchema = Schema.Struct({
  capCostOption: Schema.optionalKey(
    Schema.Literals(['CAP_COST_NONE', 'CAP_COST_MONTHLY', 'CAP_COST_CUMULATIVE']).annotate({
      description: 'Placement cap cost option.',
    }),
  ),
  endDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  flighted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this placement is flighted. If true, pricing periods will be computed automatically.',
    }),
  ),
  floodlightActivityId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Floodlight activity ID associated with this placement. This field should be set when placement pricing type is set to PRICING_TYPE_CPA.',
    }),
  ),
  pricingPeriods: Schema.optionalKey(
    Schema.Array(PricingSchedulePricingPeriodSchema).annotate({
      description: 'Pricing periods for this placement.',
    }),
  ),
  pricingType: Schema.optionalKey(
    Schema.Literals([
      'PRICING_TYPE_CPM',
      'PRICING_TYPE_CPC',
      'PRICING_TYPE_CPA',
      'PRICING_TYPE_FLAT_RATE_IMPRESSIONS',
      'PRICING_TYPE_FLAT_RATE_CLICKS',
      'PRICING_TYPE_CPM_ACTIVEVIEW',
    ]).annotate({ description: 'Placement pricing type. This field is required on insertion.' }),
  ),
  startDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  testingStartDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
}).annotate({ description: 'Pricing Schedule' })

export type PricingSchedule = Schema.Schema.Type<typeof PricingScheduleSchema>

export const TagSettingSchema = Schema.Struct({
  additionalKeyValues: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Additional key-values to be included in tags. Each key-value pair must be of the form key=value, and pairs must be separated by a semicolon (;). Keys and values must not contain commas. For example, id=2;color=red is a valid value for this field.',
    }),
  ),
  includeClickThroughUrls: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether static landing page URLs should be included in the tags. This setting applies only to placements.',
    }),
  ),
  includeClickTracking: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether click-tracking string should be included in the tags.',
    }),
  ),
  keywordOption: Schema.optionalKey(
    Schema.Literals([
      'PLACEHOLDER_WITH_LIST_OF_KEYWORDS',
      'IGNORE',
      'GENERATE_SEPARATE_TAG_FOR_EACH_KEYWORD',
    ]).annotate({
      description:
        'Option specifying how keywords are embedded in ad tags. This setting can be used to specify whether keyword placeholders are inserted in placement tags for this site. Publishers can then add keywords to those placeholders.',
    }),
  ),
}).annotate({ description: 'Tag Settings' })

export type TagSetting = Schema.Schema.Type<typeof TagSettingSchema>

export const SkippableSettingSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#skippableSetting".',
    }),
  ),
  progressOffset: Schema.optionalKey(
    VideoOffsetSchema.annotate({
      description:
        'Amount of time to play videos served to this placement before counting a view. Applicable when skippable is true.',
    }),
  ),
  skipOffset: Schema.optionalKey(
    VideoOffsetSchema.annotate({
      description:
        'Amount of time to play videos served to this placement before the skip button should appear. Applicable when skippable is true.',
    }),
  ),
  skippable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the user can skip creatives served to this placement.',
    }),
  ),
}).annotate({ description: 'Skippable Settings' })

export type SkippableSetting = Schema.Schema.Type<typeof SkippableSettingSchema>

export const TranscodeSettingSchema = Schema.Struct({
  enabledVideoFormats: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'Allowlist of video formats to be served to this placement. Set this list to null or empty to serve all video formats.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#transcodeSetting".',
    }),
  ),
}).annotate({ description: 'Transcode Settings' })

export type TranscodeSetting = Schema.Schema.Type<typeof TranscodeSettingSchema>

export const VideoSettingsSchema = Schema.Struct({
  companionSettings: Schema.optionalKey(
    CompanionSettingSchema.annotate({
      description:
        'Settings for the companion creatives of video creatives served to this placement.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#videoSettings".',
    }),
  ),
  obaEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether OBA icons are enabled for this placement.' }),
  ),
  obaSettings: Schema.optionalKey(
    ObaIconSchema.annotate({
      description:
        'Settings for the OBA icon of video creatives served to this placement. If this object is provided, the creative-level OBA settings will be overridden.',
    }),
  ),
  orientation: Schema.optionalKey(
    Schema.Literals(['ANY', 'LANDSCAPE', 'PORTRAIT']).annotate({
      description:
        'Orientation of a video placement. If this value is set, placement will return assets matching the specified orientation.',
    }),
  ),
  skippableSettings: Schema.optionalKey(
    SkippableSettingSchema.annotate({
      description:
        'Settings for the skippability of video creatives served to this placement. If this object is provided, the creative-level skippable settings will be overridden.',
    }),
  ),
  transcodeSettings: Schema.optionalKey(
    TranscodeSettingSchema.annotate({
      description:
        'Settings for the transcodes of video creatives served to this placement. If this object is provided, the creative-level transcode settings will be overridden.',
    }),
  ),
}).annotate({ description: 'Video Settings' })

export type VideoSettings = Schema.Schema.Type<typeof VideoSettingsSchema>

export const PlacementSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Account ID of this placement. This field can be left blank.',
    }),
  ),
  adBlockingOptOut: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this placement opts out of ad blocking. When true, ad blocking is disabled for this placement. When false, the campaign and site settings take effect.',
    }),
  ),
  additionalSizes: Schema.optionalKey(
    Schema.Array(SizeSchema).annotate({
      description:
        'Additional sizes associated with this placement. When inserting or updating a placement, only the size ID field is used.',
    }),
  ),
  advertiserId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Advertiser ID of this placement. This field can be left blank.',
    }),
  ),
  advertiserIdDimensionValue: Schema.optionalKey(
    DimensionValueSchema.annotate({
      description:
        'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
    }),
  ),
  archived: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this placement is archived.' }),
  ),
  campaignId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Campaign ID of this placement. This field is a required field on insertion.',
    }),
  ),
  campaignIdDimensionValue: Schema.optionalKey(
    DimensionValueSchema.annotate({
      description:
        'Dimension value for the ID of the campaign. This is a read-only, auto-generated field.',
    }),
  ),
  comment: Schema.optionalKey(
    Schema.String.annotate({ description: 'Comments for this placement.' }),
  ),
  compatibility: Schema.optionalKey(
    Schema.Literals([
      'DISPLAY',
      'DISPLAY_INTERSTITIAL',
      'APP',
      'APP_INTERSTITIAL',
      'IN_STREAM_VIDEO',
      'IN_STREAM_AUDIO',
    ]).annotate({
      description:
        'Placement compatibility. DISPLAY and DISPLAY_INTERSTITIAL refer to rendering on desktop, on mobile devices or in mobile apps for regular or interstitial ads respectively. APP and APP_INTERSTITIAL are no longer allowed for new placement insertions. Instead, use DISPLAY or DISPLAY_INTERSTITIAL. IN_STREAM_VIDEO refers to rendering in in-stream video ads developed with the VAST standard. This field is required on insertion.',
    }),
  ),
  contentCategoryId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of the content category assigned to this placement.',
    }),
  ),
  createInfo: Schema.optionalKey(
    LastModifiedInfoSchema.annotate({
      description: 'Information about the creation of this placement. This is a read-only field.',
    }),
  ),
  directorySiteId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Directory site ID of this placement. On insert, you must set either this field or the siteId field to specify the site associated with this placement. This is a required field that is read-only after insertion.',
    }),
  ),
  directorySiteIdDimensionValue: Schema.optionalKey(
    DimensionValueSchema.annotate({
      description:
        'Dimension value for the ID of the directory site. This is a read-only, auto-generated field.',
    }),
  ),
  externalId: Schema.optionalKey(
    Schema.String.annotate({ description: 'External ID for this placement.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of this placement. This is a read-only, auto-generated field.',
    }),
  ),
  idDimensionValue: Schema.optionalKey(
    DimensionValueSchema.annotate({
      description:
        'Dimension value for the ID of this placement. This is a read-only, auto-generated field.',
    }),
  ),
  keyName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Key name of this placement. This is a read-only, auto-generated field.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placement".',
    }),
  ),
  lastModifiedInfo: Schema.optionalKey(
    LastModifiedInfoSchema.annotate({
      description:
        'Information about the most recent modification of this placement. This is a read-only field.',
    }),
  ),
  lookbackConfiguration: Schema.optionalKey(
    LookbackConfigurationSchema.annotate({
      description: 'Lookback window settings for this placement.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of this placement.This is a required field and must be less than or equal to 512 characters long.',
    }),
  ),
  paymentApproved: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether payment was approved for this placement. This is a read-only field relevant only to publisher-paid placements.',
    }),
  ),
  paymentSource: Schema.optionalKey(
    Schema.Literals(['PLACEMENT_AGENCY_PAID', 'PLACEMENT_PUBLISHER_PAID']).annotate({
      description:
        'Payment source for this placement. This is a required field that is read-only after insertion.',
    }),
  ),
  placementGroupId: Schema.optionalKey(
    Schema.String.annotate({ description: "ID of this placement's group, if applicable." }),
  ),
  placementGroupIdDimensionValue: Schema.optionalKey(
    DimensionValueSchema.annotate({
      description:
        'Dimension value for the ID of the placement group. This is a read-only, auto-generated field.',
    }),
  ),
  placementStrategyId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of the placement strategy assigned to this placement.',
    }),
  ),
  pricingSchedule: Schema.optionalKey(
    PricingScheduleSchema.annotate({
      description:
        'Pricing schedule of this placement. This field is required on insertion, specifically subfields startDate, endDate and pricingType.',
    }),
  ),
  primary: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether this placement is the primary placement of a roadblock (placement group). You cannot change this field from true to false. Setting this field to true will automatically set the primary field on the original primary placement of the roadblock to false, and it will automatically set the roadblock's primaryPlacementId field to the ID of this placement.",
    }),
  ),
  publisherUpdateInfo: Schema.optionalKey(
    LastModifiedInfoSchema.annotate({
      description: 'Information about the last publisher update. This is a read-only field.',
    }),
  ),
  siteId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Site ID associated with this placement. On insert, you must set either this field or the directorySiteId field to specify the site associated with this placement. This is a required field that is read-only after insertion.',
    }),
  ),
  siteIdDimensionValue: Schema.optionalKey(
    DimensionValueSchema.annotate({
      description:
        'Dimension value for the ID of the site. This is a read-only, auto-generated field.',
    }),
  ),
  size: Schema.optionalKey(
    SizeSchema.annotate({
      description:
        'Size associated with this placement. When inserting or updating a placement, only the size ID field is used. This field is required on insertion.',
    }),
  ),
  sslRequired: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether creatives assigned to this placement must be SSL-compliant.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'PENDING_REVIEW',
      'PAYMENT_ACCEPTED',
      'PAYMENT_REJECTED',
      'ACKNOWLEDGE_REJECTION',
      'ACKNOWLEDGE_ACCEPTANCE',
      'DRAFT',
    ]).annotate({ description: 'Third-party placement status.' }),
  ),
  subaccountId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Subaccount ID of this placement. This field can be left blank.',
    }),
  ),
  tagFormats: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
      ]),
    ).annotate({
      description:
        'Tag formats to generate for this placement. This field is required on insertion. Acceptable values are: - "PLACEMENT_TAG_STANDARD" - "PLACEMENT_TAG_IFRAME_JAVASCRIPT" - "PLACEMENT_TAG_IFRAME_ILAYER" - "PLACEMENT_TAG_INTERNAL_REDIRECT" - "PLACEMENT_TAG_JAVASCRIPT" - "PLACEMENT_TAG_INTERSTITIAL_IFRAME_JAVASCRIPT" - "PLACEMENT_TAG_INTERSTITIAL_INTERNAL_REDIRECT" - "PLACEMENT_TAG_INTERSTITIAL_JAVASCRIPT" - "PLACEMENT_TAG_CLICK_COMMANDS" - "PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH" - "PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_3" - "PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_4" - "PLACEMENT_TAG_TRACKING" - "PLACEMENT_TAG_TRACKING_IFRAME" - "PLACEMENT_TAG_TRACKING_JAVASCRIPT" ',
    }),
  ),
  tagSetting: Schema.optionalKey(
    TagSettingSchema.annotate({ description: 'Tag settings for this placement.' }),
  ),
  videoActiveViewOptOut: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether Verification and ActiveView are disabled for in-stream video creatives for this placement. The same setting videoActiveViewOptOut exists on the site level -- the opt out occurs if either of these settings are true. These settings are distinct from DirectorySites.settings.activeViewOptOut or Sites.siteSettings.activeViewOptOut which only apply to display ads. However, Accounts.activeViewOptOut opts out both video traffic, as well as display ads, from Verification and ActiveView.',
    }),
  ),
  videoSettings: Schema.optionalKey(
    VideoSettingsSchema.annotate({
      description:
        'A collection of settings which affect video creatives served through this placement. Applicable to placements with IN_STREAM_VIDEO compatibility.',
    }),
  ),
  vpaidAdapterChoice: Schema.optionalKey(
    Schema.Literals(['DEFAULT', 'FLASH', 'HTML5', 'BOTH']).annotate({
      description:
        'VPAID adapter setting for this placement. Controls which VPAID format the measurement adapter will use for in-stream video creatives assigned to this placement. *Note:* Flash is no longer supported. This field now defaults to HTML5 when the following values are provided: FLASH, BOTH.',
    }),
  ),
}).annotate({ description: 'Contains properties of a placement.' })

export type Placement = Schema.Schema.Type<typeof PlacementSchema>

export const PlacementGroupSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Account ID of this placement group. This is a read-only field that can be left blank.',
    }),
  ),
  advertiserId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Advertiser ID of this placement group. This is a required field on insertion.',
    }),
  ),
  advertiserIdDimensionValue: Schema.optionalKey(
    DimensionValueSchema.annotate({
      description:
        'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
    }),
  ),
  archived: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this placement group is archived.' }),
  ),
  campaignId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Campaign ID of this placement group. This field is required on insertion.',
    }),
  ),
  campaignIdDimensionValue: Schema.optionalKey(
    DimensionValueSchema.annotate({
      description:
        'Dimension value for the ID of the campaign. This is a read-only, auto-generated field.',
    }),
  ),
  childPlacementIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'IDs of placements which are assigned to this placement group. This is a read-only, auto-generated field.',
    }),
  ),
  comment: Schema.optionalKey(
    Schema.String.annotate({ description: 'Comments for this placement group.' }),
  ),
  contentCategoryId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of the content category assigned to this placement group.',
    }),
  ),
  createInfo: Schema.optionalKey(
    LastModifiedInfoSchema.annotate({
      description:
        'Information about the creation of this placement group. This is a read-only field.',
    }),
  ),
  directorySiteId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Directory site ID associated with this placement group. On insert, you must set either this field or the site_id field to specify the site associated with this placement group. This is a required field that is read-only after insertion.',
    }),
  ),
  directorySiteIdDimensionValue: Schema.optionalKey(
    DimensionValueSchema.annotate({
      description:
        'Dimension value for the ID of the directory site. This is a read-only, auto-generated field.',
    }),
  ),
  externalId: Schema.optionalKey(
    Schema.String.annotate({ description: 'External ID for this placement.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of this placement group. This is a read-only, auto-generated field.',
    }),
  ),
  idDimensionValue: Schema.optionalKey(
    DimensionValueSchema.annotate({
      description:
        'Dimension value for the ID of this placement group. This is a read-only, auto-generated field.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementGroup".',
    }),
  ),
  lastModifiedInfo: Schema.optionalKey(
    LastModifiedInfoSchema.annotate({
      description:
        'Information about the most recent modification of this placement group. This is a read-only field.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of this placement group. This is a required field and must be less than 256 characters long.',
    }),
  ),
  placementGroupType: Schema.optionalKey(
    Schema.Literals(['PLACEMENT_PACKAGE', 'PLACEMENT_ROADBLOCK']).annotate({
      description:
        'Type of this placement group. A package is a simple group of placements that acts as a single pricing point for a group of tags. A roadblock is a group of placements that not only acts as a single pricing point, but also assumes that all the tags in it will be served at the same time. A roadblock requires one of its assigned placements to be marked as primary for reporting. This field is required on insertion.',
    }),
  ),
  placementStrategyId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of the placement strategy assigned to this placement group.',
    }),
  ),
  pricingSchedule: Schema.optionalKey(
    PricingScheduleSchema.annotate({
      description: 'Pricing schedule of this placement group. This field is required on insertion.',
    }),
  ),
  primaryPlacementId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of the primary placement, used to calculate the media cost of a roadblock (placement group). Modifying this field will automatically modify the primary field on all affected roadblock child placements.',
    }),
  ),
  primaryPlacementIdDimensionValue: Schema.optionalKey(
    DimensionValueSchema.annotate({
      description:
        'Dimension value for the ID of the primary placement. This is a read-only, auto-generated field.',
    }),
  ),
  siteId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Site ID associated with this placement group. On insert, you must set either this field or the directorySiteId field to specify the site associated with this placement group. This is a required field that is read-only after insertion.',
    }),
  ),
  siteIdDimensionValue: Schema.optionalKey(
    DimensionValueSchema.annotate({
      description:
        'Dimension value for the ID of the site. This is a read-only, auto-generated field.',
    }),
  ),
  subaccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Subaccount ID of this placement group. This is a read-only field that can be left blank.',
    }),
  ),
}).annotate({ description: 'Contains properties of a package or roadblock.' })

export type PlacementGroup = Schema.Schema.Type<typeof PlacementGroupSchema>

export const PlacementGroupsListResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementGroupsListResponse".',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Pagination token to be used for the next list operation.',
    }),
  ),
  placementGroups: Schema.optionalKey(
    Schema.Array(PlacementGroupSchema).annotate({ description: 'Placement group collection.' }),
  ),
}).annotate({ description: 'Placement Group List Response' })

export type PlacementGroupsListResponse = Schema.Schema.Type<
  typeof PlacementGroupsListResponseSchema
>

export const PlacementStrategySchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Account ID of this placement strategy.This is a read-only field that can be left blank.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of this placement strategy. This is a read-only, auto-generated field.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementStrategy".',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of this placement strategy. This is a required field. It must be less than 256 characters long and unique among placement strategies of the same account.',
    }),
  ),
}).annotate({ description: 'Contains properties of a placement strategy.' })

export type PlacementStrategy = Schema.Schema.Type<typeof PlacementStrategySchema>

export const PlacementStrategiesListResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementStrategiesListResponse".',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Pagination token to be used for the next list operation.',
    }),
  ),
  placementStrategies: Schema.optionalKey(
    Schema.Array(PlacementStrategySchema).annotate({
      description: 'Placement strategy collection.',
    }),
  ),
}).annotate({ description: 'Placement Strategy List Response' })

export type PlacementStrategiesListResponse = Schema.Schema.Type<
  typeof PlacementStrategiesListResponseSchema
>

export const TagDataSchema = Schema.Struct({
  adId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Ad associated with this placement tag. Applicable only when format is PLACEMENT_TAG_TRACKING.',
    }),
  ),
  clickTag: Schema.optionalKey(
    Schema.String.annotate({ description: 'Tag string to record a click.' }),
  ),
  creativeId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Creative associated with this placement tag. Applicable only when format is PLACEMENT_TAG_TRACKING.',
    }),
  ),
  format: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'TagData tag format of this tag.' }),
  ),
  impressionTag: Schema.optionalKey(
    Schema.String.annotate({ description: 'Tag string for serving an ad.' }),
  ),
}).annotate({ description: 'Placement Tag Data' })

export type TagData = Schema.Schema.Type<typeof TagDataSchema>

export const PlacementTagSchema = Schema.Struct({
  placementId: Schema.optionalKey(Schema.String.annotate({ description: 'Placement ID' })),
  tagDatas: Schema.optionalKey(
    Schema.Array(TagDataSchema).annotate({ description: 'Tags generated for this placement.' }),
  ),
}).annotate({ description: 'Placement Tag' })

export type PlacementTag = Schema.Schema.Type<typeof PlacementTagSchema>

export const PlacementsGenerateTagsResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementsGenerateTagsResponse".',
    }),
  ),
  placementTags: Schema.optionalKey(
    Schema.Array(PlacementTagSchema).annotate({
      description: 'Set of generated tags for the specified placements.',
    }),
  ),
}).annotate({ description: 'Placement GenerateTags Response' })

export type PlacementsGenerateTagsResponse = Schema.Schema.Type<
  typeof PlacementsGenerateTagsResponseSchema
>

export const PlacementsListResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementsListResponse".',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Pagination token to be used for the next list operation.',
    }),
  ),
  placements: Schema.optionalKey(
    Schema.Array(PlacementSchema).annotate({ description: 'Placement collection.' }),
  ),
}).annotate({ description: 'Placement List Response' })

export type PlacementsListResponse = Schema.Schema.Type<typeof PlacementsListResponseSchema>

export const PlatformTypesListResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#platformTypesListResponse".',
    }),
  ),
  platformTypes: Schema.optionalKey(
    Schema.Array(PlatformTypeSchema).annotate({ description: 'Platform type collection.' }),
  ),
}).annotate({ description: 'Platform Type List Response' })

export type PlatformTypesListResponse = Schema.Schema.Type<typeof PlatformTypesListResponseSchema>

export const PostalCodesListResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#postalCodesListResponse".',
    }),
  ),
  postalCodes: Schema.optionalKey(
    Schema.Array(PostalCodeSchema).annotate({ description: 'Postal code collection.' }),
  ),
}).annotate({ description: 'Postal Code List Response' })

export type PostalCodesListResponse = Schema.Schema.Type<typeof PostalCodesListResponseSchema>

export const ProjectSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Account ID of this project.' }),
  ),
  advertiserId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Advertiser ID of this project.' }),
  ),
  audienceAgeGroup: Schema.optionalKey(
    Schema.Literals([
      'PLANNING_AUDIENCE_AGE_18_24',
      'PLANNING_AUDIENCE_AGE_25_34',
      'PLANNING_AUDIENCE_AGE_35_44',
      'PLANNING_AUDIENCE_AGE_45_54',
      'PLANNING_AUDIENCE_AGE_55_64',
      'PLANNING_AUDIENCE_AGE_65_OR_MORE',
      'PLANNING_AUDIENCE_AGE_UNKNOWN',
    ]).annotate({ description: 'Audience age group of this project.' }),
  ),
  audienceGender: Schema.optionalKey(
    Schema.Literals(['PLANNING_AUDIENCE_GENDER_MALE', 'PLANNING_AUDIENCE_GENDER_FEMALE']).annotate({
      description: 'Audience gender of this project.',
    }),
  ),
  budget: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Budget of this project in the currency specified by the current account. The value stored in this field represents only the non-fractional amount. For example, for USD, the smallest value that can be represented by this field is 1 US dollar.',
    }),
  ),
  clientBillingCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Client billing code of this project.' }),
  ),
  clientName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the project client.' }),
  ),
  endDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of this project. This is a read-only, auto-generated field.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#project".',
    }),
  ),
  lastModifiedInfo: Schema.optionalKey(
    LastModifiedInfoSchema.annotate({
      description: 'Information about the most recent modification of this project.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of this project.' })),
  overview: Schema.optionalKey(
    Schema.String.annotate({ description: 'Overview of this project.' }),
  ),
  startDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  subaccountId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Subaccount ID of this project.' }),
  ),
  targetClicks: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of clicks that the advertiser is targeting.' }),
  ),
  targetConversions: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Number of conversions that the advertiser is targeting.',
    }),
  ),
  targetCpaNanos: Schema.optionalKey(
    Schema.String.annotate({ description: 'CPA that the advertiser is targeting.' }),
  ),
  targetCpcNanos: Schema.optionalKey(
    Schema.String.annotate({ description: 'CPC that the advertiser is targeting.' }),
  ),
  targetCpmActiveViewNanos: Schema.optionalKey(
    Schema.String.annotate({
      description: 'vCPM from Active View that the advertiser is targeting.',
    }),
  ),
  targetCpmNanos: Schema.optionalKey(
    Schema.String.annotate({ description: 'CPM that the advertiser is targeting.' }),
  ),
  targetImpressions: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Number of impressions that the advertiser is targeting.',
    }),
  ),
}).annotate({ description: 'Contains properties of a Planning project.' })

export type Project = Schema.Schema.Type<typeof ProjectSchema>

export const ProjectsListResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#projectsListResponse".',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Pagination token to be used for the next list operation.',
    }),
  ),
  projects: Schema.optionalKey(
    Schema.Array(ProjectSchema).annotate({ description: 'Project collection.' }),
  ),
}).annotate({ description: 'Project List Response' })

export type ProjectsListResponse = Schema.Schema.Type<typeof ProjectsListResponseSchema>

export const RecipientSchema = Schema.Struct({
  deliveryType: Schema.optionalKey(
    Schema.Literals(['LINK', 'ATTACHMENT']).annotate({
      description: 'The delivery type for the recipient.',
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({ description: 'The email address of the recipient.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The kind of resource this is, in this case dfareporting#recipient.',
    }),
  ),
}).annotate({ description: 'Represents a recipient.' })

export type Recipient = Schema.Schema.Type<typeof RecipientSchema>

export const RegionsListResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#regionsListResponse".',
    }),
  ),
  regions: Schema.optionalKey(
    Schema.Array(RegionSchema).annotate({ description: 'Region collection.' }),
  ),
}).annotate({ description: 'Region List Response' })

export type RegionsListResponse = Schema.Schema.Type<typeof RegionsListResponseSchema>

export const RemarketingListSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Account ID of this remarketing list. This is a read-only, auto-generated field that is only returned in GET requests.',
    }),
  ),
  active: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this remarketing list is active.' }),
  ),
  advertiserId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Dimension value for the advertiser ID that owns this remarketing list. This is a required field.',
    }),
  ),
  advertiserIdDimensionValue: Schema.optionalKey(
    DimensionValueSchema.annotate({
      description:
        'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Remarketing list description.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Remarketing list ID. This is a read-only, auto-generated field.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#remarketingList".',
    }),
  ),
  lifeSpan: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Number of days that a user should remain in the remarketing list without an impression. Acceptable values are 1 to 540, inclusive.',
    }),
  ),
  listPopulationRule: Schema.optionalKey(
    ListPopulationRuleSchema.annotate({
      description: 'Rule used to populate the remarketing list with users.',
    }),
  ),
  listSize: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Number of users currently in the list. This is a read-only field.',
    }),
  ),
  listSource: Schema.optionalKey(
    Schema.Literals([
      'REMARKETING_LIST_SOURCE_OTHER',
      'REMARKETING_LIST_SOURCE_ADX',
      'REMARKETING_LIST_SOURCE_DFP',
      'REMARKETING_LIST_SOURCE_XFP',
      'REMARKETING_LIST_SOURCE_DFA',
      'REMARKETING_LIST_SOURCE_GA',
      'REMARKETING_LIST_SOURCE_YOUTUBE',
      'REMARKETING_LIST_SOURCE_DBM',
      'REMARKETING_LIST_SOURCE_GPLUS',
      'REMARKETING_LIST_SOURCE_DMP',
      'REMARKETING_LIST_SOURCE_PLAY_STORE',
    ]).annotate({ description: 'Product from which this remarketing list was originated.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the remarketing list. This is a required field. Must be no greater than 128 characters long.',
    }),
  ),
  subaccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Subaccount ID of this remarketing list. This is a read-only, auto-generated field that is only returned in GET requests.',
    }),
  ),
}).annotate({
  description:
    'Contains properties of a remarketing list. Remarketing enables you to create lists of users who have performed specific actions on a site, then target ads to members of those lists. This resource can be used to manage remarketing lists that are owned by your advertisers. To see all remarketing lists that are visible to your advertisers, including those that are shared to your advertiser or account, use the TargetableRemarketingLists resource.',
})

export type RemarketingList = Schema.Schema.Type<typeof RemarketingListSchema>

export const RemarketingListShareSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#remarketingListShare".',
    }),
  ),
  remarketingListId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Remarketing list ID. This is a read-only, auto-generated field.',
    }),
  ),
  sharedAccountIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Accounts that the remarketing list is shared with.',
    }),
  ),
  sharedAdvertiserIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Advertisers that the remarketing list is shared with.',
    }),
  ),
}).annotate({
  description:
    "Contains properties of a remarketing list's sharing information. Sharing allows other accounts or advertisers to target to your remarketing lists. This resource can be used to manage remarketing list sharing to other accounts and advertisers.",
})

export type RemarketingListShare = Schema.Schema.Type<typeof RemarketingListShareSchema>

export const RemarketingListsListResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#remarketingListsListResponse".',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Pagination token to be used for the next list operation.',
    }),
  ),
  remarketingLists: Schema.optionalKey(
    Schema.Array(RemarketingListSchema).annotate({ description: 'Remarketing list collection.' }),
  ),
}).annotate({ description: 'Remarketing list response' })

export type RemarketingListsListResponse = Schema.Schema.Type<
  typeof RemarketingListsListResponseSchema
>

export const SortedDimensionSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The kind of resource this is, in this case dfareporting#sortedDimension.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the dimension.' })),
  sortOrder: Schema.optionalKey(
    Schema.Literals(['ASCENDING', 'DESCENDING']).annotate({
      description: 'An optional sort order for the dimension column.',
    }),
  ),
}).annotate({ description: 'Represents a sorted dimension.' })

export type SortedDimension = Schema.Schema.Type<typeof SortedDimensionSchema>

export const ReportSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The account ID to which this report belongs.' }),
  ),
  criteria: Schema.optionalKey(
    Schema.Struct({
      activities: Schema.optionalKey(ActivitiesSchema.annotate({ description: 'Activity group.' })),
      customRichMediaEvents: Schema.optionalKey(
        CustomRichMediaEventsSchema.annotate({ description: 'Custom Rich Media Events group.' }),
      ),
      dateRange: Schema.optionalKey(
        DateRangeSchema.annotate({
          description: 'The date range for which this report should be run.',
        }),
      ),
      dimensionFilters: Schema.optionalKey(
        Schema.Array(DimensionValueSchema).annotate({
          description:
            'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
        }),
      ),
      dimensions: Schema.optionalKey(
        Schema.Array(SortedDimensionSchema).annotate({
          description: 'The list of standard dimensions the report should include.',
        }),
      ),
      metricNames: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'The list of names of metrics the report should include.',
        }),
      ),
    }).annotate({ description: 'The report criteria for a report of type "STANDARD".' }),
  ),
  crossDimensionReachCriteria: Schema.optionalKey(
    Schema.Struct({
      breakdown: Schema.optionalKey(
        Schema.Array(SortedDimensionSchema).annotate({
          description: 'The list of dimensions the report should include.',
        }),
      ),
      dateRange: Schema.optionalKey(
        DateRangeSchema.annotate({ description: 'The date range this report should be run for.' }),
      ),
      dimension: Schema.optionalKey(
        Schema.Literals([
          'ADVERTISER',
          'CAMPAIGN',
          'SITE_BY_ADVERTISER',
          'SITE_BY_CAMPAIGN',
        ]).annotate({ description: 'The dimension option.' }),
      ),
      dimensionFilters: Schema.optionalKey(
        Schema.Array(DimensionValueSchema).annotate({
          description: 'The list of filters on which dimensions are filtered.',
        }),
      ),
      metricNames: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'The list of names of metrics the report should include.',
        }),
      ),
      overlapMetricNames: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'The list of names of overlap metrics the report should include.',
        }),
      ),
      pivoted: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the report is pivoted or not. Defaults to true.',
        }),
      ),
    }).annotate({
      description: 'The report criteria for a report of type "CROSS_DIMENSION_REACH".',
    }),
  ),
  delivery: Schema.optionalKey(
    Schema.Struct({
      emailOwner: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the report should be emailed to the report owner.',
        }),
      ),
      emailOwnerDeliveryType: Schema.optionalKey(
        Schema.Literals(['LINK', 'ATTACHMENT']).annotate({
          description: 'The type of delivery for the owner to receive, if enabled.',
        }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({ description: 'The message to be sent with each email.' }),
      ),
      recipients: Schema.optionalKey(
        Schema.Array(RecipientSchema).annotate({
          description: 'The list of recipients to which to email the report.',
        }),
      ),
    }).annotate({ description: "The report's email delivery settings." }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({ description: 'The eTag of this response for caching purposes.' }),
  ),
  fileName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The filename used when generating report files for this report.',
    }),
  ),
  floodlightCriteria: Schema.optionalKey(
    Schema.Struct({
      customRichMediaEvents: Schema.optionalKey(
        Schema.Array(DimensionValueSchema).annotate({
          description: 'The list of custom rich media events to include.',
        }),
      ),
      dateRange: Schema.optionalKey(
        DateRangeSchema.annotate({ description: 'The date range this report should be run for.' }),
      ),
      dimensionFilters: Schema.optionalKey(
        Schema.Array(DimensionValueSchema).annotate({
          description:
            'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
        }),
      ),
      dimensions: Schema.optionalKey(
        Schema.Array(SortedDimensionSchema).annotate({
          description: 'The list of dimensions the report should include.',
        }),
      ),
      floodlightConfigId: Schema.optionalKey(
        DimensionValueSchema.annotate({
          description:
            "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
        }),
      ),
      metricNames: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'The list of names of metrics the report should include.',
        }),
      ),
      reportProperties: Schema.optionalKey(
        Schema.Struct({
          includeAttributedIPConversions: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Include conversions that have no cookie, but do have an exposure path.',
            }),
          ),
          includeUnattributedCookieConversions: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Include conversions of users with a DoubleClick cookie but without an exposure. That means the user did not click or see an ad from the advertiser within the Floodlight group, or that the interaction happened outside the lookback window.',
            }),
          ),
          includeUnattributedIPConversions: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Include conversions that have no associated cookies and no exposures. It’s therefore impossible to know how the user was exposed to your ads during the lookback window prior to a conversion.',
            }),
          ),
        }).annotate({ description: 'The properties of the report.' }),
      ),
    }).annotate({ description: 'The report criteria for a report of type "FLOODLIGHT".' }),
  ),
  format: Schema.optionalKey(
    Schema.Literals(['CSV', 'EXCEL']).annotate({
      description:
        'The output format of the report. If not specified, default format is "CSV". Note that the actual format in the completed report file might differ if for instance the report\'s size exceeds the format\'s capabilities. "CSV" will then be the fallback format.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique ID identifying this report resource.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The kind of resource this is, in this case dfareporting#report.',
    }),
  ),
  lastModifiedTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The timestamp (in milliseconds since epoch) of when this report was last modified.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the report.' })),
  ownerProfileId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The user profile id of the owner of this report.' }),
  ),
  pathAttributionCriteria: Schema.optionalKey(
    Schema.Struct({
      activityFilters: Schema.optionalKey(
        Schema.Array(DimensionValueSchema).annotate({
          description: "The list of 'dfa:activity' values to filter on.",
        }),
      ),
      customChannelGrouping: Schema.optionalKey(
        ChannelGroupingSchema.annotate({ description: 'Channel Grouping.' }),
      ),
      dateRange: Schema.optionalKey(
        DateRangeSchema.annotate({ description: 'The date range this report should be run for.' }),
      ),
      dimensions: Schema.optionalKey(
        Schema.Array(SortedDimensionSchema).annotate({
          description: 'The list of dimensions the report should include.',
        }),
      ),
      floodlightConfigId: Schema.optionalKey(
        DimensionValueSchema.annotate({
          description:
            "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
        }),
      ),
      metricNames: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'The list of names of metrics the report should include.',
        }),
      ),
      pathFilters: Schema.optionalKey(
        Schema.Array(PathFilterSchema).annotate({ description: 'Path Filters.' }),
      ),
    }).annotate({ description: 'The report criteria for a report of type "PATH_ATTRIBUTION".' }),
  ),
  pathCriteria: Schema.optionalKey(
    Schema.Struct({
      activityFilters: Schema.optionalKey(
        Schema.Array(DimensionValueSchema).annotate({
          description: "The list of 'dfa:activity' values to filter on.",
        }),
      ),
      customChannelGrouping: Schema.optionalKey(
        ChannelGroupingSchema.annotate({ description: 'Channel Grouping.' }),
      ),
      dateRange: Schema.optionalKey(
        DateRangeSchema.annotate({ description: 'The date range this report should be run for.' }),
      ),
      dimensions: Schema.optionalKey(
        Schema.Array(SortedDimensionSchema).annotate({
          description: 'The list of dimensions the report should include.',
        }),
      ),
      floodlightConfigId: Schema.optionalKey(
        DimensionValueSchema.annotate({
          description:
            "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
        }),
      ),
      metricNames: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'The list of names of metrics the report should include.',
        }),
      ),
      pathFilters: Schema.optionalKey(
        Schema.Array(PathFilterSchema).annotate({ description: 'Path Filters.' }),
      ),
    }).annotate({ description: 'The report criteria for a report of type "PATH".' }),
  ),
  pathToConversionCriteria: Schema.optionalKey(
    Schema.Struct({
      activityFilters: Schema.optionalKey(
        Schema.Array(DimensionValueSchema).annotate({
          description: "The list of 'dfa:activity' values to filter on.",
        }),
      ),
      conversionDimensions: Schema.optionalKey(
        Schema.Array(SortedDimensionSchema).annotate({
          description: 'The list of conversion dimensions the report should include.',
        }),
      ),
      customFloodlightVariables: Schema.optionalKey(
        Schema.Array(SortedDimensionSchema).annotate({
          description: 'The list of custom floodlight variables the report should include.',
        }),
      ),
      customRichMediaEvents: Schema.optionalKey(
        Schema.Array(DimensionValueSchema).annotate({
          description: 'The list of custom rich media events to include.',
        }),
      ),
      dateRange: Schema.optionalKey(
        DateRangeSchema.annotate({ description: 'The date range this report should be run for.' }),
      ),
      floodlightConfigId: Schema.optionalKey(
        DimensionValueSchema.annotate({
          description:
            "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
        }),
      ),
      metricNames: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'The list of names of metrics the report should include.',
        }),
      ),
      perInteractionDimensions: Schema.optionalKey(
        Schema.Array(SortedDimensionSchema).annotate({
          description: 'The list of per interaction dimensions the report should include.',
        }),
      ),
      reportProperties: Schema.optionalKey(
        Schema.Struct({
          clicksLookbackWindow: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'CM360 checks to see if a click interaction occurred within the specified period of time before a conversion. By default the value is pulled from Floodlight or you can manually enter a custom value. Valid values: 1-90.',
            }),
          ),
          impressionsLookbackWindow: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'CM360 checks to see if an impression interaction occurred within the specified period of time before a conversion. By default the value is pulled from Floodlight or you can manually enter a custom value. Valid values: 1-90.',
            }),
          ),
          includeAttributedIPConversions: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Deprecated: has no effect.' }),
          ),
          includeUnattributedCookieConversions: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Include conversions of users with a DoubleClick cookie but without an exposure. That means the user did not click or see an ad from the advertiser within the Floodlight group, or that the interaction happened outside the lookback window.',
            }),
          ),
          includeUnattributedIPConversions: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Include conversions that have no associated cookies and no exposures. It’s therefore impossible to know how the user was exposed to your ads during the lookback window prior to a conversion.',
            }),
          ),
          maximumClickInteractions: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The maximum number of click interactions to include in the report. Advertisers currently paying for E2C reports get up to 200 (100 clicks, 100 impressions). If another advertiser in your network is paying for E2C, you can have up to 5 total exposures per report.',
            }),
          ),
          maximumImpressionInteractions: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The maximum number of click interactions to include in the report. Advertisers currently paying for E2C reports get up to 200 (100 clicks, 100 impressions). If another advertiser in your network is paying for E2C, you can have up to 5 total exposures per report.',
            }),
          ),
          maximumInteractionGap: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The maximum amount of time that can take place between interactions (clicks or impressions) by the same user. Valid values: 1-90.',
            }),
          ),
          pivotOnInteractionPath: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable pivoting on interaction path.' }),
          ),
        }).annotate({ description: 'The properties of the report.' }),
      ),
    }).annotate({ description: 'The report criteria for a report of type "PATH_TO_CONVERSION".' }),
  ),
  reachCriteria: Schema.optionalKey(
    Schema.Struct({
      activities: Schema.optionalKey(ActivitiesSchema.annotate({ description: 'Activity group.' })),
      customRichMediaEvents: Schema.optionalKey(
        CustomRichMediaEventsSchema.annotate({ description: 'Custom Rich Media Events group.' }),
      ),
      dateRange: Schema.optionalKey(
        DateRangeSchema.annotate({ description: 'The date range this report should be run for.' }),
      ),
      dimensionFilters: Schema.optionalKey(
        Schema.Array(DimensionValueSchema).annotate({
          description:
            'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
        }),
      ),
      dimensions: Schema.optionalKey(
        Schema.Array(SortedDimensionSchema).annotate({
          description: 'The list of dimensions the report should include.',
        }),
      ),
      enableAllDimensionCombinations: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether to enable all reach dimension combinations in the report. Defaults to false. If enabled, the date range of the report should be within the last 42 days.',
        }),
      ),
      metricNames: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'The list of names of metrics the report should include.',
        }),
      ),
      reachByFrequencyMetricNames: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'The list of names of Reach By Frequency metrics the report should include.',
        }),
      ),
    }).annotate({ description: 'The report criteria for a report of type "REACH".' }),
  ),
  schedule: Schema.optionalKey(
    Schema.Struct({
      active: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether the schedule is active or not. Must be set to either true or false.',
        }),
      ),
      every: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description:
            'Defines every how many days, weeks or months the report should be run. Needs to be set when "repeats" is either "DAILY", "WEEKLY" or "MONTHLY".',
        }),
      ),
      expirationDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      repeats: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The interval for which the report is repeated. Note: - "DAILY" also requires field "every" to be set. - "WEEKLY" also requires fields "every" and "repeatsOnWeekDays" to be set. - "MONTHLY" also requires fields "every" and "runsOnDayOfMonth" to be set. ',
        }),
      ),
      repeatsOnWeekDays: Schema.optionalKey(
        Schema.Array(
          Schema.Literals([
            'SUNDAY',
            'MONDAY',
            'TUESDAY',
            'WEDNESDAY',
            'THURSDAY',
            'FRIDAY',
            'SATURDAY',
          ]),
        ).annotate({
          description: 'List of week days "WEEKLY" on which scheduled reports should run.',
        }),
      ),
      runsOnDayOfMonth: Schema.optionalKey(
        Schema.Literals(['DAY_OF_MONTH', 'WEEK_OF_MONTH']).annotate({
          description:
            'Enum to define for "MONTHLY" scheduled reports whether reports should be repeated on the same day of the month as "startDate" or the same day of the week of the month. Example: If \'startDate\' is Monday, April 2nd 2012 (2012-04-02), "DAY_OF_MONTH" would run subsequent reports on the 2nd of every Month, and "WEEK_OF_MONTH" would run subsequent reports on the first Monday of the month.',
        }),
      ),
      startDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    }).annotate({
      description:
        "The report's schedule. Can only be set if the report's 'dateRange' is a relative date range and the relative date range is not \"TODAY\".",
    }),
  ),
  subAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The subaccount ID to which this report belongs if applicable.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'STANDARD',
      'REACH',
      'PATH_TO_CONVERSION',
      'CROSS_DIMENSION_REACH',
      'FLOODLIGHT',
      'PATH',
      'PATH_ATTRIBUTION',
    ]).annotate({ description: 'The type of the report.' }),
  ),
}).annotate({ description: 'Represents a Report resource.' })

export type Report = Schema.Schema.Type<typeof ReportSchema>

export const ReportListSchema = Schema.Struct({
  etag: Schema.optionalKey(
    Schema.String.annotate({ description: 'The eTag of this response for caching purposes.' }),
  ),
  items: Schema.optionalKey(
    Schema.Array(ReportSchema).annotate({ description: 'The reports returned in this response.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The kind of list this is, in this case dfareporting#reportList.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Continuation token used to page through reports. To retrieve the next page of results, set the next request\'s "pageToken" to the value of this field. The page token is only valid for a limited amount of time and should not be persisted.',
    }),
  ),
}).annotate({ description: 'Represents the list of reports.' })

export type ReportList = Schema.Schema.Type<typeof ReportListSchema>

export const SiteContactSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.String.annotate({ description: 'Address of this site contact.' }),
  ),
  contactType: Schema.optionalKey(
    Schema.Literals(['SALES_PERSON', 'TRAFFICKER']).annotate({ description: 'Site contact type.' }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Email address of this site contact. This is a required field.',
    }),
  ),
  firstName: Schema.optionalKey(
    Schema.String.annotate({ description: 'First name of this site contact.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of this site contact. This is a read-only, auto-generated field.',
    }),
  ),
  lastName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Last name of this site contact.' }),
  ),
  phone: Schema.optionalKey(
    Schema.String.annotate({ description: 'Primary phone number of this site contact.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title or designation of this site contact.' }),
  ),
}).annotate({ description: 'Site Contact' })

export type SiteContact = Schema.Schema.Type<typeof SiteContactSchema>

export const SiteSettingsSchema = Schema.Struct({
  activeViewOptOut: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether active view creatives are disabled for this site.',
    }),
  ),
  adBlockingOptOut: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this site opts out of ad blocking. When true, ad blocking is disabled for all placements under the site, regardless of the individual placement settings. When false, the campaign and placement settings take effect.',
    }),
  ),
  disableNewCookie: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether new cookies are disabled for this site.' }),
  ),
  tagSetting: Schema.optionalKey(
    TagSettingSchema.annotate({
      description: 'Configuration settings for dynamic and image floodlight tags.',
    }),
  ),
  videoActiveViewOptOutTemplate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether Verification and ActiveView for in-stream video creatives are disabled by default for new placements created under this site. This value will be used to populate the placement.videoActiveViewOptOut field, when no value is specified for the new placement.',
    }),
  ),
  vpaidAdapterChoiceTemplate: Schema.optionalKey(
    Schema.Literals(['DEFAULT', 'FLASH', 'HTML5', 'BOTH']).annotate({
      description:
        "Default VPAID adapter setting for new placements created under this site. This value will be used to populate the placements.vpaidAdapterChoice field, when no value is specified for the new placement. Controls which VPAID format the measurement adapter will use for in-stream video creatives assigned to the placement. The publisher's specifications will typically determine this setting. For VPAID creatives, the adapter format will match the VPAID format (HTML5 VPAID creatives use the HTML5 adapter). *Note:* Flash is no longer supported. This field now defaults to HTML5 when the following values are provided: FLASH, BOTH.",
    }),
  ),
}).annotate({ description: 'Site Settings' })

export type SiteSettings = Schema.Schema.Type<typeof SiteSettingsSchema>

export const SiteCompanionSettingSchema = Schema.Struct({
  companionsDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether companions are disabled for this site template.',
    }),
  ),
  enabledSizes: Schema.optionalKey(
    Schema.Array(SizeSchema).annotate({
      description:
        'Allowlist of companion sizes to be served via this site template. Set this list to null or empty to serve all companion sizes.',
    }),
  ),
  imageOnly: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to serve only static images as companions.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#siteCompanionSetting".',
    }),
  ),
}).annotate({ description: 'Companion Settings' })

export type SiteCompanionSetting = Schema.Schema.Type<typeof SiteCompanionSettingSchema>

export const SiteSkippableSettingSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#siteSkippableSetting".',
    }),
  ),
  progressOffset: Schema.optionalKey(
    VideoOffsetSchema.annotate({
      description:
        'Amount of time to play videos served to this site template before counting a view. Applicable when skippable is true.',
    }),
  ),
  skipOffset: Schema.optionalKey(
    VideoOffsetSchema.annotate({
      description:
        'Amount of time to play videos served to this site before the skip button should appear. Applicable when skippable is true.',
    }),
  ),
  skippable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the user can skip creatives served to this site. This will act as default for new placements created under this site.',
    }),
  ),
}).annotate({ description: 'Skippable Settings' })

export type SiteSkippableSetting = Schema.Schema.Type<typeof SiteSkippableSettingSchema>

export const SiteTranscodeSettingSchema = Schema.Struct({
  enabledVideoFormats: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'Allowlist of video formats to be served to this site template. Set this list to null or empty to serve all video formats.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#siteTranscodeSetting".',
    }),
  ),
}).annotate({ description: 'Transcode Settings' })

export type SiteTranscodeSetting = Schema.Schema.Type<typeof SiteTranscodeSettingSchema>

export const SiteVideoSettingsSchema = Schema.Struct({
  companionSettings: Schema.optionalKey(
    SiteCompanionSettingSchema.annotate({
      description: 'Settings for the companion creatives of video creatives served to this site.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#siteVideoSettings".',
    }),
  ),
  obaEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether OBA icons are enabled for this placement.' }),
  ),
  obaSettings: Schema.optionalKey(
    ObaIconSchema.annotate({
      description:
        'Settings for the OBA icon of video creatives served to this site. This will act as default for new placements created under this site.',
    }),
  ),
  orientation: Schema.optionalKey(
    Schema.Literals(['ANY', 'LANDSCAPE', 'PORTRAIT']).annotate({
      description:
        'Orientation of a site template used for video. This will act as default for new placements created under this site.',
    }),
  ),
  skippableSettings: Schema.optionalKey(
    SiteSkippableSettingSchema.annotate({
      description:
        'Settings for the skippability of video creatives served to this site. This will act as default for new placements created under this site.',
    }),
  ),
  transcodeSettings: Schema.optionalKey(
    SiteTranscodeSettingSchema.annotate({
      description:
        'Settings for the transcodes of video creatives served to this site. This will act as default for new placements created under this site.',
    }),
  ),
}).annotate({ description: 'Video Settings' })

export type SiteVideoSettings = Schema.Schema.Type<typeof SiteVideoSettingsSchema>

export const SiteSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Account ID of this site. This is a read-only field that can be left blank.',
    }),
  ),
  approved: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this site is approved.' }),
  ),
  directorySiteId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Directory site associated with this site. This is a required field that is read-only after insertion.',
    }),
  ),
  directorySiteIdDimensionValue: Schema.optionalKey(
    DimensionValueSchema.annotate({
      description:
        'Dimension value for the ID of the directory site. This is a read-only, auto-generated field.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of this site. This is a read-only, auto-generated field.',
    }),
  ),
  idDimensionValue: Schema.optionalKey(
    DimensionValueSchema.annotate({
      description:
        'Dimension value for the ID of this site. This is a read-only, auto-generated field.',
    }),
  ),
  keyName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Key name of this site. This is a read-only, auto-generated field.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#site".',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of this site.This is a required field. Must be less than 128 characters long. If this site is under a subaccount, the name must be unique among sites of the same subaccount. Otherwise, this site is a top-level site, and the name must be unique among top-level sites of the same account.',
    }),
  ),
  siteContacts: Schema.optionalKey(
    Schema.Array(SiteContactSchema).annotate({ description: 'Site contacts.' }),
  ),
  siteSettings: Schema.optionalKey(
    SiteSettingsSchema.annotate({ description: 'Site-wide settings.' }),
  ),
  subaccountId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Subaccount ID of this site. This is a read-only field that can be left blank.',
    }),
  ),
  videoSettings: Schema.optionalKey(
    SiteVideoSettingsSchema.annotate({
      description:
        'Default video settings for new placements created under this site. This value will be used to populate the placements.videoSettings field, when no value is specified for the new placement.',
    }),
  ),
}).annotate({ description: 'Contains properties of a site.' })

export type Site = Schema.Schema.Type<typeof SiteSchema>

export const SitesListResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#sitesListResponse".',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Pagination token to be used for the next list operation.',
    }),
  ),
  sites: Schema.optionalKey(Schema.Array(SiteSchema).annotate({ description: 'Site collection.' })),
}).annotate({ description: 'Site List Response' })

export type SitesListResponse = Schema.Schema.Type<typeof SitesListResponseSchema>

export const SizesListResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#sizesListResponse".',
    }),
  ),
  sizes: Schema.optionalKey(Schema.Array(SizeSchema).annotate({ description: 'Size collection.' })),
}).annotate({ description: 'Size List Response' })

export type SizesListResponse = Schema.Schema.Type<typeof SizesListResponseSchema>

export const SubaccountSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of the account that contains this subaccount. This is a read-only field that can be left blank.',
    }),
  ),
  availablePermissionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'IDs of the available user role permissions for this subaccount.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of this subaccount. This is a read-only, auto-generated field.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#subaccount".',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of this subaccount. This is a required field. Must be less than 128 characters long and be unique among subaccounts of the same account.',
    }),
  ),
}).annotate({ description: 'Contains properties of a Campaign Manager subaccount.' })

export type Subaccount = Schema.Schema.Type<typeof SubaccountSchema>

export const SubaccountsListResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#subaccountsListResponse".',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Pagination token to be used for the next list operation.',
    }),
  ),
  subaccounts: Schema.optionalKey(
    Schema.Array(SubaccountSchema).annotate({ description: 'Subaccount collection.' }),
  ),
}).annotate({ description: 'Subaccount List Response' })

export type SubaccountsListResponse = Schema.Schema.Type<typeof SubaccountsListResponseSchema>

export const TargetableRemarketingListSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Account ID of this remarketing list. This is a read-only, auto-generated field that is only returned in GET requests.',
    }),
  ),
  active: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this targetable remarketing list is active.' }),
  ),
  advertiserId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Dimension value for the advertiser ID that owns this targetable remarketing list.',
    }),
  ),
  advertiserIdDimensionValue: Schema.optionalKey(
    DimensionValueSchema.annotate({ description: 'Dimension value for the ID of the advertiser.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Targetable remarketing list description.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Targetable remarketing list ID.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#targetableRemarketingList".',
    }),
  ),
  lifeSpan: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Number of days that a user should remain in the targetable remarketing list without an impression.',
    }),
  ),
  listSize: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Number of users currently in the list. This is a read-only field.',
    }),
  ),
  listSource: Schema.optionalKey(
    Schema.Literals([
      'REMARKETING_LIST_SOURCE_OTHER',
      'REMARKETING_LIST_SOURCE_ADX',
      'REMARKETING_LIST_SOURCE_DFP',
      'REMARKETING_LIST_SOURCE_XFP',
      'REMARKETING_LIST_SOURCE_DFA',
      'REMARKETING_LIST_SOURCE_GA',
      'REMARKETING_LIST_SOURCE_YOUTUBE',
      'REMARKETING_LIST_SOURCE_DBM',
      'REMARKETING_LIST_SOURCE_GPLUS',
      'REMARKETING_LIST_SOURCE_DMP',
      'REMARKETING_LIST_SOURCE_PLAY_STORE',
    ]).annotate({
      description: 'Product from which this targetable remarketing list was originated.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the targetable remarketing list. Is no greater than 128 characters long.',
    }),
  ),
  subaccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Subaccount ID of this remarketing list. This is a read-only, auto-generated field that is only returned in GET requests.',
    }),
  ),
}).annotate({
  description:
    'Contains properties of a targetable remarketing list. Remarketing enables you to create lists of users who have performed specific actions on a site, then target ads to members of those lists. This resource is a read-only view of a remarketing list to be used to faciliate targeting ads to specific lists. Remarketing lists that are owned by your advertisers and those that are shared to your advertisers or account are accessible via this resource. To manage remarketing lists that are owned by your advertisers, use the RemarketingLists resource.',
})

export type TargetableRemarketingList = Schema.Schema.Type<typeof TargetableRemarketingListSchema>

export const TargetableRemarketingListsListResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#targetableRemarketingListsListResponse".',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Pagination token to be used for the next list operation.',
    }),
  ),
  targetableRemarketingLists: Schema.optionalKey(
    Schema.Array(TargetableRemarketingListSchema).annotate({
      description: 'Targetable remarketing list collection.',
    }),
  ),
}).annotate({ description: 'Targetable remarketing list response' })

export type TargetableRemarketingListsListResponse = Schema.Schema.Type<
  typeof TargetableRemarketingListsListResponseSchema
>

export const TargetingTemplateSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Account ID of this targeting template. This field, if left unset, will be auto-generated on insert and is read-only after insert.',
    }),
  ),
  advertiserId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Advertiser ID of this targeting template. This is a required field on insert and is read-only after insert.',
    }),
  ),
  advertiserIdDimensionValue: Schema.optionalKey(
    DimensionValueSchema.annotate({
      description:
        'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
    }),
  ),
  dayPartTargeting: Schema.optionalKey(
    DayPartTargetingSchema.annotate({ description: 'Time and day targeting criteria.' }),
  ),
  geoTargeting: Schema.optionalKey(
    GeoTargetingSchema.annotate({ description: 'Geographical targeting criteria.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of this targeting template. This is a read-only, auto-generated field.',
    }),
  ),
  keyValueTargetingExpression: Schema.optionalKey(
    KeyValueTargetingExpressionSchema.annotate({ description: 'Key-value targeting criteria.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#targetingTemplate".',
    }),
  ),
  languageTargeting: Schema.optionalKey(
    LanguageTargetingSchema.annotate({ description: 'Language targeting criteria.' }),
  ),
  listTargetingExpression: Schema.optionalKey(
    ListTargetingExpressionSchema.annotate({ description: 'Remarketing list targeting criteria.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of this targeting template. This field is required. It must be less than 256 characters long and unique within an advertiser.',
    }),
  ),
  subaccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Subaccount ID of this targeting template. This field, if left unset, will be auto-generated on insert and is read-only after insert.',
    }),
  ),
  technologyTargeting: Schema.optionalKey(
    TechnologyTargetingSchema.annotate({ description: 'Technology platform targeting criteria.' }),
  ),
}).annotate({
  description:
    'Contains properties of a targeting template. A targeting template encapsulates targeting information which can be reused across multiple ads.',
})

export type TargetingTemplate = Schema.Schema.Type<typeof TargetingTemplateSchema>

export const TargetingTemplatesListResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#targetingTemplatesListResponse".',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Pagination token to be used for the next list operation.',
    }),
  ),
  targetingTemplates: Schema.optionalKey(
    Schema.Array(TargetingTemplateSchema).annotate({
      description: 'Targeting template collection.',
    }),
  ),
}).annotate({ description: 'Targeting Template List Response' })

export type TargetingTemplatesListResponse = Schema.Schema.Type<
  typeof TargetingTemplatesListResponseSchema
>

export const UserProfileSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The account ID to which this profile belongs.' }),
  ),
  accountName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The account name this profile belongs to.' }),
  ),
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userProfile".',
    }),
  ),
  profileId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique ID of the user profile.' }),
  ),
  subAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The sub account ID this profile belongs to if applicable.',
    }),
  ),
  subAccountName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The sub account name this profile belongs to if applicable.',
    }),
  ),
  userName: Schema.optionalKey(Schema.String.annotate({ description: 'The user name.' })),
}).annotate({
  description:
    'A UserProfile resource lets you list all DFA user profiles that are associated with a Google user account. The profile_id needs to be specified in other API requests. ',
})

export type UserProfile = Schema.Schema.Type<typeof UserProfileSchema>

export const UserProfileListSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  items: Schema.optionalKey(
    Schema.Array(UserProfileSchema).annotate({
      description: 'The user profiles returned in this response.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userProfileList".',
    }),
  ),
}).annotate({ description: 'Represents the list of user profiles.' })

export type UserProfileList = Schema.Schema.Type<typeof UserProfileListSchema>

export const UserRolePermissionSchema = Schema.Struct({
  availability: Schema.optionalKey(
    Schema.Literals([
      'NOT_AVAILABLE_BY_DEFAULT',
      'ACCOUNT_BY_DEFAULT',
      'SUBACCOUNT_AND_ACCOUNT_BY_DEFAULT',
      'ACCOUNT_ALWAYS',
      'SUBACCOUNT_AND_ACCOUNT_ALWAYS',
      'USER_PROFILE_ONLY',
    ]).annotate({ description: 'Levels of availability for a user role permission.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of this user role permission.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userRolePermission".',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of this user role permission.' }),
  ),
  permissionGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of the permission group that this user role permission belongs to.',
    }),
  ),
}).annotate({ description: 'Contains properties of a user role permission.' })

export type UserRolePermission = Schema.Schema.Type<typeof UserRolePermissionSchema>

export const UserRoleSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Account ID of this user role. This is a read-only field that can be left blank.',
    }),
  ),
  defaultUserRole: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this is a default user role. Default user roles are created by the system for the account/subaccount and cannot be modified or deleted. Each default user role comes with a basic set of preassigned permissions.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of this user role. This is a read-only, auto-generated field.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userRole".',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of this user role. This is a required field. Must be less than 256 characters long. If this user role is under a subaccount, the name must be unique among sites of the same subaccount. Otherwise, this user role is a top-level user role, and the name must be unique among top-level user roles of the same account.',
    }),
  ),
  parentUserRoleId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of the user role that this user role is based on or copied from. This is a required field.',
    }),
  ),
  permissions: Schema.optionalKey(
    Schema.Array(UserRolePermissionSchema).annotate({
      description: 'List of permissions associated with this user role.',
    }),
  ),
  subaccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Subaccount ID of this user role. This is a read-only field that can be left blank.',
    }),
  ),
}).annotate({
  description: 'Contains properties of auser role, which is used to manage user access.',
})

export type UserRole = Schema.Schema.Type<typeof UserRoleSchema>

export const UserRolePermissionGroupSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of this user role permission.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userRolePermissionGroup".',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of this user role permission group.' }),
  ),
}).annotate({ description: 'Represents a grouping of related user role permissions.' })

export type UserRolePermissionGroup = Schema.Schema.Type<typeof UserRolePermissionGroupSchema>

export const UserRolePermissionGroupsListResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userRolePermissionGroupsListResponse".',
    }),
  ),
  userRolePermissionGroups: Schema.optionalKey(
    Schema.Array(UserRolePermissionGroupSchema).annotate({
      description: 'User role permission group collection.',
    }),
  ),
}).annotate({ description: 'User Role Permission Group List Response' })

export type UserRolePermissionGroupsListResponse = Schema.Schema.Type<
  typeof UserRolePermissionGroupsListResponseSchema
>

export const UserRolePermissionsListResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userRolePermissionsListResponse".',
    }),
  ),
  userRolePermissions: Schema.optionalKey(
    Schema.Array(UserRolePermissionSchema).annotate({
      description: 'User role permission collection.',
    }),
  ),
}).annotate({ description: 'User Role Permission List Response' })

export type UserRolePermissionsListResponse = Schema.Schema.Type<
  typeof UserRolePermissionsListResponseSchema
>

export const UserRolesListResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userRolesListResponse".',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Pagination token to be used for the next list operation.',
    }),
  ),
  userRoles: Schema.optionalKey(
    Schema.Array(UserRoleSchema).annotate({ description: 'User role collection.' }),
  ),
}).annotate({ description: 'User Role List Response' })

export type UserRolesListResponse = Schema.Schema.Type<typeof UserRolesListResponseSchema>

export const VideoFormatSchema = Schema.Struct({
  fileType: Schema.optionalKey(
    Schema.Literals(['FLV', 'THREEGPP', 'MP4', 'WEBM', 'M3U8']).annotate({
      description: 'File type of the video format.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'ID of the video format.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#videoFormat".',
    }),
  ),
  resolution: Schema.optionalKey(
    SizeSchema.annotate({ description: 'The resolution of this video format.' }),
  ),
  targetBitRate: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The target bit rate of this video format.',
    }),
  ),
}).annotate({ description: 'Contains information about supported video formats.' })

export type VideoFormat = Schema.Schema.Type<typeof VideoFormatSchema>

export const VideoFormatsListResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "dfareporting#videoFormatsListResponse".',
    }),
  ),
  videoFormats: Schema.optionalKey(
    Schema.Array(VideoFormatSchema).annotate({ description: 'Video format collection.' }),
  ),
}).annotate({ description: 'Video Format List Response' })

export type VideoFormatsListResponse = Schema.Schema.Type<typeof VideoFormatsListResponseSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/ddmconversions':
          'Manage DoubleClick Digital Marketing conversions',
        'https://www.googleapis.com/auth/dfareporting':
          'View and manage DoubleClick for Advertisers reports',
        'https://www.googleapis.com/auth/dfatrafficking':
          "View and manage your DoubleClick Campaign Manager's (DCM) display ad campaigns",
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/ddmconversions':
          'Manage DoubleClick Digital Marketing conversions',
        'https://www.googleapis.com/auth/dfareporting':
          'View and manage DoubleClick for Advertisers reports',
        'https://www.googleapis.com/auth/dfatrafficking':
          "View and manage your DoubleClick Campaign Manager's (DCM) display ad campaigns",
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getReportsReportIdFilesFileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ reportId: Schema.String, fileId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(FileSchema),
})

export const getUserprofilesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserProfileListSchema),
})

export const getUserprofilesProfileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserProfileSchema),
})

export const getUserprofilesProfileIdAccountActiveAdSummariesSummaryAccountIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ profileId: Schema.String, summaryAccountId: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(AccountActiveAdSummarySchema),
  })

export const getUserprofilesProfileIdAccountPermissionGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountPermissionGroupsListResponseSchema),
})

export const getUserprofilesProfileIdAccountPermissionGroupsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountPermissionGroupSchema),
})

export const getUserprofilesProfileIdAccountPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountPermissionsListResponseSchema),
})

export const getUserprofilesProfileIdAccountPermissionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountPermissionSchema),
})

export const getUserprofilesProfileIdAccountUserProfilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      active: Schema.optionalKey(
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
      ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      maxResults: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      searchString: Schema.optionalKey(Schema.String),
      sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
      sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
      subaccountId: Schema.optionalKey(Schema.String),
      userRoleId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountUserProfilesListResponseSchema),
})

export const putUserprofilesProfileIdAccountUserProfilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AccountUserProfileSchema),
  response: Schema.toStandardSchemaV1(AccountUserProfileSchema),
})

export const postUserprofilesProfileIdAccountUserProfilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AccountUserProfileSchema),
  response: Schema.toStandardSchemaV1(AccountUserProfileSchema),
})

export const patchUserprofilesProfileIdAccountUserProfilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      id: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(AccountUserProfileSchema),
  response: Schema.toStandardSchemaV1(AccountUserProfileSchema),
})

export const getUserprofilesProfileIdAccountUserProfilesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountUserProfileSchema),
})

export const getUserprofilesProfileIdAccountsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      active: Schema.optionalKey(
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
      ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      maxResults: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      searchString: Schema.optionalKey(Schema.String),
      sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
      sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountsListResponseSchema),
})

export const putUserprofilesProfileIdAccountsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AccountSchema),
  response: Schema.toStandardSchemaV1(AccountSchema),
})

export const patchUserprofilesProfileIdAccountsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      id: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(AccountSchema),
  response: Schema.toStandardSchemaV1(AccountSchema),
})

export const getUserprofilesProfileIdAccountsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountSchema),
})

export const getUserprofilesProfileIdAdsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      active: Schema.optionalKey(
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
      advertiserId: Schema.optionalKey(Schema.String),
      archived: Schema.optionalKey(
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
      audienceSegmentIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      campaignIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      compatibility: Schema.optionalKey(
        Schema.Literals([
          'DISPLAY',
          'DISPLAY_INTERSTITIAL',
          'APP',
          'APP_INTERSTITIAL',
          'IN_STREAM_VIDEO',
          'IN_STREAM_AUDIO',
        ]),
      ),
      creativeIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      creativeOptimizationConfigurationIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      dynamicClickTracker: Schema.optionalKey(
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
      ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      landingPageIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      maxResults: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      overriddenEventTagId: Schema.optionalKey(Schema.String),
      pageToken: Schema.optionalKey(Schema.String),
      placementIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      remarketingListIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      searchString: Schema.optionalKey(Schema.String),
      sizeIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
      sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
      sslCompliant: Schema.optionalKey(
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
      sslRequired: Schema.optionalKey(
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
      type: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'AD_SERVING_STANDARD_AD',
                'AD_SERVING_DEFAULT_AD',
                'AD_SERVING_CLICK_TRACKER',
                'AD_SERVING_TRACKING',
                'AD_SERVING_BRAND_SAFE_AD',
              ]),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AdsListResponseSchema),
})

export const putUserprofilesProfileIdAdsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AdSchema),
  response: Schema.toStandardSchemaV1(AdSchema),
})

export const postUserprofilesProfileIdAdsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AdSchema),
  response: Schema.toStandardSchemaV1(AdSchema),
})

export const patchUserprofilesProfileIdAdsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      id: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(AdSchema),
  response: Schema.toStandardSchemaV1(AdSchema),
})

export const getUserprofilesProfileIdAdsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AdSchema),
})

export const getUserprofilesProfileIdAdvertiserGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      maxResults: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      searchString: Schema.optionalKey(Schema.String),
      sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
      sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(AdvertiserGroupsListResponseSchema),
})

export const putUserprofilesProfileIdAdvertiserGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AdvertiserGroupSchema),
  response: Schema.toStandardSchemaV1(AdvertiserGroupSchema),
})

export const postUserprofilesProfileIdAdvertiserGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AdvertiserGroupSchema),
  response: Schema.toStandardSchemaV1(AdvertiserGroupSchema),
})

export const patchUserprofilesProfileIdAdvertiserGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      id: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(AdvertiserGroupSchema),
  response: Schema.toStandardSchemaV1(AdvertiserGroupSchema),
})

export const getUserprofilesProfileIdAdvertiserGroupsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AdvertiserGroupSchema),
})

export const deleteUserprofilesProfileIdAdvertiserGroupsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getUserprofilesProfileIdAdvertiserLandingPagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      advertiserIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      archived: Schema.optionalKey(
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
      campaignIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      maxResults: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      searchString: Schema.optionalKey(Schema.String),
      sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
      sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
      subaccountId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AdvertiserLandingPagesListResponseSchema),
})

export const putUserprofilesProfileIdAdvertiserLandingPagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(LandingPageSchema),
  response: Schema.toStandardSchemaV1(LandingPageSchema),
})

export const postUserprofilesProfileIdAdvertiserLandingPagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(LandingPageSchema),
  response: Schema.toStandardSchemaV1(LandingPageSchema),
})

export const patchUserprofilesProfileIdAdvertiserLandingPagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      id: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(LandingPageSchema),
  response: Schema.toStandardSchemaV1(LandingPageSchema),
})

export const getUserprofilesProfileIdAdvertiserLandingPagesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(LandingPageSchema),
})

export const getUserprofilesProfileIdAdvertisersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      advertiserGroupIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      floodlightConfigurationIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      includeAdvertisersWithoutGroupsOnly: Schema.optionalKey(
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
      maxResults: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      onlyParent: Schema.optionalKey(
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
      pageToken: Schema.optionalKey(Schema.String),
      searchString: Schema.optionalKey(Schema.String),
      sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
      sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
      status: Schema.optionalKey(Schema.Literals(['APPROVED', 'ON_HOLD'])),
      subaccountId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AdvertisersListResponseSchema),
})

export const putUserprofilesProfileIdAdvertisersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AdvertiserSchema),
  response: Schema.toStandardSchemaV1(AdvertiserSchema),
})

export const postUserprofilesProfileIdAdvertisersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AdvertiserSchema),
  response: Schema.toStandardSchemaV1(AdvertiserSchema),
})

export const patchUserprofilesProfileIdAdvertisersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      id: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(AdvertiserSchema),
  response: Schema.toStandardSchemaV1(AdvertiserSchema),
})

export const getUserprofilesProfileIdAdvertisersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AdvertiserSchema),
})

export const getUserprofilesProfileIdBrowsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(BrowsersListResponseSchema),
})

export const getUserprofilesProfileIdCampaignsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      advertiserGroupIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      advertiserIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      archived: Schema.optionalKey(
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
      atLeastOneOptimizationActivity: Schema.optionalKey(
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
      excludedIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      maxResults: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      overriddenEventTagId: Schema.optionalKey(Schema.String),
      pageToken: Schema.optionalKey(Schema.String),
      searchString: Schema.optionalKey(Schema.String),
      sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
      sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
      subaccountId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CampaignsListResponseSchema),
})

export const putUserprofilesProfileIdCampaignsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CampaignSchema),
  response: Schema.toStandardSchemaV1(CampaignSchema),
})

export const postUserprofilesProfileIdCampaignsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CampaignSchema),
  response: Schema.toStandardSchemaV1(CampaignSchema),
})

export const patchUserprofilesProfileIdCampaignsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      id: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(CampaignSchema),
  response: Schema.toStandardSchemaV1(CampaignSchema),
})

export const getUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociationsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ profileId: Schema.String, campaignId: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
        maxResults: Schema.optionalKey(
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
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ),
        ),
        pageToken: Schema.optionalKey(Schema.String),
        sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
      }),
    ),
    response: Schema.toStandardSchemaV1(CampaignCreativeAssociationsListResponseSchema),
  })

export const postUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociationsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ profileId: Schema.String, campaignId: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(CampaignCreativeAssociationSchema),
    response: Schema.toStandardSchemaV1(CampaignCreativeAssociationSchema),
  })

export const getUserprofilesProfileIdCampaignsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CampaignSchema),
})

export const getUserprofilesProfileIdChangeLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      action: Schema.optionalKey(
        Schema.Literals([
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
        ]),
      ),
      ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      maxChangeTime: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      minChangeTime: Schema.optionalKey(Schema.String),
      objectIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      objectType: Schema.optionalKey(
        Schema.Literals([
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
        ]),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      searchString: Schema.optionalKey(Schema.String),
      userProfileIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ChangeLogsListResponseSchema),
})

export const getUserprofilesProfileIdChangeLogsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ChangeLogSchema),
})

export const getUserprofilesProfileIdCitiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      countryDartIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      dartIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      namePrefix: Schema.optionalKey(Schema.String),
      regionDartIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CitiesListResponseSchema),
})

export const getUserprofilesProfileIdConnectionTypesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConnectionTypesListResponseSchema),
})

export const getUserprofilesProfileIdConnectionTypesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConnectionTypeSchema),
})

export const getUserprofilesProfileIdContentCategoriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      maxResults: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      searchString: Schema.optionalKey(Schema.String),
      sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
      sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(ContentCategoriesListResponseSchema),
})

export const putUserprofilesProfileIdContentCategoriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ContentCategorySchema),
  response: Schema.toStandardSchemaV1(ContentCategorySchema),
})

export const postUserprofilesProfileIdContentCategoriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ContentCategorySchema),
  response: Schema.toStandardSchemaV1(ContentCategorySchema),
})

export const patchUserprofilesProfileIdContentCategoriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      id: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(ContentCategorySchema),
  response: Schema.toStandardSchemaV1(ContentCategorySchema),
})

export const getUserprofilesProfileIdContentCategoriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ContentCategorySchema),
})

export const deleteUserprofilesProfileIdContentCategoriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postUserprofilesProfileIdConversionsBatchinsertHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ConversionsBatchInsertRequestSchema),
  response: Schema.toStandardSchemaV1(ConversionsBatchInsertResponseSchema),
})

export const postUserprofilesProfileIdConversionsBatchupdateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ConversionsBatchUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(ConversionsBatchUpdateResponseSchema),
})

export const getUserprofilesProfileIdCountriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CountriesListResponseSchema),
})

export const getUserprofilesProfileIdCountriesDartIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ profileId: Schema.String, dartId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CountrySchema),
})

export const postUserprofilesProfileIdCreativeAssetsAdvertiserIdCreativeAssetsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ profileId: Schema.String, advertiserId: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(CreativeAssetMetadataSchema),
  })

export const getUserprofilesProfileIdCreativeFieldsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      advertiserIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      maxResults: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      searchString: Schema.optionalKey(Schema.String),
      sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
      sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(CreativeFieldsListResponseSchema),
})

export const putUserprofilesProfileIdCreativeFieldsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreativeFieldSchema),
  response: Schema.toStandardSchemaV1(CreativeFieldSchema),
})

export const postUserprofilesProfileIdCreativeFieldsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreativeFieldSchema),
  response: Schema.toStandardSchemaV1(CreativeFieldSchema),
})

export const patchUserprofilesProfileIdCreativeFieldsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      id: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(CreativeFieldSchema),
  response: Schema.toStandardSchemaV1(CreativeFieldSchema),
})

export const getUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ profileId: Schema.String, creativeFieldId: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
        ids: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ),
        maxResults: Schema.optionalKey(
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
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ),
        ),
        pageToken: Schema.optionalKey(Schema.String),
        searchString: Schema.optionalKey(Schema.String),
        sortField: Schema.optionalKey(Schema.Literals(['ID', 'VALUE'])),
        sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
      }),
    ),
    response: Schema.toStandardSchemaV1(CreativeFieldValuesListResponseSchema),
  })

export const putUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ profileId: Schema.String, creativeFieldId: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(CreativeFieldValueSchema),
    response: Schema.toStandardSchemaV1(CreativeFieldValueSchema),
  })

export const postUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ profileId: Schema.String, creativeFieldId: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(CreativeFieldValueSchema),
    response: Schema.toStandardSchemaV1(CreativeFieldValueSchema),
  })

export const patchUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ profileId: Schema.String, creativeFieldId: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
        id: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(CreativeFieldValueSchema),
    response: Schema.toStandardSchemaV1(CreativeFieldValueSchema),
  })

export const getUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        profileId: Schema.String,
        creativeFieldId: Schema.String,
        id: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(CreativeFieldValueSchema),
  })

export const deleteUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        profileId: Schema.String,
        creativeFieldId: Schema.String,
        id: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const getUserprofilesProfileIdCreativeFieldsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CreativeFieldSchema),
})

export const deleteUserprofilesProfileIdCreativeFieldsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getUserprofilesProfileIdCreativeGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      advertiserIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      groupNumber: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(2)),
      ),
      ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      maxResults: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      searchString: Schema.optionalKey(Schema.String),
      sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
      sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(CreativeGroupsListResponseSchema),
})

export const putUserprofilesProfileIdCreativeGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreativeGroupSchema),
  response: Schema.toStandardSchemaV1(CreativeGroupSchema),
})

export const postUserprofilesProfileIdCreativeGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreativeGroupSchema),
  response: Schema.toStandardSchemaV1(CreativeGroupSchema),
})

export const patchUserprofilesProfileIdCreativeGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      id: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(CreativeGroupSchema),
  response: Schema.toStandardSchemaV1(CreativeGroupSchema),
})

export const getUserprofilesProfileIdCreativeGroupsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CreativeGroupSchema),
})

export const getUserprofilesProfileIdCreativesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      active: Schema.optionalKey(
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
      advertiserId: Schema.optionalKey(Schema.String),
      archived: Schema.optionalKey(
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
      campaignId: Schema.optionalKey(Schema.String),
      companionCreativeIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      creativeFieldIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      maxResults: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      renderingIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      searchString: Schema.optionalKey(Schema.String),
      sizeIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
      sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
      studioCreativeId: Schema.optionalKey(Schema.String),
      types: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
              ]),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CreativesListResponseSchema),
})

export const putUserprofilesProfileIdCreativesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreativeSchema),
  response: Schema.toStandardSchemaV1(CreativeSchema),
})

export const postUserprofilesProfileIdCreativesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreativeSchema),
  response: Schema.toStandardSchemaV1(CreativeSchema),
})

export const patchUserprofilesProfileIdCreativesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      id: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(CreativeSchema),
  response: Schema.toStandardSchemaV1(CreativeSchema),
})

export const getUserprofilesProfileIdCreativesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CreativeSchema),
})

export const postUserprofilesProfileIdCustomEventsBatchinsertHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CustomEventsBatchInsertRequestSchema),
  response: Schema.toStandardSchemaV1(CustomEventsBatchInsertResponseSchema),
})

export const postUserprofilesProfileIdDimensionvaluesQueryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100)),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(DimensionValueRequestSchema),
  response: Schema.toStandardSchemaV1(DimensionValueListSchema),
})

export const getUserprofilesProfileIdDirectorySitesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      acceptsInStreamVideoPlacements: Schema.optionalKey(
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
      acceptsInterstitialPlacements: Schema.optionalKey(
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
      acceptsPublisherPaidPlacements: Schema.optionalKey(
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
      active: Schema.optionalKey(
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
      dfpNetworkCode: Schema.optionalKey(Schema.String),
      ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      maxResults: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      searchString: Schema.optionalKey(Schema.String),
      sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
      sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(DirectorySitesListResponseSchema),
})

export const postUserprofilesProfileIdDirectorySitesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(DirectorySiteSchema),
  response: Schema.toStandardSchemaV1(DirectorySiteSchema),
})

export const getUserprofilesProfileIdDirectorySitesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DirectorySiteSchema),
})

export const getUserprofilesProfileIdDynamicTargetingKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      advertiserId: Schema.optionalKey(Schema.String),
      names: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      objectId: Schema.optionalKey(Schema.String),
      objectType: Schema.optionalKey(
        Schema.Literals(['OBJECT_ADVERTISER', 'OBJECT_AD', 'OBJECT_CREATIVE', 'OBJECT_PLACEMENT']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DynamicTargetingKeysListResponseSchema),
})

export const postUserprofilesProfileIdDynamicTargetingKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(DynamicTargetingKeySchema),
  response: Schema.toStandardSchemaV1(DynamicTargetingKeySchema),
})

export const deleteUserprofilesProfileIdDynamicTargetingKeysObjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ profileId: Schema.String, objectId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      name: Schema.String,
      objectType: Schema.Literals([
        'OBJECT_ADVERTISER',
        'OBJECT_AD',
        'OBJECT_CREATIVE',
        'OBJECT_PLACEMENT',
      ]),
    }),
  ),
})

export const getUserprofilesProfileIdEventTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      adId: Schema.optionalKey(Schema.String),
      advertiserId: Schema.optionalKey(Schema.String),
      campaignId: Schema.optionalKey(Schema.String),
      definitionsOnly: Schema.optionalKey(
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
      enabled: Schema.optionalKey(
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
      eventTagTypes: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'IMPRESSION_IMAGE_EVENT_TAG',
                'IMPRESSION_JAVASCRIPT_EVENT_TAG',
                'CLICK_THROUGH_EVENT_TAG',
              ]),
            ),
          ),
        ),
      ),
      ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      searchString: Schema.optionalKey(Schema.String),
      sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
      sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(EventTagsListResponseSchema),
})

export const putUserprofilesProfileIdEventTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(EventTagSchema),
  response: Schema.toStandardSchemaV1(EventTagSchema),
})

export const postUserprofilesProfileIdEventTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(EventTagSchema),
  response: Schema.toStandardSchemaV1(EventTagSchema),
})

export const patchUserprofilesProfileIdEventTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      id: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(EventTagSchema),
  response: Schema.toStandardSchemaV1(EventTagSchema),
})

export const getUserprofilesProfileIdEventTagsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EventTagSchema),
})

export const deleteUserprofilesProfileIdEventTagsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getUserprofilesProfileIdFilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(10)),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      scope: Schema.optionalKey(Schema.Literals(['ALL', 'MINE', 'SHARED_WITH_ME'])),
      sortField: Schema.optionalKey(Schema.Literals(['ID', 'LAST_MODIFIED_TIME'])),
      sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(FileListSchema),
})

export const getUserprofilesProfileIdFloodlightActivitiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      advertiserId: Schema.optionalKey(Schema.String),
      floodlightActivityGroupIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      floodlightActivityGroupName: Schema.optionalKey(Schema.String),
      floodlightActivityGroupTagString: Schema.optionalKey(Schema.String),
      floodlightActivityGroupType: Schema.optionalKey(Schema.Literals(['COUNTER', 'SALE'])),
      floodlightConfigurationId: Schema.optionalKey(Schema.String),
      ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      maxResults: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      searchString: Schema.optionalKey(Schema.String),
      sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
      sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
      tagString: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(FloodlightActivitiesListResponseSchema),
})

export const putUserprofilesProfileIdFloodlightActivitiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(FloodlightActivitySchema),
  response: Schema.toStandardSchemaV1(FloodlightActivitySchema),
})

export const postUserprofilesProfileIdFloodlightActivitiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(FloodlightActivitySchema),
  response: Schema.toStandardSchemaV1(FloodlightActivitySchema),
})

export const patchUserprofilesProfileIdFloodlightActivitiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      id: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(FloodlightActivitySchema),
  response: Schema.toStandardSchemaV1(FloodlightActivitySchema),
})

export const postUserprofilesProfileIdFloodlightActivitiesGeneratetagHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      floodlightActivityId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(FloodlightActivitiesGenerateTagResponseSchema),
})

export const getUserprofilesProfileIdFloodlightActivitiesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(FloodlightActivitySchema),
})

export const deleteUserprofilesProfileIdFloodlightActivitiesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getUserprofilesProfileIdFloodlightActivityGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      advertiserId: Schema.optionalKey(Schema.String),
      floodlightConfigurationId: Schema.optionalKey(Schema.String),
      ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      maxResults: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      searchString: Schema.optionalKey(Schema.String),
      sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
      sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
      type: Schema.optionalKey(Schema.Literals(['COUNTER', 'SALE'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(FloodlightActivityGroupsListResponseSchema),
})

export const putUserprofilesProfileIdFloodlightActivityGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(FloodlightActivityGroupSchema),
  response: Schema.toStandardSchemaV1(FloodlightActivityGroupSchema),
})

export const postUserprofilesProfileIdFloodlightActivityGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(FloodlightActivityGroupSchema),
  response: Schema.toStandardSchemaV1(FloodlightActivityGroupSchema),
})

export const patchUserprofilesProfileIdFloodlightActivityGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      id: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(FloodlightActivityGroupSchema),
  response: Schema.toStandardSchemaV1(FloodlightActivityGroupSchema),
})

export const getUserprofilesProfileIdFloodlightActivityGroupsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(FloodlightActivityGroupSchema),
})

export const getUserprofilesProfileIdFloodlightConfigurationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(FloodlightConfigurationsListResponseSchema),
})

export const putUserprofilesProfileIdFloodlightConfigurationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(FloodlightConfigurationSchema),
  response: Schema.toStandardSchemaV1(FloodlightConfigurationSchema),
})

export const patchUserprofilesProfileIdFloodlightConfigurationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      id: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(FloodlightConfigurationSchema),
  response: Schema.toStandardSchemaV1(FloodlightConfigurationSchema),
})

export const getUserprofilesProfileIdFloodlightConfigurationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(FloodlightConfigurationSchema),
})

export const getUserprofilesProfileIdLanguagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(LanguagesListResponseSchema),
})

export const getUserprofilesProfileIdMetrosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(MetrosListResponseSchema),
})

export const getUserprofilesProfileIdMobileAppsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      directories: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'UNKNOWN',
                'APPLE_APP_STORE',
                'GOOGLE_PLAY_STORE',
                'ROKU_APP_STORE',
                'AMAZON_FIRETV_APP_STORE',
                'PLAYSTATION_APP_STORE',
                'APPLE_TV_APP_STORE',
                'XBOX_APP_STORE',
                'SAMSUNG_TV_APP_STORE',
                'ANDROID_TV_APP_STORE',
                'GENERIC_CTV_APP_STORE',
              ]),
            ),
          ),
        ),
      ),
      ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      maxResults: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      searchString: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(MobileAppsListResponseSchema),
})

export const getUserprofilesProfileIdMobileAppsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(MobileAppSchema),
})

export const getUserprofilesProfileIdMobileCarriersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(MobileCarriersListResponseSchema),
})

export const getUserprofilesProfileIdMobileCarriersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(MobileCarrierSchema),
})

export const getUserprofilesProfileIdOperatingSystemVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperatingSystemVersionsListResponseSchema),
})

export const getUserprofilesProfileIdOperatingSystemVersionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperatingSystemVersionSchema),
})

export const getUserprofilesProfileIdOperatingSystemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperatingSystemsListResponseSchema),
})

export const getUserprofilesProfileIdOperatingSystemsDartIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ profileId: Schema.String, dartId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperatingSystemSchema),
})

export const getUserprofilesProfileIdPlacementGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      advertiserIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      archived: Schema.optionalKey(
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
      campaignIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      contentCategoryIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      directorySiteIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      maxEndDate: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(800)),
      ),
      maxStartDate: Schema.optionalKey(Schema.String),
      minEndDate: Schema.optionalKey(Schema.String),
      minStartDate: Schema.optionalKey(Schema.String),
      pageToken: Schema.optionalKey(Schema.String),
      placementGroupType: Schema.optionalKey(
        Schema.Literals(['PLACEMENT_PACKAGE', 'PLACEMENT_ROADBLOCK']),
      ),
      placementStrategyIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      pricingTypes: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'PRICING_TYPE_CPM',
                'PRICING_TYPE_CPC',
                'PRICING_TYPE_CPA',
                'PRICING_TYPE_FLAT_RATE_IMPRESSIONS',
                'PRICING_TYPE_FLAT_RATE_CLICKS',
                'PRICING_TYPE_CPM_ACTIVEVIEW',
              ]),
            ),
          ),
        ),
      ),
      searchString: Schema.optionalKey(Schema.String),
      siteIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
      sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(PlacementGroupsListResponseSchema),
})

export const putUserprofilesProfileIdPlacementGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PlacementGroupSchema),
  response: Schema.toStandardSchemaV1(PlacementGroupSchema),
})

export const postUserprofilesProfileIdPlacementGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PlacementGroupSchema),
  response: Schema.toStandardSchemaV1(PlacementGroupSchema),
})

export const patchUserprofilesProfileIdPlacementGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      id: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(PlacementGroupSchema),
  response: Schema.toStandardSchemaV1(PlacementGroupSchema),
})

export const getUserprofilesProfileIdPlacementGroupsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PlacementGroupSchema),
})

export const getUserprofilesProfileIdPlacementStrategiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      maxResults: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      searchString: Schema.optionalKey(Schema.String),
      sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
      sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(PlacementStrategiesListResponseSchema),
})

export const putUserprofilesProfileIdPlacementStrategiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PlacementStrategySchema),
  response: Schema.toStandardSchemaV1(PlacementStrategySchema),
})

export const postUserprofilesProfileIdPlacementStrategiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PlacementStrategySchema),
  response: Schema.toStandardSchemaV1(PlacementStrategySchema),
})

export const patchUserprofilesProfileIdPlacementStrategiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      id: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(PlacementStrategySchema),
  response: Schema.toStandardSchemaV1(PlacementStrategySchema),
})

export const getUserprofilesProfileIdPlacementStrategiesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PlacementStrategySchema),
})

export const deleteUserprofilesProfileIdPlacementStrategiesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getUserprofilesProfileIdPlacementsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      advertiserIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      archived: Schema.optionalKey(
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
      campaignIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      compatibilities: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'DISPLAY',
                'DISPLAY_INTERSTITIAL',
                'APP',
                'APP_INTERSTITIAL',
                'IN_STREAM_VIDEO',
                'IN_STREAM_AUDIO',
              ]),
            ),
          ),
        ),
      ),
      contentCategoryIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      directorySiteIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      groupIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      maxEndDate: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      maxStartDate: Schema.optionalKey(Schema.String),
      minEndDate: Schema.optionalKey(Schema.String),
      minStartDate: Schema.optionalKey(Schema.String),
      pageToken: Schema.optionalKey(Schema.String),
      paymentSource: Schema.optionalKey(
        Schema.Literals(['PLACEMENT_AGENCY_PAID', 'PLACEMENT_PUBLISHER_PAID']),
      ),
      placementStrategyIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      pricingTypes: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'PRICING_TYPE_CPM',
                'PRICING_TYPE_CPC',
                'PRICING_TYPE_CPA',
                'PRICING_TYPE_FLAT_RATE_IMPRESSIONS',
                'PRICING_TYPE_FLAT_RATE_CLICKS',
                'PRICING_TYPE_CPM_ACTIVEVIEW',
              ]),
            ),
          ),
        ),
      ),
      searchString: Schema.optionalKey(Schema.String),
      siteIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      sizeIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
      sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(PlacementsListResponseSchema),
})

export const putUserprofilesProfileIdPlacementsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PlacementSchema),
  response: Schema.toStandardSchemaV1(PlacementSchema),
})

export const postUserprofilesProfileIdPlacementsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PlacementSchema),
  response: Schema.toStandardSchemaV1(PlacementSchema),
})

export const patchUserprofilesProfileIdPlacementsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      id: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(PlacementSchema),
  response: Schema.toStandardSchemaV1(PlacementSchema),
})

export const postUserprofilesProfileIdPlacementsGeneratetagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      campaignId: Schema.optionalKey(Schema.String),
      placementIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      tagFormats: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
              ]),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PlacementsGenerateTagsResponseSchema),
})

export const getUserprofilesProfileIdPlacementsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PlacementSchema),
})

export const getUserprofilesProfileIdPlatformTypesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PlatformTypesListResponseSchema),
})

export const getUserprofilesProfileIdPlatformTypesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PlatformTypeSchema),
})

export const getUserprofilesProfileIdPostalCodesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PostalCodesListResponseSchema),
})

export const getUserprofilesProfileIdPostalCodesCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ profileId: Schema.String, code: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PostalCodeSchema),
})

export const getUserprofilesProfileIdProjectsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      advertiserIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      maxResults: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      searchString: Schema.optionalKey(Schema.String),
      sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
      sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectsListResponseSchema),
})

export const getUserprofilesProfileIdProjectsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectSchema),
})

export const getUserprofilesProfileIdProjectsProjectIdInventoryItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ profileId: Schema.String, projectId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      inPlan: Schema.optionalKey(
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
      maxResults: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      orderId: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      siteId: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
      sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
      type: Schema.optionalKey(
        Schema.Literals(['PLANNING_PLACEMENT_TYPE_REGULAR', 'PLANNING_PLACEMENT_TYPE_CREDIT']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(InventoryItemsListResponseSchema),
})

export const getUserprofilesProfileIdProjectsProjectIdInventoryItemsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ profileId: Schema.String, projectId: Schema.String, id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(InventoryItemSchema),
})

export const getUserprofilesProfileIdProjectsProjectIdOrderDocumentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ profileId: Schema.String, projectId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      approved: Schema.optionalKey(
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
      ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      maxResults: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      orderId: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      searchString: Schema.optionalKey(Schema.String),
      siteId: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
      sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(OrderDocumentsListResponseSchema),
})

export const getUserprofilesProfileIdProjectsProjectIdOrderDocumentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ profileId: Schema.String, projectId: Schema.String, id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OrderDocumentSchema),
})

export const getUserprofilesProfileIdProjectsProjectIdOrdersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ profileId: Schema.String, projectId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      maxResults: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      searchString: Schema.optionalKey(Schema.String),
      siteId: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
      sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(OrdersListResponseSchema),
})

export const getUserprofilesProfileIdProjectsProjectIdOrdersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ profileId: Schema.String, projectId: Schema.String, id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OrderSchema),
})

export const getUserprofilesProfileIdRegionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(RegionsListResponseSchema),
})

export const putUserprofilesProfileIdRemarketingListSharesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(RemarketingListShareSchema),
  response: Schema.toStandardSchemaV1(RemarketingListShareSchema),
})

export const patchUserprofilesProfileIdRemarketingListSharesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      id: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(RemarketingListShareSchema),
  response: Schema.toStandardSchemaV1(RemarketingListShareSchema),
})

export const getUserprofilesProfileIdRemarketingListSharesRemarketingListIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ profileId: Schema.String, remarketingListId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(RemarketingListShareSchema),
})

export const getUserprofilesProfileIdRemarketingListsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      advertiserId: Schema.String,
      active: Schema.optionalKey(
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
      floodlightActivityId: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      name: Schema.optionalKey(Schema.String),
      pageToken: Schema.optionalKey(Schema.String),
      sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
      sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(RemarketingListsListResponseSchema),
})

export const putUserprofilesProfileIdRemarketingListsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(RemarketingListSchema),
  response: Schema.toStandardSchemaV1(RemarketingListSchema),
})

export const postUserprofilesProfileIdRemarketingListsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(RemarketingListSchema),
  response: Schema.toStandardSchemaV1(RemarketingListSchema),
})

export const patchUserprofilesProfileIdRemarketingListsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      id: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(RemarketingListSchema),
  response: Schema.toStandardSchemaV1(RemarketingListSchema),
})

export const getUserprofilesProfileIdRemarketingListsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(RemarketingListSchema),
})

export const getUserprofilesProfileIdReportsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(10)),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      scope: Schema.optionalKey(Schema.Literals(['ALL', 'MINE'])),
      sortField: Schema.optionalKey(Schema.Literals(['ID', 'LAST_MODIFIED_TIME', 'NAME'])),
      sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReportListSchema),
})

export const postUserprofilesProfileIdReportsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReportSchema),
  response: Schema.toStandardSchemaV1(ReportSchema),
})

export const postUserprofilesProfileIdReportsCompatiblefieldsQueryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReportSchema),
  response: Schema.toStandardSchemaV1(CompatibleFieldsSchema),
})

export const getUserprofilesProfileIdReportsReportIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ profileId: Schema.String, reportId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReportSchema),
})

export const putUserprofilesProfileIdReportsReportIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ profileId: Schema.String, reportId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReportSchema),
  response: Schema.toStandardSchemaV1(ReportSchema),
})

export const deleteUserprofilesProfileIdReportsReportIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ profileId: Schema.String, reportId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const patchUserprofilesProfileIdReportsReportIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ profileId: Schema.String, reportId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReportSchema),
  response: Schema.toStandardSchemaV1(ReportSchema),
})

export const getUserprofilesProfileIdReportsReportIdFilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ profileId: Schema.String, reportId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(10)),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      sortField: Schema.optionalKey(Schema.Literals(['ID', 'LAST_MODIFIED_TIME'])),
      sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(FileListSchema),
})

export const getUserprofilesProfileIdReportsReportIdFilesFileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ profileId: Schema.String, reportId: Schema.String, fileId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(FileSchema),
})

export const postUserprofilesProfileIdReportsReportIdRunHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ profileId: Schema.String, reportId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      synchronous: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(FileSchema),
})

export const getUserprofilesProfileIdSitesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      acceptsInStreamVideoPlacements: Schema.optionalKey(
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
      acceptsInterstitialPlacements: Schema.optionalKey(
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
      acceptsPublisherPaidPlacements: Schema.optionalKey(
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
      adWordsSite: Schema.optionalKey(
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
      approved: Schema.optionalKey(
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
      campaignIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      directorySiteIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      maxResults: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      searchString: Schema.optionalKey(Schema.String),
      sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
      sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
      subaccountId: Schema.optionalKey(Schema.String),
      unmappedSite: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(SitesListResponseSchema),
})

export const putUserprofilesProfileIdSitesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SiteSchema),
  response: Schema.toStandardSchemaV1(SiteSchema),
})

export const postUserprofilesProfileIdSitesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SiteSchema),
  response: Schema.toStandardSchemaV1(SiteSchema),
})

export const patchUserprofilesProfileIdSitesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      id: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(SiteSchema),
  response: Schema.toStandardSchemaV1(SiteSchema),
})

export const getUserprofilesProfileIdSitesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SiteSchema),
})

export const getUserprofilesProfileIdSizesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      height: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(32767),
          ),
      ),
      iabStandard: Schema.optionalKey(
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
      ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      width: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(32767),
          ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SizesListResponseSchema),
})

export const postUserprofilesProfileIdSizesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SizeSchema),
  response: Schema.toStandardSchemaV1(SizeSchema),
})

export const getUserprofilesProfileIdSizesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SizeSchema),
})

export const getUserprofilesProfileIdSubaccountsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      maxResults: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      searchString: Schema.optionalKey(Schema.String),
      sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
      sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(SubaccountsListResponseSchema),
})

export const putUserprofilesProfileIdSubaccountsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SubaccountSchema),
  response: Schema.toStandardSchemaV1(SubaccountSchema),
})

export const postUserprofilesProfileIdSubaccountsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SubaccountSchema),
  response: Schema.toStandardSchemaV1(SubaccountSchema),
})

export const patchUserprofilesProfileIdSubaccountsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      id: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(SubaccountSchema),
  response: Schema.toStandardSchemaV1(SubaccountSchema),
})

export const getUserprofilesProfileIdSubaccountsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SubaccountSchema),
})

export const getUserprofilesProfileIdTargetableRemarketingListsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      advertiserId: Schema.String,
      active: Schema.optionalKey(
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
      maxResults: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      name: Schema.optionalKey(Schema.String),
      pageToken: Schema.optionalKey(Schema.String),
      sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
      sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(TargetableRemarketingListsListResponseSchema),
})

export const getUserprofilesProfileIdTargetableRemarketingListsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(TargetableRemarketingListSchema),
})

export const getUserprofilesProfileIdTargetingTemplatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      advertiserId: Schema.optionalKey(Schema.String),
      ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      maxResults: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      searchString: Schema.optionalKey(Schema.String),
      sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
      sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(TargetingTemplatesListResponseSchema),
})

export const putUserprofilesProfileIdTargetingTemplatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(TargetingTemplateSchema),
  response: Schema.toStandardSchemaV1(TargetingTemplateSchema),
})

export const postUserprofilesProfileIdTargetingTemplatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(TargetingTemplateSchema),
  response: Schema.toStandardSchemaV1(TargetingTemplateSchema),
})

export const patchUserprofilesProfileIdTargetingTemplatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      id: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(TargetingTemplateSchema),
  response: Schema.toStandardSchemaV1(TargetingTemplateSchema),
})

export const getUserprofilesProfileIdTargetingTemplatesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(TargetingTemplateSchema),
})

export const getUserprofilesProfileIdUserRolePermissionGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserRolePermissionGroupsListResponseSchema),
})

export const getUserprofilesProfileIdUserRolePermissionGroupsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserRolePermissionGroupSchema),
})

export const getUserprofilesProfileIdUserRolePermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserRolePermissionsListResponseSchema),
})

export const getUserprofilesProfileIdUserRolePermissionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserRolePermissionSchema),
})

export const getUserprofilesProfileIdUserRolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      accountUserRoleOnly: Schema.optionalKey(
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
      ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      maxResults: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      searchString: Schema.optionalKey(Schema.String),
      sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
      sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
      subaccountId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserRolesListResponseSchema),
})

export const putUserprofilesProfileIdUserRolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(UserRoleSchema),
  response: Schema.toStandardSchemaV1(UserRoleSchema),
})

export const postUserprofilesProfileIdUserRolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(UserRoleSchema),
  response: Schema.toStandardSchemaV1(UserRoleSchema),
})

export const patchUserprofilesProfileIdUserRolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      id: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(UserRoleSchema),
  response: Schema.toStandardSchemaV1(UserRoleSchema),
})

export const getUserprofilesProfileIdUserRolesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserRoleSchema),
})

export const deleteUserprofilesProfileIdUserRolesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getUserprofilesProfileIdVideoFormatsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoFormatsListResponseSchema),
})

export const getUserprofilesProfileIdVideoFormatsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      profileId: Schema.String,
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoFormatSchema),
})
