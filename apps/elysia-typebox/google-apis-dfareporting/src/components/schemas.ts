import { t } from 'elysia'

export const LookbackConfigurationSchema = t.Object(
  {
    clickDuration: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Lookback window, in days, from the last time a given user clicked on one of your ads. If you enter 0, clicks will not be considered as triggering events for floodlight tracking. If you leave this field blank, the default value for your account will be used. Acceptable values are 0 to 90, inclusive.',
      }),
    ),
    postImpressionActivitiesDuration: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Lookback window, in days, from the last time a given user viewed one of your ads. If you enter 0, impressions will not be considered as triggering events for floodlight tracking. If you leave this field blank, the default value for your account will be used. Acceptable values are 0 to 90, inclusive.',
      }),
    ),
  },
  { description: 'Lookback configuration settings.' },
)

export const ReportsConfigurationSchema = t.Object(
  {
    exposureToConversionEnabled: t.Optional(
      t.Boolean({
        description:
          'Whether the exposure to conversion report is enabled. This report shows detailed pathway information on up to 10 of the most recent ad exposures seen by a user before converting.',
      }),
    ),
    lookbackConfiguration: t.Optional(LookbackConfigurationSchema),
    reportGenerationTimeZoneId: t.Optional(
      t.String({
        description:
          'Report generation time zone ID of this account. This is a required field that can only be changed by a superuser. Acceptable values are: - "1" for "America/New_York" - "2" for "Europe/London" - "3" for "Europe/Paris" - "4" for "Africa/Johannesburg" - "5" for "Asia/Jerusalem" - "6" for "Asia/Shanghai" - "7" for "Asia/Hong_Kong" - "8" for "Asia/Tokyo" - "9" for "Australia/Sydney" - "10" for "Asia/Dubai" - "11" for "America/Los_Angeles" - "12" for "Pacific/Auckland" - "13" for "America/Sao_Paulo" - "16" for "America/Asuncion" - "17" for "America/Chicago" - "18" for "America/Denver" - "19" for "America/St_Johns" - "20" for "Asia/Dhaka" - "21" for "Asia/Jakarta" - "22" for "Asia/Kabul" - "23" for "Asia/Karachi" - "24" for "Asia/Calcutta" - "25" for "Asia/Pyongyang" - "26" for "Asia/Rangoon" - "27" for "Atlantic/Cape_Verde" - "28" for "Atlantic/South_Georgia" - "29" for "Australia/Adelaide" - "30" for "Australia/Lord_Howe" - "31" for "Europe/Moscow" - "32" for "Pacific/Kiritimati" - "35" for "Pacific/Norfolk" - "36" for "Pacific/Tongatapu" ',
      }),
    ),
  },
  { description: 'Reporting Configuration' },
)

export const AccountSchema = t.Object(
  {
    accountPermissionIds: t.Optional(
      t.Array(t.String(), { description: 'Account permissions assigned to this account.' }),
    ),
    accountProfile: t.Optional(
      t.UnionEnum(['ACCOUNT_PROFILE_BASIC', 'ACCOUNT_PROFILE_STANDARD'], {
        description: 'Profile for this account. This is a read-only field that can be left blank.',
        default: undefined,
      }),
    ),
    active: t.Optional(t.Boolean({ description: 'Whether this account is active.' })),
    activeAdsLimitTier: t.Optional(
      t.UnionEnum(
        [
          'ACTIVE_ADS_TIER_40K',
          'ACTIVE_ADS_TIER_75K',
          'ACTIVE_ADS_TIER_100K',
          'ACTIVE_ADS_TIER_200K',
          'ACTIVE_ADS_TIER_300K',
          'ACTIVE_ADS_TIER_500K',
          'ACTIVE_ADS_TIER_750K',
          'ACTIVE_ADS_TIER_1M',
        ],
        {
          description: 'Maximum number of active ads allowed for this account.',
          default: undefined,
        },
      ),
    ),
    activeViewOptOut: t.Optional(
      t.Boolean({
        description:
          'Whether to serve creatives with Active View tags. If disabled, viewability data will not be available for any impressions.',
      }),
    ),
    availablePermissionIds: t.Optional(
      t.Array(t.String(), {
        description: 'User role permissions available to the user roles of this account.',
      }),
    ),
    countryId: t.Optional(
      t.String({ description: 'ID of the country associated with this account.' }),
    ),
    currencyId: t.Optional(
      t.String({
        description:
          'ID of currency associated with this account. This is a required field. Acceptable values are: - "1" for USD - "2" for GBP - "3" for ESP - "4" for SEK - "5" for CAD - "6" for JPY - "7" for DEM - "8" for AUD - "9" for FRF - "10" for ITL - "11" for DKK - "12" for NOK - "13" for FIM - "14" for ZAR - "15" for IEP - "16" for NLG - "17" for EUR - "18" for KRW - "19" for TWD - "20" for SGD - "21" for CNY - "22" for HKD - "23" for NZD - "24" for MYR - "25" for BRL - "26" for PTE - "28" for CLP - "29" for TRY - "30" for ARS - "31" for PEN - "32" for ILS - "33" for CHF - "34" for VEF - "35" for COP - "36" for GTQ - "37" for PLN - "39" for INR - "40" for THB - "41" for IDR - "42" for CZK - "43" for RON - "44" for HUF - "45" for RUB - "46" for AED - "47" for BGN - "48" for HRK - "49" for MXN - "50" for NGN - "51" for EGP ',
      }),
    ),
    defaultCreativeSizeId: t.Optional(
      t.String({ description: 'Default placement dimensions for this account.' }),
    ),
    description: t.Optional(t.String({ description: 'Description of this account.' })),
    id: t.Optional(
      t.String({ description: 'ID of this account. This is a read-only, auto-generated field.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#account".',
      }),
    ),
    locale: t.Optional(
      t.String({
        description:
          'Locale of this account. Acceptable values are: - "cs" (Czech) - "de" (German) - "en" (English) - "en-GB" (English United Kingdom) - "es" (Spanish) - "fr" (French) - "it" (Italian) - "ja" (Japanese) - "ko" (Korean) - "pl" (Polish) - "pt-BR" (Portuguese Brazil) - "ru" (Russian) - "sv" (Swedish) - "tr" (Turkish) - "zh-CN" (Chinese Simplified) - "zh-TW" (Chinese Traditional) ',
      }),
    ),
    maximumImageSize: t.Optional(
      t.String({
        description:
          'Maximum image size allowed for this account, in kilobytes. Value must be greater than or equal to 1.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Name of this account. This is a required field, and must be less than 128 characters long and be globally unique.',
      }),
    ),
    nielsenOcrEnabled: t.Optional(
      t.Boolean({
        description:
          'Whether campaigns created in this account will be enabled for Nielsen OCR reach ratings by default.',
      }),
    ),
    reportsConfiguration: t.Optional(ReportsConfigurationSchema),
    shareReportsWithTwitter: t.Optional(
      t.Boolean({ description: 'Share Path to Conversion reports with Twitter.' }),
    ),
    teaserSizeLimit: t.Optional(
      t.String({
        description:
          'File size limit in kilobytes of Rich Media teaser creatives. Acceptable values are 1 to 10240, inclusive.',
      }),
    ),
  },
  { description: 'Contains properties of a Campaign Manager account.' },
)

export const AccountActiveAdSummarySchema = t.Object(
  {
    accountId: t.Optional(t.String({ description: 'ID of the account.' })),
    activeAds: t.Optional(
      t.String({ description: 'Ads that have been activated for the account' }),
    ),
    activeAdsLimitTier: t.Optional(
      t.UnionEnum(
        [
          'ACTIVE_ADS_TIER_40K',
          'ACTIVE_ADS_TIER_75K',
          'ACTIVE_ADS_TIER_100K',
          'ACTIVE_ADS_TIER_200K',
          'ACTIVE_ADS_TIER_300K',
          'ACTIVE_ADS_TIER_500K',
          'ACTIVE_ADS_TIER_750K',
          'ACTIVE_ADS_TIER_1M',
        ],
        {
          description: 'Maximum number of active ads allowed for the account.',
          default: undefined,
        },
      ),
    ),
    availableAds: t.Optional(
      t.String({ description: 'Ads that can be activated for the account.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountActiveAdSummary".',
      }),
    ),
  },
  { description: 'Gets a summary of active ads in an account.' },
)

export const AccountPermissionSchema = t.Object(
  {
    accountProfiles: t.Optional(
      t.Array(
        t.UnionEnum(['ACCOUNT_PROFILE_BASIC', 'ACCOUNT_PROFILE_STANDARD'], { default: undefined }),
        {
          description:
            'Account profiles associated with this account permission. Possible values are: - "ACCOUNT_PROFILE_BASIC" - "ACCOUNT_PROFILE_STANDARD" ',
        },
      ),
    ),
    id: t.Optional(t.String({ description: 'ID of this account permission.' })),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountPermission".',
      }),
    ),
    level: t.Optional(
      t.UnionEnum(['USER', 'ADMINISTRATOR'], {
        description: 'Administrative level required to enable this account permission.',
        default: undefined,
      }),
    ),
    name: t.Optional(t.String({ description: 'Name of this account permission.' })),
    permissionGroupId: t.Optional(
      t.String({ description: 'Permission group of this account permission.' }),
    ),
  },
  {
    description:
      'AccountPermissions contains information about a particular account permission. Some features of Campaign Manager require an account permission to be present in the account.',
  },
)

export const AccountPermissionGroupSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'ID of this account permission group.' })),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountPermissionGroup".',
      }),
    ),
    name: t.Optional(t.String({ description: 'Name of this account permission group.' })),
  },
  {
    description:
      'AccountPermissionGroups contains a mapping of permission group IDs to names. A permission group is a grouping of account permissions.',
  },
)

export const AccountPermissionGroupsListResponseSchema = t.Object(
  {
    accountPermissionGroups: t.Optional(
      t.Array(AccountPermissionGroupSchema, {
        description: 'Account permission group collection.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountPermissionGroupsListResponse".',
      }),
    ),
  },
  { description: 'Account Permission Group List Response' },
)

export const AccountPermissionsListResponseSchema = t.Object(
  {
    accountPermissions: t.Optional(
      t.Array(AccountPermissionSchema, { description: 'Account permission collection.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountPermissionsListResponse".',
      }),
    ),
  },
  { description: 'Account Permission List Response' },
)

export const ObjectFilterSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#objectFilter".',
      }),
    ),
    objectIds: t.Optional(
      t.Array(t.String(), {
        description:
          'Applicable when status is ASSIGNED. The user has access to objects with these object IDs.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['NONE', 'ASSIGNED', 'ALL'], {
        description:
          'Status of the filter. NONE means the user has access to none of the objects. ALL means the user has access to all objects. ASSIGNED means the user has access to the objects with IDs in the objectIds list.',
        default: undefined,
      }),
    ),
  },
  { description: 'Object Filter.' },
)

export const AccountUserProfileSchema = t.Object(
  {
    accountId: t.Optional(
      t.String({
        description:
          'Account ID of the user profile. This is a read-only field that can be left blank.',
      }),
    ),
    active: t.Optional(
      t.Boolean({
        description:
          'Whether this user profile is active. This defaults to false, and must be set true on insert for the user profile to be usable.',
      }),
    ),
    advertiserFilter: t.Optional(ObjectFilterSchema),
    campaignFilter: t.Optional(ObjectFilterSchema),
    comments: t.Optional(t.String({ description: 'Comments for this user profile.' })),
    email: t.Optional(
      t.String({
        description:
          'Email of the user profile. The email addresss must be linked to a Google Account. This field is required on insertion and is read-only after insertion.',
      }),
    ),
    id: t.Optional(
      t.String({
        description: 'ID of the user profile. This is a read-only, auto-generated field.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountUserProfile".',
      }),
    ),
    locale: t.Optional(
      t.String({
        description:
          'Locale of the user profile. This is a required field. Acceptable values are: - "cs" (Czech) - "de" (German) - "en" (English) - "en-GB" (English United Kingdom) - "es" (Spanish) - "fr" (French) - "it" (Italian) - "ja" (Japanese) - "ko" (Korean) - "pl" (Polish) - "pt-BR" (Portuguese Brazil) - "ru" (Russian) - "sv" (Swedish) - "tr" (Turkish) - "zh-CN" (Chinese Simplified) - "zh-TW" (Chinese Traditional) ',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Name of the user profile. This is a required field. Must be less than 64 characters long, must be globally unique, and cannot contain whitespace or any of the following characters: "&;<>"#%,".',
      }),
    ),
    siteFilter: t.Optional(ObjectFilterSchema),
    subaccountId: t.Optional(
      t.String({
        description:
          'Subaccount ID of the user profile. This is a read-only field that can be left blank.',
      }),
    ),
    traffickerType: t.Optional(
      t.UnionEnum(['INTERNAL_NON_TRAFFICKER', 'INTERNAL_TRAFFICKER', 'EXTERNAL_TRAFFICKER'], {
        description: 'Trafficker type of this user profile. This is a read-only field.',
        default: undefined,
      }),
    ),
    userAccessType: t.Optional(
      t.UnionEnum(['NORMAL_USER', 'SUPER_USER', 'INTERNAL_ADMINISTRATOR', 'READ_ONLY_SUPER_USER'], {
        description:
          'User type of the user profile. This is a read-only field that can be left blank.',
        default: undefined,
      }),
    ),
    userRoleFilter: t.Optional(ObjectFilterSchema),
    userRoleId: t.Optional(
      t.String({ description: 'User role ID of the user profile. This is a required field.' }),
    ),
  },
  {
    description:
      'AccountUserProfiles contains properties of a Campaign Manager user profile. This resource is specifically for managing user profiles, whereas UserProfiles is for accessing the API.',
  },
)

export const AccountUserProfilesListResponseSchema = t.Object(
  {
    accountUserProfiles: t.Optional(
      t.Array(AccountUserProfileSchema, { description: 'Account user profile collection.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountUserProfilesListResponse".',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
  },
  { description: 'Account User Profile List Response' },
)

export const AccountsListResponseSchema = t.Object(
  {
    accounts: t.Optional(t.Array(AccountSchema, { description: 'Account collection.' })),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountsListResponse".',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
  },
  { description: 'Account List Response' },
)

export const DimensionValueSchema = t.Object(
  {
    dimensionName: t.Optional(t.String({ description: 'The name of the dimension.' })),
    etag: t.Optional(t.String({ description: 'The eTag of this response for caching purposes.' })),
    id: t.Optional(t.String({ description: 'The ID associated with the value if available.' })),
    kind: t.Optional(
      t.String({
        description: 'The kind of resource this is, in this case dfareporting#dimensionValue.',
      }),
    ),
    matchType: t.Optional(
      t.UnionEnum(['EXACT', 'BEGINS_WITH', 'CONTAINS', 'WILDCARD_EXPRESSION'], {
        description:
          "Determines how the 'value' field is matched when filtering. If not specified, defaults to EXACT. If set to WILDCARD_EXPRESSION, '*' is allowed as a placeholder for variable length character sequences, and it can be escaped with a backslash. Note, only paid search dimensions ('dfa:paidSearch*') allow a matchType other than EXACT.",
        default: undefined,
      }),
    ),
    value: t.Optional(t.String({ description: 'The value of the dimension.' })),
  },
  { description: 'Represents a DimensionValue resource.' },
)

export const ActivitiesSchema = t.Object(
  {
    filters: t.Optional(
      t.Array(DimensionValueSchema, {
        description:
          'List of activity filters. The dimension values need to be all either of type "dfa:activity" or "dfa:activityGroup".',
      }),
    ),
    kind: t.Optional(
      t.String({
        description: 'The kind of resource this is, in this case dfareporting#activities.',
      }),
    ),
    metricNames: t.Optional(
      t.Array(t.String(), { description: 'List of names of floodlight activity metrics.' }),
    ),
  },
  { description: 'Represents an activity group.' },
)

export const ClickThroughUrlSchema = t.Object(
  {
    computedClickThroughUrl: t.Optional(
      t.String({
        description:
          "Read-only convenience field representing the actual URL that will be used for this click-through. The URL is computed as follows: - If defaultLandingPage is enabled then the campaign's default landing page URL is assigned to this field. - If defaultLandingPage is not enabled and a landingPageId is specified then that landing page's URL is assigned to this field. - If neither of the above cases apply, then the customClickThroughUrl is assigned to this field. ",
      }),
    ),
    customClickThroughUrl: t.Optional(
      t.String({
        description:
          'Custom click-through URL. Applicable if the defaultLandingPage field is set to false and the landingPageId field is left unset.',
      }),
    ),
    defaultLandingPage: t.Optional(
      t.Boolean({ description: 'Whether the campaign default landing page is used.' }),
    ),
    landingPageId: t.Optional(
      t.String({
        description:
          'ID of the landing page for the click-through URL. Applicable if the defaultLandingPage field is set to false.',
      }),
    ),
  },
  { description: 'Click-through URL' },
)

export const ClickThroughUrlSuffixPropertiesSchema = t.Object(
  {
    clickThroughUrlSuffix: t.Optional(
      t.String({
        description:
          "Click-through URL suffix to apply to all ads in this entity's scope. Must be less than 128 characters long.",
      }),
    ),
    overrideInheritedSuffix: t.Optional(
      t.Boolean({
        description:
          'Whether this entity should override the inherited click-through URL suffix with its own defined value.',
      }),
    ),
  },
  { description: 'Click Through URL Suffix settings.' },
)

export const LastModifiedInfoSchema = t.Object(
  {
    time: t.Optional(
      t.String({ description: 'Timestamp of the last change in milliseconds since epoch.' }),
    ),
  },
  { description: 'Modification timestamp.' },
)

export const CreativeGroupAssignmentSchema = t.Object(
  {
    creativeGroupId: t.Optional(
      t.String({ description: 'ID of the creative group to be assigned.' }),
    ),
    creativeGroupNumber: t.Optional(
      t.UnionEnum(['CREATIVE_GROUP_ONE', 'CREATIVE_GROUP_TWO'], {
        description: 'Creative group number of the creative group assignment.',
        default: undefined,
      }),
    ),
  },
  { description: 'Creative Group Assignment.' },
)

export const CompanionClickThroughOverrideSchema = t.Object(
  {
    clickThroughUrl: t.Optional(ClickThroughUrlSchema),
    creativeId: t.Optional(
      t.String({ description: 'ID of the creative for this companion click-through override.' }),
    ),
  },
  { description: 'Companion Click-through override.' },
)

export const RichMediaExitOverrideSchema = t.Object(
  {
    clickThroughUrl: t.Optional(ClickThroughUrlSchema),
    enabled: t.Optional(
      t.Boolean({
        description:
          'Whether to use the clickThroughUrl. If false, the creative-level exit will be used.',
      }),
    ),
    exitId: t.Optional(
      t.String({ description: 'ID for the override to refer to a specific exit in the creative.' }),
    ),
  },
  { description: 'Rich Media Exit Override.' },
)

export const CreativeAssignmentSchema = t.Object(
  {
    active: t.Optional(
      t.Boolean({
        description:
          "Whether this creative assignment is active. When true, the creative will be included in the ad's rotation.",
      }),
    ),
    applyEventTags: t.Optional(
      t.Boolean({
        description:
          'Whether applicable event tags should fire when this creative assignment is rendered. If this value is unset when the ad is inserted or updated, it will default to true for all creative types EXCEPT for INTERNAL_REDIRECT, INTERSTITIAL_INTERNAL_REDIRECT, and INSTREAM_VIDEO.',
      }),
    ),
    clickThroughUrl: t.Optional(ClickThroughUrlSchema),
    companionCreativeOverrides: t.Optional(
      t.Array(CompanionClickThroughOverrideSchema, {
        description:
          'Companion creative overrides for this creative assignment. Applicable to video ads.',
      }),
    ),
    creativeGroupAssignments: t.Optional(
      t.Array(CreativeGroupAssignmentSchema, {
        description:
          'Creative group assignments for this creative assignment. Only one assignment per creative group number is allowed for a maximum of two assignments.',
      }),
    ),
    creativeId: t.Optional(
      t.String({ description: 'ID of the creative to be assigned. This is a required field.' }),
    ),
    creativeIdDimensionValue: t.Optional(DimensionValueSchema),
    endTime: t.Optional(t.Date()),
    richMediaExitOverrides: t.Optional(
      t.Array(RichMediaExitOverrideSchema, {
        description:
          'Rich media exit overrides for this creative assignment. Applicable when the creative type is any of the following: - DISPLAY - RICH_MEDIA_INPAGE - RICH_MEDIA_INPAGE_FLOATING - RICH_MEDIA_IM_EXPAND - RICH_MEDIA_EXPANDING - RICH_MEDIA_INTERSTITIAL_FLOAT - RICH_MEDIA_MOBILE_IN_APP - RICH_MEDIA_MULTI_FLOATING - RICH_MEDIA_PEEL_DOWN - VPAID_LINEAR - VPAID_NON_LINEAR ',
      }),
    ),
    sequence: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Sequence number of the creative assignment, applicable when the rotation type is CREATIVE_ROTATION_TYPE_SEQUENTIAL. Acceptable values are 1 to 65535, inclusive.',
      }),
    ),
    sslCompliant: t.Optional(
      t.Boolean({
        description:
          'Whether the creative to be assigned is SSL-compliant. This is a read-only field that is auto-generated when the ad is inserted or updated.',
      }),
    ),
    startTime: t.Optional(t.Date()),
    weight: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Weight of the creative assignment, applicable when the rotation type is CREATIVE_ROTATION_TYPE_RANDOM. Value must be greater than or equal to 1.',
      }),
    ),
  },
  { description: 'Creative Assignment.' },
)

export const CreativeRotationSchema = t.Object(
  {
    creativeAssignments: t.Optional(
      t.Array(CreativeAssignmentSchema, {
        description: 'Creative assignments in this creative rotation.',
      }),
    ),
    creativeOptimizationConfigurationId: t.Optional(
      t.String({
        description:
          "Creative optimization configuration that is used by this ad. It should refer to one of the existing optimization configurations in the ad's campaign. If it is unset or set to 0, then the campaign's default optimization configuration will be used for this ad.",
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['CREATIVE_ROTATION_TYPE_SEQUENTIAL', 'CREATIVE_ROTATION_TYPE_RANDOM'], {
        description:
          'Type of creative rotation. Can be used to specify whether to use sequential or random rotation.',
        default: undefined,
      }),
    ),
    weightCalculationStrategy: t.Optional(
      t.UnionEnum(
        [
          'WEIGHT_STRATEGY_EQUAL',
          'WEIGHT_STRATEGY_CUSTOM',
          'WEIGHT_STRATEGY_HIGHEST_CTR',
          'WEIGHT_STRATEGY_OPTIMIZED',
        ],
        {
          description: 'Strategy for calculating weights. Used with CREATIVE_ROTATION_TYPE_RANDOM.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Creative Rotation.' },
)

export const DayPartTargetingSchema = t.Object(
  {
    daysOfWeek: t.Optional(
      t.Array(
        t.UnionEnum(
          ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'],
          { default: undefined },
        ),
        {
          description:
            'Days of the week when the ad will serve. Acceptable values are: - "SUNDAY" - "MONDAY" - "TUESDAY" - "WEDNESDAY" - "THURSDAY" - "FRIDAY" - "SATURDAY" ',
        },
      ),
    ),
    hoursOfDay: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'Hours of the day when the ad will serve, where 0 is midnight to 1 AM and 23 is 11 PM to midnight. Can be specified with days of week, in which case the ad would serve during these hours on the specified days. For example if Monday, Wednesday, Friday are the days of week specified and 9-10am, 3-5pm (hours 9, 15, and 16) is specified, the ad would serve Monday, Wednesdays, and Fridays at 9-10am and 3-5pm. Acceptable values are 0 to 23, inclusive.',
      }),
    ),
    userLocalTime: t.Optional(
      t.Boolean({
        description:
          "Whether or not to use the user's local time. If false, the America/New York time zone applies.",
      }),
    ),
  },
  { description: 'Day Part Targeting.' },
)

export const DefaultClickThroughEventTagPropertiesSchema = t.Object(
  {
    defaultClickThroughEventTagId: t.Optional(
      t.String({
        description:
          "ID of the click-through event tag to apply to all ads in this entity's scope.",
      }),
    ),
    overrideInheritedEventTag: t.Optional(
      t.Boolean({
        description:
          'Whether this entity should override the inherited default click-through event tag with its own defined value.',
      }),
    ),
  },
  {
    description:
      "Properties of inheriting and overriding the default click-through event tag. A campaign may override the event tag defined at the advertiser level, and an ad may also override the campaign's setting further.",
  },
)

export const FrequencyCapSchema = t.Object(
  {
    duration: t.Optional(
      t.String({
        description:
          'Duration of time, in seconds, for this frequency cap. The maximum duration is 90 days. Acceptable values are 1 to 7776000, inclusive.',
      }),
    ),
    impressions: t.Optional(
      t.String({
        description:
          'Number of times an individual user can be served the ad within the specified duration. Acceptable values are 1 to 15, inclusive.',
      }),
    ),
  },
  { description: 'Frequency Cap.' },
)

export const DeliveryScheduleSchema = t.Object(
  {
    frequencyCap: t.Optional(FrequencyCapSchema),
    hardCutoff: t.Optional(
      t.Boolean({
        description:
          'Whether or not hard cutoff is enabled. If true, the ad will not serve after the end date and time. Otherwise the ad will continue to be served until it has reached its delivery goals.',
      }),
    ),
    impressionRatio: t.Optional(
      t.String({
        description:
          'Impression ratio for this ad. This ratio determines how often each ad is served relative to the others. For example, if ad A has an impression ratio of 1 and ad B has an impression ratio of 3, then Campaign Manager will serve ad B three times as often as ad A. Acceptable values are 1 to 10, inclusive.',
      }),
    ),
    priority: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Serving priority of an ad, with respect to other ads. The lower the priority number, the greater the priority with which it is served.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Delivery Schedule.' },
)

export const EventTagOverrideSchema = t.Object(
  {
    enabled: t.Optional(t.Boolean({ description: 'Whether this override is enabled.' })),
    id: t.Optional(
      t.String({
        description: 'ID of this event tag override. This is a read-only, auto-generated field.',
      }),
    ),
  },
  { description: 'Event tag override information.' },
)

export const CitySchema = t.Object(
  {
    countryCode: t.Optional(
      t.String({ description: 'Country code of the country to which this city belongs.' }),
    ),
    countryDartId: t.Optional(
      t.String({ description: 'DART ID of the country to which this city belongs.' }),
    ),
    dartId: t.Optional(
      t.String({
        description:
          'DART ID of this city. This is the ID used for targeting and generating reports.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#city".',
      }),
    ),
    metroCode: t.Optional(
      t.String({
        description: 'Metro region code of the metro region (DMA) to which this city belongs.',
      }),
    ),
    metroDmaId: t.Optional(
      t.String({ description: 'ID of the metro region (DMA) to which this city belongs.' }),
    ),
    name: t.Optional(t.String({ description: 'Name of this city.' })),
    regionCode: t.Optional(
      t.String({ description: 'Region code of the region to which this city belongs.' }),
    ),
    regionDartId: t.Optional(
      t.String({ description: 'DART ID of the region to which this city belongs.' }),
    ),
  },
  { description: 'Contains information about a city that can be targeted by ads.' },
)

export const CountrySchema = t.Object(
  {
    countryCode: t.Optional(t.String({ description: 'Country code.' })),
    dartId: t.Optional(
      t.String({
        description:
          'DART ID of this country. This is the ID used for targeting and generating reports.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#country".',
      }),
    ),
    name: t.Optional(t.String({ description: 'Name of this country.' })),
    sslEnabled: t.Optional(
      t.Boolean({ description: 'Whether ad serving supports secure servers in this country.' }),
    ),
  },
  { description: 'Contains information about a country that can be targeted by ads.' },
)

export const MetroSchema = t.Object(
  {
    countryCode: t.Optional(
      t.String({ description: 'Country code of the country to which this metro region belongs.' }),
    ),
    countryDartId: t.Optional(
      t.String({ description: 'DART ID of the country to which this metro region belongs.' }),
    ),
    dartId: t.Optional(t.String({ description: 'DART ID of this metro region.' })),
    dmaId: t.Optional(
      t.String({
        description:
          'DMA ID of this metro region. This is the ID used for targeting and generating reports, and is equivalent to metro_code.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#metro".',
      }),
    ),
    metroCode: t.Optional(
      t.String({ description: 'Metro code of this metro region. This is equivalent to dma_id.' }),
    ),
    name: t.Optional(t.String({ description: 'Name of this metro region.' })),
  },
  { description: 'Contains information about a metro region that can be targeted by ads.' },
)

export const PostalCodeSchema = t.Object(
  {
    code: t.Optional(t.String({ description: 'Postal code. This is equivalent to the id field.' })),
    countryCode: t.Optional(
      t.String({ description: 'Country code of the country to which this postal code belongs.' }),
    ),
    countryDartId: t.Optional(
      t.String({ description: 'DART ID of the country to which this postal code belongs.' }),
    ),
    id: t.Optional(t.String({ description: 'ID of this postal code.' })),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#postalCode".',
      }),
    ),
  },
  { description: 'Contains information about a postal code that can be targeted by ads.' },
)

export const RegionSchema = t.Object(
  {
    countryCode: t.Optional(
      t.String({ description: 'Country code of the country to which this region belongs.' }),
    ),
    countryDartId: t.Optional(
      t.String({ description: 'DART ID of the country to which this region belongs.' }),
    ),
    dartId: t.Optional(t.String({ description: 'DART ID of this region.' })),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#region".',
      }),
    ),
    name: t.Optional(t.String({ description: 'Name of this region.' })),
    regionCode: t.Optional(t.String({ description: 'Region code.' })),
  },
  { description: 'Contains information about a region that can be targeted by ads.' },
)

export const GeoTargetingSchema = t.Object(
  {
    cities: t.Optional(
      t.Array(CitySchema, {
        description:
          'Cities to be targeted. For each city only dartId is required. The other fields are populated automatically when the ad is inserted or updated. If targeting a city, do not target or exclude the country of the city, and do not target the metro or region of the city.',
      }),
    ),
    countries: t.Optional(
      t.Array(CountrySchema, {
        description:
          'Countries to be targeted or excluded from targeting, depending on the setting of the excludeCountries field. For each country only dartId is required. The other fields are populated automatically when the ad is inserted or updated. If targeting or excluding a country, do not target regions, cities, metros, or postal codes in the same country.',
      }),
    ),
    excludeCountries: t.Optional(
      t.Boolean({
        description:
          'Whether or not to exclude the countries in the countries field from targeting. If false, the countries field refers to countries which will be targeted by the ad.',
      }),
    ),
    metros: t.Optional(
      t.Array(MetroSchema, {
        description:
          'Metros to be targeted. For each metro only dmaId is required. The other fields are populated automatically when the ad is inserted or updated. If targeting a metro, do not target or exclude the country of the metro.',
      }),
    ),
    postalCodes: t.Optional(
      t.Array(PostalCodeSchema, {
        description:
          'Postal codes to be targeted. For each postal code only id is required. The other fields are populated automatically when the ad is inserted or updated. If targeting a postal code, do not target or exclude the country of the postal code.',
      }),
    ),
    regions: t.Optional(
      t.Array(RegionSchema, {
        description:
          'Regions to be targeted. For each region only dartId is required. The other fields are populated automatically when the ad is inserted or updated. If targeting a region, do not target or exclude the country of the region.',
      }),
    ),
  },
  { description: 'Geographical Targeting.' },
)

export const KeyValueTargetingExpressionSchema = t.Object(
  {
    expression: t.Optional(
      t.String({ description: 'Keyword expression being targeted by the ad.' }),
    ),
  },
  { description: 'Key Value Targeting Expression.' },
)

export const LanguageSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        description:
          'Language ID of this language. This is the ID used for targeting and generating reports.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#language".',
      }),
    ),
    languageCode: t.Optional(
      t.String({
        description:
          'Format of language code is an ISO 639 two-letter language code optionally followed by an underscore followed by an ISO 3166 code. Examples are "en" for English or "zh_CN" for Simplified Chinese.',
      }),
    ),
    name: t.Optional(t.String({ description: 'Name of this language.' })),
  },
  { description: 'Contains information about a language that can be targeted by ads.' },
)

export const LanguageTargetingSchema = t.Object(
  {
    languages: t.Optional(
      t.Array(LanguageSchema, {
        description:
          'Languages that this ad targets. For each language only languageId is required. The other fields are populated automatically when the ad is inserted or updated.',
      }),
    ),
  },
  { description: 'Language Targeting.' },
)

export const PlacementAssignmentSchema = t.Object(
  {
    active: t.Optional(
      t.Boolean({
        description:
          "Whether this placement assignment is active. When true, the placement will be included in the ad's rotation.",
      }),
    ),
    placementId: t.Optional(
      t.String({ description: 'ID of the placement to be assigned. This is a required field.' }),
    ),
    placementIdDimensionValue: t.Optional(DimensionValueSchema),
    sslRequired: t.Optional(
      t.Boolean({
        description:
          'Whether the placement to be assigned requires SSL. This is a read-only field that is auto-generated when the ad is inserted or updated.',
      }),
    ),
  },
  { description: 'Placement Assignment.' },
)

export const ListTargetingExpressionSchema = t.Object(
  {
    expression: t.Optional(
      t.String({ description: 'Expression describing which lists are being targeted by the ad.' }),
    ),
  },
  { description: 'Remarketing List Targeting Expression.' },
)

export const SizeSchema = t.Object(
  {
    height: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Height of this size. Acceptable values are 0 to 32767, inclusive.',
      }),
    ),
    iab: t.Optional(
      t.Boolean({ description: 'IAB standard size. This is a read-only, auto-generated field.' }),
    ),
    id: t.Optional(
      t.String({ description: 'ID of this size. This is a read-only, auto-generated field.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#size".',
      }),
    ),
    width: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Width of this size. Acceptable values are 0 to 32767, inclusive.',
      }),
    ),
  },
  { description: 'Represents the dimensions of ads, placements, creatives, or creative assets.' },
)

export const BrowserSchema = t.Object(
  {
    browserVersionId: t.Optional(
      t.String({
        description:
          'ID referring to this grouping of browser and version numbers. This is the ID used for targeting.',
      }),
    ),
    dartId: t.Optional(
      t.String({
        description: 'DART ID of this browser. This is the ID used when generating reports.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#browser".',
      }),
    ),
    majorVersion: t.Optional(
      t.String({
        description:
          "Major version number (leftmost number) of this browser. For example, for Chrome 5.0.376.86 beta, this field should be set to 5. An asterisk (*) may be used to target any version number, and a question mark (?) may be used to target cases where the version number cannot be identified. For example, Chrome *.* targets any version of Chrome: 1.2, 2.5, 3.5, and so on. Chrome 3.* targets Chrome 3.1, 3.5, but not 4.0. Firefox ?.? targets cases where the ad server knows the browser is Firefox but can't tell which version it is.",
      }),
    ),
    minorVersion: t.Optional(
      t.String({
        description:
          "Minor version number (number after first dot on left) of this browser. For example, for Chrome 5.0.375.86 beta, this field should be set to 0. An asterisk (*) may be used to target any version number, and a question mark (?) may be used to target cases where the version number cannot be identified. For example, Chrome *.* targets any version of Chrome: 1.2, 2.5, 3.5, and so on. Chrome 3.* targets Chrome 3.1, 3.5, but not 4.0. Firefox ?.? targets cases where the ad server knows the browser is Firefox but can't tell which version it is.",
      }),
    ),
    name: t.Optional(t.String({ description: 'Name of this browser.' })),
  },
  { description: 'Contains information about a browser that can be targeted by ads.' },
)

export const ConnectionTypeSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'ID of this connection type.' })),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#connectionType".',
      }),
    ),
    name: t.Optional(t.String({ description: 'Name of this connection type.' })),
  },
  {
    description:
      'Contains information about an internet connection type that can be targeted by ads. Clients can use the connection type to target mobile vs. broadband users.',
  },
)

export const MobileCarrierSchema = t.Object(
  {
    countryCode: t.Optional(
      t.String({
        description: 'Country code of the country to which this mobile carrier belongs.',
      }),
    ),
    countryDartId: t.Optional(
      t.String({ description: 'DART ID of the country to which this mobile carrier belongs.' }),
    ),
    id: t.Optional(t.String({ description: 'ID of this mobile carrier.' })),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#mobileCarrier".',
      }),
    ),
    name: t.Optional(t.String({ description: 'Name of this mobile carrier.' })),
  },
  { description: 'Contains information about a mobile carrier that can be targeted by ads.' },
)

export const OperatingSystemSchema = t.Object(
  {
    dartId: t.Optional(
      t.String({
        description: 'DART ID of this operating system. This is the ID used for targeting.',
      }),
    ),
    desktop: t.Optional(
      t.Boolean({ description: 'Whether this operating system is for desktop.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#operatingSystem".',
      }),
    ),
    mobile: t.Optional(t.Boolean({ description: 'Whether this operating system is for mobile.' })),
    name: t.Optional(t.String({ description: 'Name of this operating system.' })),
  },
  { description: 'Contains information about an operating system that can be targeted by ads.' },
)

export const OperatingSystemVersionSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'ID of this operating system version.' })),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#operatingSystemVersion".',
      }),
    ),
    majorVersion: t.Optional(
      t.String({
        description: 'Major version (leftmost number) of this operating system version.',
      }),
    ),
    minorVersion: t.Optional(
      t.String({
        description: 'Minor version (number after the first dot) of this operating system version.',
      }),
    ),
    name: t.Optional(t.String({ description: 'Name of this operating system version.' })),
    operatingSystem: t.Optional(OperatingSystemSchema),
  },
  {
    description:
      'Contains information about a particular version of an operating system that can be targeted by ads.',
  },
)

export const PlatformTypeSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'ID of this platform type.' })),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#platformType".',
      }),
    ),
    name: t.Optional(t.String({ description: 'Name of this platform type.' })),
  },
  { description: 'Contains information about a platform type that can be targeted by ads.' },
)

export const TechnologyTargetingSchema = t.Object(
  {
    browsers: t.Optional(
      t.Array(BrowserSchema, {
        description:
          'Browsers that this ad targets. For each browser either set browserVersionId or dartId along with the version numbers. If both are specified, only browserVersionId will be used. The other fields are populated automatically when the ad is inserted or updated.',
      }),
    ),
    connectionTypes: t.Optional(
      t.Array(ConnectionTypeSchema, {
        description:
          'Connection types that this ad targets. For each connection type only id is required. The other fields are populated automatically when the ad is inserted or updated.',
      }),
    ),
    mobileCarriers: t.Optional(
      t.Array(MobileCarrierSchema, {
        description:
          'Mobile carriers that this ad targets. For each mobile carrier only id is required, and the other fields are populated automatically when the ad is inserted or updated. If targeting a mobile carrier, do not set targeting for any zip codes.',
      }),
    ),
    operatingSystemVersions: t.Optional(
      t.Array(OperatingSystemVersionSchema, {
        description:
          'Operating system versions that this ad targets. To target all versions, use operatingSystems. For each operating system version, only id is required. The other fields are populated automatically when the ad is inserted or updated. If targeting an operating system version, do not set targeting for the corresponding operating system in operatingSystems.',
      }),
    ),
    operatingSystems: t.Optional(
      t.Array(OperatingSystemSchema, {
        description:
          'Operating systems that this ad targets. To target specific versions, use operatingSystemVersions. For each operating system only dartId is required. The other fields are populated automatically when the ad is inserted or updated. If targeting an operating system, do not set targeting for operating system versions for the same operating system.',
      }),
    ),
    platformTypes: t.Optional(
      t.Array(PlatformTypeSchema, {
        description:
          'Platform types that this ad targets. For example, desktop, mobile, or tablet. For each platform type, only id is required, and the other fields are populated automatically when the ad is inserted or updated.',
      }),
    ),
  },
  { description: 'Technology Targeting.' },
)

export const AdSchema = t.Object(
  {
    accountId: t.Optional(
      t.String({
        description: 'Account ID of this ad. This is a read-only field that can be left blank.',
      }),
    ),
    active: t.Optional(
      t.Boolean({ description: 'Whether this ad is active. When true, archived must be false.' }),
    ),
    advertiserId: t.Optional(
      t.String({ description: 'Advertiser ID of this ad. This is a required field on insertion.' }),
    ),
    advertiserIdDimensionValue: t.Optional(DimensionValueSchema),
    archived: t.Optional(
      t.Boolean({ description: 'Whether this ad is archived. When true, active must be false.' }),
    ),
    audienceSegmentId: t.Optional(
      t.String({
        description:
          'Audience segment ID that is being targeted for this ad. Applicable when type is AD_SERVING_STANDARD_AD.',
      }),
    ),
    campaignId: t.Optional(
      t.String({ description: 'Campaign ID of this ad. This is a required field on insertion.' }),
    ),
    campaignIdDimensionValue: t.Optional(DimensionValueSchema),
    clickThroughUrl: t.Optional(ClickThroughUrlSchema),
    clickThroughUrlSuffixProperties: t.Optional(ClickThroughUrlSuffixPropertiesSchema),
    comments: t.Optional(t.String({ description: 'Comments for this ad.' })),
    compatibility: t.Optional(
      t.UnionEnum(
        [
          'DISPLAY',
          'DISPLAY_INTERSTITIAL',
          'APP',
          'APP_INTERSTITIAL',
          'IN_STREAM_VIDEO',
          'IN_STREAM_AUDIO',
        ],
        {
          description:
            'Compatibility of this ad. Applicable when type is AD_SERVING_DEFAULT_AD. DISPLAY and DISPLAY_INTERSTITIAL refer to either rendering on desktop or on mobile devices or in mobile apps for regular or interstitial ads, respectively. APP and APP_INTERSTITIAL are only used for existing default ads. New mobile placements must be assigned DISPLAY or DISPLAY_INTERSTITIAL and default ads created for those placements will be limited to those compatibility types. IN_STREAM_VIDEO refers to rendering in-stream video ads developed with the VAST standard.',
          default: undefined,
        },
      ),
    ),
    createInfo: t.Optional(LastModifiedInfoSchema),
    creativeGroupAssignments: t.Optional(
      t.Array(CreativeGroupAssignmentSchema, {
        description:
          'Creative group assignments for this ad. Applicable when type is AD_SERVING_CLICK_TRACKER. Only one assignment per creative group number is allowed for a maximum of two assignments.',
      }),
    ),
    creativeRotation: t.Optional(CreativeRotationSchema),
    dayPartTargeting: t.Optional(DayPartTargetingSchema),
    defaultClickThroughEventTagProperties: t.Optional(DefaultClickThroughEventTagPropertiesSchema),
    deliverySchedule: t.Optional(DeliveryScheduleSchema),
    dynamicClickTracker: t.Optional(
      t.Boolean({
        description:
          'Whether this ad is a dynamic click tracker. Applicable when type is AD_SERVING_CLICK_TRACKER. This is a required field on insert, and is read-only after insert.',
      }),
    ),
    endTime: t.Optional(t.Date()),
    eventTagOverrides: t.Optional(
      t.Array(EventTagOverrideSchema, { description: 'Event tag overrides for this ad.' }),
    ),
    geoTargeting: t.Optional(GeoTargetingSchema),
    id: t.Optional(
      t.String({ description: 'ID of this ad. This is a read-only, auto-generated field.' }),
    ),
    idDimensionValue: t.Optional(DimensionValueSchema),
    keyValueTargetingExpression: t.Optional(KeyValueTargetingExpressionSchema),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#ad".',
      }),
    ),
    languageTargeting: t.Optional(LanguageTargetingSchema),
    lastModifiedInfo: t.Optional(LastModifiedInfoSchema),
    name: t.Optional(
      t.String({
        description:
          'Name of this ad. This is a required field and must be less than 256 characters long.',
      }),
    ),
    placementAssignments: t.Optional(
      t.Array(PlacementAssignmentSchema, { description: 'Placement assignments for this ad.' }),
    ),
    remarketingListExpression: t.Optional(ListTargetingExpressionSchema),
    size: t.Optional(SizeSchema),
    sslCompliant: t.Optional(
      t.Boolean({
        description:
          'Whether this ad is ssl compliant. This is a read-only field that is auto-generated when the ad is inserted or updated.',
      }),
    ),
    sslRequired: t.Optional(
      t.Boolean({
        description:
          'Whether this ad requires ssl. This is a read-only field that is auto-generated when the ad is inserted or updated.',
      }),
    ),
    startTime: t.Optional(t.Date()),
    subaccountId: t.Optional(
      t.String({
        description: 'Subaccount ID of this ad. This is a read-only field that can be left blank.',
      }),
    ),
    targetingTemplateId: t.Optional(
      t.String({
        description:
          'Targeting template ID, used to apply preconfigured targeting information to this ad. This cannot be set while any of dayPartTargeting, geoTargeting, keyValueTargetingExpression, languageTargeting, remarketingListExpression, or technologyTargeting are set. Applicable when type is AD_SERVING_STANDARD_AD.',
      }),
    ),
    technologyTargeting: t.Optional(TechnologyTargetingSchema),
    type: t.Optional(
      t.UnionEnum(
        [
          'AD_SERVING_STANDARD_AD',
          'AD_SERVING_DEFAULT_AD',
          'AD_SERVING_CLICK_TRACKER',
          'AD_SERVING_TRACKING',
          'AD_SERVING_BRAND_SAFE_AD',
        ],
        {
          description:
            'Type of ad. This is a required field on insertion. Note that default ads ( AD_SERVING_DEFAULT_AD) cannot be created directly (see Creative resource).',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Contains properties of a Campaign Manager ad.' },
)

export const AdBlockingConfigurationSchema = t.Object(
  {
    clickThroughUrl: t.Optional(
      t.String({
        description:
          'Click-through URL used by brand-neutral ads. This is a required field when overrideClickThroughUrl is set to true.',
      }),
    ),
    creativeBundleId: t.Optional(
      t.String({
        description:
          'ID of a creative bundle to use for this campaign. If set, brand-neutral ads will select creatives from this bundle. Otherwise, a default transparent pixel will be used.',
      }),
    ),
    enabled: t.Optional(
      t.Boolean({
        description:
          'Whether this campaign has enabled ad blocking. When true, ad blocking is enabled for placements in the campaign, but this may be overridden by site and placement settings. When false, ad blocking is disabled for all placements under the campaign, regardless of site and placement settings.',
      }),
    ),
    overrideClickThroughUrl: t.Optional(
      t.Boolean({
        description:
          "Whether the brand-neutral ad's click-through URL comes from the campaign's creative bundle or the override URL. Must be set to true if ad blocking is enabled and no creative bundle is configured.",
      }),
    ),
  },
  { description: 'Campaign ad blocking settings.' },
)

export const AdSlotSchema = t.Object(
  {
    comment: t.Optional(t.String({ description: 'Comment for this ad slot.' })),
    compatibility: t.Optional(
      t.UnionEnum(
        [
          'DISPLAY',
          'DISPLAY_INTERSTITIAL',
          'APP',
          'APP_INTERSTITIAL',
          'IN_STREAM_VIDEO',
          'IN_STREAM_AUDIO',
        ],
        {
          description:
            'Ad slot compatibility. DISPLAY and DISPLAY_INTERSTITIAL refer to rendering either on desktop, mobile devices or in mobile apps for regular or interstitial ads respectively. APP and APP_INTERSTITIAL are for rendering in mobile apps. IN_STREAM_VIDEO refers to rendering in in-stream video ads developed with the VAST standard.',
          default: undefined,
        },
      ),
    ),
    height: t.Optional(t.String({ description: 'Height of this ad slot.' })),
    linkedPlacementId: t.Optional(
      t.String({
        description:
          'ID of the placement from an external platform that is linked to this ad slot.',
      }),
    ),
    name: t.Optional(t.String({ description: 'Name of this ad slot.' })),
    paymentSourceType: t.Optional(
      t.UnionEnum(
        ['PLANNING_PAYMENT_SOURCE_TYPE_AGENCY_PAID', 'PLANNING_PAYMENT_SOURCE_TYPE_PUBLISHER_PAID'],
        { description: 'Payment source type of this ad slot.', default: undefined },
      ),
    ),
    primary: t.Optional(
      t.Boolean({ description: 'Primary ad slot of a roadblock inventory item.' }),
    ),
    width: t.Optional(t.String({ description: 'Width of this ad slot.' })),
  },
  { description: 'Ad Slot' },
)

export const AdsListResponseSchema = t.Object(
  {
    ads: t.Optional(t.Array(AdSchema, { description: 'Ad collection.' })),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#adsListResponse".',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
  },
  { description: 'Ad List Response' },
)

export const AdvertiserSchema = t.Object(
  {
    accountId: t.Optional(
      t.String({
        description:
          'Account ID of this advertiser.This is a read-only field that can be left blank.',
      }),
    ),
    advertiserGroupId: t.Optional(
      t.String({
        description:
          'ID of the advertiser group this advertiser belongs to. You can group advertisers for reporting purposes, allowing you to see aggregated information for all advertisers in each group.',
      }),
    ),
    clickThroughUrlSuffix: t.Optional(
      t.String({
        description:
          'Suffix added to click-through URL of ad creative associations under this advertiser. Must be less than 129 characters long.',
      }),
    ),
    defaultClickThroughEventTagId: t.Optional(
      t.String({
        description:
          "ID of the click-through event tag to apply by default to the landing pages of this advertiser's campaigns.",
      }),
    ),
    defaultEmail: t.Optional(
      t.String({ description: 'Default email address used in sender field for tag emails.' }),
    ),
    floodlightConfigurationId: t.Optional(
      t.String({
        description:
          "Floodlight configuration ID of this advertiser. The floodlight configuration ID will be created automatically, so on insert this field should be left blank. This field can be set to another advertiser's floodlight configuration ID in order to share that advertiser's floodlight configuration with this advertiser, so long as: - This advertiser's original floodlight configuration is not already associated with floodlight activities or floodlight activity groups. - This advertiser's original floodlight configuration is not already shared with another advertiser. ",
      }),
    ),
    floodlightConfigurationIdDimensionValue: t.Optional(DimensionValueSchema),
    id: t.Optional(
      t.String({
        description: 'ID of this advertiser. This is a read-only, auto-generated field.',
      }),
    ),
    idDimensionValue: t.Optional(DimensionValueSchema),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#advertiser".',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Name of this advertiser. This is a required field and must be less than 256 characters long and unique among advertisers of the same account.',
      }),
    ),
    originalFloodlightConfigurationId: t.Optional(
      t.String({
        description:
          "Original floodlight configuration before any sharing occurred. Set the floodlightConfigurationId of this advertiser to originalFloodlightConfigurationId to unshare the advertiser's current floodlight configuration. You cannot unshare an advertiser's floodlight configuration if the shared configuration has activities associated with any campaign or placement.",
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['APPROVED', 'ON_HOLD'], {
        description: 'Status of this advertiser.',
        default: undefined,
      }),
    ),
    subaccountId: t.Optional(
      t.String({
        description:
          'Subaccount ID of this advertiser.This is a read-only field that can be left blank.',
      }),
    ),
    suspended: t.Optional(t.Boolean({ description: 'Suspension status of this advertiser.' })),
  },
  { description: 'Contains properties of a Campaign Manager advertiser.' },
)

export const AdvertiserGroupSchema = t.Object(
  {
    accountId: t.Optional(
      t.String({
        description:
          'Account ID of this advertiser group. This is a read-only field that can be left blank.',
      }),
    ),
    id: t.Optional(
      t.String({
        description: 'ID of this advertiser group. This is a read-only, auto-generated field.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#advertiserGroup".',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Name of this advertiser group. This is a required field and must be less than 256 characters long and unique among advertiser groups of the same account.',
      }),
    ),
  },
  {
    description:
      'Groups advertisers together so that reports can be generated for the entire group at once.',
  },
)

export const AdvertiserGroupsListResponseSchema = t.Object(
  {
    advertiserGroups: t.Optional(
      t.Array(AdvertiserGroupSchema, { description: 'Advertiser group collection.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#advertiserGroupsListResponse".',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
  },
  { description: 'Advertiser Group List Response' },
)

export const MobileAppSchema = t.Object(
  {
    directory: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Mobile app directory.', default: undefined },
      ),
    ),
    id: t.Optional(t.String({ description: 'ID of this mobile app.' })),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#mobileApp".',
      }),
    ),
    publisherName: t.Optional(t.String({ description: 'Publisher name.' })),
    title: t.Optional(t.String({ description: 'Title of this mobile app.' })),
  },
  { description: 'Contains information about a mobile app. Used as a landing page deep link.' },
)

export const DeepLinkSchema = t.Object(
  {
    appUrl: t.Optional(t.String({ description: 'The URL of the mobile app being linked to.' })),
    fallbackUrl: t.Optional(
      t.String({
        description:
          'The fallback URL. This URL will be served to users who do not have the mobile app installed.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#deepLink".',
      }),
    ),
    mobileApp: t.Optional(MobileAppSchema),
    remarketingListIds: t.Optional(
      t.Array(t.String(), {
        description:
          'Ads served to users on these remarketing lists will use this deep link. Applicable when mobileApp.directory is APPLE_APP_STORE.',
      }),
    ),
  },
  { description: 'Contains information about a landing page deep link.' },
)

export const LandingPageSchema = t.Object(
  {
    advertiserId: t.Optional(
      t.String({ description: 'Advertiser ID of this landing page. This is a required field.' }),
    ),
    archived: t.Optional(
      t.Boolean({ description: 'Whether this landing page has been archived.' }),
    ),
    deepLinks: t.Optional(
      t.Array(DeepLinkSchema, {
        description: 'Links that will direct the user to a mobile app, if installed.',
      }),
    ),
    id: t.Optional(
      t.String({
        description: 'ID of this landing page. This is a read-only, auto-generated field.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#landingPage".',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Name of this landing page. This is a required field. It must be less than 256 characters long.',
      }),
    ),
    url: t.Optional(
      t.String({ description: 'URL of this landing page. This is a required field.' }),
    ),
  },
  {
    description:
      "Contains information about where a user's browser is taken after the user clicks an ad.",
  },
)

export const AdvertiserLandingPagesListResponseSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#advertiserLandingPagesListResponse".',
      }),
    ),
    landingPages: t.Optional(
      t.Array(LandingPageSchema, { description: 'Landing page collection' }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
  },
  { description: 'Landing Page List Response' },
)

export const AdvertisersListResponseSchema = t.Object(
  {
    advertisers: t.Optional(t.Array(AdvertiserSchema, { description: 'Advertiser collection.' })),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#advertisersListResponse".',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
  },
  { description: 'Advertiser List Response' },
)

export const AudienceSegmentSchema = t.Object(
  {
    allocation: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Weight allocated to this segment. The weight assigned will be understood in proportion to the weights assigned to other segments in the same segment group. Acceptable values are 1 to 1000, inclusive.',
      }),
    ),
    id: t.Optional(
      t.String({
        description: 'ID of this audience segment. This is a read-only, auto-generated field.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Name of this audience segment. This is a required field and must be less than 65 characters long.',
      }),
    ),
  },
  { description: 'Audience Segment.' },
)

export const AudienceSegmentGroupSchema = t.Object(
  {
    audienceSegments: t.Optional(
      t.Array(AudienceSegmentSchema, {
        description:
          'Audience segments assigned to this group. The number of segments must be between 2 and 100.',
      }),
    ),
    id: t.Optional(
      t.String({
        description:
          'ID of this audience segment group. This is a read-only, auto-generated field.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Name of this audience segment group. This is a required field and must be less than 65 characters long.',
      }),
    ),
  },
  { description: 'Audience Segment Group.' },
)

export const BrowsersListResponseSchema = t.Object(
  {
    browsers: t.Optional(t.Array(BrowserSchema, { description: 'Browser collection.' })),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#browsersListResponse".',
      }),
    ),
  },
  { description: 'Browser List Response' },
)

export const OptimizationActivitySchema = t.Object(
  {
    floodlightActivityId: t.Optional(
      t.String({
        description:
          'Floodlight activity ID of this optimization activity. This is a required field.',
      }),
    ),
    floodlightActivityIdDimensionValue: t.Optional(DimensionValueSchema),
    weight: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Weight associated with this optimization. The weight assigned will be understood in proportion to the weights assigned to the other optimization activities. Value must be greater than or equal to 1.',
      }),
    ),
  },
  { description: 'Creative optimization activity.' },
)

export const CreativeOptimizationConfigurationSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        description:
          'ID of this creative optimization config. This field is auto-generated when the campaign is inserted or updated. It can be null for existing campaigns.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Name of this creative optimization config. This is a required field and must be less than 129 characters long.',
      }),
    ),
    optimizationActivitys: t.Optional(
      t.Array(OptimizationActivitySchema, {
        description: 'List of optimization activities associated with this configuration.',
      }),
    ),
    optimizationModel: t.Optional(
      t.UnionEnum(
        ['CLICK', 'POST_CLICK', 'POST_IMPRESSION', 'POST_CLICK_AND_IMPRESSION', 'VIDEO_COMPLETION'],
        { description: 'Optimization model for this configuration.', default: undefined },
      ),
    ),
  },
  { description: 'Creative optimization settings.' },
)

export const CampaignSchema = t.Object(
  {
    accountId: t.Optional(
      t.String({
        description:
          'Account ID of this campaign. This is a read-only field that can be left blank.',
      }),
    ),
    adBlockingConfiguration: t.Optional(AdBlockingConfigurationSchema),
    additionalCreativeOptimizationConfigurations: t.Optional(
      t.Array(CreativeOptimizationConfigurationSchema, {
        description: 'Additional creative optimization configurations for the campaign.',
      }),
    ),
    advertiserGroupId: t.Optional(
      t.String({ description: 'Advertiser group ID of the associated advertiser.' }),
    ),
    advertiserId: t.Optional(
      t.String({ description: 'Advertiser ID of this campaign. This is a required field.' }),
    ),
    advertiserIdDimensionValue: t.Optional(DimensionValueSchema),
    archived: t.Optional(t.Boolean({ description: 'Whether this campaign has been archived.' })),
    audienceSegmentGroups: t.Optional(
      t.Array(AudienceSegmentGroupSchema, {
        description:
          'Audience segment groups assigned to this campaign. Cannot have more than 300 segment groups.',
      }),
    ),
    billingInvoiceCode: t.Optional(
      t.String({
        description:
          'Billing invoice code included in the Campaign Manager client billing invoices associated with the campaign.',
      }),
    ),
    clickThroughUrlSuffixProperties: t.Optional(ClickThroughUrlSuffixPropertiesSchema),
    comment: t.Optional(
      t.String({
        description:
          'Arbitrary comments about this campaign. Must be less than 256 characters long.',
      }),
    ),
    createInfo: t.Optional(LastModifiedInfoSchema),
    creativeGroupIds: t.Optional(
      t.Array(t.String(), {
        description: 'List of creative group IDs that are assigned to the campaign.',
      }),
    ),
    creativeOptimizationConfiguration: t.Optional(CreativeOptimizationConfigurationSchema),
    defaultClickThroughEventTagProperties: t.Optional(DefaultClickThroughEventTagPropertiesSchema),
    defaultLandingPageId: t.Optional(
      t.String({ description: 'The default landing page ID for this campaign.' }),
    ),
    endDate: t.Optional(t.Date()),
    eventTagOverrides: t.Optional(
      t.Array(EventTagOverrideSchema, {
        description: 'Overrides that can be used to activate or deactivate advertiser event tags.',
      }),
    ),
    externalId: t.Optional(t.String({ description: 'External ID for this campaign.' })),
    id: t.Optional(
      t.String({ description: 'ID of this campaign. This is a read-only auto-generated field.' }),
    ),
    idDimensionValue: t.Optional(DimensionValueSchema),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#campaign".',
      }),
    ),
    lastModifiedInfo: t.Optional(LastModifiedInfoSchema),
    name: t.Optional(
      t.String({
        description:
          'Name of this campaign. This is a required field and must be less than 512 characters long and unique among campaigns of the same advertiser.',
      }),
    ),
    nielsenOcrEnabled: t.Optional(
      t.Boolean({ description: 'Whether Nielsen reports are enabled for this campaign.' }),
    ),
    startDate: t.Optional(t.Date()),
    subaccountId: t.Optional(
      t.String({
        description:
          'Subaccount ID of this campaign. This is a read-only field that can be left blank.',
      }),
    ),
    traffickerEmails: t.Optional(
      t.Array(t.String(), { description: 'Campaign trafficker contact emails.' }),
    ),
  },
  { description: 'Contains properties of a Campaign Manager campaign.' },
)

export const CampaignCreativeAssociationSchema = t.Object(
  {
    creativeId: t.Optional(
      t.String({
        description: 'ID of the creative associated with the campaign. This is a required field.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#campaignCreativeAssociation".',
      }),
    ),
  },
  { description: 'Identifies a creative which has been associated with a given campaign.' },
)

export const CampaignCreativeAssociationsListResponseSchema = t.Object(
  {
    campaignCreativeAssociations: t.Optional(
      t.Array(CampaignCreativeAssociationSchema, {
        description: 'Campaign creative association collection',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#campaignCreativeAssociationsListResponse".',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
  },
  { description: 'Campaign Creative Association List Response' },
)

export const CampaignManagerIdsSchema = t.Object(
  {
    adId: t.Optional(t.String({ description: 'Ad ID for Campaign Manager.' })),
    campaignId: t.Optional(t.String({ description: 'Campaign ID for Campaign Manager.' })),
    creativeId: t.Optional(t.String({ description: 'Creative ID for Campaign Manager.' })),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#campaignManagerIds".',
      }),
    ),
    placementId: t.Optional(t.String({ description: 'Placement ID for Campaign Manager.' })),
    siteId: t.Optional(t.String({ description: 'Site ID for Campaign Manager.' })),
  },
  { description: 'Campaign Manager IDs related to the custom event.' },
)

export const CampaignsListResponseSchema = t.Object(
  {
    campaigns: t.Optional(t.Array(CampaignSchema, { description: 'Campaign collection.' })),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#campaignsListResponse".',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
  },
  { description: 'Campaign List Response' },
)

export const ChangeLogSchema = t.Object(
  {
    accountId: t.Optional(t.String({ description: 'Account ID of the modified object.' })),
    action: t.Optional(t.String({ description: 'Action which caused the change.' })),
    changeTime: t.Optional(t.Date()),
    fieldName: t.Optional(t.String({ description: 'Field name of the object which changed.' })),
    id: t.Optional(t.String({ description: 'ID of this change log.' })),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#changeLog".',
      }),
    ),
    newValue: t.Optional(t.String({ description: 'New value of the object field.' })),
    objectId: t.Optional(
      t.String({
        description:
          'ID of the object of this change log. The object could be a campaign, placement, ad, or other type.',
      }),
    ),
    objectType: t.Optional(t.String({ description: 'Object type of the change log.' })),
    oldValue: t.Optional(t.String({ description: 'Old value of the object field.' })),
    subaccountId: t.Optional(t.String({ description: 'Subaccount ID of the modified object.' })),
    transactionId: t.Optional(
      t.String({
        description:
          'Transaction ID of this change log. When a single API call results in many changes, each change will have a separate ID in the change log but will share the same transactionId.',
      }),
    ),
    userProfileId: t.Optional(t.String({ description: 'ID of the user who modified the object.' })),
    userProfileName: t.Optional(
      t.String({ description: 'User profile name of the user who modified the object.' }),
    ),
  },
  { description: 'Describes a change that a user has made to a resource.' },
)

export const ChangeLogsListResponseSchema = t.Object(
  {
    changeLogs: t.Optional(t.Array(ChangeLogSchema, { description: 'Change log collection.' })),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#changeLogsListResponse".',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
  },
  { description: 'Change Log List Response' },
)

export const PathReportDimensionValueSchema = t.Object(
  {
    dimensionName: t.Optional(t.String({ description: 'The name of the dimension.' })),
    ids: t.Optional(
      t.Array(t.String(), {
        description: "The possible ID's associated with the value if available.",
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'The kind of resource this is, in this case dfareporting#pathReportDimensionValue.',
      }),
    ),
    matchType: t.Optional(
      t.UnionEnum(['EXACT', 'BEGINS_WITH', 'CONTAINS', 'WILDCARD_EXPRESSION'], {
        description:
          "Determines how the 'value' field is matched when filtering. If not specified, defaults to EXACT. If set to WILDCARD_EXPRESSION, '*' is allowed as a placeholder for variable length character sequences, and it can be escaped with a backslash. Note, only paid search dimensions ('dfa:paidSearch*') allow a matchType other than EXACT.",
        default: undefined,
      }),
    ),
    values: t.Optional(
      t.Array(t.String(), { description: 'The possible values of the dimension.' }),
    ),
  },
  { description: 'Represents a PathReportDimensionValue resource.' },
)

export const EventFilterSchema = t.Object(
  {
    dimensionFilter: t.Optional(PathReportDimensionValueSchema),
    kind: t.Optional(
      t.String({
        description: 'The kind of resource this is, in this case dfareporting#eventFilter.',
      }),
    ),
  },
  { description: 'Represents a DfaReporting event filter.' },
)

export const DisjunctiveMatchStatementSchema = t.Object(
  {
    eventFilters: t.Optional(
      t.Array(EventFilterSchema, {
        description: 'The event filters contained within this disjunctive match statement.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'The kind of resource this is, in this case dfareporting#disjunctiveMatchStatement.',
      }),
    ),
  },
  {
    description:
      'Represents a Disjunctive Match Statement resource, which is a conjunction (and) of disjunctive (or) boolean statements.',
  },
)

export const ChannelGroupingRuleSchema = t.Object(
  {
    disjunctiveMatchStatements: t.Optional(
      t.Array(DisjunctiveMatchStatementSchema, {
        description: 'The disjunctive match statements contained within this rule.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description: 'The kind of resource this is, in this case dfareporting#channelGroupingRule.',
      }),
    ),
    name: t.Optional(t.String({ description: 'Rule name.' })),
  },
  { description: 'Represents a DfaReporting channel grouping rule.' },
)

export const ChannelGroupingSchema = t.Object(
  {
    fallbackName: t.Optional(t.String({ description: 'ChannelGrouping fallback name.' })),
    kind: t.Optional(
      t.String({
        description: 'The kind of resource this is, in this case dfareporting#channelGrouping.',
      }),
    ),
    name: t.Optional(t.String({ description: 'ChannelGrouping name.' })),
    rules: t.Optional(
      t.Array(ChannelGroupingRuleSchema, {
        description: 'The rules contained within this channel grouping.',
      }),
    ),
  },
  { description: 'Represents a DfaReporting channel grouping.' },
)

export const CitiesListResponseSchema = t.Object(
  {
    cities: t.Optional(t.Array(CitySchema, { description: 'City collection.' })),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#citiesListResponse".',
      }),
    ),
  },
  { description: 'City List Response' },
)

export const CreativeClickThroughUrlSchema = t.Object(
  {
    computedClickThroughUrl: t.Optional(
      t.String({
        description:
          "Read-only convenience field representing the actual URL that will be used for this click-through. The URL is computed as follows: - If landingPageId is specified then that landing page's URL is assigned to this field. - Otherwise, the customClickThroughUrl is assigned to this field. ",
      }),
    ),
    customClickThroughUrl: t.Optional(
      t.String({
        description:
          'Custom click-through URL. Applicable if the landingPageId field is left unset.',
      }),
    ),
    landingPageId: t.Optional(
      t.String({ description: 'ID of the landing page for the click-through URL.' }),
    ),
  },
  { description: 'Click-through URL' },
)

export const ClickTagSchema = t.Object(
  {
    clickThroughUrl: t.Optional(CreativeClickThroughUrlSchema),
    eventName: t.Optional(
      t.String({
        description:
          'Advertiser event name associated with the click tag. This field is used by DISPLAY_IMAGE_GALLERY and HTML5_BANNER creatives. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          "Parameter name for the specified click tag. For DISPLAY_IMAGE_GALLERY creative assets, this field must match the value of the creative asset's creativeAssetId.name field.",
      }),
    ),
  },
  { description: 'Creative Click Tag.' },
)

export const CompanionSettingSchema = t.Object(
  {
    companionsDisabled: t.Optional(
      t.Boolean({ description: 'Whether companions are disabled for this placement.' }),
    ),
    enabledSizes: t.Optional(
      t.Array(SizeSchema, {
        description:
          'Allowlist of companion sizes to be served to this placement. Set this list to null or empty to serve all companion sizes.',
      }),
    ),
    imageOnly: t.Optional(
      t.Boolean({ description: 'Whether to serve only static images as companions.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#companionSetting".',
      }),
    ),
  },
  { description: 'Companion Settings' },
)

export const DimensionSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description: 'The kind of resource this is, in this case dfareporting#dimension.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The dimension name, e.g. dfa:advertiser' })),
  },
  { description: 'Represents a dimension.' },
)

export const MetricSchema = t.Object(
  {
    kind: t.Optional(
      t.String({ description: 'The kind of resource this is, in this case dfareporting#metric.' }),
    ),
    name: t.Optional(t.String({ description: 'The metric name, e.g. dfa:impressions' })),
  },
  { description: 'Represents a metric.' },
)

export const CrossDimensionReachReportCompatibleFieldsSchema = t.Object(
  {
    breakdown: t.Optional(
      t.Array(DimensionSchema, {
        description:
          'Dimensions which are compatible to be selected in the "breakdown" section of the report.',
      }),
    ),
    dimensionFilters: t.Optional(
      t.Array(DimensionSchema, {
        description:
          'Dimensions which are compatible to be selected in the "dimensionFilters" section of the report.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'The kind of resource this is, in this case dfareporting#crossDimensionReachReportCompatibleFields.',
      }),
    ),
    metrics: t.Optional(
      t.Array(MetricSchema, {
        description:
          'Metrics which are compatible to be selected in the "metricNames" section of the report.',
      }),
    ),
    overlapMetrics: t.Optional(
      t.Array(MetricSchema, {
        description:
          'Metrics which are compatible to be selected in the "overlapMetricNames" section of the report.',
      }),
    ),
  },
  {
    description:
      'Represents fields that are compatible to be selected for a report of type "CROSS_DIMENSION_REACH".',
  },
)

export const FloodlightReportCompatibleFieldsSchema = t.Object(
  {
    dimensionFilters: t.Optional(
      t.Array(DimensionSchema, {
        description:
          'Dimensions which are compatible to be selected in the "dimensionFilters" section of the report.',
      }),
    ),
    dimensions: t.Optional(
      t.Array(DimensionSchema, {
        description:
          'Dimensions which are compatible to be selected in the "dimensions" section of the report.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'The kind of resource this is, in this case dfareporting#floodlightReportCompatibleFields.',
      }),
    ),
    metrics: t.Optional(
      t.Array(MetricSchema, {
        description:
          'Metrics which are compatible to be selected in the "metricNames" section of the report.',
      }),
    ),
  },
  {
    description:
      'Represents fields that are compatible to be selected for a report of type "FlOODLIGHT".',
  },
)

export const PathReportCompatibleFieldsSchema = t.Object(
  {
    channelGroupings: t.Optional(
      t.Array(DimensionSchema, {
        description:
          'Dimensions which are compatible to be selected in the "channelGroupings" section of the report.',
      }),
    ),
    dimensions: t.Optional(
      t.Array(DimensionSchema, {
        description:
          'Dimensions which are compatible to be selected in the "dimensions" section of the report.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'The kind of resource this is, in this case dfareporting#pathReportCompatibleFields.',
      }),
    ),
    metrics: t.Optional(
      t.Array(MetricSchema, {
        description:
          'Metrics which are compatible to be selected in the "metricNames" section of the report.',
      }),
    ),
    pathFilters: t.Optional(
      t.Array(DimensionSchema, {
        description:
          'Dimensions which are compatible to be selected in the "pathFilters" section of the report.',
      }),
    ),
  },
  {
    description:
      'Represents fields that are compatible to be selected for a report of type "PATH".',
  },
)

export const PathToConversionReportCompatibleFieldsSchema = t.Object(
  {
    conversionDimensions: t.Optional(
      t.Array(DimensionSchema, {
        description:
          'Conversion dimensions which are compatible to be selected in the "conversionDimensions" section of the report.',
      }),
    ),
    customFloodlightVariables: t.Optional(
      t.Array(DimensionSchema, {
        description:
          'Custom floodlight variables which are compatible to be selected in the "customFloodlightVariables" section of the report.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'The kind of resource this is, in this case dfareporting#pathToConversionReportCompatibleFields.',
      }),
    ),
    metrics: t.Optional(
      t.Array(MetricSchema, {
        description:
          'Metrics which are compatible to be selected in the "metricNames" section of the report.',
      }),
    ),
    perInteractionDimensions: t.Optional(
      t.Array(DimensionSchema, {
        description:
          'Per-interaction dimensions which are compatible to be selected in the "perInteractionDimensions" section of the report.',
      }),
    ),
  },
  {
    description:
      'Represents fields that are compatible to be selected for a report of type "PATH_TO_CONVERSION".',
  },
)

export const ReachReportCompatibleFieldsSchema = t.Object(
  {
    dimensionFilters: t.Optional(
      t.Array(DimensionSchema, {
        description:
          'Dimensions which are compatible to be selected in the "dimensionFilters" section of the report.',
      }),
    ),
    dimensions: t.Optional(
      t.Array(DimensionSchema, {
        description:
          'Dimensions which are compatible to be selected in the "dimensions" section of the report.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'The kind of resource this is, in this case dfareporting#reachReportCompatibleFields.',
      }),
    ),
    metrics: t.Optional(
      t.Array(MetricSchema, {
        description:
          'Metrics which are compatible to be selected in the "metricNames" section of the report.',
      }),
    ),
    pivotedActivityMetrics: t.Optional(
      t.Array(MetricSchema, {
        description:
          'Metrics which are compatible to be selected as activity metrics to pivot on in the "activities" section of the report.',
      }),
    ),
    reachByFrequencyMetrics: t.Optional(
      t.Array(MetricSchema, {
        description:
          'Metrics which are compatible to be selected in the "reachByFrequencyMetricNames" section of the report.',
      }),
    ),
  },
  {
    description:
      'Represents fields that are compatible to be selected for a report of type "REACH".',
  },
)

export const ReportCompatibleFieldsSchema = t.Object(
  {
    dimensionFilters: t.Optional(
      t.Array(DimensionSchema, {
        description:
          'Dimensions which are compatible to be selected in the "dimensionFilters" section of the report.',
      }),
    ),
    dimensions: t.Optional(
      t.Array(DimensionSchema, {
        description:
          'Dimensions which are compatible to be selected in the "dimensions" section of the report.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'The kind of resource this is, in this case dfareporting#reportCompatibleFields.',
      }),
    ),
    metrics: t.Optional(
      t.Array(MetricSchema, {
        description:
          'Metrics which are compatible to be selected in the "metricNames" section of the report.',
      }),
    ),
    pivotedActivityMetrics: t.Optional(
      t.Array(MetricSchema, {
        description:
          'Metrics which are compatible to be selected as activity metrics to pivot on in the "activities" section of the report.',
      }),
    ),
  },
  {
    description:
      'Represents fields that are compatible to be selected for a report of type "STANDARD".',
  },
)

export const CompatibleFieldsSchema = t.Object(
  {
    crossDimensionReachReportCompatibleFields: t.Optional(
      CrossDimensionReachReportCompatibleFieldsSchema,
    ),
    floodlightReportCompatibleFields: t.Optional(FloodlightReportCompatibleFieldsSchema),
    kind: t.Optional(
      t.String({
        description: 'The kind of resource this is, in this case dfareporting#compatibleFields.',
      }),
    ),
    pathAttributionReportCompatibleFields: t.Optional(PathReportCompatibleFieldsSchema),
    pathReportCompatibleFields: t.Optional(PathReportCompatibleFieldsSchema),
    pathToConversionReportCompatibleFields: t.Optional(
      PathToConversionReportCompatibleFieldsSchema,
    ),
    reachReportCompatibleFields: t.Optional(ReachReportCompatibleFieldsSchema),
    reportCompatibleFields: t.Optional(ReportCompatibleFieldsSchema),
  },
  { description: 'Represents a response to the queryCompatibleFields method.' },
)

export const ConnectionTypesListResponseSchema = t.Object(
  {
    connectionTypes: t.Optional(
      t.Array(ConnectionTypeSchema, {
        description: 'Collection of connection types such as broadband and mobile.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#connectionTypesListResponse".',
      }),
    ),
  },
  { description: 'Connection Type List Response' },
)

export const ContentCategorySchema = t.Object(
  {
    accountId: t.Optional(
      t.String({
        description:
          'Account ID of this content category. This is a read-only field that can be left blank.',
      }),
    ),
    id: t.Optional(
      t.String({
        description: 'ID of this content category. This is a read-only, auto-generated field.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#contentCategory".',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Name of this content category. This is a required field and must be less than 256 characters long and unique among content categories of the same account.',
      }),
    ),
  },
  { description: 'Organizes placements according to the contents of their associated webpages.' },
)

export const ContentCategoriesListResponseSchema = t.Object(
  {
    contentCategories: t.Optional(
      t.Array(ContentCategorySchema, { description: 'Content category collection.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#contentCategoriesListResponse".',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
  },
  { description: 'Content Category List Response' },
)

export const CustomFloodlightVariableSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customFloodlightVariable".',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'The type of custom floodlight variable to supply a value for. These map to the "u[1-20]=" in the tags.',
          default: undefined,
        },
      ),
    ),
    value: t.Optional(
      t.String({
        description:
          'The value of the custom floodlight variable. The length of string must not exceed 100 characters.',
      }),
    ),
  },
  {
    description:
      'A custom floodlight variable. This field may only be used when calling batchinsert; it is not supported by batchupdate.',
  },
)

export const ConversionSchema = t.Object(
  {
    childDirectedTreatment: t.Optional(
      t.Boolean({
        description:
          'Whether this particular request may come from a user under the age of 13, under COPPA compliance.',
      }),
    ),
    customVariables: t.Optional(
      t.Array(CustomFloodlightVariableSchema, {
        description:
          'Custom floodlight variables. This field may only be used when calling batchinsert; it is not supported by batchupdate.',
      }),
    ),
    dclid: t.Optional(
      t.String({
        description:
          'The display click ID. This field is mutually exclusive with encryptedUserId, encryptedUserIdCandidates[], matchId, mobileDeviceId and gclid. This or encryptedUserId or encryptedUserIdCandidates[] or matchId or mobileDeviceId or gclid is a required field.',
      }),
    ),
    encryptedUserId: t.Optional(
      t.String({
        description:
          'The alphanumeric encrypted user ID. When set, encryptionInfo should also be specified. This field is mutually exclusive with encryptedUserIdCandidates[], matchId, mobileDeviceId, gclid and dclid. This or encryptedUserIdCandidates[] or matchId or mobileDeviceId or gclid or dclid is a required field.',
      }),
    ),
    encryptedUserIdCandidates: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of the alphanumeric encrypted user IDs. Any user ID with exposure prior to the conversion timestamp will be used in the inserted conversion. If no such user ID is found then the conversion will be rejected with INVALID_ARGUMENT error. When set, encryptionInfo should also be specified. This field may only be used when calling batchinsert; it is not supported by batchupdate. This field is mutually exclusive with encryptedUserId, matchId, mobileDeviceId, gclid and dclid. This or encryptedUserId or matchId or mobileDeviceId or gclid or dclid is a required field.',
      }),
    ),
    floodlightActivityId: t.Optional(
      t.String({
        description: 'Floodlight Activity ID of this conversion. This is a required field.',
      }),
    ),
    floodlightConfigurationId: t.Optional(
      t.String({
        description: 'Floodlight Configuration ID of this conversion. This is a required field.',
      }),
    ),
    gclid: t.Optional(
      t.String({
        description:
          'The Google click ID. This field is mutually exclusive with encryptedUserId, encryptedUserIdCandidates[], matchId, mobileDeviceId and dclid. This or encryptedUserId or encryptedUserIdCandidates[] or matchId or mobileDeviceId or dclid is a required field.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#conversion".',
      }),
    ),
    limitAdTracking: t.Optional(
      t.Boolean({
        description:
          'Whether Limit Ad Tracking is enabled. When set to true, the conversion will be used for reporting but not targeting. This will prevent remarketing.',
      }),
    ),
    matchId: t.Optional(
      t.String({
        description:
          'The match ID field. A match ID is your own first-party identifier that has been synced with Google using the match ID feature in Floodlight. This field is mutually exclusive with encryptedUserId, encryptedUserIdCandidates[],mobileDeviceId, gclid and dclid. This or encryptedUserId or encryptedUserIdCandidates[] or mobileDeviceId or gclid or dclid is a required field.',
      }),
    ),
    mobileDeviceId: t.Optional(
      t.String({
        description:
          'The mobile device ID. This field is mutually exclusive with encryptedUserId, encryptedUserIdCandidates[], matchId, gclid and dclid. This or encryptedUserId or encryptedUserIdCandidates[] or matchId or gclid or dclid is a required field.',
      }),
    ),
    nonPersonalizedAd: t.Optional(
      t.Boolean({ description: 'Whether the conversion was for a non personalized ad.' }),
    ),
    ordinal: t.Optional(
      t.String({
        description:
          'The ordinal of the conversion. Use this field to control how conversions of the same user and day are de-duplicated. This is a required field.',
      }),
    ),
    quantity: t.Optional(t.String({ description: 'The quantity of the conversion.' })),
    timestampMicros: t.Optional(
      t.String({
        description: 'The timestamp of conversion, in Unix epoch micros. This is a required field.',
      }),
    ),
    treatmentForUnderage: t.Optional(
      t.Boolean({
        description:
          "Whether this particular request may come from a user under the age of 16 (may differ by country), under compliance with the European Union's General Data Protection Regulation (GDPR).",
      }),
    ),
    value: t.Optional(t.Number({ format: 'double', description: 'The value of the conversion.' })),
  },
  {
    description:
      'A Conversion represents when a user successfully performs a desired action after seeing an ad.',
  },
)

export const ConversionErrorSchema = t.Object(
  {
    code: t.Optional(
      t.UnionEnum(['INVALID_ARGUMENT', 'INTERNAL', 'PERMISSION_DENIED', 'NOT_FOUND'], {
        description: 'The error code.',
        default: undefined,
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#conversionError".',
      }),
    ),
    message: t.Optional(t.String({ description: 'A description of the error.' })),
  },
  {
    description: 'The error code and description for a conversion that failed to insert or update.',
  },
)

export const ConversionStatusSchema = t.Object(
  {
    conversion: t.Optional(ConversionSchema),
    errors: t.Optional(
      t.Array(ConversionErrorSchema, {
        description: 'A list of errors related to this conversion.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#conversionStatus".',
      }),
    ),
  },
  {
    description:
      'The original conversion that was inserted or updated and whether there were any errors.',
  },
)

export const EncryptionInfoSchema = t.Object(
  {
    encryptionEntityId: t.Optional(
      t.String({
        description:
          'The encryption entity ID. This should match the encryption configuration for ad serving or Data Transfer.',
      }),
    ),
    encryptionEntityType: t.Optional(
      t.UnionEnum(
        [
          'ENCRYPTION_ENTITY_TYPE_UNKNOWN',
          'DCM_ACCOUNT',
          'DCM_ADVERTISER',
          'DBM_PARTNER',
          'DBM_ADVERTISER',
          'ADWORDS_CUSTOMER',
          'DFP_NETWORK_CODE',
        ],
        {
          description:
            'The encryption entity type. This should match the encryption configuration for ad serving or Data Transfer.',
          default: undefined,
        },
      ),
    ),
    encryptionSource: t.Optional(
      t.UnionEnum(['ENCRYPTION_SCOPE_UNKNOWN', 'AD_SERVING', 'DATA_TRANSFER'], {
        description:
          'Describes whether the encrypted cookie was received from ad serving (the %m macro) or from Data Transfer.',
        default: undefined,
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#encryptionInfo".',
      }),
    ),
  },
  { description: 'A description of how user IDs are encrypted.' },
)

export const ConversionsBatchInsertRequestSchema = t.Object(
  {
    conversions: t.Optional(
      t.Array(ConversionSchema, { description: 'The set of conversions to insert.' }),
    ),
    encryptionInfo: t.Optional(EncryptionInfoSchema),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#conversionsBatchInsertRequest".',
      }),
    ),
  },
  { description: 'Insert Conversions Request.' },
)

export const ConversionsBatchInsertResponseSchema = t.Object(
  {
    hasFailures: t.Optional(
      t.Boolean({ description: 'Indicates that some or all conversions failed to insert.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#conversionsBatchInsertResponse".',
      }),
    ),
    status: t.Optional(
      t.Array(ConversionStatusSchema, {
        description:
          'The insert status of each conversion. Statuses are returned in the same order that conversions are inserted.',
      }),
    ),
  },
  { description: 'Insert Conversions Response.' },
)

export const ConversionsBatchUpdateRequestSchema = t.Object(
  {
    conversions: t.Optional(
      t.Array(ConversionSchema, { description: 'The set of conversions to update.' }),
    ),
    encryptionInfo: t.Optional(EncryptionInfoSchema),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#conversionsBatchUpdateRequest".',
      }),
    ),
  },
  { description: 'Update Conversions Request.' },
)

export const ConversionsBatchUpdateResponseSchema = t.Object(
  {
    hasFailures: t.Optional(
      t.Boolean({ description: 'Indicates that some or all conversions failed to update.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#conversionsBatchUpdateResponse".',
      }),
    ),
    status: t.Optional(
      t.Array(ConversionStatusSchema, {
        description:
          'The update status of each conversion. Statuses are returned in the same order that conversions are updated.',
      }),
    ),
  },
  { description: 'Update Conversions Response.' },
)

export const CountriesListResponseSchema = t.Object(
  {
    countries: t.Optional(t.Array(CountrySchema, { description: 'Country collection.' })),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#countriesListResponse".',
      }),
    ),
  },
  { description: 'Country List Response' },
)

export const TargetWindowSchema = t.Object(
  {
    customHtml: t.Optional(t.String({ description: 'User-entered value.' })),
    targetWindowOption: t.Optional(
      t.UnionEnum(['NEW_WINDOW', 'CURRENT_WINDOW', 'CUSTOM'], {
        description:
          'Type of browser window for which the backup image of the flash creative can be displayed.',
        default: undefined,
      }),
    ),
  },
  { description: 'Target Window.' },
)

export const OffsetPositionSchema = t.Object(
  {
    left: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Offset distance from left side of an asset or a window.',
      }),
    ),
    top: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Offset distance from top side of an asset or a window.',
      }),
    ),
  },
  { description: 'Offset Position.' },
)

export const PopupWindowPropertiesSchema = t.Object(
  {
    dimension: t.Optional(SizeSchema),
    offset: t.Optional(OffsetPositionSchema),
    positionType: t.Optional(
      t.UnionEnum(['CENTER', 'COORDINATES'], {
        description: 'Popup window position either centered or at specific coordinate.',
        default: undefined,
      }),
    ),
    showAddressBar: t.Optional(
      t.Boolean({ description: 'Whether to display the browser address bar.' }),
    ),
    showMenuBar: t.Optional(t.Boolean({ description: 'Whether to display the browser menu bar.' })),
    showScrollBar: t.Optional(
      t.Boolean({ description: 'Whether to display the browser scroll bar.' }),
    ),
    showStatusBar: t.Optional(
      t.Boolean({ description: 'Whether to display the browser status bar.' }),
    ),
    showToolBar: t.Optional(t.Boolean({ description: 'Whether to display the browser tool bar.' })),
    title: t.Optional(t.String({ description: 'Title of popup window.' })),
  },
  { description: 'Popup Window Properties.' },
)

export const CreativeCustomEventSchema = t.Object(
  {
    advertiserCustomEventId: t.Optional(
      t.String({
        description:
          'Unique ID of this event used by Reporting and Data Transfer. This is a read-only field.',
      }),
    ),
    advertiserCustomEventName: t.Optional(
      t.String({ description: 'User-entered name for the event.' }),
    ),
    advertiserCustomEventType: t.Optional(
      t.UnionEnum(['ADVERTISER_EVENT_TIMER', 'ADVERTISER_EVENT_EXIT', 'ADVERTISER_EVENT_COUNTER'], {
        description: 'Type of the event. This is a read-only field.',
        default: undefined,
      }),
    ),
    artworkLabel: t.Optional(
      t.String({
        description:
          'Artwork label column, used to link events in Campaign Manager back to events in Studio. This is a required field and should not be modified after insertion.',
      }),
    ),
    artworkType: t.Optional(
      t.UnionEnum(
        ['ARTWORK_TYPE_FLASH', 'ARTWORK_TYPE_HTML5', 'ARTWORK_TYPE_MIXED', 'ARTWORK_TYPE_IMAGE'],
        {
          description: 'Artwork type used by the creative.This is a read-only field.',
          default: undefined,
        },
      ),
    ),
    exitClickThroughUrl: t.Optional(CreativeClickThroughUrlSchema),
    id: t.Optional(
      t.String({
        description:
          'ID of this event. This is a required field and should not be modified after insertion.',
      }),
    ),
    popupWindowProperties: t.Optional(PopupWindowPropertiesSchema),
    targetType: t.Optional(
      t.UnionEnum(['TARGET_BLANK', 'TARGET_TOP', 'TARGET_SELF', 'TARGET_PARENT', 'TARGET_POPUP'], {
        description: 'Target type used by the event.',
        default: undefined,
      }),
    ),
    videoReportingId: t.Optional(
      t.String({
        description:
          'Video reporting ID, used to differentiate multiple videos in a single creative. This is a read-only field.',
      }),
    ),
  },
  { description: 'Creative Custom Event.' },
)

export const RuleSchema = t.Object(
  {
    assetId: t.Optional(
      t.String({
        description:
          'A creativeAssets[].id. This should refer to one of the parent assets in this creative. This is a required field.',
      }),
    ),
    name: t.Optional(
      t.String({ description: 'A user-friendly name for this rule. This is a required field.' }),
    ),
    targetingTemplateId: t.Optional(
      t.String({
        description:
          'A targeting template ID. The targeting from the targeting template will be used to determine whether this asset should be served. This is a required field.',
      }),
    ),
  },
  {
    description:
      'A rule associates an asset with a targeting template for asset-level targeting. Applicable to INSTREAM_VIDEO creatives.',
  },
)

export const CreativeAssetSelectionSchema = t.Object(
  {
    defaultAssetId: t.Optional(
      t.String({
        description:
          'A creativeAssets[].id. This should refer to one of the parent assets in this creative, and will be served if none of the rules match. This is a required field.',
      }),
    ),
    rules: t.Optional(
      t.Array(RuleSchema, {
        description:
          'Rules determine which asset will be served to a viewer. Rules will be evaluated in the order in which they are stored in this list. This list must contain at least one rule. Applicable to INSTREAM_VIDEO creatives.',
      }),
    ),
  },
  {
    description:
      'Encapsulates the list of rules for asset selection and a default asset in case none of the rules match. Applicable to INSTREAM_VIDEO creatives.',
  },
)

export const CreativeAssetIdSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Name of the creative asset. This is a required field while inserting an asset. After insertion, this assetIdentifier is used to identify the uploaded asset. Characters in the name must be alphanumeric or one of the following: ".-_ ". Spaces are allowed.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['IMAGE', 'FLASH', 'VIDEO', 'HTML', 'HTML_IMAGE', 'AUDIO'], {
        description:
          'Type of asset to upload. This is a required field. FLASH and IMAGE are no longer supported for new uploads. All image assets should use HTML_IMAGE.',
        default: undefined,
      }),
    ),
  },
  { description: 'Creative Asset ID.' },
)

export const CreativeAssetSchema = t.Object(
  {
    actionScript3: t.Optional(
      t.Boolean({
        description:
          'Whether ActionScript3 is enabled for the flash asset. This is a read-only field. Applicable to the following creative type: FLASH_INPAGE. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
      }),
    ),
    active: t.Optional(
      t.Boolean({
        description:
          'Whether the video or audio asset is active. This is a read-only field for VPAID_NON_LINEAR_VIDEO assets. Applicable to the following creative types: INSTREAM_AUDIO, INSTREAM_VIDEO and all VPAID.',
      }),
    ),
    additionalSizes: t.Optional(
      t.Array(SizeSchema, {
        description:
          'Additional sizes associated with this creative asset. HTML5 asset generated by compatible software such as GWD will be able to support more sizes this creative asset can render.',
      }),
    ),
    alignment: t.Optional(
      t.UnionEnum(['ALIGNMENT_TOP', 'ALIGNMENT_RIGHT', 'ALIGNMENT_BOTTOM', 'ALIGNMENT_LEFT'], {
        description:
          'Possible alignments for an asset. This is a read-only field. Applicable to the following creative types: RICH_MEDIA_DISPLAY_MULTI_FLOATING_INTERSTITIAL .',
        default: undefined,
      }),
    ),
    artworkType: t.Optional(
      t.UnionEnum(
        ['ARTWORK_TYPE_FLASH', 'ARTWORK_TYPE_HTML5', 'ARTWORK_TYPE_MIXED', 'ARTWORK_TYPE_IMAGE'],
        {
          description:
            'Artwork type of rich media creative. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA.',
          default: undefined,
        },
      ),
    ),
    assetIdentifier: t.Optional(CreativeAssetIdSchema),
    audioBitRate: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Audio stream bit rate in kbps. This is a read-only field. Applicable to the following creative types: INSTREAM_AUDIO, INSTREAM_VIDEO and all VPAID.',
      }),
    ),
    audioSampleRate: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Audio sample bit rate in hertz. This is a read-only field. Applicable to the following creative types: INSTREAM_AUDIO, INSTREAM_VIDEO and all VPAID.',
      }),
    ),
    backupImageExit: t.Optional(CreativeCustomEventSchema),
    bitRate: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Detected bit-rate for audio or video asset. This is a read-only field. Applicable to the following creative types: INSTREAM_AUDIO, INSTREAM_VIDEO and all VPAID.',
      }),
    ),
    childAssetType: t.Optional(
      t.UnionEnum(
        [
          'CHILD_ASSET_TYPE_FLASH',
          'CHILD_ASSET_TYPE_VIDEO',
          'CHILD_ASSET_TYPE_IMAGE',
          'CHILD_ASSET_TYPE_DATA',
        ],
        {
          description:
            'Rich media child asset type. This is a read-only field. Applicable to the following creative types: all VPAID.',
          default: undefined,
        },
      ),
    ),
    collapsedSize: t.Optional(SizeSchema),
    companionCreativeIds: t.Optional(
      t.Array(t.String(), {
        description:
          'List of companion creatives assigned to an in-stream video creative asset. Acceptable values include IDs of existing flash and image creatives. Applicable to INSTREAM_VIDEO creative type with dynamicAssetSelection set to true.',
      }),
    ),
    customStartTimeValue: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Custom start time in seconds for making the asset visible. Applicable to the following creative types: all RICH_MEDIA. Value must be greater than or equal to 0.',
      }),
    ),
    detectedFeatures: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        {
          description:
            'List of feature dependencies for the creative asset that are detected by Campaign Manager. Feature dependencies are features that a browser must be able to support in order to render your HTML5 creative correctly. This is a read-only, auto-generated field. Applicable to the following creative types: HTML5_BANNER. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
        },
      ),
    ),
    displayType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Type of rich media asset. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA.',
          default: undefined,
        },
      ),
    ),
    duration: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Duration in seconds for which an asset will be displayed. Applicable to the following creative types: INSTREAM_AUDIO, INSTREAM_VIDEO and VPAID_LINEAR_VIDEO. Value must be greater than or equal to 1.',
      }),
    ),
    durationType: t.Optional(
      t.UnionEnum(
        ['ASSET_DURATION_TYPE_AUTO', 'ASSET_DURATION_TYPE_NONE', 'ASSET_DURATION_TYPE_CUSTOM'],
        {
          description:
            'Duration type for which an asset will be displayed. Applicable to the following creative types: all RICH_MEDIA.',
          default: undefined,
        },
      ),
    ),
    expandedDimension: t.Optional(SizeSchema),
    fileSize: t.Optional(
      t.String({
        description:
          'File size associated with this creative asset. This is a read-only field. Applicable to all but the following creative types: all REDIRECT and TRACKING_TEXT.',
      }),
    ),
    flashVersion: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Flash version of the asset. This is a read-only field. Applicable to the following creative types: FLASH_INPAGE, all RICH_MEDIA, and all VPAID. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
      }),
    ),
    frameRate: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Video frame rate for video asset in frames per second. This is a read-only field. Applicable to the following creative types: INSTREAM_VIDEO and all VPAID.',
      }),
    ),
    hideFlashObjects: t.Optional(
      t.Boolean({
        description:
          'Whether to hide Flash objects flag for an asset. Applicable to the following creative types: all RICH_MEDIA.',
      }),
    ),
    hideSelectionBoxes: t.Optional(
      t.Boolean({
        description:
          'Whether to hide selection boxes flag for an asset. Applicable to the following creative types: all RICH_MEDIA.',
      }),
    ),
    horizontallyLocked: t.Optional(
      t.Boolean({
        description:
          'Whether the asset is horizontally locked. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA.',
      }),
    ),
    id: t.Optional(
      t.String({
        description:
          'Numeric ID of this creative asset. This is a required field and should not be modified. Applicable to all but the following creative types: all REDIRECT and TRACKING_TEXT.',
      }),
    ),
    idDimensionValue: t.Optional(DimensionValueSchema),
    mediaDuration: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Detected duration for audio or video asset. This is a read-only field. Applicable to the following creative types: INSTREAM_AUDIO, INSTREAM_VIDEO and all VPAID.',
      }),
    ),
    mimeType: t.Optional(
      t.String({
        description:
          'Detected MIME type for audio or video asset. This is a read-only field. Applicable to the following creative types: INSTREAM_AUDIO, INSTREAM_VIDEO and all VPAID.',
      }),
    ),
    offset: t.Optional(OffsetPositionSchema),
    orientation: t.Optional(
      t.UnionEnum(['LANDSCAPE', 'PORTRAIT', 'SQUARE'], {
        description: 'Orientation of video asset. This is a read-only, auto-generated field.',
        default: undefined,
      }),
    ),
    originalBackup: t.Optional(
      t.Boolean({
        description:
          'Whether the backup asset is original or changed by the user in Campaign Manager. Applicable to the following creative types: all RICH_MEDIA.',
      }),
    ),
    politeLoad: t.Optional(
      t.Boolean({ description: 'Whether this asset is used as a polite load asset.' }),
    ),
    position: t.Optional(OffsetPositionSchema),
    positionLeftUnit: t.Optional(
      t.UnionEnum(['OFFSET_UNIT_PIXEL', 'OFFSET_UNIT_PERCENT', 'OFFSET_UNIT_PIXEL_FROM_CENTER'], {
        description:
          'Offset left unit for an asset. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA.',
        default: undefined,
      }),
    ),
    positionTopUnit: t.Optional(
      t.UnionEnum(['OFFSET_UNIT_PIXEL', 'OFFSET_UNIT_PERCENT', 'OFFSET_UNIT_PIXEL_FROM_CENTER'], {
        description:
          'Offset top unit for an asset. This is a read-only field if the asset displayType is ASSET_DISPLAY_TYPE_OVERLAY. Applicable to the following creative types: all RICH_MEDIA.',
        default: undefined,
      }),
    ),
    progressiveServingUrl: t.Optional(
      t.String({
        description:
          'Progressive URL for video asset. This is a read-only field. Applicable to the following creative types: INSTREAM_VIDEO and all VPAID.',
      }),
    ),
    pushdown: t.Optional(
      t.Boolean({
        description:
          'Whether the asset pushes down other content. Applicable to the following creative types: all RICH_MEDIA. Additionally, only applicable when the asset offsets are 0, the collapsedSize.width matches size.width, and the collapsedSize.height is less than size.height.',
      }),
    ),
    pushdownDuration: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Pushdown duration in seconds for an asset. Applicable to the following creative types: all RICH_MEDIA.Additionally, only applicable when the asset pushdown field is true, the offsets are 0, the collapsedSize.width matches size.width, and the collapsedSize.height is less than size.height. Acceptable values are 0 to 9.99, inclusive.',
      }),
    ),
    role: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Role of the asset in relation to creative. Applicable to all but the following creative types: all REDIRECT and TRACKING_TEXT. This is a required field. PRIMARY applies to DISPLAY, FLASH_INPAGE, HTML5_BANNER, IMAGE, DISPLAY_IMAGE_GALLERY, all RICH_MEDIA (which may contain multiple primary assets), and all VPAID creatives. BACKUP_IMAGE applies to FLASH_INPAGE, HTML5_BANNER, all RICH_MEDIA, and all VPAID creatives. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE. ADDITIONAL_IMAGE and ADDITIONAL_FLASH apply to FLASH_INPAGE creatives. OTHER refers to assets from sources other than Campaign Manager, such as Studio uploaded assets, applicable to all RICH_MEDIA and all VPAID creatives. PARENT_VIDEO refers to videos uploaded by the user in Campaign Manager and is applicable to INSTREAM_VIDEO and VPAID_LINEAR_VIDEO creatives. TRANSCODED_VIDEO refers to videos transcoded by Campaign Manager from PARENT_VIDEO assets and is applicable to INSTREAM_VIDEO and VPAID_LINEAR_VIDEO creatives. ALTERNATE_VIDEO refers to the Campaign Manager representation of child asset videos from Studio, and is applicable to VPAID_LINEAR_VIDEO creatives. These cannot be added or removed within Campaign Manager. For VPAID_LINEAR_VIDEO creatives, PARENT_VIDEO, TRANSCODED_VIDEO and ALTERNATE_VIDEO assets that are marked active serve as backup in case the VPAID creative cannot be served. Only PARENT_VIDEO assets can be added or removed for an INSTREAM_VIDEO or VPAID_LINEAR_VIDEO creative. PARENT_AUDIO refers to audios uploaded by the user in Campaign Manager and is applicable to INSTREAM_AUDIO creatives. TRANSCODED_AUDIO refers to audios transcoded by Campaign Manager from PARENT_AUDIO assets and is applicable to INSTREAM_AUDIO creatives. ',
          default: undefined,
        },
      ),
    ),
    size: t.Optional(SizeSchema),
    sslCompliant: t.Optional(
      t.Boolean({
        description:
          'Whether the asset is SSL-compliant. This is a read-only field. Applicable to all but the following creative types: all REDIRECT and TRACKING_TEXT.',
      }),
    ),
    startTimeType: t.Optional(
      t.UnionEnum(['ASSET_START_TIME_TYPE_NONE', 'ASSET_START_TIME_TYPE_CUSTOM'], {
        description:
          'Initial wait time type before making the asset visible. Applicable to the following creative types: all RICH_MEDIA.',
        default: undefined,
      }),
    ),
    streamingServingUrl: t.Optional(
      t.String({
        description:
          'Streaming URL for video asset. This is a read-only field. Applicable to the following creative types: INSTREAM_VIDEO and all VPAID.',
      }),
    ),
    transparency: t.Optional(
      t.Boolean({
        description:
          'Whether the asset is transparent. Applicable to the following creative types: all RICH_MEDIA. Additionally, only applicable to HTML5 assets.',
      }),
    ),
    verticallyLocked: t.Optional(
      t.Boolean({
        description:
          'Whether the asset is vertically locked. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA.',
      }),
    ),
    windowMode: t.Optional(
      t.UnionEnum(['OPAQUE', 'WINDOW', 'TRANSPARENT'], {
        description:
          'Window mode options for flash assets. Applicable to the following creative types: FLASH_INPAGE, RICH_MEDIA_DISPLAY_EXPANDING, RICH_MEDIA_IM_EXPAND, RICH_MEDIA_DISPLAY_BANNER, and RICH_MEDIA_INPAGE_FLOATING.',
        default: undefined,
      }),
    ),
    zIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'zIndex value of an asset. Applicable to the following creative types: all RICH_MEDIA.Additionally, only applicable to assets whose displayType is NOT one of the following types: ASSET_DISPLAY_TYPE_INPAGE or ASSET_DISPLAY_TYPE_OVERLAY. Acceptable values are -999999999 to 999999999, inclusive.',
      }),
    ),
    zipFilename: t.Optional(
      t.String({
        description:
          'File name of zip file. This is a read-only field. Applicable to the following creative types: HTML5_BANNER.',
      }),
    ),
    zipFilesize: t.Optional(
      t.String({
        description:
          'Size of zip file. This is a read-only field. Applicable to the following creative types: HTML5_BANNER.',
      }),
    ),
  },
  { description: 'Creative Asset.' },
)

export const CreativeFieldAssignmentSchema = t.Object(
  {
    creativeFieldId: t.Optional(t.String({ description: 'ID of the creative field.' })),
    creativeFieldValueId: t.Optional(t.String({ description: 'ID of the creative field value.' })),
  },
  { description: 'Creative Field Assignment.' },
)

export const FsCommandSchema = t.Object(
  {
    left: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Distance from the left of the browser.Applicable when positionOption is DISTANCE_FROM_TOP_LEFT_CORNER.',
      }),
    ),
    positionOption: t.Optional(
      t.UnionEnum(['CENTERED', 'DISTANCE_FROM_TOP_LEFT_CORNER'], {
        description: 'Position in the browser where the window will open.',
        default: undefined,
      }),
    ),
    top: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Distance from the top of the browser. Applicable when positionOption is DISTANCE_FROM_TOP_LEFT_CORNER.',
      }),
    ),
    windowHeight: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Height of the window.',
      }),
    ),
    windowWidth: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Width of the window.',
      }),
    ),
  },
  { description: 'FsCommand.' },
)

export const ObaIconSchema = t.Object(
  {
    iconClickThroughUrl: t.Optional(
      t.String({ description: 'URL to redirect to when an OBA icon is clicked.' }),
    ),
    iconClickTrackingUrl: t.Optional(
      t.String({ description: 'URL to track click when an OBA icon is clicked.' }),
    ),
    iconViewTrackingUrl: t.Optional(
      t.String({ description: 'URL to track view when an OBA icon is clicked.' }),
    ),
    program: t.Optional(
      t.String({
        description:
          'Identifies the industry initiative that the icon supports. For example, AdChoices.',
      }),
    ),
    resourceUrl: t.Optional(
      t.String({
        description:
          'OBA icon resource URL. Campaign Manager only supports image and JavaScript icons. Learn more',
      }),
    ),
    size: t.Optional(SizeSchema),
    xPosition: t.Optional(
      t.String({
        description: 'OBA icon x coordinate position. Accepted values are left or right.',
      }),
    ),
    yPosition: t.Optional(
      t.String({
        description: 'OBA icon y coordinate position. Accepted values are top or bottom.',
      }),
    ),
  },
  { description: 'Online Behavioral Advertiser icon.' },
)

export const VideoOffsetSchema = t.Object(
  {
    offsetPercentage: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Duration, as a percentage of video duration. Do not set when offsetSeconds is set. Acceptable values are 0 to 100, inclusive.',
      }),
    ),
    offsetSeconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Duration, in seconds. Do not set when offsetPercentage is set. Acceptable values are 0 to 86399, inclusive.',
      }),
    ),
  },
  { description: 'Video Offset' },
)

export const ThirdPartyTrackingUrlSchema = t.Object(
  {
    thirdPartyUrlType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'Third-party URL type for in-stream video and in-stream audio creatives.',
          default: undefined,
        },
      ),
    ),
    url: t.Optional(t.String({ description: 'URL for the specified third-party URL type.' })),
  },
  { description: 'Third-party Tracking URL.' },
)

export const UniversalAdIdSchema = t.Object(
  {
    registry: t.Optional(
      t.UnionEnum(['OTHER', 'AD_ID_OFFICIAL', 'CLEARCAST', 'DCM'], {
        description: 'Registry used for the Ad ID value.',
        default: undefined,
      }),
    ),
    value: t.Optional(
      t.String({
        description:
          'ID value for this creative. Only alphanumeric characters and the following symbols are valid: "_/\\-". Maximum length is 64 characters. Read only when registry is DCM.',
      }),
    ),
  },
  {
    description:
      'A Universal Ad ID as per the VAST 4.0 spec. Applicable to the following creative types: INSTREAM_AUDIO, INSTREAM_VIDEO and VPAID.',
  },
)

export const CreativeSchema = t.Object(
  {
    accountId: t.Optional(
      t.String({
        description:
          'Account ID of this creative. This field, if left unset, will be auto-generated for both insert and update operations. Applicable to all creative types.',
      }),
    ),
    active: t.Optional(
      t.Boolean({
        description: 'Whether the creative is active. Applicable to all creative types.',
      }),
    ),
    adParameters: t.Optional(
      t.String({
        description:
          'Ad parameters user for VPAID creative. This is a read-only field. Applicable to the following creative types: all VPAID.',
      }),
    ),
    adTagKeys: t.Optional(
      t.Array(t.String(), {
        description:
          'Keywords for a Rich Media creative. Keywords let you customize the creative settings of a Rich Media ad running on your site without having to contact the advertiser. You can use keywords to dynamically change the look or functionality of a creative. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
      }),
    ),
    additionalSizes: t.Optional(
      t.Array(SizeSchema, {
        description:
          'Additional sizes associated with a responsive creative. When inserting or updating a creative either the size ID field or size width and height fields can be used. Applicable to DISPLAY creatives when the primary asset type is HTML_IMAGE.',
      }),
    ),
    advertiserId: t.Optional(
      t.String({
        description:
          'Advertiser ID of this creative. This is a required field. Applicable to all creative types.',
      }),
    ),
    allowScriptAccess: t.Optional(
      t.Boolean({
        description:
          'Whether script access is allowed for this creative. This is a read-only and deprecated field which will automatically be set to true on update. Applicable to the following creative types: FLASH_INPAGE.',
      }),
    ),
    archived: t.Optional(
      t.Boolean({
        description: 'Whether the creative is archived. Applicable to all creative types.',
      }),
    ),
    artworkType: t.Optional(
      t.UnionEnum(
        ['ARTWORK_TYPE_FLASH', 'ARTWORK_TYPE_HTML5', 'ARTWORK_TYPE_MIXED', 'ARTWORK_TYPE_IMAGE'],
        {
          description:
            'Type of artwork used for the creative. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
          default: undefined,
        },
      ),
    ),
    authoringSource: t.Optional(
      t.UnionEnum(
        [
          'CREATIVE_AUTHORING_SOURCE_DCM',
          'CREATIVE_AUTHORING_SOURCE_DBM',
          'CREATIVE_AUTHORING_SOURCE_STUDIO',
          'CREATIVE_AUTHORING_SOURCE_GWD',
          'CREATIVE_AUTHORING_SOURCE_ACS',
        ],
        {
          description:
            'Source application where creative was authored. Presently, only DBM authored creatives will have this field set. Applicable to all creative types.',
          default: undefined,
        },
      ),
    ),
    authoringTool: t.Optional(
      t.UnionEnum(['NINJA', 'SWIFFY'], {
        description:
          'Authoring tool for HTML5 banner creatives. This is a read-only field. Applicable to the following creative types: HTML5_BANNER.',
        default: undefined,
      }),
    ),
    autoAdvanceImages: t.Optional(
      t.Boolean({
        description:
          'Whether images are automatically advanced for image gallery creatives. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY.',
      }),
    ),
    backgroundColor: t.Optional(
      t.String({
        description:
          'The 6-character HTML color code, beginning with #, for the background of the window area where the Flash file is displayed. Default is white. Applicable to the following creative types: FLASH_INPAGE.',
      }),
    ),
    backupImageClickThroughUrl: t.Optional(CreativeClickThroughUrlSchema),
    backupImageFeatures: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        {
          description:
            "List of feature dependencies that will cause a backup image to be served if the browser that serves the ad does not support them. Feature dependencies are features that a browser must be able to support in order to render your HTML5 creative asset correctly. This field is initially auto-generated to contain all features detected by Campaign Manager for all the assets of this creative and can then be modified by the client. To reset this field, copy over all the creativeAssets' detected features. Applicable to the following creative types: HTML5_BANNER. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.",
        },
      ),
    ),
    backupImageReportingLabel: t.Optional(
      t.String({
        description:
          'Reporting label used for HTML5 banner backup image. Applicable to the following creative types: DISPLAY when the primary asset type is not HTML_IMAGE.',
      }),
    ),
    backupImageTargetWindow: t.Optional(TargetWindowSchema),
    clickTags: t.Optional(
      t.Array(ClickTagSchema, {
        description:
          'Click tags of the creative. For DISPLAY, FLASH_INPAGE, and HTML5_BANNER creatives, this is a subset of detected click tags for the assets associated with this creative. After creating a flash asset, detected click tags will be returned in the creativeAssetMetadata. When inserting the creative, populate the creative clickTags field using the creativeAssetMetadata.clickTags field. For DISPLAY_IMAGE_GALLERY creatives, there should be exactly one entry in this list for each image creative asset. A click tag is matched with a corresponding creative asset by matching the clickTag.name field with the creativeAsset.assetIdentifier.name field. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, FLASH_INPAGE, HTML5_BANNER. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
      }),
    ),
    commercialId: t.Optional(
      t.String({
        description:
          'Industry standard ID assigned to creative for reach and frequency. Applicable to INSTREAM_VIDEO_REDIRECT creatives.',
      }),
    ),
    companionCreatives: t.Optional(
      t.Array(t.String(), {
        description:
          'List of companion creatives assigned to an in-Stream video creative. Acceptable values include IDs of existing flash and image creatives. Applicable to the following creative types: all VPAID, all INSTREAM_AUDIO and all INSTREAM_VIDEO with dynamicAssetSelection set to false.',
      }),
    ),
    compatibility: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'DISPLAY',
            'DISPLAY_INTERSTITIAL',
            'APP',
            'APP_INTERSTITIAL',
            'IN_STREAM_VIDEO',
            'IN_STREAM_AUDIO',
          ],
          { default: undefined },
        ),
        {
          description:
            'Compatibilities associated with this creative. This is a read-only field. DISPLAY and DISPLAY_INTERSTITIAL refer to rendering either on desktop or on mobile devices or in mobile apps for regular or interstitial ads, respectively. APP and APP_INTERSTITIAL are for rendering in mobile apps. Only pre-existing creatives may have these compatibilities since new creatives will either be assigned DISPLAY or DISPLAY_INTERSTITIAL instead. IN_STREAM_VIDEO refers to rendering in in-stream video ads developed with the VAST standard. IN_STREAM_AUDIO refers to rendering in in-stream audio ads developed with the VAST standard. Applicable to all creative types. Acceptable values are: - "APP" - "APP_INTERSTITIAL" - "IN_STREAM_VIDEO" - "IN_STREAM_AUDIO" - "DISPLAY" - "DISPLAY_INTERSTITIAL" ',
        },
      ),
    ),
    convertFlashToHtml5: t.Optional(
      t.Boolean({
        description:
          "Whether Flash assets associated with the creative need to be automatically converted to HTML5. This flag is enabled by default and users can choose to disable it if they don't want the system to generate and use HTML5 asset for this creative. Applicable to the following creative type: FLASH_INPAGE. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.",
      }),
    ),
    counterCustomEvents: t.Optional(
      t.Array(CreativeCustomEventSchema, {
        description:
          'List of counter events configured for the creative. For DISPLAY_IMAGE_GALLERY creatives, these are read-only and auto-generated from clickTags. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, all RICH_MEDIA, and all VPAID.',
      }),
    ),
    creativeAssetSelection: t.Optional(CreativeAssetSelectionSchema),
    creativeAssets: t.Optional(
      t.Array(CreativeAssetSchema, {
        description:
          'Assets associated with a creative. Applicable to all but the following creative types: INTERNAL_REDIRECT, INTERSTITIAL_INTERNAL_REDIRECT, and REDIRECT',
      }),
    ),
    creativeFieldAssignments: t.Optional(
      t.Array(CreativeFieldAssignmentSchema, {
        description:
          'Creative field assignments for this creative. Applicable to all creative types.',
      }),
    ),
    customKeyValues: t.Optional(
      t.Array(t.String(), {
        description:
          'Custom key-values for a Rich Media creative. Key-values let you customize the creative settings of a Rich Media ad running on your site without having to contact the advertiser. You can use key-values to dynamically change the look or functionality of a creative. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
      }),
    ),
    dynamicAssetSelection: t.Optional(
      t.Boolean({
        description:
          'Set this to true to enable the use of rules to target individual assets in this creative. When set to true creativeAssetSelection must be set. This also controls asset-level companions. When this is true, companion creatives should be assigned to creative assets. Learn more. Applicable to INSTREAM_VIDEO creatives.',
      }),
    ),
    exitCustomEvents: t.Optional(
      t.Array(CreativeCustomEventSchema, {
        description:
          'List of exit events configured for the creative. For DISPLAY and DISPLAY_IMAGE_GALLERY creatives, these are read-only and auto-generated from clickTags, For DISPLAY, an event is also created from the backupImageReportingLabel. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, all RICH_MEDIA, and all VPAID. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
      }),
    ),
    fsCommand: t.Optional(FsCommandSchema),
    htmlCode: t.Optional(
      t.String({
        description:
          'HTML code for the creative. This is a required field when applicable. This field is ignored if htmlCodeLocked is true. Applicable to the following creative types: all CUSTOM, FLASH_INPAGE, and HTML5_BANNER, and all RICH_MEDIA.',
      }),
    ),
    htmlCodeLocked: t.Optional(
      t.Boolean({
        description:
          'Whether HTML code is generated by Campaign Manager or manually entered. Set to true to ignore changes to htmlCode. Applicable to the following creative types: FLASH_INPAGE and HTML5_BANNER.',
      }),
    ),
    id: t.Optional(
      t.String({
        description:
          'ID of this creative. This is a read-only, auto-generated field. Applicable to all creative types.',
      }),
    ),
    idDimensionValue: t.Optional(DimensionValueSchema),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creative".',
      }),
    ),
    lastModifiedInfo: t.Optional(LastModifiedInfoSchema),
    latestTraffickedCreativeId: t.Optional(
      t.String({
        description:
          'Latest Studio trafficked creative ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
      }),
    ),
    mediaDescription: t.Optional(
      t.String({
        description:
          'Description of the audio or video ad. Applicable to the following creative types: all INSTREAM_VIDEO, INSTREAM_AUDIO, and all VPAID.',
      }),
    ),
    mediaDuration: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Creative audio or video duration in seconds. This is a read-only field. Applicable to the following creative types: INSTREAM_VIDEO, INSTREAM_AUDIO, all RICH_MEDIA, and all VPAID.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Name of the creative. This is a required field and must be less than 256 characters long. Applicable to all creative types.',
      }),
    ),
    obaIcon: t.Optional(ObaIconSchema),
    overrideCss: t.Optional(
      t.String({
        description:
          'Override CSS value for rich media creatives. Applicable to the following creative types: all RICH_MEDIA.',
      }),
    ),
    progressOffset: t.Optional(VideoOffsetSchema),
    redirectUrl: t.Optional(
      t.String({
        description:
          'URL of hosted image or hosted video or another ad tag. For INSTREAM_VIDEO_REDIRECT creatives this is the in-stream video redirect URL. The standard for a VAST (Video Ad Serving Template) ad response allows for a redirect link to another VAST 2.0 or 3.0 call. This is a required field when applicable. Applicable to the following creative types: DISPLAY_REDIRECT, INTERNAL_REDIRECT, INTERSTITIAL_INTERNAL_REDIRECT, and INSTREAM_VIDEO_REDIRECT',
      }),
    ),
    renderingId: t.Optional(
      t.String({
        description:
          'ID of current rendering version. This is a read-only field. Applicable to all creative types.',
      }),
    ),
    renderingIdDimensionValue: t.Optional(DimensionValueSchema),
    requiredFlashPluginVersion: t.Optional(
      t.String({
        description:
          'The minimum required Flash plugin version for this creative. For example, 11.2.202.235. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
      }),
    ),
    requiredFlashVersion: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The internal Flash version for this creative as calculated by Studio. This is a read-only field. Applicable to the following creative types: FLASH_INPAGE all RICH_MEDIA, and all VPAID. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
      }),
    ),
    size: t.Optional(SizeSchema),
    skipOffset: t.Optional(VideoOffsetSchema),
    skippable: t.Optional(
      t.Boolean({
        description:
          'Whether the user can choose to skip the creative. Applicable to the following creative types: all INSTREAM_VIDEO and all VPAID.',
      }),
    ),
    sslCompliant: t.Optional(
      t.Boolean({
        description:
          'Whether the creative is SSL-compliant. This is a read-only field. Applicable to all creative types.',
      }),
    ),
    sslOverride: t.Optional(
      t.Boolean({
        description:
          "Whether creative should be treated as SSL compliant even if the system scan shows it's not. Applicable to all creative types.",
      }),
    ),
    studioAdvertiserId: t.Optional(
      t.String({
        description:
          'Studio advertiser ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
      }),
    ),
    studioCreativeId: t.Optional(
      t.String({
        description:
          'Studio creative ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
      }),
    ),
    studioTraffickedCreativeId: t.Optional(
      t.String({
        description:
          'Studio trafficked creative ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
      }),
    ),
    subaccountId: t.Optional(
      t.String({
        description:
          'Subaccount ID of this creative. This field, if left unset, will be auto-generated for both insert and update operations. Applicable to all creative types.',
      }),
    ),
    thirdPartyBackupImageImpressionsUrl: t.Optional(
      t.String({
        description:
          'Third-party URL used to record backup image impressions. Applicable to the following creative types: all RICH_MEDIA.',
      }),
    ),
    thirdPartyRichMediaImpressionsUrl: t.Optional(
      t.String({
        description:
          'Third-party URL used to record rich media impressions. Applicable to the following creative types: all RICH_MEDIA.',
      }),
    ),
    thirdPartyUrls: t.Optional(
      t.Array(ThirdPartyTrackingUrlSchema, {
        description:
          'Third-party URLs for tracking in-stream creative events. Applicable to the following creative types: all INSTREAM_VIDEO, all INSTREAM_AUDIO, and all VPAID.',
      }),
    ),
    timerCustomEvents: t.Optional(
      t.Array(CreativeCustomEventSchema, {
        description:
          'List of timer events configured for the creative. For DISPLAY_IMAGE_GALLERY creatives, these are read-only and auto-generated from clickTags. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, all RICH_MEDIA, and all VPAID. Applicable to DISPLAY when the primary asset is not HTML_IMAGE.',
      }),
    ),
    totalFileSize: t.Optional(
      t.String({
        description:
          'Combined size of all creative assets. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Type of this creative. This is a required field. Applicable to all creative types. *Note:* FLASH_INPAGE, HTML5_BANNER, and IMAGE are only used for existing creatives. New creatives should use DISPLAY as a replacement for these types.',
          default: undefined,
        },
      ),
    ),
    universalAdId: t.Optional(UniversalAdIdSchema),
    version: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The version number helps you keep track of multiple versions of your creative in your reports. The version number will always be auto-generated during insert operations to start at 1. For tracking creatives the version cannot be incremented and will always remain at 1. For all other creative types the version can be incremented only by 1 during update operations. In addition, the version will be automatically incremented by 1 when undergoing Rich Media creative merging. Applicable to all creative types.',
      }),
    ),
  },
  { description: 'Contains properties of a Creative.' },
)

export const CreativeAssetMetadataSchema = t.Object(
  {
    assetIdentifier: t.Optional(CreativeAssetIdSchema),
    clickTags: t.Optional(
      t.Array(ClickTagSchema, {
        description:
          'List of detected click tags for assets. This is a read-only, auto-generated field. This field is empty for a rich media asset.',
      }),
    ),
    counterCustomEvents: t.Optional(
      t.Array(CreativeCustomEventSchema, {
        description:
          'List of counter events configured for the asset. This is a read-only, auto-generated field and only applicable to a rich media asset.',
      }),
    ),
    detectedFeatures: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        {
          description:
            'List of feature dependencies for the creative asset that are detected by Campaign Manager. Feature dependencies are features that a browser must be able to support in order to render your HTML5 creative correctly. This is a read-only, auto-generated field.',
        },
      ),
    ),
    exitCustomEvents: t.Optional(
      t.Array(CreativeCustomEventSchema, {
        description:
          'List of exit events configured for the asset. This is a read-only, auto-generated field and only applicable to a rich media asset.',
      }),
    ),
    id: t.Optional(
      t.String({
        description: 'Numeric ID of the asset. This is a read-only, auto-generated field.',
      }),
    ),
    idDimensionValue: t.Optional(DimensionValueSchema),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeAssetMetadata".',
      }),
    ),
    richMedia: t.Optional(
      t.Boolean({
        description:
          'True if the uploaded asset is a rich media asset. This is a read-only, auto-generated field.',
      }),
    ),
    timerCustomEvents: t.Optional(
      t.Array(CreativeCustomEventSchema, {
        description:
          'List of timer events configured for the asset. This is a read-only, auto-generated field and only applicable to a rich media asset.',
      }),
    ),
    warnedValidationRules: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        {
          description:
            'Rules validated during code generation that generated a warning. This is a read-only, auto-generated field. Possible values are: - "ADMOB_REFERENCED" - "ASSET_FORMAT_UNSUPPORTED_DCM" - "ASSET_INVALID" - "CLICK_TAG_HARD_CODED" - "CLICK_TAG_INVALID" - "CLICK_TAG_IN_GWD" - "CLICK_TAG_MISSING" - "CLICK_TAG_MORE_THAN_ONE" - "CLICK_TAG_NON_TOP_LEVEL" - "COMPONENT_UNSUPPORTED_DCM" - "ENABLER_UNSUPPORTED_METHOD_DCM" - "EXTERNAL_FILE_REFERENCED" - "FILE_DETAIL_EMPTY" - "FILE_TYPE_INVALID" - "GWD_PROPERTIES_INVALID" - "HTML5_FEATURE_UNSUPPORTED" - "LINKED_FILE_NOT_FOUND" - "MAX_FLASH_VERSION_11" - "MRAID_REFERENCED" - "NOT_SSL_COMPLIANT" - "ORPHANED_ASSET" - "PRIMARY_HTML_MISSING" - "SVG_INVALID" - "ZIP_INVALID" ',
        },
      ),
    ),
  },
  {
    description:
      'CreativeAssets contains properties of a creative asset file which will be uploaded or has already been uploaded. Refer to the creative sample code for how to upload assets and insert a creative.',
  },
)

export const CreativeFieldSchema = t.Object(
  {
    accountId: t.Optional(
      t.String({
        description:
          'Account ID of this creative field. This is a read-only field that can be left blank.',
      }),
    ),
    advertiserId: t.Optional(
      t.String({
        description: 'Advertiser ID of this creative field. This is a required field on insertion.',
      }),
    ),
    advertiserIdDimensionValue: t.Optional(DimensionValueSchema),
    id: t.Optional(
      t.String({
        description: 'ID of this creative field. This is a read-only, auto-generated field.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeField".',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Name of this creative field. This is a required field and must be less than 256 characters long and unique among creative fields of the same advertiser.',
      }),
    ),
    subaccountId: t.Optional(
      t.String({
        description:
          'Subaccount ID of this creative field. This is a read-only field that can be left blank.',
      }),
    ),
  },
  { description: 'Contains properties of a creative field.' },
)

export const CreativeFieldValueSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        description: 'ID of this creative field value. This is a read-only, auto-generated field.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeFieldValue".',
      }),
    ),
    value: t.Optional(
      t.String({
        description:
          'Value of this creative field value. It needs to be less than 256 characters in length and unique per creative field.',
      }),
    ),
  },
  { description: 'Contains properties of a creative field value.' },
)

export const CreativeFieldValuesListResponseSchema = t.Object(
  {
    creativeFieldValues: t.Optional(
      t.Array(CreativeFieldValueSchema, { description: 'Creative field value collection.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeFieldValuesListResponse".',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
  },
  { description: 'Creative Field Value List Response' },
)

export const CreativeFieldsListResponseSchema = t.Object(
  {
    creativeFields: t.Optional(
      t.Array(CreativeFieldSchema, { description: 'Creative field collection.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeFieldsListResponse".',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
  },
  { description: 'Creative Field List Response' },
)

export const CreativeGroupSchema = t.Object(
  {
    accountId: t.Optional(
      t.String({
        description:
          'Account ID of this creative group. This is a read-only field that can be left blank.',
      }),
    ),
    advertiserId: t.Optional(
      t.String({
        description: 'Advertiser ID of this creative group. This is a required field on insertion.',
      }),
    ),
    advertiserIdDimensionValue: t.Optional(DimensionValueSchema),
    groupNumber: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Subgroup of the creative group. Assign your creative groups to a subgroup in order to filter or manage them more easily. This field is required on insertion and is read-only after insertion. Acceptable values are 1 to 2, inclusive.',
      }),
    ),
    id: t.Optional(
      t.String({
        description: 'ID of this creative group. This is a read-only, auto-generated field.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeGroup".',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Name of this creative group. This is a required field and must be less than 256 characters long and unique among creative groups of the same advertiser.',
      }),
    ),
    subaccountId: t.Optional(
      t.String({
        description:
          'Subaccount ID of this creative group. This is a read-only field that can be left blank.',
      }),
    ),
  },
  { description: 'Contains properties of a creative group.' },
)

export const CreativeGroupsListResponseSchema = t.Object(
  {
    creativeGroups: t.Optional(
      t.Array(CreativeGroupSchema, { description: 'Creative group collection.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeGroupsListResponse".',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
  },
  { description: 'Creative Group List Response' },
)

export const CreativesListResponseSchema = t.Object(
  {
    creatives: t.Optional(t.Array(CreativeSchema, { description: 'Creative collection.' })),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativesListResponse".',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
  },
  { description: 'Creative List Response' },
)

export const CustomEventClickAnnotationSchema = t.Object(
  {
    gclid: t.Optional(
      t.String({
        description:
          'The Google click ID. Use this field to annotate the click associated with the gclid.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEventClickAnnotation".',
      }),
    ),
  },
  { description: 'Annotate a click event.' },
)

export const CustomEventImpressionAnnotationSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEventImpressionAnnotation".',
      }),
    ),
    pathImpressionId: t.Optional(
      t.String({
        description:
          'The path impression ID. Use this field to annotate the impression associated with the pathImpressionId.',
      }),
    ),
  },
  { description: 'Annotate an impression.' },
)

export const CustomVariableSchema = t.Object(
  {
    index: t.Optional(t.String({ description: 'The index of the custom variable.' })),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customVariable".',
      }),
    ),
    value: t.Optional(
      t.String({
        description:
          'The value of the custom variable. The length of string must not exceed 50 characters.',
      }),
    ),
  },
  { description: 'Custom variable.' },
)

export const DV3IdsSchema = t.Object(
  {
    dvCampaignId: t.Optional(t.String({ description: 'Campaign ID for DV360.' })),
    dvCreativeId: t.Optional(t.String({ description: 'Creative ID for DV360.' })),
    dvInsertionOrderId: t.Optional(t.String({ description: 'Insertion Order ID for DV360.' })),
    dvLineItemId: t.Optional(t.String({ description: 'Line Item ID for DV360.' })),
    dvSiteId: t.Optional(t.String({ description: 'Site ID for DV360.' })),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#dV3Ids".',
      }),
    ),
  },
  { description: 'DV360 IDs related to the custom event.' },
)

export const CustomEventInsertSchema = t.Object(
  {
    cmDimensions: t.Optional(CampaignManagerIdsSchema),
    dv3Dimensions: t.Optional(DV3IdsSchema),
    insertEventType: t.Optional(
      t.UnionEnum(['UNKNOWN', 'IMPRESSION', 'CLICK'], {
        description: 'The type of event to insert.',
        default: undefined,
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEventInsert".',
      }),
    ),
    matchId: t.Optional(
      t.String({
        description:
          'The match ID field. A match ID is your own first-party identifier that has been synced with Google using the match ID feature in Floodlight. This field is mutually exclusive with mobileDeviceId, and at least one of the two fields is required.',
      }),
    ),
    mobileDeviceId: t.Optional(
      t.String({
        description:
          'The mobile device ID. This field is mutually exclusive with matchId, and at least one of the two fields is required.',
      }),
    ),
  },
  { description: 'Custom event to be inserted.' },
)

export const CustomEventSchema = t.Object(
  {
    annotateClickEvent: t.Optional(CustomEventClickAnnotationSchema),
    annotateImpressionEvent: t.Optional(CustomEventImpressionAnnotationSchema),
    customVariables: t.Optional(
      t.Array(CustomVariableSchema, { description: 'Custom variables associated with the event.' }),
    ),
    eventType: t.Optional(
      t.UnionEnum(['UNKNOWN', 'INSERT', 'ANNOTATE'], {
        description:
          'The type of event. If INSERT, the fields in insertEvent need to be populated. If ANNOTATE, the fields in either annotateClickEvent or annotateImpressionEvent need to be populated.',
        default: undefined,
      }),
    ),
    floodlightConfigurationId: t.Optional(
      t.String({
        description:
          'Floodlight configuration ID of the advertiser the event is linked to. This is a required field.',
      }),
    ),
    insertEvent: t.Optional(CustomEventInsertSchema),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEvent".',
      }),
    ),
    ordinal: t.Optional(
      t.String({ description: 'The ordinal of this custom event. This is a required field.' }),
    ),
    timestampMicros: t.Optional(
      t.String({
        description:
          'The timestamp of this custom event, in Unix epoch micros. This is a required field.',
      }),
    ),
  },
  {
    description:
      'Experimental feature (no support provided) A custom event represents a third party impression, a third party click, an annotation on a first party impression, or an annotation on a first party click.',
  },
)

export const CustomEventErrorSchema = t.Object(
  {
    code: t.Optional(
      t.UnionEnum(['UNKNOWN', 'INVALID_ARGUMENT', 'INTERNAL', 'PERMISSION_DENIED', 'NOT_FOUND'], {
        description: 'The error code.',
        default: undefined,
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEventError".',
      }),
    ),
    message: t.Optional(t.String({ description: 'A description of the error.' })),
  },
  { description: 'The error code and description for a custom event that failed to insert.' },
)

export const CustomEventStatusSchema = t.Object(
  {
    customEvent: t.Optional(CustomEventSchema),
    errors: t.Optional(
      t.Array(CustomEventErrorSchema, {
        description: 'A list of errors related to this custom event.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEventStatus".',
      }),
    ),
  },
  { description: 'The original custom event that was inserted and whether there were any errors.' },
)

export const CustomEventsBatchInsertRequestSchema = t.Object(
  {
    customEvents: t.Optional(
      t.Array(CustomEventSchema, { description: 'The set of custom events to insert.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEventsBatchInsertRequest".',
      }),
    ),
  },
  { description: 'Insert Custom Events Request.' },
)

export const CustomEventsBatchInsertResponseSchema = t.Object(
  {
    hasFailures: t.Optional(
      t.Boolean({ description: 'Indicates that some or all custom events failed to insert.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEventsBatchInsertResponse".',
      }),
    ),
    status: t.Optional(
      t.Array(CustomEventStatusSchema, {
        description:
          'The insert status of each custom event. Statuses are returned in the same order that conversions are inserted.',
      }),
    ),
  },
  { description: 'Insert Custom Events Response.' },
)

export const CustomRichMediaEventsSchema = t.Object(
  {
    filteredEventIds: t.Optional(
      t.Array(DimensionValueSchema, {
        description:
          'List of custom rich media event IDs. Dimension values must be all of type dfa:richMediaEventTypeIdAndName.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'The kind of resource this is, in this case dfareporting#customRichMediaEvents.',
      }),
    ),
  },
  { description: 'Represents a Custom Rich Media Events group.' },
)

export const CustomViewabilityMetricConfigurationSchema = t.Object(
  {
    audible: t.Optional(
      t.Boolean({ description: 'Whether the video must be audible to count an impression.' }),
    ),
    timeMillis: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The time in milliseconds the video must play for the Custom Viewability Metric to count an impression. If both this and timePercent are specified, the earlier of the two will be used.',
      }),
    ),
    timePercent: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The percentage of video that must play for the Custom Viewability Metric to count an impression. If both this and timeMillis are specified, the earlier of the two will be used.',
      }),
    ),
    viewabilityPercent: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The percentage of video that must be on screen for the Custom Viewability Metric to count an impression.',
      }),
    ),
  },
  {
    description:
      'The attributes, like playtime and percent onscreen, that define the Custom Viewability Metric.',
  },
)

export const CustomViewabilityMetricSchema = t.Object(
  {
    configuration: t.Optional(CustomViewabilityMetricConfigurationSchema),
    id: t.Optional(t.String({ description: 'ID of the custom viewability metric.' })),
    name: t.Optional(t.String({ description: 'Name of the custom viewability metric.' })),
  },
  { description: 'Custom Viewability Metric' },
)

export const DateRangeSchema = t.Object(
  {
    endDate: t.Optional(t.Date()),
    kind: t.Optional(
      t.String({
        description: 'The kind of resource this is, in this case dfareporting#dateRange.',
      }),
    ),
    relativeDateRange: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'The date range relative to the date of when the report is run.',
          default: undefined,
        },
      ),
    ),
    startDate: t.Optional(t.Date()),
  },
  { description: 'Represents a date range.' },
)

export const DfpSettingsSchema = t.Object(
  {
    dfpNetworkCode: t.Optional(
      t.String({ description: 'Ad Manager network code for this directory site.' }),
    ),
    dfpNetworkName: t.Optional(
      t.String({ description: 'Ad Manager network name for this directory site.' }),
    ),
    programmaticPlacementAccepted: t.Optional(
      t.Boolean({ description: 'Whether this directory site accepts programmatic placements.' }),
    ),
    pubPaidPlacementAccepted: t.Optional(
      t.Boolean({ description: 'Whether this directory site accepts publisher-paid tags.' }),
    ),
    publisherPortalOnly: t.Optional(
      t.Boolean({
        description: 'Whether this directory site is available only via Publisher Portal.',
      }),
    ),
  },
  { description: 'Google Ad Manager Settings' },
)

export const DimensionFilterSchema = t.Object(
  {
    dimensionName: t.Optional(t.String({ description: 'The name of the dimension to filter.' })),
    kind: t.Optional(
      t.String({
        description: 'The kind of resource this is, in this case dfareporting#dimensionFilter.',
      }),
    ),
    value: t.Optional(t.String({ description: 'The value of the dimension to filter.' })),
  },
  { description: 'Represents a dimension filter.' },
)

export const DimensionValueListSchema = t.Object(
  {
    etag: t.Optional(t.String({ description: 'The eTag of this response for caching purposes.' })),
    items: t.Optional(
      t.Array(DimensionValueSchema, {
        description: 'The dimension values returned in this response.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description: 'The kind of list this is, in this case dfareporting#dimensionValueList.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Continuation token used to page through dimension values. To retrieve the next page of results, set the next request\'s "pageToken" to the value of this field. The page token is only valid for a limited amount of time and should not be persisted.',
      }),
    ),
  },
  { description: 'Represents the list of DimensionValue resources.' },
)

export const DimensionValueRequestSchema = t.Object(
  {
    dimensionName: t.Optional(
      t.String({ description: 'The name of the dimension for which values should be requested.' }),
    ),
    endDate: t.Optional(t.Date()),
    filters: t.Optional(
      t.Array(DimensionFilterSchema, {
        description: 'The list of filters by which to filter values. The filters are ANDed.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'The kind of request this is, in this case dfareporting#dimensionValueRequest .',
      }),
    ),
    startDate: t.Optional(t.Date()),
  },
  { description: 'Represents a DimensionValuesRequest.' },
)

export const DirectorySiteSettingsSchema = t.Object(
  {
    activeViewOptOut: t.Optional(
      t.Boolean({ description: 'Whether this directory site has disabled active view creatives.' }),
    ),
    dfpSettings: t.Optional(DfpSettingsSchema),
    instreamVideoPlacementAccepted: t.Optional(
      t.Boolean({ description: 'Whether this site accepts in-stream video ads.' }),
    ),
    interstitialPlacementAccepted: t.Optional(
      t.Boolean({ description: 'Whether this site accepts interstitial ads.' }),
    ),
  },
  { description: 'Directory Site Settings' },
)

export const DirectorySiteSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        description: 'ID of this directory site. This is a read-only, auto-generated field.',
      }),
    ),
    idDimensionValue: t.Optional(DimensionValueSchema),
    inpageTagFormats: t.Optional(
      t.Array(
        t.UnionEnum(
          ['STANDARD', 'IFRAME_JAVASCRIPT_INPAGE', 'INTERNAL_REDIRECT_INPAGE', 'JAVASCRIPT_INPAGE'],
          { default: undefined },
        ),
        {
          description:
            'Tag types for regular placements. Acceptable values are: - "STANDARD" - "IFRAME_JAVASCRIPT_INPAGE" - "INTERNAL_REDIRECT_INPAGE" - "JAVASCRIPT_INPAGE" ',
        },
      ),
    ),
    interstitialTagFormats: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'IFRAME_JAVASCRIPT_INTERSTITIAL',
            'INTERNAL_REDIRECT_INTERSTITIAL',
            'JAVASCRIPT_INTERSTITIAL',
          ],
          { default: undefined },
        ),
        {
          description:
            'Tag types for interstitial placements. Acceptable values are: - "IFRAME_JAVASCRIPT_INTERSTITIAL" - "INTERNAL_REDIRECT_INTERSTITIAL" - "JAVASCRIPT_INTERSTITIAL" ',
        },
      ),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#directorySite".',
      }),
    ),
    name: t.Optional(t.String({ description: 'Name of this directory site.' })),
    settings: t.Optional(DirectorySiteSettingsSchema),
    url: t.Optional(t.String({ description: 'URL of this directory site.' })),
  },
  {
    description:
      'DirectorySites contains properties of a website from the Site Directory. Sites need to be added to an account via the Sites resource before they can be assigned to a placement.',
  },
)

export const DirectorySitesListResponseSchema = t.Object(
  {
    directorySites: t.Optional(
      t.Array(DirectorySiteSchema, { description: 'Directory site collection.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#directorySitesListResponse".',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
  },
  { description: 'Directory Site List Response' },
)

export const DynamicTargetingKeySchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#dynamicTargetingKey".',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Name of this dynamic targeting key. This is a required field. Must be less than 256 characters long and cannot contain commas. All characters are converted to lowercase.',
      }),
    ),
    objectId: t.Optional(
      t.String({
        description: 'ID of the object of this dynamic targeting key. This is a required field.',
      }),
    ),
    objectType: t.Optional(
      t.UnionEnum(['OBJECT_ADVERTISER', 'OBJECT_AD', 'OBJECT_CREATIVE', 'OBJECT_PLACEMENT'], {
        description: 'Type of the object of this dynamic targeting key. This is a required field.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Contains properties of a dynamic targeting key. Dynamic targeting keys are unique, user-friendly labels, created at the advertiser level in DCM, that can be assigned to ads, creatives, and placements and used for targeting with Studio dynamic creatives. Use these labels instead of numeric Campaign Manager IDs (such as placement IDs) to save time and avoid errors in your dynamic feeds.',
  },
)

export const DynamicTargetingKeysListResponseSchema = t.Object(
  {
    dynamicTargetingKeys: t.Optional(
      t.Array(DynamicTargetingKeySchema, { description: 'Dynamic targeting key collection.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#dynamicTargetingKeysListResponse".',
      }),
    ),
  },
  { description: 'Dynamic Targeting Key List Response' },
)

export const EventTagSchema = t.Object(
  {
    accountId: t.Optional(
      t.String({
        description:
          'Account ID of this event tag. This is a read-only field that can be left blank.',
      }),
    ),
    advertiserId: t.Optional(
      t.String({
        description:
          'Advertiser ID of this event tag. This field or the campaignId field is required on insertion.',
      }),
    ),
    advertiserIdDimensionValue: t.Optional(DimensionValueSchema),
    campaignId: t.Optional(
      t.String({
        description:
          'Campaign ID of this event tag. This field or the advertiserId field is required on insertion.',
      }),
    ),
    campaignIdDimensionValue: t.Optional(DimensionValueSchema),
    enabledByDefault: t.Optional(
      t.Boolean({
        description:
          "Whether this event tag should be automatically enabled for all of the advertiser's campaigns and ads.",
      }),
    ),
    excludeFromAdxRequests: t.Optional(
      t.Boolean({
        description:
          'Whether to remove this event tag from ads that are trafficked through Display & Video 360 to Ad Exchange. This may be useful if the event tag uses a pixel that is unapproved for Ad Exchange bids on one or more networks, such as the Google Display Network.',
      }),
    ),
    id: t.Optional(
      t.String({ description: 'ID of this event tag. This is a read-only, auto-generated field.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#eventTag".',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Name of this event tag. This is a required field and must be less than 256 characters long.',
      }),
    ),
    siteFilterType: t.Optional(
      t.UnionEnum(['WHITELIST', 'BLACKLIST'], {
        description:
          'Site filter type for this event tag. If no type is specified then the event tag will be applied to all sites.',
        default: undefined,
      }),
    ),
    siteIds: t.Optional(
      t.Array(t.String(), {
        description:
          'Filter list of site IDs associated with this event tag. The siteFilterType determines whether this is a allowlist or blocklist filter.',
      }),
    ),
    sslCompliant: t.Optional(
      t.Boolean({
        description: 'Whether this tag is SSL-compliant or not. This is a read-only field.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['ENABLED', 'DISABLED'], {
        description:
          'Status of this event tag. Must be ENABLED for this event tag to fire. This is a required field.',
        default: undefined,
      }),
    ),
    subaccountId: t.Optional(
      t.String({
        description:
          'Subaccount ID of this event tag. This is a read-only field that can be left blank.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'IMPRESSION_IMAGE_EVENT_TAG',
          'IMPRESSION_JAVASCRIPT_EVENT_TAG',
          'CLICK_THROUGH_EVENT_TAG',
        ],
        {
          description:
            'Event tag type. Can be used to specify whether to use a third-party pixel, a third-party JavaScript URL, or a third-party click-through URL for either impression or click tracking. This is a required field.',
          default: undefined,
        },
      ),
    ),
    url: t.Optional(
      t.String({
        description:
          'Payload URL for this event tag. The URL on a click-through event tag should have a landing page URL appended to the end of it. This field is required on insertion.',
      }),
    ),
    urlEscapeLevels: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of times the landing page URL should be URL-escaped before being appended to the click-through event tag URL. Only applies to click-through event tags as specified by the event tag type.',
      }),
    ),
  },
  { description: 'Contains properties of an event tag.' },
)

export const EventTagsListResponseSchema = t.Object(
  {
    eventTags: t.Optional(t.Array(EventTagSchema, { description: 'Event tag collection.' })),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#eventTagsListResponse".',
      }),
    ),
  },
  { description: 'Event Tag List Response' },
)

export const FileSchema = t.Object(
  {
    dateRange: t.Optional(DateRangeSchema),
    etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
    fileName: t.Optional(t.String({ description: 'The filename of the file.' })),
    format: t.Optional(
      t.UnionEnum(['CSV', 'EXCEL'], {
        description: 'The output format of the report. Only available once the file is available.',
        default: undefined,
      }),
    ),
    id: t.Optional(t.String({ description: 'The unique ID of this report file.' })),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#file".',
      }),
    ),
    lastModifiedTime: t.Optional(
      t.String({
        description: 'The timestamp in milliseconds since epoch when this file was last modified.',
      }),
    ),
    reportId: t.Optional(
      t.String({ description: 'The ID of the report this file was generated from.' }),
    ),
    status: t.Optional(
      t.UnionEnum(['PROCESSING', 'REPORT_AVAILABLE', 'FAILED', 'CANCELLED'], {
        description: 'The status of the report file.',
        default: undefined,
      }),
    ),
    urls: t.Optional(
      t.Object(
        {
          apiUrl: t.Optional(
            t.String({ description: 'The URL for downloading the report data through the API.' }),
          ),
          browserUrl: t.Optional(
            t.String({ description: 'The URL for downloading the report data through a browser.' }),
          ),
        },
        { description: 'The URLs where the completed report file can be downloaded.' },
      ),
    ),
  },
  {
    description:
      'Represents a File resource. A file contains the metadata for a report run. It shows the status of the run and holds the URLs to the generated report data if the run is finished and the status is "REPORT_AVAILABLE".',
  },
)

export const FileListSchema = t.Object(
  {
    etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
    items: t.Optional(t.Array(FileSchema, { description: 'The files returned in this response.' })),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#fileList".',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Continuation token used to page through files. To retrieve the next page of results, set the next request\'s "pageToken" to the value of this field. The page token is only valid for a limited amount of time and should not be persisted.',
      }),
    ),
  },
  { description: 'List of files for a report.' },
)

export const FlightSchema = t.Object(
  {
    endDate: t.Optional(t.Date()),
    rateOrCost: t.Optional(t.String({ description: 'Rate or cost of this flight.' })),
    startDate: t.Optional(t.Date()),
    units: t.Optional(t.String({ description: 'Units of this flight.' })),
  },
  { description: 'Flight' },
)

export const FloodlightActivitiesGenerateTagResponseSchema = t.Object(
  {
    floodlightActivityTag: t.Optional(
      t.String({
        description:
          'Generated tag for this Floodlight activity. For global site tags, this is the event snippet.',
      }),
    ),
    globalSiteTagGlobalSnippet: t.Optional(
      t.String({
        description:
          'The global snippet section of a global site tag. The global site tag sets new cookies on your domain, which will store a unique identifier for a user or the ad click that brought the user to your site. Learn more.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightActivitiesGenerateTagResponse".',
      }),
    ),
  },
  { description: 'Floodlight Activity GenerateTag Response' },
)

export const FloodlightActivityDynamicTagSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        description: 'ID of this dynamic tag. This is a read-only, auto-generated field.',
      }),
    ),
    name: t.Optional(t.String({ description: 'Name of this tag.' })),
    tag: t.Optional(t.String({ description: 'Tag code.' })),
  },
  { description: 'Dynamic Tag' },
)

export const FloodlightActivityPublisherDynamicTagSchema = t.Object(
  {
    clickThrough: t.Optional(
      t.Boolean({ description: 'Whether this tag is applicable only for click-throughs.' }),
    ),
    directorySiteId: t.Optional(
      t.String({
        description:
          'Directory site ID of this dynamic tag. This is a write-only field that can be used as an alternative to the siteId field. When this resource is retrieved, only the siteId field will be populated.',
      }),
    ),
    dynamicTag: t.Optional(FloodlightActivityDynamicTagSchema),
    siteId: t.Optional(t.String({ description: 'Site ID of this dynamic tag.' })),
    siteIdDimensionValue: t.Optional(DimensionValueSchema),
    viewThrough: t.Optional(
      t.Boolean({ description: 'Whether this tag is applicable only for view-throughs.' }),
    ),
  },
  { description: 'Publisher Dynamic Tag' },
)

export const FloodlightActivitySchema = t.Object(
  {
    accountId: t.Optional(
      t.String({
        description:
          'Account ID of this floodlight activity. This is a read-only field that can be left blank.',
      }),
    ),
    advertiserId: t.Optional(
      t.String({
        description:
          "Advertiser ID of this floodlight activity. If this field is left blank, the value will be copied over either from the activity group's advertiser or the existing activity's advertiser.",
      }),
    ),
    advertiserIdDimensionValue: t.Optional(DimensionValueSchema),
    attributionEnabled: t.Optional(
      t.Boolean({ description: 'Whether the activity is enabled for attribution.' }),
    ),
    cacheBustingType: t.Optional(
      t.UnionEnum(['JAVASCRIPT', 'ACTIVE_SERVER_PAGE', 'JSP', 'PHP', 'COLD_FUSION'], {
        description:
          'Code type used for cache busting in the generated tag. Applicable only when floodlightActivityGroupType is COUNTER and countingMethod is STANDARD_COUNTING or UNIQUE_COUNTING.',
        default: undefined,
      }),
    ),
    countingMethod: t.Optional(
      t.UnionEnum(
        [
          'STANDARD_COUNTING',
          'UNIQUE_COUNTING',
          'SESSION_COUNTING',
          'TRANSACTIONS_COUNTING',
          'ITEMS_SOLD_COUNTING',
        ],
        {
          description:
            'Counting method for conversions for this floodlight activity. This is a required field.',
          default: undefined,
        },
      ),
    ),
    defaultTags: t.Optional(
      t.Array(FloodlightActivityDynamicTagSchema, { description: 'Dynamic floodlight tags.' }),
    ),
    expectedUrl: t.Optional(
      t.String({
        description:
          'URL where this tag will be deployed. If specified, must be less than 256 characters long.',
      }),
    ),
    floodlightActivityGroupId: t.Optional(
      t.String({
        description:
          'Floodlight activity group ID of this floodlight activity. This is a required field.',
      }),
    ),
    floodlightActivityGroupName: t.Optional(
      t.String({
        description: 'Name of the associated floodlight activity group. This is a read-only field.',
      }),
    ),
    floodlightActivityGroupTagString: t.Optional(
      t.String({
        description:
          'Tag string of the associated floodlight activity group. This is a read-only field.',
      }),
    ),
    floodlightActivityGroupType: t.Optional(
      t.UnionEnum(['COUNTER', 'SALE'], {
        description: 'Type of the associated floodlight activity group. This is a read-only field.',
        default: undefined,
      }),
    ),
    floodlightConfigurationId: t.Optional(
      t.String({
        description:
          "Floodlight configuration ID of this floodlight activity. If this field is left blank, the value will be copied over either from the activity group's floodlight configuration or from the existing activity's floodlight configuration.",
      }),
    ),
    floodlightConfigurationIdDimensionValue: t.Optional(DimensionValueSchema),
    floodlightTagType: t.Optional(
      t.UnionEnum(['IFRAME', 'IMAGE', 'GLOBAL_SITE_TAG'], {
        description:
          'The type of Floodlight tag this activity will generate. This is a required field.',
        default: undefined,
      }),
    ),
    id: t.Optional(
      t.String({
        description: 'ID of this floodlight activity. This is a read-only, auto-generated field.',
      }),
    ),
    idDimensionValue: t.Optional(DimensionValueSchema),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightActivity".',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Name of this floodlight activity. This is a required field. Must be less than 129 characters long and cannot contain quotes.',
      }),
    ),
    notes: t.Optional(
      t.String({ description: 'General notes or implementation instructions for the tag.' }),
    ),
    publisherTags: t.Optional(
      t.Array(FloodlightActivityPublisherDynamicTagSchema, {
        description: 'Publisher dynamic floodlight tags.',
      }),
    ),
    secure: t.Optional(t.Boolean({ description: 'Whether this tag should use SSL.' })),
    sslCompliant: t.Optional(
      t.Boolean({
        description:
          'Whether the floodlight activity is SSL-compliant. This is a read-only field, its value detected by the system from the floodlight tags.',
      }),
    ),
    sslRequired: t.Optional(
      t.Boolean({ description: 'Whether this floodlight activity must be SSL-compliant.' }),
    ),
    status: t.Optional(
      t.UnionEnum(['ACTIVE', 'ARCHIVED_AND_DISABLED', 'ARCHIVED', 'DISABLED_POLICY'], {
        description:
          'The status of the activity. This can only be set to ACTIVE or ARCHIVED_AND_DISABLED. The ARCHIVED status is no longer supported and cannot be set for Floodlight activities. The DISABLED_POLICY status indicates that a Floodlight activity is violating Google policy. Contact your account manager for more information.',
        default: undefined,
      }),
    ),
    subaccountId: t.Optional(
      t.String({
        description:
          'Subaccount ID of this floodlight activity. This is a read-only field that can be left blank.',
      }),
    ),
    tagFormat: t.Optional(
      t.UnionEnum(['HTML', 'XHTML'], {
        description:
          'Tag format type for the floodlight activity. If left blank, the tag format will default to HTML.',
        default: undefined,
      }),
    ),
    tagString: t.Optional(
      t.String({
        description:
          'Value of the cat= parameter in the floodlight tag, which the ad servers use to identify the activity. This is optional: if empty, a new tag string will be generated for you. This string must be 1 to 8 characters long, with valid characters being a-z0-9[ _ ]. This tag string must also be unique among activities of the same activity group. This field is read-only after insertion.',
      }),
    ),
    userDefinedVariableTypes: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        {
          description:
            'List of the user-defined variables used by this conversion tag. These map to the "u[1-100]=" in the tags. Each of these can have a user defined type. Acceptable values are U1 to U100, inclusive. ',
        },
      ),
    ),
  },
  { description: 'Contains properties of a Floodlight activity.' },
)

export const FloodlightActivitiesListResponseSchema = t.Object(
  {
    floodlightActivities: t.Optional(
      t.Array(FloodlightActivitySchema, { description: 'Floodlight activity collection.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightActivitiesListResponse".',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
  },
  { description: 'Floodlight Activity List Response' },
)

export const FloodlightActivityGroupSchema = t.Object(
  {
    accountId: t.Optional(
      t.String({
        description:
          'Account ID of this floodlight activity group. This is a read-only field that can be left blank.',
      }),
    ),
    advertiserId: t.Optional(
      t.String({
        description:
          "Advertiser ID of this floodlight activity group. If this field is left blank, the value will be copied over either from the floodlight configuration's advertiser or from the existing activity group's advertiser.",
      }),
    ),
    advertiserIdDimensionValue: t.Optional(DimensionValueSchema),
    floodlightConfigurationId: t.Optional(
      t.String({
        description:
          'Floodlight configuration ID of this floodlight activity group. This is a required field.',
      }),
    ),
    floodlightConfigurationIdDimensionValue: t.Optional(DimensionValueSchema),
    id: t.Optional(
      t.String({
        description:
          'ID of this floodlight activity group. This is a read-only, auto-generated field.',
      }),
    ),
    idDimensionValue: t.Optional(DimensionValueSchema),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightActivityGroup".',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Name of this floodlight activity group. This is a required field. Must be less than 65 characters long and cannot contain quotes.',
      }),
    ),
    subaccountId: t.Optional(
      t.String({
        description:
          'Subaccount ID of this floodlight activity group. This is a read-only field that can be left blank.',
      }),
    ),
    tagString: t.Optional(
      t.String({
        description:
          'Value of the type= parameter in the floodlight tag, which the ad servers use to identify the activity group that the activity belongs to. This is optional: if empty, a new tag string will be generated for you. This string must be 1 to 8 characters long, with valid characters being a-z0-9[ _ ]. This tag string must also be unique among activity groups of the same floodlight configuration. This field is read-only after insertion.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['COUNTER', 'SALE'], {
        description:
          'Type of the floodlight activity group. This is a required field that is read-only after insertion.',
        default: undefined,
      }),
    ),
  },
  { description: 'Contains properties of a Floodlight activity group.' },
)

export const FloodlightActivityGroupsListResponseSchema = t.Object(
  {
    floodlightActivityGroups: t.Optional(
      t.Array(FloodlightActivityGroupSchema, {
        description: 'Floodlight activity group collection.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightActivityGroupsListResponse".',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
  },
  { description: 'Floodlight Activity Group List Response' },
)

export const OmnitureSettingsSchema = t.Object(
  {
    omnitureCostDataEnabled: t.Optional(
      t.Boolean({
        description:
          'Whether placement cost data will be sent to Omniture. This property can be enabled only if omnitureIntegrationEnabled is true.',
      }),
    ),
    omnitureIntegrationEnabled: t.Optional(
      t.Boolean({
        description:
          'Whether Omniture integration is enabled. This property can be enabled only when the "Advanced Ad Serving" account setting is enabled.',
      }),
    ),
  },
  { description: 'Omniture Integration Settings.' },
)

export const TagSettingsSchema = t.Object(
  {
    dynamicTagEnabled: t.Optional(
      t.Boolean({ description: 'Whether dynamic floodlight tags are enabled.' }),
    ),
    imageTagEnabled: t.Optional(t.Boolean({ description: 'Whether image tags are enabled.' })),
  },
  { description: 'Dynamic and Image Tag Settings.' },
)

export const ThirdPartyAuthenticationTokenSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Name of the third-party authentication token.' })),
    value: t.Optional(
      t.String({
        description:
          'Value of the third-party authentication token. This is a read-only, auto-generated field.',
      }),
    ),
  },
  { description: 'Third Party Authentication Token' },
)

export const UserDefinedVariableConfigurationSchema = t.Object(
  {
    dataType: t.Optional(
      t.UnionEnum(['STRING', 'NUMBER'], {
        description: 'Data type for the variable. This is a required field.',
        default: undefined,
      }),
    ),
    reportName: t.Optional(
      t.String({
        description:
          'User-friendly name for the variable which will appear in reports. This is a required field, must be less than 64 characters long, and cannot contain the following characters: ""<>".',
      }),
    ),
    variableType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Variable name in the tag. This is a required field.', default: undefined },
      ),
    ),
  },
  { description: 'User Defined Variable configuration.' },
)

export const FloodlightConfigurationSchema = t.Object(
  {
    accountId: t.Optional(
      t.String({
        description:
          'Account ID of this floodlight configuration. This is a read-only field that can be left blank.',
      }),
    ),
    advertiserId: t.Optional(
      t.String({
        description: 'Advertiser ID of the parent advertiser of this floodlight configuration.',
      }),
    ),
    advertiserIdDimensionValue: t.Optional(DimensionValueSchema),
    analyticsDataSharingEnabled: t.Optional(
      t.Boolean({ description: 'Whether advertiser data is shared with Google Analytics.' }),
    ),
    customViewabilityMetric: t.Optional(CustomViewabilityMetricSchema),
    exposureToConversionEnabled: t.Optional(
      t.Boolean({
        description:
          'Whether the exposure-to-conversion report is enabled. This report shows detailed pathway information on up to 10 of the most recent ad exposures seen by a user before converting.',
      }),
    ),
    firstDayOfWeek: t.Optional(
      t.UnionEnum(['MONDAY', 'SUNDAY'], {
        description:
          'Day that will be counted as the first day of the week in reports. This is a required field.',
        default: undefined,
      }),
    ),
    id: t.Optional(
      t.String({
        description:
          'ID of this floodlight configuration. This is a read-only, auto-generated field.',
      }),
    ),
    idDimensionValue: t.Optional(DimensionValueSchema),
    inAppAttributionTrackingEnabled: t.Optional(
      t.Boolean({ description: 'Whether in-app attribution tracking is enabled.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightConfiguration".',
      }),
    ),
    lookbackConfiguration: t.Optional(LookbackConfigurationSchema),
    naturalSearchConversionAttributionOption: t.Optional(
      t.UnionEnum(
        [
          'EXCLUDE_NATURAL_SEARCH_CONVERSION_ATTRIBUTION',
          'INCLUDE_NATURAL_SEARCH_CONVERSION_ATTRIBUTION',
          'INCLUDE_NATURAL_SEARCH_TIERED_CONVERSION_ATTRIBUTION',
        ],
        {
          description: 'Types of attribution options for natural search conversions.',
          default: undefined,
        },
      ),
    ),
    omnitureSettings: t.Optional(OmnitureSettingsSchema),
    subaccountId: t.Optional(
      t.String({
        description:
          'Subaccount ID of this floodlight configuration. This is a read-only field that can be left blank.',
      }),
    ),
    tagSettings: t.Optional(TagSettingsSchema),
    thirdPartyAuthenticationTokens: t.Optional(
      t.Array(ThirdPartyAuthenticationTokenSchema, {
        description: 'List of third-party authentication tokens enabled for this configuration.',
      }),
    ),
    userDefinedVariableConfigurations: t.Optional(
      t.Array(UserDefinedVariableConfigurationSchema, {
        description: 'List of user defined variables enabled for this configuration.',
      }),
    ),
  },
  { description: 'Contains properties of a Floodlight configuration.' },
)

export const FloodlightConfigurationsListResponseSchema = t.Object(
  {
    floodlightConfigurations: t.Optional(
      t.Array(FloodlightConfigurationSchema, {
        description: 'Floodlight configuration collection.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightConfigurationsListResponse".',
      }),
    ),
  },
  { description: 'Floodlight Configuration List Response' },
)

export const PricingSchema = t.Object(
  {
    capCostType: t.Optional(
      t.UnionEnum(
        [
          'PLANNING_PLACEMENT_CAP_COST_TYPE_NONE',
          'PLANNING_PLACEMENT_CAP_COST_TYPE_MONTHLY',
          'PLANNING_PLACEMENT_CAP_COST_TYPE_CUMULATIVE',
        ],
        { description: 'Cap cost type of this inventory item.', default: undefined },
      ),
    ),
    endDate: t.Optional(t.Date()),
    flights: t.Optional(
      t.Array(FlightSchema, {
        description:
          'Flights of this inventory item. A flight (a.k.a. pricing period) represents the inventory item pricing information for a specific period of time.',
      }),
    ),
    groupType: t.Optional(
      t.UnionEnum(
        ['PLANNING_PLACEMENT_GROUP_TYPE_PACKAGE', 'PLANNING_PLACEMENT_GROUP_TYPE_ROADBLOCK'],
        {
          description:
            'Group type of this inventory item if it represents a placement group. Is null otherwise. There are two type of placement groups: PLANNING_PLACEMENT_GROUP_TYPE_PACKAGE is a simple group of inventory items that acts as a single pricing point for a group of tags. PLANNING_PLACEMENT_GROUP_TYPE_ROADBLOCK is a group of inventory items that not only acts as a single pricing point, but also assumes that all the tags in it will be served at the same time. A roadblock requires one of its assigned inventory items to be marked as primary.',
          default: undefined,
        },
      ),
    ),
    pricingType: t.Optional(
      t.UnionEnum(
        [
          'PLANNING_PLACEMENT_PRICING_TYPE_IMPRESSIONS',
          'PLANNING_PLACEMENT_PRICING_TYPE_CPM',
          'PLANNING_PLACEMENT_PRICING_TYPE_CLICKS',
          'PLANNING_PLACEMENT_PRICING_TYPE_CPC',
          'PLANNING_PLACEMENT_PRICING_TYPE_CPA',
          'PLANNING_PLACEMENT_PRICING_TYPE_FLAT_RATE_IMPRESSIONS',
          'PLANNING_PLACEMENT_PRICING_TYPE_FLAT_RATE_CLICKS',
          'PLANNING_PLACEMENT_PRICING_TYPE_CPM_ACTIVEVIEW',
        ],
        { description: 'Pricing type of this inventory item.', default: undefined },
      ),
    ),
    startDate: t.Optional(t.Date()),
  },
  { description: 'Pricing Information' },
)

export const InventoryItemSchema = t.Object(
  {
    accountId: t.Optional(t.String({ description: 'Account ID of this inventory item.' })),
    adSlots: t.Optional(
      t.Array(AdSlotSchema, {
        description:
          'Ad slots of this inventory item. If this inventory item represents a standalone placement, there will be exactly one ad slot. If this inventory item represents a placement group, there will be more than one ad slot, each representing one child placement in that placement group.',
      }),
    ),
    advertiserId: t.Optional(t.String({ description: 'Advertiser ID of this inventory item.' })),
    contentCategoryId: t.Optional(
      t.String({ description: 'Content category ID of this inventory item.' }),
    ),
    estimatedClickThroughRate: t.Optional(
      t.String({ description: 'Estimated click-through rate of this inventory item.' }),
    ),
    estimatedConversionRate: t.Optional(
      t.String({ description: 'Estimated conversion rate of this inventory item.' }),
    ),
    id: t.Optional(t.String({ description: 'ID of this inventory item.' })),
    inPlan: t.Optional(t.Boolean({ description: 'Whether this inventory item is in plan.' })),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#inventoryItem".',
      }),
    ),
    lastModifiedInfo: t.Optional(LastModifiedInfoSchema),
    name: t.Optional(
      t.String({
        description:
          'Name of this inventory item. For standalone inventory items, this is the same name as that of its only ad slot. For group inventory items, this can differ from the name of any of its ad slots.',
      }),
    ),
    negotiationChannelId: t.Optional(
      t.String({ description: 'Negotiation channel ID of this inventory item.' }),
    ),
    orderId: t.Optional(t.String({ description: 'Order ID of this inventory item.' })),
    placementStrategyId: t.Optional(
      t.String({ description: 'Placement strategy ID of this inventory item.' }),
    ),
    pricing: t.Optional(PricingSchema),
    projectId: t.Optional(t.String({ description: 'Project ID of this inventory item.' })),
    rfpId: t.Optional(t.String({ description: 'RFP ID of this inventory item.' })),
    siteId: t.Optional(
      t.String({ description: 'ID of the site this inventory item is associated with.' }),
    ),
    subaccountId: t.Optional(t.String({ description: 'Subaccount ID of this inventory item.' })),
    type: t.Optional(
      t.UnionEnum(['PLANNING_PLACEMENT_TYPE_REGULAR', 'PLANNING_PLACEMENT_TYPE_CREDIT'], {
        description: 'Type of inventory item.',
        default: undefined,
      }),
    ),
  },
  { description: 'Represents a buy from the Planning inventory store.' },
)

export const InventoryItemsListResponseSchema = t.Object(
  {
    inventoryItems: t.Optional(
      t.Array(InventoryItemSchema, { description: 'Inventory item collection' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#inventoryItemsListResponse".',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
  },
  { description: 'Inventory item List Response' },
)

export const LanguagesListResponseSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#languagesListResponse".',
      }),
    ),
    languages: t.Optional(t.Array(LanguageSchema, { description: 'Language collection.' })),
  },
  { description: 'Language List Response' },
)

export const ListPopulationTermSchema = t.Object(
  {
    contains: t.Optional(
      t.Boolean({
        description:
          'Will be true if the term should check if the user is in the list and false if the term should check if the user is not in the list. This field is only relevant when type is set to LIST_MEMBERSHIP_TERM. False by default.',
      }),
    ),
    negation: t.Optional(
      t.Boolean({
        description:
          'Whether to negate the comparison result of this term during rule evaluation. This field is only relevant when type is left unset or set to CUSTOM_VARIABLE_TERM or REFERRER_TERM.',
      }),
    ),
    operator: t.Optional(
      t.UnionEnum(
        [
          'NUM_EQUALS',
          'NUM_LESS_THAN',
          'NUM_LESS_THAN_EQUAL',
          'NUM_GREATER_THAN',
          'NUM_GREATER_THAN_EQUAL',
          'STRING_EQUALS',
          'STRING_CONTAINS',
        ],
        {
          description:
            'Comparison operator of this term. This field is only relevant when type is left unset or set to CUSTOM_VARIABLE_TERM or REFERRER_TERM.',
          default: undefined,
        },
      ),
    ),
    remarketingListId: t.Optional(
      t.String({
        description:
          'ID of the list in question. This field is only relevant when type is set to LIST_MEMBERSHIP_TERM.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['CUSTOM_VARIABLE_TERM', 'LIST_MEMBERSHIP_TERM', 'REFERRER_TERM'], {
        description:
          'List population term type determines the applicable fields in this object. If left unset or set to CUSTOM_VARIABLE_TERM, then variableName, variableFriendlyName, operator, value, and negation are applicable. If set to LIST_MEMBERSHIP_TERM then remarketingListId and contains are applicable. If set to REFERRER_TERM then operator, value, and negation are applicable.',
        default: undefined,
      }),
    ),
    value: t.Optional(
      t.String({
        description:
          'Literal to compare the variable to. This field is only relevant when type is left unset or set to CUSTOM_VARIABLE_TERM or REFERRER_TERM.',
      }),
    ),
    variableFriendlyName: t.Optional(
      t.String({
        description:
          "Friendly name of this term's variable. This is a read-only, auto-generated field. This field is only relevant when type is left unset or set to CUSTOM_VARIABLE_TERM.",
      }),
    ),
    variableName: t.Optional(
      t.String({
        description:
          'Name of the variable (U1, U2, etc.) being compared in this term. This field is only relevant when type is set to null, CUSTOM_VARIABLE_TERM or REFERRER_TERM.',
      }),
    ),
  },
  { description: 'Remarketing List Population Rule Term.' },
)

export const ListPopulationClauseSchema = t.Object(
  {
    terms: t.Optional(
      t.Array(ListPopulationTermSchema, {
        description:
          'Terms of this list population clause. Each clause is made up of list population terms representing constraints and are joined by ORs.',
      }),
    ),
  },
  {
    description:
      'A group clause made up of list population terms representing constraints joined by ORs.',
  },
)

export const ListPopulationRuleSchema = t.Object(
  {
    floodlightActivityId: t.Optional(
      t.String({
        description:
          'Floodlight activity ID associated with this rule. This field can be left blank.',
      }),
    ),
    floodlightActivityName: t.Optional(
      t.String({
        description:
          'Name of floodlight activity associated with this rule. This is a read-only, auto-generated field.',
      }),
    ),
    listPopulationClauses: t.Optional(
      t.Array(ListPopulationClauseSchema, {
        description:
          'Clauses that make up this list population rule. Clauses are joined by ANDs, and the clauses themselves are made up of list population terms which are joined by ORs.',
      }),
    ),
  },
  { description: 'Remarketing List Population Rule.' },
)

export const MetrosListResponseSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#metrosListResponse".',
      }),
    ),
    metros: t.Optional(t.Array(MetroSchema, { description: 'Metro collection.' })),
  },
  { description: 'Metro List Response' },
)

export const MobileAppsListResponseSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#mobileAppsListResponse".',
      }),
    ),
    mobileApps: t.Optional(t.Array(MobileAppSchema, { description: 'Mobile apps collection.' })),
    nextPageToken: t.Optional(
      t.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
  },
  { description: 'Mobile app List Response' },
)

export const MobileCarriersListResponseSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#mobileCarriersListResponse".',
      }),
    ),
    mobileCarriers: t.Optional(
      t.Array(MobileCarrierSchema, { description: 'Mobile carrier collection.' }),
    ),
  },
  { description: 'Mobile Carrier List Response' },
)

export const OperatingSystemVersionsListResponseSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#operatingSystemVersionsListResponse".',
      }),
    ),
    operatingSystemVersions: t.Optional(
      t.Array(OperatingSystemVersionSchema, {
        description: 'Operating system version collection.',
      }),
    ),
  },
  { description: 'Operating System Version List Response' },
)

export const OperatingSystemsListResponseSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#operatingSystemsListResponse".',
      }),
    ),
    operatingSystems: t.Optional(
      t.Array(OperatingSystemSchema, { description: 'Operating system collection.' }),
    ),
  },
  { description: 'Operating System List Response' },
)

export const OrderContactSchema = t.Object(
  {
    contactInfo: t.Optional(
      t.String({
        description:
          'Free-form information about this contact. It could be any information related to this contact in addition to type, title, name, and signature user profile ID.',
      }),
    ),
    contactName: t.Optional(t.String({ description: 'Name of this contact.' })),
    contactTitle: t.Optional(t.String({ description: 'Title of this contact.' })),
    contactType: t.Optional(
      t.UnionEnum(
        [
          'PLANNING_ORDER_CONTACT_BUYER_CONTACT',
          'PLANNING_ORDER_CONTACT_BUYER_BILLING_CONTACT',
          'PLANNING_ORDER_CONTACT_SELLER_CONTACT',
        ],
        { description: 'Type of this contact.', default: undefined },
      ),
    ),
    signatureUserProfileId: t.Optional(
      t.String({
        description:
          'ID of the user profile containing the signature that will be embedded into order documents.',
      }),
    ),
  },
  { description: 'Contact of an order.' },
)

export const OrderSchema = t.Object(
  {
    accountId: t.Optional(t.String({ description: 'Account ID of this order.' })),
    advertiserId: t.Optional(t.String({ description: 'Advertiser ID of this order.' })),
    approverUserProfileIds: t.Optional(
      t.Array(t.String(), {
        description: 'IDs for users that have to approve documents created for this order.',
      }),
    ),
    buyerInvoiceId: t.Optional(
      t.String({ description: 'Buyer invoice ID associated with this order.' }),
    ),
    buyerOrganizationName: t.Optional(t.String({ description: 'Name of the buyer organization.' })),
    comments: t.Optional(t.String({ description: 'Comments in this order.' })),
    contacts: t.Optional(t.Array(OrderContactSchema, { description: 'Contacts for this order.' })),
    id: t.Optional(
      t.String({ description: 'ID of this order. This is a read-only, auto-generated field.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#order".',
      }),
    ),
    lastModifiedInfo: t.Optional(LastModifiedInfoSchema),
    name: t.Optional(t.String({ description: 'Name of this order.' })),
    notes: t.Optional(t.String({ description: 'Notes of this order.' })),
    planningTermId: t.Optional(
      t.String({ description: 'ID of the terms and conditions template used in this order.' }),
    ),
    projectId: t.Optional(t.String({ description: 'Project ID of this order.' })),
    sellerOrderId: t.Optional(
      t.String({ description: 'Seller order ID associated with this order.' }),
    ),
    sellerOrganizationName: t.Optional(
      t.String({ description: 'Name of the seller organization.' }),
    ),
    siteId: t.Optional(
      t.Array(t.String(), { description: 'Site IDs this order is associated with.' }),
    ),
    siteNames: t.Optional(
      t.Array(t.String(), { description: 'Free-form site names this order is associated with.' }),
    ),
    subaccountId: t.Optional(t.String({ description: 'Subaccount ID of this order.' })),
    termsAndConditions: t.Optional(
      t.String({ description: 'Terms and conditions of this order.' }),
    ),
  },
  { description: 'Describes properties of a Planning order.' },
)

export const OrderDocumentSchema = t.Object(
  {
    accountId: t.Optional(t.String({ description: 'Account ID of this order document.' })),
    advertiserId: t.Optional(t.String({ description: 'Advertiser ID of this order document.' })),
    amendedOrderDocumentId: t.Optional(
      t.String({
        description:
          'The amended order document ID of this order document. An order document can be created by optionally amending another order document so that the change history can be preserved.',
      }),
    ),
    approvedByUserProfileIds: t.Optional(
      t.Array(t.String(), { description: 'IDs of users who have approved this order document.' }),
    ),
    cancelled: t.Optional(t.Boolean({ description: 'Whether this order document is cancelled.' })),
    createdInfo: t.Optional(LastModifiedInfoSchema),
    effectiveDate: t.Optional(t.Date()),
    id: t.Optional(t.String({ description: 'ID of this order document.' })),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#orderDocument".',
      }),
    ),
    lastSentRecipients: t.Optional(
      t.Array(t.String(), {
        description: 'List of email addresses that received the last sent document.',
      }),
    ),
    lastSentTime: t.Optional(t.Date()),
    orderId: t.Optional(
      t.String({ description: 'ID of the order from which this order document is created.' }),
    ),
    projectId: t.Optional(t.String({ description: 'Project ID of this order document.' })),
    signed: t.Optional(t.Boolean({ description: 'Whether this order document has been signed.' })),
    subaccountId: t.Optional(t.String({ description: 'Subaccount ID of this order document.' })),
    title: t.Optional(t.String({ description: 'Title of this order document.' })),
    type: t.Optional(
      t.UnionEnum(['PLANNING_ORDER_TYPE_INSERTION_ORDER', 'PLANNING_ORDER_TYPE_CHANGE_ORDER'], {
        description: 'Type of this order document',
        default: undefined,
      }),
    ),
  },
  { description: 'Contains properties of a Planning order document.' },
)

export const OrderDocumentsListResponseSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#orderDocumentsListResponse".',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
    orderDocuments: t.Optional(
      t.Array(OrderDocumentSchema, { description: 'Order document collection' }),
    ),
  },
  { description: 'Order document List Response' },
)

export const OrdersListResponseSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#ordersListResponse".',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
    orders: t.Optional(t.Array(OrderSchema, { description: 'Order collection.' })),
  },
  { description: 'Order List Response' },
)

export const PathFilterSchema = t.Object(
  {
    eventFilters: t.Optional(
      t.Array(EventFilterSchema, { description: 'Event filters in path report.' }),
    ),
    kind: t.Optional(
      t.String({
        description: 'The kind of resource this is, in this case dfareporting#pathFilter.',
      }),
    ),
    pathMatchPosition: t.Optional(
      t.UnionEnum(['PATH_MATCH_POSITION_UNSPECIFIED', 'ANY', 'FIRST', 'LAST'], {
        description:
          "Determines how the 'value' field is matched when filtering. If not specified, defaults to EXACT. If set to WILDCARD_EXPRESSION, '*' is allowed as a placeholder for variable length character sequences, and it can be escaped with a backslash. Note, only paid search dimensions ('dfa:paidSearch*') allow a matchType other than EXACT.",
        default: undefined,
      }),
    ),
  },
  { description: 'Represents a DfaReporting path filter.' },
)

export const PricingSchedulePricingPeriodSchema = t.Object(
  {
    endDate: t.Optional(t.Date()),
    pricingComment: t.Optional(t.String({ description: 'Comments for this pricing period.' })),
    rateOrCostNanos: t.Optional(
      t.String({
        description:
          'Rate or cost of this pricing period in nanos (i.e., multipled by 1000000000). Acceptable values are 0 to 1000000000000000000, inclusive.',
      }),
    ),
    startDate: t.Optional(t.Date()),
    units: t.Optional(
      t.String({
        description:
          'Units of this pricing period. Acceptable values are 0 to 10000000000, inclusive.',
      }),
    ),
  },
  { description: 'Pricing Period' },
)

export const PricingScheduleSchema = t.Object(
  {
    capCostOption: t.Optional(
      t.UnionEnum(['CAP_COST_NONE', 'CAP_COST_MONTHLY', 'CAP_COST_CUMULATIVE'], {
        description: 'Placement cap cost option.',
        default: undefined,
      }),
    ),
    endDate: t.Optional(t.Date()),
    flighted: t.Optional(
      t.Boolean({
        description:
          'Whether this placement is flighted. If true, pricing periods will be computed automatically.',
      }),
    ),
    floodlightActivityId: t.Optional(
      t.String({
        description:
          'Floodlight activity ID associated with this placement. This field should be set when placement pricing type is set to PRICING_TYPE_CPA.',
      }),
    ),
    pricingPeriods: t.Optional(
      t.Array(PricingSchedulePricingPeriodSchema, {
        description: 'Pricing periods for this placement.',
      }),
    ),
    pricingType: t.Optional(
      t.UnionEnum(
        [
          'PRICING_TYPE_CPM',
          'PRICING_TYPE_CPC',
          'PRICING_TYPE_CPA',
          'PRICING_TYPE_FLAT_RATE_IMPRESSIONS',
          'PRICING_TYPE_FLAT_RATE_CLICKS',
          'PRICING_TYPE_CPM_ACTIVEVIEW',
        ],
        {
          description: 'Placement pricing type. This field is required on insertion.',
          default: undefined,
        },
      ),
    ),
    startDate: t.Optional(t.Date()),
    testingStartDate: t.Optional(t.Date()),
  },
  { description: 'Pricing Schedule' },
)

export const TagSettingSchema = t.Object(
  {
    additionalKeyValues: t.Optional(
      t.String({
        description:
          'Additional key-values to be included in tags. Each key-value pair must be of the form key=value, and pairs must be separated by a semicolon (;). Keys and values must not contain commas. For example, id=2;color=red is a valid value for this field.',
      }),
    ),
    includeClickThroughUrls: t.Optional(
      t.Boolean({
        description:
          'Whether static landing page URLs should be included in the tags. This setting applies only to placements.',
      }),
    ),
    includeClickTracking: t.Optional(
      t.Boolean({ description: 'Whether click-tracking string should be included in the tags.' }),
    ),
    keywordOption: t.Optional(
      t.UnionEnum(
        ['PLACEHOLDER_WITH_LIST_OF_KEYWORDS', 'IGNORE', 'GENERATE_SEPARATE_TAG_FOR_EACH_KEYWORD'],
        {
          description:
            'Option specifying how keywords are embedded in ad tags. This setting can be used to specify whether keyword placeholders are inserted in placement tags for this site. Publishers can then add keywords to those placeholders.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Tag Settings' },
)

export const SkippableSettingSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#skippableSetting".',
      }),
    ),
    progressOffset: t.Optional(VideoOffsetSchema),
    skipOffset: t.Optional(VideoOffsetSchema),
    skippable: t.Optional(
      t.Boolean({ description: 'Whether the user can skip creatives served to this placement.' }),
    ),
  },
  { description: 'Skippable Settings' },
)

export const TranscodeSettingSchema = t.Object(
  {
    enabledVideoFormats: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'Allowlist of video formats to be served to this placement. Set this list to null or empty to serve all video formats.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#transcodeSetting".',
      }),
    ),
  },
  { description: 'Transcode Settings' },
)

export const VideoSettingsSchema = t.Object(
  {
    companionSettings: t.Optional(CompanionSettingSchema),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#videoSettings".',
      }),
    ),
    obaEnabled: t.Optional(
      t.Boolean({ description: 'Whether OBA icons are enabled for this placement.' }),
    ),
    obaSettings: t.Optional(ObaIconSchema),
    orientation: t.Optional(
      t.UnionEnum(['ANY', 'LANDSCAPE', 'PORTRAIT'], {
        description:
          'Orientation of a video placement. If this value is set, placement will return assets matching the specified orientation.',
        default: undefined,
      }),
    ),
    skippableSettings: t.Optional(SkippableSettingSchema),
    transcodeSettings: t.Optional(TranscodeSettingSchema),
  },
  { description: 'Video Settings' },
)

export const PlacementSchema = t.Object(
  {
    accountId: t.Optional(
      t.String({ description: 'Account ID of this placement. This field can be left blank.' }),
    ),
    adBlockingOptOut: t.Optional(
      t.Boolean({
        description:
          'Whether this placement opts out of ad blocking. When true, ad blocking is disabled for this placement. When false, the campaign and site settings take effect.',
      }),
    ),
    additionalSizes: t.Optional(
      t.Array(SizeSchema, {
        description:
          'Additional sizes associated with this placement. When inserting or updating a placement, only the size ID field is used.',
      }),
    ),
    advertiserId: t.Optional(
      t.String({ description: 'Advertiser ID of this placement. This field can be left blank.' }),
    ),
    advertiserIdDimensionValue: t.Optional(DimensionValueSchema),
    archived: t.Optional(t.Boolean({ description: 'Whether this placement is archived.' })),
    campaignId: t.Optional(
      t.String({
        description: 'Campaign ID of this placement. This field is a required field on insertion.',
      }),
    ),
    campaignIdDimensionValue: t.Optional(DimensionValueSchema),
    comment: t.Optional(t.String({ description: 'Comments for this placement.' })),
    compatibility: t.Optional(
      t.UnionEnum(
        [
          'DISPLAY',
          'DISPLAY_INTERSTITIAL',
          'APP',
          'APP_INTERSTITIAL',
          'IN_STREAM_VIDEO',
          'IN_STREAM_AUDIO',
        ],
        {
          description:
            'Placement compatibility. DISPLAY and DISPLAY_INTERSTITIAL refer to rendering on desktop, on mobile devices or in mobile apps for regular or interstitial ads respectively. APP and APP_INTERSTITIAL are no longer allowed for new placement insertions. Instead, use DISPLAY or DISPLAY_INTERSTITIAL. IN_STREAM_VIDEO refers to rendering in in-stream video ads developed with the VAST standard. This field is required on insertion.',
          default: undefined,
        },
      ),
    ),
    contentCategoryId: t.Optional(
      t.String({ description: 'ID of the content category assigned to this placement.' }),
    ),
    createInfo: t.Optional(LastModifiedInfoSchema),
    directorySiteId: t.Optional(
      t.String({
        description:
          'Directory site ID of this placement. On insert, you must set either this field or the siteId field to specify the site associated with this placement. This is a required field that is read-only after insertion.',
      }),
    ),
    directorySiteIdDimensionValue: t.Optional(DimensionValueSchema),
    externalId: t.Optional(t.String({ description: 'External ID for this placement.' })),
    id: t.Optional(
      t.String({ description: 'ID of this placement. This is a read-only, auto-generated field.' }),
    ),
    idDimensionValue: t.Optional(DimensionValueSchema),
    keyName: t.Optional(
      t.String({
        description: 'Key name of this placement. This is a read-only, auto-generated field.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placement".',
      }),
    ),
    lastModifiedInfo: t.Optional(LastModifiedInfoSchema),
    lookbackConfiguration: t.Optional(LookbackConfigurationSchema),
    name: t.Optional(
      t.String({
        description:
          'Name of this placement.This is a required field and must be less than or equal to 512 characters long.',
      }),
    ),
    paymentApproved: t.Optional(
      t.Boolean({
        description:
          'Whether payment was approved for this placement. This is a read-only field relevant only to publisher-paid placements.',
      }),
    ),
    paymentSource: t.Optional(
      t.UnionEnum(['PLACEMENT_AGENCY_PAID', 'PLACEMENT_PUBLISHER_PAID'], {
        description:
          'Payment source for this placement. This is a required field that is read-only after insertion.',
        default: undefined,
      }),
    ),
    placementGroupId: t.Optional(
      t.String({ description: "ID of this placement's group, if applicable." }),
    ),
    placementGroupIdDimensionValue: t.Optional(DimensionValueSchema),
    placementStrategyId: t.Optional(
      t.String({ description: 'ID of the placement strategy assigned to this placement.' }),
    ),
    pricingSchedule: t.Optional(PricingScheduleSchema),
    primary: t.Optional(
      t.Boolean({
        description:
          "Whether this placement is the primary placement of a roadblock (placement group). You cannot change this field from true to false. Setting this field to true will automatically set the primary field on the original primary placement of the roadblock to false, and it will automatically set the roadblock's primaryPlacementId field to the ID of this placement.",
      }),
    ),
    publisherUpdateInfo: t.Optional(LastModifiedInfoSchema),
    siteId: t.Optional(
      t.String({
        description:
          'Site ID associated with this placement. On insert, you must set either this field or the directorySiteId field to specify the site associated with this placement. This is a required field that is read-only after insertion.',
      }),
    ),
    siteIdDimensionValue: t.Optional(DimensionValueSchema),
    size: t.Optional(SizeSchema),
    sslRequired: t.Optional(
      t.Boolean({
        description: 'Whether creatives assigned to this placement must be SSL-compliant.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(
        [
          'PENDING_REVIEW',
          'PAYMENT_ACCEPTED',
          'PAYMENT_REJECTED',
          'ACKNOWLEDGE_REJECTION',
          'ACKNOWLEDGE_ACCEPTANCE',
          'DRAFT',
        ],
        { description: 'Third-party placement status.', default: undefined },
      ),
    ),
    subaccountId: t.Optional(
      t.String({ description: 'Subaccount ID of this placement. This field can be left blank.' }),
    ),
    tagFormats: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        {
          description:
            'Tag formats to generate for this placement. This field is required on insertion. Acceptable values are: - "PLACEMENT_TAG_STANDARD" - "PLACEMENT_TAG_IFRAME_JAVASCRIPT" - "PLACEMENT_TAG_IFRAME_ILAYER" - "PLACEMENT_TAG_INTERNAL_REDIRECT" - "PLACEMENT_TAG_JAVASCRIPT" - "PLACEMENT_TAG_INTERSTITIAL_IFRAME_JAVASCRIPT" - "PLACEMENT_TAG_INTERSTITIAL_INTERNAL_REDIRECT" - "PLACEMENT_TAG_INTERSTITIAL_JAVASCRIPT" - "PLACEMENT_TAG_CLICK_COMMANDS" - "PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH" - "PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_3" - "PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_4" - "PLACEMENT_TAG_TRACKING" - "PLACEMENT_TAG_TRACKING_IFRAME" - "PLACEMENT_TAG_TRACKING_JAVASCRIPT" ',
        },
      ),
    ),
    tagSetting: t.Optional(TagSettingSchema),
    videoActiveViewOptOut: t.Optional(
      t.Boolean({
        description:
          'Whether Verification and ActiveView are disabled for in-stream video creatives for this placement. The same setting videoActiveViewOptOut exists on the site level -- the opt out occurs if either of these settings are true. These settings are distinct from DirectorySites.settings.activeViewOptOut or Sites.siteSettings.activeViewOptOut which only apply to display ads. However, Accounts.activeViewOptOut opts out both video traffic, as well as display ads, from Verification and ActiveView.',
      }),
    ),
    videoSettings: t.Optional(VideoSettingsSchema),
    vpaidAdapterChoice: t.Optional(
      t.UnionEnum(['DEFAULT', 'FLASH', 'HTML5', 'BOTH'], {
        description:
          'VPAID adapter setting for this placement. Controls which VPAID format the measurement adapter will use for in-stream video creatives assigned to this placement. *Note:* Flash is no longer supported. This field now defaults to HTML5 when the following values are provided: FLASH, BOTH.',
        default: undefined,
      }),
    ),
  },
  { description: 'Contains properties of a placement.' },
)

export const PlacementGroupSchema = t.Object(
  {
    accountId: t.Optional(
      t.String({
        description:
          'Account ID of this placement group. This is a read-only field that can be left blank.',
      }),
    ),
    advertiserId: t.Optional(
      t.String({
        description:
          'Advertiser ID of this placement group. This is a required field on insertion.',
      }),
    ),
    advertiserIdDimensionValue: t.Optional(DimensionValueSchema),
    archived: t.Optional(t.Boolean({ description: 'Whether this placement group is archived.' })),
    campaignId: t.Optional(
      t.String({
        description: 'Campaign ID of this placement group. This field is required on insertion.',
      }),
    ),
    campaignIdDimensionValue: t.Optional(DimensionValueSchema),
    childPlacementIds: t.Optional(
      t.Array(t.String(), {
        description:
          'IDs of placements which are assigned to this placement group. This is a read-only, auto-generated field.',
      }),
    ),
    comment: t.Optional(t.String({ description: 'Comments for this placement group.' })),
    contentCategoryId: t.Optional(
      t.String({ description: 'ID of the content category assigned to this placement group.' }),
    ),
    createInfo: t.Optional(LastModifiedInfoSchema),
    directorySiteId: t.Optional(
      t.String({
        description:
          'Directory site ID associated with this placement group. On insert, you must set either this field or the site_id field to specify the site associated with this placement group. This is a required field that is read-only after insertion.',
      }),
    ),
    directorySiteIdDimensionValue: t.Optional(DimensionValueSchema),
    externalId: t.Optional(t.String({ description: 'External ID for this placement.' })),
    id: t.Optional(
      t.String({
        description: 'ID of this placement group. This is a read-only, auto-generated field.',
      }),
    ),
    idDimensionValue: t.Optional(DimensionValueSchema),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementGroup".',
      }),
    ),
    lastModifiedInfo: t.Optional(LastModifiedInfoSchema),
    name: t.Optional(
      t.String({
        description:
          'Name of this placement group. This is a required field and must be less than 256 characters long.',
      }),
    ),
    placementGroupType: t.Optional(
      t.UnionEnum(['PLACEMENT_PACKAGE', 'PLACEMENT_ROADBLOCK'], {
        description:
          'Type of this placement group. A package is a simple group of placements that acts as a single pricing point for a group of tags. A roadblock is a group of placements that not only acts as a single pricing point, but also assumes that all the tags in it will be served at the same time. A roadblock requires one of its assigned placements to be marked as primary for reporting. This field is required on insertion.',
        default: undefined,
      }),
    ),
    placementStrategyId: t.Optional(
      t.String({ description: 'ID of the placement strategy assigned to this placement group.' }),
    ),
    pricingSchedule: t.Optional(PricingScheduleSchema),
    primaryPlacementId: t.Optional(
      t.String({
        description:
          'ID of the primary placement, used to calculate the media cost of a roadblock (placement group). Modifying this field will automatically modify the primary field on all affected roadblock child placements.',
      }),
    ),
    primaryPlacementIdDimensionValue: t.Optional(DimensionValueSchema),
    siteId: t.Optional(
      t.String({
        description:
          'Site ID associated with this placement group. On insert, you must set either this field or the directorySiteId field to specify the site associated with this placement group. This is a required field that is read-only after insertion.',
      }),
    ),
    siteIdDimensionValue: t.Optional(DimensionValueSchema),
    subaccountId: t.Optional(
      t.String({
        description:
          'Subaccount ID of this placement group. This is a read-only field that can be left blank.',
      }),
    ),
  },
  { description: 'Contains properties of a package or roadblock.' },
)

export const PlacementGroupsListResponseSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementGroupsListResponse".',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
    placementGroups: t.Optional(
      t.Array(PlacementGroupSchema, { description: 'Placement group collection.' }),
    ),
  },
  { description: 'Placement Group List Response' },
)

export const PlacementStrategySchema = t.Object(
  {
    accountId: t.Optional(
      t.String({
        description:
          'Account ID of this placement strategy.This is a read-only field that can be left blank.',
      }),
    ),
    id: t.Optional(
      t.String({
        description: 'ID of this placement strategy. This is a read-only, auto-generated field.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementStrategy".',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Name of this placement strategy. This is a required field. It must be less than 256 characters long and unique among placement strategies of the same account.',
      }),
    ),
  },
  { description: 'Contains properties of a placement strategy.' },
)

export const PlacementStrategiesListResponseSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementStrategiesListResponse".',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
    placementStrategies: t.Optional(
      t.Array(PlacementStrategySchema, { description: 'Placement strategy collection.' }),
    ),
  },
  { description: 'Placement Strategy List Response' },
)

export const TagDataSchema = t.Object(
  {
    adId: t.Optional(
      t.String({
        description:
          'Ad associated with this placement tag. Applicable only when format is PLACEMENT_TAG_TRACKING.',
      }),
    ),
    clickTag: t.Optional(t.String({ description: 'Tag string to record a click.' })),
    creativeId: t.Optional(
      t.String({
        description:
          'Creative associated with this placement tag. Applicable only when format is PLACEMENT_TAG_TRACKING.',
      }),
    ),
    format: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'TagData tag format of this tag.', default: undefined },
      ),
    ),
    impressionTag: t.Optional(t.String({ description: 'Tag string for serving an ad.' })),
  },
  { description: 'Placement Tag Data' },
)

export const PlacementTagSchema = t.Object(
  {
    placementId: t.Optional(t.String({ description: 'Placement ID' })),
    tagDatas: t.Optional(
      t.Array(TagDataSchema, { description: 'Tags generated for this placement.' }),
    ),
  },
  { description: 'Placement Tag' },
)

export const PlacementsGenerateTagsResponseSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementsGenerateTagsResponse".',
      }),
    ),
    placementTags: t.Optional(
      t.Array(PlacementTagSchema, {
        description: 'Set of generated tags for the specified placements.',
      }),
    ),
  },
  { description: 'Placement GenerateTags Response' },
)

export const PlacementsListResponseSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementsListResponse".',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
    placements: t.Optional(t.Array(PlacementSchema, { description: 'Placement collection.' })),
  },
  { description: 'Placement List Response' },
)

export const PlatformTypesListResponseSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#platformTypesListResponse".',
      }),
    ),
    platformTypes: t.Optional(
      t.Array(PlatformTypeSchema, { description: 'Platform type collection.' }),
    ),
  },
  { description: 'Platform Type List Response' },
)

export const PostalCodesListResponseSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#postalCodesListResponse".',
      }),
    ),
    postalCodes: t.Optional(t.Array(PostalCodeSchema, { description: 'Postal code collection.' })),
  },
  { description: 'Postal Code List Response' },
)

export const ProjectSchema = t.Object(
  {
    accountId: t.Optional(t.String({ description: 'Account ID of this project.' })),
    advertiserId: t.Optional(t.String({ description: 'Advertiser ID of this project.' })),
    audienceAgeGroup: t.Optional(
      t.UnionEnum(
        [
          'PLANNING_AUDIENCE_AGE_18_24',
          'PLANNING_AUDIENCE_AGE_25_34',
          'PLANNING_AUDIENCE_AGE_35_44',
          'PLANNING_AUDIENCE_AGE_45_54',
          'PLANNING_AUDIENCE_AGE_55_64',
          'PLANNING_AUDIENCE_AGE_65_OR_MORE',
          'PLANNING_AUDIENCE_AGE_UNKNOWN',
        ],
        { description: 'Audience age group of this project.', default: undefined },
      ),
    ),
    audienceGender: t.Optional(
      t.UnionEnum(['PLANNING_AUDIENCE_GENDER_MALE', 'PLANNING_AUDIENCE_GENDER_FEMALE'], {
        description: 'Audience gender of this project.',
        default: undefined,
      }),
    ),
    budget: t.Optional(
      t.String({
        description:
          'Budget of this project in the currency specified by the current account. The value stored in this field represents only the non-fractional amount. For example, for USD, the smallest value that can be represented by this field is 1 US dollar.',
      }),
    ),
    clientBillingCode: t.Optional(
      t.String({ description: 'Client billing code of this project.' }),
    ),
    clientName: t.Optional(t.String({ description: 'Name of the project client.' })),
    endDate: t.Optional(t.Date()),
    id: t.Optional(
      t.String({ description: 'ID of this project. This is a read-only, auto-generated field.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#project".',
      }),
    ),
    lastModifiedInfo: t.Optional(LastModifiedInfoSchema),
    name: t.Optional(t.String({ description: 'Name of this project.' })),
    overview: t.Optional(t.String({ description: 'Overview of this project.' })),
    startDate: t.Optional(t.Date()),
    subaccountId: t.Optional(t.String({ description: 'Subaccount ID of this project.' })),
    targetClicks: t.Optional(
      t.String({ description: 'Number of clicks that the advertiser is targeting.' }),
    ),
    targetConversions: t.Optional(
      t.String({ description: 'Number of conversions that the advertiser is targeting.' }),
    ),
    targetCpaNanos: t.Optional(t.String({ description: 'CPA that the advertiser is targeting.' })),
    targetCpcNanos: t.Optional(t.String({ description: 'CPC that the advertiser is targeting.' })),
    targetCpmActiveViewNanos: t.Optional(
      t.String({ description: 'vCPM from Active View that the advertiser is targeting.' }),
    ),
    targetCpmNanos: t.Optional(t.String({ description: 'CPM that the advertiser is targeting.' })),
    targetImpressions: t.Optional(
      t.String({ description: 'Number of impressions that the advertiser is targeting.' }),
    ),
  },
  { description: 'Contains properties of a Planning project.' },
)

export const ProjectsListResponseSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#projectsListResponse".',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
    projects: t.Optional(t.Array(ProjectSchema, { description: 'Project collection.' })),
  },
  { description: 'Project List Response' },
)

export const RecipientSchema = t.Object(
  {
    deliveryType: t.Optional(
      t.UnionEnum(['LINK', 'ATTACHMENT'], {
        description: 'The delivery type for the recipient.',
        default: undefined,
      }),
    ),
    email: t.Optional(t.String({ description: 'The email address of the recipient.' })),
    kind: t.Optional(
      t.String({
        description: 'The kind of resource this is, in this case dfareporting#recipient.',
      }),
    ),
  },
  { description: 'Represents a recipient.' },
)

export const RegionsListResponseSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#regionsListResponse".',
      }),
    ),
    regions: t.Optional(t.Array(RegionSchema, { description: 'Region collection.' })),
  },
  { description: 'Region List Response' },
)

export const RemarketingListSchema = t.Object(
  {
    accountId: t.Optional(
      t.String({
        description:
          'Account ID of this remarketing list. This is a read-only, auto-generated field that is only returned in GET requests.',
      }),
    ),
    active: t.Optional(t.Boolean({ description: 'Whether this remarketing list is active.' })),
    advertiserId: t.Optional(
      t.String({
        description:
          'Dimension value for the advertiser ID that owns this remarketing list. This is a required field.',
      }),
    ),
    advertiserIdDimensionValue: t.Optional(DimensionValueSchema),
    description: t.Optional(t.String({ description: 'Remarketing list description.' })),
    id: t.Optional(
      t.String({ description: 'Remarketing list ID. This is a read-only, auto-generated field.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#remarketingList".',
      }),
    ),
    lifeSpan: t.Optional(
      t.String({
        description:
          'Number of days that a user should remain in the remarketing list without an impression. Acceptable values are 1 to 540, inclusive.',
      }),
    ),
    listPopulationRule: t.Optional(ListPopulationRuleSchema),
    listSize: t.Optional(
      t.String({
        description: 'Number of users currently in the list. This is a read-only field.',
      }),
    ),
    listSource: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'Product from which this remarketing list was originated.',
          default: undefined,
        },
      ),
    ),
    name: t.Optional(
      t.String({
        description:
          'Name of the remarketing list. This is a required field. Must be no greater than 128 characters long.',
      }),
    ),
    subaccountId: t.Optional(
      t.String({
        description:
          'Subaccount ID of this remarketing list. This is a read-only, auto-generated field that is only returned in GET requests.',
      }),
    ),
  },
  {
    description:
      'Contains properties of a remarketing list. Remarketing enables you to create lists of users who have performed specific actions on a site, then target ads to members of those lists. This resource can be used to manage remarketing lists that are owned by your advertisers. To see all remarketing lists that are visible to your advertisers, including those that are shared to your advertiser or account, use the TargetableRemarketingLists resource.',
  },
)

export const RemarketingListShareSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#remarketingListShare".',
      }),
    ),
    remarketingListId: t.Optional(
      t.String({ description: 'Remarketing list ID. This is a read-only, auto-generated field.' }),
    ),
    sharedAccountIds: t.Optional(
      t.Array(t.String(), { description: 'Accounts that the remarketing list is shared with.' }),
    ),
    sharedAdvertiserIds: t.Optional(
      t.Array(t.String(), { description: 'Advertisers that the remarketing list is shared with.' }),
    ),
  },
  {
    description:
      "Contains properties of a remarketing list's sharing information. Sharing allows other accounts or advertisers to target to your remarketing lists. This resource can be used to manage remarketing list sharing to other accounts and advertisers.",
  },
)

export const RemarketingListsListResponseSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#remarketingListsListResponse".',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
    remarketingLists: t.Optional(
      t.Array(RemarketingListSchema, { description: 'Remarketing list collection.' }),
    ),
  },
  { description: 'Remarketing list response' },
)

export const SortedDimensionSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description: 'The kind of resource this is, in this case dfareporting#sortedDimension.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the dimension.' })),
    sortOrder: t.Optional(
      t.UnionEnum(['ASCENDING', 'DESCENDING'], {
        description: 'An optional sort order for the dimension column.',
        default: undefined,
      }),
    ),
  },
  { description: 'Represents a sorted dimension.' },
)

export const ReportSchema = t.Object(
  {
    accountId: t.Optional(
      t.String({ description: 'The account ID to which this report belongs.' }),
    ),
    criteria: t.Optional(
      t.Object(
        {
          activities: t.Optional(ActivitiesSchema),
          customRichMediaEvents: t.Optional(CustomRichMediaEventsSchema),
          dateRange: t.Optional(DateRangeSchema),
          dimensionFilters: t.Optional(
            t.Array(DimensionValueSchema, {
              description:
                'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
            }),
          ),
          dimensions: t.Optional(
            t.Array(SortedDimensionSchema, {
              description: 'The list of standard dimensions the report should include.',
            }),
          ),
          metricNames: t.Optional(
            t.Array(t.String(), {
              description: 'The list of names of metrics the report should include.',
            }),
          ),
        },
        { description: 'The report criteria for a report of type "STANDARD".' },
      ),
    ),
    crossDimensionReachCriteria: t.Optional(
      t.Object(
        {
          breakdown: t.Optional(
            t.Array(SortedDimensionSchema, {
              description: 'The list of dimensions the report should include.',
            }),
          ),
          dateRange: t.Optional(DateRangeSchema),
          dimension: t.Optional(
            t.UnionEnum(['ADVERTISER', 'CAMPAIGN', 'SITE_BY_ADVERTISER', 'SITE_BY_CAMPAIGN'], {
              description: 'The dimension option.',
              default: undefined,
            }),
          ),
          dimensionFilters: t.Optional(
            t.Array(DimensionValueSchema, {
              description: 'The list of filters on which dimensions are filtered.',
            }),
          ),
          metricNames: t.Optional(
            t.Array(t.String(), {
              description: 'The list of names of metrics the report should include.',
            }),
          ),
          overlapMetricNames: t.Optional(
            t.Array(t.String(), {
              description: 'The list of names of overlap metrics the report should include.',
            }),
          ),
          pivoted: t.Optional(
            t.Boolean({ description: 'Whether the report is pivoted or not. Defaults to true.' }),
          ),
        },
        { description: 'The report criteria for a report of type "CROSS_DIMENSION_REACH".' },
      ),
    ),
    delivery: t.Optional(
      t.Object(
        {
          emailOwner: t.Optional(
            t.Boolean({ description: 'Whether the report should be emailed to the report owner.' }),
          ),
          emailOwnerDeliveryType: t.Optional(
            t.UnionEnum(['LINK', 'ATTACHMENT'], {
              description: 'The type of delivery for the owner to receive, if enabled.',
              default: undefined,
            }),
          ),
          message: t.Optional(t.String({ description: 'The message to be sent with each email.' })),
          recipients: t.Optional(
            t.Array(RecipientSchema, {
              description: 'The list of recipients to which to email the report.',
            }),
          ),
        },
        { description: "The report's email delivery settings." },
      ),
    ),
    etag: t.Optional(t.String({ description: 'The eTag of this response for caching purposes.' })),
    fileName: t.Optional(
      t.String({ description: 'The filename used when generating report files for this report.' }),
    ),
    floodlightCriteria: t.Optional(
      t.Object(
        {
          customRichMediaEvents: t.Optional(
            t.Array(DimensionValueSchema, {
              description: 'The list of custom rich media events to include.',
            }),
          ),
          dateRange: t.Optional(DateRangeSchema),
          dimensionFilters: t.Optional(
            t.Array(DimensionValueSchema, {
              description:
                'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
            }),
          ),
          dimensions: t.Optional(
            t.Array(SortedDimensionSchema, {
              description: 'The list of dimensions the report should include.',
            }),
          ),
          floodlightConfigId: t.Optional(DimensionValueSchema),
          metricNames: t.Optional(
            t.Array(t.String(), {
              description: 'The list of names of metrics the report should include.',
            }),
          ),
          reportProperties: t.Optional(
            t.Object(
              {
                includeAttributedIPConversions: t.Optional(
                  t.Boolean({
                    description:
                      'Include conversions that have no cookie, but do have an exposure path.',
                  }),
                ),
                includeUnattributedCookieConversions: t.Optional(
                  t.Boolean({
                    description:
                      'Include conversions of users with a DoubleClick cookie but without an exposure. That means the user did not click or see an ad from the advertiser within the Floodlight group, or that the interaction happened outside the lookback window.',
                  }),
                ),
                includeUnattributedIPConversions: t.Optional(
                  t.Boolean({
                    description:
                      'Include conversions that have no associated cookies and no exposures. It’s therefore impossible to know how the user was exposed to your ads during the lookback window prior to a conversion.',
                  }),
                ),
              },
              { description: 'The properties of the report.' },
            ),
          ),
        },
        { description: 'The report criteria for a report of type "FLOODLIGHT".' },
      ),
    ),
    format: t.Optional(
      t.UnionEnum(['CSV', 'EXCEL'], {
        description:
          'The output format of the report. If not specified, default format is "CSV". Note that the actual format in the completed report file might differ if for instance the report\'s size exceeds the format\'s capabilities. "CSV" will then be the fallback format.',
        default: undefined,
      }),
    ),
    id: t.Optional(t.String({ description: 'The unique ID identifying this report resource.' })),
    kind: t.Optional(
      t.String({ description: 'The kind of resource this is, in this case dfareporting#report.' }),
    ),
    lastModifiedTime: t.Optional(
      t.String({
        description:
          'The timestamp (in milliseconds since epoch) of when this report was last modified.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the report.' })),
    ownerProfileId: t.Optional(
      t.String({ description: 'The user profile id of the owner of this report.' }),
    ),
    pathAttributionCriteria: t.Optional(
      t.Object(
        {
          activityFilters: t.Optional(
            t.Array(DimensionValueSchema, {
              description: "The list of 'dfa:activity' values to filter on.",
            }),
          ),
          customChannelGrouping: t.Optional(ChannelGroupingSchema),
          dateRange: t.Optional(DateRangeSchema),
          dimensions: t.Optional(
            t.Array(SortedDimensionSchema, {
              description: 'The list of dimensions the report should include.',
            }),
          ),
          floodlightConfigId: t.Optional(DimensionValueSchema),
          metricNames: t.Optional(
            t.Array(t.String(), {
              description: 'The list of names of metrics the report should include.',
            }),
          ),
          pathFilters: t.Optional(t.Array(PathFilterSchema, { description: 'Path Filters.' })),
        },
        { description: 'The report criteria for a report of type "PATH_ATTRIBUTION".' },
      ),
    ),
    pathCriteria: t.Optional(
      t.Object(
        {
          activityFilters: t.Optional(
            t.Array(DimensionValueSchema, {
              description: "The list of 'dfa:activity' values to filter on.",
            }),
          ),
          customChannelGrouping: t.Optional(ChannelGroupingSchema),
          dateRange: t.Optional(DateRangeSchema),
          dimensions: t.Optional(
            t.Array(SortedDimensionSchema, {
              description: 'The list of dimensions the report should include.',
            }),
          ),
          floodlightConfigId: t.Optional(DimensionValueSchema),
          metricNames: t.Optional(
            t.Array(t.String(), {
              description: 'The list of names of metrics the report should include.',
            }),
          ),
          pathFilters: t.Optional(t.Array(PathFilterSchema, { description: 'Path Filters.' })),
        },
        { description: 'The report criteria for a report of type "PATH".' },
      ),
    ),
    pathToConversionCriteria: t.Optional(
      t.Object(
        {
          activityFilters: t.Optional(
            t.Array(DimensionValueSchema, {
              description: "The list of 'dfa:activity' values to filter on.",
            }),
          ),
          conversionDimensions: t.Optional(
            t.Array(SortedDimensionSchema, {
              description: 'The list of conversion dimensions the report should include.',
            }),
          ),
          customFloodlightVariables: t.Optional(
            t.Array(SortedDimensionSchema, {
              description: 'The list of custom floodlight variables the report should include.',
            }),
          ),
          customRichMediaEvents: t.Optional(
            t.Array(DimensionValueSchema, {
              description: 'The list of custom rich media events to include.',
            }),
          ),
          dateRange: t.Optional(DateRangeSchema),
          floodlightConfigId: t.Optional(DimensionValueSchema),
          metricNames: t.Optional(
            t.Array(t.String(), {
              description: 'The list of names of metrics the report should include.',
            }),
          ),
          perInteractionDimensions: t.Optional(
            t.Array(SortedDimensionSchema, {
              description: 'The list of per interaction dimensions the report should include.',
            }),
          ),
          reportProperties: t.Optional(
            t.Object(
              {
                clicksLookbackWindow: t.Optional(
                  t.Integer({
                    format: 'int32',
                    minimum: -2147483648,
                    maximum: 2147483647,
                    description:
                      'CM360 checks to see if a click interaction occurred within the specified period of time before a conversion. By default the value is pulled from Floodlight or you can manually enter a custom value. Valid values: 1-90.',
                  }),
                ),
                impressionsLookbackWindow: t.Optional(
                  t.Integer({
                    format: 'int32',
                    minimum: -2147483648,
                    maximum: 2147483647,
                    description:
                      'CM360 checks to see if an impression interaction occurred within the specified period of time before a conversion. By default the value is pulled from Floodlight or you can manually enter a custom value. Valid values: 1-90.',
                  }),
                ),
                includeAttributedIPConversions: t.Optional(
                  t.Boolean({ description: 'Deprecated: has no effect.' }),
                ),
                includeUnattributedCookieConversions: t.Optional(
                  t.Boolean({
                    description:
                      'Include conversions of users with a DoubleClick cookie but without an exposure. That means the user did not click or see an ad from the advertiser within the Floodlight group, or that the interaction happened outside the lookback window.',
                  }),
                ),
                includeUnattributedIPConversions: t.Optional(
                  t.Boolean({
                    description:
                      'Include conversions that have no associated cookies and no exposures. It’s therefore impossible to know how the user was exposed to your ads during the lookback window prior to a conversion.',
                  }),
                ),
                maximumClickInteractions: t.Optional(
                  t.Integer({
                    format: 'int32',
                    minimum: -2147483648,
                    maximum: 2147483647,
                    description:
                      'The maximum number of click interactions to include in the report. Advertisers currently paying for E2C reports get up to 200 (100 clicks, 100 impressions). If another advertiser in your network is paying for E2C, you can have up to 5 total exposures per report.',
                  }),
                ),
                maximumImpressionInteractions: t.Optional(
                  t.Integer({
                    format: 'int32',
                    minimum: -2147483648,
                    maximum: 2147483647,
                    description:
                      'The maximum number of click interactions to include in the report. Advertisers currently paying for E2C reports get up to 200 (100 clicks, 100 impressions). If another advertiser in your network is paying for E2C, you can have up to 5 total exposures per report.',
                  }),
                ),
                maximumInteractionGap: t.Optional(
                  t.Integer({
                    format: 'int32',
                    minimum: -2147483648,
                    maximum: 2147483647,
                    description:
                      'The maximum amount of time that can take place between interactions (clicks or impressions) by the same user. Valid values: 1-90.',
                  }),
                ),
                pivotOnInteractionPath: t.Optional(
                  t.Boolean({ description: 'Enable pivoting on interaction path.' }),
                ),
              },
              { description: 'The properties of the report.' },
            ),
          ),
        },
        { description: 'The report criteria for a report of type "PATH_TO_CONVERSION".' },
      ),
    ),
    reachCriteria: t.Optional(
      t.Object(
        {
          activities: t.Optional(ActivitiesSchema),
          customRichMediaEvents: t.Optional(CustomRichMediaEventsSchema),
          dateRange: t.Optional(DateRangeSchema),
          dimensionFilters: t.Optional(
            t.Array(DimensionValueSchema, {
              description:
                'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
            }),
          ),
          dimensions: t.Optional(
            t.Array(SortedDimensionSchema, {
              description: 'The list of dimensions the report should include.',
            }),
          ),
          enableAllDimensionCombinations: t.Optional(
            t.Boolean({
              description:
                'Whether to enable all reach dimension combinations in the report. Defaults to false. If enabled, the date range of the report should be within the last 42 days.',
            }),
          ),
          metricNames: t.Optional(
            t.Array(t.String(), {
              description: 'The list of names of metrics the report should include.',
            }),
          ),
          reachByFrequencyMetricNames: t.Optional(
            t.Array(t.String(), {
              description:
                'The list of names of Reach By Frequency metrics the report should include.',
            }),
          ),
        },
        { description: 'The report criteria for a report of type "REACH".' },
      ),
    ),
    schedule: t.Optional(
      t.Object(
        {
          active: t.Optional(
            t.Boolean({
              description:
                'Whether the schedule is active or not. Must be set to either true or false.',
            }),
          ),
          every: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description:
                'Defines every how many days, weeks or months the report should be run. Needs to be set when "repeats" is either "DAILY", "WEEKLY" or "MONTHLY".',
            }),
          ),
          expirationDate: t.Optional(t.Date()),
          repeats: t.Optional(
            t.String({
              description:
                'The interval for which the report is repeated. Note: - "DAILY" also requires field "every" to be set. - "WEEKLY" also requires fields "every" and "repeatsOnWeekDays" to be set. - "MONTHLY" also requires fields "every" and "runsOnDayOfMonth" to be set. ',
            }),
          ),
          repeatsOnWeekDays: t.Optional(
            t.Array(
              t.UnionEnum(
                ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'],
                { default: undefined },
              ),
              { description: 'List of week days "WEEKLY" on which scheduled reports should run.' },
            ),
          ),
          runsOnDayOfMonth: t.Optional(
            t.UnionEnum(['DAY_OF_MONTH', 'WEEK_OF_MONTH'], {
              description:
                'Enum to define for "MONTHLY" scheduled reports whether reports should be repeated on the same day of the month as "startDate" or the same day of the week of the month. Example: If \'startDate\' is Monday, April 2nd 2012 (2012-04-02), "DAY_OF_MONTH" would run subsequent reports on the 2nd of every Month, and "WEEK_OF_MONTH" would run subsequent reports on the first Monday of the month.',
              default: undefined,
            }),
          ),
          startDate: t.Optional(t.Date()),
        },
        {
          description:
            "The report's schedule. Can only be set if the report's 'dateRange' is a relative date range and the relative date range is not \"TODAY\".",
        },
      ),
    ),
    subAccountId: t.Optional(
      t.String({ description: 'The subaccount ID to which this report belongs if applicable.' }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'STANDARD',
          'REACH',
          'PATH_TO_CONVERSION',
          'CROSS_DIMENSION_REACH',
          'FLOODLIGHT',
          'PATH',
          'PATH_ATTRIBUTION',
        ],
        { description: 'The type of the report.', default: undefined },
      ),
    ),
  },
  { description: 'Represents a Report resource.' },
)

export const ReportListSchema = t.Object(
  {
    etag: t.Optional(t.String({ description: 'The eTag of this response for caching purposes.' })),
    items: t.Optional(
      t.Array(ReportSchema, { description: 'The reports returned in this response.' }),
    ),
    kind: t.Optional(
      t.String({ description: 'The kind of list this is, in this case dfareporting#reportList.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Continuation token used to page through reports. To retrieve the next page of results, set the next request\'s "pageToken" to the value of this field. The page token is only valid for a limited amount of time and should not be persisted.',
      }),
    ),
  },
  { description: 'Represents the list of reports.' },
)

export const SiteContactSchema = t.Object(
  {
    address: t.Optional(t.String({ description: 'Address of this site contact.' })),
    contactType: t.Optional(
      t.UnionEnum(['SALES_PERSON', 'TRAFFICKER'], {
        description: 'Site contact type.',
        default: undefined,
      }),
    ),
    email: t.Optional(
      t.String({ description: 'Email address of this site contact. This is a required field.' }),
    ),
    firstName: t.Optional(t.String({ description: 'First name of this site contact.' })),
    id: t.Optional(
      t.String({
        description: 'ID of this site contact. This is a read-only, auto-generated field.',
      }),
    ),
    lastName: t.Optional(t.String({ description: 'Last name of this site contact.' })),
    phone: t.Optional(t.String({ description: 'Primary phone number of this site contact.' })),
    title: t.Optional(t.String({ description: 'Title or designation of this site contact.' })),
  },
  { description: 'Site Contact' },
)

export const SiteSettingsSchema = t.Object(
  {
    activeViewOptOut: t.Optional(
      t.Boolean({ description: 'Whether active view creatives are disabled for this site.' }),
    ),
    adBlockingOptOut: t.Optional(
      t.Boolean({
        description:
          'Whether this site opts out of ad blocking. When true, ad blocking is disabled for all placements under the site, regardless of the individual placement settings. When false, the campaign and placement settings take effect.',
      }),
    ),
    disableNewCookie: t.Optional(
      t.Boolean({ description: 'Whether new cookies are disabled for this site.' }),
    ),
    tagSetting: t.Optional(TagSettingSchema),
    videoActiveViewOptOutTemplate: t.Optional(
      t.Boolean({
        description:
          'Whether Verification and ActiveView for in-stream video creatives are disabled by default for new placements created under this site. This value will be used to populate the placement.videoActiveViewOptOut field, when no value is specified for the new placement.',
      }),
    ),
    vpaidAdapterChoiceTemplate: t.Optional(
      t.UnionEnum(['DEFAULT', 'FLASH', 'HTML5', 'BOTH'], {
        description:
          "Default VPAID adapter setting for new placements created under this site. This value will be used to populate the placements.vpaidAdapterChoice field, when no value is specified for the new placement. Controls which VPAID format the measurement adapter will use for in-stream video creatives assigned to the placement. The publisher's specifications will typically determine this setting. For VPAID creatives, the adapter format will match the VPAID format (HTML5 VPAID creatives use the HTML5 adapter). *Note:* Flash is no longer supported. This field now defaults to HTML5 when the following values are provided: FLASH, BOTH.",
        default: undefined,
      }),
    ),
  },
  { description: 'Site Settings' },
)

export const SiteCompanionSettingSchema = t.Object(
  {
    companionsDisabled: t.Optional(
      t.Boolean({ description: 'Whether companions are disabled for this site template.' }),
    ),
    enabledSizes: t.Optional(
      t.Array(SizeSchema, {
        description:
          'Allowlist of companion sizes to be served via this site template. Set this list to null or empty to serve all companion sizes.',
      }),
    ),
    imageOnly: t.Optional(
      t.Boolean({ description: 'Whether to serve only static images as companions.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#siteCompanionSetting".',
      }),
    ),
  },
  { description: 'Companion Settings' },
)

export const SiteSkippableSettingSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#siteSkippableSetting".',
      }),
    ),
    progressOffset: t.Optional(VideoOffsetSchema),
    skipOffset: t.Optional(VideoOffsetSchema),
    skippable: t.Optional(
      t.Boolean({
        description:
          'Whether the user can skip creatives served to this site. This will act as default for new placements created under this site.',
      }),
    ),
  },
  { description: 'Skippable Settings' },
)

export const SiteTranscodeSettingSchema = t.Object(
  {
    enabledVideoFormats: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'Allowlist of video formats to be served to this site template. Set this list to null or empty to serve all video formats.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#siteTranscodeSetting".',
      }),
    ),
  },
  { description: 'Transcode Settings' },
)

export const SiteVideoSettingsSchema = t.Object(
  {
    companionSettings: t.Optional(SiteCompanionSettingSchema),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#siteVideoSettings".',
      }),
    ),
    obaEnabled: t.Optional(
      t.Boolean({ description: 'Whether OBA icons are enabled for this placement.' }),
    ),
    obaSettings: t.Optional(ObaIconSchema),
    orientation: t.Optional(
      t.UnionEnum(['ANY', 'LANDSCAPE', 'PORTRAIT'], {
        description:
          'Orientation of a site template used for video. This will act as default for new placements created under this site.',
        default: undefined,
      }),
    ),
    skippableSettings: t.Optional(SiteSkippableSettingSchema),
    transcodeSettings: t.Optional(SiteTranscodeSettingSchema),
  },
  { description: 'Video Settings' },
)

export const SiteSchema = t.Object(
  {
    accountId: t.Optional(
      t.String({
        description: 'Account ID of this site. This is a read-only field that can be left blank.',
      }),
    ),
    approved: t.Optional(t.Boolean({ description: 'Whether this site is approved.' })),
    directorySiteId: t.Optional(
      t.String({
        description:
          'Directory site associated with this site. This is a required field that is read-only after insertion.',
      }),
    ),
    directorySiteIdDimensionValue: t.Optional(DimensionValueSchema),
    id: t.Optional(
      t.String({ description: 'ID of this site. This is a read-only, auto-generated field.' }),
    ),
    idDimensionValue: t.Optional(DimensionValueSchema),
    keyName: t.Optional(
      t.String({
        description: 'Key name of this site. This is a read-only, auto-generated field.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#site".',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Name of this site.This is a required field. Must be less than 128 characters long. If this site is under a subaccount, the name must be unique among sites of the same subaccount. Otherwise, this site is a top-level site, and the name must be unique among top-level sites of the same account.',
      }),
    ),
    siteContacts: t.Optional(t.Array(SiteContactSchema, { description: 'Site contacts.' })),
    siteSettings: t.Optional(SiteSettingsSchema),
    subaccountId: t.Optional(
      t.String({
        description:
          'Subaccount ID of this site. This is a read-only field that can be left blank.',
      }),
    ),
    videoSettings: t.Optional(SiteVideoSettingsSchema),
  },
  { description: 'Contains properties of a site.' },
)

export const SitesListResponseSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#sitesListResponse".',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
    sites: t.Optional(t.Array(SiteSchema, { description: 'Site collection.' })),
  },
  { description: 'Site List Response' },
)

export const SizesListResponseSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#sizesListResponse".',
      }),
    ),
    sizes: t.Optional(t.Array(SizeSchema, { description: 'Size collection.' })),
  },
  { description: 'Size List Response' },
)

export const SubaccountSchema = t.Object(
  {
    accountId: t.Optional(
      t.String({
        description:
          'ID of the account that contains this subaccount. This is a read-only field that can be left blank.',
      }),
    ),
    availablePermissionIds: t.Optional(
      t.Array(t.String(), {
        description: 'IDs of the available user role permissions for this subaccount.',
      }),
    ),
    id: t.Optional(
      t.String({
        description: 'ID of this subaccount. This is a read-only, auto-generated field.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#subaccount".',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Name of this subaccount. This is a required field. Must be less than 128 characters long and be unique among subaccounts of the same account.',
      }),
    ),
  },
  { description: 'Contains properties of a Campaign Manager subaccount.' },
)

export const SubaccountsListResponseSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#subaccountsListResponse".',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
    subaccounts: t.Optional(t.Array(SubaccountSchema, { description: 'Subaccount collection.' })),
  },
  { description: 'Subaccount List Response' },
)

export const TargetableRemarketingListSchema = t.Object(
  {
    accountId: t.Optional(
      t.String({
        description:
          'Account ID of this remarketing list. This is a read-only, auto-generated field that is only returned in GET requests.',
      }),
    ),
    active: t.Optional(
      t.Boolean({ description: 'Whether this targetable remarketing list is active.' }),
    ),
    advertiserId: t.Optional(
      t.String({
        description:
          'Dimension value for the advertiser ID that owns this targetable remarketing list.',
      }),
    ),
    advertiserIdDimensionValue: t.Optional(DimensionValueSchema),
    description: t.Optional(t.String({ description: 'Targetable remarketing list description.' })),
    id: t.Optional(t.String({ description: 'Targetable remarketing list ID.' })),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#targetableRemarketingList".',
      }),
    ),
    lifeSpan: t.Optional(
      t.String({
        description:
          'Number of days that a user should remain in the targetable remarketing list without an impression.',
      }),
    ),
    listSize: t.Optional(
      t.String({
        description: 'Number of users currently in the list. This is a read-only field.',
      }),
    ),
    listSource: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'Product from which this targetable remarketing list was originated.',
          default: undefined,
        },
      ),
    ),
    name: t.Optional(
      t.String({
        description:
          'Name of the targetable remarketing list. Is no greater than 128 characters long.',
      }),
    ),
    subaccountId: t.Optional(
      t.String({
        description:
          'Subaccount ID of this remarketing list. This is a read-only, auto-generated field that is only returned in GET requests.',
      }),
    ),
  },
  {
    description:
      'Contains properties of a targetable remarketing list. Remarketing enables you to create lists of users who have performed specific actions on a site, then target ads to members of those lists. This resource is a read-only view of a remarketing list to be used to faciliate targeting ads to specific lists. Remarketing lists that are owned by your advertisers and those that are shared to your advertisers or account are accessible via this resource. To manage remarketing lists that are owned by your advertisers, use the RemarketingLists resource.',
  },
)

export const TargetableRemarketingListsListResponseSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#targetableRemarketingListsListResponse".',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
    targetableRemarketingLists: t.Optional(
      t.Array(TargetableRemarketingListSchema, {
        description: 'Targetable remarketing list collection.',
      }),
    ),
  },
  { description: 'Targetable remarketing list response' },
)

export const TargetingTemplateSchema = t.Object(
  {
    accountId: t.Optional(
      t.String({
        description:
          'Account ID of this targeting template. This field, if left unset, will be auto-generated on insert and is read-only after insert.',
      }),
    ),
    advertiserId: t.Optional(
      t.String({
        description:
          'Advertiser ID of this targeting template. This is a required field on insert and is read-only after insert.',
      }),
    ),
    advertiserIdDimensionValue: t.Optional(DimensionValueSchema),
    dayPartTargeting: t.Optional(DayPartTargetingSchema),
    geoTargeting: t.Optional(GeoTargetingSchema),
    id: t.Optional(
      t.String({
        description: 'ID of this targeting template. This is a read-only, auto-generated field.',
      }),
    ),
    keyValueTargetingExpression: t.Optional(KeyValueTargetingExpressionSchema),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#targetingTemplate".',
      }),
    ),
    languageTargeting: t.Optional(LanguageTargetingSchema),
    listTargetingExpression: t.Optional(ListTargetingExpressionSchema),
    name: t.Optional(
      t.String({
        description:
          'Name of this targeting template. This field is required. It must be less than 256 characters long and unique within an advertiser.',
      }),
    ),
    subaccountId: t.Optional(
      t.String({
        description:
          'Subaccount ID of this targeting template. This field, if left unset, will be auto-generated on insert and is read-only after insert.',
      }),
    ),
    technologyTargeting: t.Optional(TechnologyTargetingSchema),
  },
  {
    description:
      'Contains properties of a targeting template. A targeting template encapsulates targeting information which can be reused across multiple ads.',
  },
)

export const TargetingTemplatesListResponseSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#targetingTemplatesListResponse".',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
    targetingTemplates: t.Optional(
      t.Array(TargetingTemplateSchema, { description: 'Targeting template collection.' }),
    ),
  },
  { description: 'Targeting Template List Response' },
)

export const UserProfileSchema = t.Object(
  {
    accountId: t.Optional(
      t.String({ description: 'The account ID to which this profile belongs.' }),
    ),
    accountName: t.Optional(t.String({ description: 'The account name this profile belongs to.' })),
    etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userProfile".',
      }),
    ),
    profileId: t.Optional(t.String({ description: 'The unique ID of the user profile.' })),
    subAccountId: t.Optional(
      t.String({ description: 'The sub account ID this profile belongs to if applicable.' }),
    ),
    subAccountName: t.Optional(
      t.String({ description: 'The sub account name this profile belongs to if applicable.' }),
    ),
    userName: t.Optional(t.String({ description: 'The user name.' })),
  },
  {
    description:
      'A UserProfile resource lets you list all DFA user profiles that are associated with a Google user account. The profile_id needs to be specified in other API requests. ',
  },
)

export const UserProfileListSchema = t.Object(
  {
    etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
    items: t.Optional(
      t.Array(UserProfileSchema, { description: 'The user profiles returned in this response.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userProfileList".',
      }),
    ),
  },
  { description: 'Represents the list of user profiles.' },
)

export const UserRolePermissionSchema = t.Object(
  {
    availability: t.Optional(
      t.UnionEnum(
        [
          'NOT_AVAILABLE_BY_DEFAULT',
          'ACCOUNT_BY_DEFAULT',
          'SUBACCOUNT_AND_ACCOUNT_BY_DEFAULT',
          'ACCOUNT_ALWAYS',
          'SUBACCOUNT_AND_ACCOUNT_ALWAYS',
          'USER_PROFILE_ONLY',
        ],
        { description: 'Levels of availability for a user role permission.', default: undefined },
      ),
    ),
    id: t.Optional(t.String({ description: 'ID of this user role permission.' })),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userRolePermission".',
      }),
    ),
    name: t.Optional(t.String({ description: 'Name of this user role permission.' })),
    permissionGroupId: t.Optional(
      t.String({
        description: 'ID of the permission group that this user role permission belongs to.',
      }),
    ),
  },
  { description: 'Contains properties of a user role permission.' },
)

export const UserRoleSchema = t.Object(
  {
    accountId: t.Optional(
      t.String({
        description:
          'Account ID of this user role. This is a read-only field that can be left blank.',
      }),
    ),
    defaultUserRole: t.Optional(
      t.Boolean({
        description:
          'Whether this is a default user role. Default user roles are created by the system for the account/subaccount and cannot be modified or deleted. Each default user role comes with a basic set of preassigned permissions.',
      }),
    ),
    id: t.Optional(
      t.String({ description: 'ID of this user role. This is a read-only, auto-generated field.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userRole".',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Name of this user role. This is a required field. Must be less than 256 characters long. If this user role is under a subaccount, the name must be unique among sites of the same subaccount. Otherwise, this user role is a top-level user role, and the name must be unique among top-level user roles of the same account.',
      }),
    ),
    parentUserRoleId: t.Optional(
      t.String({
        description:
          'ID of the user role that this user role is based on or copied from. This is a required field.',
      }),
    ),
    permissions: t.Optional(
      t.Array(UserRolePermissionSchema, {
        description: 'List of permissions associated with this user role.',
      }),
    ),
    subaccountId: t.Optional(
      t.String({
        description:
          'Subaccount ID of this user role. This is a read-only field that can be left blank.',
      }),
    ),
  },
  { description: 'Contains properties of auser role, which is used to manage user access.' },
)

export const UserRolePermissionGroupSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'ID of this user role permission.' })),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userRolePermissionGroup".',
      }),
    ),
    name: t.Optional(t.String({ description: 'Name of this user role permission group.' })),
  },
  { description: 'Represents a grouping of related user role permissions.' },
)

export const UserRolePermissionGroupsListResponseSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userRolePermissionGroupsListResponse".',
      }),
    ),
    userRolePermissionGroups: t.Optional(
      t.Array(UserRolePermissionGroupSchema, {
        description: 'User role permission group collection.',
      }),
    ),
  },
  { description: 'User Role Permission Group List Response' },
)

export const UserRolePermissionsListResponseSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userRolePermissionsListResponse".',
      }),
    ),
    userRolePermissions: t.Optional(
      t.Array(UserRolePermissionSchema, { description: 'User role permission collection.' }),
    ),
  },
  { description: 'User Role Permission List Response' },
)

export const UserRolesListResponseSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userRolesListResponse".',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
    userRoles: t.Optional(t.Array(UserRoleSchema, { description: 'User role collection.' })),
  },
  { description: 'User Role List Response' },
)

export const VideoFormatSchema = t.Object(
  {
    fileType: t.Optional(
      t.UnionEnum(['FLV', 'THREEGPP', 'MP4', 'WEBM', 'M3U8'], {
        description: 'File type of the video format.',
        default: undefined,
      }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'ID of the video format.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#videoFormat".',
      }),
    ),
    resolution: t.Optional(SizeSchema),
    targetBitRate: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The target bit rate of this video format.',
      }),
    ),
  },
  { description: 'Contains information about supported video formats.' },
)

export const VideoFormatsListResponseSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#videoFormatsListResponse".',
      }),
    ),
    videoFormats: t.Optional(
      t.Array(VideoFormatSchema, { description: 'Video format collection.' }),
    ),
  },
  { description: 'Video Format List Response' },
)
