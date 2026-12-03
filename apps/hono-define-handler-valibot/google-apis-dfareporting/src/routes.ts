import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const LookbackConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      clickDuration: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Lookback window, in days, from the last time a given user clicked on one of your ads. If you enter 0, clicks will not be considered as triggering events for floodlight tracking. If you leave this field blank, the default value for your account will be used. Acceptable values are 0 to 90, inclusive.',
        ),
      ),
      postImpressionActivitiesDuration: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Lookback window, in days, from the last time a given user viewed one of your ads. If you enter 0, impressions will not be considered as triggering events for floodlight tracking. If you leave this field blank, the default value for your account will be used. Acceptable values are 0 to 90, inclusive.',
        ),
      ),
    }),
  ),
  v.description('Lookback configuration settings.'),
)

export type LookbackConfiguration = v.InferOutput<typeof LookbackConfigurationSchema>

export const ReportsConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      exposureToConversionEnabled: v.pipe(
        v.boolean(),
        v.description(
          'Whether the exposure to conversion report is enabled. This report shows detailed pathway information on up to 10 of the most recent ad exposures seen by a user before converting.',
        ),
      ),
      lookbackConfiguration: v.pipe(
        LookbackConfigurationSchema,
        v.description('Default lookback windows for new advertisers in this account.'),
      ),
      reportGenerationTimeZoneId: v.pipe(
        v.string(),
        v.description(
          'Report generation time zone ID of this account. This is a required field that can only be changed by a superuser. Acceptable values are: - "1" for "America/New_York" - "2" for "Europe/London" - "3" for "Europe/Paris" - "4" for "Africa/Johannesburg" - "5" for "Asia/Jerusalem" - "6" for "Asia/Shanghai" - "7" for "Asia/Hong_Kong" - "8" for "Asia/Tokyo" - "9" for "Australia/Sydney" - "10" for "Asia/Dubai" - "11" for "America/Los_Angeles" - "12" for "Pacific/Auckland" - "13" for "America/Sao_Paulo" - "16" for "America/Asuncion" - "17" for "America/Chicago" - "18" for "America/Denver" - "19" for "America/St_Johns" - "20" for "Asia/Dhaka" - "21" for "Asia/Jakarta" - "22" for "Asia/Kabul" - "23" for "Asia/Karachi" - "24" for "Asia/Calcutta" - "25" for "Asia/Pyongyang" - "26" for "Asia/Rangoon" - "27" for "Atlantic/Cape_Verde" - "28" for "Atlantic/South_Georgia" - "29" for "Australia/Adelaide" - "30" for "Australia/Lord_Howe" - "31" for "Europe/Moscow" - "32" for "Pacific/Kiritimati" - "35" for "Pacific/Norfolk" - "36" for "Pacific/Tongatapu" ',
        ),
      ),
    }),
  ),
  v.description('Reporting Configuration'),
)

export type ReportsConfiguration = v.InferOutput<typeof ReportsConfigurationSchema>

export const AccountSchema = v.pipe(
  v.partial(
    v.object({
      accountPermissionIds: v.pipe(
        v.array(v.string()),
        v.description('Account permissions assigned to this account.'),
      ),
      accountProfile: v.pipe(
        v.picklist(['ACCOUNT_PROFILE_BASIC', 'ACCOUNT_PROFILE_STANDARD']),
        v.description(
          'Profile for this account. This is a read-only field that can be left blank.',
        ),
      ),
      active: v.pipe(v.boolean(), v.description('Whether this account is active.')),
      activeAdsLimitTier: v.pipe(
        v.picklist([
          'ACTIVE_ADS_TIER_40K',
          'ACTIVE_ADS_TIER_75K',
          'ACTIVE_ADS_TIER_100K',
          'ACTIVE_ADS_TIER_200K',
          'ACTIVE_ADS_TIER_300K',
          'ACTIVE_ADS_TIER_500K',
          'ACTIVE_ADS_TIER_750K',
          'ACTIVE_ADS_TIER_1M',
        ]),
        v.description('Maximum number of active ads allowed for this account.'),
      ),
      activeViewOptOut: v.pipe(
        v.boolean(),
        v.description(
          'Whether to serve creatives with Active View tags. If disabled, viewability data will not be available for any impressions.',
        ),
      ),
      availablePermissionIds: v.pipe(
        v.array(v.string()),
        v.description('User role permissions available to the user roles of this account.'),
      ),
      countryId: v.pipe(
        v.string(),
        v.description('ID of the country associated with this account.'),
      ),
      currencyId: v.pipe(
        v.string(),
        v.description(
          'ID of currency associated with this account. This is a required field. Acceptable values are: - "1" for USD - "2" for GBP - "3" for ESP - "4" for SEK - "5" for CAD - "6" for JPY - "7" for DEM - "8" for AUD - "9" for FRF - "10" for ITL - "11" for DKK - "12" for NOK - "13" for FIM - "14" for ZAR - "15" for IEP - "16" for NLG - "17" for EUR - "18" for KRW - "19" for TWD - "20" for SGD - "21" for CNY - "22" for HKD - "23" for NZD - "24" for MYR - "25" for BRL - "26" for PTE - "28" for CLP - "29" for TRY - "30" for ARS - "31" for PEN - "32" for ILS - "33" for CHF - "34" for VEF - "35" for COP - "36" for GTQ - "37" for PLN - "39" for INR - "40" for THB - "41" for IDR - "42" for CZK - "43" for RON - "44" for HUF - "45" for RUB - "46" for AED - "47" for BGN - "48" for HRK - "49" for MXN - "50" for NGN - "51" for EGP ',
        ),
      ),
      defaultCreativeSizeId: v.pipe(
        v.string(),
        v.description('Default placement dimensions for this account.'),
      ),
      description: v.pipe(v.string(), v.description('Description of this account.')),
      id: v.pipe(
        v.string(),
        v.description('ID of this account. This is a read-only, auto-generated field.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#account".',
        ),
      ),
      locale: v.pipe(
        v.string(),
        v.description(
          'Locale of this account. Acceptable values are: - "cs" (Czech) - "de" (German) - "en" (English) - "en-GB" (English United Kingdom) - "es" (Spanish) - "fr" (French) - "it" (Italian) - "ja" (Japanese) - "ko" (Korean) - "pl" (Polish) - "pt-BR" (Portuguese Brazil) - "ru" (Russian) - "sv" (Swedish) - "tr" (Turkish) - "zh-CN" (Chinese Simplified) - "zh-TW" (Chinese Traditional) ',
        ),
      ),
      maximumImageSize: v.pipe(
        v.string(),
        v.description(
          'Maximum image size allowed for this account, in kilobytes. Value must be greater than or equal to 1.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of this account. This is a required field, and must be less than 128 characters long and be globally unique.',
        ),
      ),
      nielsenOcrEnabled: v.pipe(
        v.boolean(),
        v.description(
          'Whether campaigns created in this account will be enabled for Nielsen OCR reach ratings by default.',
        ),
      ),
      reportsConfiguration: v.pipe(
        ReportsConfigurationSchema,
        v.description('Reporting configuration of this account.'),
      ),
      shareReportsWithTwitter: v.pipe(
        v.boolean(),
        v.description('Share Path to Conversion reports with Twitter.'),
      ),
      teaserSizeLimit: v.pipe(
        v.string(),
        v.description(
          'File size limit in kilobytes of Rich Media teaser creatives. Acceptable values are 1 to 10240, inclusive.',
        ),
      ),
    }),
  ),
  v.description('Contains properties of a Campaign Manager account.'),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const AccountActiveAdSummarySchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(v.string(), v.description('ID of the account.')),
      activeAds: v.pipe(v.string(), v.description('Ads that have been activated for the account')),
      activeAdsLimitTier: v.pipe(
        v.picklist([
          'ACTIVE_ADS_TIER_40K',
          'ACTIVE_ADS_TIER_75K',
          'ACTIVE_ADS_TIER_100K',
          'ACTIVE_ADS_TIER_200K',
          'ACTIVE_ADS_TIER_300K',
          'ACTIVE_ADS_TIER_500K',
          'ACTIVE_ADS_TIER_750K',
          'ACTIVE_ADS_TIER_1M',
        ]),
        v.description('Maximum number of active ads allowed for the account.'),
      ),
      availableAds: v.pipe(v.string(), v.description('Ads that can be activated for the account.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountActiveAdSummary".',
        ),
      ),
    }),
  ),
  v.description('Gets a summary of active ads in an account.'),
)

export type AccountActiveAdSummary = v.InferOutput<typeof AccountActiveAdSummarySchema>

export const AccountPermissionSchema = v.pipe(
  v.partial(
    v.object({
      accountProfiles: v.pipe(
        v.array(v.picklist(['ACCOUNT_PROFILE_BASIC', 'ACCOUNT_PROFILE_STANDARD'])),
        v.description(
          'Account profiles associated with this account permission. Possible values are: - "ACCOUNT_PROFILE_BASIC" - "ACCOUNT_PROFILE_STANDARD" ',
        ),
      ),
      id: v.pipe(v.string(), v.description('ID of this account permission.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountPermission".',
        ),
      ),
      level: v.pipe(
        v.picklist(['USER', 'ADMINISTRATOR']),
        v.description('Administrative level required to enable this account permission.'),
      ),
      name: v.pipe(v.string(), v.description('Name of this account permission.')),
      permissionGroupId: v.pipe(
        v.string(),
        v.description('Permission group of this account permission.'),
      ),
    }),
  ),
  v.description(
    'AccountPermissions contains information about a particular account permission. Some features of Campaign Manager require an account permission to be present in the account.',
  ),
)

export type AccountPermission = v.InferOutput<typeof AccountPermissionSchema>

export const AccountPermissionGroupSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('ID of this account permission group.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountPermissionGroup".',
        ),
      ),
      name: v.pipe(v.string(), v.description('Name of this account permission group.')),
    }),
  ),
  v.description(
    'AccountPermissionGroups contains a mapping of permission group IDs to names. A permission group is a grouping of account permissions.',
  ),
)

export type AccountPermissionGroup = v.InferOutput<typeof AccountPermissionGroupSchema>

export const AccountPermissionGroupsListResponseSchema = v.pipe(
  v.partial(
    v.object({
      accountPermissionGroups: v.pipe(
        v.array(AccountPermissionGroupSchema),
        v.description('Account permission group collection.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountPermissionGroupsListResponse".',
        ),
      ),
    }),
  ),
  v.description('Account Permission Group List Response'),
)

export type AccountPermissionGroupsListResponse = v.InferOutput<
  typeof AccountPermissionGroupsListResponseSchema
>

export const AccountPermissionsListResponseSchema = v.pipe(
  v.partial(
    v.object({
      accountPermissions: v.pipe(
        v.array(AccountPermissionSchema),
        v.description('Account permission collection.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountPermissionsListResponse".',
        ),
      ),
    }),
  ),
  v.description('Account Permission List Response'),
)

export type AccountPermissionsListResponse = v.InferOutput<
  typeof AccountPermissionsListResponseSchema
>

export const ObjectFilterSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#objectFilter".',
        ),
      ),
      objectIds: v.pipe(
        v.array(v.string()),
        v.description(
          'Applicable when status is ASSIGNED. The user has access to objects with these object IDs.',
        ),
      ),
      status: v.pipe(
        v.picklist(['NONE', 'ASSIGNED', 'ALL']),
        v.description(
          'Status of the filter. NONE means the user has access to none of the objects. ALL means the user has access to all objects. ASSIGNED means the user has access to the objects with IDs in the objectIds list.',
        ),
      ),
    }),
  ),
  v.description('Object Filter.'),
)

export type ObjectFilter = v.InferOutput<typeof ObjectFilterSchema>

export const AccountUserProfileSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(
        v.string(),
        v.description(
          'Account ID of the user profile. This is a read-only field that can be left blank.',
        ),
      ),
      active: v.pipe(
        v.boolean(),
        v.description(
          'Whether this user profile is active. This defaults to false, and must be set true on insert for the user profile to be usable.',
        ),
      ),
      advertiserFilter: v.pipe(
        ObjectFilterSchema,
        v.description('Filter that describes which advertisers are visible to the user profile.'),
      ),
      campaignFilter: v.pipe(
        ObjectFilterSchema,
        v.description('Filter that describes which campaigns are visible to the user profile.'),
      ),
      comments: v.pipe(v.string(), v.description('Comments for this user profile.')),
      email: v.pipe(
        v.string(),
        v.description(
          'Email of the user profile. The email addresss must be linked to a Google Account. This field is required on insertion and is read-only after insertion.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('ID of the user profile. This is a read-only, auto-generated field.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountUserProfile".',
        ),
      ),
      locale: v.pipe(
        v.string(),
        v.description(
          'Locale of the user profile. This is a required field. Acceptable values are: - "cs" (Czech) - "de" (German) - "en" (English) - "en-GB" (English United Kingdom) - "es" (Spanish) - "fr" (French) - "it" (Italian) - "ja" (Japanese) - "ko" (Korean) - "pl" (Polish) - "pt-BR" (Portuguese Brazil) - "ru" (Russian) - "sv" (Swedish) - "tr" (Turkish) - "zh-CN" (Chinese Simplified) - "zh-TW" (Chinese Traditional) ',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of the user profile. This is a required field. Must be less than 64 characters long, must be globally unique, and cannot contain whitespace or any of the following characters: "&;<>"#%,".',
        ),
      ),
      siteFilter: v.pipe(
        ObjectFilterSchema,
        v.description('Filter that describes which sites are visible to the user profile.'),
      ),
      subaccountId: v.pipe(
        v.string(),
        v.description(
          'Subaccount ID of the user profile. This is a read-only field that can be left blank.',
        ),
      ),
      traffickerType: v.pipe(
        v.picklist(['INTERNAL_NON_TRAFFICKER', 'INTERNAL_TRAFFICKER', 'EXTERNAL_TRAFFICKER']),
        v.description('Trafficker type of this user profile. This is a read-only field.'),
      ),
      userAccessType: v.pipe(
        v.picklist(['NORMAL_USER', 'SUPER_USER', 'INTERNAL_ADMINISTRATOR', 'READ_ONLY_SUPER_USER']),
        v.description(
          'User type of the user profile. This is a read-only field that can be left blank.',
        ),
      ),
      userRoleFilter: v.pipe(
        ObjectFilterSchema,
        v.description('Filter that describes which user roles are visible to the user profile.'),
      ),
      userRoleId: v.pipe(
        v.string(),
        v.description('User role ID of the user profile. This is a required field.'),
      ),
    }),
  ),
  v.description(
    'AccountUserProfiles contains properties of a Campaign Manager user profile. This resource is specifically for managing user profiles, whereas UserProfiles is for accessing the API.',
  ),
)

export type AccountUserProfile = v.InferOutput<typeof AccountUserProfileSchema>

export const AccountUserProfilesListResponseSchema = v.pipe(
  v.partial(
    v.object({
      accountUserProfiles: v.pipe(
        v.array(AccountUserProfileSchema),
        v.description('Account user profile collection.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountUserProfilesListResponse".',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Pagination token to be used for the next list operation.'),
      ),
    }),
  ),
  v.description('Account User Profile List Response'),
)

export type AccountUserProfilesListResponse = v.InferOutput<
  typeof AccountUserProfilesListResponseSchema
>

export const AccountsListResponseSchema = v.pipe(
  v.partial(
    v.object({
      accounts: v.pipe(v.array(AccountSchema), v.description('Account collection.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountsListResponse".',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Pagination token to be used for the next list operation.'),
      ),
    }),
  ),
  v.description('Account List Response'),
)

export type AccountsListResponse = v.InferOutput<typeof AccountsListResponseSchema>

export const DimensionValueSchema = v.pipe(
  v.partial(
    v.object({
      dimensionName: v.pipe(v.string(), v.description('The name of the dimension.')),
      etag: v.pipe(v.string(), v.description('The eTag of this response for caching purposes.')),
      id: v.pipe(v.string(), v.description('The ID associated with the value if available.')),
      kind: v.pipe(
        v.string(),
        v.description('The kind of resource this is, in this case dfareporting#dimensionValue.'),
      ),
      matchType: v.pipe(
        v.picklist(['EXACT', 'BEGINS_WITH', 'CONTAINS', 'WILDCARD_EXPRESSION']),
        v.description(
          "Determines how the 'value' field is matched when filtering. If not specified, defaults to EXACT. If set to WILDCARD_EXPRESSION, '*' is allowed as a placeholder for variable length character sequences, and it can be escaped with a backslash. Note, only paid search dimensions ('dfa:paidSearch*') allow a matchType other than EXACT.",
        ),
      ),
      value: v.pipe(v.string(), v.description('The value of the dimension.')),
    }),
  ),
  v.description('Represents a DimensionValue resource.'),
)

export type DimensionValue = v.InferOutput<typeof DimensionValueSchema>

export const ActivitiesSchema = v.pipe(
  v.partial(
    v.object({
      filters: v.pipe(
        v.array(DimensionValueSchema),
        v.description(
          'List of activity filters. The dimension values need to be all either of type "dfa:activity" or "dfa:activityGroup".',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description('The kind of resource this is, in this case dfareporting#activities.'),
      ),
      metricNames: v.pipe(
        v.array(v.string()),
        v.description('List of names of floodlight activity metrics.'),
      ),
    }),
  ),
  v.description('Represents an activity group.'),
)

export type Activities = v.InferOutput<typeof ActivitiesSchema>

export const ClickThroughUrlSchema = v.pipe(
  v.partial(
    v.object({
      computedClickThroughUrl: v.pipe(
        v.string(),
        v.description(
          "Read-only convenience field representing the actual URL that will be used for this click-through. The URL is computed as follows: - If defaultLandingPage is enabled then the campaign's default landing page URL is assigned to this field. - If defaultLandingPage is not enabled and a landingPageId is specified then that landing page's URL is assigned to this field. - If neither of the above cases apply, then the customClickThroughUrl is assigned to this field. ",
        ),
      ),
      customClickThroughUrl: v.pipe(
        v.string(),
        v.description(
          'Custom click-through URL. Applicable if the defaultLandingPage field is set to false and the landingPageId field is left unset.',
        ),
      ),
      defaultLandingPage: v.pipe(
        v.boolean(),
        v.description('Whether the campaign default landing page is used.'),
      ),
      landingPageId: v.pipe(
        v.string(),
        v.description(
          'ID of the landing page for the click-through URL. Applicable if the defaultLandingPage field is set to false.',
        ),
      ),
    }),
  ),
  v.description('Click-through URL'),
)

export type ClickThroughUrl = v.InferOutput<typeof ClickThroughUrlSchema>

export const ClickThroughUrlSuffixPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      clickThroughUrlSuffix: v.pipe(
        v.string(),
        v.description(
          "Click-through URL suffix to apply to all ads in this entity's scope. Must be less than 128 characters long.",
        ),
      ),
      overrideInheritedSuffix: v.pipe(
        v.boolean(),
        v.description(
          'Whether this entity should override the inherited click-through URL suffix with its own defined value.',
        ),
      ),
    }),
  ),
  v.description('Click Through URL Suffix settings.'),
)

export type ClickThroughUrlSuffixProperties = v.InferOutput<
  typeof ClickThroughUrlSuffixPropertiesSchema
>

export const LastModifiedInfoSchema = v.pipe(
  v.partial(
    v.object({
      time: v.pipe(
        v.string(),
        v.description('Timestamp of the last change in milliseconds since epoch.'),
      ),
    }),
  ),
  v.description('Modification timestamp.'),
)

export type LastModifiedInfo = v.InferOutput<typeof LastModifiedInfoSchema>

export const CreativeGroupAssignmentSchema = v.pipe(
  v.partial(
    v.object({
      creativeGroupId: v.pipe(
        v.string(),
        v.description('ID of the creative group to be assigned.'),
      ),
      creativeGroupNumber: v.pipe(
        v.picklist(['CREATIVE_GROUP_ONE', 'CREATIVE_GROUP_TWO']),
        v.description('Creative group number of the creative group assignment.'),
      ),
    }),
  ),
  v.description('Creative Group Assignment.'),
)

export type CreativeGroupAssignment = v.InferOutput<typeof CreativeGroupAssignmentSchema>

export const CompanionClickThroughOverrideSchema = v.pipe(
  v.partial(
    v.object({
      clickThroughUrl: v.pipe(
        ClickThroughUrlSchema,
        v.description('Click-through URL of this companion click-through override.'),
      ),
      creativeId: v.pipe(
        v.string(),
        v.description('ID of the creative for this companion click-through override.'),
      ),
    }),
  ),
  v.description('Companion Click-through override.'),
)

export type CompanionClickThroughOverride = v.InferOutput<
  typeof CompanionClickThroughOverrideSchema
>

export const RichMediaExitOverrideSchema = v.pipe(
  v.partial(
    v.object({
      clickThroughUrl: v.pipe(
        ClickThroughUrlSchema,
        v.description(
          'Click-through URL of this rich media exit override. Applicable if the enabled field is set to true.',
        ),
      ),
      enabled: v.pipe(
        v.boolean(),
        v.description(
          'Whether to use the clickThroughUrl. If false, the creative-level exit will be used.',
        ),
      ),
      exitId: v.pipe(
        v.string(),
        v.description('ID for the override to refer to a specific exit in the creative.'),
      ),
    }),
  ),
  v.description('Rich Media Exit Override.'),
)

export type RichMediaExitOverride = v.InferOutput<typeof RichMediaExitOverrideSchema>

export const CreativeAssignmentSchema = v.pipe(
  v.partial(
    v.object({
      active: v.pipe(
        v.boolean(),
        v.description(
          "Whether this creative assignment is active. When true, the creative will be included in the ad's rotation.",
        ),
      ),
      applyEventTags: v.pipe(
        v.boolean(),
        v.description(
          'Whether applicable event tags should fire when this creative assignment is rendered. If this value is unset when the ad is inserted or updated, it will default to true for all creative types EXCEPT for INTERNAL_REDIRECT, INTERSTITIAL_INTERNAL_REDIRECT, and INSTREAM_VIDEO.',
        ),
      ),
      clickThroughUrl: v.pipe(
        ClickThroughUrlSchema,
        v.description('Click-through URL of the creative assignment.'),
      ),
      companionCreativeOverrides: v.pipe(
        v.array(CompanionClickThroughOverrideSchema),
        v.description(
          'Companion creative overrides for this creative assignment. Applicable to video ads.',
        ),
      ),
      creativeGroupAssignments: v.pipe(
        v.array(CreativeGroupAssignmentSchema),
        v.description(
          'Creative group assignments for this creative assignment. Only one assignment per creative group number is allowed for a maximum of two assignments.',
        ),
      ),
      creativeId: v.pipe(
        v.string(),
        v.description('ID of the creative to be assigned. This is a required field.'),
      ),
      creativeIdDimensionValue: v.pipe(
        DimensionValueSchema,
        v.description(
          'Dimension value for the ID of the creative. This is a read-only, auto-generated field.',
        ),
      ),
      endTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      richMediaExitOverrides: v.pipe(
        v.array(RichMediaExitOverrideSchema),
        v.description(
          'Rich media exit overrides for this creative assignment. Applicable when the creative type is any of the following: - DISPLAY - RICH_MEDIA_INPAGE - RICH_MEDIA_INPAGE_FLOATING - RICH_MEDIA_IM_EXPAND - RICH_MEDIA_EXPANDING - RICH_MEDIA_INTERSTITIAL_FLOAT - RICH_MEDIA_MOBILE_IN_APP - RICH_MEDIA_MULTI_FLOATING - RICH_MEDIA_PEEL_DOWN - VPAID_LINEAR - VPAID_NON_LINEAR ',
        ),
      ),
      sequence: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Sequence number of the creative assignment, applicable when the rotation type is CREATIVE_ROTATION_TYPE_SEQUENTIAL. Acceptable values are 1 to 65535, inclusive.',
        ),
      ),
      sslCompliant: v.pipe(
        v.boolean(),
        v.description(
          'Whether the creative to be assigned is SSL-compliant. This is a read-only field that is auto-generated when the ad is inserted or updated.',
        ),
      ),
      startTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      weight: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Weight of the creative assignment, applicable when the rotation type is CREATIVE_ROTATION_TYPE_RANDOM. Value must be greater than or equal to 1.',
        ),
      ),
    }),
  ),
  v.description('Creative Assignment.'),
)

export type CreativeAssignment = v.InferOutput<typeof CreativeAssignmentSchema>

export const CreativeRotationSchema = v.pipe(
  v.partial(
    v.object({
      creativeAssignments: v.pipe(
        v.array(CreativeAssignmentSchema),
        v.description('Creative assignments in this creative rotation.'),
      ),
      creativeOptimizationConfigurationId: v.pipe(
        v.string(),
        v.description(
          "Creative optimization configuration that is used by this ad. It should refer to one of the existing optimization configurations in the ad's campaign. If it is unset or set to 0, then the campaign's default optimization configuration will be used for this ad.",
        ),
      ),
      type: v.pipe(
        v.picklist(['CREATIVE_ROTATION_TYPE_SEQUENTIAL', 'CREATIVE_ROTATION_TYPE_RANDOM']),
        v.description(
          'Type of creative rotation. Can be used to specify whether to use sequential or random rotation.',
        ),
      ),
      weightCalculationStrategy: v.pipe(
        v.picklist([
          'WEIGHT_STRATEGY_EQUAL',
          'WEIGHT_STRATEGY_CUSTOM',
          'WEIGHT_STRATEGY_HIGHEST_CTR',
          'WEIGHT_STRATEGY_OPTIMIZED',
        ]),
        v.description('Strategy for calculating weights. Used with CREATIVE_ROTATION_TYPE_RANDOM.'),
      ),
    }),
  ),
  v.description('Creative Rotation.'),
)

export type CreativeRotation = v.InferOutput<typeof CreativeRotationSchema>

export const DayPartTargetingSchema = v.pipe(
  v.partial(
    v.object({
      daysOfWeek: v.pipe(
        v.array(
          v.picklist([
            'MONDAY',
            'TUESDAY',
            'WEDNESDAY',
            'THURSDAY',
            'FRIDAY',
            'SATURDAY',
            'SUNDAY',
          ]),
        ),
        v.description(
          'Days of the week when the ad will serve. Acceptable values are: - "SUNDAY" - "MONDAY" - "TUESDAY" - "WEDNESDAY" - "THURSDAY" - "FRIDAY" - "SATURDAY" ',
        ),
      ),
      hoursOfDay: v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.description(
          'Hours of the day when the ad will serve, where 0 is midnight to 1 AM and 23 is 11 PM to midnight. Can be specified with days of week, in which case the ad would serve during these hours on the specified days. For example if Monday, Wednesday, Friday are the days of week specified and 9-10am, 3-5pm (hours 9, 15, and 16) is specified, the ad would serve Monday, Wednesdays, and Fridays at 9-10am and 3-5pm. Acceptable values are 0 to 23, inclusive.',
        ),
      ),
      userLocalTime: v.pipe(
        v.boolean(),
        v.description(
          "Whether or not to use the user's local time. If false, the America/New York time zone applies.",
        ),
      ),
    }),
  ),
  v.description('Day Part Targeting.'),
)

export type DayPartTargeting = v.InferOutput<typeof DayPartTargetingSchema>

export const DefaultClickThroughEventTagPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      defaultClickThroughEventTagId: v.pipe(
        v.string(),
        v.description(
          "ID of the click-through event tag to apply to all ads in this entity's scope.",
        ),
      ),
      overrideInheritedEventTag: v.pipe(
        v.boolean(),
        v.description(
          'Whether this entity should override the inherited default click-through event tag with its own defined value.',
        ),
      ),
    }),
  ),
  v.description(
    "Properties of inheriting and overriding the default click-through event tag. A campaign may override the event tag defined at the advertiser level, and an ad may also override the campaign's setting further.",
  ),
)

export type DefaultClickThroughEventTagProperties = v.InferOutput<
  typeof DefaultClickThroughEventTagPropertiesSchema
>

export const FrequencyCapSchema = v.pipe(
  v.partial(
    v.object({
      duration: v.pipe(
        v.string(),
        v.description(
          'Duration of time, in seconds, for this frequency cap. The maximum duration is 90 days. Acceptable values are 1 to 7776000, inclusive.',
        ),
      ),
      impressions: v.pipe(
        v.string(),
        v.description(
          'Number of times an individual user can be served the ad within the specified duration. Acceptable values are 1 to 15, inclusive.',
        ),
      ),
    }),
  ),
  v.description('Frequency Cap.'),
)

export type FrequencyCap = v.InferOutput<typeof FrequencyCapSchema>

export const DeliveryScheduleSchema = v.pipe(
  v.partial(
    v.object({
      frequencyCap: v.pipe(
        FrequencyCapSchema,
        v.description(
          'Limit on the number of times an individual user can be served the ad within a specified period of time.',
        ),
      ),
      hardCutoff: v.pipe(
        v.boolean(),
        v.description(
          'Whether or not hard cutoff is enabled. If true, the ad will not serve after the end date and time. Otherwise the ad will continue to be served until it has reached its delivery goals.',
        ),
      ),
      impressionRatio: v.pipe(
        v.string(),
        v.description(
          'Impression ratio for this ad. This ratio determines how often each ad is served relative to the others. For example, if ad A has an impression ratio of 1 and ad B has an impression ratio of 3, then Campaign Manager will serve ad B three times as often as ad A. Acceptable values are 1 to 10, inclusive.',
        ),
      ),
      priority: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'Serving priority of an ad, with respect to other ads. The lower the priority number, the greater the priority with which it is served.',
        ),
      ),
    }),
  ),
  v.description('Delivery Schedule.'),
)

export type DeliverySchedule = v.InferOutput<typeof DeliveryScheduleSchema>

export const EventTagOverrideSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(v.boolean(), v.description('Whether this override is enabled.')),
      id: v.pipe(
        v.string(),
        v.description('ID of this event tag override. This is a read-only, auto-generated field.'),
      ),
    }),
  ),
  v.description('Event tag override information.'),
)

export type EventTagOverride = v.InferOutput<typeof EventTagOverrideSchema>

export const CitySchema = v.pipe(
  v.partial(
    v.object({
      countryCode: v.pipe(
        v.string(),
        v.description('Country code of the country to which this city belongs.'),
      ),
      countryDartId: v.pipe(
        v.string(),
        v.description('DART ID of the country to which this city belongs.'),
      ),
      dartId: v.pipe(
        v.string(),
        v.description(
          'DART ID of this city. This is the ID used for targeting and generating reports.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#city".',
        ),
      ),
      metroCode: v.pipe(
        v.string(),
        v.description('Metro region code of the metro region (DMA) to which this city belongs.'),
      ),
      metroDmaId: v.pipe(
        v.string(),
        v.description('ID of the metro region (DMA) to which this city belongs.'),
      ),
      name: v.pipe(v.string(), v.description('Name of this city.')),
      regionCode: v.pipe(
        v.string(),
        v.description('Region code of the region to which this city belongs.'),
      ),
      regionDartId: v.pipe(
        v.string(),
        v.description('DART ID of the region to which this city belongs.'),
      ),
    }),
  ),
  v.description('Contains information about a city that can be targeted by ads.'),
)

export type City = v.InferOutput<typeof CitySchema>

export const CountrySchema = v.pipe(
  v.partial(
    v.object({
      countryCode: v.pipe(v.string(), v.description('Country code.')),
      dartId: v.pipe(
        v.string(),
        v.description(
          'DART ID of this country. This is the ID used for targeting and generating reports.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#country".',
        ),
      ),
      name: v.pipe(v.string(), v.description('Name of this country.')),
      sslEnabled: v.pipe(
        v.boolean(),
        v.description('Whether ad serving supports secure servers in this country.'),
      ),
    }),
  ),
  v.description('Contains information about a country that can be targeted by ads.'),
)

export type Country = v.InferOutput<typeof CountrySchema>

export const MetroSchema = v.pipe(
  v.partial(
    v.object({
      countryCode: v.pipe(
        v.string(),
        v.description('Country code of the country to which this metro region belongs.'),
      ),
      countryDartId: v.pipe(
        v.string(),
        v.description('DART ID of the country to which this metro region belongs.'),
      ),
      dartId: v.pipe(v.string(), v.description('DART ID of this metro region.')),
      dmaId: v.pipe(
        v.string(),
        v.description(
          'DMA ID of this metro region. This is the ID used for targeting and generating reports, and is equivalent to metro_code.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#metro".',
        ),
      ),
      metroCode: v.pipe(
        v.string(),
        v.description('Metro code of this metro region. This is equivalent to dma_id.'),
      ),
      name: v.pipe(v.string(), v.description('Name of this metro region.')),
    }),
  ),
  v.description('Contains information about a metro region that can be targeted by ads.'),
)

export type Metro = v.InferOutput<typeof MetroSchema>

export const PostalCodeSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(v.string(), v.description('Postal code. This is equivalent to the id field.')),
      countryCode: v.pipe(
        v.string(),
        v.description('Country code of the country to which this postal code belongs.'),
      ),
      countryDartId: v.pipe(
        v.string(),
        v.description('DART ID of the country to which this postal code belongs.'),
      ),
      id: v.pipe(v.string(), v.description('ID of this postal code.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#postalCode".',
        ),
      ),
    }),
  ),
  v.description('Contains information about a postal code that can be targeted by ads.'),
)

export type PostalCode = v.InferOutput<typeof PostalCodeSchema>

export const RegionSchema = v.pipe(
  v.partial(
    v.object({
      countryCode: v.pipe(
        v.string(),
        v.description('Country code of the country to which this region belongs.'),
      ),
      countryDartId: v.pipe(
        v.string(),
        v.description('DART ID of the country to which this region belongs.'),
      ),
      dartId: v.pipe(v.string(), v.description('DART ID of this region.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#region".',
        ),
      ),
      name: v.pipe(v.string(), v.description('Name of this region.')),
      regionCode: v.pipe(v.string(), v.description('Region code.')),
    }),
  ),
  v.description('Contains information about a region that can be targeted by ads.'),
)

export type Region = v.InferOutput<typeof RegionSchema>

export const GeoTargetingSchema = v.pipe(
  v.partial(
    v.object({
      cities: v.pipe(
        v.array(CitySchema),
        v.description(
          'Cities to be targeted. For each city only dartId is required. The other fields are populated automatically when the ad is inserted or updated. If targeting a city, do not target or exclude the country of the city, and do not target the metro or region of the city.',
        ),
      ),
      countries: v.pipe(
        v.array(CountrySchema),
        v.description(
          'Countries to be targeted or excluded from targeting, depending on the setting of the excludeCountries field. For each country only dartId is required. The other fields are populated automatically when the ad is inserted or updated. If targeting or excluding a country, do not target regions, cities, metros, or postal codes in the same country.',
        ),
      ),
      excludeCountries: v.pipe(
        v.boolean(),
        v.description(
          'Whether or not to exclude the countries in the countries field from targeting. If false, the countries field refers to countries which will be targeted by the ad.',
        ),
      ),
      metros: v.pipe(
        v.array(MetroSchema),
        v.description(
          'Metros to be targeted. For each metro only dmaId is required. The other fields are populated automatically when the ad is inserted or updated. If targeting a metro, do not target or exclude the country of the metro.',
        ),
      ),
      postalCodes: v.pipe(
        v.array(PostalCodeSchema),
        v.description(
          'Postal codes to be targeted. For each postal code only id is required. The other fields are populated automatically when the ad is inserted or updated. If targeting a postal code, do not target or exclude the country of the postal code.',
        ),
      ),
      regions: v.pipe(
        v.array(RegionSchema),
        v.description(
          'Regions to be targeted. For each region only dartId is required. The other fields are populated automatically when the ad is inserted or updated. If targeting a region, do not target or exclude the country of the region.',
        ),
      ),
    }),
  ),
  v.description('Geographical Targeting.'),
)

export type GeoTargeting = v.InferOutput<typeof GeoTargetingSchema>

export const KeyValueTargetingExpressionSchema = v.pipe(
  v.partial(
    v.object({
      expression: v.pipe(v.string(), v.description('Keyword expression being targeted by the ad.')),
    }),
  ),
  v.description('Key Value Targeting Expression.'),
)

export type KeyValueTargetingExpression = v.InferOutput<typeof KeyValueTargetingExpressionSchema>

export const LanguageSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'Language ID of this language. This is the ID used for targeting and generating reports.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#language".',
        ),
      ),
      languageCode: v.pipe(
        v.string(),
        v.description(
          'Format of language code is an ISO 639 two-letter language code optionally followed by an underscore followed by an ISO 3166 code. Examples are "en" for English or "zh_CN" for Simplified Chinese.',
        ),
      ),
      name: v.pipe(v.string(), v.description('Name of this language.')),
    }),
  ),
  v.description('Contains information about a language that can be targeted by ads.'),
)

export type Language = v.InferOutput<typeof LanguageSchema>

export const LanguageTargetingSchema = v.pipe(
  v.partial(
    v.object({
      languages: v.pipe(
        v.array(LanguageSchema),
        v.description(
          'Languages that this ad targets. For each language only languageId is required. The other fields are populated automatically when the ad is inserted or updated.',
        ),
      ),
    }),
  ),
  v.description('Language Targeting.'),
)

export type LanguageTargeting = v.InferOutput<typeof LanguageTargetingSchema>

export const PlacementAssignmentSchema = v.pipe(
  v.partial(
    v.object({
      active: v.pipe(
        v.boolean(),
        v.description(
          "Whether this placement assignment is active. When true, the placement will be included in the ad's rotation.",
        ),
      ),
      placementId: v.pipe(
        v.string(),
        v.description('ID of the placement to be assigned. This is a required field.'),
      ),
      placementIdDimensionValue: v.pipe(
        DimensionValueSchema,
        v.description(
          'Dimension value for the ID of the placement. This is a read-only, auto-generated field.',
        ),
      ),
      sslRequired: v.pipe(
        v.boolean(),
        v.description(
          'Whether the placement to be assigned requires SSL. This is a read-only field that is auto-generated when the ad is inserted or updated.',
        ),
      ),
    }),
  ),
  v.description('Placement Assignment.'),
)

export type PlacementAssignment = v.InferOutput<typeof PlacementAssignmentSchema>

export const ListTargetingExpressionSchema = v.pipe(
  v.partial(
    v.object({
      expression: v.pipe(
        v.string(),
        v.description('Expression describing which lists are being targeted by the ad.'),
      ),
    }),
  ),
  v.description('Remarketing List Targeting Expression.'),
)

export type ListTargetingExpression = v.InferOutput<typeof ListTargetingExpressionSchema>

export const SizeSchema = v.pipe(
  v.partial(
    v.object({
      height: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Height of this size. Acceptable values are 0 to 32767, inclusive.'),
      ),
      iab: v.pipe(
        v.boolean(),
        v.description('IAB standard size. This is a read-only, auto-generated field.'),
      ),
      id: v.pipe(
        v.string(),
        v.description('ID of this size. This is a read-only, auto-generated field.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#size".',
        ),
      ),
      width: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Width of this size. Acceptable values are 0 to 32767, inclusive.'),
      ),
    }),
  ),
  v.description('Represents the dimensions of ads, placements, creatives, or creative assets.'),
)

export type Size = v.InferOutput<typeof SizeSchema>

export const BrowserSchema = v.pipe(
  v.partial(
    v.object({
      browserVersionId: v.pipe(
        v.string(),
        v.description(
          'ID referring to this grouping of browser and version numbers. This is the ID used for targeting.',
        ),
      ),
      dartId: v.pipe(
        v.string(),
        v.description('DART ID of this browser. This is the ID used when generating reports.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#browser".',
        ),
      ),
      majorVersion: v.pipe(
        v.string(),
        v.description(
          "Major version number (leftmost number) of this browser. For example, for Chrome 5.0.376.86 beta, this field should be set to 5. An asterisk (*) may be used to target any version number, and a question mark (?) may be used to target cases where the version number cannot be identified. For example, Chrome *.* targets any version of Chrome: 1.2, 2.5, 3.5, and so on. Chrome 3.* targets Chrome 3.1, 3.5, but not 4.0. Firefox ?.? targets cases where the ad server knows the browser is Firefox but can't tell which version it is.",
        ),
      ),
      minorVersion: v.pipe(
        v.string(),
        v.description(
          "Minor version number (number after first dot on left) of this browser. For example, for Chrome 5.0.375.86 beta, this field should be set to 0. An asterisk (*) may be used to target any version number, and a question mark (?) may be used to target cases where the version number cannot be identified. For example, Chrome *.* targets any version of Chrome: 1.2, 2.5, 3.5, and so on. Chrome 3.* targets Chrome 3.1, 3.5, but not 4.0. Firefox ?.? targets cases where the ad server knows the browser is Firefox but can't tell which version it is.",
        ),
      ),
      name: v.pipe(v.string(), v.description('Name of this browser.')),
    }),
  ),
  v.description('Contains information about a browser that can be targeted by ads.'),
)

export type Browser = v.InferOutput<typeof BrowserSchema>

export const ConnectionTypeSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('ID of this connection type.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#connectionType".',
        ),
      ),
      name: v.pipe(v.string(), v.description('Name of this connection type.')),
    }),
  ),
  v.description(
    'Contains information about an internet connection type that can be targeted by ads. Clients can use the connection type to target mobile vs. broadband users.',
  ),
)

export type ConnectionType = v.InferOutput<typeof ConnectionTypeSchema>

export const MobileCarrierSchema = v.pipe(
  v.partial(
    v.object({
      countryCode: v.pipe(
        v.string(),
        v.description('Country code of the country to which this mobile carrier belongs.'),
      ),
      countryDartId: v.pipe(
        v.string(),
        v.description('DART ID of the country to which this mobile carrier belongs.'),
      ),
      id: v.pipe(v.string(), v.description('ID of this mobile carrier.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#mobileCarrier".',
        ),
      ),
      name: v.pipe(v.string(), v.description('Name of this mobile carrier.')),
    }),
  ),
  v.description('Contains information about a mobile carrier that can be targeted by ads.'),
)

export type MobileCarrier = v.InferOutput<typeof MobileCarrierSchema>

export const OperatingSystemSchema = v.pipe(
  v.partial(
    v.object({
      dartId: v.pipe(
        v.string(),
        v.description('DART ID of this operating system. This is the ID used for targeting.'),
      ),
      desktop: v.pipe(v.boolean(), v.description('Whether this operating system is for desktop.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#operatingSystem".',
        ),
      ),
      mobile: v.pipe(v.boolean(), v.description('Whether this operating system is for mobile.')),
      name: v.pipe(v.string(), v.description('Name of this operating system.')),
    }),
  ),
  v.description('Contains information about an operating system that can be targeted by ads.'),
)

export type OperatingSystem = v.InferOutput<typeof OperatingSystemSchema>

export const OperatingSystemVersionSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('ID of this operating system version.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#operatingSystemVersion".',
        ),
      ),
      majorVersion: v.pipe(
        v.string(),
        v.description('Major version (leftmost number) of this operating system version.'),
      ),
      minorVersion: v.pipe(
        v.string(),
        v.description(
          'Minor version (number after the first dot) of this operating system version.',
        ),
      ),
      name: v.pipe(v.string(), v.description('Name of this operating system version.')),
      operatingSystem: v.pipe(
        OperatingSystemSchema,
        v.description('Operating system of this operating system version.'),
      ),
    }),
  ),
  v.description(
    'Contains information about a particular version of an operating system that can be targeted by ads.',
  ),
)

export type OperatingSystemVersion = v.InferOutput<typeof OperatingSystemVersionSchema>

export const PlatformTypeSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('ID of this platform type.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#platformType".',
        ),
      ),
      name: v.pipe(v.string(), v.description('Name of this platform type.')),
    }),
  ),
  v.description('Contains information about a platform type that can be targeted by ads.'),
)

export type PlatformType = v.InferOutput<typeof PlatformTypeSchema>

export const TechnologyTargetingSchema = v.pipe(
  v.partial(
    v.object({
      browsers: v.pipe(
        v.array(BrowserSchema),
        v.description(
          'Browsers that this ad targets. For each browser either set browserVersionId or dartId along with the version numbers. If both are specified, only browserVersionId will be used. The other fields are populated automatically when the ad is inserted or updated.',
        ),
      ),
      connectionTypes: v.pipe(
        v.array(ConnectionTypeSchema),
        v.description(
          'Connection types that this ad targets. For each connection type only id is required. The other fields are populated automatically when the ad is inserted or updated.',
        ),
      ),
      mobileCarriers: v.pipe(
        v.array(MobileCarrierSchema),
        v.description(
          'Mobile carriers that this ad targets. For each mobile carrier only id is required, and the other fields are populated automatically when the ad is inserted or updated. If targeting a mobile carrier, do not set targeting for any zip codes.',
        ),
      ),
      operatingSystemVersions: v.pipe(
        v.array(OperatingSystemVersionSchema),
        v.description(
          'Operating system versions that this ad targets. To target all versions, use operatingSystems. For each operating system version, only id is required. The other fields are populated automatically when the ad is inserted or updated. If targeting an operating system version, do not set targeting for the corresponding operating system in operatingSystems.',
        ),
      ),
      operatingSystems: v.pipe(
        v.array(OperatingSystemSchema),
        v.description(
          'Operating systems that this ad targets. To target specific versions, use operatingSystemVersions. For each operating system only dartId is required. The other fields are populated automatically when the ad is inserted or updated. If targeting an operating system, do not set targeting for operating system versions for the same operating system.',
        ),
      ),
      platformTypes: v.pipe(
        v.array(PlatformTypeSchema),
        v.description(
          'Platform types that this ad targets. For example, desktop, mobile, or tablet. For each platform type, only id is required, and the other fields are populated automatically when the ad is inserted or updated.',
        ),
      ),
    }),
  ),
  v.description('Technology Targeting.'),
)

export type TechnologyTargeting = v.InferOutput<typeof TechnologyTargetingSchema>

export const AdSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(
        v.string(),
        v.description('Account ID of this ad. This is a read-only field that can be left blank.'),
      ),
      active: v.pipe(
        v.boolean(),
        v.description('Whether this ad is active. When true, archived must be false.'),
      ),
      advertiserId: v.pipe(
        v.string(),
        v.description('Advertiser ID of this ad. This is a required field on insertion.'),
      ),
      advertiserIdDimensionValue: v.pipe(
        DimensionValueSchema,
        v.description(
          'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
        ),
      ),
      archived: v.pipe(
        v.boolean(),
        v.description('Whether this ad is archived. When true, active must be false.'),
      ),
      audienceSegmentId: v.pipe(
        v.string(),
        v.description(
          'Audience segment ID that is being targeted for this ad. Applicable when type is AD_SERVING_STANDARD_AD.',
        ),
      ),
      campaignId: v.pipe(
        v.string(),
        v.description('Campaign ID of this ad. This is a required field on insertion.'),
      ),
      campaignIdDimensionValue: v.pipe(
        DimensionValueSchema,
        v.description(
          'Dimension value for the ID of the campaign. This is a read-only, auto-generated field.',
        ),
      ),
      clickThroughUrl: v.pipe(
        ClickThroughUrlSchema,
        v.description(
          'Click-through URL for this ad. This is a required field on insertion. Applicable when type is AD_SERVING_CLICK_TRACKER.',
        ),
      ),
      clickThroughUrlSuffixProperties: v.pipe(
        ClickThroughUrlSuffixPropertiesSchema,
        v.description(
          'Click-through URL suffix properties for this ad. Applies to the URL in the ad or (if overriding ad properties) the URL in the creative.',
        ),
      ),
      comments: v.pipe(v.string(), v.description('Comments for this ad.')),
      compatibility: v.pipe(
        v.picklist([
          'DISPLAY',
          'DISPLAY_INTERSTITIAL',
          'APP',
          'APP_INTERSTITIAL',
          'IN_STREAM_VIDEO',
          'IN_STREAM_AUDIO',
        ]),
        v.description(
          'Compatibility of this ad. Applicable when type is AD_SERVING_DEFAULT_AD. DISPLAY and DISPLAY_INTERSTITIAL refer to either rendering on desktop or on mobile devices or in mobile apps for regular or interstitial ads, respectively. APP and APP_INTERSTITIAL are only used for existing default ads. New mobile placements must be assigned DISPLAY or DISPLAY_INTERSTITIAL and default ads created for those placements will be limited to those compatibility types. IN_STREAM_VIDEO refers to rendering in-stream video ads developed with the VAST standard.',
        ),
      ),
      createInfo: v.pipe(
        LastModifiedInfoSchema,
        v.description('Information about the creation of this ad. This is a read-only field.'),
      ),
      creativeGroupAssignments: v.pipe(
        v.array(CreativeGroupAssignmentSchema),
        v.description(
          'Creative group assignments for this ad. Applicable when type is AD_SERVING_CLICK_TRACKER. Only one assignment per creative group number is allowed for a maximum of two assignments.',
        ),
      ),
      creativeRotation: v.pipe(
        CreativeRotationSchema,
        v.description(
          'Creative rotation for this ad. Applicable when type is AD_SERVING_DEFAULT_AD, AD_SERVING_STANDARD_AD, or AD_SERVING_TRACKING. When type is AD_SERVING_DEFAULT_AD, this field should have exactly one creativeAssignment .',
        ),
      ),
      dayPartTargeting: v.pipe(
        DayPartTargetingSchema,
        v.description(
          'Time and day targeting information for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
        ),
      ),
      defaultClickThroughEventTagProperties: v.pipe(
        DefaultClickThroughEventTagPropertiesSchema,
        v.description('Default click-through event tag properties for this ad.'),
      ),
      deliverySchedule: v.pipe(
        DeliveryScheduleSchema,
        v.description(
          'Delivery schedule information for this ad. Applicable when type is AD_SERVING_STANDARD_AD or AD_SERVING_TRACKING. This field along with subfields priority and impressionRatio are required on insertion when type is AD_SERVING_STANDARD_AD.',
        ),
      ),
      dynamicClickTracker: v.pipe(
        v.boolean(),
        v.description(
          'Whether this ad is a dynamic click tracker. Applicable when type is AD_SERVING_CLICK_TRACKER. This is a required field on insert, and is read-only after insert.',
        ),
      ),
      endTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      eventTagOverrides: v.pipe(
        v.array(EventTagOverrideSchema),
        v.description('Event tag overrides for this ad.'),
      ),
      geoTargeting: v.pipe(
        GeoTargetingSchema,
        v.description(
          'Geographical targeting information for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('ID of this ad. This is a read-only, auto-generated field.'),
      ),
      idDimensionValue: v.pipe(
        DimensionValueSchema,
        v.description(
          'Dimension value for the ID of this ad. This is a read-only, auto-generated field.',
        ),
      ),
      keyValueTargetingExpression: v.pipe(
        KeyValueTargetingExpressionSchema,
        v.description(
          'Key-value targeting information for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#ad".',
        ),
      ),
      languageTargeting: v.pipe(
        LanguageTargetingSchema,
        v.description(
          'Language targeting information for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
        ),
      ),
      lastModifiedInfo: v.pipe(
        LastModifiedInfoSchema,
        v.description(
          'Information about the most recent modification of this ad. This is a read-only field.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of this ad. This is a required field and must be less than 256 characters long.',
        ),
      ),
      placementAssignments: v.pipe(
        v.array(PlacementAssignmentSchema),
        v.description('Placement assignments for this ad.'),
      ),
      remarketingListExpression: v.pipe(
        ListTargetingExpressionSchema,
        v.description(
          'Remarketing list targeting expression for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
        ),
      ),
      size: v.pipe(
        SizeSchema,
        v.description('Size of this ad. Applicable when type is AD_SERVING_DEFAULT_AD.'),
      ),
      sslCompliant: v.pipe(
        v.boolean(),
        v.description(
          'Whether this ad is ssl compliant. This is a read-only field that is auto-generated when the ad is inserted or updated.',
        ),
      ),
      sslRequired: v.pipe(
        v.boolean(),
        v.description(
          'Whether this ad requires ssl. This is a read-only field that is auto-generated when the ad is inserted or updated.',
        ),
      ),
      startTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      subaccountId: v.pipe(
        v.string(),
        v.description(
          'Subaccount ID of this ad. This is a read-only field that can be left blank.',
        ),
      ),
      targetingTemplateId: v.pipe(
        v.string(),
        v.description(
          'Targeting template ID, used to apply preconfigured targeting information to this ad. This cannot be set while any of dayPartTargeting, geoTargeting, keyValueTargetingExpression, languageTargeting, remarketingListExpression, or technologyTargeting are set. Applicable when type is AD_SERVING_STANDARD_AD.',
        ),
      ),
      technologyTargeting: v.pipe(
        TechnologyTargetingSchema,
        v.description(
          'Technology platform targeting information for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
        ),
      ),
      type: v.pipe(
        v.picklist([
          'AD_SERVING_STANDARD_AD',
          'AD_SERVING_DEFAULT_AD',
          'AD_SERVING_CLICK_TRACKER',
          'AD_SERVING_TRACKING',
          'AD_SERVING_BRAND_SAFE_AD',
        ]),
        v.description(
          'Type of ad. This is a required field on insertion. Note that default ads ( AD_SERVING_DEFAULT_AD) cannot be created directly (see Creative resource).',
        ),
      ),
    }),
  ),
  v.description('Contains properties of a Campaign Manager ad.'),
)

export type Ad = v.InferOutput<typeof AdSchema>

export const AdBlockingConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      clickThroughUrl: v.pipe(
        v.string(),
        v.description(
          'Click-through URL used by brand-neutral ads. This is a required field when overrideClickThroughUrl is set to true.',
        ),
      ),
      creativeBundleId: v.pipe(
        v.string(),
        v.description(
          'ID of a creative bundle to use for this campaign. If set, brand-neutral ads will select creatives from this bundle. Otherwise, a default transparent pixel will be used.',
        ),
      ),
      enabled: v.pipe(
        v.boolean(),
        v.description(
          'Whether this campaign has enabled ad blocking. When true, ad blocking is enabled for placements in the campaign, but this may be overridden by site and placement settings. When false, ad blocking is disabled for all placements under the campaign, regardless of site and placement settings.',
        ),
      ),
      overrideClickThroughUrl: v.pipe(
        v.boolean(),
        v.description(
          "Whether the brand-neutral ad's click-through URL comes from the campaign's creative bundle or the override URL. Must be set to true if ad blocking is enabled and no creative bundle is configured.",
        ),
      ),
    }),
  ),
  v.description('Campaign ad blocking settings.'),
)

export type AdBlockingConfiguration = v.InferOutput<typeof AdBlockingConfigurationSchema>

export const AdSlotSchema = v.pipe(
  v.partial(
    v.object({
      comment: v.pipe(v.string(), v.description('Comment for this ad slot.')),
      compatibility: v.pipe(
        v.picklist([
          'DISPLAY',
          'DISPLAY_INTERSTITIAL',
          'APP',
          'APP_INTERSTITIAL',
          'IN_STREAM_VIDEO',
          'IN_STREAM_AUDIO',
        ]),
        v.description(
          'Ad slot compatibility. DISPLAY and DISPLAY_INTERSTITIAL refer to rendering either on desktop, mobile devices or in mobile apps for regular or interstitial ads respectively. APP and APP_INTERSTITIAL are for rendering in mobile apps. IN_STREAM_VIDEO refers to rendering in in-stream video ads developed with the VAST standard.',
        ),
      ),
      height: v.pipe(v.string(), v.description('Height of this ad slot.')),
      linkedPlacementId: v.pipe(
        v.string(),
        v.description(
          'ID of the placement from an external platform that is linked to this ad slot.',
        ),
      ),
      name: v.pipe(v.string(), v.description('Name of this ad slot.')),
      paymentSourceType: v.pipe(
        v.picklist([
          'PLANNING_PAYMENT_SOURCE_TYPE_AGENCY_PAID',
          'PLANNING_PAYMENT_SOURCE_TYPE_PUBLISHER_PAID',
        ]),
        v.description('Payment source type of this ad slot.'),
      ),
      primary: v.pipe(v.boolean(), v.description('Primary ad slot of a roadblock inventory item.')),
      width: v.pipe(v.string(), v.description('Width of this ad slot.')),
    }),
  ),
  v.description('Ad Slot'),
)

export type AdSlot = v.InferOutput<typeof AdSlotSchema>

export const AdsListResponseSchema = v.pipe(
  v.partial(
    v.object({
      ads: v.pipe(v.array(AdSchema), v.description('Ad collection.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#adsListResponse".',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Pagination token to be used for the next list operation.'),
      ),
    }),
  ),
  v.description('Ad List Response'),
)

export type AdsListResponse = v.InferOutput<typeof AdsListResponseSchema>

export const AdvertiserSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(
        v.string(),
        v.description(
          'Account ID of this advertiser.This is a read-only field that can be left blank.',
        ),
      ),
      advertiserGroupId: v.pipe(
        v.string(),
        v.description(
          'ID of the advertiser group this advertiser belongs to. You can group advertisers for reporting purposes, allowing you to see aggregated information for all advertisers in each group.',
        ),
      ),
      clickThroughUrlSuffix: v.pipe(
        v.string(),
        v.description(
          'Suffix added to click-through URL of ad creative associations under this advertiser. Must be less than 129 characters long.',
        ),
      ),
      defaultClickThroughEventTagId: v.pipe(
        v.string(),
        v.description(
          "ID of the click-through event tag to apply by default to the landing pages of this advertiser's campaigns.",
        ),
      ),
      defaultEmail: v.pipe(
        v.string(),
        v.description('Default email address used in sender field for tag emails.'),
      ),
      floodlightConfigurationId: v.pipe(
        v.string(),
        v.description(
          "Floodlight configuration ID of this advertiser. The floodlight configuration ID will be created automatically, so on insert this field should be left blank. This field can be set to another advertiser's floodlight configuration ID in order to share that advertiser's floodlight configuration with this advertiser, so long as: - This advertiser's original floodlight configuration is not already associated with floodlight activities or floodlight activity groups. - This advertiser's original floodlight configuration is not already shared with another advertiser. ",
        ),
      ),
      floodlightConfigurationIdDimensionValue: v.pipe(
        DimensionValueSchema,
        v.description(
          'Dimension value for the ID of the floodlight configuration. This is a read-only, auto-generated field.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('ID of this advertiser. This is a read-only, auto-generated field.'),
      ),
      idDimensionValue: v.pipe(
        DimensionValueSchema,
        v.description(
          'Dimension value for the ID of this advertiser. This is a read-only, auto-generated field.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#advertiser".',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of this advertiser. This is a required field and must be less than 256 characters long and unique among advertisers of the same account.',
        ),
      ),
      originalFloodlightConfigurationId: v.pipe(
        v.string(),
        v.description(
          "Original floodlight configuration before any sharing occurred. Set the floodlightConfigurationId of this advertiser to originalFloodlightConfigurationId to unshare the advertiser's current floodlight configuration. You cannot unshare an advertiser's floodlight configuration if the shared configuration has activities associated with any campaign or placement.",
        ),
      ),
      status: v.pipe(
        v.picklist(['APPROVED', 'ON_HOLD']),
        v.description('Status of this advertiser.'),
      ),
      subaccountId: v.pipe(
        v.string(),
        v.description(
          'Subaccount ID of this advertiser.This is a read-only field that can be left blank.',
        ),
      ),
      suspended: v.pipe(v.boolean(), v.description('Suspension status of this advertiser.')),
    }),
  ),
  v.description('Contains properties of a Campaign Manager advertiser.'),
)

export type Advertiser = v.InferOutput<typeof AdvertiserSchema>

export const AdvertiserGroupSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(
        v.string(),
        v.description(
          'Account ID of this advertiser group. This is a read-only field that can be left blank.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('ID of this advertiser group. This is a read-only, auto-generated field.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#advertiserGroup".',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of this advertiser group. This is a required field and must be less than 256 characters long and unique among advertiser groups of the same account.',
        ),
      ),
    }),
  ),
  v.description(
    'Groups advertisers together so that reports can be generated for the entire group at once.',
  ),
)

export type AdvertiserGroup = v.InferOutput<typeof AdvertiserGroupSchema>

export const AdvertiserGroupsListResponseSchema = v.pipe(
  v.partial(
    v.object({
      advertiserGroups: v.pipe(
        v.array(AdvertiserGroupSchema),
        v.description('Advertiser group collection.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#advertiserGroupsListResponse".',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Pagination token to be used for the next list operation.'),
      ),
    }),
  ),
  v.description('Advertiser Group List Response'),
)

export type AdvertiserGroupsListResponse = v.InferOutput<typeof AdvertiserGroupsListResponseSchema>

export const MobileAppSchema = v.pipe(
  v.partial(
    v.object({
      directory: v.pipe(
        v.picklist([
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
        v.description('Mobile app directory.'),
      ),
      id: v.pipe(v.string(), v.description('ID of this mobile app.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#mobileApp".',
        ),
      ),
      publisherName: v.pipe(v.string(), v.description('Publisher name.')),
      title: v.pipe(v.string(), v.description('Title of this mobile app.')),
    }),
  ),
  v.description('Contains information about a mobile app. Used as a landing page deep link.'),
)

export type MobileApp = v.InferOutput<typeof MobileAppSchema>

export const DeepLinkSchema = v.pipe(
  v.partial(
    v.object({
      appUrl: v.pipe(v.string(), v.description('The URL of the mobile app being linked to.')),
      fallbackUrl: v.pipe(
        v.string(),
        v.description(
          'The fallback URL. This URL will be served to users who do not have the mobile app installed.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#deepLink".',
        ),
      ),
      mobileApp: v.pipe(
        MobileAppSchema,
        v.description('The mobile app targeted by this deep link.'),
      ),
      remarketingListIds: v.pipe(
        v.array(v.string()),
        v.description(
          'Ads served to users on these remarketing lists will use this deep link. Applicable when mobileApp.directory is APPLE_APP_STORE.',
        ),
      ),
    }),
  ),
  v.description('Contains information about a landing page deep link.'),
)

export type DeepLink = v.InferOutput<typeof DeepLinkSchema>

export const LandingPageSchema = v.pipe(
  v.partial(
    v.object({
      advertiserId: v.pipe(
        v.string(),
        v.description('Advertiser ID of this landing page. This is a required field.'),
      ),
      archived: v.pipe(v.boolean(), v.description('Whether this landing page has been archived.')),
      deepLinks: v.pipe(
        v.array(DeepLinkSchema),
        v.description('Links that will direct the user to a mobile app, if installed.'),
      ),
      id: v.pipe(
        v.string(),
        v.description('ID of this landing page. This is a read-only, auto-generated field.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#landingPage".',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of this landing page. This is a required field. It must be less than 256 characters long.',
        ),
      ),
      url: v.pipe(v.string(), v.description('URL of this landing page. This is a required field.')),
    }),
  ),
  v.description(
    "Contains information about where a user's browser is taken after the user clicks an ad.",
  ),
)

export type LandingPage = v.InferOutput<typeof LandingPageSchema>

export const AdvertiserLandingPagesListResponseSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#advertiserLandingPagesListResponse".',
        ),
      ),
      landingPages: v.pipe(v.array(LandingPageSchema), v.description('Landing page collection')),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Pagination token to be used for the next list operation.'),
      ),
    }),
  ),
  v.description('Landing Page List Response'),
)

export type AdvertiserLandingPagesListResponse = v.InferOutput<
  typeof AdvertiserLandingPagesListResponseSchema
>

export const AdvertisersListResponseSchema = v.pipe(
  v.partial(
    v.object({
      advertisers: v.pipe(v.array(AdvertiserSchema), v.description('Advertiser collection.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#advertisersListResponse".',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Pagination token to be used for the next list operation.'),
      ),
    }),
  ),
  v.description('Advertiser List Response'),
)

export type AdvertisersListResponse = v.InferOutput<typeof AdvertisersListResponseSchema>

export const AudienceSegmentSchema = v.pipe(
  v.partial(
    v.object({
      allocation: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Weight allocated to this segment. The weight assigned will be understood in proportion to the weights assigned to other segments in the same segment group. Acceptable values are 1 to 1000, inclusive.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('ID of this audience segment. This is a read-only, auto-generated field.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of this audience segment. This is a required field and must be less than 65 characters long.',
        ),
      ),
    }),
  ),
  v.description('Audience Segment.'),
)

export type AudienceSegment = v.InferOutput<typeof AudienceSegmentSchema>

export const AudienceSegmentGroupSchema = v.pipe(
  v.partial(
    v.object({
      audienceSegments: v.pipe(
        v.array(AudienceSegmentSchema),
        v.description(
          'Audience segments assigned to this group. The number of segments must be between 2 and 100.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'ID of this audience segment group. This is a read-only, auto-generated field.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of this audience segment group. This is a required field and must be less than 65 characters long.',
        ),
      ),
    }),
  ),
  v.description('Audience Segment Group.'),
)

export type AudienceSegmentGroup = v.InferOutput<typeof AudienceSegmentGroupSchema>

export const BrowsersListResponseSchema = v.pipe(
  v.partial(
    v.object({
      browsers: v.pipe(v.array(BrowserSchema), v.description('Browser collection.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#browsersListResponse".',
        ),
      ),
    }),
  ),
  v.description('Browser List Response'),
)

export type BrowsersListResponse = v.InferOutput<typeof BrowsersListResponseSchema>

export const OptimizationActivitySchema = v.pipe(
  v.partial(
    v.object({
      floodlightActivityId: v.pipe(
        v.string(),
        v.description(
          'Floodlight activity ID of this optimization activity. This is a required field.',
        ),
      ),
      floodlightActivityIdDimensionValue: v.pipe(
        DimensionValueSchema,
        v.description(
          'Dimension value for the ID of the floodlight activity. This is a read-only, auto-generated field.',
        ),
      ),
      weight: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Weight associated with this optimization. The weight assigned will be understood in proportion to the weights assigned to the other optimization activities. Value must be greater than or equal to 1.',
        ),
      ),
    }),
  ),
  v.description('Creative optimization activity.'),
)

export type OptimizationActivity = v.InferOutput<typeof OptimizationActivitySchema>

export const CreativeOptimizationConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'ID of this creative optimization config. This field is auto-generated when the campaign is inserted or updated. It can be null for existing campaigns.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of this creative optimization config. This is a required field and must be less than 129 characters long.',
        ),
      ),
      optimizationActivitys: v.pipe(
        v.array(OptimizationActivitySchema),
        v.description('List of optimization activities associated with this configuration.'),
      ),
      optimizationModel: v.pipe(
        v.picklist([
          'CLICK',
          'POST_CLICK',
          'POST_IMPRESSION',
          'POST_CLICK_AND_IMPRESSION',
          'VIDEO_COMPLETION',
        ]),
        v.description('Optimization model for this configuration.'),
      ),
    }),
  ),
  v.description('Creative optimization settings.'),
)

export type CreativeOptimizationConfiguration = v.InferOutput<
  typeof CreativeOptimizationConfigurationSchema
>

export const CampaignSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(
        v.string(),
        v.description(
          'Account ID of this campaign. This is a read-only field that can be left blank.',
        ),
      ),
      adBlockingConfiguration: v.pipe(
        AdBlockingConfigurationSchema,
        v.description('Ad blocking settings for this campaign.'),
      ),
      additionalCreativeOptimizationConfigurations: v.pipe(
        v.array(CreativeOptimizationConfigurationSchema),
        v.description('Additional creative optimization configurations for the campaign.'),
      ),
      advertiserGroupId: v.pipe(
        v.string(),
        v.description('Advertiser group ID of the associated advertiser.'),
      ),
      advertiserId: v.pipe(
        v.string(),
        v.description('Advertiser ID of this campaign. This is a required field.'),
      ),
      advertiserIdDimensionValue: v.pipe(
        DimensionValueSchema,
        v.description(
          'Dimension value for the advertiser ID of this campaign. This is a read-only, auto-generated field.',
        ),
      ),
      archived: v.pipe(v.boolean(), v.description('Whether this campaign has been archived.')),
      audienceSegmentGroups: v.pipe(
        v.array(AudienceSegmentGroupSchema),
        v.description(
          'Audience segment groups assigned to this campaign. Cannot have more than 300 segment groups.',
        ),
      ),
      billingInvoiceCode: v.pipe(
        v.string(),
        v.description(
          'Billing invoice code included in the Campaign Manager client billing invoices associated with the campaign.',
        ),
      ),
      clickThroughUrlSuffixProperties: v.pipe(
        ClickThroughUrlSuffixPropertiesSchema,
        v.description('Click-through URL suffix override properties for this campaign.'),
      ),
      comment: v.pipe(
        v.string(),
        v.description(
          'Arbitrary comments about this campaign. Must be less than 256 characters long.',
        ),
      ),
      createInfo: v.pipe(
        LastModifiedInfoSchema,
        v.description(
          'Information about the creation of this campaign. This is a read-only field.',
        ),
      ),
      creativeGroupIds: v.pipe(
        v.array(v.string()),
        v.description('List of creative group IDs that are assigned to the campaign.'),
      ),
      creativeOptimizationConfiguration: v.pipe(
        CreativeOptimizationConfigurationSchema,
        v.description('Creative optimization configuration for the campaign.'),
      ),
      defaultClickThroughEventTagProperties: v.pipe(
        DefaultClickThroughEventTagPropertiesSchema,
        v.description('Click-through event tag ID override properties for this campaign.'),
      ),
      defaultLandingPageId: v.pipe(
        v.string(),
        v.description('The default landing page ID for this campaign.'),
      ),
      endDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      eventTagOverrides: v.pipe(
        v.array(EventTagOverrideSchema),
        v.description(
          'Overrides that can be used to activate or deactivate advertiser event tags.',
        ),
      ),
      externalId: v.pipe(v.string(), v.description('External ID for this campaign.')),
      id: v.pipe(
        v.string(),
        v.description('ID of this campaign. This is a read-only auto-generated field.'),
      ),
      idDimensionValue: v.pipe(
        DimensionValueSchema,
        v.description(
          'Dimension value for the ID of this campaign. This is a read-only, auto-generated field.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#campaign".',
        ),
      ),
      lastModifiedInfo: v.pipe(
        LastModifiedInfoSchema,
        v.description(
          'Information about the most recent modification of this campaign. This is a read-only field.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of this campaign. This is a required field and must be less than 512 characters long and unique among campaigns of the same advertiser.',
        ),
      ),
      nielsenOcrEnabled: v.pipe(
        v.boolean(),
        v.description('Whether Nielsen reports are enabled for this campaign.'),
      ),
      startDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      subaccountId: v.pipe(
        v.string(),
        v.description(
          'Subaccount ID of this campaign. This is a read-only field that can be left blank.',
        ),
      ),
      traffickerEmails: v.pipe(
        v.array(v.string()),
        v.description('Campaign trafficker contact emails.'),
      ),
    }),
  ),
  v.description('Contains properties of a Campaign Manager campaign.'),
)

export type Campaign = v.InferOutput<typeof CampaignSchema>

export const CampaignCreativeAssociationSchema = v.pipe(
  v.partial(
    v.object({
      creativeId: v.pipe(
        v.string(),
        v.description('ID of the creative associated with the campaign. This is a required field.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#campaignCreativeAssociation".',
        ),
      ),
    }),
  ),
  v.description('Identifies a creative which has been associated with a given campaign.'),
)

export type CampaignCreativeAssociation = v.InferOutput<typeof CampaignCreativeAssociationSchema>

export const CampaignCreativeAssociationsListResponseSchema = v.pipe(
  v.partial(
    v.object({
      campaignCreativeAssociations: v.pipe(
        v.array(CampaignCreativeAssociationSchema),
        v.description('Campaign creative association collection'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#campaignCreativeAssociationsListResponse".',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Pagination token to be used for the next list operation.'),
      ),
    }),
  ),
  v.description('Campaign Creative Association List Response'),
)

export type CampaignCreativeAssociationsListResponse = v.InferOutput<
  typeof CampaignCreativeAssociationsListResponseSchema
>

export const CampaignManagerIdsSchema = v.pipe(
  v.partial(
    v.object({
      adId: v.pipe(v.string(), v.description('Ad ID for Campaign Manager.')),
      campaignId: v.pipe(v.string(), v.description('Campaign ID for Campaign Manager.')),
      creativeId: v.pipe(v.string(), v.description('Creative ID for Campaign Manager.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#campaignManagerIds".',
        ),
      ),
      placementId: v.pipe(v.string(), v.description('Placement ID for Campaign Manager.')),
      siteId: v.pipe(v.string(), v.description('Site ID for Campaign Manager.')),
    }),
  ),
  v.description('Campaign Manager IDs related to the custom event.'),
)

export type CampaignManagerIds = v.InferOutput<typeof CampaignManagerIdsSchema>

export const CampaignsListResponseSchema = v.pipe(
  v.partial(
    v.object({
      campaigns: v.pipe(v.array(CampaignSchema), v.description('Campaign collection.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#campaignsListResponse".',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Pagination token to be used for the next list operation.'),
      ),
    }),
  ),
  v.description('Campaign List Response'),
)

export type CampaignsListResponse = v.InferOutput<typeof CampaignsListResponseSchema>

export const ChangeLogSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(v.string(), v.description('Account ID of the modified object.')),
      action: v.pipe(v.string(), v.description('Action which caused the change.')),
      changeTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      fieldName: v.pipe(v.string(), v.description('Field name of the object which changed.')),
      id: v.pipe(v.string(), v.description('ID of this change log.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#changeLog".',
        ),
      ),
      newValue: v.pipe(v.string(), v.description('New value of the object field.')),
      objectId: v.pipe(
        v.string(),
        v.description(
          'ID of the object of this change log. The object could be a campaign, placement, ad, or other type.',
        ),
      ),
      objectType: v.pipe(v.string(), v.description('Object type of the change log.')),
      oldValue: v.pipe(v.string(), v.description('Old value of the object field.')),
      subaccountId: v.pipe(v.string(), v.description('Subaccount ID of the modified object.')),
      transactionId: v.pipe(
        v.string(),
        v.description(
          'Transaction ID of this change log. When a single API call results in many changes, each change will have a separate ID in the change log but will share the same transactionId.',
        ),
      ),
      userProfileId: v.pipe(v.string(), v.description('ID of the user who modified the object.')),
      userProfileName: v.pipe(
        v.string(),
        v.description('User profile name of the user who modified the object.'),
      ),
    }),
  ),
  v.description('Describes a change that a user has made to a resource.'),
)

export type ChangeLog = v.InferOutput<typeof ChangeLogSchema>

export const ChangeLogsListResponseSchema = v.pipe(
  v.partial(
    v.object({
      changeLogs: v.pipe(v.array(ChangeLogSchema), v.description('Change log collection.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#changeLogsListResponse".',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Pagination token to be used for the next list operation.'),
      ),
    }),
  ),
  v.description('Change Log List Response'),
)

export type ChangeLogsListResponse = v.InferOutput<typeof ChangeLogsListResponseSchema>

export const PathReportDimensionValueSchema = v.pipe(
  v.partial(
    v.object({
      dimensionName: v.pipe(v.string(), v.description('The name of the dimension.')),
      ids: v.pipe(
        v.array(v.string()),
        v.description("The possible ID's associated with the value if available."),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'The kind of resource this is, in this case dfareporting#pathReportDimensionValue.',
        ),
      ),
      matchType: v.pipe(
        v.picklist(['EXACT', 'BEGINS_WITH', 'CONTAINS', 'WILDCARD_EXPRESSION']),
        v.description(
          "Determines how the 'value' field is matched when filtering. If not specified, defaults to EXACT. If set to WILDCARD_EXPRESSION, '*' is allowed as a placeholder for variable length character sequences, and it can be escaped with a backslash. Note, only paid search dimensions ('dfa:paidSearch*') allow a matchType other than EXACT.",
        ),
      ),
      values: v.pipe(v.array(v.string()), v.description('The possible values of the dimension.')),
    }),
  ),
  v.description('Represents a PathReportDimensionValue resource.'),
)

export type PathReportDimensionValue = v.InferOutput<typeof PathReportDimensionValueSchema>

export const EventFilterSchema = v.pipe(
  v.partial(
    v.object({
      dimensionFilter: v.pipe(
        PathReportDimensionValueSchema,
        v.description('The dimension filter contained within this EventFilter.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description('The kind of resource this is, in this case dfareporting#eventFilter.'),
      ),
    }),
  ),
  v.description('Represents a DfaReporting event filter.'),
)

export type EventFilter = v.InferOutput<typeof EventFilterSchema>

export const DisjunctiveMatchStatementSchema = v.pipe(
  v.partial(
    v.object({
      eventFilters: v.pipe(
        v.array(EventFilterSchema),
        v.description('The event filters contained within this disjunctive match statement.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'The kind of resource this is, in this case dfareporting#disjunctiveMatchStatement.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a Disjunctive Match Statement resource, which is a conjunction (and) of disjunctive (or) boolean statements.',
  ),
)

export type DisjunctiveMatchStatement = v.InferOutput<typeof DisjunctiveMatchStatementSchema>

export const ChannelGroupingRuleSchema = v.pipe(
  v.partial(
    v.object({
      disjunctiveMatchStatements: v.pipe(
        v.array(DisjunctiveMatchStatementSchema),
        v.description('The disjunctive match statements contained within this rule.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'The kind of resource this is, in this case dfareporting#channelGroupingRule.',
        ),
      ),
      name: v.pipe(v.string(), v.description('Rule name.')),
    }),
  ),
  v.description('Represents a DfaReporting channel grouping rule.'),
)

export type ChannelGroupingRule = v.InferOutput<typeof ChannelGroupingRuleSchema>

export const ChannelGroupingSchema = v.pipe(
  v.partial(
    v.object({
      fallbackName: v.pipe(v.string(), v.description('ChannelGrouping fallback name.')),
      kind: v.pipe(
        v.string(),
        v.description('The kind of resource this is, in this case dfareporting#channelGrouping.'),
      ),
      name: v.pipe(v.string(), v.description('ChannelGrouping name.')),
      rules: v.pipe(
        v.array(ChannelGroupingRuleSchema),
        v.description('The rules contained within this channel grouping.'),
      ),
    }),
  ),
  v.description('Represents a DfaReporting channel grouping.'),
)

export type ChannelGrouping = v.InferOutput<typeof ChannelGroupingSchema>

export const CitiesListResponseSchema = v.pipe(
  v.partial(
    v.object({
      cities: v.pipe(v.array(CitySchema), v.description('City collection.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#citiesListResponse".',
        ),
      ),
    }),
  ),
  v.description('City List Response'),
)

export type CitiesListResponse = v.InferOutput<typeof CitiesListResponseSchema>

export const CreativeClickThroughUrlSchema = v.pipe(
  v.partial(
    v.object({
      computedClickThroughUrl: v.pipe(
        v.string(),
        v.description(
          "Read-only convenience field representing the actual URL that will be used for this click-through. The URL is computed as follows: - If landingPageId is specified then that landing page's URL is assigned to this field. - Otherwise, the customClickThroughUrl is assigned to this field. ",
        ),
      ),
      customClickThroughUrl: v.pipe(
        v.string(),
        v.description(
          'Custom click-through URL. Applicable if the landingPageId field is left unset.',
        ),
      ),
      landingPageId: v.pipe(
        v.string(),
        v.description('ID of the landing page for the click-through URL.'),
      ),
    }),
  ),
  v.description('Click-through URL'),
)

export type CreativeClickThroughUrl = v.InferOutput<typeof CreativeClickThroughUrlSchema>

export const ClickTagSchema = v.pipe(
  v.partial(
    v.object({
      clickThroughUrl: v.pipe(
        CreativeClickThroughUrlSchema,
        v.description(
          'Parameter value for the specified click tag. This field contains a click-through url.',
        ),
      ),
      eventName: v.pipe(
        v.string(),
        v.description(
          'Advertiser event name associated with the click tag. This field is used by DISPLAY_IMAGE_GALLERY and HTML5_BANNER creatives. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          "Parameter name for the specified click tag. For DISPLAY_IMAGE_GALLERY creative assets, this field must match the value of the creative asset's creativeAssetId.name field.",
        ),
      ),
    }),
  ),
  v.description('Creative Click Tag.'),
)

export type ClickTag = v.InferOutput<typeof ClickTagSchema>

export const CompanionSettingSchema = v.pipe(
  v.partial(
    v.object({
      companionsDisabled: v.pipe(
        v.boolean(),
        v.description('Whether companions are disabled for this placement.'),
      ),
      enabledSizes: v.pipe(
        v.array(SizeSchema),
        v.description(
          'Allowlist of companion sizes to be served to this placement. Set this list to null or empty to serve all companion sizes.',
        ),
      ),
      imageOnly: v.pipe(
        v.boolean(),
        v.description('Whether to serve only static images as companions.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#companionSetting".',
        ),
      ),
    }),
  ),
  v.description('Companion Settings'),
)

export type CompanionSetting = v.InferOutput<typeof CompanionSettingSchema>

export const DimensionSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description('The kind of resource this is, in this case dfareporting#dimension.'),
      ),
      name: v.pipe(v.string(), v.description('The dimension name, e.g. dfa:advertiser')),
    }),
  ),
  v.description('Represents a dimension.'),
)

export type Dimension = v.InferOutput<typeof DimensionSchema>

export const MetricSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description('The kind of resource this is, in this case dfareporting#metric.'),
      ),
      name: v.pipe(v.string(), v.description('The metric name, e.g. dfa:impressions')),
    }),
  ),
  v.description('Represents a metric.'),
)

export type Metric = v.InferOutput<typeof MetricSchema>

export const CrossDimensionReachReportCompatibleFieldsSchema = v.pipe(
  v.partial(
    v.object({
      breakdown: v.pipe(
        v.array(DimensionSchema),
        v.description(
          'Dimensions which are compatible to be selected in the "breakdown" section of the report.',
        ),
      ),
      dimensionFilters: v.pipe(
        v.array(DimensionSchema),
        v.description(
          'Dimensions which are compatible to be selected in the "dimensionFilters" section of the report.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'The kind of resource this is, in this case dfareporting#crossDimensionReachReportCompatibleFields.',
        ),
      ),
      metrics: v.pipe(
        v.array(MetricSchema),
        v.description(
          'Metrics which are compatible to be selected in the "metricNames" section of the report.',
        ),
      ),
      overlapMetrics: v.pipe(
        v.array(MetricSchema),
        v.description(
          'Metrics which are compatible to be selected in the "overlapMetricNames" section of the report.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents fields that are compatible to be selected for a report of type "CROSS_DIMENSION_REACH".',
  ),
)

export type CrossDimensionReachReportCompatibleFields = v.InferOutput<
  typeof CrossDimensionReachReportCompatibleFieldsSchema
>

export const FloodlightReportCompatibleFieldsSchema = v.pipe(
  v.partial(
    v.object({
      dimensionFilters: v.pipe(
        v.array(DimensionSchema),
        v.description(
          'Dimensions which are compatible to be selected in the "dimensionFilters" section of the report.',
        ),
      ),
      dimensions: v.pipe(
        v.array(DimensionSchema),
        v.description(
          'Dimensions which are compatible to be selected in the "dimensions" section of the report.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'The kind of resource this is, in this case dfareporting#floodlightReportCompatibleFields.',
        ),
      ),
      metrics: v.pipe(
        v.array(MetricSchema),
        v.description(
          'Metrics which are compatible to be selected in the "metricNames" section of the report.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents fields that are compatible to be selected for a report of type "FlOODLIGHT".',
  ),
)

export type FloodlightReportCompatibleFields = v.InferOutput<
  typeof FloodlightReportCompatibleFieldsSchema
>

export const PathReportCompatibleFieldsSchema = v.pipe(
  v.partial(
    v.object({
      channelGroupings: v.pipe(
        v.array(DimensionSchema),
        v.description(
          'Dimensions which are compatible to be selected in the "channelGroupings" section of the report.',
        ),
      ),
      dimensions: v.pipe(
        v.array(DimensionSchema),
        v.description(
          'Dimensions which are compatible to be selected in the "dimensions" section of the report.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'The kind of resource this is, in this case dfareporting#pathReportCompatibleFields.',
        ),
      ),
      metrics: v.pipe(
        v.array(MetricSchema),
        v.description(
          'Metrics which are compatible to be selected in the "metricNames" section of the report.',
        ),
      ),
      pathFilters: v.pipe(
        v.array(DimensionSchema),
        v.description(
          'Dimensions which are compatible to be selected in the "pathFilters" section of the report.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents fields that are compatible to be selected for a report of type "PATH".',
  ),
)

export type PathReportCompatibleFields = v.InferOutput<typeof PathReportCompatibleFieldsSchema>

export const PathToConversionReportCompatibleFieldsSchema = v.pipe(
  v.partial(
    v.object({
      conversionDimensions: v.pipe(
        v.array(DimensionSchema),
        v.description(
          'Conversion dimensions which are compatible to be selected in the "conversionDimensions" section of the report.',
        ),
      ),
      customFloodlightVariables: v.pipe(
        v.array(DimensionSchema),
        v.description(
          'Custom floodlight variables which are compatible to be selected in the "customFloodlightVariables" section of the report.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'The kind of resource this is, in this case dfareporting#pathToConversionReportCompatibleFields.',
        ),
      ),
      metrics: v.pipe(
        v.array(MetricSchema),
        v.description(
          'Metrics which are compatible to be selected in the "metricNames" section of the report.',
        ),
      ),
      perInteractionDimensions: v.pipe(
        v.array(DimensionSchema),
        v.description(
          'Per-interaction dimensions which are compatible to be selected in the "perInteractionDimensions" section of the report.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents fields that are compatible to be selected for a report of type "PATH_TO_CONVERSION".',
  ),
)

export type PathToConversionReportCompatibleFields = v.InferOutput<
  typeof PathToConversionReportCompatibleFieldsSchema
>

export const ReachReportCompatibleFieldsSchema = v.pipe(
  v.partial(
    v.object({
      dimensionFilters: v.pipe(
        v.array(DimensionSchema),
        v.description(
          'Dimensions which are compatible to be selected in the "dimensionFilters" section of the report.',
        ),
      ),
      dimensions: v.pipe(
        v.array(DimensionSchema),
        v.description(
          'Dimensions which are compatible to be selected in the "dimensions" section of the report.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'The kind of resource this is, in this case dfareporting#reachReportCompatibleFields.',
        ),
      ),
      metrics: v.pipe(
        v.array(MetricSchema),
        v.description(
          'Metrics which are compatible to be selected in the "metricNames" section of the report.',
        ),
      ),
      pivotedActivityMetrics: v.pipe(
        v.array(MetricSchema),
        v.description(
          'Metrics which are compatible to be selected as activity metrics to pivot on in the "activities" section of the report.',
        ),
      ),
      reachByFrequencyMetrics: v.pipe(
        v.array(MetricSchema),
        v.description(
          'Metrics which are compatible to be selected in the "reachByFrequencyMetricNames" section of the report.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents fields that are compatible to be selected for a report of type "REACH".',
  ),
)

export type ReachReportCompatibleFields = v.InferOutput<typeof ReachReportCompatibleFieldsSchema>

export const ReportCompatibleFieldsSchema = v.pipe(
  v.partial(
    v.object({
      dimensionFilters: v.pipe(
        v.array(DimensionSchema),
        v.description(
          'Dimensions which are compatible to be selected in the "dimensionFilters" section of the report.',
        ),
      ),
      dimensions: v.pipe(
        v.array(DimensionSchema),
        v.description(
          'Dimensions which are compatible to be selected in the "dimensions" section of the report.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'The kind of resource this is, in this case dfareporting#reportCompatibleFields.',
        ),
      ),
      metrics: v.pipe(
        v.array(MetricSchema),
        v.description(
          'Metrics which are compatible to be selected in the "metricNames" section of the report.',
        ),
      ),
      pivotedActivityMetrics: v.pipe(
        v.array(MetricSchema),
        v.description(
          'Metrics which are compatible to be selected as activity metrics to pivot on in the "activities" section of the report.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents fields that are compatible to be selected for a report of type "STANDARD".',
  ),
)

export type ReportCompatibleFields = v.InferOutput<typeof ReportCompatibleFieldsSchema>

export const CompatibleFieldsSchema = v.pipe(
  v.partial(
    v.object({
      crossDimensionReachReportCompatibleFields: v.pipe(
        CrossDimensionReachReportCompatibleFieldsSchema,
        v.description(
          'Contains items that are compatible to be selected for a report of type "CROSS_DIMENSION_REACH".',
        ),
      ),
      floodlightReportCompatibleFields: v.pipe(
        FloodlightReportCompatibleFieldsSchema,
        v.description(
          'Contains items that are compatible to be selected for a report of type "FLOODLIGHT".',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description('The kind of resource this is, in this case dfareporting#compatibleFields.'),
      ),
      pathAttributionReportCompatibleFields: v.pipe(
        PathReportCompatibleFieldsSchema,
        v.description(
          'Contains items that are compatible to be selected for a report of type "PATH_ATTRIBUTION".',
        ),
      ),
      pathReportCompatibleFields: v.pipe(
        PathReportCompatibleFieldsSchema,
        v.description(
          'Contains items that are compatible to be selected for a report of type "PATH".',
        ),
      ),
      pathToConversionReportCompatibleFields: v.pipe(
        PathToConversionReportCompatibleFieldsSchema,
        v.description(
          'Contains items that are compatible to be selected for a report of type "PATH_TO_CONVERSION".',
        ),
      ),
      reachReportCompatibleFields: v.pipe(
        ReachReportCompatibleFieldsSchema,
        v.description(
          'Contains items that are compatible to be selected for a report of type "REACH".',
        ),
      ),
      reportCompatibleFields: v.pipe(
        ReportCompatibleFieldsSchema,
        v.description(
          'Contains items that are compatible to be selected for a report of type "STANDARD".',
        ),
      ),
    }),
  ),
  v.description('Represents a response to the queryCompatibleFields method.'),
)

export type CompatibleFields = v.InferOutput<typeof CompatibleFieldsSchema>

export const ConnectionTypesListResponseSchema = v.pipe(
  v.partial(
    v.object({
      connectionTypes: v.pipe(
        v.array(ConnectionTypeSchema),
        v.description('Collection of connection types such as broadband and mobile.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#connectionTypesListResponse".',
        ),
      ),
    }),
  ),
  v.description('Connection Type List Response'),
)

export type ConnectionTypesListResponse = v.InferOutput<typeof ConnectionTypesListResponseSchema>

export const ContentCategorySchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(
        v.string(),
        v.description(
          'Account ID of this content category. This is a read-only field that can be left blank.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('ID of this content category. This is a read-only, auto-generated field.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#contentCategory".',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of this content category. This is a required field and must be less than 256 characters long and unique among content categories of the same account.',
        ),
      ),
    }),
  ),
  v.description('Organizes placements according to the contents of their associated webpages.'),
)

export type ContentCategory = v.InferOutput<typeof ContentCategorySchema>

export const ContentCategoriesListResponseSchema = v.pipe(
  v.partial(
    v.object({
      contentCategories: v.pipe(
        v.array(ContentCategorySchema),
        v.description('Content category collection.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#contentCategoriesListResponse".',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Pagination token to be used for the next list operation.'),
      ),
    }),
  ),
  v.description('Content Category List Response'),
)

export type ContentCategoriesListResponse = v.InferOutput<
  typeof ContentCategoriesListResponseSchema
>

export const CustomFloodlightVariableSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customFloodlightVariable".',
        ),
      ),
      type: v.pipe(
        v.picklist([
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
        v.description(
          'The type of custom floodlight variable to supply a value for. These map to the "u[1-20]=" in the tags.',
        ),
      ),
      value: v.pipe(
        v.string(),
        v.description(
          'The value of the custom floodlight variable. The length of string must not exceed 100 characters.',
        ),
      ),
    }),
  ),
  v.description(
    'A custom floodlight variable. This field may only be used when calling batchinsert; it is not supported by batchupdate.',
  ),
)

export type CustomFloodlightVariable = v.InferOutput<typeof CustomFloodlightVariableSchema>

export const ConversionSchema = v.pipe(
  v.partial(
    v.object({
      childDirectedTreatment: v.pipe(
        v.boolean(),
        v.description(
          'Whether this particular request may come from a user under the age of 13, under COPPA compliance.',
        ),
      ),
      customVariables: v.pipe(
        v.array(CustomFloodlightVariableSchema),
        v.description(
          'Custom floodlight variables. This field may only be used when calling batchinsert; it is not supported by batchupdate.',
        ),
      ),
      dclid: v.pipe(
        v.string(),
        v.description(
          'The display click ID. This field is mutually exclusive with encryptedUserId, encryptedUserIdCandidates[], matchId, mobileDeviceId and gclid. This or encryptedUserId or encryptedUserIdCandidates[] or matchId or mobileDeviceId or gclid is a required field.',
        ),
      ),
      encryptedUserId: v.pipe(
        v.string(),
        v.description(
          'The alphanumeric encrypted user ID. When set, encryptionInfo should also be specified. This field is mutually exclusive with encryptedUserIdCandidates[], matchId, mobileDeviceId, gclid and dclid. This or encryptedUserIdCandidates[] or matchId or mobileDeviceId or gclid or dclid is a required field.',
        ),
      ),
      encryptedUserIdCandidates: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of the alphanumeric encrypted user IDs. Any user ID with exposure prior to the conversion timestamp will be used in the inserted conversion. If no such user ID is found then the conversion will be rejected with INVALID_ARGUMENT error. When set, encryptionInfo should also be specified. This field may only be used when calling batchinsert; it is not supported by batchupdate. This field is mutually exclusive with encryptedUserId, matchId, mobileDeviceId, gclid and dclid. This or encryptedUserId or matchId or mobileDeviceId or gclid or dclid is a required field.',
        ),
      ),
      floodlightActivityId: v.pipe(
        v.string(),
        v.description('Floodlight Activity ID of this conversion. This is a required field.'),
      ),
      floodlightConfigurationId: v.pipe(
        v.string(),
        v.description('Floodlight Configuration ID of this conversion. This is a required field.'),
      ),
      gclid: v.pipe(
        v.string(),
        v.description(
          'The Google click ID. This field is mutually exclusive with encryptedUserId, encryptedUserIdCandidates[], matchId, mobileDeviceId and dclid. This or encryptedUserId or encryptedUserIdCandidates[] or matchId or mobileDeviceId or dclid is a required field.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#conversion".',
        ),
      ),
      limitAdTracking: v.pipe(
        v.boolean(),
        v.description(
          'Whether Limit Ad Tracking is enabled. When set to true, the conversion will be used for reporting but not targeting. This will prevent remarketing.',
        ),
      ),
      matchId: v.pipe(
        v.string(),
        v.description(
          'The match ID field. A match ID is your own first-party identifier that has been synced with Google using the match ID feature in Floodlight. This field is mutually exclusive with encryptedUserId, encryptedUserIdCandidates[],mobileDeviceId, gclid and dclid. This or encryptedUserId or encryptedUserIdCandidates[] or mobileDeviceId or gclid or dclid is a required field.',
        ),
      ),
      mobileDeviceId: v.pipe(
        v.string(),
        v.description(
          'The mobile device ID. This field is mutually exclusive with encryptedUserId, encryptedUserIdCandidates[], matchId, gclid and dclid. This or encryptedUserId or encryptedUserIdCandidates[] or matchId or gclid or dclid is a required field.',
        ),
      ),
      nonPersonalizedAd: v.pipe(
        v.boolean(),
        v.description('Whether the conversion was for a non personalized ad.'),
      ),
      ordinal: v.pipe(
        v.string(),
        v.description(
          'The ordinal of the conversion. Use this field to control how conversions of the same user and day are de-duplicated. This is a required field.',
        ),
      ),
      quantity: v.pipe(v.string(), v.description('The quantity of the conversion.')),
      timestampMicros: v.pipe(
        v.string(),
        v.description(
          'The timestamp of conversion, in Unix epoch micros. This is a required field.',
        ),
      ),
      treatmentForUnderage: v.pipe(
        v.boolean(),
        v.description(
          "Whether this particular request may come from a user under the age of 16 (may differ by country), under compliance with the European Union's General Data Protection Regulation (GDPR).",
        ),
      ),
      value: v.pipe(v.number(), v.description('The value of the conversion.')),
    }),
  ),
  v.description(
    'A Conversion represents when a user successfully performs a desired action after seeing an ad.',
  ),
)

export type Conversion = v.InferOutput<typeof ConversionSchema>

export const ConversionErrorSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.picklist(['INVALID_ARGUMENT', 'INTERNAL', 'PERMISSION_DENIED', 'NOT_FOUND']),
        v.description('The error code.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#conversionError".',
        ),
      ),
      message: v.pipe(v.string(), v.description('A description of the error.')),
    }),
  ),
  v.description('The error code and description for a conversion that failed to insert or update.'),
)

export type ConversionError = v.InferOutput<typeof ConversionErrorSchema>

export const ConversionStatusSchema = v.pipe(
  v.partial(
    v.object({
      conversion: v.pipe(
        ConversionSchema,
        v.description('The original conversion that was inserted or updated.'),
      ),
      errors: v.pipe(
        v.array(ConversionErrorSchema),
        v.description('A list of errors related to this conversion.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#conversionStatus".',
        ),
      ),
    }),
  ),
  v.description(
    'The original conversion that was inserted or updated and whether there were any errors.',
  ),
)

export type ConversionStatus = v.InferOutput<typeof ConversionStatusSchema>

export const EncryptionInfoSchema = v.pipe(
  v.partial(
    v.object({
      encryptionEntityId: v.pipe(
        v.string(),
        v.description(
          'The encryption entity ID. This should match the encryption configuration for ad serving or Data Transfer.',
        ),
      ),
      encryptionEntityType: v.pipe(
        v.picklist([
          'ENCRYPTION_ENTITY_TYPE_UNKNOWN',
          'DCM_ACCOUNT',
          'DCM_ADVERTISER',
          'DBM_PARTNER',
          'DBM_ADVERTISER',
          'ADWORDS_CUSTOMER',
          'DFP_NETWORK_CODE',
        ]),
        v.description(
          'The encryption entity type. This should match the encryption configuration for ad serving or Data Transfer.',
        ),
      ),
      encryptionSource: v.pipe(
        v.picklist(['ENCRYPTION_SCOPE_UNKNOWN', 'AD_SERVING', 'DATA_TRANSFER']),
        v.description(
          'Describes whether the encrypted cookie was received from ad serving (the %m macro) or from Data Transfer.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#encryptionInfo".',
        ),
      ),
    }),
  ),
  v.description('A description of how user IDs are encrypted.'),
)

export type EncryptionInfo = v.InferOutput<typeof EncryptionInfoSchema>

export const ConversionsBatchInsertRequestSchema = v.pipe(
  v.partial(
    v.object({
      conversions: v.pipe(
        v.array(ConversionSchema),
        v.description('The set of conversions to insert.'),
      ),
      encryptionInfo: v.pipe(
        EncryptionInfoSchema,
        v.description(
          'Describes how encryptedUserId or encryptedUserIdCandidates[] is encrypted. This is a required field if encryptedUserId or encryptedUserIdCandidates[] is used.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#conversionsBatchInsertRequest".',
        ),
      ),
    }),
  ),
  v.description('Insert Conversions Request.'),
)

export type ConversionsBatchInsertRequest = v.InferOutput<
  typeof ConversionsBatchInsertRequestSchema
>

export const ConversionsBatchInsertResponseSchema = v.pipe(
  v.partial(
    v.object({
      hasFailures: v.pipe(
        v.boolean(),
        v.description('Indicates that some or all conversions failed to insert.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#conversionsBatchInsertResponse".',
        ),
      ),
      status: v.pipe(
        v.array(ConversionStatusSchema),
        v.description(
          'The insert status of each conversion. Statuses are returned in the same order that conversions are inserted.',
        ),
      ),
    }),
  ),
  v.description('Insert Conversions Response.'),
)

export type ConversionsBatchInsertResponse = v.InferOutput<
  typeof ConversionsBatchInsertResponseSchema
>

export const ConversionsBatchUpdateRequestSchema = v.pipe(
  v.partial(
    v.object({
      conversions: v.pipe(
        v.array(ConversionSchema),
        v.description('The set of conversions to update.'),
      ),
      encryptionInfo: v.pipe(
        EncryptionInfoSchema,
        v.description(
          'Describes how encryptedUserId is encrypted. This is a required field if encryptedUserId is used.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#conversionsBatchUpdateRequest".',
        ),
      ),
    }),
  ),
  v.description('Update Conversions Request.'),
)

export type ConversionsBatchUpdateRequest = v.InferOutput<
  typeof ConversionsBatchUpdateRequestSchema
>

export const ConversionsBatchUpdateResponseSchema = v.pipe(
  v.partial(
    v.object({
      hasFailures: v.pipe(
        v.boolean(),
        v.description('Indicates that some or all conversions failed to update.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#conversionsBatchUpdateResponse".',
        ),
      ),
      status: v.pipe(
        v.array(ConversionStatusSchema),
        v.description(
          'The update status of each conversion. Statuses are returned in the same order that conversions are updated.',
        ),
      ),
    }),
  ),
  v.description('Update Conversions Response.'),
)

export type ConversionsBatchUpdateResponse = v.InferOutput<
  typeof ConversionsBatchUpdateResponseSchema
>

export const CountriesListResponseSchema = v.pipe(
  v.partial(
    v.object({
      countries: v.pipe(v.array(CountrySchema), v.description('Country collection.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#countriesListResponse".',
        ),
      ),
    }),
  ),
  v.description('Country List Response'),
)

export type CountriesListResponse = v.InferOutput<typeof CountriesListResponseSchema>

export const TargetWindowSchema = v.pipe(
  v.partial(
    v.object({
      customHtml: v.pipe(v.string(), v.description('User-entered value.')),
      targetWindowOption: v.pipe(
        v.picklist(['NEW_WINDOW', 'CURRENT_WINDOW', 'CUSTOM']),
        v.description(
          'Type of browser window for which the backup image of the flash creative can be displayed.',
        ),
      ),
    }),
  ),
  v.description('Target Window.'),
)

export type TargetWindow = v.InferOutput<typeof TargetWindowSchema>

export const OffsetPositionSchema = v.pipe(
  v.partial(
    v.object({
      left: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Offset distance from left side of an asset or a window.'),
      ),
      top: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Offset distance from top side of an asset or a window.'),
      ),
    }),
  ),
  v.description('Offset Position.'),
)

export type OffsetPosition = v.InferOutput<typeof OffsetPositionSchema>

export const PopupWindowPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      dimension: v.pipe(
        SizeSchema,
        v.description(
          'Popup dimension for a creative. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA and all VPAID',
        ),
      ),
      offset: v.pipe(
        OffsetPositionSchema,
        v.description(
          'Upper-left corner coordinates of the popup window. Applicable if positionType is COORDINATES.',
        ),
      ),
      positionType: v.pipe(
        v.picklist(['CENTER', 'COORDINATES']),
        v.description('Popup window position either centered or at specific coordinate.'),
      ),
      showAddressBar: v.pipe(
        v.boolean(),
        v.description('Whether to display the browser address bar.'),
      ),
      showMenuBar: v.pipe(v.boolean(), v.description('Whether to display the browser menu bar.')),
      showScrollBar: v.pipe(
        v.boolean(),
        v.description('Whether to display the browser scroll bar.'),
      ),
      showStatusBar: v.pipe(
        v.boolean(),
        v.description('Whether to display the browser status bar.'),
      ),
      showToolBar: v.pipe(v.boolean(), v.description('Whether to display the browser tool bar.')),
      title: v.pipe(v.string(), v.description('Title of popup window.')),
    }),
  ),
  v.description('Popup Window Properties.'),
)

export type PopupWindowProperties = v.InferOutput<typeof PopupWindowPropertiesSchema>

export const CreativeCustomEventSchema = v.pipe(
  v.partial(
    v.object({
      advertiserCustomEventId: v.pipe(
        v.string(),
        v.description(
          'Unique ID of this event used by Reporting and Data Transfer. This is a read-only field.',
        ),
      ),
      advertiserCustomEventName: v.pipe(
        v.string(),
        v.description('User-entered name for the event.'),
      ),
      advertiserCustomEventType: v.pipe(
        v.picklist(['ADVERTISER_EVENT_TIMER', 'ADVERTISER_EVENT_EXIT', 'ADVERTISER_EVENT_COUNTER']),
        v.description('Type of the event. This is a read-only field.'),
      ),
      artworkLabel: v.pipe(
        v.string(),
        v.description(
          'Artwork label column, used to link events in Campaign Manager back to events in Studio. This is a required field and should not be modified after insertion.',
        ),
      ),
      artworkType: v.pipe(
        v.picklist([
          'ARTWORK_TYPE_FLASH',
          'ARTWORK_TYPE_HTML5',
          'ARTWORK_TYPE_MIXED',
          'ARTWORK_TYPE_IMAGE',
        ]),
        v.description('Artwork type used by the creative.This is a read-only field.'),
      ),
      exitClickThroughUrl: v.pipe(
        CreativeClickThroughUrlSchema,
        v.description(
          'Exit click-through URL for the event. This field is used only for exit events.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'ID of this event. This is a required field and should not be modified after insertion.',
        ),
      ),
      popupWindowProperties: v.pipe(
        PopupWindowPropertiesSchema,
        v.description(
          'Properties for rich media popup windows. This field is used only for exit events.',
        ),
      ),
      targetType: v.pipe(
        v.picklist(['TARGET_BLANK', 'TARGET_TOP', 'TARGET_SELF', 'TARGET_PARENT', 'TARGET_POPUP']),
        v.description('Target type used by the event.'),
      ),
      videoReportingId: v.pipe(
        v.string(),
        v.description(
          'Video reporting ID, used to differentiate multiple videos in a single creative. This is a read-only field.',
        ),
      ),
    }),
  ),
  v.description('Creative Custom Event.'),
)

export type CreativeCustomEvent = v.InferOutput<typeof CreativeCustomEventSchema>

export const RuleSchema = v.pipe(
  v.partial(
    v.object({
      assetId: v.pipe(
        v.string(),
        v.description(
          'A creativeAssets[].id. This should refer to one of the parent assets in this creative. This is a required field.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('A user-friendly name for this rule. This is a required field.'),
      ),
      targetingTemplateId: v.pipe(
        v.string(),
        v.description(
          'A targeting template ID. The targeting from the targeting template will be used to determine whether this asset should be served. This is a required field.',
        ),
      ),
    }),
  ),
  v.description(
    'A rule associates an asset with a targeting template for asset-level targeting. Applicable to INSTREAM_VIDEO creatives.',
  ),
)

export type Rule = v.InferOutput<typeof RuleSchema>

export const CreativeAssetSelectionSchema = v.pipe(
  v.partial(
    v.object({
      defaultAssetId: v.pipe(
        v.string(),
        v.description(
          'A creativeAssets[].id. This should refer to one of the parent assets in this creative, and will be served if none of the rules match. This is a required field.',
        ),
      ),
      rules: v.pipe(
        v.array(RuleSchema),
        v.description(
          'Rules determine which asset will be served to a viewer. Rules will be evaluated in the order in which they are stored in this list. This list must contain at least one rule. Applicable to INSTREAM_VIDEO creatives.',
        ),
      ),
    }),
  ),
  v.description(
    'Encapsulates the list of rules for asset selection and a default asset in case none of the rules match. Applicable to INSTREAM_VIDEO creatives.',
  ),
)

export type CreativeAssetSelection = v.InferOutput<typeof CreativeAssetSelectionSchema>

export const CreativeAssetIdSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Name of the creative asset. This is a required field while inserting an asset. After insertion, this assetIdentifier is used to identify the uploaded asset. Characters in the name must be alphanumeric or one of the following: ".-_ ". Spaces are allowed.',
        ),
      ),
      type: v.pipe(
        v.picklist(['IMAGE', 'FLASH', 'VIDEO', 'HTML', 'HTML_IMAGE', 'AUDIO']),
        v.description(
          'Type of asset to upload. This is a required field. FLASH and IMAGE are no longer supported for new uploads. All image assets should use HTML_IMAGE.',
        ),
      ),
    }),
  ),
  v.description('Creative Asset ID.'),
)

export type CreativeAssetId = v.InferOutput<typeof CreativeAssetIdSchema>

export const CreativeAssetSchema = v.pipe(
  v.partial(
    v.object({
      actionScript3: v.pipe(
        v.boolean(),
        v.description(
          'Whether ActionScript3 is enabled for the flash asset. This is a read-only field. Applicable to the following creative type: FLASH_INPAGE. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
        ),
      ),
      active: v.pipe(
        v.boolean(),
        v.description(
          'Whether the video or audio asset is active. This is a read-only field for VPAID_NON_LINEAR_VIDEO assets. Applicable to the following creative types: INSTREAM_AUDIO, INSTREAM_VIDEO and all VPAID.',
        ),
      ),
      additionalSizes: v.pipe(
        v.array(SizeSchema),
        v.description(
          'Additional sizes associated with this creative asset. HTML5 asset generated by compatible software such as GWD will be able to support more sizes this creative asset can render.',
        ),
      ),
      alignment: v.pipe(
        v.picklist(['ALIGNMENT_TOP', 'ALIGNMENT_RIGHT', 'ALIGNMENT_BOTTOM', 'ALIGNMENT_LEFT']),
        v.description(
          'Possible alignments for an asset. This is a read-only field. Applicable to the following creative types: RICH_MEDIA_DISPLAY_MULTI_FLOATING_INTERSTITIAL .',
        ),
      ),
      artworkType: v.pipe(
        v.picklist([
          'ARTWORK_TYPE_FLASH',
          'ARTWORK_TYPE_HTML5',
          'ARTWORK_TYPE_MIXED',
          'ARTWORK_TYPE_IMAGE',
        ]),
        v.description(
          'Artwork type of rich media creative. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA.',
        ),
      ),
      assetIdentifier: v.pipe(
        CreativeAssetIdSchema,
        v.description(
          'Identifier of this asset. This is the same identifier returned during creative asset insert operation. This is a required field. Applicable to all but the following creative types: all REDIRECT and TRACKING_TEXT.',
        ),
      ),
      audioBitRate: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Audio stream bit rate in kbps. This is a read-only field. Applicable to the following creative types: INSTREAM_AUDIO, INSTREAM_VIDEO and all VPAID.',
        ),
      ),
      audioSampleRate: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Audio sample bit rate in hertz. This is a read-only field. Applicable to the following creative types: INSTREAM_AUDIO, INSTREAM_VIDEO and all VPAID.',
        ),
      ),
      backupImageExit: v.pipe(
        CreativeCustomEventSchema,
        v.description(
          'Exit event configured for the backup image. Applicable to the following creative types: all RICH_MEDIA.',
        ),
      ),
      bitRate: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Detected bit-rate for audio or video asset. This is a read-only field. Applicable to the following creative types: INSTREAM_AUDIO, INSTREAM_VIDEO and all VPAID.',
        ),
      ),
      childAssetType: v.pipe(
        v.picklist([
          'CHILD_ASSET_TYPE_FLASH',
          'CHILD_ASSET_TYPE_VIDEO',
          'CHILD_ASSET_TYPE_IMAGE',
          'CHILD_ASSET_TYPE_DATA',
        ]),
        v.description(
          'Rich media child asset type. This is a read-only field. Applicable to the following creative types: all VPAID.',
        ),
      ),
      collapsedSize: v.pipe(
        SizeSchema,
        v.description(
          'Size of an asset when collapsed. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA and all VPAID. Additionally, applicable to assets whose displayType is ASSET_DISPLAY_TYPE_EXPANDING or ASSET_DISPLAY_TYPE_PEEL_DOWN.',
        ),
      ),
      companionCreativeIds: v.pipe(
        v.array(v.string()),
        v.description(
          'List of companion creatives assigned to an in-stream video creative asset. Acceptable values include IDs of existing flash and image creatives. Applicable to INSTREAM_VIDEO creative type with dynamicAssetSelection set to true.',
        ),
      ),
      customStartTimeValue: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Custom start time in seconds for making the asset visible. Applicable to the following creative types: all RICH_MEDIA. Value must be greater than or equal to 0.',
        ),
      ),
      detectedFeatures: v.pipe(
        v.array(
          v.picklist([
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
        ),
        v.description(
          'List of feature dependencies for the creative asset that are detected by Campaign Manager. Feature dependencies are features that a browser must be able to support in order to render your HTML5 creative correctly. This is a read-only, auto-generated field. Applicable to the following creative types: HTML5_BANNER. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
        ),
      ),
      displayType: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'Type of rich media asset. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA.',
        ),
      ),
      duration: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Duration in seconds for which an asset will be displayed. Applicable to the following creative types: INSTREAM_AUDIO, INSTREAM_VIDEO and VPAID_LINEAR_VIDEO. Value must be greater than or equal to 1.',
        ),
      ),
      durationType: v.pipe(
        v.picklist([
          'ASSET_DURATION_TYPE_AUTO',
          'ASSET_DURATION_TYPE_NONE',
          'ASSET_DURATION_TYPE_CUSTOM',
        ]),
        v.description(
          'Duration type for which an asset will be displayed. Applicable to the following creative types: all RICH_MEDIA.',
        ),
      ),
      expandedDimension: v.pipe(
        SizeSchema,
        v.description(
          'Detected expanded dimension for video asset. This is a read-only field. Applicable to the following creative types: INSTREAM_VIDEO and all VPAID.',
        ),
      ),
      fileSize: v.pipe(
        v.string(),
        v.description(
          'File size associated with this creative asset. This is a read-only field. Applicable to all but the following creative types: all REDIRECT and TRACKING_TEXT.',
        ),
      ),
      flashVersion: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Flash version of the asset. This is a read-only field. Applicable to the following creative types: FLASH_INPAGE, all RICH_MEDIA, and all VPAID. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
        ),
      ),
      frameRate: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'Video frame rate for video asset in frames per second. This is a read-only field. Applicable to the following creative types: INSTREAM_VIDEO and all VPAID.',
        ),
      ),
      hideFlashObjects: v.pipe(
        v.boolean(),
        v.description(
          'Whether to hide Flash objects flag for an asset. Applicable to the following creative types: all RICH_MEDIA.',
        ),
      ),
      hideSelectionBoxes: v.pipe(
        v.boolean(),
        v.description(
          'Whether to hide selection boxes flag for an asset. Applicable to the following creative types: all RICH_MEDIA.',
        ),
      ),
      horizontallyLocked: v.pipe(
        v.boolean(),
        v.description(
          'Whether the asset is horizontally locked. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'Numeric ID of this creative asset. This is a required field and should not be modified. Applicable to all but the following creative types: all REDIRECT and TRACKING_TEXT.',
        ),
      ),
      idDimensionValue: v.pipe(
        DimensionValueSchema,
        v.description(
          'Dimension value for the ID of the asset. This is a read-only, auto-generated field.',
        ),
      ),
      mediaDuration: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'Detected duration for audio or video asset. This is a read-only field. Applicable to the following creative types: INSTREAM_AUDIO, INSTREAM_VIDEO and all VPAID.',
        ),
      ),
      mimeType: v.pipe(
        v.string(),
        v.description(
          'Detected MIME type for audio or video asset. This is a read-only field. Applicable to the following creative types: INSTREAM_AUDIO, INSTREAM_VIDEO and all VPAID.',
        ),
      ),
      offset: v.pipe(
        OffsetPositionSchema,
        v.description(
          'Offset position for an asset in collapsed mode. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA and all VPAID. Additionally, only applicable to assets whose displayType is ASSET_DISPLAY_TYPE_EXPANDING or ASSET_DISPLAY_TYPE_PEEL_DOWN.',
        ),
      ),
      orientation: v.pipe(
        v.picklist(['LANDSCAPE', 'PORTRAIT', 'SQUARE']),
        v.description('Orientation of video asset. This is a read-only, auto-generated field.'),
      ),
      originalBackup: v.pipe(
        v.boolean(),
        v.description(
          'Whether the backup asset is original or changed by the user in Campaign Manager. Applicable to the following creative types: all RICH_MEDIA.',
        ),
      ),
      politeLoad: v.pipe(
        v.boolean(),
        v.description('Whether this asset is used as a polite load asset.'),
      ),
      position: v.pipe(
        OffsetPositionSchema,
        v.description(
          'Offset position for an asset. Applicable to the following creative types: all RICH_MEDIA.',
        ),
      ),
      positionLeftUnit: v.pipe(
        v.picklist(['OFFSET_UNIT_PIXEL', 'OFFSET_UNIT_PERCENT', 'OFFSET_UNIT_PIXEL_FROM_CENTER']),
        v.description(
          'Offset left unit for an asset. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA.',
        ),
      ),
      positionTopUnit: v.pipe(
        v.picklist(['OFFSET_UNIT_PIXEL', 'OFFSET_UNIT_PERCENT', 'OFFSET_UNIT_PIXEL_FROM_CENTER']),
        v.description(
          'Offset top unit for an asset. This is a read-only field if the asset displayType is ASSET_DISPLAY_TYPE_OVERLAY. Applicable to the following creative types: all RICH_MEDIA.',
        ),
      ),
      progressiveServingUrl: v.pipe(
        v.string(),
        v.description(
          'Progressive URL for video asset. This is a read-only field. Applicable to the following creative types: INSTREAM_VIDEO and all VPAID.',
        ),
      ),
      pushdown: v.pipe(
        v.boolean(),
        v.description(
          'Whether the asset pushes down other content. Applicable to the following creative types: all RICH_MEDIA. Additionally, only applicable when the asset offsets are 0, the collapsedSize.width matches size.width, and the collapsedSize.height is less than size.height.',
        ),
      ),
      pushdownDuration: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'Pushdown duration in seconds for an asset. Applicable to the following creative types: all RICH_MEDIA.Additionally, only applicable when the asset pushdown field is true, the offsets are 0, the collapsedSize.width matches size.width, and the collapsedSize.height is less than size.height. Acceptable values are 0 to 9.99, inclusive.',
        ),
      ),
      role: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'Role of the asset in relation to creative. Applicable to all but the following creative types: all REDIRECT and TRACKING_TEXT. This is a required field. PRIMARY applies to DISPLAY, FLASH_INPAGE, HTML5_BANNER, IMAGE, DISPLAY_IMAGE_GALLERY, all RICH_MEDIA (which may contain multiple primary assets), and all VPAID creatives. BACKUP_IMAGE applies to FLASH_INPAGE, HTML5_BANNER, all RICH_MEDIA, and all VPAID creatives. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE. ADDITIONAL_IMAGE and ADDITIONAL_FLASH apply to FLASH_INPAGE creatives. OTHER refers to assets from sources other than Campaign Manager, such as Studio uploaded assets, applicable to all RICH_MEDIA and all VPAID creatives. PARENT_VIDEO refers to videos uploaded by the user in Campaign Manager and is applicable to INSTREAM_VIDEO and VPAID_LINEAR_VIDEO creatives. TRANSCODED_VIDEO refers to videos transcoded by Campaign Manager from PARENT_VIDEO assets and is applicable to INSTREAM_VIDEO and VPAID_LINEAR_VIDEO creatives. ALTERNATE_VIDEO refers to the Campaign Manager representation of child asset videos from Studio, and is applicable to VPAID_LINEAR_VIDEO creatives. These cannot be added or removed within Campaign Manager. For VPAID_LINEAR_VIDEO creatives, PARENT_VIDEO, TRANSCODED_VIDEO and ALTERNATE_VIDEO assets that are marked active serve as backup in case the VPAID creative cannot be served. Only PARENT_VIDEO assets can be added or removed for an INSTREAM_VIDEO or VPAID_LINEAR_VIDEO creative. PARENT_AUDIO refers to audios uploaded by the user in Campaign Manager and is applicable to INSTREAM_AUDIO creatives. TRANSCODED_AUDIO refers to audios transcoded by Campaign Manager from PARENT_AUDIO assets and is applicable to INSTREAM_AUDIO creatives. ',
        ),
      ),
      size: v.pipe(
        SizeSchema,
        v.description(
          'Size associated with this creative asset. This is a required field when applicable; however for IMAGE and FLASH_INPAGE, creatives if left blank, this field will be automatically set using the actual size of the associated image asset. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, FLASH_INPAGE, HTML5_BANNER, IMAGE, and all RICH_MEDIA. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
        ),
      ),
      sslCompliant: v.pipe(
        v.boolean(),
        v.description(
          'Whether the asset is SSL-compliant. This is a read-only field. Applicable to all but the following creative types: all REDIRECT and TRACKING_TEXT.',
        ),
      ),
      startTimeType: v.pipe(
        v.picklist(['ASSET_START_TIME_TYPE_NONE', 'ASSET_START_TIME_TYPE_CUSTOM']),
        v.description(
          'Initial wait time type before making the asset visible. Applicable to the following creative types: all RICH_MEDIA.',
        ),
      ),
      streamingServingUrl: v.pipe(
        v.string(),
        v.description(
          'Streaming URL for video asset. This is a read-only field. Applicable to the following creative types: INSTREAM_VIDEO and all VPAID.',
        ),
      ),
      transparency: v.pipe(
        v.boolean(),
        v.description(
          'Whether the asset is transparent. Applicable to the following creative types: all RICH_MEDIA. Additionally, only applicable to HTML5 assets.',
        ),
      ),
      verticallyLocked: v.pipe(
        v.boolean(),
        v.description(
          'Whether the asset is vertically locked. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA.',
        ),
      ),
      windowMode: v.pipe(
        v.picklist(['OPAQUE', 'WINDOW', 'TRANSPARENT']),
        v.description(
          'Window mode options for flash assets. Applicable to the following creative types: FLASH_INPAGE, RICH_MEDIA_DISPLAY_EXPANDING, RICH_MEDIA_IM_EXPAND, RICH_MEDIA_DISPLAY_BANNER, and RICH_MEDIA_INPAGE_FLOATING.',
        ),
      ),
      zIndex: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'zIndex value of an asset. Applicable to the following creative types: all RICH_MEDIA.Additionally, only applicable to assets whose displayType is NOT one of the following types: ASSET_DISPLAY_TYPE_INPAGE or ASSET_DISPLAY_TYPE_OVERLAY. Acceptable values are -999999999 to 999999999, inclusive.',
        ),
      ),
      zipFilename: v.pipe(
        v.string(),
        v.description(
          'File name of zip file. This is a read-only field. Applicable to the following creative types: HTML5_BANNER.',
        ),
      ),
      zipFilesize: v.pipe(
        v.string(),
        v.description(
          'Size of zip file. This is a read-only field. Applicable to the following creative types: HTML5_BANNER.',
        ),
      ),
    }),
  ),
  v.description('Creative Asset.'),
)

export type CreativeAsset = v.InferOutput<typeof CreativeAssetSchema>

export const CreativeFieldAssignmentSchema = v.pipe(
  v.partial(
    v.object({
      creativeFieldId: v.pipe(v.string(), v.description('ID of the creative field.')),
      creativeFieldValueId: v.pipe(v.string(), v.description('ID of the creative field value.')),
    }),
  ),
  v.description('Creative Field Assignment.'),
)

export type CreativeFieldAssignment = v.InferOutput<typeof CreativeFieldAssignmentSchema>

export const FsCommandSchema = v.pipe(
  v.partial(
    v.object({
      left: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Distance from the left of the browser.Applicable when positionOption is DISTANCE_FROM_TOP_LEFT_CORNER.',
        ),
      ),
      positionOption: v.pipe(
        v.picklist(['CENTERED', 'DISTANCE_FROM_TOP_LEFT_CORNER']),
        v.description('Position in the browser where the window will open.'),
      ),
      top: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Distance from the top of the browser. Applicable when positionOption is DISTANCE_FROM_TOP_LEFT_CORNER.',
        ),
      ),
      windowHeight: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Height of the window.'),
      ),
      windowWidth: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Width of the window.'),
      ),
    }),
  ),
  v.description('FsCommand.'),
)

export type FsCommand = v.InferOutput<typeof FsCommandSchema>

export const ObaIconSchema = v.pipe(
  v.partial(
    v.object({
      iconClickThroughUrl: v.pipe(
        v.string(),
        v.description('URL to redirect to when an OBA icon is clicked.'),
      ),
      iconClickTrackingUrl: v.pipe(
        v.string(),
        v.description('URL to track click when an OBA icon is clicked.'),
      ),
      iconViewTrackingUrl: v.pipe(
        v.string(),
        v.description('URL to track view when an OBA icon is clicked.'),
      ),
      program: v.pipe(
        v.string(),
        v.description(
          'Identifies the industry initiative that the icon supports. For example, AdChoices.',
        ),
      ),
      resourceUrl: v.pipe(
        v.string(),
        v.description(
          'OBA icon resource URL. Campaign Manager only supports image and JavaScript icons. Learn more',
        ),
      ),
      size: v.pipe(SizeSchema, v.description('OBA icon size.')),
      xPosition: v.pipe(
        v.string(),
        v.description('OBA icon x coordinate position. Accepted values are left or right.'),
      ),
      yPosition: v.pipe(
        v.string(),
        v.description('OBA icon y coordinate position. Accepted values are top or bottom.'),
      ),
    }),
  ),
  v.description('Online Behavioral Advertiser icon.'),
)

export type ObaIcon = v.InferOutput<typeof ObaIconSchema>

export const VideoOffsetSchema = v.pipe(
  v.partial(
    v.object({
      offsetPercentage: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Duration, as a percentage of video duration. Do not set when offsetSeconds is set. Acceptable values are 0 to 100, inclusive.',
        ),
      ),
      offsetSeconds: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Duration, in seconds. Do not set when offsetPercentage is set. Acceptable values are 0 to 86399, inclusive.',
        ),
      ),
    }),
  ),
  v.description('Video Offset'),
)

export type VideoOffset = v.InferOutput<typeof VideoOffsetSchema>

export const ThirdPartyTrackingUrlSchema = v.pipe(
  v.partial(
    v.object({
      thirdPartyUrlType: v.pipe(
        v.picklist([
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
        ]),
        v.description('Third-party URL type for in-stream video and in-stream audio creatives.'),
      ),
      url: v.pipe(v.string(), v.description('URL for the specified third-party URL type.')),
    }),
  ),
  v.description('Third-party Tracking URL.'),
)

export type ThirdPartyTrackingUrl = v.InferOutput<typeof ThirdPartyTrackingUrlSchema>

export const UniversalAdIdSchema = v.pipe(
  v.partial(
    v.object({
      registry: v.pipe(
        v.picklist(['OTHER', 'AD_ID_OFFICIAL', 'CLEARCAST', 'DCM']),
        v.description('Registry used for the Ad ID value.'),
      ),
      value: v.pipe(
        v.string(),
        v.description(
          'ID value for this creative. Only alphanumeric characters and the following symbols are valid: "_/\\-". Maximum length is 64 characters. Read only when registry is DCM.',
        ),
      ),
    }),
  ),
  v.description(
    'A Universal Ad ID as per the VAST 4.0 spec. Applicable to the following creative types: INSTREAM_AUDIO, INSTREAM_VIDEO and VPAID.',
  ),
)

export type UniversalAdId = v.InferOutput<typeof UniversalAdIdSchema>

export const CreativeSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(
        v.string(),
        v.description(
          'Account ID of this creative. This field, if left unset, will be auto-generated for both insert and update operations. Applicable to all creative types.',
        ),
      ),
      active: v.pipe(
        v.boolean(),
        v.description('Whether the creative is active. Applicable to all creative types.'),
      ),
      adParameters: v.pipe(
        v.string(),
        v.description(
          'Ad parameters user for VPAID creative. This is a read-only field. Applicable to the following creative types: all VPAID.',
        ),
      ),
      adTagKeys: v.pipe(
        v.array(v.string()),
        v.description(
          'Keywords for a Rich Media creative. Keywords let you customize the creative settings of a Rich Media ad running on your site without having to contact the advertiser. You can use keywords to dynamically change the look or functionality of a creative. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
        ),
      ),
      additionalSizes: v.pipe(
        v.array(SizeSchema),
        v.description(
          'Additional sizes associated with a responsive creative. When inserting or updating a creative either the size ID field or size width and height fields can be used. Applicable to DISPLAY creatives when the primary asset type is HTML_IMAGE.',
        ),
      ),
      advertiserId: v.pipe(
        v.string(),
        v.description(
          'Advertiser ID of this creative. This is a required field. Applicable to all creative types.',
        ),
      ),
      allowScriptAccess: v.pipe(
        v.boolean(),
        v.description(
          'Whether script access is allowed for this creative. This is a read-only and deprecated field which will automatically be set to true on update. Applicable to the following creative types: FLASH_INPAGE.',
        ),
      ),
      archived: v.pipe(
        v.boolean(),
        v.description('Whether the creative is archived. Applicable to all creative types.'),
      ),
      artworkType: v.pipe(
        v.picklist([
          'ARTWORK_TYPE_FLASH',
          'ARTWORK_TYPE_HTML5',
          'ARTWORK_TYPE_MIXED',
          'ARTWORK_TYPE_IMAGE',
        ]),
        v.description(
          'Type of artwork used for the creative. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
        ),
      ),
      authoringSource: v.pipe(
        v.picklist([
          'CREATIVE_AUTHORING_SOURCE_DCM',
          'CREATIVE_AUTHORING_SOURCE_DBM',
          'CREATIVE_AUTHORING_SOURCE_STUDIO',
          'CREATIVE_AUTHORING_SOURCE_GWD',
          'CREATIVE_AUTHORING_SOURCE_ACS',
        ]),
        v.description(
          'Source application where creative was authored. Presently, only DBM authored creatives will have this field set. Applicable to all creative types.',
        ),
      ),
      authoringTool: v.pipe(
        v.picklist(['NINJA', 'SWIFFY']),
        v.description(
          'Authoring tool for HTML5 banner creatives. This is a read-only field. Applicable to the following creative types: HTML5_BANNER.',
        ),
      ),
      autoAdvanceImages: v.pipe(
        v.boolean(),
        v.description(
          'Whether images are automatically advanced for image gallery creatives. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY.',
        ),
      ),
      backgroundColor: v.pipe(
        v.string(),
        v.description(
          'The 6-character HTML color code, beginning with #, for the background of the window area where the Flash file is displayed. Default is white. Applicable to the following creative types: FLASH_INPAGE.',
        ),
      ),
      backupImageClickThroughUrl: v.pipe(
        CreativeClickThroughUrlSchema,
        v.description(
          'Click-through URL for backup image. Applicable to ENHANCED_BANNER when the primary asset type is not HTML_IMAGE.',
        ),
      ),
      backupImageFeatures: v.pipe(
        v.array(
          v.picklist([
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
        ),
        v.description(
          "List of feature dependencies that will cause a backup image to be served if the browser that serves the ad does not support them. Feature dependencies are features that a browser must be able to support in order to render your HTML5 creative asset correctly. This field is initially auto-generated to contain all features detected by Campaign Manager for all the assets of this creative and can then be modified by the client. To reset this field, copy over all the creativeAssets' detected features. Applicable to the following creative types: HTML5_BANNER. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.",
        ),
      ),
      backupImageReportingLabel: v.pipe(
        v.string(),
        v.description(
          'Reporting label used for HTML5 banner backup image. Applicable to the following creative types: DISPLAY when the primary asset type is not HTML_IMAGE.',
        ),
      ),
      backupImageTargetWindow: v.pipe(
        TargetWindowSchema,
        v.description(
          'Target window for backup image. Applicable to the following creative types: FLASH_INPAGE and HTML5_BANNER. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
        ),
      ),
      clickTags: v.pipe(
        v.array(ClickTagSchema),
        v.description(
          'Click tags of the creative. For DISPLAY, FLASH_INPAGE, and HTML5_BANNER creatives, this is a subset of detected click tags for the assets associated with this creative. After creating a flash asset, detected click tags will be returned in the creativeAssetMetadata. When inserting the creative, populate the creative clickTags field using the creativeAssetMetadata.clickTags field. For DISPLAY_IMAGE_GALLERY creatives, there should be exactly one entry in this list for each image creative asset. A click tag is matched with a corresponding creative asset by matching the clickTag.name field with the creativeAsset.assetIdentifier.name field. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, FLASH_INPAGE, HTML5_BANNER. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
        ),
      ),
      commercialId: v.pipe(
        v.string(),
        v.description(
          'Industry standard ID assigned to creative for reach and frequency. Applicable to INSTREAM_VIDEO_REDIRECT creatives.',
        ),
      ),
      companionCreatives: v.pipe(
        v.array(v.string()),
        v.description(
          'List of companion creatives assigned to an in-Stream video creative. Acceptable values include IDs of existing flash and image creatives. Applicable to the following creative types: all VPAID, all INSTREAM_AUDIO and all INSTREAM_VIDEO with dynamicAssetSelection set to false.',
        ),
      ),
      compatibility: v.pipe(
        v.array(
          v.picklist([
            'DISPLAY',
            'DISPLAY_INTERSTITIAL',
            'APP',
            'APP_INTERSTITIAL',
            'IN_STREAM_VIDEO',
            'IN_STREAM_AUDIO',
          ]),
        ),
        v.description(
          'Compatibilities associated with this creative. This is a read-only field. DISPLAY and DISPLAY_INTERSTITIAL refer to rendering either on desktop or on mobile devices or in mobile apps for regular or interstitial ads, respectively. APP and APP_INTERSTITIAL are for rendering in mobile apps. Only pre-existing creatives may have these compatibilities since new creatives will either be assigned DISPLAY or DISPLAY_INTERSTITIAL instead. IN_STREAM_VIDEO refers to rendering in in-stream video ads developed with the VAST standard. IN_STREAM_AUDIO refers to rendering in in-stream audio ads developed with the VAST standard. Applicable to all creative types. Acceptable values are: - "APP" - "APP_INTERSTITIAL" - "IN_STREAM_VIDEO" - "IN_STREAM_AUDIO" - "DISPLAY" - "DISPLAY_INTERSTITIAL" ',
        ),
      ),
      convertFlashToHtml5: v.pipe(
        v.boolean(),
        v.description(
          "Whether Flash assets associated with the creative need to be automatically converted to HTML5. This flag is enabled by default and users can choose to disable it if they don't want the system to generate and use HTML5 asset for this creative. Applicable to the following creative type: FLASH_INPAGE. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.",
        ),
      ),
      counterCustomEvents: v.pipe(
        v.array(CreativeCustomEventSchema),
        v.description(
          'List of counter events configured for the creative. For DISPLAY_IMAGE_GALLERY creatives, these are read-only and auto-generated from clickTags. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, all RICH_MEDIA, and all VPAID.',
        ),
      ),
      creativeAssetSelection: v.pipe(
        CreativeAssetSelectionSchema,
        v.description('Required if dynamicAssetSelection is true.'),
      ),
      creativeAssets: v.pipe(
        v.array(CreativeAssetSchema),
        v.description(
          'Assets associated with a creative. Applicable to all but the following creative types: INTERNAL_REDIRECT, INTERSTITIAL_INTERNAL_REDIRECT, and REDIRECT',
        ),
      ),
      creativeFieldAssignments: v.pipe(
        v.array(CreativeFieldAssignmentSchema),
        v.description(
          'Creative field assignments for this creative. Applicable to all creative types.',
        ),
      ),
      customKeyValues: v.pipe(
        v.array(v.string()),
        v.description(
          'Custom key-values for a Rich Media creative. Key-values let you customize the creative settings of a Rich Media ad running on your site without having to contact the advertiser. You can use key-values to dynamically change the look or functionality of a creative. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
        ),
      ),
      dynamicAssetSelection: v.pipe(
        v.boolean(),
        v.description(
          'Set this to true to enable the use of rules to target individual assets in this creative. When set to true creativeAssetSelection must be set. This also controls asset-level companions. When this is true, companion creatives should be assigned to creative assets. Learn more. Applicable to INSTREAM_VIDEO creatives.',
        ),
      ),
      exitCustomEvents: v.pipe(
        v.array(CreativeCustomEventSchema),
        v.description(
          'List of exit events configured for the creative. For DISPLAY and DISPLAY_IMAGE_GALLERY creatives, these are read-only and auto-generated from clickTags, For DISPLAY, an event is also created from the backupImageReportingLabel. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, all RICH_MEDIA, and all VPAID. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
        ),
      ),
      fsCommand: v.pipe(
        FsCommandSchema,
        v.description(
          'OpenWindow FSCommand of this creative. This lets the SWF file communicate with either Flash Player or the program hosting Flash Player, such as a web browser. This is only triggered if allowScriptAccess field is true. Applicable to the following creative types: FLASH_INPAGE.',
        ),
      ),
      htmlCode: v.pipe(
        v.string(),
        v.description(
          'HTML code for the creative. This is a required field when applicable. This field is ignored if htmlCodeLocked is true. Applicable to the following creative types: all CUSTOM, FLASH_INPAGE, and HTML5_BANNER, and all RICH_MEDIA.',
        ),
      ),
      htmlCodeLocked: v.pipe(
        v.boolean(),
        v.description(
          'Whether HTML code is generated by Campaign Manager or manually entered. Set to true to ignore changes to htmlCode. Applicable to the following creative types: FLASH_INPAGE and HTML5_BANNER.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'ID of this creative. This is a read-only, auto-generated field. Applicable to all creative types.',
        ),
      ),
      idDimensionValue: v.pipe(
        DimensionValueSchema,
        v.description(
          'Dimension value for the ID of this creative. This is a read-only field. Applicable to all creative types.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creative".',
        ),
      ),
      lastModifiedInfo: v.pipe(
        LastModifiedInfoSchema,
        v.description(
          'Creative last modification information. This is a read-only field. Applicable to all creative types.',
        ),
      ),
      latestTraffickedCreativeId: v.pipe(
        v.string(),
        v.description(
          'Latest Studio trafficked creative ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
        ),
      ),
      mediaDescription: v.pipe(
        v.string(),
        v.description(
          'Description of the audio or video ad. Applicable to the following creative types: all INSTREAM_VIDEO, INSTREAM_AUDIO, and all VPAID.',
        ),
      ),
      mediaDuration: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'Creative audio or video duration in seconds. This is a read-only field. Applicable to the following creative types: INSTREAM_VIDEO, INSTREAM_AUDIO, all RICH_MEDIA, and all VPAID.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of the creative. This is a required field and must be less than 256 characters long. Applicable to all creative types.',
        ),
      ),
      obaIcon: v.pipe(
        ObaIconSchema,
        v.description(
          'Online behavioral advertising icon to be added to the creative. Applicable to the following creative types: all INSTREAM_VIDEO.',
        ),
      ),
      overrideCss: v.pipe(
        v.string(),
        v.description(
          'Override CSS value for rich media creatives. Applicable to the following creative types: all RICH_MEDIA.',
        ),
      ),
      progressOffset: v.pipe(
        VideoOffsetSchema,
        v.description(
          'Amount of time to play the video before counting a view. Applicable to the following creative types: all INSTREAM_VIDEO.',
        ),
      ),
      redirectUrl: v.pipe(
        v.string(),
        v.description(
          'URL of hosted image or hosted video or another ad tag. For INSTREAM_VIDEO_REDIRECT creatives this is the in-stream video redirect URL. The standard for a VAST (Video Ad Serving Template) ad response allows for a redirect link to another VAST 2.0 or 3.0 call. This is a required field when applicable. Applicable to the following creative types: DISPLAY_REDIRECT, INTERNAL_REDIRECT, INTERSTITIAL_INTERNAL_REDIRECT, and INSTREAM_VIDEO_REDIRECT',
        ),
      ),
      renderingId: v.pipe(
        v.string(),
        v.description(
          'ID of current rendering version. This is a read-only field. Applicable to all creative types.',
        ),
      ),
      renderingIdDimensionValue: v.pipe(
        DimensionValueSchema,
        v.description(
          'Dimension value for the rendering ID of this creative. This is a read-only field. Applicable to all creative types.',
        ),
      ),
      requiredFlashPluginVersion: v.pipe(
        v.string(),
        v.description(
          'The minimum required Flash plugin version for this creative. For example, 11.2.202.235. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
        ),
      ),
      requiredFlashVersion: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The internal Flash version for this creative as calculated by Studio. This is a read-only field. Applicable to the following creative types: FLASH_INPAGE all RICH_MEDIA, and all VPAID. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
        ),
      ),
      size: v.pipe(
        SizeSchema,
        v.description(
          'Size associated with this creative. When inserting or updating a creative either the size ID field or size width and height fields can be used. This is a required field when applicable; however for IMAGE, FLASH_INPAGE creatives, and for DISPLAY creatives with a primary asset of type HTML_IMAGE, if left blank, this field will be automatically set using the actual size of the associated image assets. Applicable to the following creative types: DISPLAY, DISPLAY_IMAGE_GALLERY, FLASH_INPAGE, HTML5_BANNER, IMAGE, and all RICH_MEDIA.',
        ),
      ),
      skipOffset: v.pipe(
        VideoOffsetSchema,
        v.description(
          'Amount of time to play the video before the skip button appears. Applicable to the following creative types: all INSTREAM_VIDEO.',
        ),
      ),
      skippable: v.pipe(
        v.boolean(),
        v.description(
          'Whether the user can choose to skip the creative. Applicable to the following creative types: all INSTREAM_VIDEO and all VPAID.',
        ),
      ),
      sslCompliant: v.pipe(
        v.boolean(),
        v.description(
          'Whether the creative is SSL-compliant. This is a read-only field. Applicable to all creative types.',
        ),
      ),
      sslOverride: v.pipe(
        v.boolean(),
        v.description(
          "Whether creative should be treated as SSL compliant even if the system scan shows it's not. Applicable to all creative types.",
        ),
      ),
      studioAdvertiserId: v.pipe(
        v.string(),
        v.description(
          'Studio advertiser ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
        ),
      ),
      studioCreativeId: v.pipe(
        v.string(),
        v.description(
          'Studio creative ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
        ),
      ),
      studioTraffickedCreativeId: v.pipe(
        v.string(),
        v.description(
          'Studio trafficked creative ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
        ),
      ),
      subaccountId: v.pipe(
        v.string(),
        v.description(
          'Subaccount ID of this creative. This field, if left unset, will be auto-generated for both insert and update operations. Applicable to all creative types.',
        ),
      ),
      thirdPartyBackupImageImpressionsUrl: v.pipe(
        v.string(),
        v.description(
          'Third-party URL used to record backup image impressions. Applicable to the following creative types: all RICH_MEDIA.',
        ),
      ),
      thirdPartyRichMediaImpressionsUrl: v.pipe(
        v.string(),
        v.description(
          'Third-party URL used to record rich media impressions. Applicable to the following creative types: all RICH_MEDIA.',
        ),
      ),
      thirdPartyUrls: v.pipe(
        v.array(ThirdPartyTrackingUrlSchema),
        v.description(
          'Third-party URLs for tracking in-stream creative events. Applicable to the following creative types: all INSTREAM_VIDEO, all INSTREAM_AUDIO, and all VPAID.',
        ),
      ),
      timerCustomEvents: v.pipe(
        v.array(CreativeCustomEventSchema),
        v.description(
          'List of timer events configured for the creative. For DISPLAY_IMAGE_GALLERY creatives, these are read-only and auto-generated from clickTags. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, all RICH_MEDIA, and all VPAID. Applicable to DISPLAY when the primary asset is not HTML_IMAGE.',
        ),
      ),
      totalFileSize: v.pipe(
        v.string(),
        v.description(
          'Combined size of all creative assets. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
        ),
      ),
      type: v.pipe(
        v.picklist([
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
        v.description(
          'Type of this creative. This is a required field. Applicable to all creative types. *Note:* FLASH_INPAGE, HTML5_BANNER, and IMAGE are only used for existing creatives. New creatives should use DISPLAY as a replacement for these types.',
        ),
      ),
      universalAdId: v.pipe(
        UniversalAdIdSchema,
        v.description(
          'A Universal Ad ID as per the VAST 4.0 spec. Applicable to the following creative types: INSTREAM_AUDIO and INSTREAM_VIDEO and VPAID.',
        ),
      ),
      version: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The version number helps you keep track of multiple versions of your creative in your reports. The version number will always be auto-generated during insert operations to start at 1. For tracking creatives the version cannot be incremented and will always remain at 1. For all other creative types the version can be incremented only by 1 during update operations. In addition, the version will be automatically incremented by 1 when undergoing Rich Media creative merging. Applicable to all creative types.',
        ),
      ),
    }),
  ),
  v.description('Contains properties of a Creative.'),
)

export type Creative = v.InferOutput<typeof CreativeSchema>

export const CreativeAssetMetadataSchema = v.pipe(
  v.partial(
    v.object({
      assetIdentifier: v.pipe(
        CreativeAssetIdSchema,
        v.description('ID of the creative asset. This is a required field.'),
      ),
      clickTags: v.pipe(
        v.array(ClickTagSchema),
        v.description(
          'List of detected click tags for assets. This is a read-only, auto-generated field. This field is empty for a rich media asset.',
        ),
      ),
      counterCustomEvents: v.pipe(
        v.array(CreativeCustomEventSchema),
        v.description(
          'List of counter events configured for the asset. This is a read-only, auto-generated field and only applicable to a rich media asset.',
        ),
      ),
      detectedFeatures: v.pipe(
        v.array(
          v.picklist([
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
        ),
        v.description(
          'List of feature dependencies for the creative asset that are detected by Campaign Manager. Feature dependencies are features that a browser must be able to support in order to render your HTML5 creative correctly. This is a read-only, auto-generated field.',
        ),
      ),
      exitCustomEvents: v.pipe(
        v.array(CreativeCustomEventSchema),
        v.description(
          'List of exit events configured for the asset. This is a read-only, auto-generated field and only applicable to a rich media asset.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('Numeric ID of the asset. This is a read-only, auto-generated field.'),
      ),
      idDimensionValue: v.pipe(
        DimensionValueSchema,
        v.description(
          'Dimension value for the numeric ID of the asset. This is a read-only, auto-generated field.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeAssetMetadata".',
        ),
      ),
      richMedia: v.pipe(
        v.boolean(),
        v.description(
          'True if the uploaded asset is a rich media asset. This is a read-only, auto-generated field.',
        ),
      ),
      timerCustomEvents: v.pipe(
        v.array(CreativeCustomEventSchema),
        v.description(
          'List of timer events configured for the asset. This is a read-only, auto-generated field and only applicable to a rich media asset.',
        ),
      ),
      warnedValidationRules: v.pipe(
        v.array(
          v.picklist([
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
        ),
        v.description(
          'Rules validated during code generation that generated a warning. This is a read-only, auto-generated field. Possible values are: - "ADMOB_REFERENCED" - "ASSET_FORMAT_UNSUPPORTED_DCM" - "ASSET_INVALID" - "CLICK_TAG_HARD_CODED" - "CLICK_TAG_INVALID" - "CLICK_TAG_IN_GWD" - "CLICK_TAG_MISSING" - "CLICK_TAG_MORE_THAN_ONE" - "CLICK_TAG_NON_TOP_LEVEL" - "COMPONENT_UNSUPPORTED_DCM" - "ENABLER_UNSUPPORTED_METHOD_DCM" - "EXTERNAL_FILE_REFERENCED" - "FILE_DETAIL_EMPTY" - "FILE_TYPE_INVALID" - "GWD_PROPERTIES_INVALID" - "HTML5_FEATURE_UNSUPPORTED" - "LINKED_FILE_NOT_FOUND" - "MAX_FLASH_VERSION_11" - "MRAID_REFERENCED" - "NOT_SSL_COMPLIANT" - "ORPHANED_ASSET" - "PRIMARY_HTML_MISSING" - "SVG_INVALID" - "ZIP_INVALID" ',
        ),
      ),
    }),
  ),
  v.description(
    'CreativeAssets contains properties of a creative asset file which will be uploaded or has already been uploaded. Refer to the creative sample code for how to upload assets and insert a creative.',
  ),
)

export type CreativeAssetMetadata = v.InferOutput<typeof CreativeAssetMetadataSchema>

export const CreativeFieldSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(
        v.string(),
        v.description(
          'Account ID of this creative field. This is a read-only field that can be left blank.',
        ),
      ),
      advertiserId: v.pipe(
        v.string(),
        v.description(
          'Advertiser ID of this creative field. This is a required field on insertion.',
        ),
      ),
      advertiserIdDimensionValue: v.pipe(
        DimensionValueSchema,
        v.description(
          'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('ID of this creative field. This is a read-only, auto-generated field.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeField".',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of this creative field. This is a required field and must be less than 256 characters long and unique among creative fields of the same advertiser.',
        ),
      ),
      subaccountId: v.pipe(
        v.string(),
        v.description(
          'Subaccount ID of this creative field. This is a read-only field that can be left blank.',
        ),
      ),
    }),
  ),
  v.description('Contains properties of a creative field.'),
)

export type CreativeField = v.InferOutput<typeof CreativeFieldSchema>

export const CreativeFieldValueSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'ID of this creative field value. This is a read-only, auto-generated field.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeFieldValue".',
        ),
      ),
      value: v.pipe(
        v.string(),
        v.description(
          'Value of this creative field value. It needs to be less than 256 characters in length and unique per creative field.',
        ),
      ),
    }),
  ),
  v.description('Contains properties of a creative field value.'),
)

export type CreativeFieldValue = v.InferOutput<typeof CreativeFieldValueSchema>

export const CreativeFieldValuesListResponseSchema = v.pipe(
  v.partial(
    v.object({
      creativeFieldValues: v.pipe(
        v.array(CreativeFieldValueSchema),
        v.description('Creative field value collection.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeFieldValuesListResponse".',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Pagination token to be used for the next list operation.'),
      ),
    }),
  ),
  v.description('Creative Field Value List Response'),
)

export type CreativeFieldValuesListResponse = v.InferOutput<
  typeof CreativeFieldValuesListResponseSchema
>

export const CreativeFieldsListResponseSchema = v.pipe(
  v.partial(
    v.object({
      creativeFields: v.pipe(
        v.array(CreativeFieldSchema),
        v.description('Creative field collection.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeFieldsListResponse".',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Pagination token to be used for the next list operation.'),
      ),
    }),
  ),
  v.description('Creative Field List Response'),
)

export type CreativeFieldsListResponse = v.InferOutput<typeof CreativeFieldsListResponseSchema>

export const CreativeGroupSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(
        v.string(),
        v.description(
          'Account ID of this creative group. This is a read-only field that can be left blank.',
        ),
      ),
      advertiserId: v.pipe(
        v.string(),
        v.description(
          'Advertiser ID of this creative group. This is a required field on insertion.',
        ),
      ),
      advertiserIdDimensionValue: v.pipe(
        DimensionValueSchema,
        v.description(
          'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
        ),
      ),
      groupNumber: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Subgroup of the creative group. Assign your creative groups to a subgroup in order to filter or manage them more easily. This field is required on insertion and is read-only after insertion. Acceptable values are 1 to 2, inclusive.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('ID of this creative group. This is a read-only, auto-generated field.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeGroup".',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of this creative group. This is a required field and must be less than 256 characters long and unique among creative groups of the same advertiser.',
        ),
      ),
      subaccountId: v.pipe(
        v.string(),
        v.description(
          'Subaccount ID of this creative group. This is a read-only field that can be left blank.',
        ),
      ),
    }),
  ),
  v.description('Contains properties of a creative group.'),
)

export type CreativeGroup = v.InferOutput<typeof CreativeGroupSchema>

export const CreativeGroupsListResponseSchema = v.pipe(
  v.partial(
    v.object({
      creativeGroups: v.pipe(
        v.array(CreativeGroupSchema),
        v.description('Creative group collection.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeGroupsListResponse".',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Pagination token to be used for the next list operation.'),
      ),
    }),
  ),
  v.description('Creative Group List Response'),
)

export type CreativeGroupsListResponse = v.InferOutput<typeof CreativeGroupsListResponseSchema>

export const CreativesListResponseSchema = v.pipe(
  v.partial(
    v.object({
      creatives: v.pipe(v.array(CreativeSchema), v.description('Creative collection.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativesListResponse".',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Pagination token to be used for the next list operation.'),
      ),
    }),
  ),
  v.description('Creative List Response'),
)

export type CreativesListResponse = v.InferOutput<typeof CreativesListResponseSchema>

export const CustomEventClickAnnotationSchema = v.pipe(
  v.partial(
    v.object({
      gclid: v.pipe(
        v.string(),
        v.description(
          'The Google click ID. Use this field to annotate the click associated with the gclid.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEventClickAnnotation".',
        ),
      ),
    }),
  ),
  v.description('Annotate a click event.'),
)

export type CustomEventClickAnnotation = v.InferOutput<typeof CustomEventClickAnnotationSchema>

export const CustomEventImpressionAnnotationSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEventImpressionAnnotation".',
        ),
      ),
      pathImpressionId: v.pipe(
        v.string(),
        v.description(
          'The path impression ID. Use this field to annotate the impression associated with the pathImpressionId.',
        ),
      ),
    }),
  ),
  v.description('Annotate an impression.'),
)

export type CustomEventImpressionAnnotation = v.InferOutput<
  typeof CustomEventImpressionAnnotationSchema
>

export const CustomVariableSchema = v.pipe(
  v.partial(
    v.object({
      index: v.pipe(v.string(), v.description('The index of the custom variable.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customVariable".',
        ),
      ),
      value: v.pipe(
        v.string(),
        v.description(
          'The value of the custom variable. The length of string must not exceed 50 characters.',
        ),
      ),
    }),
  ),
  v.description('Custom variable.'),
)

export type CustomVariable = v.InferOutput<typeof CustomVariableSchema>

export const DV3IdsSchema = v.pipe(
  v.partial(
    v.object({
      dvCampaignId: v.pipe(v.string(), v.description('Campaign ID for DV360.')),
      dvCreativeId: v.pipe(v.string(), v.description('Creative ID for DV360.')),
      dvInsertionOrderId: v.pipe(v.string(), v.description('Insertion Order ID for DV360.')),
      dvLineItemId: v.pipe(v.string(), v.description('Line Item ID for DV360.')),
      dvSiteId: v.pipe(v.string(), v.description('Site ID for DV360.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#dV3Ids".',
        ),
      ),
    }),
  ),
  v.description('DV360 IDs related to the custom event.'),
)

export type DV3Ids = v.InferOutput<typeof DV3IdsSchema>

export const CustomEventInsertSchema = v.pipe(
  v.partial(
    v.object({
      cmDimensions: v.pipe(
        CampaignManagerIdsSchema,
        v.description('Campaign Manager dimensions associated with the event.'),
      ),
      dv3Dimensions: v.pipe(
        DV3IdsSchema,
        v.description('DV360 dimensions associated with the event.'),
      ),
      insertEventType: v.pipe(
        v.picklist(['UNKNOWN', 'IMPRESSION', 'CLICK']),
        v.description('The type of event to insert.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEventInsert".',
        ),
      ),
      matchId: v.pipe(
        v.string(),
        v.description(
          'The match ID field. A match ID is your own first-party identifier that has been synced with Google using the match ID feature in Floodlight. This field is mutually exclusive with mobileDeviceId, and at least one of the two fields is required.',
        ),
      ),
      mobileDeviceId: v.pipe(
        v.string(),
        v.description(
          'The mobile device ID. This field is mutually exclusive with matchId, and at least one of the two fields is required.',
        ),
      ),
    }),
  ),
  v.description('Custom event to be inserted.'),
)

export type CustomEventInsert = v.InferOutput<typeof CustomEventInsertSchema>

export const CustomEventSchema = v.pipe(
  v.partial(
    v.object({
      annotateClickEvent: v.pipe(
        CustomEventClickAnnotationSchema,
        v.description(
          'Annotate a click event. This field is mutually exclusive with insertEvent and annotateImpressionEvent. This or insertEvent and annotateImpressionEvent is a required field.',
        ),
      ),
      annotateImpressionEvent: v.pipe(
        CustomEventImpressionAnnotationSchema,
        v.description(
          'Annotate an impression. This field is mutually exclusive with insertEvent and annotateClickEvent. This or insertEvent and annotateClickEvent is a required field.',
        ),
      ),
      customVariables: v.pipe(
        v.array(CustomVariableSchema),
        v.description('Custom variables associated with the event.'),
      ),
      eventType: v.pipe(
        v.picklist(['UNKNOWN', 'INSERT', 'ANNOTATE']),
        v.description(
          'The type of event. If INSERT, the fields in insertEvent need to be populated. If ANNOTATE, the fields in either annotateClickEvent or annotateImpressionEvent need to be populated.',
        ),
      ),
      floodlightConfigurationId: v.pipe(
        v.string(),
        v.description(
          'Floodlight configuration ID of the advertiser the event is linked to. This is a required field.',
        ),
      ),
      insertEvent: v.pipe(
        CustomEventInsertSchema,
        v.description(
          'Insert custom event. This field is mutually exclusive with annotateClickEvent and annotateImpressionEvent. This or annotateClickEvent and annotateImpressionEvent is a required field.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEvent".',
        ),
      ),
      ordinal: v.pipe(
        v.string(),
        v.description('The ordinal of this custom event. This is a required field.'),
      ),
      timestampMicros: v.pipe(
        v.string(),
        v.description(
          'The timestamp of this custom event, in Unix epoch micros. This is a required field.',
        ),
      ),
    }),
  ),
  v.description(
    'Experimental feature (no support provided) A custom event represents a third party impression, a third party click, an annotation on a first party impression, or an annotation on a first party click.',
  ),
)

export type CustomEvent = v.InferOutput<typeof CustomEventSchema>

export const CustomEventErrorSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.picklist(['UNKNOWN', 'INVALID_ARGUMENT', 'INTERNAL', 'PERMISSION_DENIED', 'NOT_FOUND']),
        v.description('The error code.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEventError".',
        ),
      ),
      message: v.pipe(v.string(), v.description('A description of the error.')),
    }),
  ),
  v.description('The error code and description for a custom event that failed to insert.'),
)

export type CustomEventError = v.InferOutput<typeof CustomEventErrorSchema>

export const CustomEventStatusSchema = v.pipe(
  v.partial(
    v.object({
      customEvent: v.pipe(
        CustomEventSchema,
        v.description('The original custom event that was inserted.'),
      ),
      errors: v.pipe(
        v.array(CustomEventErrorSchema),
        v.description('A list of errors related to this custom event.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEventStatus".',
        ),
      ),
    }),
  ),
  v.description('The original custom event that was inserted and whether there were any errors.'),
)

export type CustomEventStatus = v.InferOutput<typeof CustomEventStatusSchema>

export const CustomEventsBatchInsertRequestSchema = v.pipe(
  v.partial(
    v.object({
      customEvents: v.pipe(
        v.array(CustomEventSchema),
        v.description('The set of custom events to insert.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEventsBatchInsertRequest".',
        ),
      ),
    }),
  ),
  v.description('Insert Custom Events Request.'),
)

export type CustomEventsBatchInsertRequest = v.InferOutput<
  typeof CustomEventsBatchInsertRequestSchema
>

export const CustomEventsBatchInsertResponseSchema = v.pipe(
  v.partial(
    v.object({
      hasFailures: v.pipe(
        v.boolean(),
        v.description('Indicates that some or all custom events failed to insert.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEventsBatchInsertResponse".',
        ),
      ),
      status: v.pipe(
        v.array(CustomEventStatusSchema),
        v.description(
          'The insert status of each custom event. Statuses are returned in the same order that conversions are inserted.',
        ),
      ),
    }),
  ),
  v.description('Insert Custom Events Response.'),
)

export type CustomEventsBatchInsertResponse = v.InferOutput<
  typeof CustomEventsBatchInsertResponseSchema
>

export const CustomRichMediaEventsSchema = v.pipe(
  v.partial(
    v.object({
      filteredEventIds: v.pipe(
        v.array(DimensionValueSchema),
        v.description(
          'List of custom rich media event IDs. Dimension values must be all of type dfa:richMediaEventTypeIdAndName.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'The kind of resource this is, in this case dfareporting#customRichMediaEvents.',
        ),
      ),
    }),
  ),
  v.description('Represents a Custom Rich Media Events group.'),
)

export type CustomRichMediaEvents = v.InferOutput<typeof CustomRichMediaEventsSchema>

export const CustomViewabilityMetricConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      audible: v.pipe(
        v.boolean(),
        v.description('Whether the video must be audible to count an impression.'),
      ),
      timeMillis: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The time in milliseconds the video must play for the Custom Viewability Metric to count an impression. If both this and timePercent are specified, the earlier of the two will be used.',
        ),
      ),
      timePercent: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The percentage of video that must play for the Custom Viewability Metric to count an impression. If both this and timeMillis are specified, the earlier of the two will be used.',
        ),
      ),
      viewabilityPercent: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The percentage of video that must be on screen for the Custom Viewability Metric to count an impression.',
        ),
      ),
    }),
  ),
  v.description(
    'The attributes, like playtime and percent onscreen, that define the Custom Viewability Metric.',
  ),
)

export type CustomViewabilityMetricConfiguration = v.InferOutput<
  typeof CustomViewabilityMetricConfigurationSchema
>

export const CustomViewabilityMetricSchema = v.pipe(
  v.partial(
    v.object({
      configuration: v.pipe(
        CustomViewabilityMetricConfigurationSchema,
        v.description('Configuration of the custom viewability metric.'),
      ),
      id: v.pipe(v.string(), v.description('ID of the custom viewability metric.')),
      name: v.pipe(v.string(), v.description('Name of the custom viewability metric.')),
    }),
  ),
  v.description('Custom Viewability Metric'),
)

export type CustomViewabilityMetric = v.InferOutput<typeof CustomViewabilityMetricSchema>

export const DateRangeSchema = v.pipe(
  v.partial(
    v.object({
      endDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description('The kind of resource this is, in this case dfareporting#dateRange.'),
      ),
      relativeDateRange: v.pipe(
        v.picklist([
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
        ]),
        v.description('The date range relative to the date of when the report is run.'),
      ),
      startDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  v.description('Represents a date range.'),
)

export type DateRange = v.InferOutput<typeof DateRangeSchema>

export const DfpSettingsSchema = v.pipe(
  v.partial(
    v.object({
      dfpNetworkCode: v.pipe(
        v.string(),
        v.description('Ad Manager network code for this directory site.'),
      ),
      dfpNetworkName: v.pipe(
        v.string(),
        v.description('Ad Manager network name for this directory site.'),
      ),
      programmaticPlacementAccepted: v.pipe(
        v.boolean(),
        v.description('Whether this directory site accepts programmatic placements.'),
      ),
      pubPaidPlacementAccepted: v.pipe(
        v.boolean(),
        v.description('Whether this directory site accepts publisher-paid tags.'),
      ),
      publisherPortalOnly: v.pipe(
        v.boolean(),
        v.description('Whether this directory site is available only via Publisher Portal.'),
      ),
    }),
  ),
  v.description('Google Ad Manager Settings'),
)

export type DfpSettings = v.InferOutput<typeof DfpSettingsSchema>

export const DimensionFilterSchema = v.pipe(
  v.partial(
    v.object({
      dimensionName: v.pipe(v.string(), v.description('The name of the dimension to filter.')),
      kind: v.pipe(
        v.string(),
        v.description('The kind of resource this is, in this case dfareporting#dimensionFilter.'),
      ),
      value: v.pipe(v.string(), v.description('The value of the dimension to filter.')),
    }),
  ),
  v.description('Represents a dimension filter.'),
)

export type DimensionFilter = v.InferOutput<typeof DimensionFilterSchema>

export const DimensionValueListSchema = v.pipe(
  v.partial(
    v.object({
      etag: v.pipe(v.string(), v.description('The eTag of this response for caching purposes.')),
      items: v.pipe(
        v.array(DimensionValueSchema),
        v.description('The dimension values returned in this response.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description('The kind of list this is, in this case dfareporting#dimensionValueList.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Continuation token used to page through dimension values. To retrieve the next page of results, set the next request\'s "pageToken" to the value of this field. The page token is only valid for a limited amount of time and should not be persisted.',
        ),
      ),
    }),
  ),
  v.description('Represents the list of DimensionValue resources.'),
)

export type DimensionValueList = v.InferOutput<typeof DimensionValueListSchema>

export const DimensionValueRequestSchema = v.pipe(
  v.partial(
    v.object({
      dimensionName: v.pipe(
        v.string(),
        v.description('The name of the dimension for which values should be requested.'),
      ),
      endDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      filters: v.pipe(
        v.array(DimensionFilterSchema),
        v.description('The list of filters by which to filter values. The filters are ANDed.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'The kind of request this is, in this case dfareporting#dimensionValueRequest .',
        ),
      ),
      startDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  v.description('Represents a DimensionValuesRequest.'),
)

export type DimensionValueRequest = v.InferOutput<typeof DimensionValueRequestSchema>

export const DirectorySiteSettingsSchema = v.pipe(
  v.partial(
    v.object({
      activeViewOptOut: v.pipe(
        v.boolean(),
        v.description('Whether this directory site has disabled active view creatives.'),
      ),
      dfpSettings: v.pipe(DfpSettingsSchema, v.description('Directory site Ad Manager settings.')),
      instreamVideoPlacementAccepted: v.pipe(
        v.boolean(),
        v.description('Whether this site accepts in-stream video ads.'),
      ),
      interstitialPlacementAccepted: v.pipe(
        v.boolean(),
        v.description('Whether this site accepts interstitial ads.'),
      ),
    }),
  ),
  v.description('Directory Site Settings'),
)

export type DirectorySiteSettings = v.InferOutput<typeof DirectorySiteSettingsSchema>

export const DirectorySiteSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('ID of this directory site. This is a read-only, auto-generated field.'),
      ),
      idDimensionValue: v.pipe(
        DimensionValueSchema,
        v.description(
          'Dimension value for the ID of this directory site. This is a read-only, auto-generated field.',
        ),
      ),
      inpageTagFormats: v.pipe(
        v.array(
          v.picklist([
            'STANDARD',
            'IFRAME_JAVASCRIPT_INPAGE',
            'INTERNAL_REDIRECT_INPAGE',
            'JAVASCRIPT_INPAGE',
          ]),
        ),
        v.description(
          'Tag types for regular placements. Acceptable values are: - "STANDARD" - "IFRAME_JAVASCRIPT_INPAGE" - "INTERNAL_REDIRECT_INPAGE" - "JAVASCRIPT_INPAGE" ',
        ),
      ),
      interstitialTagFormats: v.pipe(
        v.array(
          v.picklist([
            'IFRAME_JAVASCRIPT_INTERSTITIAL',
            'INTERNAL_REDIRECT_INTERSTITIAL',
            'JAVASCRIPT_INTERSTITIAL',
          ]),
        ),
        v.description(
          'Tag types for interstitial placements. Acceptable values are: - "IFRAME_JAVASCRIPT_INTERSTITIAL" - "INTERNAL_REDIRECT_INTERSTITIAL" - "JAVASCRIPT_INTERSTITIAL" ',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#directorySite".',
        ),
      ),
      name: v.pipe(v.string(), v.description('Name of this directory site.')),
      settings: v.pipe(DirectorySiteSettingsSchema, v.description('Directory site settings.')),
      url: v.pipe(v.string(), v.description('URL of this directory site.')),
    }),
  ),
  v.description(
    'DirectorySites contains properties of a website from the Site Directory. Sites need to be added to an account via the Sites resource before they can be assigned to a placement.',
  ),
)

export type DirectorySite = v.InferOutput<typeof DirectorySiteSchema>

export const DirectorySitesListResponseSchema = v.pipe(
  v.partial(
    v.object({
      directorySites: v.pipe(
        v.array(DirectorySiteSchema),
        v.description('Directory site collection.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#directorySitesListResponse".',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Pagination token to be used for the next list operation.'),
      ),
    }),
  ),
  v.description('Directory Site List Response'),
)

export type DirectorySitesListResponse = v.InferOutput<typeof DirectorySitesListResponseSchema>

export const DynamicTargetingKeySchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#dynamicTargetingKey".',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of this dynamic targeting key. This is a required field. Must be less than 256 characters long and cannot contain commas. All characters are converted to lowercase.',
        ),
      ),
      objectId: v.pipe(
        v.string(),
        v.description('ID of the object of this dynamic targeting key. This is a required field.'),
      ),
      objectType: v.pipe(
        v.picklist(['OBJECT_ADVERTISER', 'OBJECT_AD', 'OBJECT_CREATIVE', 'OBJECT_PLACEMENT']),
        v.description(
          'Type of the object of this dynamic targeting key. This is a required field.',
        ),
      ),
    }),
  ),
  v.description(
    'Contains properties of a dynamic targeting key. Dynamic targeting keys are unique, user-friendly labels, created at the advertiser level in DCM, that can be assigned to ads, creatives, and placements and used for targeting with Studio dynamic creatives. Use these labels instead of numeric Campaign Manager IDs (such as placement IDs) to save time and avoid errors in your dynamic feeds.',
  ),
)

export type DynamicTargetingKey = v.InferOutput<typeof DynamicTargetingKeySchema>

export const DynamicTargetingKeysListResponseSchema = v.pipe(
  v.partial(
    v.object({
      dynamicTargetingKeys: v.pipe(
        v.array(DynamicTargetingKeySchema),
        v.description('Dynamic targeting key collection.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#dynamicTargetingKeysListResponse".',
        ),
      ),
    }),
  ),
  v.description('Dynamic Targeting Key List Response'),
)

export type DynamicTargetingKeysListResponse = v.InferOutput<
  typeof DynamicTargetingKeysListResponseSchema
>

export const EventTagSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(
        v.string(),
        v.description(
          'Account ID of this event tag. This is a read-only field that can be left blank.',
        ),
      ),
      advertiserId: v.pipe(
        v.string(),
        v.description(
          'Advertiser ID of this event tag. This field or the campaignId field is required on insertion.',
        ),
      ),
      advertiserIdDimensionValue: v.pipe(
        DimensionValueSchema,
        v.description(
          'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
        ),
      ),
      campaignId: v.pipe(
        v.string(),
        v.description(
          'Campaign ID of this event tag. This field or the advertiserId field is required on insertion.',
        ),
      ),
      campaignIdDimensionValue: v.pipe(
        DimensionValueSchema,
        v.description(
          'Dimension value for the ID of the campaign. This is a read-only, auto-generated field.',
        ),
      ),
      enabledByDefault: v.pipe(
        v.boolean(),
        v.description(
          "Whether this event tag should be automatically enabled for all of the advertiser's campaigns and ads.",
        ),
      ),
      excludeFromAdxRequests: v.pipe(
        v.boolean(),
        v.description(
          'Whether to remove this event tag from ads that are trafficked through Display & Video 360 to Ad Exchange. This may be useful if the event tag uses a pixel that is unapproved for Ad Exchange bids on one or more networks, such as the Google Display Network.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('ID of this event tag. This is a read-only, auto-generated field.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#eventTag".',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of this event tag. This is a required field and must be less than 256 characters long.',
        ),
      ),
      siteFilterType: v.pipe(
        v.picklist(['WHITELIST', 'BLACKLIST']),
        v.description(
          'Site filter type for this event tag. If no type is specified then the event tag will be applied to all sites.',
        ),
      ),
      siteIds: v.pipe(
        v.array(v.string()),
        v.description(
          'Filter list of site IDs associated with this event tag. The siteFilterType determines whether this is a allowlist or blocklist filter.',
        ),
      ),
      sslCompliant: v.pipe(
        v.boolean(),
        v.description('Whether this tag is SSL-compliant or not. This is a read-only field.'),
      ),
      status: v.pipe(
        v.picklist(['ENABLED', 'DISABLED']),
        v.description(
          'Status of this event tag. Must be ENABLED for this event tag to fire. This is a required field.',
        ),
      ),
      subaccountId: v.pipe(
        v.string(),
        v.description(
          'Subaccount ID of this event tag. This is a read-only field that can be left blank.',
        ),
      ),
      type: v.pipe(
        v.picklist([
          'IMPRESSION_IMAGE_EVENT_TAG',
          'IMPRESSION_JAVASCRIPT_EVENT_TAG',
          'CLICK_THROUGH_EVENT_TAG',
        ]),
        v.description(
          'Event tag type. Can be used to specify whether to use a third-party pixel, a third-party JavaScript URL, or a third-party click-through URL for either impression or click tracking. This is a required field.',
        ),
      ),
      url: v.pipe(
        v.string(),
        v.description(
          'Payload URL for this event tag. The URL on a click-through event tag should have a landing page URL appended to the end of it. This field is required on insertion.',
        ),
      ),
      urlEscapeLevels: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of times the landing page URL should be URL-escaped before being appended to the click-through event tag URL. Only applies to click-through event tags as specified by the event tag type.',
        ),
      ),
    }),
  ),
  v.description('Contains properties of an event tag.'),
)

export type EventTag = v.InferOutput<typeof EventTagSchema>

export const EventTagsListResponseSchema = v.pipe(
  v.partial(
    v.object({
      eventTags: v.pipe(v.array(EventTagSchema), v.description('Event tag collection.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#eventTagsListResponse".',
        ),
      ),
    }),
  ),
  v.description('Event Tag List Response'),
)

export type EventTagsListResponse = v.InferOutput<typeof EventTagsListResponseSchema>

export const FileSchema = v.pipe(
  v.partial(
    v.object({
      dateRange: v.pipe(
        DateRangeSchema,
        v.description(
          'The date range for which the file has report data. The date range will always be the absolute date range for which the report is run.',
        ),
      ),
      etag: v.pipe(v.string(), v.description('Etag of this resource.')),
      fileName: v.pipe(v.string(), v.description('The filename of the file.')),
      format: v.pipe(
        v.picklist(['CSV', 'EXCEL']),
        v.description(
          'The output format of the report. Only available once the file is available.',
        ),
      ),
      id: v.pipe(v.string(), v.description('The unique ID of this report file.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#file".',
        ),
      ),
      lastModifiedTime: v.pipe(
        v.string(),
        v.description(
          'The timestamp in milliseconds since epoch when this file was last modified.',
        ),
      ),
      reportId: v.pipe(
        v.string(),
        v.description('The ID of the report this file was generated from.'),
      ),
      status: v.pipe(
        v.picklist(['PROCESSING', 'REPORT_AVAILABLE', 'FAILED', 'CANCELLED']),
        v.description('The status of the report file.'),
      ),
      urls: v.pipe(
        v.partial(
          v.object({
            apiUrl: v.pipe(
              v.string(),
              v.description('The URL for downloading the report data through the API.'),
            ),
            browserUrl: v.pipe(
              v.string(),
              v.description('The URL for downloading the report data through a browser.'),
            ),
          }),
        ),
        v.description('The URLs where the completed report file can be downloaded.'),
      ),
    }),
  ),
  v.description(
    'Represents a File resource. A file contains the metadata for a report run. It shows the status of the run and holds the URLs to the generated report data if the run is finished and the status is "REPORT_AVAILABLE".',
  ),
)

export type File = v.InferOutput<typeof FileSchema>

export const FileListSchema = v.pipe(
  v.partial(
    v.object({
      etag: v.pipe(v.string(), v.description('Etag of this resource.')),
      items: v.pipe(v.array(FileSchema), v.description('The files returned in this response.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#fileList".',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Continuation token used to page through files. To retrieve the next page of results, set the next request\'s "pageToken" to the value of this field. The page token is only valid for a limited amount of time and should not be persisted.',
        ),
      ),
    }),
  ),
  v.description('List of files for a report.'),
)

export type FileList = v.InferOutput<typeof FileListSchema>

export const FlightSchema = v.pipe(
  v.partial(
    v.object({
      endDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      rateOrCost: v.pipe(v.string(), v.description('Rate or cost of this flight.')),
      startDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      units: v.pipe(v.string(), v.description('Units of this flight.')),
    }),
  ),
  v.description('Flight'),
)

export type Flight = v.InferOutput<typeof FlightSchema>

export const FloodlightActivitiesGenerateTagResponseSchema = v.pipe(
  v.partial(
    v.object({
      floodlightActivityTag: v.pipe(
        v.string(),
        v.description(
          'Generated tag for this Floodlight activity. For global site tags, this is the event snippet.',
        ),
      ),
      globalSiteTagGlobalSnippet: v.pipe(
        v.string(),
        v.description(
          'The global snippet section of a global site tag. The global site tag sets new cookies on your domain, which will store a unique identifier for a user or the ad click that brought the user to your site. Learn more.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightActivitiesGenerateTagResponse".',
        ),
      ),
    }),
  ),
  v.description('Floodlight Activity GenerateTag Response'),
)

export type FloodlightActivitiesGenerateTagResponse = v.InferOutput<
  typeof FloodlightActivitiesGenerateTagResponseSchema
>

export const FloodlightActivityDynamicTagSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('ID of this dynamic tag. This is a read-only, auto-generated field.'),
      ),
      name: v.pipe(v.string(), v.description('Name of this tag.')),
      tag: v.pipe(v.string(), v.description('Tag code.')),
    }),
  ),
  v.description('Dynamic Tag'),
)

export type FloodlightActivityDynamicTag = v.InferOutput<typeof FloodlightActivityDynamicTagSchema>

export const FloodlightActivityPublisherDynamicTagSchema = v.pipe(
  v.partial(
    v.object({
      clickThrough: v.pipe(
        v.boolean(),
        v.description('Whether this tag is applicable only for click-throughs.'),
      ),
      directorySiteId: v.pipe(
        v.string(),
        v.description(
          'Directory site ID of this dynamic tag. This is a write-only field that can be used as an alternative to the siteId field. When this resource is retrieved, only the siteId field will be populated.',
        ),
      ),
      dynamicTag: v.pipe(
        FloodlightActivityDynamicTagSchema,
        v.description('Dynamic floodlight tag.'),
      ),
      siteId: v.pipe(v.string(), v.description('Site ID of this dynamic tag.')),
      siteIdDimensionValue: v.pipe(
        DimensionValueSchema,
        v.description(
          'Dimension value for the ID of the site. This is a read-only, auto-generated field.',
        ),
      ),
      viewThrough: v.pipe(
        v.boolean(),
        v.description('Whether this tag is applicable only for view-throughs.'),
      ),
    }),
  ),
  v.description('Publisher Dynamic Tag'),
)

export type FloodlightActivityPublisherDynamicTag = v.InferOutput<
  typeof FloodlightActivityPublisherDynamicTagSchema
>

export const FloodlightActivitySchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(
        v.string(),
        v.description(
          'Account ID of this floodlight activity. This is a read-only field that can be left blank.',
        ),
      ),
      advertiserId: v.pipe(
        v.string(),
        v.description(
          "Advertiser ID of this floodlight activity. If this field is left blank, the value will be copied over either from the activity group's advertiser or the existing activity's advertiser.",
        ),
      ),
      advertiserIdDimensionValue: v.pipe(
        DimensionValueSchema,
        v.description(
          'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
        ),
      ),
      attributionEnabled: v.pipe(
        v.boolean(),
        v.description('Whether the activity is enabled for attribution.'),
      ),
      cacheBustingType: v.pipe(
        v.picklist(['JAVASCRIPT', 'ACTIVE_SERVER_PAGE', 'JSP', 'PHP', 'COLD_FUSION']),
        v.description(
          'Code type used for cache busting in the generated tag. Applicable only when floodlightActivityGroupType is COUNTER and countingMethod is STANDARD_COUNTING or UNIQUE_COUNTING.',
        ),
      ),
      countingMethod: v.pipe(
        v.picklist([
          'STANDARD_COUNTING',
          'UNIQUE_COUNTING',
          'SESSION_COUNTING',
          'TRANSACTIONS_COUNTING',
          'ITEMS_SOLD_COUNTING',
        ]),
        v.description(
          'Counting method for conversions for this floodlight activity. This is a required field.',
        ),
      ),
      defaultTags: v.pipe(
        v.array(FloodlightActivityDynamicTagSchema),
        v.description('Dynamic floodlight tags.'),
      ),
      expectedUrl: v.pipe(
        v.string(),
        v.description(
          'URL where this tag will be deployed. If specified, must be less than 256 characters long.',
        ),
      ),
      floodlightActivityGroupId: v.pipe(
        v.string(),
        v.description(
          'Floodlight activity group ID of this floodlight activity. This is a required field.',
        ),
      ),
      floodlightActivityGroupName: v.pipe(
        v.string(),
        v.description(
          'Name of the associated floodlight activity group. This is a read-only field.',
        ),
      ),
      floodlightActivityGroupTagString: v.pipe(
        v.string(),
        v.description(
          'Tag string of the associated floodlight activity group. This is a read-only field.',
        ),
      ),
      floodlightActivityGroupType: v.pipe(
        v.picklist(['COUNTER', 'SALE']),
        v.description(
          'Type of the associated floodlight activity group. This is a read-only field.',
        ),
      ),
      floodlightConfigurationId: v.pipe(
        v.string(),
        v.description(
          "Floodlight configuration ID of this floodlight activity. If this field is left blank, the value will be copied over either from the activity group's floodlight configuration or from the existing activity's floodlight configuration.",
        ),
      ),
      floodlightConfigurationIdDimensionValue: v.pipe(
        DimensionValueSchema,
        v.description(
          'Dimension value for the ID of the floodlight configuration. This is a read-only, auto-generated field.',
        ),
      ),
      floodlightTagType: v.pipe(
        v.picklist(['IFRAME', 'IMAGE', 'GLOBAL_SITE_TAG']),
        v.description(
          'The type of Floodlight tag this activity will generate. This is a required field.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('ID of this floodlight activity. This is a read-only, auto-generated field.'),
      ),
      idDimensionValue: v.pipe(
        DimensionValueSchema,
        v.description(
          'Dimension value for the ID of this floodlight activity. This is a read-only, auto-generated field.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightActivity".',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of this floodlight activity. This is a required field. Must be less than 129 characters long and cannot contain quotes.',
        ),
      ),
      notes: v.pipe(
        v.string(),
        v.description('General notes or implementation instructions for the tag.'),
      ),
      publisherTags: v.pipe(
        v.array(FloodlightActivityPublisherDynamicTagSchema),
        v.description('Publisher dynamic floodlight tags.'),
      ),
      secure: v.pipe(v.boolean(), v.description('Whether this tag should use SSL.')),
      sslCompliant: v.pipe(
        v.boolean(),
        v.description(
          'Whether the floodlight activity is SSL-compliant. This is a read-only field, its value detected by the system from the floodlight tags.',
        ),
      ),
      sslRequired: v.pipe(
        v.boolean(),
        v.description('Whether this floodlight activity must be SSL-compliant.'),
      ),
      status: v.pipe(
        v.picklist(['ACTIVE', 'ARCHIVED_AND_DISABLED', 'ARCHIVED', 'DISABLED_POLICY']),
        v.description(
          'The status of the activity. This can only be set to ACTIVE or ARCHIVED_AND_DISABLED. The ARCHIVED status is no longer supported and cannot be set for Floodlight activities. The DISABLED_POLICY status indicates that a Floodlight activity is violating Google policy. Contact your account manager for more information.',
        ),
      ),
      subaccountId: v.pipe(
        v.string(),
        v.description(
          'Subaccount ID of this floodlight activity. This is a read-only field that can be left blank.',
        ),
      ),
      tagFormat: v.pipe(
        v.picklist(['HTML', 'XHTML']),
        v.description(
          'Tag format type for the floodlight activity. If left blank, the tag format will default to HTML.',
        ),
      ),
      tagString: v.pipe(
        v.string(),
        v.description(
          'Value of the cat= parameter in the floodlight tag, which the ad servers use to identify the activity. This is optional: if empty, a new tag string will be generated for you. This string must be 1 to 8 characters long, with valid characters being a-z0-9[ _ ]. This tag string must also be unique among activities of the same activity group. This field is read-only after insertion.',
        ),
      ),
      userDefinedVariableTypes: v.pipe(
        v.array(
          v.picklist([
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
        ),
        v.description(
          'List of the user-defined variables used by this conversion tag. These map to the "u[1-100]=" in the tags. Each of these can have a user defined type. Acceptable values are U1 to U100, inclusive. ',
        ),
      ),
    }),
  ),
  v.description('Contains properties of a Floodlight activity.'),
)

export type FloodlightActivity = v.InferOutput<typeof FloodlightActivitySchema>

export const FloodlightActivitiesListResponseSchema = v.pipe(
  v.partial(
    v.object({
      floodlightActivities: v.pipe(
        v.array(FloodlightActivitySchema),
        v.description('Floodlight activity collection.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightActivitiesListResponse".',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Pagination token to be used for the next list operation.'),
      ),
    }),
  ),
  v.description('Floodlight Activity List Response'),
)

export type FloodlightActivitiesListResponse = v.InferOutput<
  typeof FloodlightActivitiesListResponseSchema
>

export const FloodlightActivityGroupSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(
        v.string(),
        v.description(
          'Account ID of this floodlight activity group. This is a read-only field that can be left blank.',
        ),
      ),
      advertiserId: v.pipe(
        v.string(),
        v.description(
          "Advertiser ID of this floodlight activity group. If this field is left blank, the value will be copied over either from the floodlight configuration's advertiser or from the existing activity group's advertiser.",
        ),
      ),
      advertiserIdDimensionValue: v.pipe(
        DimensionValueSchema,
        v.description(
          'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
        ),
      ),
      floodlightConfigurationId: v.pipe(
        v.string(),
        v.description(
          'Floodlight configuration ID of this floodlight activity group. This is a required field.',
        ),
      ),
      floodlightConfigurationIdDimensionValue: v.pipe(
        DimensionValueSchema,
        v.description(
          'Dimension value for the ID of the floodlight configuration. This is a read-only, auto-generated field.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'ID of this floodlight activity group. This is a read-only, auto-generated field.',
        ),
      ),
      idDimensionValue: v.pipe(
        DimensionValueSchema,
        v.description(
          'Dimension value for the ID of this floodlight activity group. This is a read-only, auto-generated field.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightActivityGroup".',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of this floodlight activity group. This is a required field. Must be less than 65 characters long and cannot contain quotes.',
        ),
      ),
      subaccountId: v.pipe(
        v.string(),
        v.description(
          'Subaccount ID of this floodlight activity group. This is a read-only field that can be left blank.',
        ),
      ),
      tagString: v.pipe(
        v.string(),
        v.description(
          'Value of the type= parameter in the floodlight tag, which the ad servers use to identify the activity group that the activity belongs to. This is optional: if empty, a new tag string will be generated for you. This string must be 1 to 8 characters long, with valid characters being a-z0-9[ _ ]. This tag string must also be unique among activity groups of the same floodlight configuration. This field is read-only after insertion.',
        ),
      ),
      type: v.pipe(
        v.picklist(['COUNTER', 'SALE']),
        v.description(
          'Type of the floodlight activity group. This is a required field that is read-only after insertion.',
        ),
      ),
    }),
  ),
  v.description('Contains properties of a Floodlight activity group.'),
)

export type FloodlightActivityGroup = v.InferOutput<typeof FloodlightActivityGroupSchema>

export const FloodlightActivityGroupsListResponseSchema = v.pipe(
  v.partial(
    v.object({
      floodlightActivityGroups: v.pipe(
        v.array(FloodlightActivityGroupSchema),
        v.description('Floodlight activity group collection.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightActivityGroupsListResponse".',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Pagination token to be used for the next list operation.'),
      ),
    }),
  ),
  v.description('Floodlight Activity Group List Response'),
)

export type FloodlightActivityGroupsListResponse = v.InferOutput<
  typeof FloodlightActivityGroupsListResponseSchema
>

export const OmnitureSettingsSchema = v.pipe(
  v.partial(
    v.object({
      omnitureCostDataEnabled: v.pipe(
        v.boolean(),
        v.description(
          'Whether placement cost data will be sent to Omniture. This property can be enabled only if omnitureIntegrationEnabled is true.',
        ),
      ),
      omnitureIntegrationEnabled: v.pipe(
        v.boolean(),
        v.description(
          'Whether Omniture integration is enabled. This property can be enabled only when the "Advanced Ad Serving" account setting is enabled.',
        ),
      ),
    }),
  ),
  v.description('Omniture Integration Settings.'),
)

export type OmnitureSettings = v.InferOutput<typeof OmnitureSettingsSchema>

export const TagSettingsSchema = v.pipe(
  v.partial(
    v.object({
      dynamicTagEnabled: v.pipe(
        v.boolean(),
        v.description('Whether dynamic floodlight tags are enabled.'),
      ),
      imageTagEnabled: v.pipe(v.boolean(), v.description('Whether image tags are enabled.')),
    }),
  ),
  v.description('Dynamic and Image Tag Settings.'),
)

export type TagSettings = v.InferOutput<typeof TagSettingsSchema>

export const ThirdPartyAuthenticationTokenSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Name of the third-party authentication token.')),
      value: v.pipe(
        v.string(),
        v.description(
          'Value of the third-party authentication token. This is a read-only, auto-generated field.',
        ),
      ),
    }),
  ),
  v.description('Third Party Authentication Token'),
)

export type ThirdPartyAuthenticationToken = v.InferOutput<
  typeof ThirdPartyAuthenticationTokenSchema
>

export const UserDefinedVariableConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      dataType: v.pipe(
        v.picklist(['STRING', 'NUMBER']),
        v.description('Data type for the variable. This is a required field.'),
      ),
      reportName: v.pipe(
        v.string(),
        v.description(
          'User-friendly name for the variable which will appear in reports. This is a required field, must be less than 64 characters long, and cannot contain the following characters: ""<>".',
        ),
      ),
      variableType: v.pipe(
        v.picklist([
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
        v.description('Variable name in the tag. This is a required field.'),
      ),
    }),
  ),
  v.description('User Defined Variable configuration.'),
)

export type UserDefinedVariableConfiguration = v.InferOutput<
  typeof UserDefinedVariableConfigurationSchema
>

export const FloodlightConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(
        v.string(),
        v.description(
          'Account ID of this floodlight configuration. This is a read-only field that can be left blank.',
        ),
      ),
      advertiserId: v.pipe(
        v.string(),
        v.description('Advertiser ID of the parent advertiser of this floodlight configuration.'),
      ),
      advertiserIdDimensionValue: v.pipe(
        DimensionValueSchema,
        v.description(
          'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
        ),
      ),
      analyticsDataSharingEnabled: v.pipe(
        v.boolean(),
        v.description('Whether advertiser data is shared with Google Analytics.'),
      ),
      customViewabilityMetric: v.pipe(
        CustomViewabilityMetricSchema,
        v.description('Custom Viewability metric for the floodlight configuration.'),
      ),
      exposureToConversionEnabled: v.pipe(
        v.boolean(),
        v.description(
          'Whether the exposure-to-conversion report is enabled. This report shows detailed pathway information on up to 10 of the most recent ad exposures seen by a user before converting.',
        ),
      ),
      firstDayOfWeek: v.pipe(
        v.picklist(['MONDAY', 'SUNDAY']),
        v.description(
          'Day that will be counted as the first day of the week in reports. This is a required field.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'ID of this floodlight configuration. This is a read-only, auto-generated field.',
        ),
      ),
      idDimensionValue: v.pipe(
        DimensionValueSchema,
        v.description(
          'Dimension value for the ID of this floodlight configuration. This is a read-only, auto-generated field.',
        ),
      ),
      inAppAttributionTrackingEnabled: v.pipe(
        v.boolean(),
        v.description('Whether in-app attribution tracking is enabled.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightConfiguration".',
        ),
      ),
      lookbackConfiguration: v.pipe(
        LookbackConfigurationSchema,
        v.description('Lookback window settings for this floodlight configuration.'),
      ),
      naturalSearchConversionAttributionOption: v.pipe(
        v.picklist([
          'EXCLUDE_NATURAL_SEARCH_CONVERSION_ATTRIBUTION',
          'INCLUDE_NATURAL_SEARCH_CONVERSION_ATTRIBUTION',
          'INCLUDE_NATURAL_SEARCH_TIERED_CONVERSION_ATTRIBUTION',
        ]),
        v.description('Types of attribution options for natural search conversions.'),
      ),
      omnitureSettings: v.pipe(
        OmnitureSettingsSchema,
        v.description('Settings for Campaign Manager Omniture integration.'),
      ),
      subaccountId: v.pipe(
        v.string(),
        v.description(
          'Subaccount ID of this floodlight configuration. This is a read-only field that can be left blank.',
        ),
      ),
      tagSettings: v.pipe(
        TagSettingsSchema,
        v.description('Configuration settings for dynamic and image floodlight tags.'),
      ),
      thirdPartyAuthenticationTokens: v.pipe(
        v.array(ThirdPartyAuthenticationTokenSchema),
        v.description('List of third-party authentication tokens enabled for this configuration.'),
      ),
      userDefinedVariableConfigurations: v.pipe(
        v.array(UserDefinedVariableConfigurationSchema),
        v.description('List of user defined variables enabled for this configuration.'),
      ),
    }),
  ),
  v.description('Contains properties of a Floodlight configuration.'),
)

export type FloodlightConfiguration = v.InferOutput<typeof FloodlightConfigurationSchema>

export const FloodlightConfigurationsListResponseSchema = v.pipe(
  v.partial(
    v.object({
      floodlightConfigurations: v.pipe(
        v.array(FloodlightConfigurationSchema),
        v.description('Floodlight configuration collection.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightConfigurationsListResponse".',
        ),
      ),
    }),
  ),
  v.description('Floodlight Configuration List Response'),
)

export type FloodlightConfigurationsListResponse = v.InferOutput<
  typeof FloodlightConfigurationsListResponseSchema
>

export const PricingSchema = v.pipe(
  v.partial(
    v.object({
      capCostType: v.pipe(
        v.picklist([
          'PLANNING_PLACEMENT_CAP_COST_TYPE_NONE',
          'PLANNING_PLACEMENT_CAP_COST_TYPE_MONTHLY',
          'PLANNING_PLACEMENT_CAP_COST_TYPE_CUMULATIVE',
        ]),
        v.description('Cap cost type of this inventory item.'),
      ),
      endDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      flights: v.pipe(
        v.array(FlightSchema),
        v.description(
          'Flights of this inventory item. A flight (a.k.a. pricing period) represents the inventory item pricing information for a specific period of time.',
        ),
      ),
      groupType: v.pipe(
        v.picklist([
          'PLANNING_PLACEMENT_GROUP_TYPE_PACKAGE',
          'PLANNING_PLACEMENT_GROUP_TYPE_ROADBLOCK',
        ]),
        v.description(
          'Group type of this inventory item if it represents a placement group. Is null otherwise. There are two type of placement groups: PLANNING_PLACEMENT_GROUP_TYPE_PACKAGE is a simple group of inventory items that acts as a single pricing point for a group of tags. PLANNING_PLACEMENT_GROUP_TYPE_ROADBLOCK is a group of inventory items that not only acts as a single pricing point, but also assumes that all the tags in it will be served at the same time. A roadblock requires one of its assigned inventory items to be marked as primary.',
        ),
      ),
      pricingType: v.pipe(
        v.picklist([
          'PLANNING_PLACEMENT_PRICING_TYPE_IMPRESSIONS',
          'PLANNING_PLACEMENT_PRICING_TYPE_CPM',
          'PLANNING_PLACEMENT_PRICING_TYPE_CLICKS',
          'PLANNING_PLACEMENT_PRICING_TYPE_CPC',
          'PLANNING_PLACEMENT_PRICING_TYPE_CPA',
          'PLANNING_PLACEMENT_PRICING_TYPE_FLAT_RATE_IMPRESSIONS',
          'PLANNING_PLACEMENT_PRICING_TYPE_FLAT_RATE_CLICKS',
          'PLANNING_PLACEMENT_PRICING_TYPE_CPM_ACTIVEVIEW',
        ]),
        v.description('Pricing type of this inventory item.'),
      ),
      startDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  v.description('Pricing Information'),
)

export type Pricing = v.InferOutput<typeof PricingSchema>

export const InventoryItemSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(v.string(), v.description('Account ID of this inventory item.')),
      adSlots: v.pipe(
        v.array(AdSlotSchema),
        v.description(
          'Ad slots of this inventory item. If this inventory item represents a standalone placement, there will be exactly one ad slot. If this inventory item represents a placement group, there will be more than one ad slot, each representing one child placement in that placement group.',
        ),
      ),
      advertiserId: v.pipe(v.string(), v.description('Advertiser ID of this inventory item.')),
      contentCategoryId: v.pipe(
        v.string(),
        v.description('Content category ID of this inventory item.'),
      ),
      estimatedClickThroughRate: v.pipe(
        v.string(),
        v.description('Estimated click-through rate of this inventory item.'),
      ),
      estimatedConversionRate: v.pipe(
        v.string(),
        v.description('Estimated conversion rate of this inventory item.'),
      ),
      id: v.pipe(v.string(), v.description('ID of this inventory item.')),
      inPlan: v.pipe(v.boolean(), v.description('Whether this inventory item is in plan.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#inventoryItem".',
        ),
      ),
      lastModifiedInfo: v.pipe(
        LastModifiedInfoSchema,
        v.description('Information about the most recent modification of this inventory item.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of this inventory item. For standalone inventory items, this is the same name as that of its only ad slot. For group inventory items, this can differ from the name of any of its ad slots.',
        ),
      ),
      negotiationChannelId: v.pipe(
        v.string(),
        v.description('Negotiation channel ID of this inventory item.'),
      ),
      orderId: v.pipe(v.string(), v.description('Order ID of this inventory item.')),
      placementStrategyId: v.pipe(
        v.string(),
        v.description('Placement strategy ID of this inventory item.'),
      ),
      pricing: v.pipe(PricingSchema, v.description('Pricing of this inventory item.')),
      projectId: v.pipe(v.string(), v.description('Project ID of this inventory item.')),
      rfpId: v.pipe(v.string(), v.description('RFP ID of this inventory item.')),
      siteId: v.pipe(
        v.string(),
        v.description('ID of the site this inventory item is associated with.'),
      ),
      subaccountId: v.pipe(v.string(), v.description('Subaccount ID of this inventory item.')),
      type: v.pipe(
        v.picklist(['PLANNING_PLACEMENT_TYPE_REGULAR', 'PLANNING_PLACEMENT_TYPE_CREDIT']),
        v.description('Type of inventory item.'),
      ),
    }),
  ),
  v.description('Represents a buy from the Planning inventory store.'),
)

export type InventoryItem = v.InferOutput<typeof InventoryItemSchema>

export const InventoryItemsListResponseSchema = v.pipe(
  v.partial(
    v.object({
      inventoryItems: v.pipe(
        v.array(InventoryItemSchema),
        v.description('Inventory item collection'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#inventoryItemsListResponse".',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Pagination token to be used for the next list operation.'),
      ),
    }),
  ),
  v.description('Inventory item List Response'),
)

export type InventoryItemsListResponse = v.InferOutput<typeof InventoryItemsListResponseSchema>

export const LanguagesListResponseSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#languagesListResponse".',
        ),
      ),
      languages: v.pipe(v.array(LanguageSchema), v.description('Language collection.')),
    }),
  ),
  v.description('Language List Response'),
)

export type LanguagesListResponse = v.InferOutput<typeof LanguagesListResponseSchema>

export const ListPopulationTermSchema = v.pipe(
  v.partial(
    v.object({
      contains: v.pipe(
        v.boolean(),
        v.description(
          'Will be true if the term should check if the user is in the list and false if the term should check if the user is not in the list. This field is only relevant when type is set to LIST_MEMBERSHIP_TERM. False by default.',
        ),
      ),
      negation: v.pipe(
        v.boolean(),
        v.description(
          'Whether to negate the comparison result of this term during rule evaluation. This field is only relevant when type is left unset or set to CUSTOM_VARIABLE_TERM or REFERRER_TERM.',
        ),
      ),
      operator: v.pipe(
        v.picklist([
          'NUM_EQUALS',
          'NUM_LESS_THAN',
          'NUM_LESS_THAN_EQUAL',
          'NUM_GREATER_THAN',
          'NUM_GREATER_THAN_EQUAL',
          'STRING_EQUALS',
          'STRING_CONTAINS',
        ]),
        v.description(
          'Comparison operator of this term. This field is only relevant when type is left unset or set to CUSTOM_VARIABLE_TERM or REFERRER_TERM.',
        ),
      ),
      remarketingListId: v.pipe(
        v.string(),
        v.description(
          'ID of the list in question. This field is only relevant when type is set to LIST_MEMBERSHIP_TERM.',
        ),
      ),
      type: v.pipe(
        v.picklist(['CUSTOM_VARIABLE_TERM', 'LIST_MEMBERSHIP_TERM', 'REFERRER_TERM']),
        v.description(
          'List population term type determines the applicable fields in this object. If left unset or set to CUSTOM_VARIABLE_TERM, then variableName, variableFriendlyName, operator, value, and negation are applicable. If set to LIST_MEMBERSHIP_TERM then remarketingListId and contains are applicable. If set to REFERRER_TERM then operator, value, and negation are applicable.',
        ),
      ),
      value: v.pipe(
        v.string(),
        v.description(
          'Literal to compare the variable to. This field is only relevant when type is left unset or set to CUSTOM_VARIABLE_TERM or REFERRER_TERM.',
        ),
      ),
      variableFriendlyName: v.pipe(
        v.string(),
        v.description(
          "Friendly name of this term's variable. This is a read-only, auto-generated field. This field is only relevant when type is left unset or set to CUSTOM_VARIABLE_TERM.",
        ),
      ),
      variableName: v.pipe(
        v.string(),
        v.description(
          'Name of the variable (U1, U2, etc.) being compared in this term. This field is only relevant when type is set to null, CUSTOM_VARIABLE_TERM or REFERRER_TERM.',
        ),
      ),
    }),
  ),
  v.description('Remarketing List Population Rule Term.'),
)

export type ListPopulationTerm = v.InferOutput<typeof ListPopulationTermSchema>

export const ListPopulationClauseSchema = v.pipe(
  v.partial(
    v.object({
      terms: v.pipe(
        v.array(ListPopulationTermSchema),
        v.description(
          'Terms of this list population clause. Each clause is made up of list population terms representing constraints and are joined by ORs.',
        ),
      ),
    }),
  ),
  v.description(
    'A group clause made up of list population terms representing constraints joined by ORs.',
  ),
)

export type ListPopulationClause = v.InferOutput<typeof ListPopulationClauseSchema>

export const ListPopulationRuleSchema = v.pipe(
  v.partial(
    v.object({
      floodlightActivityId: v.pipe(
        v.string(),
        v.description(
          'Floodlight activity ID associated with this rule. This field can be left blank.',
        ),
      ),
      floodlightActivityName: v.pipe(
        v.string(),
        v.description(
          'Name of floodlight activity associated with this rule. This is a read-only, auto-generated field.',
        ),
      ),
      listPopulationClauses: v.pipe(
        v.array(ListPopulationClauseSchema),
        v.description(
          'Clauses that make up this list population rule. Clauses are joined by ANDs, and the clauses themselves are made up of list population terms which are joined by ORs.',
        ),
      ),
    }),
  ),
  v.description('Remarketing List Population Rule.'),
)

export type ListPopulationRule = v.InferOutput<typeof ListPopulationRuleSchema>

export const MetrosListResponseSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#metrosListResponse".',
        ),
      ),
      metros: v.pipe(v.array(MetroSchema), v.description('Metro collection.')),
    }),
  ),
  v.description('Metro List Response'),
)

export type MetrosListResponse = v.InferOutput<typeof MetrosListResponseSchema>

export const MobileAppsListResponseSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#mobileAppsListResponse".',
        ),
      ),
      mobileApps: v.pipe(v.array(MobileAppSchema), v.description('Mobile apps collection.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Pagination token to be used for the next list operation.'),
      ),
    }),
  ),
  v.description('Mobile app List Response'),
)

export type MobileAppsListResponse = v.InferOutput<typeof MobileAppsListResponseSchema>

export const MobileCarriersListResponseSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#mobileCarriersListResponse".',
        ),
      ),
      mobileCarriers: v.pipe(
        v.array(MobileCarrierSchema),
        v.description('Mobile carrier collection.'),
      ),
    }),
  ),
  v.description('Mobile Carrier List Response'),
)

export type MobileCarriersListResponse = v.InferOutput<typeof MobileCarriersListResponseSchema>

export const OperatingSystemVersionsListResponseSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#operatingSystemVersionsListResponse".',
        ),
      ),
      operatingSystemVersions: v.pipe(
        v.array(OperatingSystemVersionSchema),
        v.description('Operating system version collection.'),
      ),
    }),
  ),
  v.description('Operating System Version List Response'),
)

export type OperatingSystemVersionsListResponse = v.InferOutput<
  typeof OperatingSystemVersionsListResponseSchema
>

export const OperatingSystemsListResponseSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#operatingSystemsListResponse".',
        ),
      ),
      operatingSystems: v.pipe(
        v.array(OperatingSystemSchema),
        v.description('Operating system collection.'),
      ),
    }),
  ),
  v.description('Operating System List Response'),
)

export type OperatingSystemsListResponse = v.InferOutput<typeof OperatingSystemsListResponseSchema>

export const OrderContactSchema = v.pipe(
  v.partial(
    v.object({
      contactInfo: v.pipe(
        v.string(),
        v.description(
          'Free-form information about this contact. It could be any information related to this contact in addition to type, title, name, and signature user profile ID.',
        ),
      ),
      contactName: v.pipe(v.string(), v.description('Name of this contact.')),
      contactTitle: v.pipe(v.string(), v.description('Title of this contact.')),
      contactType: v.pipe(
        v.picklist([
          'PLANNING_ORDER_CONTACT_BUYER_CONTACT',
          'PLANNING_ORDER_CONTACT_BUYER_BILLING_CONTACT',
          'PLANNING_ORDER_CONTACT_SELLER_CONTACT',
        ]),
        v.description('Type of this contact.'),
      ),
      signatureUserProfileId: v.pipe(
        v.string(),
        v.description(
          'ID of the user profile containing the signature that will be embedded into order documents.',
        ),
      ),
    }),
  ),
  v.description('Contact of an order.'),
)

export type OrderContact = v.InferOutput<typeof OrderContactSchema>

export const OrderSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(v.string(), v.description('Account ID of this order.')),
      advertiserId: v.pipe(v.string(), v.description('Advertiser ID of this order.')),
      approverUserProfileIds: v.pipe(
        v.array(v.string()),
        v.description('IDs for users that have to approve documents created for this order.'),
      ),
      buyerInvoiceId: v.pipe(
        v.string(),
        v.description('Buyer invoice ID associated with this order.'),
      ),
      buyerOrganizationName: v.pipe(v.string(), v.description('Name of the buyer organization.')),
      comments: v.pipe(v.string(), v.description('Comments in this order.')),
      contacts: v.pipe(v.array(OrderContactSchema), v.description('Contacts for this order.')),
      id: v.pipe(
        v.string(),
        v.description('ID of this order. This is a read-only, auto-generated field.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#order".',
        ),
      ),
      lastModifiedInfo: v.pipe(
        LastModifiedInfoSchema,
        v.description('Information about the most recent modification of this order.'),
      ),
      name: v.pipe(v.string(), v.description('Name of this order.')),
      notes: v.pipe(v.string(), v.description('Notes of this order.')),
      planningTermId: v.pipe(
        v.string(),
        v.description('ID of the terms and conditions template used in this order.'),
      ),
      projectId: v.pipe(v.string(), v.description('Project ID of this order.')),
      sellerOrderId: v.pipe(
        v.string(),
        v.description('Seller order ID associated with this order.'),
      ),
      sellerOrganizationName: v.pipe(v.string(), v.description('Name of the seller organization.')),
      siteId: v.pipe(v.array(v.string()), v.description('Site IDs this order is associated with.')),
      siteNames: v.pipe(
        v.array(v.string()),
        v.description('Free-form site names this order is associated with.'),
      ),
      subaccountId: v.pipe(v.string(), v.description('Subaccount ID of this order.')),
      termsAndConditions: v.pipe(v.string(), v.description('Terms and conditions of this order.')),
    }),
  ),
  v.description('Describes properties of a Planning order.'),
)

export type Order = v.InferOutput<typeof OrderSchema>

export const OrderDocumentSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(v.string(), v.description('Account ID of this order document.')),
      advertiserId: v.pipe(v.string(), v.description('Advertiser ID of this order document.')),
      amendedOrderDocumentId: v.pipe(
        v.string(),
        v.description(
          'The amended order document ID of this order document. An order document can be created by optionally amending another order document so that the change history can be preserved.',
        ),
      ),
      approvedByUserProfileIds: v.pipe(
        v.array(v.string()),
        v.description('IDs of users who have approved this order document.'),
      ),
      cancelled: v.pipe(v.boolean(), v.description('Whether this order document is cancelled.')),
      createdInfo: v.pipe(
        LastModifiedInfoSchema,
        v.description('Information about the creation of this order document.'),
      ),
      effectiveDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      id: v.pipe(v.string(), v.description('ID of this order document.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#orderDocument".',
        ),
      ),
      lastSentRecipients: v.pipe(
        v.array(v.string()),
        v.description('List of email addresses that received the last sent document.'),
      ),
      lastSentTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      orderId: v.pipe(
        v.string(),
        v.description('ID of the order from which this order document is created.'),
      ),
      projectId: v.pipe(v.string(), v.description('Project ID of this order document.')),
      signed: v.pipe(v.boolean(), v.description('Whether this order document has been signed.')),
      subaccountId: v.pipe(v.string(), v.description('Subaccount ID of this order document.')),
      title: v.pipe(v.string(), v.description('Title of this order document.')),
      type: v.pipe(
        v.picklist(['PLANNING_ORDER_TYPE_INSERTION_ORDER', 'PLANNING_ORDER_TYPE_CHANGE_ORDER']),
        v.description('Type of this order document'),
      ),
    }),
  ),
  v.description('Contains properties of a Planning order document.'),
)

export type OrderDocument = v.InferOutput<typeof OrderDocumentSchema>

export const OrderDocumentsListResponseSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#orderDocumentsListResponse".',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Pagination token to be used for the next list operation.'),
      ),
      orderDocuments: v.pipe(
        v.array(OrderDocumentSchema),
        v.description('Order document collection'),
      ),
    }),
  ),
  v.description('Order document List Response'),
)

export type OrderDocumentsListResponse = v.InferOutput<typeof OrderDocumentsListResponseSchema>

export const OrdersListResponseSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#ordersListResponse".',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Pagination token to be used for the next list operation.'),
      ),
      orders: v.pipe(v.array(OrderSchema), v.description('Order collection.')),
    }),
  ),
  v.description('Order List Response'),
)

export type OrdersListResponse = v.InferOutput<typeof OrdersListResponseSchema>

export const PathFilterSchema = v.pipe(
  v.partial(
    v.object({
      eventFilters: v.pipe(
        v.array(EventFilterSchema),
        v.description('Event filters in path report.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description('The kind of resource this is, in this case dfareporting#pathFilter.'),
      ),
      pathMatchPosition: v.pipe(
        v.picklist(['PATH_MATCH_POSITION_UNSPECIFIED', 'ANY', 'FIRST', 'LAST']),
        v.description(
          "Determines how the 'value' field is matched when filtering. If not specified, defaults to EXACT. If set to WILDCARD_EXPRESSION, '*' is allowed as a placeholder for variable length character sequences, and it can be escaped with a backslash. Note, only paid search dimensions ('dfa:paidSearch*') allow a matchType other than EXACT.",
        ),
      ),
    }),
  ),
  v.description('Represents a DfaReporting path filter.'),
)

export type PathFilter = v.InferOutput<typeof PathFilterSchema>

export const PricingSchedulePricingPeriodSchema = v.pipe(
  v.partial(
    v.object({
      endDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      pricingComment: v.pipe(v.string(), v.description('Comments for this pricing period.')),
      rateOrCostNanos: v.pipe(
        v.string(),
        v.description(
          'Rate or cost of this pricing period in nanos (i.e., multipled by 1000000000). Acceptable values are 0 to 1000000000000000000, inclusive.',
        ),
      ),
      startDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      units: v.pipe(
        v.string(),
        v.description(
          'Units of this pricing period. Acceptable values are 0 to 10000000000, inclusive.',
        ),
      ),
    }),
  ),
  v.description('Pricing Period'),
)

export type PricingSchedulePricingPeriod = v.InferOutput<typeof PricingSchedulePricingPeriodSchema>

export const PricingScheduleSchema = v.pipe(
  v.partial(
    v.object({
      capCostOption: v.pipe(
        v.picklist(['CAP_COST_NONE', 'CAP_COST_MONTHLY', 'CAP_COST_CUMULATIVE']),
        v.description('Placement cap cost option.'),
      ),
      endDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      flighted: v.pipe(
        v.boolean(),
        v.description(
          'Whether this placement is flighted. If true, pricing periods will be computed automatically.',
        ),
      ),
      floodlightActivityId: v.pipe(
        v.string(),
        v.description(
          'Floodlight activity ID associated with this placement. This field should be set when placement pricing type is set to PRICING_TYPE_CPA.',
        ),
      ),
      pricingPeriods: v.pipe(
        v.array(PricingSchedulePricingPeriodSchema),
        v.description('Pricing periods for this placement.'),
      ),
      pricingType: v.pipe(
        v.picklist([
          'PRICING_TYPE_CPM',
          'PRICING_TYPE_CPC',
          'PRICING_TYPE_CPA',
          'PRICING_TYPE_FLAT_RATE_IMPRESSIONS',
          'PRICING_TYPE_FLAT_RATE_CLICKS',
          'PRICING_TYPE_CPM_ACTIVEVIEW',
        ]),
        v.description('Placement pricing type. This field is required on insertion.'),
      ),
      startDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      testingStartDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  v.description('Pricing Schedule'),
)

export type PricingSchedule = v.InferOutput<typeof PricingScheduleSchema>

export const TagSettingSchema = v.pipe(
  v.partial(
    v.object({
      additionalKeyValues: v.pipe(
        v.string(),
        v.description(
          'Additional key-values to be included in tags. Each key-value pair must be of the form key=value, and pairs must be separated by a semicolon (;). Keys and values must not contain commas. For example, id=2;color=red is a valid value for this field.',
        ),
      ),
      includeClickThroughUrls: v.pipe(
        v.boolean(),
        v.description(
          'Whether static landing page URLs should be included in the tags. This setting applies only to placements.',
        ),
      ),
      includeClickTracking: v.pipe(
        v.boolean(),
        v.description('Whether click-tracking string should be included in the tags.'),
      ),
      keywordOption: v.pipe(
        v.picklist([
          'PLACEHOLDER_WITH_LIST_OF_KEYWORDS',
          'IGNORE',
          'GENERATE_SEPARATE_TAG_FOR_EACH_KEYWORD',
        ]),
        v.description(
          'Option specifying how keywords are embedded in ad tags. This setting can be used to specify whether keyword placeholders are inserted in placement tags for this site. Publishers can then add keywords to those placeholders.',
        ),
      ),
    }),
  ),
  v.description('Tag Settings'),
)

export type TagSetting = v.InferOutput<typeof TagSettingSchema>

export const SkippableSettingSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#skippableSetting".',
        ),
      ),
      progressOffset: v.pipe(
        VideoOffsetSchema,
        v.description(
          'Amount of time to play videos served to this placement before counting a view. Applicable when skippable is true.',
        ),
      ),
      skipOffset: v.pipe(
        VideoOffsetSchema,
        v.description(
          'Amount of time to play videos served to this placement before the skip button should appear. Applicable when skippable is true.',
        ),
      ),
      skippable: v.pipe(
        v.boolean(),
        v.description('Whether the user can skip creatives served to this placement.'),
      ),
    }),
  ),
  v.description('Skippable Settings'),
)

export type SkippableSetting = v.InferOutput<typeof SkippableSettingSchema>

export const TranscodeSettingSchema = v.pipe(
  v.partial(
    v.object({
      enabledVideoFormats: v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.description(
          'Allowlist of video formats to be served to this placement. Set this list to null or empty to serve all video formats.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#transcodeSetting".',
        ),
      ),
    }),
  ),
  v.description('Transcode Settings'),
)

export type TranscodeSetting = v.InferOutput<typeof TranscodeSettingSchema>

export const VideoSettingsSchema = v.pipe(
  v.partial(
    v.object({
      companionSettings: v.pipe(
        CompanionSettingSchema,
        v.description(
          'Settings for the companion creatives of video creatives served to this placement.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#videoSettings".',
        ),
      ),
      obaEnabled: v.pipe(
        v.boolean(),
        v.description('Whether OBA icons are enabled for this placement.'),
      ),
      obaSettings: v.pipe(
        ObaIconSchema,
        v.description(
          'Settings for the OBA icon of video creatives served to this placement. If this object is provided, the creative-level OBA settings will be overridden.',
        ),
      ),
      orientation: v.pipe(
        v.picklist(['ANY', 'LANDSCAPE', 'PORTRAIT']),
        v.description(
          'Orientation of a video placement. If this value is set, placement will return assets matching the specified orientation.',
        ),
      ),
      skippableSettings: v.pipe(
        SkippableSettingSchema,
        v.description(
          'Settings for the skippability of video creatives served to this placement. If this object is provided, the creative-level skippable settings will be overridden.',
        ),
      ),
      transcodeSettings: v.pipe(
        TranscodeSettingSchema,
        v.description(
          'Settings for the transcodes of video creatives served to this placement. If this object is provided, the creative-level transcode settings will be overridden.',
        ),
      ),
    }),
  ),
  v.description('Video Settings'),
)

export type VideoSettings = v.InferOutput<typeof VideoSettingsSchema>

export const PlacementSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(
        v.string(),
        v.description('Account ID of this placement. This field can be left blank.'),
      ),
      adBlockingOptOut: v.pipe(
        v.boolean(),
        v.description(
          'Whether this placement opts out of ad blocking. When true, ad blocking is disabled for this placement. When false, the campaign and site settings take effect.',
        ),
      ),
      additionalSizes: v.pipe(
        v.array(SizeSchema),
        v.description(
          'Additional sizes associated with this placement. When inserting or updating a placement, only the size ID field is used.',
        ),
      ),
      advertiserId: v.pipe(
        v.string(),
        v.description('Advertiser ID of this placement. This field can be left blank.'),
      ),
      advertiserIdDimensionValue: v.pipe(
        DimensionValueSchema,
        v.description(
          'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
        ),
      ),
      archived: v.pipe(v.boolean(), v.description('Whether this placement is archived.')),
      campaignId: v.pipe(
        v.string(),
        v.description(
          'Campaign ID of this placement. This field is a required field on insertion.',
        ),
      ),
      campaignIdDimensionValue: v.pipe(
        DimensionValueSchema,
        v.description(
          'Dimension value for the ID of the campaign. This is a read-only, auto-generated field.',
        ),
      ),
      comment: v.pipe(v.string(), v.description('Comments for this placement.')),
      compatibility: v.pipe(
        v.picklist([
          'DISPLAY',
          'DISPLAY_INTERSTITIAL',
          'APP',
          'APP_INTERSTITIAL',
          'IN_STREAM_VIDEO',
          'IN_STREAM_AUDIO',
        ]),
        v.description(
          'Placement compatibility. DISPLAY and DISPLAY_INTERSTITIAL refer to rendering on desktop, on mobile devices or in mobile apps for regular or interstitial ads respectively. APP and APP_INTERSTITIAL are no longer allowed for new placement insertions. Instead, use DISPLAY or DISPLAY_INTERSTITIAL. IN_STREAM_VIDEO refers to rendering in in-stream video ads developed with the VAST standard. This field is required on insertion.',
        ),
      ),
      contentCategoryId: v.pipe(
        v.string(),
        v.description('ID of the content category assigned to this placement.'),
      ),
      createInfo: v.pipe(
        LastModifiedInfoSchema,
        v.description(
          'Information about the creation of this placement. This is a read-only field.',
        ),
      ),
      directorySiteId: v.pipe(
        v.string(),
        v.description(
          'Directory site ID of this placement. On insert, you must set either this field or the siteId field to specify the site associated with this placement. This is a required field that is read-only after insertion.',
        ),
      ),
      directorySiteIdDimensionValue: v.pipe(
        DimensionValueSchema,
        v.description(
          'Dimension value for the ID of the directory site. This is a read-only, auto-generated field.',
        ),
      ),
      externalId: v.pipe(v.string(), v.description('External ID for this placement.')),
      id: v.pipe(
        v.string(),
        v.description('ID of this placement. This is a read-only, auto-generated field.'),
      ),
      idDimensionValue: v.pipe(
        DimensionValueSchema,
        v.description(
          'Dimension value for the ID of this placement. This is a read-only, auto-generated field.',
        ),
      ),
      keyName: v.pipe(
        v.string(),
        v.description('Key name of this placement. This is a read-only, auto-generated field.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placement".',
        ),
      ),
      lastModifiedInfo: v.pipe(
        LastModifiedInfoSchema,
        v.description(
          'Information about the most recent modification of this placement. This is a read-only field.',
        ),
      ),
      lookbackConfiguration: v.pipe(
        LookbackConfigurationSchema,
        v.description('Lookback window settings for this placement.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of this placement.This is a required field and must be less than or equal to 512 characters long.',
        ),
      ),
      paymentApproved: v.pipe(
        v.boolean(),
        v.description(
          'Whether payment was approved for this placement. This is a read-only field relevant only to publisher-paid placements.',
        ),
      ),
      paymentSource: v.pipe(
        v.picklist(['PLACEMENT_AGENCY_PAID', 'PLACEMENT_PUBLISHER_PAID']),
        v.description(
          'Payment source for this placement. This is a required field that is read-only after insertion.',
        ),
      ),
      placementGroupId: v.pipe(
        v.string(),
        v.description("ID of this placement's group, if applicable."),
      ),
      placementGroupIdDimensionValue: v.pipe(
        DimensionValueSchema,
        v.description(
          'Dimension value for the ID of the placement group. This is a read-only, auto-generated field.',
        ),
      ),
      placementStrategyId: v.pipe(
        v.string(),
        v.description('ID of the placement strategy assigned to this placement.'),
      ),
      pricingSchedule: v.pipe(
        PricingScheduleSchema,
        v.description(
          'Pricing schedule of this placement. This field is required on insertion, specifically subfields startDate, endDate and pricingType.',
        ),
      ),
      primary: v.pipe(
        v.boolean(),
        v.description(
          "Whether this placement is the primary placement of a roadblock (placement group). You cannot change this field from true to false. Setting this field to true will automatically set the primary field on the original primary placement of the roadblock to false, and it will automatically set the roadblock's primaryPlacementId field to the ID of this placement.",
        ),
      ),
      publisherUpdateInfo: v.pipe(
        LastModifiedInfoSchema,
        v.description('Information about the last publisher update. This is a read-only field.'),
      ),
      siteId: v.pipe(
        v.string(),
        v.description(
          'Site ID associated with this placement. On insert, you must set either this field or the directorySiteId field to specify the site associated with this placement. This is a required field that is read-only after insertion.',
        ),
      ),
      siteIdDimensionValue: v.pipe(
        DimensionValueSchema,
        v.description(
          'Dimension value for the ID of the site. This is a read-only, auto-generated field.',
        ),
      ),
      size: v.pipe(
        SizeSchema,
        v.description(
          'Size associated with this placement. When inserting or updating a placement, only the size ID field is used. This field is required on insertion.',
        ),
      ),
      sslRequired: v.pipe(
        v.boolean(),
        v.description('Whether creatives assigned to this placement must be SSL-compliant.'),
      ),
      status: v.pipe(
        v.picklist([
          'PENDING_REVIEW',
          'PAYMENT_ACCEPTED',
          'PAYMENT_REJECTED',
          'ACKNOWLEDGE_REJECTION',
          'ACKNOWLEDGE_ACCEPTANCE',
          'DRAFT',
        ]),
        v.description('Third-party placement status.'),
      ),
      subaccountId: v.pipe(
        v.string(),
        v.description('Subaccount ID of this placement. This field can be left blank.'),
      ),
      tagFormats: v.pipe(
        v.array(
          v.picklist([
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
        v.description(
          'Tag formats to generate for this placement. This field is required on insertion. Acceptable values are: - "PLACEMENT_TAG_STANDARD" - "PLACEMENT_TAG_IFRAME_JAVASCRIPT" - "PLACEMENT_TAG_IFRAME_ILAYER" - "PLACEMENT_TAG_INTERNAL_REDIRECT" - "PLACEMENT_TAG_JAVASCRIPT" - "PLACEMENT_TAG_INTERSTITIAL_IFRAME_JAVASCRIPT" - "PLACEMENT_TAG_INTERSTITIAL_INTERNAL_REDIRECT" - "PLACEMENT_TAG_INTERSTITIAL_JAVASCRIPT" - "PLACEMENT_TAG_CLICK_COMMANDS" - "PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH" - "PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_3" - "PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_4" - "PLACEMENT_TAG_TRACKING" - "PLACEMENT_TAG_TRACKING_IFRAME" - "PLACEMENT_TAG_TRACKING_JAVASCRIPT" ',
        ),
      ),
      tagSetting: v.pipe(TagSettingSchema, v.description('Tag settings for this placement.')),
      videoActiveViewOptOut: v.pipe(
        v.boolean(),
        v.description(
          'Whether Verification and ActiveView are disabled for in-stream video creatives for this placement. The same setting videoActiveViewOptOut exists on the site level -- the opt out occurs if either of these settings are true. These settings are distinct from DirectorySites.settings.activeViewOptOut or Sites.siteSettings.activeViewOptOut which only apply to display ads. However, Accounts.activeViewOptOut opts out both video traffic, as well as display ads, from Verification and ActiveView.',
        ),
      ),
      videoSettings: v.pipe(
        VideoSettingsSchema,
        v.description(
          'A collection of settings which affect video creatives served through this placement. Applicable to placements with IN_STREAM_VIDEO compatibility.',
        ),
      ),
      vpaidAdapterChoice: v.pipe(
        v.picklist(['DEFAULT', 'FLASH', 'HTML5', 'BOTH']),
        v.description(
          'VPAID adapter setting for this placement. Controls which VPAID format the measurement adapter will use for in-stream video creatives assigned to this placement. *Note:* Flash is no longer supported. This field now defaults to HTML5 when the following values are provided: FLASH, BOTH.',
        ),
      ),
    }),
  ),
  v.description('Contains properties of a placement.'),
)

export type Placement = v.InferOutput<typeof PlacementSchema>

export const PlacementGroupSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(
        v.string(),
        v.description(
          'Account ID of this placement group. This is a read-only field that can be left blank.',
        ),
      ),
      advertiserId: v.pipe(
        v.string(),
        v.description(
          'Advertiser ID of this placement group. This is a required field on insertion.',
        ),
      ),
      advertiserIdDimensionValue: v.pipe(
        DimensionValueSchema,
        v.description(
          'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
        ),
      ),
      archived: v.pipe(v.boolean(), v.description('Whether this placement group is archived.')),
      campaignId: v.pipe(
        v.string(),
        v.description('Campaign ID of this placement group. This field is required on insertion.'),
      ),
      campaignIdDimensionValue: v.pipe(
        DimensionValueSchema,
        v.description(
          'Dimension value for the ID of the campaign. This is a read-only, auto-generated field.',
        ),
      ),
      childPlacementIds: v.pipe(
        v.array(v.string()),
        v.description(
          'IDs of placements which are assigned to this placement group. This is a read-only, auto-generated field.',
        ),
      ),
      comment: v.pipe(v.string(), v.description('Comments for this placement group.')),
      contentCategoryId: v.pipe(
        v.string(),
        v.description('ID of the content category assigned to this placement group.'),
      ),
      createInfo: v.pipe(
        LastModifiedInfoSchema,
        v.description(
          'Information about the creation of this placement group. This is a read-only field.',
        ),
      ),
      directorySiteId: v.pipe(
        v.string(),
        v.description(
          'Directory site ID associated with this placement group. On insert, you must set either this field or the site_id field to specify the site associated with this placement group. This is a required field that is read-only after insertion.',
        ),
      ),
      directorySiteIdDimensionValue: v.pipe(
        DimensionValueSchema,
        v.description(
          'Dimension value for the ID of the directory site. This is a read-only, auto-generated field.',
        ),
      ),
      externalId: v.pipe(v.string(), v.description('External ID for this placement.')),
      id: v.pipe(
        v.string(),
        v.description('ID of this placement group. This is a read-only, auto-generated field.'),
      ),
      idDimensionValue: v.pipe(
        DimensionValueSchema,
        v.description(
          'Dimension value for the ID of this placement group. This is a read-only, auto-generated field.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementGroup".',
        ),
      ),
      lastModifiedInfo: v.pipe(
        LastModifiedInfoSchema,
        v.description(
          'Information about the most recent modification of this placement group. This is a read-only field.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of this placement group. This is a required field and must be less than 256 characters long.',
        ),
      ),
      placementGroupType: v.pipe(
        v.picklist(['PLACEMENT_PACKAGE', 'PLACEMENT_ROADBLOCK']),
        v.description(
          'Type of this placement group. A package is a simple group of placements that acts as a single pricing point for a group of tags. A roadblock is a group of placements that not only acts as a single pricing point, but also assumes that all the tags in it will be served at the same time. A roadblock requires one of its assigned placements to be marked as primary for reporting. This field is required on insertion.',
        ),
      ),
      placementStrategyId: v.pipe(
        v.string(),
        v.description('ID of the placement strategy assigned to this placement group.'),
      ),
      pricingSchedule: v.pipe(
        PricingScheduleSchema,
        v.description(
          'Pricing schedule of this placement group. This field is required on insertion.',
        ),
      ),
      primaryPlacementId: v.pipe(
        v.string(),
        v.description(
          'ID of the primary placement, used to calculate the media cost of a roadblock (placement group). Modifying this field will automatically modify the primary field on all affected roadblock child placements.',
        ),
      ),
      primaryPlacementIdDimensionValue: v.pipe(
        DimensionValueSchema,
        v.description(
          'Dimension value for the ID of the primary placement. This is a read-only, auto-generated field.',
        ),
      ),
      siteId: v.pipe(
        v.string(),
        v.description(
          'Site ID associated with this placement group. On insert, you must set either this field or the directorySiteId field to specify the site associated with this placement group. This is a required field that is read-only after insertion.',
        ),
      ),
      siteIdDimensionValue: v.pipe(
        DimensionValueSchema,
        v.description(
          'Dimension value for the ID of the site. This is a read-only, auto-generated field.',
        ),
      ),
      subaccountId: v.pipe(
        v.string(),
        v.description(
          'Subaccount ID of this placement group. This is a read-only field that can be left blank.',
        ),
      ),
    }),
  ),
  v.description('Contains properties of a package or roadblock.'),
)

export type PlacementGroup = v.InferOutput<typeof PlacementGroupSchema>

export const PlacementGroupsListResponseSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementGroupsListResponse".',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Pagination token to be used for the next list operation.'),
      ),
      placementGroups: v.pipe(
        v.array(PlacementGroupSchema),
        v.description('Placement group collection.'),
      ),
    }),
  ),
  v.description('Placement Group List Response'),
)

export type PlacementGroupsListResponse = v.InferOutput<typeof PlacementGroupsListResponseSchema>

export const PlacementStrategySchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(
        v.string(),
        v.description(
          'Account ID of this placement strategy.This is a read-only field that can be left blank.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('ID of this placement strategy. This is a read-only, auto-generated field.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementStrategy".',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of this placement strategy. This is a required field. It must be less than 256 characters long and unique among placement strategies of the same account.',
        ),
      ),
    }),
  ),
  v.description('Contains properties of a placement strategy.'),
)

export type PlacementStrategy = v.InferOutput<typeof PlacementStrategySchema>

export const PlacementStrategiesListResponseSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementStrategiesListResponse".',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Pagination token to be used for the next list operation.'),
      ),
      placementStrategies: v.pipe(
        v.array(PlacementStrategySchema),
        v.description('Placement strategy collection.'),
      ),
    }),
  ),
  v.description('Placement Strategy List Response'),
)

export type PlacementStrategiesListResponse = v.InferOutput<
  typeof PlacementStrategiesListResponseSchema
>

export const TagDataSchema = v.pipe(
  v.partial(
    v.object({
      adId: v.pipe(
        v.string(),
        v.description(
          'Ad associated with this placement tag. Applicable only when format is PLACEMENT_TAG_TRACKING.',
        ),
      ),
      clickTag: v.pipe(v.string(), v.description('Tag string to record a click.')),
      creativeId: v.pipe(
        v.string(),
        v.description(
          'Creative associated with this placement tag. Applicable only when format is PLACEMENT_TAG_TRACKING.',
        ),
      ),
      format: v.pipe(
        v.picklist([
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
        v.description('TagData tag format of this tag.'),
      ),
      impressionTag: v.pipe(v.string(), v.description('Tag string for serving an ad.')),
    }),
  ),
  v.description('Placement Tag Data'),
)

export type TagData = v.InferOutput<typeof TagDataSchema>

export const PlacementTagSchema = v.pipe(
  v.partial(
    v.object({
      placementId: v.pipe(v.string(), v.description('Placement ID')),
      tagDatas: v.pipe(v.array(TagDataSchema), v.description('Tags generated for this placement.')),
    }),
  ),
  v.description('Placement Tag'),
)

export type PlacementTag = v.InferOutput<typeof PlacementTagSchema>

export const PlacementsGenerateTagsResponseSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementsGenerateTagsResponse".',
        ),
      ),
      placementTags: v.pipe(
        v.array(PlacementTagSchema),
        v.description('Set of generated tags for the specified placements.'),
      ),
    }),
  ),
  v.description('Placement GenerateTags Response'),
)

export type PlacementsGenerateTagsResponse = v.InferOutput<
  typeof PlacementsGenerateTagsResponseSchema
>

export const PlacementsListResponseSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementsListResponse".',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Pagination token to be used for the next list operation.'),
      ),
      placements: v.pipe(v.array(PlacementSchema), v.description('Placement collection.')),
    }),
  ),
  v.description('Placement List Response'),
)

export type PlacementsListResponse = v.InferOutput<typeof PlacementsListResponseSchema>

export const PlatformTypesListResponseSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#platformTypesListResponse".',
        ),
      ),
      platformTypes: v.pipe(
        v.array(PlatformTypeSchema),
        v.description('Platform type collection.'),
      ),
    }),
  ),
  v.description('Platform Type List Response'),
)

export type PlatformTypesListResponse = v.InferOutput<typeof PlatformTypesListResponseSchema>

export const PostalCodesListResponseSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#postalCodesListResponse".',
        ),
      ),
      postalCodes: v.pipe(v.array(PostalCodeSchema), v.description('Postal code collection.')),
    }),
  ),
  v.description('Postal Code List Response'),
)

export type PostalCodesListResponse = v.InferOutput<typeof PostalCodesListResponseSchema>

export const ProjectSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(v.string(), v.description('Account ID of this project.')),
      advertiserId: v.pipe(v.string(), v.description('Advertiser ID of this project.')),
      audienceAgeGroup: v.pipe(
        v.picklist([
          'PLANNING_AUDIENCE_AGE_18_24',
          'PLANNING_AUDIENCE_AGE_25_34',
          'PLANNING_AUDIENCE_AGE_35_44',
          'PLANNING_AUDIENCE_AGE_45_54',
          'PLANNING_AUDIENCE_AGE_55_64',
          'PLANNING_AUDIENCE_AGE_65_OR_MORE',
          'PLANNING_AUDIENCE_AGE_UNKNOWN',
        ]),
        v.description('Audience age group of this project.'),
      ),
      audienceGender: v.pipe(
        v.picklist(['PLANNING_AUDIENCE_GENDER_MALE', 'PLANNING_AUDIENCE_GENDER_FEMALE']),
        v.description('Audience gender of this project.'),
      ),
      budget: v.pipe(
        v.string(),
        v.description(
          'Budget of this project in the currency specified by the current account. The value stored in this field represents only the non-fractional amount. For example, for USD, the smallest value that can be represented by this field is 1 US dollar.',
        ),
      ),
      clientBillingCode: v.pipe(v.string(), v.description('Client billing code of this project.')),
      clientName: v.pipe(v.string(), v.description('Name of the project client.')),
      endDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('ID of this project. This is a read-only, auto-generated field.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#project".',
        ),
      ),
      lastModifiedInfo: v.pipe(
        LastModifiedInfoSchema,
        v.description('Information about the most recent modification of this project.'),
      ),
      name: v.pipe(v.string(), v.description('Name of this project.')),
      overview: v.pipe(v.string(), v.description('Overview of this project.')),
      startDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      subaccountId: v.pipe(v.string(), v.description('Subaccount ID of this project.')),
      targetClicks: v.pipe(
        v.string(),
        v.description('Number of clicks that the advertiser is targeting.'),
      ),
      targetConversions: v.pipe(
        v.string(),
        v.description('Number of conversions that the advertiser is targeting.'),
      ),
      targetCpaNanos: v.pipe(v.string(), v.description('CPA that the advertiser is targeting.')),
      targetCpcNanos: v.pipe(v.string(), v.description('CPC that the advertiser is targeting.')),
      targetCpmActiveViewNanos: v.pipe(
        v.string(),
        v.description('vCPM from Active View that the advertiser is targeting.'),
      ),
      targetCpmNanos: v.pipe(v.string(), v.description('CPM that the advertiser is targeting.')),
      targetImpressions: v.pipe(
        v.string(),
        v.description('Number of impressions that the advertiser is targeting.'),
      ),
    }),
  ),
  v.description('Contains properties of a Planning project.'),
)

export type Project = v.InferOutput<typeof ProjectSchema>

export const ProjectsListResponseSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#projectsListResponse".',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Pagination token to be used for the next list operation.'),
      ),
      projects: v.pipe(v.array(ProjectSchema), v.description('Project collection.')),
    }),
  ),
  v.description('Project List Response'),
)

export type ProjectsListResponse = v.InferOutput<typeof ProjectsListResponseSchema>

export const RecipientSchema = v.pipe(
  v.partial(
    v.object({
      deliveryType: v.pipe(
        v.picklist(['LINK', 'ATTACHMENT']),
        v.description('The delivery type for the recipient.'),
      ),
      email: v.pipe(v.string(), v.description('The email address of the recipient.')),
      kind: v.pipe(
        v.string(),
        v.description('The kind of resource this is, in this case dfareporting#recipient.'),
      ),
    }),
  ),
  v.description('Represents a recipient.'),
)

export type Recipient = v.InferOutput<typeof RecipientSchema>

export const RegionsListResponseSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#regionsListResponse".',
        ),
      ),
      regions: v.pipe(v.array(RegionSchema), v.description('Region collection.')),
    }),
  ),
  v.description('Region List Response'),
)

export type RegionsListResponse = v.InferOutput<typeof RegionsListResponseSchema>

export const RemarketingListSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(
        v.string(),
        v.description(
          'Account ID of this remarketing list. This is a read-only, auto-generated field that is only returned in GET requests.',
        ),
      ),
      active: v.pipe(v.boolean(), v.description('Whether this remarketing list is active.')),
      advertiserId: v.pipe(
        v.string(),
        v.description(
          'Dimension value for the advertiser ID that owns this remarketing list. This is a required field.',
        ),
      ),
      advertiserIdDimensionValue: v.pipe(
        DimensionValueSchema,
        v.description(
          'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
        ),
      ),
      description: v.pipe(v.string(), v.description('Remarketing list description.')),
      id: v.pipe(
        v.string(),
        v.description('Remarketing list ID. This is a read-only, auto-generated field.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#remarketingList".',
        ),
      ),
      lifeSpan: v.pipe(
        v.string(),
        v.description(
          'Number of days that a user should remain in the remarketing list without an impression. Acceptable values are 1 to 540, inclusive.',
        ),
      ),
      listPopulationRule: v.pipe(
        ListPopulationRuleSchema,
        v.description('Rule used to populate the remarketing list with users.'),
      ),
      listSize: v.pipe(
        v.string(),
        v.description('Number of users currently in the list. This is a read-only field.'),
      ),
      listSource: v.pipe(
        v.picklist([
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
        ]),
        v.description('Product from which this remarketing list was originated.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of the remarketing list. This is a required field. Must be no greater than 128 characters long.',
        ),
      ),
      subaccountId: v.pipe(
        v.string(),
        v.description(
          'Subaccount ID of this remarketing list. This is a read-only, auto-generated field that is only returned in GET requests.',
        ),
      ),
    }),
  ),
  v.description(
    'Contains properties of a remarketing list. Remarketing enables you to create lists of users who have performed specific actions on a site, then target ads to members of those lists. This resource can be used to manage remarketing lists that are owned by your advertisers. To see all remarketing lists that are visible to your advertisers, including those that are shared to your advertiser or account, use the TargetableRemarketingLists resource.',
  ),
)

export type RemarketingList = v.InferOutput<typeof RemarketingListSchema>

export const RemarketingListShareSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#remarketingListShare".',
        ),
      ),
      remarketingListId: v.pipe(
        v.string(),
        v.description('Remarketing list ID. This is a read-only, auto-generated field.'),
      ),
      sharedAccountIds: v.pipe(
        v.array(v.string()),
        v.description('Accounts that the remarketing list is shared with.'),
      ),
      sharedAdvertiserIds: v.pipe(
        v.array(v.string()),
        v.description('Advertisers that the remarketing list is shared with.'),
      ),
    }),
  ),
  v.description(
    "Contains properties of a remarketing list's sharing information. Sharing allows other accounts or advertisers to target to your remarketing lists. This resource can be used to manage remarketing list sharing to other accounts and advertisers.",
  ),
)

export type RemarketingListShare = v.InferOutput<typeof RemarketingListShareSchema>

export const RemarketingListsListResponseSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#remarketingListsListResponse".',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Pagination token to be used for the next list operation.'),
      ),
      remarketingLists: v.pipe(
        v.array(RemarketingListSchema),
        v.description('Remarketing list collection.'),
      ),
    }),
  ),
  v.description('Remarketing list response'),
)

export type RemarketingListsListResponse = v.InferOutput<typeof RemarketingListsListResponseSchema>

export const SortedDimensionSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description('The kind of resource this is, in this case dfareporting#sortedDimension.'),
      ),
      name: v.pipe(v.string(), v.description('The name of the dimension.')),
      sortOrder: v.pipe(
        v.picklist(['ASCENDING', 'DESCENDING']),
        v.description('An optional sort order for the dimension column.'),
      ),
    }),
  ),
  v.description('Represents a sorted dimension.'),
)

export type SortedDimension = v.InferOutput<typeof SortedDimensionSchema>

export const ReportSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(v.string(), v.description('The account ID to which this report belongs.')),
      criteria: v.pipe(
        v.partial(
          v.object({
            activities: v.pipe(ActivitiesSchema, v.description('Activity group.')),
            customRichMediaEvents: v.pipe(
              CustomRichMediaEventsSchema,
              v.description('Custom Rich Media Events group.'),
            ),
            dateRange: v.pipe(
              DateRangeSchema,
              v.description('The date range for which this report should be run.'),
            ),
            dimensionFilters: v.pipe(
              v.array(DimensionValueSchema),
              v.description(
                'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
              ),
            ),
            dimensions: v.pipe(
              v.array(SortedDimensionSchema),
              v.description('The list of standard dimensions the report should include.'),
            ),
            metricNames: v.pipe(
              v.array(v.string()),
              v.description('The list of names of metrics the report should include.'),
            ),
          }),
        ),
        v.description('The report criteria for a report of type "STANDARD".'),
      ),
      crossDimensionReachCriteria: v.pipe(
        v.partial(
          v.object({
            breakdown: v.pipe(
              v.array(SortedDimensionSchema),
              v.description('The list of dimensions the report should include.'),
            ),
            dateRange: v.pipe(
              DateRangeSchema,
              v.description('The date range this report should be run for.'),
            ),
            dimension: v.pipe(
              v.picklist(['ADVERTISER', 'CAMPAIGN', 'SITE_BY_ADVERTISER', 'SITE_BY_CAMPAIGN']),
              v.description('The dimension option.'),
            ),
            dimensionFilters: v.pipe(
              v.array(DimensionValueSchema),
              v.description('The list of filters on which dimensions are filtered.'),
            ),
            metricNames: v.pipe(
              v.array(v.string()),
              v.description('The list of names of metrics the report should include.'),
            ),
            overlapMetricNames: v.pipe(
              v.array(v.string()),
              v.description('The list of names of overlap metrics the report should include.'),
            ),
            pivoted: v.pipe(
              v.boolean(),
              v.description('Whether the report is pivoted or not. Defaults to true.'),
            ),
          }),
        ),
        v.description('The report criteria for a report of type "CROSS_DIMENSION_REACH".'),
      ),
      delivery: v.pipe(
        v.partial(
          v.object({
            emailOwner: v.pipe(
              v.boolean(),
              v.description('Whether the report should be emailed to the report owner.'),
            ),
            emailOwnerDeliveryType: v.pipe(
              v.picklist(['LINK', 'ATTACHMENT']),
              v.description('The type of delivery for the owner to receive, if enabled.'),
            ),
            message: v.pipe(v.string(), v.description('The message to be sent with each email.')),
            recipients: v.pipe(
              v.array(RecipientSchema),
              v.description('The list of recipients to which to email the report.'),
            ),
          }),
        ),
        v.description("The report's email delivery settings."),
      ),
      etag: v.pipe(v.string(), v.description('The eTag of this response for caching purposes.')),
      fileName: v.pipe(
        v.string(),
        v.description('The filename used when generating report files for this report.'),
      ),
      floodlightCriteria: v.pipe(
        v.partial(
          v.object({
            customRichMediaEvents: v.pipe(
              v.array(DimensionValueSchema),
              v.description('The list of custom rich media events to include.'),
            ),
            dateRange: v.pipe(
              DateRangeSchema,
              v.description('The date range this report should be run for.'),
            ),
            dimensionFilters: v.pipe(
              v.array(DimensionValueSchema),
              v.description(
                'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
              ),
            ),
            dimensions: v.pipe(
              v.array(SortedDimensionSchema),
              v.description('The list of dimensions the report should include.'),
            ),
            floodlightConfigId: v.pipe(
              DimensionValueSchema,
              v.description(
                "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
              ),
            ),
            metricNames: v.pipe(
              v.array(v.string()),
              v.description('The list of names of metrics the report should include.'),
            ),
            reportProperties: v.pipe(
              v.partial(
                v.object({
                  includeAttributedIPConversions: v.pipe(
                    v.boolean(),
                    v.description(
                      'Include conversions that have no cookie, but do have an exposure path.',
                    ),
                  ),
                  includeUnattributedCookieConversions: v.pipe(
                    v.boolean(),
                    v.description(
                      'Include conversions of users with a DoubleClick cookie but without an exposure. That means the user did not click or see an ad from the advertiser within the Floodlight group, or that the interaction happened outside the lookback window.',
                    ),
                  ),
                  includeUnattributedIPConversions: v.pipe(
                    v.boolean(),
                    v.description(
                      'Include conversions that have no associated cookies and no exposures. It’s therefore impossible to know how the user was exposed to your ads during the lookback window prior to a conversion.',
                    ),
                  ),
                }),
              ),
              v.description('The properties of the report.'),
            ),
          }),
        ),
        v.description('The report criteria for a report of type "FLOODLIGHT".'),
      ),
      format: v.pipe(
        v.picklist(['CSV', 'EXCEL']),
        v.description(
          'The output format of the report. If not specified, default format is "CSV". Note that the actual format in the completed report file might differ if for instance the report\'s size exceeds the format\'s capabilities. "CSV" will then be the fallback format.',
        ),
      ),
      id: v.pipe(v.string(), v.description('The unique ID identifying this report resource.')),
      kind: v.pipe(
        v.string(),
        v.description('The kind of resource this is, in this case dfareporting#report.'),
      ),
      lastModifiedTime: v.pipe(
        v.string(),
        v.description(
          'The timestamp (in milliseconds since epoch) of when this report was last modified.',
        ),
      ),
      name: v.pipe(v.string(), v.description('The name of the report.')),
      ownerProfileId: v.pipe(
        v.string(),
        v.description('The user profile id of the owner of this report.'),
      ),
      pathAttributionCriteria: v.pipe(
        v.partial(
          v.object({
            activityFilters: v.pipe(
              v.array(DimensionValueSchema),
              v.description("The list of 'dfa:activity' values to filter on."),
            ),
            customChannelGrouping: v.pipe(
              ChannelGroupingSchema,
              v.description('Channel Grouping.'),
            ),
            dateRange: v.pipe(
              DateRangeSchema,
              v.description('The date range this report should be run for.'),
            ),
            dimensions: v.pipe(
              v.array(SortedDimensionSchema),
              v.description('The list of dimensions the report should include.'),
            ),
            floodlightConfigId: v.pipe(
              DimensionValueSchema,
              v.description(
                "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
              ),
            ),
            metricNames: v.pipe(
              v.array(v.string()),
              v.description('The list of names of metrics the report should include.'),
            ),
            pathFilters: v.pipe(v.array(PathFilterSchema), v.description('Path Filters.')),
          }),
        ),
        v.description('The report criteria for a report of type "PATH_ATTRIBUTION".'),
      ),
      pathCriteria: v.pipe(
        v.partial(
          v.object({
            activityFilters: v.pipe(
              v.array(DimensionValueSchema),
              v.description("The list of 'dfa:activity' values to filter on."),
            ),
            customChannelGrouping: v.pipe(
              ChannelGroupingSchema,
              v.description('Channel Grouping.'),
            ),
            dateRange: v.pipe(
              DateRangeSchema,
              v.description('The date range this report should be run for.'),
            ),
            dimensions: v.pipe(
              v.array(SortedDimensionSchema),
              v.description('The list of dimensions the report should include.'),
            ),
            floodlightConfigId: v.pipe(
              DimensionValueSchema,
              v.description(
                "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
              ),
            ),
            metricNames: v.pipe(
              v.array(v.string()),
              v.description('The list of names of metrics the report should include.'),
            ),
            pathFilters: v.pipe(v.array(PathFilterSchema), v.description('Path Filters.')),
          }),
        ),
        v.description('The report criteria for a report of type "PATH".'),
      ),
      pathToConversionCriteria: v.pipe(
        v.partial(
          v.object({
            activityFilters: v.pipe(
              v.array(DimensionValueSchema),
              v.description("The list of 'dfa:activity' values to filter on."),
            ),
            conversionDimensions: v.pipe(
              v.array(SortedDimensionSchema),
              v.description('The list of conversion dimensions the report should include.'),
            ),
            customFloodlightVariables: v.pipe(
              v.array(SortedDimensionSchema),
              v.description('The list of custom floodlight variables the report should include.'),
            ),
            customRichMediaEvents: v.pipe(
              v.array(DimensionValueSchema),
              v.description('The list of custom rich media events to include.'),
            ),
            dateRange: v.pipe(
              DateRangeSchema,
              v.description('The date range this report should be run for.'),
            ),
            floodlightConfigId: v.pipe(
              DimensionValueSchema,
              v.description(
                "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
              ),
            ),
            metricNames: v.pipe(
              v.array(v.string()),
              v.description('The list of names of metrics the report should include.'),
            ),
            perInteractionDimensions: v.pipe(
              v.array(SortedDimensionSchema),
              v.description('The list of per interaction dimensions the report should include.'),
            ),
            reportProperties: v.pipe(
              v.partial(
                v.object({
                  clicksLookbackWindow: v.pipe(
                    v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    v.description(
                      'CM360 checks to see if a click interaction occurred within the specified period of time before a conversion. By default the value is pulled from Floodlight or you can manually enter a custom value. Valid values: 1-90.',
                    ),
                  ),
                  impressionsLookbackWindow: v.pipe(
                    v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    v.description(
                      'CM360 checks to see if an impression interaction occurred within the specified period of time before a conversion. By default the value is pulled from Floodlight or you can manually enter a custom value. Valid values: 1-90.',
                    ),
                  ),
                  includeAttributedIPConversions: v.pipe(
                    v.boolean(),
                    v.description('Deprecated: has no effect.'),
                  ),
                  includeUnattributedCookieConversions: v.pipe(
                    v.boolean(),
                    v.description(
                      'Include conversions of users with a DoubleClick cookie but without an exposure. That means the user did not click or see an ad from the advertiser within the Floodlight group, or that the interaction happened outside the lookback window.',
                    ),
                  ),
                  includeUnattributedIPConversions: v.pipe(
                    v.boolean(),
                    v.description(
                      'Include conversions that have no associated cookies and no exposures. It’s therefore impossible to know how the user was exposed to your ads during the lookback window prior to a conversion.',
                    ),
                  ),
                  maximumClickInteractions: v.pipe(
                    v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    v.description(
                      'The maximum number of click interactions to include in the report. Advertisers currently paying for E2C reports get up to 200 (100 clicks, 100 impressions). If another advertiser in your network is paying for E2C, you can have up to 5 total exposures per report.',
                    ),
                  ),
                  maximumImpressionInteractions: v.pipe(
                    v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    v.description(
                      'The maximum number of click interactions to include in the report. Advertisers currently paying for E2C reports get up to 200 (100 clicks, 100 impressions). If another advertiser in your network is paying for E2C, you can have up to 5 total exposures per report.',
                    ),
                  ),
                  maximumInteractionGap: v.pipe(
                    v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    v.description(
                      'The maximum amount of time that can take place between interactions (clicks or impressions) by the same user. Valid values: 1-90.',
                    ),
                  ),
                  pivotOnInteractionPath: v.pipe(
                    v.boolean(),
                    v.description('Enable pivoting on interaction path.'),
                  ),
                }),
              ),
              v.description('The properties of the report.'),
            ),
          }),
        ),
        v.description('The report criteria for a report of type "PATH_TO_CONVERSION".'),
      ),
      reachCriteria: v.pipe(
        v.partial(
          v.object({
            activities: v.pipe(ActivitiesSchema, v.description('Activity group.')),
            customRichMediaEvents: v.pipe(
              CustomRichMediaEventsSchema,
              v.description('Custom Rich Media Events group.'),
            ),
            dateRange: v.pipe(
              DateRangeSchema,
              v.description('The date range this report should be run for.'),
            ),
            dimensionFilters: v.pipe(
              v.array(DimensionValueSchema),
              v.description(
                'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
              ),
            ),
            dimensions: v.pipe(
              v.array(SortedDimensionSchema),
              v.description('The list of dimensions the report should include.'),
            ),
            enableAllDimensionCombinations: v.pipe(
              v.boolean(),
              v.description(
                'Whether to enable all reach dimension combinations in the report. Defaults to false. If enabled, the date range of the report should be within the last 42 days.',
              ),
            ),
            metricNames: v.pipe(
              v.array(v.string()),
              v.description('The list of names of metrics the report should include.'),
            ),
            reachByFrequencyMetricNames: v.pipe(
              v.array(v.string()),
              v.description(
                'The list of names of Reach By Frequency metrics the report should include.',
              ),
            ),
          }),
        ),
        v.description('The report criteria for a report of type "REACH".'),
      ),
      schedule: v.pipe(
        v.partial(
          v.object({
            active: v.pipe(
              v.boolean(),
              v.description(
                'Whether the schedule is active or not. Must be set to either true or false.',
              ),
            ),
            every: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description(
                'Defines every how many days, weeks or months the report should be run. Needs to be set when "repeats" is either "DAILY", "WEEKLY" or "MONTHLY".',
              ),
            ),
            expirationDate: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            repeats: v.pipe(
              v.string(),
              v.description(
                'The interval for which the report is repeated. Note: - "DAILY" also requires field "every" to be set. - "WEEKLY" also requires fields "every" and "repeatsOnWeekDays" to be set. - "MONTHLY" also requires fields "every" and "runsOnDayOfMonth" to be set. ',
              ),
            ),
            repeatsOnWeekDays: v.pipe(
              v.array(
                v.picklist([
                  'SUNDAY',
                  'MONDAY',
                  'TUESDAY',
                  'WEDNESDAY',
                  'THURSDAY',
                  'FRIDAY',
                  'SATURDAY',
                ]),
              ),
              v.description('List of week days "WEEKLY" on which scheduled reports should run.'),
            ),
            runsOnDayOfMonth: v.pipe(
              v.picklist(['DAY_OF_MONTH', 'WEEK_OF_MONTH']),
              v.description(
                'Enum to define for "MONTHLY" scheduled reports whether reports should be repeated on the same day of the month as "startDate" or the same day of the week of the month. Example: If \'startDate\' is Monday, April 2nd 2012 (2012-04-02), "DAY_OF_MONTH" would run subsequent reports on the 2nd of every Month, and "WEEK_OF_MONTH" would run subsequent reports on the first Monday of the month.',
              ),
            ),
            startDate: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          }),
        ),
        v.description(
          "The report's schedule. Can only be set if the report's 'dateRange' is a relative date range and the relative date range is not \"TODAY\".",
        ),
      ),
      subAccountId: v.pipe(
        v.string(),
        v.description('The subaccount ID to which this report belongs if applicable.'),
      ),
      type: v.pipe(
        v.picklist([
          'STANDARD',
          'REACH',
          'PATH_TO_CONVERSION',
          'CROSS_DIMENSION_REACH',
          'FLOODLIGHT',
          'PATH',
          'PATH_ATTRIBUTION',
        ]),
        v.description('The type of the report.'),
      ),
    }),
  ),
  v.description('Represents a Report resource.'),
)

export type Report = v.InferOutput<typeof ReportSchema>

export const ReportListSchema = v.pipe(
  v.partial(
    v.object({
      etag: v.pipe(v.string(), v.description('The eTag of this response for caching purposes.')),
      items: v.pipe(v.array(ReportSchema), v.description('The reports returned in this response.')),
      kind: v.pipe(
        v.string(),
        v.description('The kind of list this is, in this case dfareporting#reportList.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Continuation token used to page through reports. To retrieve the next page of results, set the next request\'s "pageToken" to the value of this field. The page token is only valid for a limited amount of time and should not be persisted.',
        ),
      ),
    }),
  ),
  v.description('Represents the list of reports.'),
)

export type ReportList = v.InferOutput<typeof ReportListSchema>

export const SiteContactSchema = v.pipe(
  v.partial(
    v.object({
      address: v.pipe(v.string(), v.description('Address of this site contact.')),
      contactType: v.pipe(
        v.picklist(['SALES_PERSON', 'TRAFFICKER']),
        v.description('Site contact type.'),
      ),
      email: v.pipe(
        v.string(),
        v.description('Email address of this site contact. This is a required field.'),
      ),
      firstName: v.pipe(v.string(), v.description('First name of this site contact.')),
      id: v.pipe(
        v.string(),
        v.description('ID of this site contact. This is a read-only, auto-generated field.'),
      ),
      lastName: v.pipe(v.string(), v.description('Last name of this site contact.')),
      phone: v.pipe(v.string(), v.description('Primary phone number of this site contact.')),
      title: v.pipe(v.string(), v.description('Title or designation of this site contact.')),
    }),
  ),
  v.description('Site Contact'),
)

export type SiteContact = v.InferOutput<typeof SiteContactSchema>

export const SiteSettingsSchema = v.pipe(
  v.partial(
    v.object({
      activeViewOptOut: v.pipe(
        v.boolean(),
        v.description('Whether active view creatives are disabled for this site.'),
      ),
      adBlockingOptOut: v.pipe(
        v.boolean(),
        v.description(
          'Whether this site opts out of ad blocking. When true, ad blocking is disabled for all placements under the site, regardless of the individual placement settings. When false, the campaign and placement settings take effect.',
        ),
      ),
      disableNewCookie: v.pipe(
        v.boolean(),
        v.description('Whether new cookies are disabled for this site.'),
      ),
      tagSetting: v.pipe(
        TagSettingSchema,
        v.description('Configuration settings for dynamic and image floodlight tags.'),
      ),
      videoActiveViewOptOutTemplate: v.pipe(
        v.boolean(),
        v.description(
          'Whether Verification and ActiveView for in-stream video creatives are disabled by default for new placements created under this site. This value will be used to populate the placement.videoActiveViewOptOut field, when no value is specified for the new placement.',
        ),
      ),
      vpaidAdapterChoiceTemplate: v.pipe(
        v.picklist(['DEFAULT', 'FLASH', 'HTML5', 'BOTH']),
        v.description(
          "Default VPAID adapter setting for new placements created under this site. This value will be used to populate the placements.vpaidAdapterChoice field, when no value is specified for the new placement. Controls which VPAID format the measurement adapter will use for in-stream video creatives assigned to the placement. The publisher's specifications will typically determine this setting. For VPAID creatives, the adapter format will match the VPAID format (HTML5 VPAID creatives use the HTML5 adapter). *Note:* Flash is no longer supported. This field now defaults to HTML5 when the following values are provided: FLASH, BOTH.",
        ),
      ),
    }),
  ),
  v.description('Site Settings'),
)

export type SiteSettings = v.InferOutput<typeof SiteSettingsSchema>

export const SiteCompanionSettingSchema = v.pipe(
  v.partial(
    v.object({
      companionsDisabled: v.pipe(
        v.boolean(),
        v.description('Whether companions are disabled for this site template.'),
      ),
      enabledSizes: v.pipe(
        v.array(SizeSchema),
        v.description(
          'Allowlist of companion sizes to be served via this site template. Set this list to null or empty to serve all companion sizes.',
        ),
      ),
      imageOnly: v.pipe(
        v.boolean(),
        v.description('Whether to serve only static images as companions.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#siteCompanionSetting".',
        ),
      ),
    }),
  ),
  v.description('Companion Settings'),
)

export type SiteCompanionSetting = v.InferOutput<typeof SiteCompanionSettingSchema>

export const SiteSkippableSettingSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#siteSkippableSetting".',
        ),
      ),
      progressOffset: v.pipe(
        VideoOffsetSchema,
        v.description(
          'Amount of time to play videos served to this site template before counting a view. Applicable when skippable is true.',
        ),
      ),
      skipOffset: v.pipe(
        VideoOffsetSchema,
        v.description(
          'Amount of time to play videos served to this site before the skip button should appear. Applicable when skippable is true.',
        ),
      ),
      skippable: v.pipe(
        v.boolean(),
        v.description(
          'Whether the user can skip creatives served to this site. This will act as default for new placements created under this site.',
        ),
      ),
    }),
  ),
  v.description('Skippable Settings'),
)

export type SiteSkippableSetting = v.InferOutput<typeof SiteSkippableSettingSchema>

export const SiteTranscodeSettingSchema = v.pipe(
  v.partial(
    v.object({
      enabledVideoFormats: v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.description(
          'Allowlist of video formats to be served to this site template. Set this list to null or empty to serve all video formats.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#siteTranscodeSetting".',
        ),
      ),
    }),
  ),
  v.description('Transcode Settings'),
)

export type SiteTranscodeSetting = v.InferOutput<typeof SiteTranscodeSettingSchema>

export const SiteVideoSettingsSchema = v.pipe(
  v.partial(
    v.object({
      companionSettings: v.pipe(
        SiteCompanionSettingSchema,
        v.description(
          'Settings for the companion creatives of video creatives served to this site.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#siteVideoSettings".',
        ),
      ),
      obaEnabled: v.pipe(
        v.boolean(),
        v.description('Whether OBA icons are enabled for this placement.'),
      ),
      obaSettings: v.pipe(
        ObaIconSchema,
        v.description(
          'Settings for the OBA icon of video creatives served to this site. This will act as default for new placements created under this site.',
        ),
      ),
      orientation: v.pipe(
        v.picklist(['ANY', 'LANDSCAPE', 'PORTRAIT']),
        v.description(
          'Orientation of a site template used for video. This will act as default for new placements created under this site.',
        ),
      ),
      skippableSettings: v.pipe(
        SiteSkippableSettingSchema,
        v.description(
          'Settings for the skippability of video creatives served to this site. This will act as default for new placements created under this site.',
        ),
      ),
      transcodeSettings: v.pipe(
        SiteTranscodeSettingSchema,
        v.description(
          'Settings for the transcodes of video creatives served to this site. This will act as default for new placements created under this site.',
        ),
      ),
    }),
  ),
  v.description('Video Settings'),
)

export type SiteVideoSettings = v.InferOutput<typeof SiteVideoSettingsSchema>

export const SiteSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(
        v.string(),
        v.description('Account ID of this site. This is a read-only field that can be left blank.'),
      ),
      approved: v.pipe(v.boolean(), v.description('Whether this site is approved.')),
      directorySiteId: v.pipe(
        v.string(),
        v.description(
          'Directory site associated with this site. This is a required field that is read-only after insertion.',
        ),
      ),
      directorySiteIdDimensionValue: v.pipe(
        DimensionValueSchema,
        v.description(
          'Dimension value for the ID of the directory site. This is a read-only, auto-generated field.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('ID of this site. This is a read-only, auto-generated field.'),
      ),
      idDimensionValue: v.pipe(
        DimensionValueSchema,
        v.description(
          'Dimension value for the ID of this site. This is a read-only, auto-generated field.',
        ),
      ),
      keyName: v.pipe(
        v.string(),
        v.description('Key name of this site. This is a read-only, auto-generated field.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#site".',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of this site.This is a required field. Must be less than 128 characters long. If this site is under a subaccount, the name must be unique among sites of the same subaccount. Otherwise, this site is a top-level site, and the name must be unique among top-level sites of the same account.',
        ),
      ),
      siteContacts: v.pipe(v.array(SiteContactSchema), v.description('Site contacts.')),
      siteSettings: v.pipe(SiteSettingsSchema, v.description('Site-wide settings.')),
      subaccountId: v.pipe(
        v.string(),
        v.description(
          'Subaccount ID of this site. This is a read-only field that can be left blank.',
        ),
      ),
      videoSettings: v.pipe(
        SiteVideoSettingsSchema,
        v.description(
          'Default video settings for new placements created under this site. This value will be used to populate the placements.videoSettings field, when no value is specified for the new placement.',
        ),
      ),
    }),
  ),
  v.description('Contains properties of a site.'),
)

export type Site = v.InferOutput<typeof SiteSchema>

export const SitesListResponseSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#sitesListResponse".',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Pagination token to be used for the next list operation.'),
      ),
      sites: v.pipe(v.array(SiteSchema), v.description('Site collection.')),
    }),
  ),
  v.description('Site List Response'),
)

export type SitesListResponse = v.InferOutput<typeof SitesListResponseSchema>

export const SizesListResponseSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#sizesListResponse".',
        ),
      ),
      sizes: v.pipe(v.array(SizeSchema), v.description('Size collection.')),
    }),
  ),
  v.description('Size List Response'),
)

export type SizesListResponse = v.InferOutput<typeof SizesListResponseSchema>

export const SubaccountSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(
        v.string(),
        v.description(
          'ID of the account that contains this subaccount. This is a read-only field that can be left blank.',
        ),
      ),
      availablePermissionIds: v.pipe(
        v.array(v.string()),
        v.description('IDs of the available user role permissions for this subaccount.'),
      ),
      id: v.pipe(
        v.string(),
        v.description('ID of this subaccount. This is a read-only, auto-generated field.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#subaccount".',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of this subaccount. This is a required field. Must be less than 128 characters long and be unique among subaccounts of the same account.',
        ),
      ),
    }),
  ),
  v.description('Contains properties of a Campaign Manager subaccount.'),
)

export type Subaccount = v.InferOutput<typeof SubaccountSchema>

export const SubaccountsListResponseSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#subaccountsListResponse".',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Pagination token to be used for the next list operation.'),
      ),
      subaccounts: v.pipe(v.array(SubaccountSchema), v.description('Subaccount collection.')),
    }),
  ),
  v.description('Subaccount List Response'),
)

export type SubaccountsListResponse = v.InferOutput<typeof SubaccountsListResponseSchema>

export const TargetableRemarketingListSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(
        v.string(),
        v.description(
          'Account ID of this remarketing list. This is a read-only, auto-generated field that is only returned in GET requests.',
        ),
      ),
      active: v.pipe(
        v.boolean(),
        v.description('Whether this targetable remarketing list is active.'),
      ),
      advertiserId: v.pipe(
        v.string(),
        v.description(
          'Dimension value for the advertiser ID that owns this targetable remarketing list.',
        ),
      ),
      advertiserIdDimensionValue: v.pipe(
        DimensionValueSchema,
        v.description('Dimension value for the ID of the advertiser.'),
      ),
      description: v.pipe(v.string(), v.description('Targetable remarketing list description.')),
      id: v.pipe(v.string(), v.description('Targetable remarketing list ID.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#targetableRemarketingList".',
        ),
      ),
      lifeSpan: v.pipe(
        v.string(),
        v.description(
          'Number of days that a user should remain in the targetable remarketing list without an impression.',
        ),
      ),
      listSize: v.pipe(
        v.string(),
        v.description('Number of users currently in the list. This is a read-only field.'),
      ),
      listSource: v.pipe(
        v.picklist([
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
        ]),
        v.description('Product from which this targetable remarketing list was originated.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of the targetable remarketing list. Is no greater than 128 characters long.',
        ),
      ),
      subaccountId: v.pipe(
        v.string(),
        v.description(
          'Subaccount ID of this remarketing list. This is a read-only, auto-generated field that is only returned in GET requests.',
        ),
      ),
    }),
  ),
  v.description(
    'Contains properties of a targetable remarketing list. Remarketing enables you to create lists of users who have performed specific actions on a site, then target ads to members of those lists. This resource is a read-only view of a remarketing list to be used to faciliate targeting ads to specific lists. Remarketing lists that are owned by your advertisers and those that are shared to your advertisers or account are accessible via this resource. To manage remarketing lists that are owned by your advertisers, use the RemarketingLists resource.',
  ),
)

export type TargetableRemarketingList = v.InferOutput<typeof TargetableRemarketingListSchema>

export const TargetableRemarketingListsListResponseSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#targetableRemarketingListsListResponse".',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Pagination token to be used for the next list operation.'),
      ),
      targetableRemarketingLists: v.pipe(
        v.array(TargetableRemarketingListSchema),
        v.description('Targetable remarketing list collection.'),
      ),
    }),
  ),
  v.description('Targetable remarketing list response'),
)

export type TargetableRemarketingListsListResponse = v.InferOutput<
  typeof TargetableRemarketingListsListResponseSchema
>

export const TargetingTemplateSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(
        v.string(),
        v.description(
          'Account ID of this targeting template. This field, if left unset, will be auto-generated on insert and is read-only after insert.',
        ),
      ),
      advertiserId: v.pipe(
        v.string(),
        v.description(
          'Advertiser ID of this targeting template. This is a required field on insert and is read-only after insert.',
        ),
      ),
      advertiserIdDimensionValue: v.pipe(
        DimensionValueSchema,
        v.description(
          'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
        ),
      ),
      dayPartTargeting: v.pipe(
        DayPartTargetingSchema,
        v.description('Time and day targeting criteria.'),
      ),
      geoTargeting: v.pipe(GeoTargetingSchema, v.description('Geographical targeting criteria.')),
      id: v.pipe(
        v.string(),
        v.description('ID of this targeting template. This is a read-only, auto-generated field.'),
      ),
      keyValueTargetingExpression: v.pipe(
        KeyValueTargetingExpressionSchema,
        v.description('Key-value targeting criteria.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#targetingTemplate".',
        ),
      ),
      languageTargeting: v.pipe(
        LanguageTargetingSchema,
        v.description('Language targeting criteria.'),
      ),
      listTargetingExpression: v.pipe(
        ListTargetingExpressionSchema,
        v.description('Remarketing list targeting criteria.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of this targeting template. This field is required. It must be less than 256 characters long and unique within an advertiser.',
        ),
      ),
      subaccountId: v.pipe(
        v.string(),
        v.description(
          'Subaccount ID of this targeting template. This field, if left unset, will be auto-generated on insert and is read-only after insert.',
        ),
      ),
      technologyTargeting: v.pipe(
        TechnologyTargetingSchema,
        v.description('Technology platform targeting criteria.'),
      ),
    }),
  ),
  v.description(
    'Contains properties of a targeting template. A targeting template encapsulates targeting information which can be reused across multiple ads.',
  ),
)

export type TargetingTemplate = v.InferOutput<typeof TargetingTemplateSchema>

export const TargetingTemplatesListResponseSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#targetingTemplatesListResponse".',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Pagination token to be used for the next list operation.'),
      ),
      targetingTemplates: v.pipe(
        v.array(TargetingTemplateSchema),
        v.description('Targeting template collection.'),
      ),
    }),
  ),
  v.description('Targeting Template List Response'),
)

export type TargetingTemplatesListResponse = v.InferOutput<
  typeof TargetingTemplatesListResponseSchema
>

export const UserProfileSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(v.string(), v.description('The account ID to which this profile belongs.')),
      accountName: v.pipe(v.string(), v.description('The account name this profile belongs to.')),
      etag: v.pipe(v.string(), v.description('Etag of this resource.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userProfile".',
        ),
      ),
      profileId: v.pipe(v.string(), v.description('The unique ID of the user profile.')),
      subAccountId: v.pipe(
        v.string(),
        v.description('The sub account ID this profile belongs to if applicable.'),
      ),
      subAccountName: v.pipe(
        v.string(),
        v.description('The sub account name this profile belongs to if applicable.'),
      ),
      userName: v.pipe(v.string(), v.description('The user name.')),
    }),
  ),
  v.description(
    'A UserProfile resource lets you list all DFA user profiles that are associated with a Google user account. The profile_id needs to be specified in other API requests. ',
  ),
)

export type UserProfile = v.InferOutput<typeof UserProfileSchema>

export const UserProfileListSchema = v.pipe(
  v.partial(
    v.object({
      etag: v.pipe(v.string(), v.description('Etag of this resource.')),
      items: v.pipe(
        v.array(UserProfileSchema),
        v.description('The user profiles returned in this response.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userProfileList".',
        ),
      ),
    }),
  ),
  v.description('Represents the list of user profiles.'),
)

export type UserProfileList = v.InferOutput<typeof UserProfileListSchema>

export const UserRolePermissionSchema = v.pipe(
  v.partial(
    v.object({
      availability: v.pipe(
        v.picklist([
          'NOT_AVAILABLE_BY_DEFAULT',
          'ACCOUNT_BY_DEFAULT',
          'SUBACCOUNT_AND_ACCOUNT_BY_DEFAULT',
          'ACCOUNT_ALWAYS',
          'SUBACCOUNT_AND_ACCOUNT_ALWAYS',
          'USER_PROFILE_ONLY',
        ]),
        v.description('Levels of availability for a user role permission.'),
      ),
      id: v.pipe(v.string(), v.description('ID of this user role permission.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userRolePermission".',
        ),
      ),
      name: v.pipe(v.string(), v.description('Name of this user role permission.')),
      permissionGroupId: v.pipe(
        v.string(),
        v.description('ID of the permission group that this user role permission belongs to.'),
      ),
    }),
  ),
  v.description('Contains properties of a user role permission.'),
)

export type UserRolePermission = v.InferOutput<typeof UserRolePermissionSchema>

export const UserRoleSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(
        v.string(),
        v.description(
          'Account ID of this user role. This is a read-only field that can be left blank.',
        ),
      ),
      defaultUserRole: v.pipe(
        v.boolean(),
        v.description(
          'Whether this is a default user role. Default user roles are created by the system for the account/subaccount and cannot be modified or deleted. Each default user role comes with a basic set of preassigned permissions.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('ID of this user role. This is a read-only, auto-generated field.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userRole".',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of this user role. This is a required field. Must be less than 256 characters long. If this user role is under a subaccount, the name must be unique among sites of the same subaccount. Otherwise, this user role is a top-level user role, and the name must be unique among top-level user roles of the same account.',
        ),
      ),
      parentUserRoleId: v.pipe(
        v.string(),
        v.description(
          'ID of the user role that this user role is based on or copied from. This is a required field.',
        ),
      ),
      permissions: v.pipe(
        v.array(UserRolePermissionSchema),
        v.description('List of permissions associated with this user role.'),
      ),
      subaccountId: v.pipe(
        v.string(),
        v.description(
          'Subaccount ID of this user role. This is a read-only field that can be left blank.',
        ),
      ),
    }),
  ),
  v.description('Contains properties of auser role, which is used to manage user access.'),
)

export type UserRole = v.InferOutput<typeof UserRoleSchema>

export const UserRolePermissionGroupSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('ID of this user role permission.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userRolePermissionGroup".',
        ),
      ),
      name: v.pipe(v.string(), v.description('Name of this user role permission group.')),
    }),
  ),
  v.description('Represents a grouping of related user role permissions.'),
)

export type UserRolePermissionGroup = v.InferOutput<typeof UserRolePermissionGroupSchema>

export const UserRolePermissionGroupsListResponseSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userRolePermissionGroupsListResponse".',
        ),
      ),
      userRolePermissionGroups: v.pipe(
        v.array(UserRolePermissionGroupSchema),
        v.description('User role permission group collection.'),
      ),
    }),
  ),
  v.description('User Role Permission Group List Response'),
)

export type UserRolePermissionGroupsListResponse = v.InferOutput<
  typeof UserRolePermissionGroupsListResponseSchema
>

export const UserRolePermissionsListResponseSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userRolePermissionsListResponse".',
        ),
      ),
      userRolePermissions: v.pipe(
        v.array(UserRolePermissionSchema),
        v.description('User role permission collection.'),
      ),
    }),
  ),
  v.description('User Role Permission List Response'),
)

export type UserRolePermissionsListResponse = v.InferOutput<
  typeof UserRolePermissionsListResponseSchema
>

export const UserRolesListResponseSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userRolesListResponse".',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Pagination token to be used for the next list operation.'),
      ),
      userRoles: v.pipe(v.array(UserRoleSchema), v.description('User role collection.')),
    }),
  ),
  v.description('User Role List Response'),
)

export type UserRolesListResponse = v.InferOutput<typeof UserRolesListResponseSchema>

export const VideoFormatSchema = v.pipe(
  v.partial(
    v.object({
      fileType: v.pipe(
        v.picklist(['FLV', 'THREEGPP', 'MP4', 'WEBM', 'M3U8']),
        v.description('File type of the video format.'),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('ID of the video format.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#videoFormat".',
        ),
      ),
      resolution: v.pipe(SizeSchema, v.description('The resolution of this video format.')),
      targetBitRate: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The target bit rate of this video format.'),
      ),
    }),
  ),
  v.description('Contains information about supported video formats.'),
)

export type VideoFormat = v.InferOutput<typeof VideoFormatSchema>

export const VideoFormatsListResponseSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#videoFormatsListResponse".',
        ),
      ),
      videoFormats: v.pipe(v.array(VideoFormatSchema), v.description('Video format collection.')),
    }),
  ),
  v.description('Video Format List Response'),
)

export type VideoFormatsListResponse = v.InferOutput<typeof VideoFormatsListResponseSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  param: v.object({ reportId: v.string(), fileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: FileSchema,
})

export const getUserprofilesHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: UserProfileListSchema,
})

export const getUserprofilesProfileIdHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: UserProfileSchema,
})

export const getUserprofilesProfileIdAccountActiveAdSummariesSummaryAccountIdHandler =
  defineHandler({
    param: v.object({ profileId: v.string(), summaryAccountId: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    response: AccountActiveAdSummarySchema,
  })

export const getUserprofilesProfileIdAccountPermissionGroupsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: AccountPermissionGroupsListResponseSchema,
})

export const getUserprofilesProfileIdAccountPermissionGroupsIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: AccountPermissionGroupSchema,
})

export const getUserprofilesProfileIdAccountPermissionsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: AccountPermissionsListResponseSchema,
})

export const getUserprofilesProfileIdAccountPermissionsIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: AccountPermissionSchema,
})

export const getUserprofilesProfileIdAccountUserProfilesHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      active: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      pageToken: v.string(),
      searchString: v.string(),
      sortField: v.picklist(['ID', 'NAME']),
      sortOrder: v.picklist(['ASCENDING', 'DESCENDING']),
      subaccountId: v.string(),
      userRoleId: v.string(),
    }),
  ),
  response: AccountUserProfilesListResponseSchema,
})

export const putUserprofilesProfileIdAccountUserProfilesHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AccountUserProfileSchema,
  response: AccountUserProfileSchema,
})

export const postUserprofilesProfileIdAccountUserProfilesHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AccountUserProfileSchema,
  response: AccountUserProfileSchema,
})

export const patchUserprofilesProfileIdAccountUserProfilesHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    id: v.string(),
  }),
  json: AccountUserProfileSchema,
  response: AccountUserProfileSchema,
})

export const getUserprofilesProfileIdAccountUserProfilesIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: AccountUserProfileSchema,
})

export const getUserprofilesProfileIdAccountsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      active: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      pageToken: v.string(),
      searchString: v.string(),
      sortField: v.picklist(['ID', 'NAME']),
      sortOrder: v.picklist(['ASCENDING', 'DESCENDING']),
    }),
  ),
  response: AccountsListResponseSchema,
})

export const putUserprofilesProfileIdAccountsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AccountSchema,
  response: AccountSchema,
})

export const patchUserprofilesProfileIdAccountsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    id: v.string(),
  }),
  json: AccountSchema,
  response: AccountSchema,
})

export const getUserprofilesProfileIdAccountsIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: AccountSchema,
})

export const getUserprofilesProfileIdAdsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      active: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      advertiserId: v.string(),
      archived: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      audienceSegmentIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      campaignIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      compatibility: v.picklist([
        'DISPLAY',
        'DISPLAY_INTERSTITIAL',
        'APP',
        'APP_INTERSTITIAL',
        'IN_STREAM_VIDEO',
        'IN_STREAM_AUDIO',
      ]),
      creativeIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      creativeOptimizationConfigurationIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      dynamicClickTracker: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      landingPageIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      overriddenEventTagId: v.string(),
      pageToken: v.string(),
      placementIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      remarketingListIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      searchString: v.string(),
      sizeIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      sortField: v.picklist(['ID', 'NAME']),
      sortOrder: v.picklist(['ASCENDING', 'DESCENDING']),
      sslCompliant: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      sslRequired: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      type: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'AD_SERVING_STANDARD_AD',
            'AD_SERVING_DEFAULT_AD',
            'AD_SERVING_CLICK_TRACKER',
            'AD_SERVING_TRACKING',
            'AD_SERVING_BRAND_SAFE_AD',
          ]),
        ),
      ),
    }),
  ),
  response: AdsListResponseSchema,
})

export const putUserprofilesProfileIdAdsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AdSchema,
  response: AdSchema,
})

export const postUserprofilesProfileIdAdsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AdSchema,
  response: AdSchema,
})

export const patchUserprofilesProfileIdAdsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    id: v.string(),
  }),
  json: AdSchema,
  response: AdSchema,
})

export const getUserprofilesProfileIdAdsIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: AdSchema,
})

export const getUserprofilesProfileIdAdvertiserGroupsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      pageToken: v.string(),
      searchString: v.string(),
      sortField: v.picklist(['ID', 'NAME']),
      sortOrder: v.picklist(['ASCENDING', 'DESCENDING']),
    }),
  ),
  response: AdvertiserGroupsListResponseSchema,
})

export const putUserprofilesProfileIdAdvertiserGroupsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AdvertiserGroupSchema,
  response: AdvertiserGroupSchema,
})

export const postUserprofilesProfileIdAdvertiserGroupsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AdvertiserGroupSchema,
  response: AdvertiserGroupSchema,
})

export const patchUserprofilesProfileIdAdvertiserGroupsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    id: v.string(),
  }),
  json: AdvertiserGroupSchema,
  response: AdvertiserGroupSchema,
})

export const getUserprofilesProfileIdAdvertiserGroupsIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: AdvertiserGroupSchema,
})

export const deleteUserprofilesProfileIdAdvertiserGroupsIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
})

export const getUserprofilesProfileIdAdvertiserLandingPagesHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      advertiserIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      archived: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      campaignIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      pageToken: v.string(),
      searchString: v.string(),
      sortField: v.picklist(['ID', 'NAME']),
      sortOrder: v.picklist(['ASCENDING', 'DESCENDING']),
      subaccountId: v.string(),
    }),
  ),
  response: AdvertiserLandingPagesListResponseSchema,
})

export const putUserprofilesProfileIdAdvertiserLandingPagesHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: LandingPageSchema,
  response: LandingPageSchema,
})

export const postUserprofilesProfileIdAdvertiserLandingPagesHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: LandingPageSchema,
  response: LandingPageSchema,
})

export const patchUserprofilesProfileIdAdvertiserLandingPagesHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    id: v.string(),
  }),
  json: LandingPageSchema,
  response: LandingPageSchema,
})

export const getUserprofilesProfileIdAdvertiserLandingPagesIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: LandingPageSchema,
})

export const getUserprofilesProfileIdAdvertisersHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      advertiserGroupIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      floodlightConfigurationIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      includeAdvertisersWithoutGroupsOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      onlyParent: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      pageToken: v.string(),
      searchString: v.string(),
      sortField: v.picklist(['ID', 'NAME']),
      sortOrder: v.picklist(['ASCENDING', 'DESCENDING']),
      status: v.picklist(['APPROVED', 'ON_HOLD']),
      subaccountId: v.string(),
    }),
  ),
  response: AdvertisersListResponseSchema,
})

export const putUserprofilesProfileIdAdvertisersHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AdvertiserSchema,
  response: AdvertiserSchema,
})

export const postUserprofilesProfileIdAdvertisersHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AdvertiserSchema,
  response: AdvertiserSchema,
})

export const patchUserprofilesProfileIdAdvertisersHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    id: v.string(),
  }),
  json: AdvertiserSchema,
  response: AdvertiserSchema,
})

export const getUserprofilesProfileIdAdvertisersIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: AdvertiserSchema,
})

export const getUserprofilesProfileIdBrowsersHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: BrowsersListResponseSchema,
})

export const getUserprofilesProfileIdCampaignsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      advertiserGroupIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      advertiserIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      archived: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      atLeastOneOptimizationActivity: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      excludedIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      overriddenEventTagId: v.string(),
      pageToken: v.string(),
      searchString: v.string(),
      sortField: v.picklist(['ID', 'NAME']),
      sortOrder: v.picklist(['ASCENDING', 'DESCENDING']),
      subaccountId: v.string(),
    }),
  ),
  response: CampaignsListResponseSchema,
})

export const putUserprofilesProfileIdCampaignsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CampaignSchema,
  response: CampaignSchema,
})

export const postUserprofilesProfileIdCampaignsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CampaignSchema,
  response: CampaignSchema,
})

export const patchUserprofilesProfileIdCampaignsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    id: v.string(),
  }),
  json: CampaignSchema,
  response: CampaignSchema,
})

export const getUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociationsHandler =
  defineHandler({
    param: v.object({ profileId: v.string(), campaignId: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
        maxResults: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(1000),
        ),
        pageToken: v.string(),
        sortOrder: v.picklist(['ASCENDING', 'DESCENDING']),
      }),
    ),
    response: CampaignCreativeAssociationsListResponseSchema,
  })

export const postUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociationsHandler =
  defineHandler({
    param: v.object({ profileId: v.string(), campaignId: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    json: CampaignCreativeAssociationSchema,
    response: CampaignCreativeAssociationSchema,
  })

export const getUserprofilesProfileIdCampaignsIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: CampaignSchema,
})

export const getUserprofilesProfileIdChangeLogsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      action: v.picklist([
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
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      maxChangeTime: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      minChangeTime: v.string(),
      objectIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      objectType: v.picklist([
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
      pageToken: v.string(),
      searchString: v.string(),
      userProfileIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: ChangeLogsListResponseSchema,
})

export const getUserprofilesProfileIdChangeLogsIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ChangeLogSchema,
})

export const getUserprofilesProfileIdCitiesHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      countryDartIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      dartIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      namePrefix: v.string(),
      regionDartIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: CitiesListResponseSchema,
})

export const getUserprofilesProfileIdConnectionTypesHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ConnectionTypesListResponseSchema,
})

export const getUserprofilesProfileIdConnectionTypesIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ConnectionTypeSchema,
})

export const getUserprofilesProfileIdContentCategoriesHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      pageToken: v.string(),
      searchString: v.string(),
      sortField: v.picklist(['ID', 'NAME']),
      sortOrder: v.picklist(['ASCENDING', 'DESCENDING']),
    }),
  ),
  response: ContentCategoriesListResponseSchema,
})

export const putUserprofilesProfileIdContentCategoriesHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ContentCategorySchema,
  response: ContentCategorySchema,
})

export const postUserprofilesProfileIdContentCategoriesHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ContentCategorySchema,
  response: ContentCategorySchema,
})

export const patchUserprofilesProfileIdContentCategoriesHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    id: v.string(),
  }),
  json: ContentCategorySchema,
  response: ContentCategorySchema,
})

export const getUserprofilesProfileIdContentCategoriesIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ContentCategorySchema,
})

export const deleteUserprofilesProfileIdContentCategoriesIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
})

export const postUserprofilesProfileIdConversionsBatchinsertHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ConversionsBatchInsertRequestSchema,
  response: ConversionsBatchInsertResponseSchema,
})

export const postUserprofilesProfileIdConversionsBatchupdateHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ConversionsBatchUpdateRequestSchema,
  response: ConversionsBatchUpdateResponseSchema,
})

export const getUserprofilesProfileIdCountriesHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: CountriesListResponseSchema,
})

export const getUserprofilesProfileIdCountriesDartIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), dartId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: CountrySchema,
})

export const postUserprofilesProfileIdCreativeAssetsAdvertiserIdCreativeAssetsHandler =
  defineHandler({
    param: v.object({ profileId: v.string(), advertiserId: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    response: CreativeAssetMetadataSchema,
  })

export const getUserprofilesProfileIdCreativeFieldsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      advertiserIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      pageToken: v.string(),
      searchString: v.string(),
      sortField: v.picklist(['ID', 'NAME']),
      sortOrder: v.picklist(['ASCENDING', 'DESCENDING']),
    }),
  ),
  response: CreativeFieldsListResponseSchema,
})

export const putUserprofilesProfileIdCreativeFieldsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CreativeFieldSchema,
  response: CreativeFieldSchema,
})

export const postUserprofilesProfileIdCreativeFieldsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CreativeFieldSchema,
  response: CreativeFieldSchema,
})

export const patchUserprofilesProfileIdCreativeFieldsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    id: v.string(),
  }),
  json: CreativeFieldSchema,
  response: CreativeFieldSchema,
})

export const getUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesHandler =
  defineHandler({
    param: v.object({ profileId: v.string(), creativeFieldId: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        maxResults: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(1000),
        ),
        pageToken: v.string(),
        searchString: v.string(),
        sortField: v.picklist(['ID', 'VALUE']),
        sortOrder: v.picklist(['ASCENDING', 'DESCENDING']),
      }),
    ),
    response: CreativeFieldValuesListResponseSchema,
  })

export const putUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesHandler =
  defineHandler({
    param: v.object({ profileId: v.string(), creativeFieldId: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    json: CreativeFieldValueSchema,
    response: CreativeFieldValueSchema,
  })

export const postUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesHandler =
  defineHandler({
    param: v.object({ profileId: v.string(), creativeFieldId: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    json: CreativeFieldValueSchema,
    response: CreativeFieldValueSchema,
  })

export const patchUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesHandler =
  defineHandler({
    param: v.object({ profileId: v.string(), creativeFieldId: v.string() }),
    query: v.object({
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      id: v.string(),
    }),
    json: CreativeFieldValueSchema,
    response: CreativeFieldValueSchema,
  })

export const getUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesIdHandler =
  defineHandler({
    param: v.object({ profileId: v.string(), creativeFieldId: v.string(), id: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    response: CreativeFieldValueSchema,
  })

export const deleteUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesIdHandler =
  defineHandler({
    param: v.object({ profileId: v.string(), creativeFieldId: v.string(), id: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
  })

export const getUserprofilesProfileIdCreativeFieldsIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: CreativeFieldSchema,
})

export const deleteUserprofilesProfileIdCreativeFieldsIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
})

export const getUserprofilesProfileIdCreativeGroupsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      advertiserIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      groupNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(2),
      ),
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      pageToken: v.string(),
      searchString: v.string(),
      sortField: v.picklist(['ID', 'NAME']),
      sortOrder: v.picklist(['ASCENDING', 'DESCENDING']),
    }),
  ),
  response: CreativeGroupsListResponseSchema,
})

export const putUserprofilesProfileIdCreativeGroupsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CreativeGroupSchema,
  response: CreativeGroupSchema,
})

export const postUserprofilesProfileIdCreativeGroupsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CreativeGroupSchema,
  response: CreativeGroupSchema,
})

export const patchUserprofilesProfileIdCreativeGroupsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    id: v.string(),
  }),
  json: CreativeGroupSchema,
  response: CreativeGroupSchema,
})

export const getUserprofilesProfileIdCreativeGroupsIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: CreativeGroupSchema,
})

export const getUserprofilesProfileIdCreativesHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      active: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      advertiserId: v.string(),
      archived: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      campaignId: v.string(),
      companionCreativeIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      creativeFieldIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      pageToken: v.string(),
      renderingIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      searchString: v.string(),
      sizeIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      sortField: v.picklist(['ID', 'NAME']),
      sortOrder: v.picklist(['ASCENDING', 'DESCENDING']),
      studioCreativeId: v.string(),
      types: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
    }),
  ),
  response: CreativesListResponseSchema,
})

export const putUserprofilesProfileIdCreativesHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CreativeSchema,
  response: CreativeSchema,
})

export const postUserprofilesProfileIdCreativesHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CreativeSchema,
  response: CreativeSchema,
})

export const patchUserprofilesProfileIdCreativesHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    id: v.string(),
  }),
  json: CreativeSchema,
  response: CreativeSchema,
})

export const getUserprofilesProfileIdCreativesIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: CreativeSchema,
})

export const postUserprofilesProfileIdCustomEventsBatchinsertHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CustomEventsBatchInsertRequestSchema,
  response: CustomEventsBatchInsertResponseSchema,
})

export const postUserprofilesProfileIdDimensionvaluesQueryHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(100),
      ),
      pageToken: v.string(),
    }),
  ),
  json: DimensionValueRequestSchema,
  response: DimensionValueListSchema,
})

export const getUserprofilesProfileIdDirectorySitesHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      acceptsInStreamVideoPlacements: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      acceptsInterstitialPlacements: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      acceptsPublisherPaidPlacements: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      active: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      dfpNetworkCode: v.string(),
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      pageToken: v.string(),
      searchString: v.string(),
      sortField: v.picklist(['ID', 'NAME']),
      sortOrder: v.picklist(['ASCENDING', 'DESCENDING']),
    }),
  ),
  response: DirectorySitesListResponseSchema,
})

export const postUserprofilesProfileIdDirectorySitesHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: DirectorySiteSchema,
  response: DirectorySiteSchema,
})

export const getUserprofilesProfileIdDirectorySitesIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: DirectorySiteSchema,
})

export const getUserprofilesProfileIdDynamicTargetingKeysHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      advertiserId: v.string(),
      names: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      objectId: v.string(),
      objectType: v.picklist([
        'OBJECT_ADVERTISER',
        'OBJECT_AD',
        'OBJECT_CREATIVE',
        'OBJECT_PLACEMENT',
      ]),
    }),
  ),
  response: DynamicTargetingKeysListResponseSchema,
})

export const postUserprofilesProfileIdDynamicTargetingKeysHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: DynamicTargetingKeySchema,
  response: DynamicTargetingKeySchema,
})

export const deleteUserprofilesProfileIdDynamicTargetingKeysObjectIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), objectId: v.string() }),
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    name: v.string(),
    objectType: v.picklist([
      'OBJECT_ADVERTISER',
      'OBJECT_AD',
      'OBJECT_CREATIVE',
      'OBJECT_PLACEMENT',
    ]),
  }),
})

export const getUserprofilesProfileIdEventTagsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      adId: v.string(),
      advertiserId: v.string(),
      campaignId: v.string(),
      definitionsOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      enabled: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      eventTagTypes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'IMPRESSION_IMAGE_EVENT_TAG',
            'IMPRESSION_JAVASCRIPT_EVENT_TAG',
            'CLICK_THROUGH_EVENT_TAG',
          ]),
        ),
      ),
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      searchString: v.string(),
      sortField: v.picklist(['ID', 'NAME']),
      sortOrder: v.picklist(['ASCENDING', 'DESCENDING']),
    }),
  ),
  response: EventTagsListResponseSchema,
})

export const putUserprofilesProfileIdEventTagsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: EventTagSchema,
  response: EventTagSchema,
})

export const postUserprofilesProfileIdEventTagsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: EventTagSchema,
  response: EventTagSchema,
})

export const patchUserprofilesProfileIdEventTagsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    id: v.string(),
  }),
  json: EventTagSchema,
  response: EventTagSchema,
})

export const getUserprofilesProfileIdEventTagsIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: EventTagSchema,
})

export const deleteUserprofilesProfileIdEventTagsIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
})

export const getUserprofilesProfileIdFilesHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 10 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(10),
      ),
      pageToken: v.string(),
      scope: v.picklist(['ALL', 'MINE', 'SHARED_WITH_ME']),
      sortField: v.picklist(['ID', 'LAST_MODIFIED_TIME']),
      sortOrder: v.picklist(['ASCENDING', 'DESCENDING']),
    }),
  ),
  response: FileListSchema,
})

export const getUserprofilesProfileIdFloodlightActivitiesHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      advertiserId: v.string(),
      floodlightActivityGroupIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      floodlightActivityGroupName: v.string(),
      floodlightActivityGroupTagString: v.string(),
      floodlightActivityGroupType: v.picklist(['COUNTER', 'SALE']),
      floodlightConfigurationId: v.string(),
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      pageToken: v.string(),
      searchString: v.string(),
      sortField: v.picklist(['ID', 'NAME']),
      sortOrder: v.picklist(['ASCENDING', 'DESCENDING']),
      tagString: v.string(),
    }),
  ),
  response: FloodlightActivitiesListResponseSchema,
})

export const putUserprofilesProfileIdFloodlightActivitiesHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: FloodlightActivitySchema,
  response: FloodlightActivitySchema,
})

export const postUserprofilesProfileIdFloodlightActivitiesHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: FloodlightActivitySchema,
  response: FloodlightActivitySchema,
})

export const patchUserprofilesProfileIdFloodlightActivitiesHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    id: v.string(),
  }),
  json: FloodlightActivitySchema,
  response: FloodlightActivitySchema,
})

export const postUserprofilesProfileIdFloodlightActivitiesGeneratetagHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      floodlightActivityId: v.string(),
    }),
  ),
  response: FloodlightActivitiesGenerateTagResponseSchema,
})

export const getUserprofilesProfileIdFloodlightActivitiesIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: FloodlightActivitySchema,
})

export const deleteUserprofilesProfileIdFloodlightActivitiesIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
})

export const getUserprofilesProfileIdFloodlightActivityGroupsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      advertiserId: v.string(),
      floodlightConfigurationId: v.string(),
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      pageToken: v.string(),
      searchString: v.string(),
      sortField: v.picklist(['ID', 'NAME']),
      sortOrder: v.picklist(['ASCENDING', 'DESCENDING']),
      type: v.picklist(['COUNTER', 'SALE']),
    }),
  ),
  response: FloodlightActivityGroupsListResponseSchema,
})

export const putUserprofilesProfileIdFloodlightActivityGroupsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: FloodlightActivityGroupSchema,
  response: FloodlightActivityGroupSchema,
})

export const postUserprofilesProfileIdFloodlightActivityGroupsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: FloodlightActivityGroupSchema,
  response: FloodlightActivityGroupSchema,
})

export const patchUserprofilesProfileIdFloodlightActivityGroupsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    id: v.string(),
  }),
  json: FloodlightActivityGroupSchema,
  response: FloodlightActivityGroupSchema,
})

export const getUserprofilesProfileIdFloodlightActivityGroupsIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: FloodlightActivityGroupSchema,
})

export const getUserprofilesProfileIdFloodlightConfigurationsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: FloodlightConfigurationsListResponseSchema,
})

export const putUserprofilesProfileIdFloodlightConfigurationsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: FloodlightConfigurationSchema,
  response: FloodlightConfigurationSchema,
})

export const patchUserprofilesProfileIdFloodlightConfigurationsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    id: v.string(),
  }),
  json: FloodlightConfigurationSchema,
  response: FloodlightConfigurationSchema,
})

export const getUserprofilesProfileIdFloodlightConfigurationsIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: FloodlightConfigurationSchema,
})

export const getUserprofilesProfileIdLanguagesHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: LanguagesListResponseSchema,
})

export const getUserprofilesProfileIdMetrosHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: MetrosListResponseSchema,
})

export const getUserprofilesProfileIdMobileAppsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      directories: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      pageToken: v.string(),
      searchString: v.string(),
    }),
  ),
  response: MobileAppsListResponseSchema,
})

export const getUserprofilesProfileIdMobileAppsIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: MobileAppSchema,
})

export const getUserprofilesProfileIdMobileCarriersHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: MobileCarriersListResponseSchema,
})

export const getUserprofilesProfileIdMobileCarriersIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: MobileCarrierSchema,
})

export const getUserprofilesProfileIdOperatingSystemVersionsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: OperatingSystemVersionsListResponseSchema,
})

export const getUserprofilesProfileIdOperatingSystemVersionsIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: OperatingSystemVersionSchema,
})

export const getUserprofilesProfileIdOperatingSystemsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: OperatingSystemsListResponseSchema,
})

export const getUserprofilesProfileIdOperatingSystemsDartIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), dartId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: OperatingSystemSchema,
})

export const getUserprofilesProfileIdPlacementGroupsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      advertiserIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      archived: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      campaignIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      contentCategoryIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      directorySiteIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      maxEndDate: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 800 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(800),
      ),
      maxStartDate: v.string(),
      minEndDate: v.string(),
      minStartDate: v.string(),
      pageToken: v.string(),
      placementGroupType: v.picklist(['PLACEMENT_PACKAGE', 'PLACEMENT_ROADBLOCK']),
      placementStrategyIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      pricingTypes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'PRICING_TYPE_CPM',
            'PRICING_TYPE_CPC',
            'PRICING_TYPE_CPA',
            'PRICING_TYPE_FLAT_RATE_IMPRESSIONS',
            'PRICING_TYPE_FLAT_RATE_CLICKS',
            'PRICING_TYPE_CPM_ACTIVEVIEW',
          ]),
        ),
      ),
      searchString: v.string(),
      siteIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      sortField: v.picklist(['ID', 'NAME']),
      sortOrder: v.picklist(['ASCENDING', 'DESCENDING']),
    }),
  ),
  response: PlacementGroupsListResponseSchema,
})

export const putUserprofilesProfileIdPlacementGroupsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: PlacementGroupSchema,
  response: PlacementGroupSchema,
})

export const postUserprofilesProfileIdPlacementGroupsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: PlacementGroupSchema,
  response: PlacementGroupSchema,
})

export const patchUserprofilesProfileIdPlacementGroupsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    id: v.string(),
  }),
  json: PlacementGroupSchema,
  response: PlacementGroupSchema,
})

export const getUserprofilesProfileIdPlacementGroupsIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: PlacementGroupSchema,
})

export const getUserprofilesProfileIdPlacementStrategiesHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      pageToken: v.string(),
      searchString: v.string(),
      sortField: v.picklist(['ID', 'NAME']),
      sortOrder: v.picklist(['ASCENDING', 'DESCENDING']),
    }),
  ),
  response: PlacementStrategiesListResponseSchema,
})

export const putUserprofilesProfileIdPlacementStrategiesHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: PlacementStrategySchema,
  response: PlacementStrategySchema,
})

export const postUserprofilesProfileIdPlacementStrategiesHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: PlacementStrategySchema,
  response: PlacementStrategySchema,
})

export const patchUserprofilesProfileIdPlacementStrategiesHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    id: v.string(),
  }),
  json: PlacementStrategySchema,
  response: PlacementStrategySchema,
})

export const getUserprofilesProfileIdPlacementStrategiesIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: PlacementStrategySchema,
})

export const deleteUserprofilesProfileIdPlacementStrategiesIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
})

export const getUserprofilesProfileIdPlacementsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      advertiserIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      archived: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      campaignIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      compatibilities: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'DISPLAY',
            'DISPLAY_INTERSTITIAL',
            'APP',
            'APP_INTERSTITIAL',
            'IN_STREAM_VIDEO',
            'IN_STREAM_AUDIO',
          ]),
        ),
      ),
      contentCategoryIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      directorySiteIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      groupIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      maxEndDate: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      maxStartDate: v.string(),
      minEndDate: v.string(),
      minStartDate: v.string(),
      pageToken: v.string(),
      paymentSource: v.picklist(['PLACEMENT_AGENCY_PAID', 'PLACEMENT_PUBLISHER_PAID']),
      placementStrategyIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      pricingTypes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'PRICING_TYPE_CPM',
            'PRICING_TYPE_CPC',
            'PRICING_TYPE_CPA',
            'PRICING_TYPE_FLAT_RATE_IMPRESSIONS',
            'PRICING_TYPE_FLAT_RATE_CLICKS',
            'PRICING_TYPE_CPM_ACTIVEVIEW',
          ]),
        ),
      ),
      searchString: v.string(),
      siteIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      sizeIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      sortField: v.picklist(['ID', 'NAME']),
      sortOrder: v.picklist(['ASCENDING', 'DESCENDING']),
    }),
  ),
  response: PlacementsListResponseSchema,
})

export const putUserprofilesProfileIdPlacementsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: PlacementSchema,
  response: PlacementSchema,
})

export const postUserprofilesProfileIdPlacementsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: PlacementSchema,
  response: PlacementSchema,
})

export const patchUserprofilesProfileIdPlacementsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    id: v.string(),
  }),
  json: PlacementSchema,
  response: PlacementSchema,
})

export const postUserprofilesProfileIdPlacementsGeneratetagsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      campaignId: v.string(),
      placementIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      tagFormats: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
    }),
  ),
  response: PlacementsGenerateTagsResponseSchema,
})

export const getUserprofilesProfileIdPlacementsIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: PlacementSchema,
})

export const getUserprofilesProfileIdPlatformTypesHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: PlatformTypesListResponseSchema,
})

export const getUserprofilesProfileIdPlatformTypesIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: PlatformTypeSchema,
})

export const getUserprofilesProfileIdPostalCodesHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: PostalCodesListResponseSchema,
})

export const getUserprofilesProfileIdPostalCodesCodeHandler = defineHandler({
  param: v.object({ profileId: v.string(), code: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: PostalCodeSchema,
})

export const getUserprofilesProfileIdProjectsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      advertiserIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      pageToken: v.string(),
      searchString: v.string(),
      sortField: v.picklist(['ID', 'NAME']),
      sortOrder: v.picklist(['ASCENDING', 'DESCENDING']),
    }),
  ),
  response: ProjectsListResponseSchema,
})

export const getUserprofilesProfileIdProjectsIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ProjectSchema,
})

export const getUserprofilesProfileIdProjectsProjectIdInventoryItemsHandler = defineHandler({
  param: v.object({ profileId: v.string(), projectId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      inPlan: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      orderId: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      pageToken: v.string(),
      siteId: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      sortField: v.picklist(['ID', 'NAME']),
      sortOrder: v.picklist(['ASCENDING', 'DESCENDING']),
      type: v.picklist(['PLANNING_PLACEMENT_TYPE_REGULAR', 'PLANNING_PLACEMENT_TYPE_CREDIT']),
    }),
  ),
  response: InventoryItemsListResponseSchema,
})

export const getUserprofilesProfileIdProjectsProjectIdInventoryItemsIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), projectId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: InventoryItemSchema,
})

export const getUserprofilesProfileIdProjectsProjectIdOrderDocumentsHandler = defineHandler({
  param: v.object({ profileId: v.string(), projectId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      approved: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      orderId: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      pageToken: v.string(),
      searchString: v.string(),
      siteId: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      sortField: v.picklist(['ID', 'NAME']),
      sortOrder: v.picklist(['ASCENDING', 'DESCENDING']),
    }),
  ),
  response: OrderDocumentsListResponseSchema,
})

export const getUserprofilesProfileIdProjectsProjectIdOrderDocumentsIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), projectId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: OrderDocumentSchema,
})

export const getUserprofilesProfileIdProjectsProjectIdOrdersHandler = defineHandler({
  param: v.object({ profileId: v.string(), projectId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      pageToken: v.string(),
      searchString: v.string(),
      siteId: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      sortField: v.picklist(['ID', 'NAME']),
      sortOrder: v.picklist(['ASCENDING', 'DESCENDING']),
    }),
  ),
  response: OrdersListResponseSchema,
})

export const getUserprofilesProfileIdProjectsProjectIdOrdersIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), projectId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: OrderSchema,
})

export const getUserprofilesProfileIdRegionsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: RegionsListResponseSchema,
})

export const putUserprofilesProfileIdRemarketingListSharesHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: RemarketingListShareSchema,
  response: RemarketingListShareSchema,
})

export const patchUserprofilesProfileIdRemarketingListSharesHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    id: v.string(),
  }),
  json: RemarketingListShareSchema,
  response: RemarketingListShareSchema,
})

export const getUserprofilesProfileIdRemarketingListSharesRemarketingListIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), remarketingListId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: RemarketingListShareSchema,
})

export const getUserprofilesProfileIdRemarketingListsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    advertiserId: v.string(),
    active: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    floodlightActivityId: v.optional(v.string()),
    maxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
    ),
    name: v.optional(v.string()),
    pageToken: v.optional(v.string()),
    sortField: v.optional(v.picklist(['ID', 'NAME'])),
    sortOrder: v.optional(v.picklist(['ASCENDING', 'DESCENDING'])),
  }),
  response: RemarketingListsListResponseSchema,
})

export const putUserprofilesProfileIdRemarketingListsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: RemarketingListSchema,
  response: RemarketingListSchema,
})

export const postUserprofilesProfileIdRemarketingListsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: RemarketingListSchema,
  response: RemarketingListSchema,
})

export const patchUserprofilesProfileIdRemarketingListsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    id: v.string(),
  }),
  json: RemarketingListSchema,
  response: RemarketingListSchema,
})

export const getUserprofilesProfileIdRemarketingListsIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: RemarketingListSchema,
})

export const getUserprofilesProfileIdReportsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 10 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(10),
      ),
      pageToken: v.string(),
      scope: v.picklist(['ALL', 'MINE']),
      sortField: v.picklist(['ID', 'LAST_MODIFIED_TIME', 'NAME']),
      sortOrder: v.picklist(['ASCENDING', 'DESCENDING']),
    }),
  ),
  response: ReportListSchema,
})

export const postUserprofilesProfileIdReportsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ReportSchema,
  response: ReportSchema,
})

export const postUserprofilesProfileIdReportsCompatiblefieldsQueryHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ReportSchema,
  response: CompatibleFieldsSchema,
})

export const getUserprofilesProfileIdReportsReportIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), reportId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ReportSchema,
})

export const putUserprofilesProfileIdReportsReportIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), reportId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ReportSchema,
  response: ReportSchema,
})

export const deleteUserprofilesProfileIdReportsReportIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), reportId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
})

export const patchUserprofilesProfileIdReportsReportIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), reportId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ReportSchema,
  response: ReportSchema,
})

export const getUserprofilesProfileIdReportsReportIdFilesHandler = defineHandler({
  param: v.object({ profileId: v.string(), reportId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 10 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(10),
      ),
      pageToken: v.string(),
      sortField: v.picklist(['ID', 'LAST_MODIFIED_TIME']),
      sortOrder: v.picklist(['ASCENDING', 'DESCENDING']),
    }),
  ),
  response: FileListSchema,
})

export const getUserprofilesProfileIdReportsReportIdFilesFileIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), reportId: v.string(), fileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: FileSchema,
})

export const postUserprofilesProfileIdReportsReportIdRunHandler = defineHandler({
  param: v.object({ profileId: v.string(), reportId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      synchronous: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: FileSchema,
})

export const getUserprofilesProfileIdSitesHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      acceptsInStreamVideoPlacements: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      acceptsInterstitialPlacements: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      acceptsPublisherPaidPlacements: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      adWordsSite: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      approved: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      campaignIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      directorySiteIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      pageToken: v.string(),
      searchString: v.string(),
      sortField: v.picklist(['ID', 'NAME']),
      sortOrder: v.picklist(['ASCENDING', 'DESCENDING']),
      subaccountId: v.string(),
      unmappedSite: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: SitesListResponseSchema,
})

export const putUserprofilesProfileIdSitesHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SiteSchema,
  response: SiteSchema,
})

export const postUserprofilesProfileIdSitesHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SiteSchema,
  response: SiteSchema,
})

export const patchUserprofilesProfileIdSitesHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    id: v.string(),
  }),
  json: SiteSchema,
  response: SiteSchema,
})

export const getUserprofilesProfileIdSitesIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: SiteSchema,
})

export const getUserprofilesProfileIdSizesHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      height: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 32767 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(32767),
      ),
      iabStandard: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      width: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 32767 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(32767),
      ),
    }),
  ),
  response: SizesListResponseSchema,
})

export const postUserprofilesProfileIdSizesHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SizeSchema,
  response: SizeSchema,
})

export const getUserprofilesProfileIdSizesIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: SizeSchema,
})

export const getUserprofilesProfileIdSubaccountsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      pageToken: v.string(),
      searchString: v.string(),
      sortField: v.picklist(['ID', 'NAME']),
      sortOrder: v.picklist(['ASCENDING', 'DESCENDING']),
    }),
  ),
  response: SubaccountsListResponseSchema,
})

export const putUserprofilesProfileIdSubaccountsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SubaccountSchema,
  response: SubaccountSchema,
})

export const postUserprofilesProfileIdSubaccountsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SubaccountSchema,
  response: SubaccountSchema,
})

export const patchUserprofilesProfileIdSubaccountsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    id: v.string(),
  }),
  json: SubaccountSchema,
  response: SubaccountSchema,
})

export const getUserprofilesProfileIdSubaccountsIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: SubaccountSchema,
})

export const getUserprofilesProfileIdTargetableRemarketingListsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    advertiserId: v.string(),
    active: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    maxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
    ),
    name: v.optional(v.string()),
    pageToken: v.optional(v.string()),
    sortField: v.optional(v.picklist(['ID', 'NAME'])),
    sortOrder: v.optional(v.picklist(['ASCENDING', 'DESCENDING'])),
  }),
  response: TargetableRemarketingListsListResponseSchema,
})

export const getUserprofilesProfileIdTargetableRemarketingListsIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: TargetableRemarketingListSchema,
})

export const getUserprofilesProfileIdTargetingTemplatesHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      advertiserId: v.string(),
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      pageToken: v.string(),
      searchString: v.string(),
      sortField: v.picklist(['ID', 'NAME']),
      sortOrder: v.picklist(['ASCENDING', 'DESCENDING']),
    }),
  ),
  response: TargetingTemplatesListResponseSchema,
})

export const putUserprofilesProfileIdTargetingTemplatesHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: TargetingTemplateSchema,
  response: TargetingTemplateSchema,
})

export const postUserprofilesProfileIdTargetingTemplatesHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: TargetingTemplateSchema,
  response: TargetingTemplateSchema,
})

export const patchUserprofilesProfileIdTargetingTemplatesHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    id: v.string(),
  }),
  json: TargetingTemplateSchema,
  response: TargetingTemplateSchema,
})

export const getUserprofilesProfileIdTargetingTemplatesIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: TargetingTemplateSchema,
})

export const getUserprofilesProfileIdUserRolePermissionGroupsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: UserRolePermissionGroupsListResponseSchema,
})

export const getUserprofilesProfileIdUserRolePermissionGroupsIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: UserRolePermissionGroupSchema,
})

export const getUserprofilesProfileIdUserRolePermissionsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: UserRolePermissionsListResponseSchema,
})

export const getUserprofilesProfileIdUserRolePermissionsIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: UserRolePermissionSchema,
})

export const getUserprofilesProfileIdUserRolesHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      accountUserRoleOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      pageToken: v.string(),
      searchString: v.string(),
      sortField: v.picklist(['ID', 'NAME']),
      sortOrder: v.picklist(['ASCENDING', 'DESCENDING']),
      subaccountId: v.string(),
    }),
  ),
  response: UserRolesListResponseSchema,
})

export const putUserprofilesProfileIdUserRolesHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: UserRoleSchema,
  response: UserRoleSchema,
})

export const postUserprofilesProfileIdUserRolesHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: UserRoleSchema,
  response: UserRoleSchema,
})

export const patchUserprofilesProfileIdUserRolesHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    id: v.string(),
  }),
  json: UserRoleSchema,
  response: UserRoleSchema,
})

export const getUserprofilesProfileIdUserRolesIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: UserRoleSchema,
})

export const deleteUserprofilesProfileIdUserRolesIdHandler = defineHandler({
  param: v.object({ profileId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
})

export const getUserprofilesProfileIdVideoFormatsHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: VideoFormatsListResponseSchema,
})

export const getUserprofilesProfileIdVideoFormatsIdHandler = defineHandler({
  param: v.object({
    profileId: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: VideoFormatSchema,
})
