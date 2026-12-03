import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const LookbackConfigurationSchema = type({
  'clickDuration?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Lookback window, in days, from the last time a given user clicked on one of your ads. If you enter 0, clicks will not be considered as triggering events for floodlight tracking. If you leave this field blank, the default value for your account will be used. Acceptable values are 0 to 90, inclusive.',
  ),
  'postImpressionActivitiesDuration?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Lookback window, in days, from the last time a given user viewed one of your ads. If you enter 0, impressions will not be considered as triggering events for floodlight tracking. If you leave this field blank, the default value for your account will be used. Acceptable values are 0 to 90, inclusive.',
  ),
}).describe('Lookback configuration settings.')

export type LookbackConfiguration = typeof LookbackConfigurationSchema.infer

export const ReportsConfigurationSchema = type({
  'exposureToConversionEnabled?': type('boolean').describe(
    'Whether the exposure to conversion report is enabled. This report shows detailed pathway information on up to 10 of the most recent ad exposures seen by a user before converting.',
  ),
  'lookbackConfiguration?': LookbackConfigurationSchema.describe(
    'Default lookback windows for new advertisers in this account.',
  ),
  'reportGenerationTimeZoneId?': type('string').describe(
    'Report generation time zone ID of this account. This is a required field that can only be changed by a superuser. Acceptable values are: - "1" for "America/New_York" - "2" for "Europe/London" - "3" for "Europe/Paris" - "4" for "Africa/Johannesburg" - "5" for "Asia/Jerusalem" - "6" for "Asia/Shanghai" - "7" for "Asia/Hong_Kong" - "8" for "Asia/Tokyo" - "9" for "Australia/Sydney" - "10" for "Asia/Dubai" - "11" for "America/Los_Angeles" - "12" for "Pacific/Auckland" - "13" for "America/Sao_Paulo" - "16" for "America/Asuncion" - "17" for "America/Chicago" - "18" for "America/Denver" - "19" for "America/St_Johns" - "20" for "Asia/Dhaka" - "21" for "Asia/Jakarta" - "22" for "Asia/Kabul" - "23" for "Asia/Karachi" - "24" for "Asia/Calcutta" - "25" for "Asia/Pyongyang" - "26" for "Asia/Rangoon" - "27" for "Atlantic/Cape_Verde" - "28" for "Atlantic/South_Georgia" - "29" for "Australia/Adelaide" - "30" for "Australia/Lord_Howe" - "31" for "Europe/Moscow" - "32" for "Pacific/Kiritimati" - "35" for "Pacific/Norfolk" - "36" for "Pacific/Tongatapu" ',
  ),
}).describe('Reporting Configuration')

export type ReportsConfiguration = typeof ReportsConfigurationSchema.infer

export const AccountSchema = type({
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
  'id?': type('string').describe('ID of this account. This is a read-only, auto-generated field.'),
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
}).describe('Contains properties of a Campaign Manager account.')

export type Account = typeof AccountSchema.infer

export const AccountActiveAdSummarySchema = type({
  'accountId?': type('string').describe('ID of the account.'),
  'activeAds?': type('string').describe('Ads that have been activated for the account'),
  'activeAdsLimitTier?': type(
    "'ACTIVE_ADS_TIER_40K' | 'ACTIVE_ADS_TIER_75K' | 'ACTIVE_ADS_TIER_100K' | 'ACTIVE_ADS_TIER_200K' | 'ACTIVE_ADS_TIER_300K' | 'ACTIVE_ADS_TIER_500K' | 'ACTIVE_ADS_TIER_750K' | 'ACTIVE_ADS_TIER_1M'",
  ).describe('Maximum number of active ads allowed for the account.'),
  'availableAds?': type('string').describe('Ads that can be activated for the account.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountActiveAdSummary".',
  ),
}).describe('Gets a summary of active ads in an account.')

export type AccountActiveAdSummary = typeof AccountActiveAdSummarySchema.infer

export const AccountPermissionSchema = type({
  'accountProfiles?': type("'ACCOUNT_PROFILE_BASIC' | 'ACCOUNT_PROFILE_STANDARD'")
    .array()
    .describe(
      'Account profiles associated with this account permission. Possible values are: - "ACCOUNT_PROFILE_BASIC" - "ACCOUNT_PROFILE_STANDARD" ',
    ),
  'id?': type('string').describe('ID of this account permission.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountPermission".',
  ),
  'level?': type("'USER' | 'ADMINISTRATOR'").describe(
    'Administrative level required to enable this account permission.',
  ),
  'name?': type('string').describe('Name of this account permission.'),
  'permissionGroupId?': type('string').describe('Permission group of this account permission.'),
}).describe(
  'AccountPermissions contains information about a particular account permission. Some features of Campaign Manager require an account permission to be present in the account.',
)

export type AccountPermission = typeof AccountPermissionSchema.infer

export const AccountPermissionGroupSchema = type({
  'id?': type('string').describe('ID of this account permission group.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountPermissionGroup".',
  ),
  'name?': type('string').describe('Name of this account permission group.'),
}).describe(
  'AccountPermissionGroups contains a mapping of permission group IDs to names. A permission group is a grouping of account permissions.',
)

export type AccountPermissionGroup = typeof AccountPermissionGroupSchema.infer

export const AccountPermissionGroupsListResponseSchema = type({
  'accountPermissionGroups?': type(AccountPermissionGroupSchema)
    .array()
    .describe('Account permission group collection.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountPermissionGroupsListResponse".',
  ),
}).describe('Account Permission Group List Response')

export type AccountPermissionGroupsListResponse =
  typeof AccountPermissionGroupsListResponseSchema.infer

export const AccountPermissionsListResponseSchema = type({
  'accountPermissions?': type(AccountPermissionSchema)
    .array()
    .describe('Account permission collection.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountPermissionsListResponse".',
  ),
}).describe('Account Permission List Response')

export type AccountPermissionsListResponse = typeof AccountPermissionsListResponseSchema.infer

export const ObjectFilterSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#objectFilter".',
  ),
  'objectIds?': type('string[]').describe(
    'Applicable when status is ASSIGNED. The user has access to objects with these object IDs.',
  ),
  'status?': type("'NONE' | 'ASSIGNED' | 'ALL'").describe(
    'Status of the filter. NONE means the user has access to none of the objects. ALL means the user has access to all objects. ASSIGNED means the user has access to the objects with IDs in the objectIds list.',
  ),
}).describe('Object Filter.')

export type ObjectFilter = typeof ObjectFilterSchema.infer

export const AccountUserProfileSchema = type({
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
  ).describe('User type of the user profile. This is a read-only field that can be left blank.'),
  'userRoleFilter?': ObjectFilterSchema.describe(
    'Filter that describes which user roles are visible to the user profile.',
  ),
  'userRoleId?': type('string').describe(
    'User role ID of the user profile. This is a required field.',
  ),
}).describe(
  'AccountUserProfiles contains properties of a Campaign Manager user profile. This resource is specifically for managing user profiles, whereas UserProfiles is for accessing the API.',
)

export type AccountUserProfile = typeof AccountUserProfileSchema.infer

export const AccountUserProfilesListResponseSchema = type({
  'accountUserProfiles?': type(AccountUserProfileSchema)
    .array()
    .describe('Account user profile collection.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountUserProfilesListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'Pagination token to be used for the next list operation.',
  ),
}).describe('Account User Profile List Response')

export type AccountUserProfilesListResponse = typeof AccountUserProfilesListResponseSchema.infer

export const AccountsListResponseSchema = type({
  'accounts?': type(AccountSchema).array().describe('Account collection.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountsListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'Pagination token to be used for the next list operation.',
  ),
}).describe('Account List Response')

export type AccountsListResponse = typeof AccountsListResponseSchema.infer

export const DimensionValueSchema = type({
  'dimensionName?': type('string').describe('The name of the dimension.'),
  'etag?': type('string').describe('The eTag of this response for caching purposes.'),
  'id?': type('string').describe('The ID associated with the value if available.'),
  'kind?': type('string').describe(
    'The kind of resource this is, in this case dfareporting#dimensionValue.',
  ),
  'matchType?': type("'EXACT' | 'BEGINS_WITH' | 'CONTAINS' | 'WILDCARD_EXPRESSION'").describe(
    "Determines how the 'value' field is matched when filtering. If not specified, defaults to EXACT. If set to WILDCARD_EXPRESSION, '*' is allowed as a placeholder for variable length character sequences, and it can be escaped with a backslash. Note, only paid search dimensions ('dfa:paidSearch*') allow a matchType other than EXACT.",
  ),
  'value?': type('string').describe('The value of the dimension.'),
}).describe('Represents a DimensionValue resource.')

export type DimensionValue = typeof DimensionValueSchema.infer

export const ActivitiesSchema = type({
  'filters?': type(DimensionValueSchema)
    .array()
    .describe(
      'List of activity filters. The dimension values need to be all either of type "dfa:activity" or "dfa:activityGroup".',
    ),
  'kind?': type('string').describe(
    'The kind of resource this is, in this case dfareporting#activities.',
  ),
  'metricNames?': type('string[]').describe('List of names of floodlight activity metrics.'),
}).describe('Represents an activity group.')

export type Activities = typeof ActivitiesSchema.infer

export const ClickThroughUrlSchema = type({
  'computedClickThroughUrl?': type('string').describe(
    "Read-only convenience field representing the actual URL that will be used for this click-through. The URL is computed as follows: - If defaultLandingPage is enabled then the campaign's default landing page URL is assigned to this field. - If defaultLandingPage is not enabled and a landingPageId is specified then that landing page's URL is assigned to this field. - If neither of the above cases apply, then the customClickThroughUrl is assigned to this field. ",
  ),
  'customClickThroughUrl?': type('string').describe(
    'Custom click-through URL. Applicable if the defaultLandingPage field is set to false and the landingPageId field is left unset.',
  ),
  'defaultLandingPage?': type('boolean').describe(
    'Whether the campaign default landing page is used.',
  ),
  'landingPageId?': type('string').describe(
    'ID of the landing page for the click-through URL. Applicable if the defaultLandingPage field is set to false.',
  ),
}).describe('Click-through URL')

export type ClickThroughUrl = typeof ClickThroughUrlSchema.infer

export const ClickThroughUrlSuffixPropertiesSchema = type({
  'clickThroughUrlSuffix?': type('string').describe(
    "Click-through URL suffix to apply to all ads in this entity's scope. Must be less than 128 characters long.",
  ),
  'overrideInheritedSuffix?': type('boolean').describe(
    'Whether this entity should override the inherited click-through URL suffix with its own defined value.',
  ),
}).describe('Click Through URL Suffix settings.')

export type ClickThroughUrlSuffixProperties = typeof ClickThroughUrlSuffixPropertiesSchema.infer

export const LastModifiedInfoSchema = type({
  'time?': type('string').describe('Timestamp of the last change in milliseconds since epoch.'),
}).describe('Modification timestamp.')

export type LastModifiedInfo = typeof LastModifiedInfoSchema.infer

export const CreativeGroupAssignmentSchema = type({
  'creativeGroupId?': type('string').describe('ID of the creative group to be assigned.'),
  'creativeGroupNumber?': type("'CREATIVE_GROUP_ONE' | 'CREATIVE_GROUP_TWO'").describe(
    'Creative group number of the creative group assignment.',
  ),
}).describe('Creative Group Assignment.')

export type CreativeGroupAssignment = typeof CreativeGroupAssignmentSchema.infer

export const CompanionClickThroughOverrideSchema = type({
  'clickThroughUrl?': ClickThroughUrlSchema.describe(
    'Click-through URL of this companion click-through override.',
  ),
  'creativeId?': type('string').describe(
    'ID of the creative for this companion click-through override.',
  ),
}).describe('Companion Click-through override.')

export type CompanionClickThroughOverride = typeof CompanionClickThroughOverrideSchema.infer

export const RichMediaExitOverrideSchema = type({
  'clickThroughUrl?': ClickThroughUrlSchema.describe(
    'Click-through URL of this rich media exit override. Applicable if the enabled field is set to true.',
  ),
  'enabled?': type('boolean').describe(
    'Whether to use the clickThroughUrl. If false, the creative-level exit will be used.',
  ),
  'exitId?': type('string').describe(
    'ID for the override to refer to a specific exit in the creative.',
  ),
}).describe('Rich Media Exit Override.')

export type RichMediaExitOverride = typeof RichMediaExitOverrideSchema.infer

export const CreativeAssignmentSchema = type({
  'active?': type('boolean').describe(
    "Whether this creative assignment is active. When true, the creative will be included in the ad's rotation.",
  ),
  'applyEventTags?': type('boolean').describe(
    'Whether applicable event tags should fire when this creative assignment is rendered. If this value is unset when the ad is inserted or updated, it will default to true for all creative types EXCEPT for INTERNAL_REDIRECT, INTERSTITIAL_INTERNAL_REDIRECT, and INSTREAM_VIDEO.',
  ),
  'clickThroughUrl?': ClickThroughUrlSchema.describe(
    'Click-through URL of the creative assignment.',
  ),
  'companionCreativeOverrides?': type(CompanionClickThroughOverrideSchema)
    .array()
    .describe(
      'Companion creative overrides for this creative assignment. Applicable to video ads.',
    ),
  'creativeGroupAssignments?': type(CreativeGroupAssignmentSchema)
    .array()
    .describe(
      'Creative group assignments for this creative assignment. Only one assignment per creative group number is allowed for a maximum of two assignments.',
    ),
  'creativeId?': type('string').describe(
    'ID of the creative to be assigned. This is a required field.',
  ),
  'creativeIdDimensionValue?': DimensionValueSchema.describe(
    'Dimension value for the ID of the creative. This is a read-only, auto-generated field.',
  ),
  'endTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'richMediaExitOverrides?': type(RichMediaExitOverrideSchema)
    .array()
    .describe(
      'Rich media exit overrides for this creative assignment. Applicable when the creative type is any of the following: - DISPLAY - RICH_MEDIA_INPAGE - RICH_MEDIA_INPAGE_FLOATING - RICH_MEDIA_IM_EXPAND - RICH_MEDIA_EXPANDING - RICH_MEDIA_INTERSTITIAL_FLOAT - RICH_MEDIA_MOBILE_IN_APP - RICH_MEDIA_MULTI_FLOATING - RICH_MEDIA_PEEL_DOWN - VPAID_LINEAR - VPAID_NON_LINEAR ',
    ),
  'sequence?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Sequence number of the creative assignment, applicable when the rotation type is CREATIVE_ROTATION_TYPE_SEQUENTIAL. Acceptable values are 1 to 65535, inclusive.',
  ),
  'sslCompliant?': type('boolean').describe(
    'Whether the creative to be assigned is SSL-compliant. This is a read-only field that is auto-generated when the ad is inserted or updated.',
  ),
  'startTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'weight?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Weight of the creative assignment, applicable when the rotation type is CREATIVE_ROTATION_TYPE_RANDOM. Value must be greater than or equal to 1.',
  ),
}).describe('Creative Assignment.')

export type CreativeAssignment = typeof CreativeAssignmentSchema.infer

export const CreativeRotationSchema = type({
  'creativeAssignments?': type(CreativeAssignmentSchema)
    .array()
    .describe('Creative assignments in this creative rotation.'),
  'creativeOptimizationConfigurationId?': type('string').describe(
    "Creative optimization configuration that is used by this ad. It should refer to one of the existing optimization configurations in the ad's campaign. If it is unset or set to 0, then the campaign's default optimization configuration will be used for this ad.",
  ),
  'type?': type("'CREATIVE_ROTATION_TYPE_SEQUENTIAL' | 'CREATIVE_ROTATION_TYPE_RANDOM'").describe(
    'Type of creative rotation. Can be used to specify whether to use sequential or random rotation.',
  ),
  'weightCalculationStrategy?': type(
    "'WEIGHT_STRATEGY_EQUAL' | 'WEIGHT_STRATEGY_CUSTOM' | 'WEIGHT_STRATEGY_HIGHEST_CTR' | 'WEIGHT_STRATEGY_OPTIMIZED'",
  ).describe('Strategy for calculating weights. Used with CREATIVE_ROTATION_TYPE_RANDOM.'),
}).describe('Creative Rotation.')

export type CreativeRotation = typeof CreativeRotationSchema.infer

export const DayPartTargetingSchema = type({
  'daysOfWeek?': type(
    "'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY'",
  )
    .array()
    .describe(
      'Days of the week when the ad will serve. Acceptable values are: - "SUNDAY" - "MONDAY" - "TUESDAY" - "WEDNESDAY" - "THURSDAY" - "FRIDAY" - "SATURDAY" ',
    ),
  'hoursOfDay?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'Hours of the day when the ad will serve, where 0 is midnight to 1 AM and 23 is 11 PM to midnight. Can be specified with days of week, in which case the ad would serve during these hours on the specified days. For example if Monday, Wednesday, Friday are the days of week specified and 9-10am, 3-5pm (hours 9, 15, and 16) is specified, the ad would serve Monday, Wednesdays, and Fridays at 9-10am and 3-5pm. Acceptable values are 0 to 23, inclusive.',
    ),
  'userLocalTime?': type('boolean').describe(
    "Whether or not to use the user's local time. If false, the America/New York time zone applies.",
  ),
}).describe('Day Part Targeting.')

export type DayPartTargeting = typeof DayPartTargetingSchema.infer

export const DefaultClickThroughEventTagPropertiesSchema = type({
  'defaultClickThroughEventTagId?': type('string').describe(
    "ID of the click-through event tag to apply to all ads in this entity's scope.",
  ),
  'overrideInheritedEventTag?': type('boolean').describe(
    'Whether this entity should override the inherited default click-through event tag with its own defined value.',
  ),
}).describe(
  "Properties of inheriting and overriding the default click-through event tag. A campaign may override the event tag defined at the advertiser level, and an ad may also override the campaign's setting further.",
)

export type DefaultClickThroughEventTagProperties =
  typeof DefaultClickThroughEventTagPropertiesSchema.infer

export const FrequencyCapSchema = type({
  'duration?': type('string').describe(
    'Duration of time, in seconds, for this frequency cap. The maximum duration is 90 days. Acceptable values are 1 to 7776000, inclusive.',
  ),
  'impressions?': type('string').describe(
    'Number of times an individual user can be served the ad within the specified duration. Acceptable values are 1 to 15, inclusive.',
  ),
}).describe('Frequency Cap.')

export type FrequencyCap = typeof FrequencyCapSchema.infer

export const DeliveryScheduleSchema = type({
  'frequencyCap?': FrequencyCapSchema.describe(
    'Limit on the number of times an individual user can be served the ad within a specified period of time.',
  ),
  'hardCutoff?': type('boolean').describe(
    'Whether or not hard cutoff is enabled. If true, the ad will not serve after the end date and time. Otherwise the ad will continue to be served until it has reached its delivery goals.',
  ),
  'impressionRatio?': type('string').describe(
    'Impression ratio for this ad. This ratio determines how often each ad is served relative to the others. For example, if ad A has an impression ratio of 1 and ad B has an impression ratio of 3, then Campaign Manager will serve ad B three times as often as ad A. Acceptable values are 1 to 10, inclusive.',
  ),
  'priority?': type(
    "'AD_PRIORITY_01' | 'AD_PRIORITY_02' | 'AD_PRIORITY_03' | 'AD_PRIORITY_04' | 'AD_PRIORITY_05' | 'AD_PRIORITY_06' | 'AD_PRIORITY_07' | 'AD_PRIORITY_08' | 'AD_PRIORITY_09' | 'AD_PRIORITY_10' | 'AD_PRIORITY_11' | 'AD_PRIORITY_12' | 'AD_PRIORITY_13' | 'AD_PRIORITY_14' | 'AD_PRIORITY_15' | 'AD_PRIORITY_16'",
  ).describe(
    'Serving priority of an ad, with respect to other ads. The lower the priority number, the greater the priority with which it is served.',
  ),
}).describe('Delivery Schedule.')

export type DeliverySchedule = typeof DeliveryScheduleSchema.infer

export const EventTagOverrideSchema = type({
  'enabled?': type('boolean').describe('Whether this override is enabled.'),
  'id?': type('string').describe(
    'ID of this event tag override. This is a read-only, auto-generated field.',
  ),
}).describe('Event tag override information.')

export type EventTagOverride = typeof EventTagOverrideSchema.infer

export const CitySchema = type({
  'countryCode?': type('string').describe(
    'Country code of the country to which this city belongs.',
  ),
  'countryDartId?': type('string').describe('DART ID of the country to which this city belongs.'),
  'dartId?': type('string').describe(
    'DART ID of this city. This is the ID used for targeting and generating reports.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#city".',
  ),
  'metroCode?': type('string').describe(
    'Metro region code of the metro region (DMA) to which this city belongs.',
  ),
  'metroDmaId?': type('string').describe(
    'ID of the metro region (DMA) to which this city belongs.',
  ),
  'name?': type('string').describe('Name of this city.'),
  'regionCode?': type('string').describe('Region code of the region to which this city belongs.'),
  'regionDartId?': type('string').describe('DART ID of the region to which this city belongs.'),
}).describe('Contains information about a city that can be targeted by ads.')

export type City = typeof CitySchema.infer

export const CountrySchema = type({
  'countryCode?': type('string').describe('Country code.'),
  'dartId?': type('string').describe(
    'DART ID of this country. This is the ID used for targeting and generating reports.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#country".',
  ),
  'name?': type('string').describe('Name of this country.'),
  'sslEnabled?': type('boolean').describe(
    'Whether ad serving supports secure servers in this country.',
  ),
}).describe('Contains information about a country that can be targeted by ads.')

export type Country = typeof CountrySchema.infer

export const MetroSchema = type({
  'countryCode?': type('string').describe(
    'Country code of the country to which this metro region belongs.',
  ),
  'countryDartId?': type('string').describe(
    'DART ID of the country to which this metro region belongs.',
  ),
  'dartId?': type('string').describe('DART ID of this metro region.'),
  'dmaId?': type('string').describe(
    'DMA ID of this metro region. This is the ID used for targeting and generating reports, and is equivalent to metro_code.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#metro".',
  ),
  'metroCode?': type('string').describe(
    'Metro code of this metro region. This is equivalent to dma_id.',
  ),
  'name?': type('string').describe('Name of this metro region.'),
}).describe('Contains information about a metro region that can be targeted by ads.')

export type Metro = typeof MetroSchema.infer

export const PostalCodeSchema = type({
  'code?': type('string').describe('Postal code. This is equivalent to the id field.'),
  'countryCode?': type('string').describe(
    'Country code of the country to which this postal code belongs.',
  ),
  'countryDartId?': type('string').describe(
    'DART ID of the country to which this postal code belongs.',
  ),
  'id?': type('string').describe('ID of this postal code.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#postalCode".',
  ),
}).describe('Contains information about a postal code that can be targeted by ads.')

export type PostalCode = typeof PostalCodeSchema.infer

export const RegionSchema = type({
  'countryCode?': type('string').describe(
    'Country code of the country to which this region belongs.',
  ),
  'countryDartId?': type('string').describe('DART ID of the country to which this region belongs.'),
  'dartId?': type('string').describe('DART ID of this region.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#region".',
  ),
  'name?': type('string').describe('Name of this region.'),
  'regionCode?': type('string').describe('Region code.'),
}).describe('Contains information about a region that can be targeted by ads.')

export type Region = typeof RegionSchema.infer

export const GeoTargetingSchema = type({
  'cities?': type(CitySchema)
    .array()
    .describe(
      'Cities to be targeted. For each city only dartId is required. The other fields are populated automatically when the ad is inserted or updated. If targeting a city, do not target or exclude the country of the city, and do not target the metro or region of the city.',
    ),
  'countries?': type(CountrySchema)
    .array()
    .describe(
      'Countries to be targeted or excluded from targeting, depending on the setting of the excludeCountries field. For each country only dartId is required. The other fields are populated automatically when the ad is inserted or updated. If targeting or excluding a country, do not target regions, cities, metros, or postal codes in the same country.',
    ),
  'excludeCountries?': type('boolean').describe(
    'Whether or not to exclude the countries in the countries field from targeting. If false, the countries field refers to countries which will be targeted by the ad.',
  ),
  'metros?': type(MetroSchema)
    .array()
    .describe(
      'Metros to be targeted. For each metro only dmaId is required. The other fields are populated automatically when the ad is inserted or updated. If targeting a metro, do not target or exclude the country of the metro.',
    ),
  'postalCodes?': type(PostalCodeSchema)
    .array()
    .describe(
      'Postal codes to be targeted. For each postal code only id is required. The other fields are populated automatically when the ad is inserted or updated. If targeting a postal code, do not target or exclude the country of the postal code.',
    ),
  'regions?': type(RegionSchema)
    .array()
    .describe(
      'Regions to be targeted. For each region only dartId is required. The other fields are populated automatically when the ad is inserted or updated. If targeting a region, do not target or exclude the country of the region.',
    ),
}).describe('Geographical Targeting.')

export type GeoTargeting = typeof GeoTargetingSchema.infer

export const KeyValueTargetingExpressionSchema = type({
  'expression?': type('string').describe('Keyword expression being targeted by the ad.'),
}).describe('Key Value Targeting Expression.')

export type KeyValueTargetingExpression = typeof KeyValueTargetingExpressionSchema.infer

export const LanguageSchema = type({
  'id?': type('string').describe(
    'Language ID of this language. This is the ID used for targeting and generating reports.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#language".',
  ),
  'languageCode?': type('string').describe(
    'Format of language code is an ISO 639 two-letter language code optionally followed by an underscore followed by an ISO 3166 code. Examples are "en" for English or "zh_CN" for Simplified Chinese.',
  ),
  'name?': type('string').describe('Name of this language.'),
}).describe('Contains information about a language that can be targeted by ads.')

export type Language = typeof LanguageSchema.infer

export const LanguageTargetingSchema = type({
  'languages?': type(LanguageSchema)
    .array()
    .describe(
      'Languages that this ad targets. For each language only languageId is required. The other fields are populated automatically when the ad is inserted or updated.',
    ),
}).describe('Language Targeting.')

export type LanguageTargeting = typeof LanguageTargetingSchema.infer

export const PlacementAssignmentSchema = type({
  'active?': type('boolean').describe(
    "Whether this placement assignment is active. When true, the placement will be included in the ad's rotation.",
  ),
  'placementId?': type('string').describe(
    'ID of the placement to be assigned. This is a required field.',
  ),
  'placementIdDimensionValue?': DimensionValueSchema.describe(
    'Dimension value for the ID of the placement. This is a read-only, auto-generated field.',
  ),
  'sslRequired?': type('boolean').describe(
    'Whether the placement to be assigned requires SSL. This is a read-only field that is auto-generated when the ad is inserted or updated.',
  ),
}).describe('Placement Assignment.')

export type PlacementAssignment = typeof PlacementAssignmentSchema.infer

export const ListTargetingExpressionSchema = type({
  'expression?': type('string').describe(
    'Expression describing which lists are being targeted by the ad.',
  ),
}).describe('Remarketing List Targeting Expression.')

export type ListTargetingExpression = typeof ListTargetingExpressionSchema.infer

export const SizeSchema = type({
  'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Height of this size. Acceptable values are 0 to 32767, inclusive.',
  ),
  'iab?': type('boolean').describe('IAB standard size. This is a read-only, auto-generated field.'),
  'id?': type('string').describe('ID of this size. This is a read-only, auto-generated field.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#size".',
  ),
  'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Width of this size. Acceptable values are 0 to 32767, inclusive.',
  ),
}).describe('Represents the dimensions of ads, placements, creatives, or creative assets.')

export type Size = typeof SizeSchema.infer

export const BrowserSchema = type({
  'browserVersionId?': type('string').describe(
    'ID referring to this grouping of browser and version numbers. This is the ID used for targeting.',
  ),
  'dartId?': type('string').describe(
    'DART ID of this browser. This is the ID used when generating reports.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#browser".',
  ),
  'majorVersion?': type('string').describe(
    "Major version number (leftmost number) of this browser. For example, for Chrome 5.0.376.86 beta, this field should be set to 5. An asterisk (*) may be used to target any version number, and a question mark (?) may be used to target cases where the version number cannot be identified. For example, Chrome *.* targets any version of Chrome: 1.2, 2.5, 3.5, and so on. Chrome 3.* targets Chrome 3.1, 3.5, but not 4.0. Firefox ?.? targets cases where the ad server knows the browser is Firefox but can't tell which version it is.",
  ),
  'minorVersion?': type('string').describe(
    "Minor version number (number after first dot on left) of this browser. For example, for Chrome 5.0.375.86 beta, this field should be set to 0. An asterisk (*) may be used to target any version number, and a question mark (?) may be used to target cases where the version number cannot be identified. For example, Chrome *.* targets any version of Chrome: 1.2, 2.5, 3.5, and so on. Chrome 3.* targets Chrome 3.1, 3.5, but not 4.0. Firefox ?.? targets cases where the ad server knows the browser is Firefox but can't tell which version it is.",
  ),
  'name?': type('string').describe('Name of this browser.'),
}).describe('Contains information about a browser that can be targeted by ads.')

export type Browser = typeof BrowserSchema.infer

export const ConnectionTypeSchema = type({
  'id?': type('string').describe('ID of this connection type.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#connectionType".',
  ),
  'name?': type('string').describe('Name of this connection type.'),
}).describe(
  'Contains information about an internet connection type that can be targeted by ads. Clients can use the connection type to target mobile vs. broadband users.',
)

export type ConnectionType = typeof ConnectionTypeSchema.infer

export const MobileCarrierSchema = type({
  'countryCode?': type('string').describe(
    'Country code of the country to which this mobile carrier belongs.',
  ),
  'countryDartId?': type('string').describe(
    'DART ID of the country to which this mobile carrier belongs.',
  ),
  'id?': type('string').describe('ID of this mobile carrier.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#mobileCarrier".',
  ),
  'name?': type('string').describe('Name of this mobile carrier.'),
}).describe('Contains information about a mobile carrier that can be targeted by ads.')

export type MobileCarrier = typeof MobileCarrierSchema.infer

export const OperatingSystemSchema = type({
  'dartId?': type('string').describe(
    'DART ID of this operating system. This is the ID used for targeting.',
  ),
  'desktop?': type('boolean').describe('Whether this operating system is for desktop.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#operatingSystem".',
  ),
  'mobile?': type('boolean').describe('Whether this operating system is for mobile.'),
  'name?': type('string').describe('Name of this operating system.'),
}).describe('Contains information about an operating system that can be targeted by ads.')

export type OperatingSystem = typeof OperatingSystemSchema.infer

export const OperatingSystemVersionSchema = type({
  'id?': type('string').describe('ID of this operating system version.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#operatingSystemVersion".',
  ),
  'majorVersion?': type('string').describe(
    'Major version (leftmost number) of this operating system version.',
  ),
  'minorVersion?': type('string').describe(
    'Minor version (number after the first dot) of this operating system version.',
  ),
  'name?': type('string').describe('Name of this operating system version.'),
  'operatingSystem?': OperatingSystemSchema.describe(
    'Operating system of this operating system version.',
  ),
}).describe(
  'Contains information about a particular version of an operating system that can be targeted by ads.',
)

export type OperatingSystemVersion = typeof OperatingSystemVersionSchema.infer

export const PlatformTypeSchema = type({
  'id?': type('string').describe('ID of this platform type.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#platformType".',
  ),
  'name?': type('string').describe('Name of this platform type.'),
}).describe('Contains information about a platform type that can be targeted by ads.')

export type PlatformType = typeof PlatformTypeSchema.infer

export const TechnologyTargetingSchema = type({
  'browsers?': type(BrowserSchema)
    .array()
    .describe(
      'Browsers that this ad targets. For each browser either set browserVersionId or dartId along with the version numbers. If both are specified, only browserVersionId will be used. The other fields are populated automatically when the ad is inserted or updated.',
    ),
  'connectionTypes?': type(ConnectionTypeSchema)
    .array()
    .describe(
      'Connection types that this ad targets. For each connection type only id is required. The other fields are populated automatically when the ad is inserted or updated.',
    ),
  'mobileCarriers?': type(MobileCarrierSchema)
    .array()
    .describe(
      'Mobile carriers that this ad targets. For each mobile carrier only id is required, and the other fields are populated automatically when the ad is inserted or updated. If targeting a mobile carrier, do not set targeting for any zip codes.',
    ),
  'operatingSystemVersions?': type(OperatingSystemVersionSchema)
    .array()
    .describe(
      'Operating system versions that this ad targets. To target all versions, use operatingSystems. For each operating system version, only id is required. The other fields are populated automatically when the ad is inserted or updated. If targeting an operating system version, do not set targeting for the corresponding operating system in operatingSystems.',
    ),
  'operatingSystems?': type(OperatingSystemSchema)
    .array()
    .describe(
      'Operating systems that this ad targets. To target specific versions, use operatingSystemVersions. For each operating system only dartId is required. The other fields are populated automatically when the ad is inserted or updated. If targeting an operating system, do not set targeting for operating system versions for the same operating system.',
    ),
  'platformTypes?': type(PlatformTypeSchema)
    .array()
    .describe(
      'Platform types that this ad targets. For example, desktop, mobile, or tablet. For each platform type, only id is required, and the other fields are populated automatically when the ad is inserted or updated.',
    ),
}).describe('Technology Targeting.')

export type TechnologyTargeting = typeof TechnologyTargetingSchema.infer

export const AdSchema = type({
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
  'defaultClickThroughEventTagProperties?': DefaultClickThroughEventTagPropertiesSchema.describe(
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
  'size?': SizeSchema.describe('Size of this ad. Applicable when type is AD_SERVING_DEFAULT_AD.'),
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
}).describe('Contains properties of a Campaign Manager ad.')

export type Ad = typeof AdSchema.infer

export const AdBlockingConfigurationSchema = type({
  'clickThroughUrl?': type('string').describe(
    'Click-through URL used by brand-neutral ads. This is a required field when overrideClickThroughUrl is set to true.',
  ),
  'creativeBundleId?': type('string').describe(
    'ID of a creative bundle to use for this campaign. If set, brand-neutral ads will select creatives from this bundle. Otherwise, a default transparent pixel will be used.',
  ),
  'enabled?': type('boolean').describe(
    'Whether this campaign has enabled ad blocking. When true, ad blocking is enabled for placements in the campaign, but this may be overridden by site and placement settings. When false, ad blocking is disabled for all placements under the campaign, regardless of site and placement settings.',
  ),
  'overrideClickThroughUrl?': type('boolean').describe(
    "Whether the brand-neutral ad's click-through URL comes from the campaign's creative bundle or the override URL. Must be set to true if ad blocking is enabled and no creative bundle is configured.",
  ),
}).describe('Campaign ad blocking settings.')

export type AdBlockingConfiguration = typeof AdBlockingConfigurationSchema.infer

export const AdSlotSchema = type({
  'comment?': type('string').describe('Comment for this ad slot.'),
  'compatibility?': type(
    "'DISPLAY' | 'DISPLAY_INTERSTITIAL' | 'APP' | 'APP_INTERSTITIAL' | 'IN_STREAM_VIDEO' | 'IN_STREAM_AUDIO'",
  ).describe(
    'Ad slot compatibility. DISPLAY and DISPLAY_INTERSTITIAL refer to rendering either on desktop, mobile devices or in mobile apps for regular or interstitial ads respectively. APP and APP_INTERSTITIAL are for rendering in mobile apps. IN_STREAM_VIDEO refers to rendering in in-stream video ads developed with the VAST standard.',
  ),
  'height?': type('string').describe('Height of this ad slot.'),
  'linkedPlacementId?': type('string').describe(
    'ID of the placement from an external platform that is linked to this ad slot.',
  ),
  'name?': type('string').describe('Name of this ad slot.'),
  'paymentSourceType?': type(
    "'PLANNING_PAYMENT_SOURCE_TYPE_AGENCY_PAID' | 'PLANNING_PAYMENT_SOURCE_TYPE_PUBLISHER_PAID'",
  ).describe('Payment source type of this ad slot.'),
  'primary?': type('boolean').describe('Primary ad slot of a roadblock inventory item.'),
  'width?': type('string').describe('Width of this ad slot.'),
}).describe('Ad Slot')

export type AdSlot = typeof AdSlotSchema.infer

export const AdsListResponseSchema = type({
  'ads?': type(AdSchema).array().describe('Ad collection.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#adsListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'Pagination token to be used for the next list operation.',
  ),
}).describe('Ad List Response')

export type AdsListResponse = typeof AdsListResponseSchema.infer

export const AdvertiserSchema = type({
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
}).describe('Contains properties of a Campaign Manager advertiser.')

export type Advertiser = typeof AdvertiserSchema.infer

export const AdvertiserGroupSchema = type({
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
}).describe(
  'Groups advertisers together so that reports can be generated for the entire group at once.',
)

export type AdvertiserGroup = typeof AdvertiserGroupSchema.infer

export const AdvertiserGroupsListResponseSchema = type({
  'advertiserGroups?': type(AdvertiserGroupSchema).array().describe('Advertiser group collection.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#advertiserGroupsListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'Pagination token to be used for the next list operation.',
  ),
}).describe('Advertiser Group List Response')

export type AdvertiserGroupsListResponse = typeof AdvertiserGroupsListResponseSchema.infer

export const MobileAppSchema = type({
  'directory?': type(
    "'UNKNOWN' | 'APPLE_APP_STORE' | 'GOOGLE_PLAY_STORE' | 'ROKU_APP_STORE' | 'AMAZON_FIRETV_APP_STORE' | 'PLAYSTATION_APP_STORE' | 'APPLE_TV_APP_STORE' | 'XBOX_APP_STORE' | 'SAMSUNG_TV_APP_STORE' | 'ANDROID_TV_APP_STORE' | 'GENERIC_CTV_APP_STORE'",
  ).describe('Mobile app directory.'),
  'id?': type('string').describe('ID of this mobile app.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#mobileApp".',
  ),
  'publisherName?': type('string').describe('Publisher name.'),
  'title?': type('string').describe('Title of this mobile app.'),
}).describe('Contains information about a mobile app. Used as a landing page deep link.')

export type MobileApp = typeof MobileAppSchema.infer

export const DeepLinkSchema = type({
  'appUrl?': type('string').describe('The URL of the mobile app being linked to.'),
  'fallbackUrl?': type('string').describe(
    'The fallback URL. This URL will be served to users who do not have the mobile app installed.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#deepLink".',
  ),
  'mobileApp?': MobileAppSchema.describe('The mobile app targeted by this deep link.'),
  'remarketingListIds?': type('string[]').describe(
    'Ads served to users on these remarketing lists will use this deep link. Applicable when mobileApp.directory is APPLE_APP_STORE.',
  ),
}).describe('Contains information about a landing page deep link.')

export type DeepLink = typeof DeepLinkSchema.infer

export const LandingPageSchema = type({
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
}).describe(
  "Contains information about where a user's browser is taken after the user clicks an ad.",
)

export type LandingPage = typeof LandingPageSchema.infer

export const AdvertiserLandingPagesListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#advertiserLandingPagesListResponse".',
  ),
  'landingPages?': type(LandingPageSchema).array().describe('Landing page collection'),
  'nextPageToken?': type('string').describe(
    'Pagination token to be used for the next list operation.',
  ),
}).describe('Landing Page List Response')

export type AdvertiserLandingPagesListResponse =
  typeof AdvertiserLandingPagesListResponseSchema.infer

export const AdvertisersListResponseSchema = type({
  'advertisers?': type(AdvertiserSchema).array().describe('Advertiser collection.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#advertisersListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'Pagination token to be used for the next list operation.',
  ),
}).describe('Advertiser List Response')

export type AdvertisersListResponse = typeof AdvertisersListResponseSchema.infer

export const AudienceSegmentSchema = type({
  'allocation?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Weight allocated to this segment. The weight assigned will be understood in proportion to the weights assigned to other segments in the same segment group. Acceptable values are 1 to 1000, inclusive.',
  ),
  'id?': type('string').describe(
    'ID of this audience segment. This is a read-only, auto-generated field.',
  ),
  'name?': type('string').describe(
    'Name of this audience segment. This is a required field and must be less than 65 characters long.',
  ),
}).describe('Audience Segment.')

export type AudienceSegment = typeof AudienceSegmentSchema.infer

export const AudienceSegmentGroupSchema = type({
  'audienceSegments?': type(AudienceSegmentSchema)
    .array()
    .describe(
      'Audience segments assigned to this group. The number of segments must be between 2 and 100.',
    ),
  'id?': type('string').describe(
    'ID of this audience segment group. This is a read-only, auto-generated field.',
  ),
  'name?': type('string').describe(
    'Name of this audience segment group. This is a required field and must be less than 65 characters long.',
  ),
}).describe('Audience Segment Group.')

export type AudienceSegmentGroup = typeof AudienceSegmentGroupSchema.infer

export const BrowsersListResponseSchema = type({
  'browsers?': type(BrowserSchema).array().describe('Browser collection.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#browsersListResponse".',
  ),
}).describe('Browser List Response')

export type BrowsersListResponse = typeof BrowsersListResponseSchema.infer

export const OptimizationActivitySchema = type({
  'floodlightActivityId?': type('string').describe(
    'Floodlight activity ID of this optimization activity. This is a required field.',
  ),
  'floodlightActivityIdDimensionValue?': DimensionValueSchema.describe(
    'Dimension value for the ID of the floodlight activity. This is a read-only, auto-generated field.',
  ),
  'weight?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Weight associated with this optimization. The weight assigned will be understood in proportion to the weights assigned to the other optimization activities. Value must be greater than or equal to 1.',
  ),
}).describe('Creative optimization activity.')

export type OptimizationActivity = typeof OptimizationActivitySchema.infer

export const CreativeOptimizationConfigurationSchema = type({
  'id?': type('string').describe(
    'ID of this creative optimization config. This field is auto-generated when the campaign is inserted or updated. It can be null for existing campaigns.',
  ),
  'name?': type('string').describe(
    'Name of this creative optimization config. This is a required field and must be less than 129 characters long.',
  ),
  'optimizationActivitys?': type(OptimizationActivitySchema)
    .array()
    .describe('List of optimization activities associated with this configuration.'),
  'optimizationModel?': type(
    "'CLICK' | 'POST_CLICK' | 'POST_IMPRESSION' | 'POST_CLICK_AND_IMPRESSION' | 'VIDEO_COMPLETION'",
  ).describe('Optimization model for this configuration.'),
}).describe('Creative optimization settings.')

export type CreativeOptimizationConfiguration = typeof CreativeOptimizationConfigurationSchema.infer

export const CampaignSchema = type({
  'accountId?': type('string').describe(
    'Account ID of this campaign. This is a read-only field that can be left blank.',
  ),
  'adBlockingConfiguration?': AdBlockingConfigurationSchema.describe(
    'Ad blocking settings for this campaign.',
  ),
  'additionalCreativeOptimizationConfigurations?': type(CreativeOptimizationConfigurationSchema)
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
  'defaultClickThroughEventTagProperties?': DefaultClickThroughEventTagPropertiesSchema.describe(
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
  'id?': type('string').describe('ID of this campaign. This is a read-only auto-generated field.'),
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
}).describe('Contains properties of a Campaign Manager campaign.')

export type Campaign = typeof CampaignSchema.infer

export const CampaignCreativeAssociationSchema = type({
  'creativeId?': type('string').describe(
    'ID of the creative associated with the campaign. This is a required field.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#campaignCreativeAssociation".',
  ),
}).describe('Identifies a creative which has been associated with a given campaign.')

export type CampaignCreativeAssociation = typeof CampaignCreativeAssociationSchema.infer

export const CampaignCreativeAssociationsListResponseSchema = type({
  'campaignCreativeAssociations?': type(CampaignCreativeAssociationSchema)
    .array()
    .describe('Campaign creative association collection'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#campaignCreativeAssociationsListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'Pagination token to be used for the next list operation.',
  ),
}).describe('Campaign Creative Association List Response')

export type CampaignCreativeAssociationsListResponse =
  typeof CampaignCreativeAssociationsListResponseSchema.infer

export const CampaignManagerIdsSchema = type({
  'adId?': type('string').describe('Ad ID for Campaign Manager.'),
  'campaignId?': type('string').describe('Campaign ID for Campaign Manager.'),
  'creativeId?': type('string').describe('Creative ID for Campaign Manager.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#campaignManagerIds".',
  ),
  'placementId?': type('string').describe('Placement ID for Campaign Manager.'),
  'siteId?': type('string').describe('Site ID for Campaign Manager.'),
}).describe('Campaign Manager IDs related to the custom event.')

export type CampaignManagerIds = typeof CampaignManagerIdsSchema.infer

export const CampaignsListResponseSchema = type({
  'campaigns?': type(CampaignSchema).array().describe('Campaign collection.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#campaignsListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'Pagination token to be used for the next list operation.',
  ),
}).describe('Campaign List Response')

export type CampaignsListResponse = typeof CampaignsListResponseSchema.infer

export const ChangeLogSchema = type({
  'accountId?': type('string').describe('Account ID of the modified object.'),
  'action?': type('string').describe('Action which caused the change.'),
  'changeTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'fieldName?': type('string').describe('Field name of the object which changed.'),
  'id?': type('string').describe('ID of this change log.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#changeLog".',
  ),
  'newValue?': type('string').describe('New value of the object field.'),
  'objectId?': type('string').describe(
    'ID of the object of this change log. The object could be a campaign, placement, ad, or other type.',
  ),
  'objectType?': type('string').describe('Object type of the change log.'),
  'oldValue?': type('string').describe('Old value of the object field.'),
  'subaccountId?': type('string').describe('Subaccount ID of the modified object.'),
  'transactionId?': type('string').describe(
    'Transaction ID of this change log. When a single API call results in many changes, each change will have a separate ID in the change log but will share the same transactionId.',
  ),
  'userProfileId?': type('string').describe('ID of the user who modified the object.'),
  'userProfileName?': type('string').describe(
    'User profile name of the user who modified the object.',
  ),
}).describe('Describes a change that a user has made to a resource.')

export type ChangeLog = typeof ChangeLogSchema.infer

export const ChangeLogsListResponseSchema = type({
  'changeLogs?': type(ChangeLogSchema).array().describe('Change log collection.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#changeLogsListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'Pagination token to be used for the next list operation.',
  ),
}).describe('Change Log List Response')

export type ChangeLogsListResponse = typeof ChangeLogsListResponseSchema.infer

export const PathReportDimensionValueSchema = type({
  'dimensionName?': type('string').describe('The name of the dimension.'),
  'ids?': type('string[]').describe("The possible ID's associated with the value if available."),
  'kind?': type('string').describe(
    'The kind of resource this is, in this case dfareporting#pathReportDimensionValue.',
  ),
  'matchType?': type("'EXACT' | 'BEGINS_WITH' | 'CONTAINS' | 'WILDCARD_EXPRESSION'").describe(
    "Determines how the 'value' field is matched when filtering. If not specified, defaults to EXACT. If set to WILDCARD_EXPRESSION, '*' is allowed as a placeholder for variable length character sequences, and it can be escaped with a backslash. Note, only paid search dimensions ('dfa:paidSearch*') allow a matchType other than EXACT.",
  ),
  'values?': type('string[]').describe('The possible values of the dimension.'),
}).describe('Represents a PathReportDimensionValue resource.')

export type PathReportDimensionValue = typeof PathReportDimensionValueSchema.infer

export const EventFilterSchema = type({
  'dimensionFilter?': PathReportDimensionValueSchema.describe(
    'The dimension filter contained within this EventFilter.',
  ),
  'kind?': type('string').describe(
    'The kind of resource this is, in this case dfareporting#eventFilter.',
  ),
}).describe('Represents a DfaReporting event filter.')

export type EventFilter = typeof EventFilterSchema.infer

export const DisjunctiveMatchStatementSchema = type({
  'eventFilters?': type(EventFilterSchema)
    .array()
    .describe('The event filters contained within this disjunctive match statement.'),
  'kind?': type('string').describe(
    'The kind of resource this is, in this case dfareporting#disjunctiveMatchStatement.',
  ),
}).describe(
  'Represents a Disjunctive Match Statement resource, which is a conjunction (and) of disjunctive (or) boolean statements.',
)

export type DisjunctiveMatchStatement = typeof DisjunctiveMatchStatementSchema.infer

export const ChannelGroupingRuleSchema = type({
  'disjunctiveMatchStatements?': type(DisjunctiveMatchStatementSchema)
    .array()
    .describe('The disjunctive match statements contained within this rule.'),
  'kind?': type('string').describe(
    'The kind of resource this is, in this case dfareporting#channelGroupingRule.',
  ),
  'name?': type('string').describe('Rule name.'),
}).describe('Represents a DfaReporting channel grouping rule.')

export type ChannelGroupingRule = typeof ChannelGroupingRuleSchema.infer

export const ChannelGroupingSchema = type({
  'fallbackName?': type('string').describe('ChannelGrouping fallback name.'),
  'kind?': type('string').describe(
    'The kind of resource this is, in this case dfareporting#channelGrouping.',
  ),
  'name?': type('string').describe('ChannelGrouping name.'),
  'rules?': type(ChannelGroupingRuleSchema)
    .array()
    .describe('The rules contained within this channel grouping.'),
}).describe('Represents a DfaReporting channel grouping.')

export type ChannelGrouping = typeof ChannelGroupingSchema.infer

export const CitiesListResponseSchema = type({
  'cities?': type(CitySchema).array().describe('City collection.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#citiesListResponse".',
  ),
}).describe('City List Response')

export type CitiesListResponse = typeof CitiesListResponseSchema.infer

export const CreativeClickThroughUrlSchema = type({
  'computedClickThroughUrl?': type('string').describe(
    "Read-only convenience field representing the actual URL that will be used for this click-through. The URL is computed as follows: - If landingPageId is specified then that landing page's URL is assigned to this field. - Otherwise, the customClickThroughUrl is assigned to this field. ",
  ),
  'customClickThroughUrl?': type('string').describe(
    'Custom click-through URL. Applicable if the landingPageId field is left unset.',
  ),
  'landingPageId?': type('string').describe('ID of the landing page for the click-through URL.'),
}).describe('Click-through URL')

export type CreativeClickThroughUrl = typeof CreativeClickThroughUrlSchema.infer

export const ClickTagSchema = type({
  'clickThroughUrl?': CreativeClickThroughUrlSchema.describe(
    'Parameter value for the specified click tag. This field contains a click-through url.',
  ),
  'eventName?': type('string').describe(
    'Advertiser event name associated with the click tag. This field is used by DISPLAY_IMAGE_GALLERY and HTML5_BANNER creatives. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
  ),
  'name?': type('string').describe(
    "Parameter name for the specified click tag. For DISPLAY_IMAGE_GALLERY creative assets, this field must match the value of the creative asset's creativeAssetId.name field.",
  ),
}).describe('Creative Click Tag.')

export type ClickTag = typeof ClickTagSchema.infer

export const CompanionSettingSchema = type({
  'companionsDisabled?': type('boolean').describe(
    'Whether companions are disabled for this placement.',
  ),
  'enabledSizes?': type(SizeSchema)
    .array()
    .describe(
      'Allowlist of companion sizes to be served to this placement. Set this list to null or empty to serve all companion sizes.',
    ),
  'imageOnly?': type('boolean').describe('Whether to serve only static images as companions.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#companionSetting".',
  ),
}).describe('Companion Settings')

export type CompanionSetting = typeof CompanionSettingSchema.infer

export const DimensionSchema = type({
  'kind?': type('string').describe(
    'The kind of resource this is, in this case dfareporting#dimension.',
  ),
  'name?': type('string').describe('The dimension name, e.g. dfa:advertiser'),
}).describe('Represents a dimension.')

export type Dimension = typeof DimensionSchema.infer

export const MetricSchema = type({
  'kind?': type('string').describe(
    'The kind of resource this is, in this case dfareporting#metric.',
  ),
  'name?': type('string').describe('The metric name, e.g. dfa:impressions'),
}).describe('Represents a metric.')

export type Metric = typeof MetricSchema.infer

export const CrossDimensionReachReportCompatibleFieldsSchema = type({
  'breakdown?': type(DimensionSchema)
    .array()
    .describe(
      'Dimensions which are compatible to be selected in the "breakdown" section of the report.',
    ),
  'dimensionFilters?': type(DimensionSchema)
    .array()
    .describe(
      'Dimensions which are compatible to be selected in the "dimensionFilters" section of the report.',
    ),
  'kind?': type('string').describe(
    'The kind of resource this is, in this case dfareporting#crossDimensionReachReportCompatibleFields.',
  ),
  'metrics?': type(MetricSchema)
    .array()
    .describe(
      'Metrics which are compatible to be selected in the "metricNames" section of the report.',
    ),
  'overlapMetrics?': type(MetricSchema)
    .array()
    .describe(
      'Metrics which are compatible to be selected in the "overlapMetricNames" section of the report.',
    ),
}).describe(
  'Represents fields that are compatible to be selected for a report of type "CROSS_DIMENSION_REACH".',
)

export type CrossDimensionReachReportCompatibleFields =
  typeof CrossDimensionReachReportCompatibleFieldsSchema.infer

export const FloodlightReportCompatibleFieldsSchema = type({
  'dimensionFilters?': type(DimensionSchema)
    .array()
    .describe(
      'Dimensions which are compatible to be selected in the "dimensionFilters" section of the report.',
    ),
  'dimensions?': type(DimensionSchema)
    .array()
    .describe(
      'Dimensions which are compatible to be selected in the "dimensions" section of the report.',
    ),
  'kind?': type('string').describe(
    'The kind of resource this is, in this case dfareporting#floodlightReportCompatibleFields.',
  ),
  'metrics?': type(MetricSchema)
    .array()
    .describe(
      'Metrics which are compatible to be selected in the "metricNames" section of the report.',
    ),
}).describe(
  'Represents fields that are compatible to be selected for a report of type "FlOODLIGHT".',
)

export type FloodlightReportCompatibleFields = typeof FloodlightReportCompatibleFieldsSchema.infer

export const PathReportCompatibleFieldsSchema = type({
  'channelGroupings?': type(DimensionSchema)
    .array()
    .describe(
      'Dimensions which are compatible to be selected in the "channelGroupings" section of the report.',
    ),
  'dimensions?': type(DimensionSchema)
    .array()
    .describe(
      'Dimensions which are compatible to be selected in the "dimensions" section of the report.',
    ),
  'kind?': type('string').describe(
    'The kind of resource this is, in this case dfareporting#pathReportCompatibleFields.',
  ),
  'metrics?': type(MetricSchema)
    .array()
    .describe(
      'Metrics which are compatible to be selected in the "metricNames" section of the report.',
    ),
  'pathFilters?': type(DimensionSchema)
    .array()
    .describe(
      'Dimensions which are compatible to be selected in the "pathFilters" section of the report.',
    ),
}).describe('Represents fields that are compatible to be selected for a report of type "PATH".')

export type PathReportCompatibleFields = typeof PathReportCompatibleFieldsSchema.infer

export const PathToConversionReportCompatibleFieldsSchema = type({
  'conversionDimensions?': type(DimensionSchema)
    .array()
    .describe(
      'Conversion dimensions which are compatible to be selected in the "conversionDimensions" section of the report.',
    ),
  'customFloodlightVariables?': type(DimensionSchema)
    .array()
    .describe(
      'Custom floodlight variables which are compatible to be selected in the "customFloodlightVariables" section of the report.',
    ),
  'kind?': type('string').describe(
    'The kind of resource this is, in this case dfareporting#pathToConversionReportCompatibleFields.',
  ),
  'metrics?': type(MetricSchema)
    .array()
    .describe(
      'Metrics which are compatible to be selected in the "metricNames" section of the report.',
    ),
  'perInteractionDimensions?': type(DimensionSchema)
    .array()
    .describe(
      'Per-interaction dimensions which are compatible to be selected in the "perInteractionDimensions" section of the report.',
    ),
}).describe(
  'Represents fields that are compatible to be selected for a report of type "PATH_TO_CONVERSION".',
)

export type PathToConversionReportCompatibleFields =
  typeof PathToConversionReportCompatibleFieldsSchema.infer

export const ReachReportCompatibleFieldsSchema = type({
  'dimensionFilters?': type(DimensionSchema)
    .array()
    .describe(
      'Dimensions which are compatible to be selected in the "dimensionFilters" section of the report.',
    ),
  'dimensions?': type(DimensionSchema)
    .array()
    .describe(
      'Dimensions which are compatible to be selected in the "dimensions" section of the report.',
    ),
  'kind?': type('string').describe(
    'The kind of resource this is, in this case dfareporting#reachReportCompatibleFields.',
  ),
  'metrics?': type(MetricSchema)
    .array()
    .describe(
      'Metrics which are compatible to be selected in the "metricNames" section of the report.',
    ),
  'pivotedActivityMetrics?': type(MetricSchema)
    .array()
    .describe(
      'Metrics which are compatible to be selected as activity metrics to pivot on in the "activities" section of the report.',
    ),
  'reachByFrequencyMetrics?': type(MetricSchema)
    .array()
    .describe(
      'Metrics which are compatible to be selected in the "reachByFrequencyMetricNames" section of the report.',
    ),
}).describe('Represents fields that are compatible to be selected for a report of type "REACH".')

export type ReachReportCompatibleFields = typeof ReachReportCompatibleFieldsSchema.infer

export const ReportCompatibleFieldsSchema = type({
  'dimensionFilters?': type(DimensionSchema)
    .array()
    .describe(
      'Dimensions which are compatible to be selected in the "dimensionFilters" section of the report.',
    ),
  'dimensions?': type(DimensionSchema)
    .array()
    .describe(
      'Dimensions which are compatible to be selected in the "dimensions" section of the report.',
    ),
  'kind?': type('string').describe(
    'The kind of resource this is, in this case dfareporting#reportCompatibleFields.',
  ),
  'metrics?': type(MetricSchema)
    .array()
    .describe(
      'Metrics which are compatible to be selected in the "metricNames" section of the report.',
    ),
  'pivotedActivityMetrics?': type(MetricSchema)
    .array()
    .describe(
      'Metrics which are compatible to be selected as activity metrics to pivot on in the "activities" section of the report.',
    ),
}).describe('Represents fields that are compatible to be selected for a report of type "STANDARD".')

export type ReportCompatibleFields = typeof ReportCompatibleFieldsSchema.infer

export const CompatibleFieldsSchema = type({
  'crossDimensionReachReportCompatibleFields?':
    CrossDimensionReachReportCompatibleFieldsSchema.describe(
      'Contains items that are compatible to be selected for a report of type "CROSS_DIMENSION_REACH".',
    ),
  'floodlightReportCompatibleFields?': FloodlightReportCompatibleFieldsSchema.describe(
    'Contains items that are compatible to be selected for a report of type "FLOODLIGHT".',
  ),
  'kind?': type('string').describe(
    'The kind of resource this is, in this case dfareporting#compatibleFields.',
  ),
  'pathAttributionReportCompatibleFields?': PathReportCompatibleFieldsSchema.describe(
    'Contains items that are compatible to be selected for a report of type "PATH_ATTRIBUTION".',
  ),
  'pathReportCompatibleFields?': PathReportCompatibleFieldsSchema.describe(
    'Contains items that are compatible to be selected for a report of type "PATH".',
  ),
  'pathToConversionReportCompatibleFields?': PathToConversionReportCompatibleFieldsSchema.describe(
    'Contains items that are compatible to be selected for a report of type "PATH_TO_CONVERSION".',
  ),
  'reachReportCompatibleFields?': ReachReportCompatibleFieldsSchema.describe(
    'Contains items that are compatible to be selected for a report of type "REACH".',
  ),
  'reportCompatibleFields?': ReportCompatibleFieldsSchema.describe(
    'Contains items that are compatible to be selected for a report of type "STANDARD".',
  ),
}).describe('Represents a response to the queryCompatibleFields method.')

export type CompatibleFields = typeof CompatibleFieldsSchema.infer

export const ConnectionTypesListResponseSchema = type({
  'connectionTypes?': type(ConnectionTypeSchema)
    .array()
    .describe('Collection of connection types such as broadband and mobile.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#connectionTypesListResponse".',
  ),
}).describe('Connection Type List Response')

export type ConnectionTypesListResponse = typeof ConnectionTypesListResponseSchema.infer

export const ContentCategorySchema = type({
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
}).describe('Organizes placements according to the contents of their associated webpages.')

export type ContentCategory = typeof ContentCategorySchema.infer

export const ContentCategoriesListResponseSchema = type({
  'contentCategories?': type(ContentCategorySchema)
    .array()
    .describe('Content category collection.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#contentCategoriesListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'Pagination token to be used for the next list operation.',
  ),
}).describe('Content Category List Response')

export type ContentCategoriesListResponse = typeof ContentCategoriesListResponseSchema.infer

export const CustomFloodlightVariableSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customFloodlightVariable".',
  ),
  'type?': type
    .enumerated(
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
    )
    .describe(
      'The type of custom floodlight variable to supply a value for. These map to the "u[1-20]=" in the tags.',
    ),
  'value?': type('string').describe(
    'The value of the custom floodlight variable. The length of string must not exceed 100 characters.',
  ),
}).describe(
  'A custom floodlight variable. This field may only be used when calling batchinsert; it is not supported by batchupdate.',
)

export type CustomFloodlightVariable = typeof CustomFloodlightVariableSchema.infer

export const ConversionSchema = type({
  'childDirectedTreatment?': type('boolean').describe(
    'Whether this particular request may come from a user under the age of 13, under COPPA compliance.',
  ),
  'customVariables?': type(CustomFloodlightVariableSchema)
    .array()
    .describe(
      'Custom floodlight variables. This field may only be used when calling batchinsert; it is not supported by batchupdate.',
    ),
  'dclid?': type('string').describe(
    'The display click ID. This field is mutually exclusive with encryptedUserId, encryptedUserIdCandidates[], matchId, mobileDeviceId and gclid. This or encryptedUserId or encryptedUserIdCandidates[] or matchId or mobileDeviceId or gclid is a required field.',
  ),
  'encryptedUserId?': type('string').describe(
    'The alphanumeric encrypted user ID. When set, encryptionInfo should also be specified. This field is mutually exclusive with encryptedUserIdCandidates[], matchId, mobileDeviceId, gclid and dclid. This or encryptedUserIdCandidates[] or matchId or mobileDeviceId or gclid or dclid is a required field.',
  ),
  'encryptedUserIdCandidates?': type('string[]').describe(
    'A list of the alphanumeric encrypted user IDs. Any user ID with exposure prior to the conversion timestamp will be used in the inserted conversion. If no such user ID is found then the conversion will be rejected with INVALID_ARGUMENT error. When set, encryptionInfo should also be specified. This field may only be used when calling batchinsert; it is not supported by batchupdate. This field is mutually exclusive with encryptedUserId, matchId, mobileDeviceId, gclid and dclid. This or encryptedUserId or matchId or mobileDeviceId or gclid or dclid is a required field.',
  ),
  'floodlightActivityId?': type('string').describe(
    'Floodlight Activity ID of this conversion. This is a required field.',
  ),
  'floodlightConfigurationId?': type('string').describe(
    'Floodlight Configuration ID of this conversion. This is a required field.',
  ),
  'gclid?': type('string').describe(
    'The Google click ID. This field is mutually exclusive with encryptedUserId, encryptedUserIdCandidates[], matchId, mobileDeviceId and dclid. This or encryptedUserId or encryptedUserIdCandidates[] or matchId or mobileDeviceId or dclid is a required field.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#conversion".',
  ),
  'limitAdTracking?': type('boolean').describe(
    'Whether Limit Ad Tracking is enabled. When set to true, the conversion will be used for reporting but not targeting. This will prevent remarketing.',
  ),
  'matchId?': type('string').describe(
    'The match ID field. A match ID is your own first-party identifier that has been synced with Google using the match ID feature in Floodlight. This field is mutually exclusive with encryptedUserId, encryptedUserIdCandidates[],mobileDeviceId, gclid and dclid. This or encryptedUserId or encryptedUserIdCandidates[] or mobileDeviceId or gclid or dclid is a required field.',
  ),
  'mobileDeviceId?': type('string').describe(
    'The mobile device ID. This field is mutually exclusive with encryptedUserId, encryptedUserIdCandidates[], matchId, gclid and dclid. This or encryptedUserId or encryptedUserIdCandidates[] or matchId or gclid or dclid is a required field.',
  ),
  'nonPersonalizedAd?': type('boolean').describe(
    'Whether the conversion was for a non personalized ad.',
  ),
  'ordinal?': type('string').describe(
    'The ordinal of the conversion. Use this field to control how conversions of the same user and day are de-duplicated. This is a required field.',
  ),
  'quantity?': type('string').describe('The quantity of the conversion.'),
  'timestampMicros?': type('string').describe(
    'The timestamp of conversion, in Unix epoch micros. This is a required field.',
  ),
  'treatmentForUnderage?': type('boolean').describe(
    "Whether this particular request may come from a user under the age of 16 (may differ by country), under compliance with the European Union's General Data Protection Regulation (GDPR).",
  ),
  'value?': type('number').describe('The value of the conversion.'),
}).describe(
  'A Conversion represents when a user successfully performs a desired action after seeing an ad.',
)

export type Conversion = typeof ConversionSchema.infer

export const ConversionErrorSchema = type({
  'code?': type("'INVALID_ARGUMENT' | 'INTERNAL' | 'PERMISSION_DENIED' | 'NOT_FOUND'").describe(
    'The error code.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#conversionError".',
  ),
  'message?': type('string').describe('A description of the error.'),
}).describe('The error code and description for a conversion that failed to insert or update.')

export type ConversionError = typeof ConversionErrorSchema.infer

export const ConversionStatusSchema = type({
  'conversion?': ConversionSchema.describe('The original conversion that was inserted or updated.'),
  'errors?': type(ConversionErrorSchema)
    .array()
    .describe('A list of errors related to this conversion.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#conversionStatus".',
  ),
}).describe(
  'The original conversion that was inserted or updated and whether there were any errors.',
)

export type ConversionStatus = typeof ConversionStatusSchema.infer

export const EncryptionInfoSchema = type({
  'encryptionEntityId?': type('string').describe(
    'The encryption entity ID. This should match the encryption configuration for ad serving or Data Transfer.',
  ),
  'encryptionEntityType?': type(
    "'ENCRYPTION_ENTITY_TYPE_UNKNOWN' | 'DCM_ACCOUNT' | 'DCM_ADVERTISER' | 'DBM_PARTNER' | 'DBM_ADVERTISER' | 'ADWORDS_CUSTOMER' | 'DFP_NETWORK_CODE'",
  ).describe(
    'The encryption entity type. This should match the encryption configuration for ad serving or Data Transfer.',
  ),
  'encryptionSource?': type("'ENCRYPTION_SCOPE_UNKNOWN' | 'AD_SERVING' | 'DATA_TRANSFER'").describe(
    'Describes whether the encrypted cookie was received from ad serving (the %m macro) or from Data Transfer.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#encryptionInfo".',
  ),
}).describe('A description of how user IDs are encrypted.')

export type EncryptionInfo = typeof EncryptionInfoSchema.infer

export const ConversionsBatchInsertRequestSchema = type({
  'conversions?': type(ConversionSchema).array().describe('The set of conversions to insert.'),
  'encryptionInfo?': EncryptionInfoSchema.describe(
    'Describes how encryptedUserId or encryptedUserIdCandidates[] is encrypted. This is a required field if encryptedUserId or encryptedUserIdCandidates[] is used.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#conversionsBatchInsertRequest".',
  ),
}).describe('Insert Conversions Request.')

export type ConversionsBatchInsertRequest = typeof ConversionsBatchInsertRequestSchema.infer

export const ConversionsBatchInsertResponseSchema = type({
  'hasFailures?': type('boolean').describe(
    'Indicates that some or all conversions failed to insert.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#conversionsBatchInsertResponse".',
  ),
  'status?': type(ConversionStatusSchema)
    .array()
    .describe(
      'The insert status of each conversion. Statuses are returned in the same order that conversions are inserted.',
    ),
}).describe('Insert Conversions Response.')

export type ConversionsBatchInsertResponse = typeof ConversionsBatchInsertResponseSchema.infer

export const ConversionsBatchUpdateRequestSchema = type({
  'conversions?': type(ConversionSchema).array().describe('The set of conversions to update.'),
  'encryptionInfo?': EncryptionInfoSchema.describe(
    'Describes how encryptedUserId is encrypted. This is a required field if encryptedUserId is used.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#conversionsBatchUpdateRequest".',
  ),
}).describe('Update Conversions Request.')

export type ConversionsBatchUpdateRequest = typeof ConversionsBatchUpdateRequestSchema.infer

export const ConversionsBatchUpdateResponseSchema = type({
  'hasFailures?': type('boolean').describe(
    'Indicates that some or all conversions failed to update.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#conversionsBatchUpdateResponse".',
  ),
  'status?': type(ConversionStatusSchema)
    .array()
    .describe(
      'The update status of each conversion. Statuses are returned in the same order that conversions are updated.',
    ),
}).describe('Update Conversions Response.')

export type ConversionsBatchUpdateResponse = typeof ConversionsBatchUpdateResponseSchema.infer

export const CountriesListResponseSchema = type({
  'countries?': type(CountrySchema).array().describe('Country collection.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#countriesListResponse".',
  ),
}).describe('Country List Response')

export type CountriesListResponse = typeof CountriesListResponseSchema.infer

export const TargetWindowSchema = type({
  'customHtml?': type('string').describe('User-entered value.'),
  'targetWindowOption?': type("'NEW_WINDOW' | 'CURRENT_WINDOW' | 'CUSTOM'").describe(
    'Type of browser window for which the backup image of the flash creative can be displayed.',
  ),
}).describe('Target Window.')

export type TargetWindow = typeof TargetWindowSchema.infer

export const OffsetPositionSchema = type({
  'left?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Offset distance from left side of an asset or a window.',
  ),
  'top?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Offset distance from top side of an asset or a window.',
  ),
}).describe('Offset Position.')

export type OffsetPosition = typeof OffsetPositionSchema.infer

export const PopupWindowPropertiesSchema = type({
  'dimension?': SizeSchema.describe(
    'Popup dimension for a creative. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA and all VPAID',
  ),
  'offset?': OffsetPositionSchema.describe(
    'Upper-left corner coordinates of the popup window. Applicable if positionType is COORDINATES.',
  ),
  'positionType?': type("'CENTER' | 'COORDINATES'").describe(
    'Popup window position either centered or at specific coordinate.',
  ),
  'showAddressBar?': type('boolean').describe('Whether to display the browser address bar.'),
  'showMenuBar?': type('boolean').describe('Whether to display the browser menu bar.'),
  'showScrollBar?': type('boolean').describe('Whether to display the browser scroll bar.'),
  'showStatusBar?': type('boolean').describe('Whether to display the browser status bar.'),
  'showToolBar?': type('boolean').describe('Whether to display the browser tool bar.'),
  'title?': type('string').describe('Title of popup window.'),
}).describe('Popup Window Properties.')

export type PopupWindowProperties = typeof PopupWindowPropertiesSchema.infer

export const CreativeCustomEventSchema = type({
  'advertiserCustomEventId?': type('string').describe(
    'Unique ID of this event used by Reporting and Data Transfer. This is a read-only field.',
  ),
  'advertiserCustomEventName?': type('string').describe('User-entered name for the event.'),
  'advertiserCustomEventType?': type(
    "'ADVERTISER_EVENT_TIMER' | 'ADVERTISER_EVENT_EXIT' | 'ADVERTISER_EVENT_COUNTER'",
  ).describe('Type of the event. This is a read-only field.'),
  'artworkLabel?': type('string').describe(
    'Artwork label column, used to link events in Campaign Manager back to events in Studio. This is a required field and should not be modified after insertion.',
  ),
  'artworkType?': type(
    "'ARTWORK_TYPE_FLASH' | 'ARTWORK_TYPE_HTML5' | 'ARTWORK_TYPE_MIXED' | 'ARTWORK_TYPE_IMAGE'",
  ).describe('Artwork type used by the creative.This is a read-only field.'),
  'exitClickThroughUrl?': CreativeClickThroughUrlSchema.describe(
    'Exit click-through URL for the event. This field is used only for exit events.',
  ),
  'id?': type('string').describe(
    'ID of this event. This is a required field and should not be modified after insertion.',
  ),
  'popupWindowProperties?': PopupWindowPropertiesSchema.describe(
    'Properties for rich media popup windows. This field is used only for exit events.',
  ),
  'targetType?': type(
    "'TARGET_BLANK' | 'TARGET_TOP' | 'TARGET_SELF' | 'TARGET_PARENT' | 'TARGET_POPUP'",
  ).describe('Target type used by the event.'),
  'videoReportingId?': type('string').describe(
    'Video reporting ID, used to differentiate multiple videos in a single creative. This is a read-only field.',
  ),
}).describe('Creative Custom Event.')

export type CreativeCustomEvent = typeof CreativeCustomEventSchema.infer

export const RuleSchema = type({
  'assetId?': type('string').describe(
    'A creativeAssets[].id. This should refer to one of the parent assets in this creative. This is a required field.',
  ),
  'name?': type('string').describe('A user-friendly name for this rule. This is a required field.'),
  'targetingTemplateId?': type('string').describe(
    'A targeting template ID. The targeting from the targeting template will be used to determine whether this asset should be served. This is a required field.',
  ),
}).describe(
  'A rule associates an asset with a targeting template for asset-level targeting. Applicable to INSTREAM_VIDEO creatives.',
)

export type Rule = typeof RuleSchema.infer

export const CreativeAssetSelectionSchema = type({
  'defaultAssetId?': type('string').describe(
    'A creativeAssets[].id. This should refer to one of the parent assets in this creative, and will be served if none of the rules match. This is a required field.',
  ),
  'rules?': type(RuleSchema)
    .array()
    .describe(
      'Rules determine which asset will be served to a viewer. Rules will be evaluated in the order in which they are stored in this list. This list must contain at least one rule. Applicable to INSTREAM_VIDEO creatives.',
    ),
}).describe(
  'Encapsulates the list of rules for asset selection and a default asset in case none of the rules match. Applicable to INSTREAM_VIDEO creatives.',
)

export type CreativeAssetSelection = typeof CreativeAssetSelectionSchema.infer

export const CreativeAssetIdSchema = type({
  'name?': type('string').describe(
    'Name of the creative asset. This is a required field while inserting an asset. After insertion, this assetIdentifier is used to identify the uploaded asset. Characters in the name must be alphanumeric or one of the following: ".-_ ". Spaces are allowed.',
  ),
  'type?': type("'IMAGE' | 'FLASH' | 'VIDEO' | 'HTML' | 'HTML_IMAGE' | 'AUDIO'").describe(
    'Type of asset to upload. This is a required field. FLASH and IMAGE are no longer supported for new uploads. All image assets should use HTML_IMAGE.',
  ),
}).describe('Creative Asset ID.')

export type CreativeAssetId = typeof CreativeAssetIdSchema.infer

export const CreativeAssetSchema = type({
  'actionScript3?': type('boolean').describe(
    'Whether ActionScript3 is enabled for the flash asset. This is a read-only field. Applicable to the following creative type: FLASH_INPAGE. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
  ),
  'active?': type('boolean').describe(
    'Whether the video or audio asset is active. This is a read-only field for VPAID_NON_LINEAR_VIDEO assets. Applicable to the following creative types: INSTREAM_AUDIO, INSTREAM_VIDEO and all VPAID.',
  ),
  'additionalSizes?': type(SizeSchema)
    .array()
    .describe(
      'Additional sizes associated with this creative asset. HTML5 asset generated by compatible software such as GWD will be able to support more sizes this creative asset can render.',
    ),
  'alignment?': type(
    "'ALIGNMENT_TOP' | 'ALIGNMENT_RIGHT' | 'ALIGNMENT_BOTTOM' | 'ALIGNMENT_LEFT'",
  ).describe(
    'Possible alignments for an asset. This is a read-only field. Applicable to the following creative types: RICH_MEDIA_DISPLAY_MULTI_FLOATING_INTERSTITIAL .',
  ),
  'artworkType?': type(
    "'ARTWORK_TYPE_FLASH' | 'ARTWORK_TYPE_HTML5' | 'ARTWORK_TYPE_MIXED' | 'ARTWORK_TYPE_IMAGE'",
  ).describe(
    'Artwork type of rich media creative. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA.',
  ),
  'assetIdentifier?': CreativeAssetIdSchema.describe(
    'Identifier of this asset. This is the same identifier returned during creative asset insert operation. This is a required field. Applicable to all but the following creative types: all REDIRECT and TRACKING_TEXT.',
  ),
  'audioBitRate?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Audio stream bit rate in kbps. This is a read-only field. Applicable to the following creative types: INSTREAM_AUDIO, INSTREAM_VIDEO and all VPAID.',
  ),
  'audioSampleRate?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Audio sample bit rate in hertz. This is a read-only field. Applicable to the following creative types: INSTREAM_AUDIO, INSTREAM_VIDEO and all VPAID.',
  ),
  'backupImageExit?': CreativeCustomEventSchema.describe(
    'Exit event configured for the backup image. Applicable to the following creative types: all RICH_MEDIA.',
  ),
  'bitRate?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Detected bit-rate for audio or video asset. This is a read-only field. Applicable to the following creative types: INSTREAM_AUDIO, INSTREAM_VIDEO and all VPAID.',
  ),
  'childAssetType?': type(
    "'CHILD_ASSET_TYPE_FLASH' | 'CHILD_ASSET_TYPE_VIDEO' | 'CHILD_ASSET_TYPE_IMAGE' | 'CHILD_ASSET_TYPE_DATA'",
  ).describe(
    'Rich media child asset type. This is a read-only field. Applicable to the following creative types: all VPAID.',
  ),
  'collapsedSize?': SizeSchema.describe(
    'Size of an asset when collapsed. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA and all VPAID. Additionally, applicable to assets whose displayType is ASSET_DISPLAY_TYPE_EXPANDING or ASSET_DISPLAY_TYPE_PEEL_DOWN.',
  ),
  'companionCreativeIds?': type('string[]').describe(
    'List of companion creatives assigned to an in-stream video creative asset. Acceptable values include IDs of existing flash and image creatives. Applicable to INSTREAM_VIDEO creative type with dynamicAssetSelection set to true.',
  ),
  'customStartTimeValue?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Custom start time in seconds for making the asset visible. Applicable to the following creative types: all RICH_MEDIA. Value must be greater than or equal to 0.',
  ),
  'detectedFeatures?': type(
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
      'List of feature dependencies for the creative asset that are detected by Campaign Manager. Feature dependencies are features that a browser must be able to support in order to render your HTML5 creative correctly. This is a read-only, auto-generated field. Applicable to the following creative types: HTML5_BANNER. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
    ),
  'displayType?': type(
    "'ASSET_DISPLAY_TYPE_INPAGE' | 'ASSET_DISPLAY_TYPE_FLOATING' | 'ASSET_DISPLAY_TYPE_OVERLAY' | 'ASSET_DISPLAY_TYPE_EXPANDING' | 'ASSET_DISPLAY_TYPE_FLASH_IN_FLASH' | 'ASSET_DISPLAY_TYPE_FLASH_IN_FLASH_EXPANDING' | 'ASSET_DISPLAY_TYPE_PEEL_DOWN' | 'ASSET_DISPLAY_TYPE_VPAID_LINEAR' | 'ASSET_DISPLAY_TYPE_VPAID_NON_LINEAR' | 'ASSET_DISPLAY_TYPE_BACKDROP'",
  ).describe(
    'Type of rich media asset. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA.',
  ),
  'duration?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Duration in seconds for which an asset will be displayed. Applicable to the following creative types: INSTREAM_AUDIO, INSTREAM_VIDEO and VPAID_LINEAR_VIDEO. Value must be greater than or equal to 1.',
  ),
  'durationType?': type(
    "'ASSET_DURATION_TYPE_AUTO' | 'ASSET_DURATION_TYPE_NONE' | 'ASSET_DURATION_TYPE_CUSTOM'",
  ).describe(
    'Duration type for which an asset will be displayed. Applicable to the following creative types: all RICH_MEDIA.',
  ),
  'expandedDimension?': SizeSchema.describe(
    'Detected expanded dimension for video asset. This is a read-only field. Applicable to the following creative types: INSTREAM_VIDEO and all VPAID.',
  ),
  'fileSize?': type('string').describe(
    'File size associated with this creative asset. This is a read-only field. Applicable to all but the following creative types: all REDIRECT and TRACKING_TEXT.',
  ),
  'flashVersion?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Flash version of the asset. This is a read-only field. Applicable to the following creative types: FLASH_INPAGE, all RICH_MEDIA, and all VPAID. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
  ),
  'frameRate?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Video frame rate for video asset in frames per second. This is a read-only field. Applicable to the following creative types: INSTREAM_VIDEO and all VPAID.',
    ),
  'hideFlashObjects?': type('boolean').describe(
    'Whether to hide Flash objects flag for an asset. Applicable to the following creative types: all RICH_MEDIA.',
  ),
  'hideSelectionBoxes?': type('boolean').describe(
    'Whether to hide selection boxes flag for an asset. Applicable to the following creative types: all RICH_MEDIA.',
  ),
  'horizontallyLocked?': type('boolean').describe(
    'Whether the asset is horizontally locked. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA.',
  ),
  'id?': type('string').describe(
    'Numeric ID of this creative asset. This is a required field and should not be modified. Applicable to all but the following creative types: all REDIRECT and TRACKING_TEXT.',
  ),
  'idDimensionValue?': DimensionValueSchema.describe(
    'Dimension value for the ID of the asset. This is a read-only, auto-generated field.',
  ),
  'mediaDuration?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Detected duration for audio or video asset. This is a read-only field. Applicable to the following creative types: INSTREAM_AUDIO, INSTREAM_VIDEO and all VPAID.',
    ),
  'mimeType?': type('string').describe(
    'Detected MIME type for audio or video asset. This is a read-only field. Applicable to the following creative types: INSTREAM_AUDIO, INSTREAM_VIDEO and all VPAID.',
  ),
  'offset?': OffsetPositionSchema.describe(
    'Offset position for an asset in collapsed mode. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA and all VPAID. Additionally, only applicable to assets whose displayType is ASSET_DISPLAY_TYPE_EXPANDING or ASSET_DISPLAY_TYPE_PEEL_DOWN.',
  ),
  'orientation?': type("'LANDSCAPE' | 'PORTRAIT' | 'SQUARE'").describe(
    'Orientation of video asset. This is a read-only, auto-generated field.',
  ),
  'originalBackup?': type('boolean').describe(
    'Whether the backup asset is original or changed by the user in Campaign Manager. Applicable to the following creative types: all RICH_MEDIA.',
  ),
  'politeLoad?': type('boolean').describe('Whether this asset is used as a polite load asset.'),
  'position?': OffsetPositionSchema.describe(
    'Offset position for an asset. Applicable to the following creative types: all RICH_MEDIA.',
  ),
  'positionLeftUnit?': type(
    "'OFFSET_UNIT_PIXEL' | 'OFFSET_UNIT_PERCENT' | 'OFFSET_UNIT_PIXEL_FROM_CENTER'",
  ).describe(
    'Offset left unit for an asset. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA.',
  ),
  'positionTopUnit?': type(
    "'OFFSET_UNIT_PIXEL' | 'OFFSET_UNIT_PERCENT' | 'OFFSET_UNIT_PIXEL_FROM_CENTER'",
  ).describe(
    'Offset top unit for an asset. This is a read-only field if the asset displayType is ASSET_DISPLAY_TYPE_OVERLAY. Applicable to the following creative types: all RICH_MEDIA.',
  ),
  'progressiveServingUrl?': type('string').describe(
    'Progressive URL for video asset. This is a read-only field. Applicable to the following creative types: INSTREAM_VIDEO and all VPAID.',
  ),
  'pushdown?': type('boolean').describe(
    'Whether the asset pushes down other content. Applicable to the following creative types: all RICH_MEDIA. Additionally, only applicable when the asset offsets are 0, the collapsedSize.width matches size.width, and the collapsedSize.height is less than size.height.',
  ),
  'pushdownDuration?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Pushdown duration in seconds for an asset. Applicable to the following creative types: all RICH_MEDIA.Additionally, only applicable when the asset pushdown field is true, the offsets are 0, the collapsedSize.width matches size.width, and the collapsedSize.height is less than size.height. Acceptable values are 0 to 9.99, inclusive.',
    ),
  'role?': type(
    "'PRIMARY' | 'BACKUP_IMAGE' | 'ADDITIONAL_IMAGE' | 'ADDITIONAL_FLASH' | 'PARENT_VIDEO' | 'TRANSCODED_VIDEO' | 'OTHER' | 'ALTERNATE_VIDEO' | 'PARENT_AUDIO' | 'TRANSCODED_AUDIO'",
  ).describe(
    'Role of the asset in relation to creative. Applicable to all but the following creative types: all REDIRECT and TRACKING_TEXT. This is a required field. PRIMARY applies to DISPLAY, FLASH_INPAGE, HTML5_BANNER, IMAGE, DISPLAY_IMAGE_GALLERY, all RICH_MEDIA (which may contain multiple primary assets), and all VPAID creatives. BACKUP_IMAGE applies to FLASH_INPAGE, HTML5_BANNER, all RICH_MEDIA, and all VPAID creatives. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE. ADDITIONAL_IMAGE and ADDITIONAL_FLASH apply to FLASH_INPAGE creatives. OTHER refers to assets from sources other than Campaign Manager, such as Studio uploaded assets, applicable to all RICH_MEDIA and all VPAID creatives. PARENT_VIDEO refers to videos uploaded by the user in Campaign Manager and is applicable to INSTREAM_VIDEO and VPAID_LINEAR_VIDEO creatives. TRANSCODED_VIDEO refers to videos transcoded by Campaign Manager from PARENT_VIDEO assets and is applicable to INSTREAM_VIDEO and VPAID_LINEAR_VIDEO creatives. ALTERNATE_VIDEO refers to the Campaign Manager representation of child asset videos from Studio, and is applicable to VPAID_LINEAR_VIDEO creatives. These cannot be added or removed within Campaign Manager. For VPAID_LINEAR_VIDEO creatives, PARENT_VIDEO, TRANSCODED_VIDEO and ALTERNATE_VIDEO assets that are marked active serve as backup in case the VPAID creative cannot be served. Only PARENT_VIDEO assets can be added or removed for an INSTREAM_VIDEO or VPAID_LINEAR_VIDEO creative. PARENT_AUDIO refers to audios uploaded by the user in Campaign Manager and is applicable to INSTREAM_AUDIO creatives. TRANSCODED_AUDIO refers to audios transcoded by Campaign Manager from PARENT_AUDIO assets and is applicable to INSTREAM_AUDIO creatives. ',
  ),
  'size?': SizeSchema.describe(
    'Size associated with this creative asset. This is a required field when applicable; however for IMAGE and FLASH_INPAGE, creatives if left blank, this field will be automatically set using the actual size of the associated image asset. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, FLASH_INPAGE, HTML5_BANNER, IMAGE, and all RICH_MEDIA. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
  ),
  'sslCompliant?': type('boolean').describe(
    'Whether the asset is SSL-compliant. This is a read-only field. Applicable to all but the following creative types: all REDIRECT and TRACKING_TEXT.',
  ),
  'startTimeType?': type("'ASSET_START_TIME_TYPE_NONE' | 'ASSET_START_TIME_TYPE_CUSTOM'").describe(
    'Initial wait time type before making the asset visible. Applicable to the following creative types: all RICH_MEDIA.',
  ),
  'streamingServingUrl?': type('string').describe(
    'Streaming URL for video asset. This is a read-only field. Applicable to the following creative types: INSTREAM_VIDEO and all VPAID.',
  ),
  'transparency?': type('boolean').describe(
    'Whether the asset is transparent. Applicable to the following creative types: all RICH_MEDIA. Additionally, only applicable to HTML5 assets.',
  ),
  'verticallyLocked?': type('boolean').describe(
    'Whether the asset is vertically locked. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA.',
  ),
  'windowMode?': type("'OPAQUE' | 'WINDOW' | 'TRANSPARENT'").describe(
    'Window mode options for flash assets. Applicable to the following creative types: FLASH_INPAGE, RICH_MEDIA_DISPLAY_EXPANDING, RICH_MEDIA_IM_EXPAND, RICH_MEDIA_DISPLAY_BANNER, and RICH_MEDIA_INPAGE_FLOATING.',
  ),
  'zIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'zIndex value of an asset. Applicable to the following creative types: all RICH_MEDIA.Additionally, only applicable to assets whose displayType is NOT one of the following types: ASSET_DISPLAY_TYPE_INPAGE or ASSET_DISPLAY_TYPE_OVERLAY. Acceptable values are -999999999 to 999999999, inclusive.',
  ),
  'zipFilename?': type('string').describe(
    'File name of zip file. This is a read-only field. Applicable to the following creative types: HTML5_BANNER.',
  ),
  'zipFilesize?': type('string').describe(
    'Size of zip file. This is a read-only field. Applicable to the following creative types: HTML5_BANNER.',
  ),
}).describe('Creative Asset.')

export type CreativeAsset = typeof CreativeAssetSchema.infer

export const CreativeFieldAssignmentSchema = type({
  'creativeFieldId?': type('string').describe('ID of the creative field.'),
  'creativeFieldValueId?': type('string').describe('ID of the creative field value.'),
}).describe('Creative Field Assignment.')

export type CreativeFieldAssignment = typeof CreativeFieldAssignmentSchema.infer

export const FsCommandSchema = type({
  'left?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Distance from the left of the browser.Applicable when positionOption is DISTANCE_FROM_TOP_LEFT_CORNER.',
  ),
  'positionOption?': type("'CENTERED' | 'DISTANCE_FROM_TOP_LEFT_CORNER'").describe(
    'Position in the browser where the window will open.',
  ),
  'top?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Distance from the top of the browser. Applicable when positionOption is DISTANCE_FROM_TOP_LEFT_CORNER.',
  ),
  'windowHeight?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Height of the window.',
  ),
  'windowWidth?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Width of the window.',
  ),
}).describe('FsCommand.')

export type FsCommand = typeof FsCommandSchema.infer

export const ObaIconSchema = type({
  'iconClickThroughUrl?': type('string').describe(
    'URL to redirect to when an OBA icon is clicked.',
  ),
  'iconClickTrackingUrl?': type('string').describe(
    'URL to track click when an OBA icon is clicked.',
  ),
  'iconViewTrackingUrl?': type('string').describe('URL to track view when an OBA icon is clicked.'),
  'program?': type('string').describe(
    'Identifies the industry initiative that the icon supports. For example, AdChoices.',
  ),
  'resourceUrl?': type('string').describe(
    'OBA icon resource URL. Campaign Manager only supports image and JavaScript icons. Learn more',
  ),
  'size?': SizeSchema.describe('OBA icon size.'),
  'xPosition?': type('string').describe(
    'OBA icon x coordinate position. Accepted values are left or right.',
  ),
  'yPosition?': type('string').describe(
    'OBA icon y coordinate position. Accepted values are top or bottom.',
  ),
}).describe('Online Behavioral Advertiser icon.')

export type ObaIcon = typeof ObaIconSchema.infer

export const VideoOffsetSchema = type({
  'offsetPercentage?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Duration, as a percentage of video duration. Do not set when offsetSeconds is set. Acceptable values are 0 to 100, inclusive.',
  ),
  'offsetSeconds?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Duration, in seconds. Do not set when offsetPercentage is set. Acceptable values are 0 to 86399, inclusive.',
  ),
}).describe('Video Offset')

export type VideoOffset = typeof VideoOffsetSchema.infer

export const ThirdPartyTrackingUrlSchema = type({
  'thirdPartyUrlType?': type
    .enumerated(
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
    )
    .describe('Third-party URL type for in-stream video and in-stream audio creatives.'),
  'url?': type('string').describe('URL for the specified third-party URL type.'),
}).describe('Third-party Tracking URL.')

export type ThirdPartyTrackingUrl = typeof ThirdPartyTrackingUrlSchema.infer

export const UniversalAdIdSchema = type({
  'registry?': type("'OTHER' | 'AD_ID_OFFICIAL' | 'CLEARCAST' | 'DCM'").describe(
    'Registry used for the Ad ID value.',
  ),
  'value?': type('string').describe(
    'ID value for this creative. Only alphanumeric characters and the following symbols are valid: "_/\\-". Maximum length is 64 characters. Read only when registry is DCM.',
  ),
}).describe(
  'A Universal Ad ID as per the VAST 4.0 spec. Applicable to the following creative types: INSTREAM_AUDIO, INSTREAM_VIDEO and VPAID.',
)

export type UniversalAdId = typeof UniversalAdIdSchema.infer

export const CreativeSchema = type({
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
    .describe('Creative field assignments for this creative. Applicable to all creative types.'),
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
}).describe('Contains properties of a Creative.')

export type Creative = typeof CreativeSchema.infer

export const CreativeAssetMetadataSchema = type({
  'assetIdentifier?': CreativeAssetIdSchema.describe(
    'ID of the creative asset. This is a required field.',
  ),
  'clickTags?': type(ClickTagSchema)
    .array()
    .describe(
      'List of detected click tags for assets. This is a read-only, auto-generated field. This field is empty for a rich media asset.',
    ),
  'counterCustomEvents?': type(CreativeCustomEventSchema)
    .array()
    .describe(
      'List of counter events configured for the asset. This is a read-only, auto-generated field and only applicable to a rich media asset.',
    ),
  'detectedFeatures?': type(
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
      'List of feature dependencies for the creative asset that are detected by Campaign Manager. Feature dependencies are features that a browser must be able to support in order to render your HTML5 creative correctly. This is a read-only, auto-generated field.',
    ),
  'exitCustomEvents?': type(CreativeCustomEventSchema)
    .array()
    .describe(
      'List of exit events configured for the asset. This is a read-only, auto-generated field and only applicable to a rich media asset.',
    ),
  'id?': type('string').describe(
    'Numeric ID of the asset. This is a read-only, auto-generated field.',
  ),
  'idDimensionValue?': DimensionValueSchema.describe(
    'Dimension value for the numeric ID of the asset. This is a read-only, auto-generated field.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeAssetMetadata".',
  ),
  'richMedia?': type('boolean').describe(
    'True if the uploaded asset is a rich media asset. This is a read-only, auto-generated field.',
  ),
  'timerCustomEvents?': type(CreativeCustomEventSchema)
    .array()
    .describe(
      'List of timer events configured for the asset. This is a read-only, auto-generated field and only applicable to a rich media asset.',
    ),
  'warnedValidationRules?': type(
    type.enumerated(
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
    ),
  )
    .array()
    .describe(
      'Rules validated during code generation that generated a warning. This is a read-only, auto-generated field. Possible values are: - "ADMOB_REFERENCED" - "ASSET_FORMAT_UNSUPPORTED_DCM" - "ASSET_INVALID" - "CLICK_TAG_HARD_CODED" - "CLICK_TAG_INVALID" - "CLICK_TAG_IN_GWD" - "CLICK_TAG_MISSING" - "CLICK_TAG_MORE_THAN_ONE" - "CLICK_TAG_NON_TOP_LEVEL" - "COMPONENT_UNSUPPORTED_DCM" - "ENABLER_UNSUPPORTED_METHOD_DCM" - "EXTERNAL_FILE_REFERENCED" - "FILE_DETAIL_EMPTY" - "FILE_TYPE_INVALID" - "GWD_PROPERTIES_INVALID" - "HTML5_FEATURE_UNSUPPORTED" - "LINKED_FILE_NOT_FOUND" - "MAX_FLASH_VERSION_11" - "MRAID_REFERENCED" - "NOT_SSL_COMPLIANT" - "ORPHANED_ASSET" - "PRIMARY_HTML_MISSING" - "SVG_INVALID" - "ZIP_INVALID" ',
    ),
}).describe(
  'CreativeAssets contains properties of a creative asset file which will be uploaded or has already been uploaded. Refer to the creative sample code for how to upload assets and insert a creative.',
)

export type CreativeAssetMetadata = typeof CreativeAssetMetadataSchema.infer

export const CreativeFieldSchema = type({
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
}).describe('Contains properties of a creative field.')

export type CreativeField = typeof CreativeFieldSchema.infer

export const CreativeFieldValueSchema = type({
  'id?': type('string').describe(
    'ID of this creative field value. This is a read-only, auto-generated field.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeFieldValue".',
  ),
  'value?': type('string').describe(
    'Value of this creative field value. It needs to be less than 256 characters in length and unique per creative field.',
  ),
}).describe('Contains properties of a creative field value.')

export type CreativeFieldValue = typeof CreativeFieldValueSchema.infer

export const CreativeFieldValuesListResponseSchema = type({
  'creativeFieldValues?': type(CreativeFieldValueSchema)
    .array()
    .describe('Creative field value collection.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeFieldValuesListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'Pagination token to be used for the next list operation.',
  ),
}).describe('Creative Field Value List Response')

export type CreativeFieldValuesListResponse = typeof CreativeFieldValuesListResponseSchema.infer

export const CreativeFieldsListResponseSchema = type({
  'creativeFields?': type(CreativeFieldSchema).array().describe('Creative field collection.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeFieldsListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'Pagination token to be used for the next list operation.',
  ),
}).describe('Creative Field List Response')

export type CreativeFieldsListResponse = typeof CreativeFieldsListResponseSchema.infer

export const CreativeGroupSchema = type({
  'accountId?': type('string').describe(
    'Account ID of this creative group. This is a read-only field that can be left blank.',
  ),
  'advertiserId?': type('string').describe(
    'Advertiser ID of this creative group. This is a required field on insertion.',
  ),
  'advertiserIdDimensionValue?': DimensionValueSchema.describe(
    'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
  ),
  'groupNumber?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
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
}).describe('Contains properties of a creative group.')

export type CreativeGroup = typeof CreativeGroupSchema.infer

export const CreativeGroupsListResponseSchema = type({
  'creativeGroups?': type(CreativeGroupSchema).array().describe('Creative group collection.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeGroupsListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'Pagination token to be used for the next list operation.',
  ),
}).describe('Creative Group List Response')

export type CreativeGroupsListResponse = typeof CreativeGroupsListResponseSchema.infer

export const CreativesListResponseSchema = type({
  'creatives?': type(CreativeSchema).array().describe('Creative collection.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativesListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'Pagination token to be used for the next list operation.',
  ),
}).describe('Creative List Response')

export type CreativesListResponse = typeof CreativesListResponseSchema.infer

export const CustomEventClickAnnotationSchema = type({
  'gclid?': type('string').describe(
    'The Google click ID. Use this field to annotate the click associated with the gclid.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEventClickAnnotation".',
  ),
}).describe('Annotate a click event.')

export type CustomEventClickAnnotation = typeof CustomEventClickAnnotationSchema.infer

export const CustomEventImpressionAnnotationSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEventImpressionAnnotation".',
  ),
  'pathImpressionId?': type('string').describe(
    'The path impression ID. Use this field to annotate the impression associated with the pathImpressionId.',
  ),
}).describe('Annotate an impression.')

export type CustomEventImpressionAnnotation = typeof CustomEventImpressionAnnotationSchema.infer

export const CustomVariableSchema = type({
  'index?': type('string').describe('The index of the custom variable.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customVariable".',
  ),
  'value?': type('string').describe(
    'The value of the custom variable. The length of string must not exceed 50 characters.',
  ),
}).describe('Custom variable.')

export type CustomVariable = typeof CustomVariableSchema.infer

export const DV3IdsSchema = type({
  'dvCampaignId?': type('string').describe('Campaign ID for DV360.'),
  'dvCreativeId?': type('string').describe('Creative ID for DV360.'),
  'dvInsertionOrderId?': type('string').describe('Insertion Order ID for DV360.'),
  'dvLineItemId?': type('string').describe('Line Item ID for DV360.'),
  'dvSiteId?': type('string').describe('Site ID for DV360.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#dV3Ids".',
  ),
}).describe('DV360 IDs related to the custom event.')

export type DV3Ids = typeof DV3IdsSchema.infer

export const CustomEventInsertSchema = type({
  'cmDimensions?': CampaignManagerIdsSchema.describe(
    'Campaign Manager dimensions associated with the event.',
  ),
  'dv3Dimensions?': DV3IdsSchema.describe('DV360 dimensions associated with the event.'),
  'insertEventType?': type("'UNKNOWN' | 'IMPRESSION' | 'CLICK'").describe(
    'The type of event to insert.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEventInsert".',
  ),
  'matchId?': type('string').describe(
    'The match ID field. A match ID is your own first-party identifier that has been synced with Google using the match ID feature in Floodlight. This field is mutually exclusive with mobileDeviceId, and at least one of the two fields is required.',
  ),
  'mobileDeviceId?': type('string').describe(
    'The mobile device ID. This field is mutually exclusive with matchId, and at least one of the two fields is required.',
  ),
}).describe('Custom event to be inserted.')

export type CustomEventInsert = typeof CustomEventInsertSchema.infer

export const CustomEventSchema = type({
  'annotateClickEvent?': CustomEventClickAnnotationSchema.describe(
    'Annotate a click event. This field is mutually exclusive with insertEvent and annotateImpressionEvent. This or insertEvent and annotateImpressionEvent is a required field.',
  ),
  'annotateImpressionEvent?': CustomEventImpressionAnnotationSchema.describe(
    'Annotate an impression. This field is mutually exclusive with insertEvent and annotateClickEvent. This or insertEvent and annotateClickEvent is a required field.',
  ),
  'customVariables?': type(CustomVariableSchema)
    .array()
    .describe('Custom variables associated with the event.'),
  'eventType?': type("'UNKNOWN' | 'INSERT' | 'ANNOTATE'").describe(
    'The type of event. If INSERT, the fields in insertEvent need to be populated. If ANNOTATE, the fields in either annotateClickEvent or annotateImpressionEvent need to be populated.',
  ),
  'floodlightConfigurationId?': type('string').describe(
    'Floodlight configuration ID of the advertiser the event is linked to. This is a required field.',
  ),
  'insertEvent?': CustomEventInsertSchema.describe(
    'Insert custom event. This field is mutually exclusive with annotateClickEvent and annotateImpressionEvent. This or annotateClickEvent and annotateImpressionEvent is a required field.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEvent".',
  ),
  'ordinal?': type('string').describe(
    'The ordinal of this custom event. This is a required field.',
  ),
  'timestampMicros?': type('string').describe(
    'The timestamp of this custom event, in Unix epoch micros. This is a required field.',
  ),
}).describe(
  'Experimental feature (no support provided) A custom event represents a third party impression, a third party click, an annotation on a first party impression, or an annotation on a first party click.',
)

export type CustomEvent = typeof CustomEventSchema.infer

export const CustomEventErrorSchema = type({
  'code?': type(
    "'UNKNOWN' | 'INVALID_ARGUMENT' | 'INTERNAL' | 'PERMISSION_DENIED' | 'NOT_FOUND'",
  ).describe('The error code.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEventError".',
  ),
  'message?': type('string').describe('A description of the error.'),
}).describe('The error code and description for a custom event that failed to insert.')

export type CustomEventError = typeof CustomEventErrorSchema.infer

export const CustomEventStatusSchema = type({
  'customEvent?': CustomEventSchema.describe('The original custom event that was inserted.'),
  'errors?': type(CustomEventErrorSchema)
    .array()
    .describe('A list of errors related to this custom event.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEventStatus".',
  ),
}).describe('The original custom event that was inserted and whether there were any errors.')

export type CustomEventStatus = typeof CustomEventStatusSchema.infer

export const CustomEventsBatchInsertRequestSchema = type({
  'customEvents?': type(CustomEventSchema).array().describe('The set of custom events to insert.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEventsBatchInsertRequest".',
  ),
}).describe('Insert Custom Events Request.')

export type CustomEventsBatchInsertRequest = typeof CustomEventsBatchInsertRequestSchema.infer

export const CustomEventsBatchInsertResponseSchema = type({
  'hasFailures?': type('boolean').describe(
    'Indicates that some or all custom events failed to insert.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEventsBatchInsertResponse".',
  ),
  'status?': type(CustomEventStatusSchema)
    .array()
    .describe(
      'The insert status of each custom event. Statuses are returned in the same order that conversions are inserted.',
    ),
}).describe('Insert Custom Events Response.')

export type CustomEventsBatchInsertResponse = typeof CustomEventsBatchInsertResponseSchema.infer

export const CustomRichMediaEventsSchema = type({
  'filteredEventIds?': type(DimensionValueSchema)
    .array()
    .describe(
      'List of custom rich media event IDs. Dimension values must be all of type dfa:richMediaEventTypeIdAndName.',
    ),
  'kind?': type('string').describe(
    'The kind of resource this is, in this case dfareporting#customRichMediaEvents.',
  ),
}).describe('Represents a Custom Rich Media Events group.')

export type CustomRichMediaEvents = typeof CustomRichMediaEventsSchema.infer

export const CustomViewabilityMetricConfigurationSchema = type({
  'audible?': type('boolean').describe('Whether the video must be audible to count an impression.'),
  'timeMillis?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The time in milliseconds the video must play for the Custom Viewability Metric to count an impression. If both this and timePercent are specified, the earlier of the two will be used.',
  ),
  'timePercent?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The percentage of video that must play for the Custom Viewability Metric to count an impression. If both this and timeMillis are specified, the earlier of the two will be used.',
  ),
  'viewabilityPercent?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The percentage of video that must be on screen for the Custom Viewability Metric to count an impression.',
  ),
}).describe(
  'The attributes, like playtime and percent onscreen, that define the Custom Viewability Metric.',
)

export type CustomViewabilityMetricConfiguration =
  typeof CustomViewabilityMetricConfigurationSchema.infer

export const CustomViewabilityMetricSchema = type({
  'configuration?': CustomViewabilityMetricConfigurationSchema.describe(
    'Configuration of the custom viewability metric.',
  ),
  'id?': type('string').describe('ID of the custom viewability metric.'),
  'name?': type('string').describe('Name of the custom viewability metric.'),
}).describe('Custom Viewability Metric')

export type CustomViewabilityMetric = typeof CustomViewabilityMetricSchema.infer

export const DateRangeSchema = type({
  'endDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'kind?': type('string').describe(
    'The kind of resource this is, in this case dfareporting#dateRange.',
  ),
  'relativeDateRange?': type
    .enumerated(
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
    )
    .describe('The date range relative to the date of when the report is run.'),
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
}).describe('Represents a date range.')

export type DateRange = typeof DateRangeSchema.infer

export const DfpSettingsSchema = type({
  'dfpNetworkCode?': type('string').describe('Ad Manager network code for this directory site.'),
  'dfpNetworkName?': type('string').describe('Ad Manager network name for this directory site.'),
  'programmaticPlacementAccepted?': type('boolean').describe(
    'Whether this directory site accepts programmatic placements.',
  ),
  'pubPaidPlacementAccepted?': type('boolean').describe(
    'Whether this directory site accepts publisher-paid tags.',
  ),
  'publisherPortalOnly?': type('boolean').describe(
    'Whether this directory site is available only via Publisher Portal.',
  ),
}).describe('Google Ad Manager Settings')

export type DfpSettings = typeof DfpSettingsSchema.infer

export const DimensionFilterSchema = type({
  'dimensionName?': type('string').describe('The name of the dimension to filter.'),
  'kind?': type('string').describe(
    'The kind of resource this is, in this case dfareporting#dimensionFilter.',
  ),
  'value?': type('string').describe('The value of the dimension to filter.'),
}).describe('Represents a dimension filter.')

export type DimensionFilter = typeof DimensionFilterSchema.infer

export const DimensionValueListSchema = type({
  'etag?': type('string').describe('The eTag of this response for caching purposes.'),
  'items?': type(DimensionValueSchema)
    .array()
    .describe('The dimension values returned in this response.'),
  'kind?': type('string').describe(
    'The kind of list this is, in this case dfareporting#dimensionValueList.',
  ),
  'nextPageToken?': type('string').describe(
    'Continuation token used to page through dimension values. To retrieve the next page of results, set the next request\'s "pageToken" to the value of this field. The page token is only valid for a limited amount of time and should not be persisted.',
  ),
}).describe('Represents the list of DimensionValue resources.')

export type DimensionValueList = typeof DimensionValueListSchema.infer

export const DimensionValueRequestSchema = type({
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
}).describe('Represents a DimensionValuesRequest.')

export type DimensionValueRequest = typeof DimensionValueRequestSchema.infer

export const DirectorySiteSettingsSchema = type({
  'activeViewOptOut?': type('boolean').describe(
    'Whether this directory site has disabled active view creatives.',
  ),
  'dfpSettings?': DfpSettingsSchema.describe('Directory site Ad Manager settings.'),
  'instreamVideoPlacementAccepted?': type('boolean').describe(
    'Whether this site accepts in-stream video ads.',
  ),
  'interstitialPlacementAccepted?': type('boolean').describe(
    'Whether this site accepts interstitial ads.',
  ),
}).describe('Directory Site Settings')

export type DirectorySiteSettings = typeof DirectorySiteSettingsSchema.infer

export const DirectorySiteSchema = type({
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
}).describe(
  'DirectorySites contains properties of a website from the Site Directory. Sites need to be added to an account via the Sites resource before they can be assigned to a placement.',
)

export type DirectorySite = typeof DirectorySiteSchema.infer

export const DirectorySitesListResponseSchema = type({
  'directorySites?': type(DirectorySiteSchema).array().describe('Directory site collection.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#directorySitesListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'Pagination token to be used for the next list operation.',
  ),
}).describe('Directory Site List Response')

export type DirectorySitesListResponse = typeof DirectorySitesListResponseSchema.infer

export const DynamicTargetingKeySchema = type({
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
}).describe(
  'Contains properties of a dynamic targeting key. Dynamic targeting keys are unique, user-friendly labels, created at the advertiser level in DCM, that can be assigned to ads, creatives, and placements and used for targeting with Studio dynamic creatives. Use these labels instead of numeric Campaign Manager IDs (such as placement IDs) to save time and avoid errors in your dynamic feeds.',
)

export type DynamicTargetingKey = typeof DynamicTargetingKeySchema.infer

export const DynamicTargetingKeysListResponseSchema = type({
  'dynamicTargetingKeys?': type(DynamicTargetingKeySchema)
    .array()
    .describe('Dynamic targeting key collection.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#dynamicTargetingKeysListResponse".',
  ),
}).describe('Dynamic Targeting Key List Response')

export type DynamicTargetingKeysListResponse = typeof DynamicTargetingKeysListResponseSchema.infer

export const EventTagSchema = type({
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
  'urlEscapeLevels?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of times the landing page URL should be URL-escaped before being appended to the click-through event tag URL. Only applies to click-through event tags as specified by the event tag type.',
  ),
}).describe('Contains properties of an event tag.')

export type EventTag = typeof EventTagSchema.infer

export const EventTagsListResponseSchema = type({
  'eventTags?': type(EventTagSchema).array().describe('Event tag collection.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#eventTagsListResponse".',
  ),
}).describe('Event Tag List Response')

export type EventTagsListResponse = typeof EventTagsListResponseSchema.infer

export const FileSchema = type({
  'dateRange?': DateRangeSchema.describe(
    'The date range for which the file has report data. The date range will always be the absolute date range for which the report is run.',
  ),
  'etag?': type('string').describe('Etag of this resource.'),
  'fileName?': type('string').describe('The filename of the file.'),
  'format?': type("'CSV' | 'EXCEL'").describe(
    'The output format of the report. Only available once the file is available.',
  ),
  'id?': type('string').describe('The unique ID of this report file.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#file".',
  ),
  'lastModifiedTime?': type('string').describe(
    'The timestamp in milliseconds since epoch when this file was last modified.',
  ),
  'reportId?': type('string').describe('The ID of the report this file was generated from.'),
  'status?': type("'PROCESSING' | 'REPORT_AVAILABLE' | 'FAILED' | 'CANCELLED'").describe(
    'The status of the report file.',
  ),
  'urls?': type({
    'apiUrl?': type('string').describe('The URL for downloading the report data through the API.'),
    'browserUrl?': type('string').describe(
      'The URL for downloading the report data through a browser.',
    ),
  }).describe('The URLs where the completed report file can be downloaded.'),
}).describe(
  'Represents a File resource. A file contains the metadata for a report run. It shows the status of the run and holds the URLs to the generated report data if the run is finished and the status is "REPORT_AVAILABLE".',
)

export type File = typeof FileSchema.infer

export const FileListSchema = type({
  'etag?': type('string').describe('Etag of this resource.'),
  'items?': type(FileSchema).array().describe('The files returned in this response.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#fileList".',
  ),
  'nextPageToken?': type('string').describe(
    'Continuation token used to page through files. To retrieve the next page of results, set the next request\'s "pageToken" to the value of this field. The page token is only valid for a limited amount of time and should not be persisted.',
  ),
}).describe('List of files for a report.')

export type FileList = typeof FileListSchema.infer

export const FlightSchema = type({
  'endDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'rateOrCost?': type('string').describe('Rate or cost of this flight.'),
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'units?': type('string').describe('Units of this flight.'),
}).describe('Flight')

export type Flight = typeof FlightSchema.infer

export const FloodlightActivitiesGenerateTagResponseSchema = type({
  'floodlightActivityTag?': type('string').describe(
    'Generated tag for this Floodlight activity. For global site tags, this is the event snippet.',
  ),
  'globalSiteTagGlobalSnippet?': type('string').describe(
    'The global snippet section of a global site tag. The global site tag sets new cookies on your domain, which will store a unique identifier for a user or the ad click that brought the user to your site. Learn more.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightActivitiesGenerateTagResponse".',
  ),
}).describe('Floodlight Activity GenerateTag Response')

export type FloodlightActivitiesGenerateTagResponse =
  typeof FloodlightActivitiesGenerateTagResponseSchema.infer

export const FloodlightActivityDynamicTagSchema = type({
  'id?': type('string').describe(
    'ID of this dynamic tag. This is a read-only, auto-generated field.',
  ),
  'name?': type('string').describe('Name of this tag.'),
  'tag?': type('string').describe('Tag code.'),
}).describe('Dynamic Tag')

export type FloodlightActivityDynamicTag = typeof FloodlightActivityDynamicTagSchema.infer

export const FloodlightActivityPublisherDynamicTagSchema = type({
  'clickThrough?': type('boolean').describe(
    'Whether this tag is applicable only for click-throughs.',
  ),
  'directorySiteId?': type('string').describe(
    'Directory site ID of this dynamic tag. This is a write-only field that can be used as an alternative to the siteId field. When this resource is retrieved, only the siteId field will be populated.',
  ),
  'dynamicTag?': FloodlightActivityDynamicTagSchema.describe('Dynamic floodlight tag.'),
  'siteId?': type('string').describe('Site ID of this dynamic tag.'),
  'siteIdDimensionValue?': DimensionValueSchema.describe(
    'Dimension value for the ID of the site. This is a read-only, auto-generated field.',
  ),
  'viewThrough?': type('boolean').describe(
    'Whether this tag is applicable only for view-throughs.',
  ),
}).describe('Publisher Dynamic Tag')

export type FloodlightActivityPublisherDynamicTag =
  typeof FloodlightActivityPublisherDynamicTagSchema.infer

export const FloodlightActivitySchema = type({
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
  'notes?': type('string').describe('General notes or implementation instructions for the tag.'),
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
  'status?': type("'ACTIVE' | 'ARCHIVED_AND_DISABLED' | 'ARCHIVED' | 'DISABLED_POLICY'").describe(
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
}).describe('Contains properties of a Floodlight activity.')

export type FloodlightActivity = typeof FloodlightActivitySchema.infer

export const FloodlightActivitiesListResponseSchema = type({
  'floodlightActivities?': type(FloodlightActivitySchema)
    .array()
    .describe('Floodlight activity collection.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightActivitiesListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'Pagination token to be used for the next list operation.',
  ),
}).describe('Floodlight Activity List Response')

export type FloodlightActivitiesListResponse = typeof FloodlightActivitiesListResponseSchema.infer

export const FloodlightActivityGroupSchema = type({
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
}).describe('Contains properties of a Floodlight activity group.')

export type FloodlightActivityGroup = typeof FloodlightActivityGroupSchema.infer

export const FloodlightActivityGroupsListResponseSchema = type({
  'floodlightActivityGroups?': type(FloodlightActivityGroupSchema)
    .array()
    .describe('Floodlight activity group collection.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightActivityGroupsListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'Pagination token to be used for the next list operation.',
  ),
}).describe('Floodlight Activity Group List Response')

export type FloodlightActivityGroupsListResponse =
  typeof FloodlightActivityGroupsListResponseSchema.infer

export const OmnitureSettingsSchema = type({
  'omnitureCostDataEnabled?': type('boolean').describe(
    'Whether placement cost data will be sent to Omniture. This property can be enabled only if omnitureIntegrationEnabled is true.',
  ),
  'omnitureIntegrationEnabled?': type('boolean').describe(
    'Whether Omniture integration is enabled. This property can be enabled only when the "Advanced Ad Serving" account setting is enabled.',
  ),
}).describe('Omniture Integration Settings.')

export type OmnitureSettings = typeof OmnitureSettingsSchema.infer

export const TagSettingsSchema = type({
  'dynamicTagEnabled?': type('boolean').describe('Whether dynamic floodlight tags are enabled.'),
  'imageTagEnabled?': type('boolean').describe('Whether image tags are enabled.'),
}).describe('Dynamic and Image Tag Settings.')

export type TagSettings = typeof TagSettingsSchema.infer

export const ThirdPartyAuthenticationTokenSchema = type({
  'name?': type('string').describe('Name of the third-party authentication token.'),
  'value?': type('string').describe(
    'Value of the third-party authentication token. This is a read-only, auto-generated field.',
  ),
}).describe('Third Party Authentication Token')

export type ThirdPartyAuthenticationToken = typeof ThirdPartyAuthenticationTokenSchema.infer

export const UserDefinedVariableConfigurationSchema = type({
  'dataType?': type("'STRING' | 'NUMBER'").describe(
    'Data type for the variable. This is a required field.',
  ),
  'reportName?': type('string').describe(
    'User-friendly name for the variable which will appear in reports. This is a required field, must be less than 64 characters long, and cannot contain the following characters: ""<>".',
  ),
  'variableType?': type
    .enumerated(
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
    )
    .describe('Variable name in the tag. This is a required field.'),
}).describe('User Defined Variable configuration.')

export type UserDefinedVariableConfiguration = typeof UserDefinedVariableConfigurationSchema.infer

export const FloodlightConfigurationSchema = type({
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
}).describe('Contains properties of a Floodlight configuration.')

export type FloodlightConfiguration = typeof FloodlightConfigurationSchema.infer

export const FloodlightConfigurationsListResponseSchema = type({
  'floodlightConfigurations?': type(FloodlightConfigurationSchema)
    .array()
    .describe('Floodlight configuration collection.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightConfigurationsListResponse".',
  ),
}).describe('Floodlight Configuration List Response')

export type FloodlightConfigurationsListResponse =
  typeof FloodlightConfigurationsListResponseSchema.infer

export const PricingSchema = type({
  'capCostType?': type(
    "'PLANNING_PLACEMENT_CAP_COST_TYPE_NONE' | 'PLANNING_PLACEMENT_CAP_COST_TYPE_MONTHLY' | 'PLANNING_PLACEMENT_CAP_COST_TYPE_CUMULATIVE'",
  ).describe('Cap cost type of this inventory item.'),
  'endDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'flights?': type(FlightSchema)
    .array()
    .describe(
      'Flights of this inventory item. A flight (a.k.a. pricing period) represents the inventory item pricing information for a specific period of time.',
    ),
  'groupType?': type(
    "'PLANNING_PLACEMENT_GROUP_TYPE_PACKAGE' | 'PLANNING_PLACEMENT_GROUP_TYPE_ROADBLOCK'",
  ).describe(
    'Group type of this inventory item if it represents a placement group. Is null otherwise. There are two type of placement groups: PLANNING_PLACEMENT_GROUP_TYPE_PACKAGE is a simple group of inventory items that acts as a single pricing point for a group of tags. PLANNING_PLACEMENT_GROUP_TYPE_ROADBLOCK is a group of inventory items that not only acts as a single pricing point, but also assumes that all the tags in it will be served at the same time. A roadblock requires one of its assigned inventory items to be marked as primary.',
  ),
  'pricingType?': type(
    "'PLANNING_PLACEMENT_PRICING_TYPE_IMPRESSIONS' | 'PLANNING_PLACEMENT_PRICING_TYPE_CPM' | 'PLANNING_PLACEMENT_PRICING_TYPE_CLICKS' | 'PLANNING_PLACEMENT_PRICING_TYPE_CPC' | 'PLANNING_PLACEMENT_PRICING_TYPE_CPA' | 'PLANNING_PLACEMENT_PRICING_TYPE_FLAT_RATE_IMPRESSIONS' | 'PLANNING_PLACEMENT_PRICING_TYPE_FLAT_RATE_CLICKS' | 'PLANNING_PLACEMENT_PRICING_TYPE_CPM_ACTIVEVIEW'",
  ).describe('Pricing type of this inventory item.'),
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
}).describe('Pricing Information')

export type Pricing = typeof PricingSchema.infer

export const InventoryItemSchema = type({
  'accountId?': type('string').describe('Account ID of this inventory item.'),
  'adSlots?': type(AdSlotSchema)
    .array()
    .describe(
      'Ad slots of this inventory item. If this inventory item represents a standalone placement, there will be exactly one ad slot. If this inventory item represents a placement group, there will be more than one ad slot, each representing one child placement in that placement group.',
    ),
  'advertiserId?': type('string').describe('Advertiser ID of this inventory item.'),
  'contentCategoryId?': type('string').describe('Content category ID of this inventory item.'),
  'estimatedClickThroughRate?': type('string').describe(
    'Estimated click-through rate of this inventory item.',
  ),
  'estimatedConversionRate?': type('string').describe(
    'Estimated conversion rate of this inventory item.',
  ),
  'id?': type('string').describe('ID of this inventory item.'),
  'inPlan?': type('boolean').describe('Whether this inventory item is in plan.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#inventoryItem".',
  ),
  'lastModifiedInfo?': LastModifiedInfoSchema.describe(
    'Information about the most recent modification of this inventory item.',
  ),
  'name?': type('string').describe(
    'Name of this inventory item. For standalone inventory items, this is the same name as that of its only ad slot. For group inventory items, this can differ from the name of any of its ad slots.',
  ),
  'negotiationChannelId?': type('string').describe(
    'Negotiation channel ID of this inventory item.',
  ),
  'orderId?': type('string').describe('Order ID of this inventory item.'),
  'placementStrategyId?': type('string').describe('Placement strategy ID of this inventory item.'),
  'pricing?': PricingSchema.describe('Pricing of this inventory item.'),
  'projectId?': type('string').describe('Project ID of this inventory item.'),
  'rfpId?': type('string').describe('RFP ID of this inventory item.'),
  'siteId?': type('string').describe('ID of the site this inventory item is associated with.'),
  'subaccountId?': type('string').describe('Subaccount ID of this inventory item.'),
  'type?': type("'PLANNING_PLACEMENT_TYPE_REGULAR' | 'PLANNING_PLACEMENT_TYPE_CREDIT'").describe(
    'Type of inventory item.',
  ),
}).describe('Represents a buy from the Planning inventory store.')

export type InventoryItem = typeof InventoryItemSchema.infer

export const InventoryItemsListResponseSchema = type({
  'inventoryItems?': type(InventoryItemSchema).array().describe('Inventory item collection'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#inventoryItemsListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'Pagination token to be used for the next list operation.',
  ),
}).describe('Inventory item List Response')

export type InventoryItemsListResponse = typeof InventoryItemsListResponseSchema.infer

export const LanguagesListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#languagesListResponse".',
  ),
  'languages?': type(LanguageSchema).array().describe('Language collection.'),
}).describe('Language List Response')

export type LanguagesListResponse = typeof LanguagesListResponseSchema.infer

export const ListPopulationTermSchema = type({
  'contains?': type('boolean').describe(
    'Will be true if the term should check if the user is in the list and false if the term should check if the user is not in the list. This field is only relevant when type is set to LIST_MEMBERSHIP_TERM. False by default.',
  ),
  'negation?': type('boolean').describe(
    'Whether to negate the comparison result of this term during rule evaluation. This field is only relevant when type is left unset or set to CUSTOM_VARIABLE_TERM or REFERRER_TERM.',
  ),
  'operator?': type(
    "'NUM_EQUALS' | 'NUM_LESS_THAN' | 'NUM_LESS_THAN_EQUAL' | 'NUM_GREATER_THAN' | 'NUM_GREATER_THAN_EQUAL' | 'STRING_EQUALS' | 'STRING_CONTAINS'",
  ).describe(
    'Comparison operator of this term. This field is only relevant when type is left unset or set to CUSTOM_VARIABLE_TERM or REFERRER_TERM.',
  ),
  'remarketingListId?': type('string').describe(
    'ID of the list in question. This field is only relevant when type is set to LIST_MEMBERSHIP_TERM.',
  ),
  'type?': type("'CUSTOM_VARIABLE_TERM' | 'LIST_MEMBERSHIP_TERM' | 'REFERRER_TERM'").describe(
    'List population term type determines the applicable fields in this object. If left unset or set to CUSTOM_VARIABLE_TERM, then variableName, variableFriendlyName, operator, value, and negation are applicable. If set to LIST_MEMBERSHIP_TERM then remarketingListId and contains are applicable. If set to REFERRER_TERM then operator, value, and negation are applicable.',
  ),
  'value?': type('string').describe(
    'Literal to compare the variable to. This field is only relevant when type is left unset or set to CUSTOM_VARIABLE_TERM or REFERRER_TERM.',
  ),
  'variableFriendlyName?': type('string').describe(
    "Friendly name of this term's variable. This is a read-only, auto-generated field. This field is only relevant when type is left unset or set to CUSTOM_VARIABLE_TERM.",
  ),
  'variableName?': type('string').describe(
    'Name of the variable (U1, U2, etc.) being compared in this term. This field is only relevant when type is set to null, CUSTOM_VARIABLE_TERM or REFERRER_TERM.',
  ),
}).describe('Remarketing List Population Rule Term.')

export type ListPopulationTerm = typeof ListPopulationTermSchema.infer

export const ListPopulationClauseSchema = type({
  'terms?': type(ListPopulationTermSchema)
    .array()
    .describe(
      'Terms of this list population clause. Each clause is made up of list population terms representing constraints and are joined by ORs.',
    ),
}).describe(
  'A group clause made up of list population terms representing constraints joined by ORs.',
)

export type ListPopulationClause = typeof ListPopulationClauseSchema.infer

export const ListPopulationRuleSchema = type({
  'floodlightActivityId?': type('string').describe(
    'Floodlight activity ID associated with this rule. This field can be left blank.',
  ),
  'floodlightActivityName?': type('string').describe(
    'Name of floodlight activity associated with this rule. This is a read-only, auto-generated field.',
  ),
  'listPopulationClauses?': type(ListPopulationClauseSchema)
    .array()
    .describe(
      'Clauses that make up this list population rule. Clauses are joined by ANDs, and the clauses themselves are made up of list population terms which are joined by ORs.',
    ),
}).describe('Remarketing List Population Rule.')

export type ListPopulationRule = typeof ListPopulationRuleSchema.infer

export const MetrosListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#metrosListResponse".',
  ),
  'metros?': type(MetroSchema).array().describe('Metro collection.'),
}).describe('Metro List Response')

export type MetrosListResponse = typeof MetrosListResponseSchema.infer

export const MobileAppsListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#mobileAppsListResponse".',
  ),
  'mobileApps?': type(MobileAppSchema).array().describe('Mobile apps collection.'),
  'nextPageToken?': type('string').describe(
    'Pagination token to be used for the next list operation.',
  ),
}).describe('Mobile app List Response')

export type MobileAppsListResponse = typeof MobileAppsListResponseSchema.infer

export const MobileCarriersListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#mobileCarriersListResponse".',
  ),
  'mobileCarriers?': type(MobileCarrierSchema).array().describe('Mobile carrier collection.'),
}).describe('Mobile Carrier List Response')

export type MobileCarriersListResponse = typeof MobileCarriersListResponseSchema.infer

export const OperatingSystemVersionsListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#operatingSystemVersionsListResponse".',
  ),
  'operatingSystemVersions?': type(OperatingSystemVersionSchema)
    .array()
    .describe('Operating system version collection.'),
}).describe('Operating System Version List Response')

export type OperatingSystemVersionsListResponse =
  typeof OperatingSystemVersionsListResponseSchema.infer

export const OperatingSystemsListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#operatingSystemsListResponse".',
  ),
  'operatingSystems?': type(OperatingSystemSchema).array().describe('Operating system collection.'),
}).describe('Operating System List Response')

export type OperatingSystemsListResponse = typeof OperatingSystemsListResponseSchema.infer

export const OrderContactSchema = type({
  'contactInfo?': type('string').describe(
    'Free-form information about this contact. It could be any information related to this contact in addition to type, title, name, and signature user profile ID.',
  ),
  'contactName?': type('string').describe('Name of this contact.'),
  'contactTitle?': type('string').describe('Title of this contact.'),
  'contactType?': type(
    "'PLANNING_ORDER_CONTACT_BUYER_CONTACT' | 'PLANNING_ORDER_CONTACT_BUYER_BILLING_CONTACT' | 'PLANNING_ORDER_CONTACT_SELLER_CONTACT'",
  ).describe('Type of this contact.'),
  'signatureUserProfileId?': type('string').describe(
    'ID of the user profile containing the signature that will be embedded into order documents.',
  ),
}).describe('Contact of an order.')

export type OrderContact = typeof OrderContactSchema.infer

export const OrderSchema = type({
  'accountId?': type('string').describe('Account ID of this order.'),
  'advertiserId?': type('string').describe('Advertiser ID of this order.'),
  'approverUserProfileIds?': type('string[]').describe(
    'IDs for users that have to approve documents created for this order.',
  ),
  'buyerInvoiceId?': type('string').describe('Buyer invoice ID associated with this order.'),
  'buyerOrganizationName?': type('string').describe('Name of the buyer organization.'),
  'comments?': type('string').describe('Comments in this order.'),
  'contacts?': type(OrderContactSchema).array().describe('Contacts for this order.'),
  'id?': type('string').describe('ID of this order. This is a read-only, auto-generated field.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#order".',
  ),
  'lastModifiedInfo?': LastModifiedInfoSchema.describe(
    'Information about the most recent modification of this order.',
  ),
  'name?': type('string').describe('Name of this order.'),
  'notes?': type('string').describe('Notes of this order.'),
  'planningTermId?': type('string').describe(
    'ID of the terms and conditions template used in this order.',
  ),
  'projectId?': type('string').describe('Project ID of this order.'),
  'sellerOrderId?': type('string').describe('Seller order ID associated with this order.'),
  'sellerOrganizationName?': type('string').describe('Name of the seller organization.'),
  'siteId?': type('string[]').describe('Site IDs this order is associated with.'),
  'siteNames?': type('string[]').describe('Free-form site names this order is associated with.'),
  'subaccountId?': type('string').describe('Subaccount ID of this order.'),
  'termsAndConditions?': type('string').describe('Terms and conditions of this order.'),
}).describe('Describes properties of a Planning order.')

export type Order = typeof OrderSchema.infer

export const OrderDocumentSchema = type({
  'accountId?': type('string').describe('Account ID of this order document.'),
  'advertiserId?': type('string').describe('Advertiser ID of this order document.'),
  'amendedOrderDocumentId?': type('string').describe(
    'The amended order document ID of this order document. An order document can be created by optionally amending another order document so that the change history can be preserved.',
  ),
  'approvedByUserProfileIds?': type('string[]').describe(
    'IDs of users who have approved this order document.',
  ),
  'cancelled?': type('boolean').describe('Whether this order document is cancelled.'),
  'createdInfo?': LastModifiedInfoSchema.describe(
    'Information about the creation of this order document.',
  ),
  'effectiveDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'id?': type('string').describe('ID of this order document.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#orderDocument".',
  ),
  'lastSentRecipients?': type('string[]').describe(
    'List of email addresses that received the last sent document.',
  ),
  'lastSentTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'orderId?': type('string').describe('ID of the order from which this order document is created.'),
  'projectId?': type('string').describe('Project ID of this order document.'),
  'signed?': type('boolean').describe('Whether this order document has been signed.'),
  'subaccountId?': type('string').describe('Subaccount ID of this order document.'),
  'title?': type('string').describe('Title of this order document.'),
  'type?': type(
    "'PLANNING_ORDER_TYPE_INSERTION_ORDER' | 'PLANNING_ORDER_TYPE_CHANGE_ORDER'",
  ).describe('Type of this order document'),
}).describe('Contains properties of a Planning order document.')

export type OrderDocument = typeof OrderDocumentSchema.infer

export const OrderDocumentsListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#orderDocumentsListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'Pagination token to be used for the next list operation.',
  ),
  'orderDocuments?': type(OrderDocumentSchema).array().describe('Order document collection'),
}).describe('Order document List Response')

export type OrderDocumentsListResponse = typeof OrderDocumentsListResponseSchema.infer

export const OrdersListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#ordersListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'Pagination token to be used for the next list operation.',
  ),
  'orders?': type(OrderSchema).array().describe('Order collection.'),
}).describe('Order List Response')

export type OrdersListResponse = typeof OrdersListResponseSchema.infer

export const PathFilterSchema = type({
  'eventFilters?': type(EventFilterSchema).array().describe('Event filters in path report.'),
  'kind?': type('string').describe(
    'The kind of resource this is, in this case dfareporting#pathFilter.',
  ),
  'pathMatchPosition?': type(
    "'PATH_MATCH_POSITION_UNSPECIFIED' | 'ANY' | 'FIRST' | 'LAST'",
  ).describe(
    "Determines how the 'value' field is matched when filtering. If not specified, defaults to EXACT. If set to WILDCARD_EXPRESSION, '*' is allowed as a placeholder for variable length character sequences, and it can be escaped with a backslash. Note, only paid search dimensions ('dfa:paidSearch*') allow a matchType other than EXACT.",
  ),
}).describe('Represents a DfaReporting path filter.')

export type PathFilter = typeof PathFilterSchema.infer

export const PricingSchedulePricingPeriodSchema = type({
  'endDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'pricingComment?': type('string').describe('Comments for this pricing period.'),
  'rateOrCostNanos?': type('string').describe(
    'Rate or cost of this pricing period in nanos (i.e., multipled by 1000000000). Acceptable values are 0 to 1000000000000000000, inclusive.',
  ),
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'units?': type('string').describe(
    'Units of this pricing period. Acceptable values are 0 to 10000000000, inclusive.',
  ),
}).describe('Pricing Period')

export type PricingSchedulePricingPeriod = typeof PricingSchedulePricingPeriodSchema.infer

export const PricingScheduleSchema = type({
  'capCostOption?': type("'CAP_COST_NONE' | 'CAP_COST_MONTHLY' | 'CAP_COST_CUMULATIVE'").describe(
    'Placement cap cost option.',
  ),
  'endDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'flighted?': type('boolean').describe(
    'Whether this placement is flighted. If true, pricing periods will be computed automatically.',
  ),
  'floodlightActivityId?': type('string').describe(
    'Floodlight activity ID associated with this placement. This field should be set when placement pricing type is set to PRICING_TYPE_CPA.',
  ),
  'pricingPeriods?': type(PricingSchedulePricingPeriodSchema)
    .array()
    .describe('Pricing periods for this placement.'),
  'pricingType?': type(
    "'PRICING_TYPE_CPM' | 'PRICING_TYPE_CPC' | 'PRICING_TYPE_CPA' | 'PRICING_TYPE_FLAT_RATE_IMPRESSIONS' | 'PRICING_TYPE_FLAT_RATE_CLICKS' | 'PRICING_TYPE_CPM_ACTIVEVIEW'",
  ).describe('Placement pricing type. This field is required on insertion.'),
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'testingStartDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
}).describe('Pricing Schedule')

export type PricingSchedule = typeof PricingScheduleSchema.infer

export const TagSettingSchema = type({
  'additionalKeyValues?': type('string').describe(
    'Additional key-values to be included in tags. Each key-value pair must be of the form key=value, and pairs must be separated by a semicolon (;). Keys and values must not contain commas. For example, id=2;color=red is a valid value for this field.',
  ),
  'includeClickThroughUrls?': type('boolean').describe(
    'Whether static landing page URLs should be included in the tags. This setting applies only to placements.',
  ),
  'includeClickTracking?': type('boolean').describe(
    'Whether click-tracking string should be included in the tags.',
  ),
  'keywordOption?': type(
    "'PLACEHOLDER_WITH_LIST_OF_KEYWORDS' | 'IGNORE' | 'GENERATE_SEPARATE_TAG_FOR_EACH_KEYWORD'",
  ).describe(
    'Option specifying how keywords are embedded in ad tags. This setting can be used to specify whether keyword placeholders are inserted in placement tags for this site. Publishers can then add keywords to those placeholders.',
  ),
}).describe('Tag Settings')

export type TagSetting = typeof TagSettingSchema.infer

export const SkippableSettingSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#skippableSetting".',
  ),
  'progressOffset?': VideoOffsetSchema.describe(
    'Amount of time to play videos served to this placement before counting a view. Applicable when skippable is true.',
  ),
  'skipOffset?': VideoOffsetSchema.describe(
    'Amount of time to play videos served to this placement before the skip button should appear. Applicable when skippable is true.',
  ),
  'skippable?': type('boolean').describe(
    'Whether the user can skip creatives served to this placement.',
  ),
}).describe('Skippable Settings')

export type SkippableSetting = typeof SkippableSettingSchema.infer

export const TranscodeSettingSchema = type({
  'enabledVideoFormats?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'Allowlist of video formats to be served to this placement. Set this list to null or empty to serve all video formats.',
    ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#transcodeSetting".',
  ),
}).describe('Transcode Settings')

export type TranscodeSetting = typeof TranscodeSettingSchema.infer

export const VideoSettingsSchema = type({
  'companionSettings?': CompanionSettingSchema.describe(
    'Settings for the companion creatives of video creatives served to this placement.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#videoSettings".',
  ),
  'obaEnabled?': type('boolean').describe('Whether OBA icons are enabled for this placement.'),
  'obaSettings?': ObaIconSchema.describe(
    'Settings for the OBA icon of video creatives served to this placement. If this object is provided, the creative-level OBA settings will be overridden.',
  ),
  'orientation?': type("'ANY' | 'LANDSCAPE' | 'PORTRAIT'").describe(
    'Orientation of a video placement. If this value is set, placement will return assets matching the specified orientation.',
  ),
  'skippableSettings?': SkippableSettingSchema.describe(
    'Settings for the skippability of video creatives served to this placement. If this object is provided, the creative-level skippable settings will be overridden.',
  ),
  'transcodeSettings?': TranscodeSettingSchema.describe(
    'Settings for the transcodes of video creatives served to this placement. If this object is provided, the creative-level transcode settings will be overridden.',
  ),
}).describe('Video Settings')

export type VideoSettings = typeof VideoSettingsSchema.infer

export const PlacementSchema = type({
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
  'placementGroupId?': type('string').describe("ID of this placement's group, if applicable."),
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
}).describe('Contains properties of a placement.')

export type Placement = typeof PlacementSchema.infer

export const PlacementGroupSchema = type({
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
}).describe('Contains properties of a package or roadblock.')

export type PlacementGroup = typeof PlacementGroupSchema.infer

export const PlacementGroupsListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementGroupsListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'Pagination token to be used for the next list operation.',
  ),
  'placementGroups?': type(PlacementGroupSchema).array().describe('Placement group collection.'),
}).describe('Placement Group List Response')

export type PlacementGroupsListResponse = typeof PlacementGroupsListResponseSchema.infer

export const PlacementStrategySchema = type({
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
}).describe('Contains properties of a placement strategy.')

export type PlacementStrategy = typeof PlacementStrategySchema.infer

export const PlacementStrategiesListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementStrategiesListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'Pagination token to be used for the next list operation.',
  ),
  'placementStrategies?': type(PlacementStrategySchema)
    .array()
    .describe('Placement strategy collection.'),
}).describe('Placement Strategy List Response')

export type PlacementStrategiesListResponse = typeof PlacementStrategiesListResponseSchema.infer

export const TagDataSchema = type({
  'adId?': type('string').describe(
    'Ad associated with this placement tag. Applicable only when format is PLACEMENT_TAG_TRACKING.',
  ),
  'clickTag?': type('string').describe('Tag string to record a click.'),
  'creativeId?': type('string').describe(
    'Creative associated with this placement tag. Applicable only when format is PLACEMENT_TAG_TRACKING.',
  ),
  'format?': type
    .enumerated(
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
    )
    .describe('TagData tag format of this tag.'),
  'impressionTag?': type('string').describe('Tag string for serving an ad.'),
}).describe('Placement Tag Data')

export type TagData = typeof TagDataSchema.infer

export const PlacementTagSchema = type({
  'placementId?': type('string').describe('Placement ID'),
  'tagDatas?': type(TagDataSchema).array().describe('Tags generated for this placement.'),
}).describe('Placement Tag')

export type PlacementTag = typeof PlacementTagSchema.infer

export const PlacementsGenerateTagsResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementsGenerateTagsResponse".',
  ),
  'placementTags?': type(PlacementTagSchema)
    .array()
    .describe('Set of generated tags for the specified placements.'),
}).describe('Placement GenerateTags Response')

export type PlacementsGenerateTagsResponse = typeof PlacementsGenerateTagsResponseSchema.infer

export const PlacementsListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementsListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'Pagination token to be used for the next list operation.',
  ),
  'placements?': type(PlacementSchema).array().describe('Placement collection.'),
}).describe('Placement List Response')

export type PlacementsListResponse = typeof PlacementsListResponseSchema.infer

export const PlatformTypesListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#platformTypesListResponse".',
  ),
  'platformTypes?': type(PlatformTypeSchema).array().describe('Platform type collection.'),
}).describe('Platform Type List Response')

export type PlatformTypesListResponse = typeof PlatformTypesListResponseSchema.infer

export const PostalCodesListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#postalCodesListResponse".',
  ),
  'postalCodes?': type(PostalCodeSchema).array().describe('Postal code collection.'),
}).describe('Postal Code List Response')

export type PostalCodesListResponse = typeof PostalCodesListResponseSchema.infer

export const ProjectSchema = type({
  'accountId?': type('string').describe('Account ID of this project.'),
  'advertiserId?': type('string').describe('Advertiser ID of this project.'),
  'audienceAgeGroup?': type(
    "'PLANNING_AUDIENCE_AGE_18_24' | 'PLANNING_AUDIENCE_AGE_25_34' | 'PLANNING_AUDIENCE_AGE_35_44' | 'PLANNING_AUDIENCE_AGE_45_54' | 'PLANNING_AUDIENCE_AGE_55_64' | 'PLANNING_AUDIENCE_AGE_65_OR_MORE' | 'PLANNING_AUDIENCE_AGE_UNKNOWN'",
  ).describe('Audience age group of this project.'),
  'audienceGender?': type(
    "'PLANNING_AUDIENCE_GENDER_MALE' | 'PLANNING_AUDIENCE_GENDER_FEMALE'",
  ).describe('Audience gender of this project.'),
  'budget?': type('string').describe(
    'Budget of this project in the currency specified by the current account. The value stored in this field represents only the non-fractional amount. For example, for USD, the smallest value that can be represented by this field is 1 US dollar.',
  ),
  'clientBillingCode?': type('string').describe('Client billing code of this project.'),
  'clientName?': type('string').describe('Name of the project client.'),
  'endDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'id?': type('string').describe('ID of this project. This is a read-only, auto-generated field.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#project".',
  ),
  'lastModifiedInfo?': LastModifiedInfoSchema.describe(
    'Information about the most recent modification of this project.',
  ),
  'name?': type('string').describe('Name of this project.'),
  'overview?': type('string').describe('Overview of this project.'),
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'subaccountId?': type('string').describe('Subaccount ID of this project.'),
  'targetClicks?': type('string').describe('Number of clicks that the advertiser is targeting.'),
  'targetConversions?': type('string').describe(
    'Number of conversions that the advertiser is targeting.',
  ),
  'targetCpaNanos?': type('string').describe('CPA that the advertiser is targeting.'),
  'targetCpcNanos?': type('string').describe('CPC that the advertiser is targeting.'),
  'targetCpmActiveViewNanos?': type('string').describe(
    'vCPM from Active View that the advertiser is targeting.',
  ),
  'targetCpmNanos?': type('string').describe('CPM that the advertiser is targeting.'),
  'targetImpressions?': type('string').describe(
    'Number of impressions that the advertiser is targeting.',
  ),
}).describe('Contains properties of a Planning project.')

export type Project = typeof ProjectSchema.infer

export const ProjectsListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#projectsListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'Pagination token to be used for the next list operation.',
  ),
  'projects?': type(ProjectSchema).array().describe('Project collection.'),
}).describe('Project List Response')

export type ProjectsListResponse = typeof ProjectsListResponseSchema.infer

export const RecipientSchema = type({
  'deliveryType?': type("'LINK' | 'ATTACHMENT'").describe('The delivery type for the recipient.'),
  'email?': type('string').describe('The email address of the recipient.'),
  'kind?': type('string').describe(
    'The kind of resource this is, in this case dfareporting#recipient.',
  ),
}).describe('Represents a recipient.')

export type Recipient = typeof RecipientSchema.infer

export const RegionsListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#regionsListResponse".',
  ),
  'regions?': type(RegionSchema).array().describe('Region collection.'),
}).describe('Region List Response')

export type RegionsListResponse = typeof RegionsListResponseSchema.infer

export const RemarketingListSchema = type({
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
  'id?': type('string').describe('Remarketing list ID. This is a read-only, auto-generated field.'),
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
}).describe(
  'Contains properties of a remarketing list. Remarketing enables you to create lists of users who have performed specific actions on a site, then target ads to members of those lists. This resource can be used to manage remarketing lists that are owned by your advertisers. To see all remarketing lists that are visible to your advertisers, including those that are shared to your advertiser or account, use the TargetableRemarketingLists resource.',
)

export type RemarketingList = typeof RemarketingListSchema.infer

export const RemarketingListShareSchema = type({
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
}).describe(
  "Contains properties of a remarketing list's sharing information. Sharing allows other accounts or advertisers to target to your remarketing lists. This resource can be used to manage remarketing list sharing to other accounts and advertisers.",
)

export type RemarketingListShare = typeof RemarketingListShareSchema.infer

export const RemarketingListsListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#remarketingListsListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'Pagination token to be used for the next list operation.',
  ),
  'remarketingLists?': type(RemarketingListSchema).array().describe('Remarketing list collection.'),
}).describe('Remarketing list response')

export type RemarketingListsListResponse = typeof RemarketingListsListResponseSchema.infer

export const SortedDimensionSchema = type({
  'kind?': type('string').describe(
    'The kind of resource this is, in this case dfareporting#sortedDimension.',
  ),
  'name?': type('string').describe('The name of the dimension.'),
  'sortOrder?': type("'ASCENDING' | 'DESCENDING'").describe(
    'An optional sort order for the dimension column.',
  ),
}).describe('Represents a sorted dimension.')

export type SortedDimension = typeof SortedDimensionSchema.infer

export const ReportSchema = type({
  'accountId?': type('string').describe('The account ID to which this report belongs.'),
  'criteria?': type({
    'activities?': ActivitiesSchema.describe('Activity group.'),
    'customRichMediaEvents?': CustomRichMediaEventsSchema.describe(
      'Custom Rich Media Events group.',
    ),
    'dateRange?': DateRangeSchema.describe('The date range for which this report should be run.'),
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
    'pivoted?': type('boolean').describe('Whether the report is pivoted or not. Defaults to true.'),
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
  'ownerProfileId?': type('string').describe('The user profile id of the owner of this report.'),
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
      'includeAttributedIPConversions?': type('boolean').describe('Deprecated: has no effect.'),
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
      'pivotOnInteractionPath?': type('boolean').describe('Enable pivoting on interaction path.'),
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
}).describe('Represents a Report resource.')

export type Report = typeof ReportSchema.infer

export const ReportListSchema = type({
  'etag?': type('string').describe('The eTag of this response for caching purposes.'),
  'items?': type(ReportSchema).array().describe('The reports returned in this response.'),
  'kind?': type('string').describe(
    'The kind of list this is, in this case dfareporting#reportList.',
  ),
  'nextPageToken?': type('string').describe(
    'Continuation token used to page through reports. To retrieve the next page of results, set the next request\'s "pageToken" to the value of this field. The page token is only valid for a limited amount of time and should not be persisted.',
  ),
}).describe('Represents the list of reports.')

export type ReportList = typeof ReportListSchema.infer

export const SiteContactSchema = type({
  'address?': type('string').describe('Address of this site contact.'),
  'contactType?': type("'SALES_PERSON' | 'TRAFFICKER'").describe('Site contact type.'),
  'email?': type('string').describe(
    'Email address of this site contact. This is a required field.',
  ),
  'firstName?': type('string').describe('First name of this site contact.'),
  'id?': type('string').describe(
    'ID of this site contact. This is a read-only, auto-generated field.',
  ),
  'lastName?': type('string').describe('Last name of this site contact.'),
  'phone?': type('string').describe('Primary phone number of this site contact.'),
  'title?': type('string').describe('Title or designation of this site contact.'),
}).describe('Site Contact')

export type SiteContact = typeof SiteContactSchema.infer

export const SiteSettingsSchema = type({
  'activeViewOptOut?': type('boolean').describe(
    'Whether active view creatives are disabled for this site.',
  ),
  'adBlockingOptOut?': type('boolean').describe(
    'Whether this site opts out of ad blocking. When true, ad blocking is disabled for all placements under the site, regardless of the individual placement settings. When false, the campaign and placement settings take effect.',
  ),
  'disableNewCookie?': type('boolean').describe('Whether new cookies are disabled for this site.'),
  'tagSetting?': TagSettingSchema.describe(
    'Configuration settings for dynamic and image floodlight tags.',
  ),
  'videoActiveViewOptOutTemplate?': type('boolean').describe(
    'Whether Verification and ActiveView for in-stream video creatives are disabled by default for new placements created under this site. This value will be used to populate the placement.videoActiveViewOptOut field, when no value is specified for the new placement.',
  ),
  'vpaidAdapterChoiceTemplate?': type("'DEFAULT' | 'FLASH' | 'HTML5' | 'BOTH'").describe(
    "Default VPAID adapter setting for new placements created under this site. This value will be used to populate the placements.vpaidAdapterChoice field, when no value is specified for the new placement. Controls which VPAID format the measurement adapter will use for in-stream video creatives assigned to the placement. The publisher's specifications will typically determine this setting. For VPAID creatives, the adapter format will match the VPAID format (HTML5 VPAID creatives use the HTML5 adapter). *Note:* Flash is no longer supported. This field now defaults to HTML5 when the following values are provided: FLASH, BOTH.",
  ),
}).describe('Site Settings')

export type SiteSettings = typeof SiteSettingsSchema.infer

export const SiteCompanionSettingSchema = type({
  'companionsDisabled?': type('boolean').describe(
    'Whether companions are disabled for this site template.',
  ),
  'enabledSizes?': type(SizeSchema)
    .array()
    .describe(
      'Allowlist of companion sizes to be served via this site template. Set this list to null or empty to serve all companion sizes.',
    ),
  'imageOnly?': type('boolean').describe('Whether to serve only static images as companions.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#siteCompanionSetting".',
  ),
}).describe('Companion Settings')

export type SiteCompanionSetting = typeof SiteCompanionSettingSchema.infer

export const SiteSkippableSettingSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#siteSkippableSetting".',
  ),
  'progressOffset?': VideoOffsetSchema.describe(
    'Amount of time to play videos served to this site template before counting a view. Applicable when skippable is true.',
  ),
  'skipOffset?': VideoOffsetSchema.describe(
    'Amount of time to play videos served to this site before the skip button should appear. Applicable when skippable is true.',
  ),
  'skippable?': type('boolean').describe(
    'Whether the user can skip creatives served to this site. This will act as default for new placements created under this site.',
  ),
}).describe('Skippable Settings')

export type SiteSkippableSetting = typeof SiteSkippableSettingSchema.infer

export const SiteTranscodeSettingSchema = type({
  'enabledVideoFormats?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'Allowlist of video formats to be served to this site template. Set this list to null or empty to serve all video formats.',
    ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#siteTranscodeSetting".',
  ),
}).describe('Transcode Settings')

export type SiteTranscodeSetting = typeof SiteTranscodeSettingSchema.infer

export const SiteVideoSettingsSchema = type({
  'companionSettings?': SiteCompanionSettingSchema.describe(
    'Settings for the companion creatives of video creatives served to this site.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#siteVideoSettings".',
  ),
  'obaEnabled?': type('boolean').describe('Whether OBA icons are enabled for this placement.'),
  'obaSettings?': ObaIconSchema.describe(
    'Settings for the OBA icon of video creatives served to this site. This will act as default for new placements created under this site.',
  ),
  'orientation?': type("'ANY' | 'LANDSCAPE' | 'PORTRAIT'").describe(
    'Orientation of a site template used for video. This will act as default for new placements created under this site.',
  ),
  'skippableSettings?': SiteSkippableSettingSchema.describe(
    'Settings for the skippability of video creatives served to this site. This will act as default for new placements created under this site.',
  ),
  'transcodeSettings?': SiteTranscodeSettingSchema.describe(
    'Settings for the transcodes of video creatives served to this site. This will act as default for new placements created under this site.',
  ),
}).describe('Video Settings')

export type SiteVideoSettings = typeof SiteVideoSettingsSchema.infer

export const SiteSchema = type({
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
  'id?': type('string').describe('ID of this site. This is a read-only, auto-generated field.'),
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
}).describe('Contains properties of a site.')

export type Site = typeof SiteSchema.infer

export const SitesListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#sitesListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'Pagination token to be used for the next list operation.',
  ),
  'sites?': type(SiteSchema).array().describe('Site collection.'),
}).describe('Site List Response')

export type SitesListResponse = typeof SitesListResponseSchema.infer

export const SizesListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#sizesListResponse".',
  ),
  'sizes?': type(SizeSchema).array().describe('Size collection.'),
}).describe('Size List Response')

export type SizesListResponse = typeof SizesListResponseSchema.infer

export const SubaccountSchema = type({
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
}).describe('Contains properties of a Campaign Manager subaccount.')

export type Subaccount = typeof SubaccountSchema.infer

export const SubaccountsListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#subaccountsListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'Pagination token to be used for the next list operation.',
  ),
  'subaccounts?': type(SubaccountSchema).array().describe('Subaccount collection.'),
}).describe('Subaccount List Response')

export type SubaccountsListResponse = typeof SubaccountsListResponseSchema.infer

export const TargetableRemarketingListSchema = type({
  'accountId?': type('string').describe(
    'Account ID of this remarketing list. This is a read-only, auto-generated field that is only returned in GET requests.',
  ),
  'active?': type('boolean').describe('Whether this targetable remarketing list is active.'),
  'advertiserId?': type('string').describe(
    'Dimension value for the advertiser ID that owns this targetable remarketing list.',
  ),
  'advertiserIdDimensionValue?': DimensionValueSchema.describe(
    'Dimension value for the ID of the advertiser.',
  ),
  'description?': type('string').describe('Targetable remarketing list description.'),
  'id?': type('string').describe('Targetable remarketing list ID.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#targetableRemarketingList".',
  ),
  'lifeSpan?': type('string').describe(
    'Number of days that a user should remain in the targetable remarketing list without an impression.',
  ),
  'listSize?': type('string').describe(
    'Number of users currently in the list. This is a read-only field.',
  ),
  'listSource?': type(
    "'REMARKETING_LIST_SOURCE_OTHER' | 'REMARKETING_LIST_SOURCE_ADX' | 'REMARKETING_LIST_SOURCE_DFP' | 'REMARKETING_LIST_SOURCE_XFP' | 'REMARKETING_LIST_SOURCE_DFA' | 'REMARKETING_LIST_SOURCE_GA' | 'REMARKETING_LIST_SOURCE_YOUTUBE' | 'REMARKETING_LIST_SOURCE_DBM' | 'REMARKETING_LIST_SOURCE_GPLUS' | 'REMARKETING_LIST_SOURCE_DMP' | 'REMARKETING_LIST_SOURCE_PLAY_STORE'",
  ).describe('Product from which this targetable remarketing list was originated.'),
  'name?': type('string').describe(
    'Name of the targetable remarketing list. Is no greater than 128 characters long.',
  ),
  'subaccountId?': type('string').describe(
    'Subaccount ID of this remarketing list. This is a read-only, auto-generated field that is only returned in GET requests.',
  ),
}).describe(
  'Contains properties of a targetable remarketing list. Remarketing enables you to create lists of users who have performed specific actions on a site, then target ads to members of those lists. This resource is a read-only view of a remarketing list to be used to faciliate targeting ads to specific lists. Remarketing lists that are owned by your advertisers and those that are shared to your advertisers or account are accessible via this resource. To manage remarketing lists that are owned by your advertisers, use the RemarketingLists resource.',
)

export type TargetableRemarketingList = typeof TargetableRemarketingListSchema.infer

export const TargetableRemarketingListsListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#targetableRemarketingListsListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'Pagination token to be used for the next list operation.',
  ),
  'targetableRemarketingLists?': type(TargetableRemarketingListSchema)
    .array()
    .describe('Targetable remarketing list collection.'),
}).describe('Targetable remarketing list response')

export type TargetableRemarketingListsListResponse =
  typeof TargetableRemarketingListsListResponseSchema.infer

export const TargetingTemplateSchema = type({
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
}).describe(
  'Contains properties of a targeting template. A targeting template encapsulates targeting information which can be reused across multiple ads.',
)

export type TargetingTemplate = typeof TargetingTemplateSchema.infer

export const TargetingTemplatesListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#targetingTemplatesListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'Pagination token to be used for the next list operation.',
  ),
  'targetingTemplates?': type(TargetingTemplateSchema)
    .array()
    .describe('Targeting template collection.'),
}).describe('Targeting Template List Response')

export type TargetingTemplatesListResponse = typeof TargetingTemplatesListResponseSchema.infer

export const UserProfileSchema = type({
  'accountId?': type('string').describe('The account ID to which this profile belongs.'),
  'accountName?': type('string').describe('The account name this profile belongs to.'),
  'etag?': type('string').describe('Etag of this resource.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userProfile".',
  ),
  'profileId?': type('string').describe('The unique ID of the user profile.'),
  'subAccountId?': type('string').describe(
    'The sub account ID this profile belongs to if applicable.',
  ),
  'subAccountName?': type('string').describe(
    'The sub account name this profile belongs to if applicable.',
  ),
  'userName?': type('string').describe('The user name.'),
}).describe(
  'A UserProfile resource lets you list all DFA user profiles that are associated with a Google user account. The profile_id needs to be specified in other API requests. ',
)

export type UserProfile = typeof UserProfileSchema.infer

export const UserProfileListSchema = type({
  'etag?': type('string').describe('Etag of this resource.'),
  'items?': type(UserProfileSchema)
    .array()
    .describe('The user profiles returned in this response.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userProfileList".',
  ),
}).describe('Represents the list of user profiles.')

export type UserProfileList = typeof UserProfileListSchema.infer

export const UserRolePermissionSchema = type({
  'availability?': type(
    "'NOT_AVAILABLE_BY_DEFAULT' | 'ACCOUNT_BY_DEFAULT' | 'SUBACCOUNT_AND_ACCOUNT_BY_DEFAULT' | 'ACCOUNT_ALWAYS' | 'SUBACCOUNT_AND_ACCOUNT_ALWAYS' | 'USER_PROFILE_ONLY'",
  ).describe('Levels of availability for a user role permission.'),
  'id?': type('string').describe('ID of this user role permission.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userRolePermission".',
  ),
  'name?': type('string').describe('Name of this user role permission.'),
  'permissionGroupId?': type('string').describe(
    'ID of the permission group that this user role permission belongs to.',
  ),
}).describe('Contains properties of a user role permission.')

export type UserRolePermission = typeof UserRolePermissionSchema.infer

export const UserRoleSchema = type({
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
}).describe('Contains properties of auser role, which is used to manage user access.')

export type UserRole = typeof UserRoleSchema.infer

export const UserRolePermissionGroupSchema = type({
  'id?': type('string').describe('ID of this user role permission.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userRolePermissionGroup".',
  ),
  'name?': type('string').describe('Name of this user role permission group.'),
}).describe('Represents a grouping of related user role permissions.')

export type UserRolePermissionGroup = typeof UserRolePermissionGroupSchema.infer

export const UserRolePermissionGroupsListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userRolePermissionGroupsListResponse".',
  ),
  'userRolePermissionGroups?': type(UserRolePermissionGroupSchema)
    .array()
    .describe('User role permission group collection.'),
}).describe('User Role Permission Group List Response')

export type UserRolePermissionGroupsListResponse =
  typeof UserRolePermissionGroupsListResponseSchema.infer

export const UserRolePermissionsListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userRolePermissionsListResponse".',
  ),
  'userRolePermissions?': type(UserRolePermissionSchema)
    .array()
    .describe('User role permission collection.'),
}).describe('User Role Permission List Response')

export type UserRolePermissionsListResponse = typeof UserRolePermissionsListResponseSchema.infer

export const UserRolesListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userRolesListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'Pagination token to be used for the next list operation.',
  ),
  'userRoles?': type(UserRoleSchema).array().describe('User role collection.'),
}).describe('User Role List Response')

export type UserRolesListResponse = typeof UserRolesListResponseSchema.infer

export const VideoFormatSchema = type({
  'fileType?': type("'FLV' | 'THREEGPP' | 'MP4' | 'WEBM' | 'M3U8'").describe(
    'File type of the video format.',
  ),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'ID of the video format.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#videoFormat".',
  ),
  'resolution?': SizeSchema.describe('The resolution of this video format.'),
  'targetBitRate?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The target bit rate of this video format.',
  ),
}).describe('Contains information about supported video formats.')

export type VideoFormat = typeof VideoFormatSchema.infer

export const VideoFormatsListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "dfareporting#videoFormatsListResponse".',
  ),
  'videoFormats?': type(VideoFormatSchema).array().describe('Video format collection.'),
}).describe('Video Format List Response')

export type VideoFormatsListResponse = typeof VideoFormatsListResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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
  param: { '~standard': type({ reportId: 'string', fileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': FileSchema['~standard'] },
})

export const getUserprofilesHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': UserProfileListSchema['~standard'] },
})

export const getUserprofilesProfileIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': UserProfileSchema['~standard'] },
})

export const getUserprofilesProfileIdAccountActiveAdSummariesSummaryAccountIdHandler =
  defineHandler({
    param: { '~standard': type({ profileId: 'string', summaryAccountId: 'string' })['~standard'] },
    query: {
      '~standard': type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      })['~standard'],
    },
    response: { '~standard': AccountActiveAdSummarySchema['~standard'] },
  })

export const getUserprofilesProfileIdAccountPermissionGroupsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': AccountPermissionGroupsListResponseSchema['~standard'] },
})

export const getUserprofilesProfileIdAccountPermissionGroupsIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': AccountPermissionGroupSchema['~standard'] },
})

export const getUserprofilesProfileIdAccountPermissionsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': AccountPermissionsListResponseSchema['~standard'] },
})

export const getUserprofilesProfileIdAccountPermissionsIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': AccountPermissionSchema['~standard'] },
})

export const getUserprofilesProfileIdAccountUserProfilesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'pageToken?': 'string',
      'searchString?': 'string',
      'sortField?': "'ID' | 'NAME'",
      'sortOrder?': "'ASCENDING' | 'DESCENDING'",
      'subaccountId?': 'string',
      'userRoleId?': 'string',
    })['~standard'],
  },
  response: { '~standard': AccountUserProfilesListResponseSchema['~standard'] },
})

export const putUserprofilesProfileIdAccountUserProfilesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AccountUserProfileSchema['~standard'] },
  response: { '~standard': AccountUserProfileSchema['~standard'] },
})

export const postUserprofilesProfileIdAccountUserProfilesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AccountUserProfileSchema['~standard'] },
  response: { '~standard': AccountUserProfileSchema['~standard'] },
})

export const patchUserprofilesProfileIdAccountUserProfilesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      id: 'string',
    })['~standard'],
  },
  json: { '~standard': AccountUserProfileSchema['~standard'] },
  response: { '~standard': AccountUserProfileSchema['~standard'] },
})

export const getUserprofilesProfileIdAccountUserProfilesIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': AccountUserProfileSchema['~standard'] },
})

export const getUserprofilesProfileIdAccountsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'pageToken?': 'string',
      'searchString?': 'string',
      'sortField?': "'ID' | 'NAME'",
      'sortOrder?': "'ASCENDING' | 'DESCENDING'",
    })['~standard'],
  },
  response: { '~standard': AccountsListResponseSchema['~standard'] },
})

export const putUserprofilesProfileIdAccountsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AccountSchema['~standard'] },
  response: { '~standard': AccountSchema['~standard'] },
})

export const patchUserprofilesProfileIdAccountsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      id: 'string',
    })['~standard'],
  },
  json: { '~standard': AccountSchema['~standard'] },
  response: { '~standard': AccountSchema['~standard'] },
})

export const getUserprofilesProfileIdAccountsIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': AccountSchema['~standard'] },
})

export const getUserprofilesProfileIdAdsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'advertiserId?': 'string',
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'audienceSegmentIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'campaignIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'compatibility?':
        "'DISPLAY' | 'DISPLAY_INTERSTITIAL' | 'APP' | 'APP_INTERSTITIAL' | 'IN_STREAM_VIDEO' | 'IN_STREAM_AUDIO'",
      'creativeIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'creativeOptimizationConfigurationIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'dynamicClickTracker?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'landingPageIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'overriddenEventTagId?': 'string',
      'pageToken?': 'string',
      'placementIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'remarketingListIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'searchString?': 'string',
      'sizeIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sortField?': "'ID' | 'NAME'",
      'sortOrder?': "'ASCENDING' | 'DESCENDING'",
      'sslCompliant?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sslRequired?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'AD_SERVING_STANDARD_AD' | 'AD_SERVING_DEFAULT_AD' | 'AD_SERVING_CLICK_TRACKER' | 'AD_SERVING_TRACKING' | 'AD_SERVING_BRAND_SAFE_AD'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': AdsListResponseSchema['~standard'] },
})

export const putUserprofilesProfileIdAdsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AdSchema['~standard'] },
  response: { '~standard': AdSchema['~standard'] },
})

export const postUserprofilesProfileIdAdsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AdSchema['~standard'] },
  response: { '~standard': AdSchema['~standard'] },
})

export const patchUserprofilesProfileIdAdsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      id: 'string',
    })['~standard'],
  },
  json: { '~standard': AdSchema['~standard'] },
  response: { '~standard': AdSchema['~standard'] },
})

export const getUserprofilesProfileIdAdsIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': AdSchema['~standard'] },
})

export const getUserprofilesProfileIdAdvertiserGroupsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'pageToken?': 'string',
      'searchString?': 'string',
      'sortField?': "'ID' | 'NAME'",
      'sortOrder?': "'ASCENDING' | 'DESCENDING'",
    })['~standard'],
  },
  response: { '~standard': AdvertiserGroupsListResponseSchema['~standard'] },
})

export const putUserprofilesProfileIdAdvertiserGroupsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AdvertiserGroupSchema['~standard'] },
  response: { '~standard': AdvertiserGroupSchema['~standard'] },
})

export const postUserprofilesProfileIdAdvertiserGroupsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AdvertiserGroupSchema['~standard'] },
  response: { '~standard': AdvertiserGroupSchema['~standard'] },
})

export const patchUserprofilesProfileIdAdvertiserGroupsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      id: 'string',
    })['~standard'],
  },
  json: { '~standard': AdvertiserGroupSchema['~standard'] },
  response: { '~standard': AdvertiserGroupSchema['~standard'] },
})

export const getUserprofilesProfileIdAdvertiserGroupsIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': AdvertiserGroupSchema['~standard'] },
})

export const deleteUserprofilesProfileIdAdvertiserGroupsIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
})

export const getUserprofilesProfileIdAdvertiserLandingPagesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'advertiserIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'campaignIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'pageToken?': 'string',
      'searchString?': 'string',
      'sortField?': "'ID' | 'NAME'",
      'sortOrder?': "'ASCENDING' | 'DESCENDING'",
      'subaccountId?': 'string',
    })['~standard'],
  },
  response: { '~standard': AdvertiserLandingPagesListResponseSchema['~standard'] },
})

export const putUserprofilesProfileIdAdvertiserLandingPagesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': LandingPageSchema['~standard'] },
  response: { '~standard': LandingPageSchema['~standard'] },
})

export const postUserprofilesProfileIdAdvertiserLandingPagesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': LandingPageSchema['~standard'] },
  response: { '~standard': LandingPageSchema['~standard'] },
})

export const patchUserprofilesProfileIdAdvertiserLandingPagesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      id: 'string',
    })['~standard'],
  },
  json: { '~standard': LandingPageSchema['~standard'] },
  response: { '~standard': LandingPageSchema['~standard'] },
})

export const getUserprofilesProfileIdAdvertiserLandingPagesIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': LandingPageSchema['~standard'] },
})

export const getUserprofilesProfileIdAdvertisersHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'advertiserGroupIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'floodlightConfigurationIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'includeAdvertisersWithoutGroupsOnly?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'onlyParent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'pageToken?': 'string',
      'searchString?': 'string',
      'sortField?': "'ID' | 'NAME'",
      'sortOrder?': "'ASCENDING' | 'DESCENDING'",
      'status?': "'APPROVED' | 'ON_HOLD'",
      'subaccountId?': 'string',
    })['~standard'],
  },
  response: { '~standard': AdvertisersListResponseSchema['~standard'] },
})

export const putUserprofilesProfileIdAdvertisersHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AdvertiserSchema['~standard'] },
  response: { '~standard': AdvertiserSchema['~standard'] },
})

export const postUserprofilesProfileIdAdvertisersHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AdvertiserSchema['~standard'] },
  response: { '~standard': AdvertiserSchema['~standard'] },
})

export const patchUserprofilesProfileIdAdvertisersHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      id: 'string',
    })['~standard'],
  },
  json: { '~standard': AdvertiserSchema['~standard'] },
  response: { '~standard': AdvertiserSchema['~standard'] },
})

export const getUserprofilesProfileIdAdvertisersIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': AdvertiserSchema['~standard'] },
})

export const getUserprofilesProfileIdBrowsersHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': BrowsersListResponseSchema['~standard'] },
})

export const getUserprofilesProfileIdCampaignsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'advertiserGroupIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'advertiserIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'atLeastOneOptimizationActivity?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'excludedIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'overriddenEventTagId?': 'string',
      'pageToken?': 'string',
      'searchString?': 'string',
      'sortField?': "'ID' | 'NAME'",
      'sortOrder?': "'ASCENDING' | 'DESCENDING'",
      'subaccountId?': 'string',
    })['~standard'],
  },
  response: { '~standard': CampaignsListResponseSchema['~standard'] },
})

export const putUserprofilesProfileIdCampaignsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CampaignSchema['~standard'] },
  response: { '~standard': CampaignSchema['~standard'] },
})

export const postUserprofilesProfileIdCampaignsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CampaignSchema['~standard'] },
  response: { '~standard': CampaignSchema['~standard'] },
})

export const patchUserprofilesProfileIdCampaignsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      id: 'string',
    })['~standard'],
  },
  json: { '~standard': CampaignSchema['~standard'] },
  response: { '~standard': CampaignSchema['~standard'] },
})

export const getUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociationsHandler =
  defineHandler({
    param: { '~standard': type({ profileId: 'string', campaignId: 'string' })['~standard'] },
    query: {
      '~standard': type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1000'),
        'pageToken?': 'string',
        'sortOrder?': "'ASCENDING' | 'DESCENDING'",
      })['~standard'],
    },
    response: { '~standard': CampaignCreativeAssociationsListResponseSchema['~standard'] },
  })

export const postUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociationsHandler =
  defineHandler({
    param: { '~standard': type({ profileId: 'string', campaignId: 'string' })['~standard'] },
    query: {
      '~standard': type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      })['~standard'],
    },
    json: { '~standard': CampaignCreativeAssociationSchema['~standard'] },
    response: { '~standard': CampaignCreativeAssociationSchema['~standard'] },
  })

export const getUserprofilesProfileIdCampaignsIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': CampaignSchema['~standard'] },
})

export const getUserprofilesProfileIdChangeLogsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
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
      'ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'maxChangeTime?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'minChangeTime?': 'string',
      'objectIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
      'userProfileIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': ChangeLogsListResponseSchema['~standard'] },
})

export const getUserprofilesProfileIdChangeLogsIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ChangeLogSchema['~standard'] },
})

export const getUserprofilesProfileIdCitiesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'countryDartIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'dartIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'namePrefix?': 'string',
      'regionDartIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': CitiesListResponseSchema['~standard'] },
})

export const getUserprofilesProfileIdConnectionTypesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ConnectionTypesListResponseSchema['~standard'] },
})

export const getUserprofilesProfileIdConnectionTypesIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ConnectionTypeSchema['~standard'] },
})

export const getUserprofilesProfileIdContentCategoriesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'pageToken?': 'string',
      'searchString?': 'string',
      'sortField?': "'ID' | 'NAME'",
      'sortOrder?': "'ASCENDING' | 'DESCENDING'",
    })['~standard'],
  },
  response: { '~standard': ContentCategoriesListResponseSchema['~standard'] },
})

export const putUserprofilesProfileIdContentCategoriesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ContentCategorySchema['~standard'] },
  response: { '~standard': ContentCategorySchema['~standard'] },
})

export const postUserprofilesProfileIdContentCategoriesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ContentCategorySchema['~standard'] },
  response: { '~standard': ContentCategorySchema['~standard'] },
})

export const patchUserprofilesProfileIdContentCategoriesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      id: 'string',
    })['~standard'],
  },
  json: { '~standard': ContentCategorySchema['~standard'] },
  response: { '~standard': ContentCategorySchema['~standard'] },
})

export const getUserprofilesProfileIdContentCategoriesIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ContentCategorySchema['~standard'] },
})

export const deleteUserprofilesProfileIdContentCategoriesIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
})

export const postUserprofilesProfileIdConversionsBatchinsertHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ConversionsBatchInsertRequestSchema['~standard'] },
  response: { '~standard': ConversionsBatchInsertResponseSchema['~standard'] },
})

export const postUserprofilesProfileIdConversionsBatchupdateHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ConversionsBatchUpdateRequestSchema['~standard'] },
  response: { '~standard': ConversionsBatchUpdateResponseSchema['~standard'] },
})

export const getUserprofilesProfileIdCountriesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': CountriesListResponseSchema['~standard'] },
})

export const getUserprofilesProfileIdCountriesDartIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', dartId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': CountrySchema['~standard'] },
})

export const postUserprofilesProfileIdCreativeAssetsAdvertiserIdCreativeAssetsHandler =
  defineHandler({
    param: { '~standard': type({ profileId: 'string', advertiserId: 'string' })['~standard'] },
    query: {
      '~standard': type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      })['~standard'],
    },
    response: { '~standard': CreativeAssetMetadataSchema['~standard'] },
  })

export const getUserprofilesProfileIdCreativeFieldsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'advertiserIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'pageToken?': 'string',
      'searchString?': 'string',
      'sortField?': "'ID' | 'NAME'",
      'sortOrder?': "'ASCENDING' | 'DESCENDING'",
    })['~standard'],
  },
  response: { '~standard': CreativeFieldsListResponseSchema['~standard'] },
})

export const putUserprofilesProfileIdCreativeFieldsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CreativeFieldSchema['~standard'] },
  response: { '~standard': CreativeFieldSchema['~standard'] },
})

export const postUserprofilesProfileIdCreativeFieldsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CreativeFieldSchema['~standard'] },
  response: { '~standard': CreativeFieldSchema['~standard'] },
})

export const patchUserprofilesProfileIdCreativeFieldsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      id: 'string',
    })['~standard'],
  },
  json: { '~standard': CreativeFieldSchema['~standard'] },
  response: { '~standard': CreativeFieldSchema['~standard'] },
})

export const getUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesHandler =
  defineHandler({
    param: { '~standard': type({ profileId: 'string', creativeFieldId: 'string' })['~standard'] },
    query: {
      '~standard': type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'ids?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1000'),
        'pageToken?': 'string',
        'searchString?': 'string',
        'sortField?': "'ID' | 'VALUE'",
        'sortOrder?': "'ASCENDING' | 'DESCENDING'",
      })['~standard'],
    },
    response: { '~standard': CreativeFieldValuesListResponseSchema['~standard'] },
  })

export const putUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesHandler =
  defineHandler({
    param: { '~standard': type({ profileId: 'string', creativeFieldId: 'string' })['~standard'] },
    query: {
      '~standard': type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      })['~standard'],
    },
    json: { '~standard': CreativeFieldValueSchema['~standard'] },
    response: { '~standard': CreativeFieldValueSchema['~standard'] },
  })

export const postUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesHandler =
  defineHandler({
    param: { '~standard': type({ profileId: 'string', creativeFieldId: 'string' })['~standard'] },
    query: {
      '~standard': type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      })['~standard'],
    },
    json: { '~standard': CreativeFieldValueSchema['~standard'] },
    response: { '~standard': CreativeFieldValueSchema['~standard'] },
  })

export const patchUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesHandler =
  defineHandler({
    param: { '~standard': type({ profileId: 'string', creativeFieldId: 'string' })['~standard'] },
    query: {
      '~standard': type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        id: 'string',
      })['~standard'],
    },
    json: { '~standard': CreativeFieldValueSchema['~standard'] },
    response: { '~standard': CreativeFieldValueSchema['~standard'] },
  })

export const getUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesIdHandler =
  defineHandler({
    param: {
      '~standard': type({ profileId: 'string', creativeFieldId: 'string', id: 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      })['~standard'],
    },
    response: { '~standard': CreativeFieldValueSchema['~standard'] },
  })

export const deleteUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesIdHandler =
  defineHandler({
    param: {
      '~standard': type({ profileId: 'string', creativeFieldId: 'string', id: 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      })['~standard'],
    },
  })

export const getUserprofilesProfileIdCreativeFieldsIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': CreativeFieldSchema['~standard'] },
})

export const deleteUserprofilesProfileIdCreativeFieldsIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
})

export const getUserprofilesProfileIdCreativeGroupsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'advertiserIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'groupNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2'),
      'ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'pageToken?': 'string',
      'searchString?': 'string',
      'sortField?': "'ID' | 'NAME'",
      'sortOrder?': "'ASCENDING' | 'DESCENDING'",
    })['~standard'],
  },
  response: { '~standard': CreativeGroupsListResponseSchema['~standard'] },
})

export const putUserprofilesProfileIdCreativeGroupsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CreativeGroupSchema['~standard'] },
  response: { '~standard': CreativeGroupSchema['~standard'] },
})

export const postUserprofilesProfileIdCreativeGroupsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CreativeGroupSchema['~standard'] },
  response: { '~standard': CreativeGroupSchema['~standard'] },
})

export const patchUserprofilesProfileIdCreativeGroupsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      id: 'string',
    })['~standard'],
  },
  json: { '~standard': CreativeGroupSchema['~standard'] },
  response: { '~standard': CreativeGroupSchema['~standard'] },
})

export const getUserprofilesProfileIdCreativeGroupsIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': CreativeGroupSchema['~standard'] },
})

export const getUserprofilesProfileIdCreativesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'advertiserId?': 'string',
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'campaignId?': 'string',
      'companionCreativeIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'creativeFieldIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'pageToken?': 'string',
      'renderingIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'searchString?': 'string',
      'sizeIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sortField?': "'ID' | 'NAME'",
      'sortOrder?': "'ASCENDING' | 'DESCENDING'",
      'studioCreativeId?': 'string',
      'types?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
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
      ),
    })['~standard'],
  },
  response: { '~standard': CreativesListResponseSchema['~standard'] },
})

export const putUserprofilesProfileIdCreativesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CreativeSchema['~standard'] },
  response: { '~standard': CreativeSchema['~standard'] },
})

export const postUserprofilesProfileIdCreativesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CreativeSchema['~standard'] },
  response: { '~standard': CreativeSchema['~standard'] },
})

export const patchUserprofilesProfileIdCreativesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      id: 'string',
    })['~standard'],
  },
  json: { '~standard': CreativeSchema['~standard'] },
  response: { '~standard': CreativeSchema['~standard'] },
})

export const getUserprofilesProfileIdCreativesIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': CreativeSchema['~standard'] },
})

export const postUserprofilesProfileIdCustomEventsBatchinsertHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CustomEventsBatchInsertRequestSchema['~standard'] },
  response: { '~standard': CustomEventsBatchInsertResponseSchema['~standard'] },
})

export const postUserprofilesProfileIdDimensionvaluesQueryHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
      'pageToken?': 'string',
    })['~standard'],
  },
  json: { '~standard': DimensionValueRequestSchema['~standard'] },
  response: { '~standard': DimensionValueListSchema['~standard'] },
})

export const getUserprofilesProfileIdDirectorySitesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'acceptsInStreamVideoPlacements?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'acceptsInterstitialPlacements?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'acceptsPublisherPaidPlacements?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'dfpNetworkCode?': 'string',
      'ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'pageToken?': 'string',
      'searchString?': 'string',
      'sortField?': "'ID' | 'NAME'",
      'sortOrder?': "'ASCENDING' | 'DESCENDING'",
    })['~standard'],
  },
  response: { '~standard': DirectorySitesListResponseSchema['~standard'] },
})

export const postUserprofilesProfileIdDirectorySitesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': DirectorySiteSchema['~standard'] },
  response: { '~standard': DirectorySiteSchema['~standard'] },
})

export const getUserprofilesProfileIdDirectorySitesIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': DirectorySiteSchema['~standard'] },
})

export const getUserprofilesProfileIdDynamicTargetingKeysHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'advertiserId?': 'string',
      'names?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'objectId?': 'string',
      'objectType?': "'OBJECT_ADVERTISER' | 'OBJECT_AD' | 'OBJECT_CREATIVE' | 'OBJECT_PLACEMENT'",
    })['~standard'],
  },
  response: { '~standard': DynamicTargetingKeysListResponseSchema['~standard'] },
})

export const postUserprofilesProfileIdDynamicTargetingKeysHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': DynamicTargetingKeySchema['~standard'] },
  response: { '~standard': DynamicTargetingKeySchema['~standard'] },
})

export const deleteUserprofilesProfileIdDynamicTargetingKeysObjectIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', objectId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      name: 'string',
      objectType: "'OBJECT_ADVERTISER' | 'OBJECT_AD' | 'OBJECT_CREATIVE' | 'OBJECT_PLACEMENT'",
    })['~standard'],
  },
})

export const getUserprofilesProfileIdEventTagsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'adId?': 'string',
      'advertiserId?': 'string',
      'campaignId?': 'string',
      'definitionsOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'eventTagTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'IMPRESSION_IMAGE_EVENT_TAG' | 'IMPRESSION_JAVASCRIPT_EVENT_TAG' | 'CLICK_THROUGH_EVENT_TAG'",
        ).array(),
      ),
      'ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'searchString?': 'string',
      'sortField?': "'ID' | 'NAME'",
      'sortOrder?': "'ASCENDING' | 'DESCENDING'",
    })['~standard'],
  },
  response: { '~standard': EventTagsListResponseSchema['~standard'] },
})

export const putUserprofilesProfileIdEventTagsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': EventTagSchema['~standard'] },
  response: { '~standard': EventTagSchema['~standard'] },
})

export const postUserprofilesProfileIdEventTagsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': EventTagSchema['~standard'] },
  response: { '~standard': EventTagSchema['~standard'] },
})

export const patchUserprofilesProfileIdEventTagsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      id: 'string',
    })['~standard'],
  },
  json: { '~standard': EventTagSchema['~standard'] },
  response: { '~standard': EventTagSchema['~standard'] },
})

export const getUserprofilesProfileIdEventTagsIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EventTagSchema['~standard'] },
})

export const deleteUserprofilesProfileIdEventTagsIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
})

export const getUserprofilesProfileIdFilesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 10'),
      'pageToken?': 'string',
      'scope?': "'ALL' | 'MINE' | 'SHARED_WITH_ME'",
      'sortField?': "'ID' | 'LAST_MODIFIED_TIME'",
      'sortOrder?': "'ASCENDING' | 'DESCENDING'",
    })['~standard'],
  },
  response: { '~standard': FileListSchema['~standard'] },
})

export const getUserprofilesProfileIdFloodlightActivitiesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'advertiserId?': 'string',
      'floodlightActivityGroupIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'floodlightActivityGroupName?': 'string',
      'floodlightActivityGroupTagString?': 'string',
      'floodlightActivityGroupType?': "'COUNTER' | 'SALE'",
      'floodlightConfigurationId?': 'string',
      'ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'pageToken?': 'string',
      'searchString?': 'string',
      'sortField?': "'ID' | 'NAME'",
      'sortOrder?': "'ASCENDING' | 'DESCENDING'",
      'tagString?': 'string',
    })['~standard'],
  },
  response: { '~standard': FloodlightActivitiesListResponseSchema['~standard'] },
})

export const putUserprofilesProfileIdFloodlightActivitiesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': FloodlightActivitySchema['~standard'] },
  response: { '~standard': FloodlightActivitySchema['~standard'] },
})

export const postUserprofilesProfileIdFloodlightActivitiesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': FloodlightActivitySchema['~standard'] },
  response: { '~standard': FloodlightActivitySchema['~standard'] },
})

export const patchUserprofilesProfileIdFloodlightActivitiesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      id: 'string',
    })['~standard'],
  },
  json: { '~standard': FloodlightActivitySchema['~standard'] },
  response: { '~standard': FloodlightActivitySchema['~standard'] },
})

export const postUserprofilesProfileIdFloodlightActivitiesGeneratetagHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'floodlightActivityId?': 'string',
    })['~standard'],
  },
  response: { '~standard': FloodlightActivitiesGenerateTagResponseSchema['~standard'] },
})

export const getUserprofilesProfileIdFloodlightActivitiesIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': FloodlightActivitySchema['~standard'] },
})

export const deleteUserprofilesProfileIdFloodlightActivitiesIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
})

export const getUserprofilesProfileIdFloodlightActivityGroupsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'advertiserId?': 'string',
      'floodlightConfigurationId?': 'string',
      'ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'pageToken?': 'string',
      'searchString?': 'string',
      'sortField?': "'ID' | 'NAME'",
      'sortOrder?': "'ASCENDING' | 'DESCENDING'",
      'type?': "'COUNTER' | 'SALE'",
    })['~standard'],
  },
  response: { '~standard': FloodlightActivityGroupsListResponseSchema['~standard'] },
})

export const putUserprofilesProfileIdFloodlightActivityGroupsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': FloodlightActivityGroupSchema['~standard'] },
  response: { '~standard': FloodlightActivityGroupSchema['~standard'] },
})

export const postUserprofilesProfileIdFloodlightActivityGroupsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': FloodlightActivityGroupSchema['~standard'] },
  response: { '~standard': FloodlightActivityGroupSchema['~standard'] },
})

export const patchUserprofilesProfileIdFloodlightActivityGroupsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      id: 'string',
    })['~standard'],
  },
  json: { '~standard': FloodlightActivityGroupSchema['~standard'] },
  response: { '~standard': FloodlightActivityGroupSchema['~standard'] },
})

export const getUserprofilesProfileIdFloodlightActivityGroupsIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': FloodlightActivityGroupSchema['~standard'] },
})

export const getUserprofilesProfileIdFloodlightConfigurationsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': FloodlightConfigurationsListResponseSchema['~standard'] },
})

export const putUserprofilesProfileIdFloodlightConfigurationsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': FloodlightConfigurationSchema['~standard'] },
  response: { '~standard': FloodlightConfigurationSchema['~standard'] },
})

export const patchUserprofilesProfileIdFloodlightConfigurationsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      id: 'string',
    })['~standard'],
  },
  json: { '~standard': FloodlightConfigurationSchema['~standard'] },
  response: { '~standard': FloodlightConfigurationSchema['~standard'] },
})

export const getUserprofilesProfileIdFloodlightConfigurationsIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': FloodlightConfigurationSchema['~standard'] },
})

export const getUserprofilesProfileIdLanguagesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': LanguagesListResponseSchema['~standard'] },
})

export const getUserprofilesProfileIdMetrosHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': MetrosListResponseSchema['~standard'] },
})

export const getUserprofilesProfileIdMobileAppsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'directories?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'UNKNOWN' | 'APPLE_APP_STORE' | 'GOOGLE_PLAY_STORE' | 'ROKU_APP_STORE' | 'AMAZON_FIRETV_APP_STORE' | 'PLAYSTATION_APP_STORE' | 'APPLE_TV_APP_STORE' | 'XBOX_APP_STORE' | 'SAMSUNG_TV_APP_STORE' | 'ANDROID_TV_APP_STORE' | 'GENERIC_CTV_APP_STORE'",
        ).array(),
      ),
      'ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'pageToken?': 'string',
      'searchString?': 'string',
    })['~standard'],
  },
  response: { '~standard': MobileAppsListResponseSchema['~standard'] },
})

export const getUserprofilesProfileIdMobileAppsIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': MobileAppSchema['~standard'] },
})

export const getUserprofilesProfileIdMobileCarriersHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': MobileCarriersListResponseSchema['~standard'] },
})

export const getUserprofilesProfileIdMobileCarriersIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': MobileCarrierSchema['~standard'] },
})

export const getUserprofilesProfileIdOperatingSystemVersionsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': OperatingSystemVersionsListResponseSchema['~standard'] },
})

export const getUserprofilesProfileIdOperatingSystemVersionsIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': OperatingSystemVersionSchema['~standard'] },
})

export const getUserprofilesProfileIdOperatingSystemsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': OperatingSystemsListResponseSchema['~standard'] },
})

export const getUserprofilesProfileIdOperatingSystemsDartIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', dartId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': OperatingSystemSchema['~standard'] },
})

export const getUserprofilesProfileIdPlacementGroupsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'advertiserIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'campaignIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'contentCategoryIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'directorySiteIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'maxEndDate?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 800'),
      'maxStartDate?': 'string',
      'minEndDate?': 'string',
      'minStartDate?': 'string',
      'pageToken?': 'string',
      'placementGroupType?': "'PLACEMENT_PACKAGE' | 'PLACEMENT_ROADBLOCK'",
      'placementStrategyIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'pricingTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'PRICING_TYPE_CPM' | 'PRICING_TYPE_CPC' | 'PRICING_TYPE_CPA' | 'PRICING_TYPE_FLAT_RATE_IMPRESSIONS' | 'PRICING_TYPE_FLAT_RATE_CLICKS' | 'PRICING_TYPE_CPM_ACTIVEVIEW'",
        ).array(),
      ),
      'searchString?': 'string',
      'siteIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sortField?': "'ID' | 'NAME'",
      'sortOrder?': "'ASCENDING' | 'DESCENDING'",
    })['~standard'],
  },
  response: { '~standard': PlacementGroupsListResponseSchema['~standard'] },
})

export const putUserprofilesProfileIdPlacementGroupsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': PlacementGroupSchema['~standard'] },
  response: { '~standard': PlacementGroupSchema['~standard'] },
})

export const postUserprofilesProfileIdPlacementGroupsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': PlacementGroupSchema['~standard'] },
  response: { '~standard': PlacementGroupSchema['~standard'] },
})

export const patchUserprofilesProfileIdPlacementGroupsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      id: 'string',
    })['~standard'],
  },
  json: { '~standard': PlacementGroupSchema['~standard'] },
  response: { '~standard': PlacementGroupSchema['~standard'] },
})

export const getUserprofilesProfileIdPlacementGroupsIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': PlacementGroupSchema['~standard'] },
})

export const getUserprofilesProfileIdPlacementStrategiesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'pageToken?': 'string',
      'searchString?': 'string',
      'sortField?': "'ID' | 'NAME'",
      'sortOrder?': "'ASCENDING' | 'DESCENDING'",
    })['~standard'],
  },
  response: { '~standard': PlacementStrategiesListResponseSchema['~standard'] },
})

export const putUserprofilesProfileIdPlacementStrategiesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': PlacementStrategySchema['~standard'] },
  response: { '~standard': PlacementStrategySchema['~standard'] },
})

export const postUserprofilesProfileIdPlacementStrategiesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': PlacementStrategySchema['~standard'] },
  response: { '~standard': PlacementStrategySchema['~standard'] },
})

export const patchUserprofilesProfileIdPlacementStrategiesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      id: 'string',
    })['~standard'],
  },
  json: { '~standard': PlacementStrategySchema['~standard'] },
  response: { '~standard': PlacementStrategySchema['~standard'] },
})

export const getUserprofilesProfileIdPlacementStrategiesIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': PlacementStrategySchema['~standard'] },
})

export const deleteUserprofilesProfileIdPlacementStrategiesIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
})

export const getUserprofilesProfileIdPlacementsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'advertiserIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'campaignIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'compatibilities?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'DISPLAY' | 'DISPLAY_INTERSTITIAL' | 'APP' | 'APP_INTERSTITIAL' | 'IN_STREAM_VIDEO' | 'IN_STREAM_AUDIO'",
        ).array(),
      ),
      'contentCategoryIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'directorySiteIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'groupIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'maxEndDate?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'maxStartDate?': 'string',
      'minEndDate?': 'string',
      'minStartDate?': 'string',
      'pageToken?': 'string',
      'paymentSource?': "'PLACEMENT_AGENCY_PAID' | 'PLACEMENT_PUBLISHER_PAID'",
      'placementStrategyIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'pricingTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'PRICING_TYPE_CPM' | 'PRICING_TYPE_CPC' | 'PRICING_TYPE_CPA' | 'PRICING_TYPE_FLAT_RATE_IMPRESSIONS' | 'PRICING_TYPE_FLAT_RATE_CLICKS' | 'PRICING_TYPE_CPM_ACTIVEVIEW'",
        ).array(),
      ),
      'searchString?': 'string',
      'siteIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sizeIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sortField?': "'ID' | 'NAME'",
      'sortOrder?': "'ASCENDING' | 'DESCENDING'",
    })['~standard'],
  },
  response: { '~standard': PlacementsListResponseSchema['~standard'] },
})

export const putUserprofilesProfileIdPlacementsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': PlacementSchema['~standard'] },
  response: { '~standard': PlacementSchema['~standard'] },
})

export const postUserprofilesProfileIdPlacementsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': PlacementSchema['~standard'] },
  response: { '~standard': PlacementSchema['~standard'] },
})

export const patchUserprofilesProfileIdPlacementsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      id: 'string',
    })['~standard'],
  },
  json: { '~standard': PlacementSchema['~standard'] },
  response: { '~standard': PlacementSchema['~standard'] },
})

export const postUserprofilesProfileIdPlacementsGeneratetagsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'campaignId?': 'string',
      'placementIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'tagFormats?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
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
      ),
    })['~standard'],
  },
  response: { '~standard': PlacementsGenerateTagsResponseSchema['~standard'] },
})

export const getUserprofilesProfileIdPlacementsIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': PlacementSchema['~standard'] },
})

export const getUserprofilesProfileIdPlatformTypesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': PlatformTypesListResponseSchema['~standard'] },
})

export const getUserprofilesProfileIdPlatformTypesIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': PlatformTypeSchema['~standard'] },
})

export const getUserprofilesProfileIdPostalCodesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': PostalCodesListResponseSchema['~standard'] },
})

export const getUserprofilesProfileIdPostalCodesCodeHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', code: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': PostalCodeSchema['~standard'] },
})

export const getUserprofilesProfileIdProjectsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'advertiserIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'pageToken?': 'string',
      'searchString?': 'string',
      'sortField?': "'ID' | 'NAME'",
      'sortOrder?': "'ASCENDING' | 'DESCENDING'",
    })['~standard'],
  },
  response: { '~standard': ProjectsListResponseSchema['~standard'] },
})

export const getUserprofilesProfileIdProjectsIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ProjectSchema['~standard'] },
})

export const getUserprofilesProfileIdProjectsProjectIdInventoryItemsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', projectId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'inPlan?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'orderId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'pageToken?': 'string',
      'siteId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sortField?': "'ID' | 'NAME'",
      'sortOrder?': "'ASCENDING' | 'DESCENDING'",
      'type?': "'PLANNING_PLACEMENT_TYPE_REGULAR' | 'PLANNING_PLACEMENT_TYPE_CREDIT'",
    })['~standard'],
  },
  response: { '~standard': InventoryItemsListResponseSchema['~standard'] },
})

export const getUserprofilesProfileIdProjectsProjectIdInventoryItemsIdHandler = defineHandler({
  param: {
    '~standard': type({ profileId: 'string', projectId: 'string', id: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': InventoryItemSchema['~standard'] },
})

export const getUserprofilesProfileIdProjectsProjectIdOrderDocumentsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', projectId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'approved?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'orderId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'pageToken?': 'string',
      'searchString?': 'string',
      'siteId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sortField?': "'ID' | 'NAME'",
      'sortOrder?': "'ASCENDING' | 'DESCENDING'",
    })['~standard'],
  },
  response: { '~standard': OrderDocumentsListResponseSchema['~standard'] },
})

export const getUserprofilesProfileIdProjectsProjectIdOrderDocumentsIdHandler = defineHandler({
  param: {
    '~standard': type({ profileId: 'string', projectId: 'string', id: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': OrderDocumentSchema['~standard'] },
})

export const getUserprofilesProfileIdProjectsProjectIdOrdersHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', projectId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'pageToken?': 'string',
      'searchString?': 'string',
      'siteId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sortField?': "'ID' | 'NAME'",
      'sortOrder?': "'ASCENDING' | 'DESCENDING'",
    })['~standard'],
  },
  response: { '~standard': OrdersListResponseSchema['~standard'] },
})

export const getUserprofilesProfileIdProjectsProjectIdOrdersIdHandler = defineHandler({
  param: {
    '~standard': type({ profileId: 'string', projectId: 'string', id: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': OrderSchema['~standard'] },
})

export const getUserprofilesProfileIdRegionsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': RegionsListResponseSchema['~standard'] },
})

export const putUserprofilesProfileIdRemarketingListSharesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': RemarketingListShareSchema['~standard'] },
  response: { '~standard': RemarketingListShareSchema['~standard'] },
})

export const patchUserprofilesProfileIdRemarketingListSharesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      id: 'string',
    })['~standard'],
  },
  json: { '~standard': RemarketingListShareSchema['~standard'] },
  response: { '~standard': RemarketingListShareSchema['~standard'] },
})

export const getUserprofilesProfileIdRemarketingListSharesRemarketingListIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', remarketingListId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': RemarketingListShareSchema['~standard'] },
})

export const getUserprofilesProfileIdRemarketingListsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      advertiserId: 'string',
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'floodlightActivityId?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'name?': 'string',
      'pageToken?': 'string',
      'sortField?': "'ID' | 'NAME'",
      'sortOrder?': "'ASCENDING' | 'DESCENDING'",
    })['~standard'],
  },
  response: { '~standard': RemarketingListsListResponseSchema['~standard'] },
})

export const putUserprofilesProfileIdRemarketingListsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': RemarketingListSchema['~standard'] },
  response: { '~standard': RemarketingListSchema['~standard'] },
})

export const postUserprofilesProfileIdRemarketingListsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': RemarketingListSchema['~standard'] },
  response: { '~standard': RemarketingListSchema['~standard'] },
})

export const patchUserprofilesProfileIdRemarketingListsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      id: 'string',
    })['~standard'],
  },
  json: { '~standard': RemarketingListSchema['~standard'] },
  response: { '~standard': RemarketingListSchema['~standard'] },
})

export const getUserprofilesProfileIdRemarketingListsIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': RemarketingListSchema['~standard'] },
})

export const getUserprofilesProfileIdReportsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 10'),
      'pageToken?': 'string',
      'scope?': "'ALL' | 'MINE'",
      'sortField?': "'ID' | 'LAST_MODIFIED_TIME' | 'NAME'",
      'sortOrder?': "'ASCENDING' | 'DESCENDING'",
    })['~standard'],
  },
  response: { '~standard': ReportListSchema['~standard'] },
})

export const postUserprofilesProfileIdReportsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ReportSchema['~standard'] },
  response: { '~standard': ReportSchema['~standard'] },
})

export const postUserprofilesProfileIdReportsCompatiblefieldsQueryHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ReportSchema['~standard'] },
  response: { '~standard': CompatibleFieldsSchema['~standard'] },
})

export const getUserprofilesProfileIdReportsReportIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', reportId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ReportSchema['~standard'] },
})

export const putUserprofilesProfileIdReportsReportIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', reportId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ReportSchema['~standard'] },
  response: { '~standard': ReportSchema['~standard'] },
})

export const deleteUserprofilesProfileIdReportsReportIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', reportId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
})

export const patchUserprofilesProfileIdReportsReportIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', reportId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ReportSchema['~standard'] },
  response: { '~standard': ReportSchema['~standard'] },
})

export const getUserprofilesProfileIdReportsReportIdFilesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', reportId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 10'),
      'pageToken?': 'string',
      'sortField?': "'ID' | 'LAST_MODIFIED_TIME'",
      'sortOrder?': "'ASCENDING' | 'DESCENDING'",
    })['~standard'],
  },
  response: { '~standard': FileListSchema['~standard'] },
})

export const getUserprofilesProfileIdReportsReportIdFilesFileIdHandler = defineHandler({
  param: {
    '~standard': type({ profileId: 'string', reportId: 'string', fileId: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': FileSchema['~standard'] },
})

export const postUserprofilesProfileIdReportsReportIdRunHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', reportId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'synchronous?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': FileSchema['~standard'] },
})

export const getUserprofilesProfileIdSitesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'acceptsInStreamVideoPlacements?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'acceptsInterstitialPlacements?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'acceptsPublisherPaidPlacements?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'adWordsSite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'approved?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'campaignIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'directorySiteIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'pageToken?': 'string',
      'searchString?': 'string',
      'sortField?': "'ID' | 'NAME'",
      'sortOrder?': "'ASCENDING' | 'DESCENDING'",
      'subaccountId?': 'string',
      'unmappedSite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': SitesListResponseSchema['~standard'] },
})

export const putUserprofilesProfileIdSitesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SiteSchema['~standard'] },
  response: { '~standard': SiteSchema['~standard'] },
})

export const postUserprofilesProfileIdSitesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SiteSchema['~standard'] },
  response: { '~standard': SiteSchema['~standard'] },
})

export const patchUserprofilesProfileIdSitesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      id: 'string',
    })['~standard'],
  },
  json: { '~standard': SiteSchema['~standard'] },
  response: { '~standard': SiteSchema['~standard'] },
})

export const getUserprofilesProfileIdSitesIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': SiteSchema['~standard'] },
})

export const getUserprofilesProfileIdSizesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'height?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 32767'),
      'iabStandard?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'width?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 32767'),
    })['~standard'],
  },
  response: { '~standard': SizesListResponseSchema['~standard'] },
})

export const postUserprofilesProfileIdSizesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SizeSchema['~standard'] },
  response: { '~standard': SizeSchema['~standard'] },
})

export const getUserprofilesProfileIdSizesIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': SizeSchema['~standard'] },
})

export const getUserprofilesProfileIdSubaccountsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'pageToken?': 'string',
      'searchString?': 'string',
      'sortField?': "'ID' | 'NAME'",
      'sortOrder?': "'ASCENDING' | 'DESCENDING'",
    })['~standard'],
  },
  response: { '~standard': SubaccountsListResponseSchema['~standard'] },
})

export const putUserprofilesProfileIdSubaccountsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SubaccountSchema['~standard'] },
  response: { '~standard': SubaccountSchema['~standard'] },
})

export const postUserprofilesProfileIdSubaccountsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SubaccountSchema['~standard'] },
  response: { '~standard': SubaccountSchema['~standard'] },
})

export const patchUserprofilesProfileIdSubaccountsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      id: 'string',
    })['~standard'],
  },
  json: { '~standard': SubaccountSchema['~standard'] },
  response: { '~standard': SubaccountSchema['~standard'] },
})

export const getUserprofilesProfileIdSubaccountsIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': SubaccountSchema['~standard'] },
})

export const getUserprofilesProfileIdTargetableRemarketingListsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      advertiserId: 'string',
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'name?': 'string',
      'pageToken?': 'string',
      'sortField?': "'ID' | 'NAME'",
      'sortOrder?': "'ASCENDING' | 'DESCENDING'",
    })['~standard'],
  },
  response: { '~standard': TargetableRemarketingListsListResponseSchema['~standard'] },
})

export const getUserprofilesProfileIdTargetableRemarketingListsIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': TargetableRemarketingListSchema['~standard'] },
})

export const getUserprofilesProfileIdTargetingTemplatesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'advertiserId?': 'string',
      'ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'pageToken?': 'string',
      'searchString?': 'string',
      'sortField?': "'ID' | 'NAME'",
      'sortOrder?': "'ASCENDING' | 'DESCENDING'",
    })['~standard'],
  },
  response: { '~standard': TargetingTemplatesListResponseSchema['~standard'] },
})

export const putUserprofilesProfileIdTargetingTemplatesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': TargetingTemplateSchema['~standard'] },
  response: { '~standard': TargetingTemplateSchema['~standard'] },
})

export const postUserprofilesProfileIdTargetingTemplatesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': TargetingTemplateSchema['~standard'] },
  response: { '~standard': TargetingTemplateSchema['~standard'] },
})

export const patchUserprofilesProfileIdTargetingTemplatesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      id: 'string',
    })['~standard'],
  },
  json: { '~standard': TargetingTemplateSchema['~standard'] },
  response: { '~standard': TargetingTemplateSchema['~standard'] },
})

export const getUserprofilesProfileIdTargetingTemplatesIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': TargetingTemplateSchema['~standard'] },
})

export const getUserprofilesProfileIdUserRolePermissionGroupsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': UserRolePermissionGroupsListResponseSchema['~standard'] },
})

export const getUserprofilesProfileIdUserRolePermissionGroupsIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': UserRolePermissionGroupSchema['~standard'] },
})

export const getUserprofilesProfileIdUserRolePermissionsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': UserRolePermissionsListResponseSchema['~standard'] },
})

export const getUserprofilesProfileIdUserRolePermissionsIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': UserRolePermissionSchema['~standard'] },
})

export const getUserprofilesProfileIdUserRolesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'accountUserRoleOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'pageToken?': 'string',
      'searchString?': 'string',
      'sortField?': "'ID' | 'NAME'",
      'sortOrder?': "'ASCENDING' | 'DESCENDING'",
      'subaccountId?': 'string',
    })['~standard'],
  },
  response: { '~standard': UserRolesListResponseSchema['~standard'] },
})

export const putUserprofilesProfileIdUserRolesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': UserRoleSchema['~standard'] },
  response: { '~standard': UserRoleSchema['~standard'] },
})

export const postUserprofilesProfileIdUserRolesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': UserRoleSchema['~standard'] },
  response: { '~standard': UserRoleSchema['~standard'] },
})

export const patchUserprofilesProfileIdUserRolesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      id: 'string',
    })['~standard'],
  },
  json: { '~standard': UserRoleSchema['~standard'] },
  response: { '~standard': UserRoleSchema['~standard'] },
})

export const getUserprofilesProfileIdUserRolesIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': UserRoleSchema['~standard'] },
})

export const deleteUserprofilesProfileIdUserRolesIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
})

export const getUserprofilesProfileIdVideoFormatsHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': VideoFormatsListResponseSchema['~standard'] },
})

export const getUserprofilesProfileIdVideoFormatsIdHandler = defineHandler({
  param: {
    '~standard': type({
      profileId: 'string',
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': VideoFormatSchema['~standard'] },
})
