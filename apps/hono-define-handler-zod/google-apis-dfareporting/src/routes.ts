import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const LookbackConfigurationSchema = z
  .object({
    clickDuration: z
      .int32()
      .meta({
        description:
          'Lookback window, in days, from the last time a given user clicked on one of your ads. If you enter 0, clicks will not be considered as triggering events for floodlight tracking. If you leave this field blank, the default value for your account will be used. Acceptable values are 0 to 90, inclusive.',
      })
      .exactOptional(),
    postImpressionActivitiesDuration: z
      .int32()
      .meta({
        description:
          'Lookback window, in days, from the last time a given user viewed one of your ads. If you enter 0, impressions will not be considered as triggering events for floodlight tracking. If you leave this field blank, the default value for your account will be used. Acceptable values are 0 to 90, inclusive.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Lookback configuration settings.' })

export type LookbackConfiguration = z.infer<typeof LookbackConfigurationSchema>

export const ReportsConfigurationSchema = z
  .object({
    exposureToConversionEnabled: z
      .boolean()
      .meta({
        description:
          'Whether the exposure to conversion report is enabled. This report shows detailed pathway information on up to 10 of the most recent ad exposures seen by a user before converting.',
      })
      .exactOptional(),
    lookbackConfiguration: LookbackConfigurationSchema.meta({
      description: 'Default lookback windows for new advertisers in this account.',
    }).exactOptional(),
    reportGenerationTimeZoneId: z
      .string()
      .meta({
        description:
          'Report generation time zone ID of this account. This is a required field that can only be changed by a superuser. Acceptable values are: - "1" for "America/New_York" - "2" for "Europe/London" - "3" for "Europe/Paris" - "4" for "Africa/Johannesburg" - "5" for "Asia/Jerusalem" - "6" for "Asia/Shanghai" - "7" for "Asia/Hong_Kong" - "8" for "Asia/Tokyo" - "9" for "Australia/Sydney" - "10" for "Asia/Dubai" - "11" for "America/Los_Angeles" - "12" for "Pacific/Auckland" - "13" for "America/Sao_Paulo" - "16" for "America/Asuncion" - "17" for "America/Chicago" - "18" for "America/Denver" - "19" for "America/St_Johns" - "20" for "Asia/Dhaka" - "21" for "Asia/Jakarta" - "22" for "Asia/Kabul" - "23" for "Asia/Karachi" - "24" for "Asia/Calcutta" - "25" for "Asia/Pyongyang" - "26" for "Asia/Rangoon" - "27" for "Atlantic/Cape_Verde" - "28" for "Atlantic/South_Georgia" - "29" for "Australia/Adelaide" - "30" for "Australia/Lord_Howe" - "31" for "Europe/Moscow" - "32" for "Pacific/Kiritimati" - "35" for "Pacific/Norfolk" - "36" for "Pacific/Tongatapu" ',
      })
      .exactOptional(),
  })
  .meta({ description: 'Reporting Configuration' })

export type ReportsConfiguration = z.infer<typeof ReportsConfigurationSchema>

export const AccountSchema = z
  .object({
    accountPermissionIds: z
      .array(z.string())
      .meta({ description: 'Account permissions assigned to this account.' })
      .exactOptional(),
    accountProfile: z
      .enum(['ACCOUNT_PROFILE_BASIC', 'ACCOUNT_PROFILE_STANDARD'])
      .meta({
        description: 'Profile for this account. This is a read-only field that can be left blank.',
      })
      .exactOptional(),
    active: z.boolean().meta({ description: 'Whether this account is active.' }).exactOptional(),
    activeAdsLimitTier: z
      .enum([
        'ACTIVE_ADS_TIER_40K',
        'ACTIVE_ADS_TIER_75K',
        'ACTIVE_ADS_TIER_100K',
        'ACTIVE_ADS_TIER_200K',
        'ACTIVE_ADS_TIER_300K',
        'ACTIVE_ADS_TIER_500K',
        'ACTIVE_ADS_TIER_750K',
        'ACTIVE_ADS_TIER_1M',
      ])
      .meta({ description: 'Maximum number of active ads allowed for this account.' })
      .exactOptional(),
    activeViewOptOut: z
      .boolean()
      .meta({
        description:
          'Whether to serve creatives with Active View tags. If disabled, viewability data will not be available for any impressions.',
      })
      .exactOptional(),
    availablePermissionIds: z
      .array(z.string())
      .meta({ description: 'User role permissions available to the user roles of this account.' })
      .exactOptional(),
    countryId: z
      .string()
      .meta({ description: 'ID of the country associated with this account.' })
      .exactOptional(),
    currencyId: z
      .string()
      .meta({
        description:
          'ID of currency associated with this account. This is a required field. Acceptable values are: - "1" for USD - "2" for GBP - "3" for ESP - "4" for SEK - "5" for CAD - "6" for JPY - "7" for DEM - "8" for AUD - "9" for FRF - "10" for ITL - "11" for DKK - "12" for NOK - "13" for FIM - "14" for ZAR - "15" for IEP - "16" for NLG - "17" for EUR - "18" for KRW - "19" for TWD - "20" for SGD - "21" for CNY - "22" for HKD - "23" for NZD - "24" for MYR - "25" for BRL - "26" for PTE - "28" for CLP - "29" for TRY - "30" for ARS - "31" for PEN - "32" for ILS - "33" for CHF - "34" for VEF - "35" for COP - "36" for GTQ - "37" for PLN - "39" for INR - "40" for THB - "41" for IDR - "42" for CZK - "43" for RON - "44" for HUF - "45" for RUB - "46" for AED - "47" for BGN - "48" for HRK - "49" for MXN - "50" for NGN - "51" for EGP ',
      })
      .exactOptional(),
    defaultCreativeSizeId: z
      .string()
      .meta({ description: 'Default placement dimensions for this account.' })
      .exactOptional(),
    description: z.string().meta({ description: 'Description of this account.' }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'ID of this account. This is a read-only, auto-generated field.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#account".',
      })
      .exactOptional(),
    locale: z
      .string()
      .meta({
        description:
          'Locale of this account. Acceptable values are: - "cs" (Czech) - "de" (German) - "en" (English) - "en-GB" (English United Kingdom) - "es" (Spanish) - "fr" (French) - "it" (Italian) - "ja" (Japanese) - "ko" (Korean) - "pl" (Polish) - "pt-BR" (Portuguese Brazil) - "ru" (Russian) - "sv" (Swedish) - "tr" (Turkish) - "zh-CN" (Chinese Simplified) - "zh-TW" (Chinese Traditional) ',
      })
      .exactOptional(),
    maximumImageSize: z
      .string()
      .meta({
        description:
          'Maximum image size allowed for this account, in kilobytes. Value must be greater than or equal to 1.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of this account. This is a required field, and must be less than 128 characters long and be globally unique.',
      })
      .exactOptional(),
    nielsenOcrEnabled: z
      .boolean()
      .meta({
        description:
          'Whether campaigns created in this account will be enabled for Nielsen OCR reach ratings by default.',
      })
      .exactOptional(),
    reportsConfiguration: ReportsConfigurationSchema.meta({
      description: 'Reporting configuration of this account.',
    }).exactOptional(),
    shareReportsWithTwitter: z
      .boolean()
      .meta({ description: 'Share Path to Conversion reports with Twitter.' })
      .exactOptional(),
    teaserSizeLimit: z
      .string()
      .meta({
        description:
          'File size limit in kilobytes of Rich Media teaser creatives. Acceptable values are 1 to 10240, inclusive.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains properties of a Campaign Manager account.' })

export type Account = z.infer<typeof AccountSchema>

export const AccountActiveAdSummarySchema = z
  .object({
    accountId: z.string().meta({ description: 'ID of the account.' }).exactOptional(),
    activeAds: z
      .string()
      .meta({ description: 'Ads that have been activated for the account' })
      .exactOptional(),
    activeAdsLimitTier: z
      .enum([
        'ACTIVE_ADS_TIER_40K',
        'ACTIVE_ADS_TIER_75K',
        'ACTIVE_ADS_TIER_100K',
        'ACTIVE_ADS_TIER_200K',
        'ACTIVE_ADS_TIER_300K',
        'ACTIVE_ADS_TIER_500K',
        'ACTIVE_ADS_TIER_750K',
        'ACTIVE_ADS_TIER_1M',
      ])
      .meta({ description: 'Maximum number of active ads allowed for the account.' })
      .exactOptional(),
    availableAds: z
      .string()
      .meta({ description: 'Ads that can be activated for the account.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountActiveAdSummary".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Gets a summary of active ads in an account.' })

export type AccountActiveAdSummary = z.infer<typeof AccountActiveAdSummarySchema>

export const AccountPermissionSchema = z
  .object({
    accountProfiles: z
      .array(z.enum(['ACCOUNT_PROFILE_BASIC', 'ACCOUNT_PROFILE_STANDARD']))
      .meta({
        description:
          'Account profiles associated with this account permission. Possible values are: - "ACCOUNT_PROFILE_BASIC" - "ACCOUNT_PROFILE_STANDARD" ',
      })
      .exactOptional(),
    id: z.string().meta({ description: 'ID of this account permission.' }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountPermission".',
      })
      .exactOptional(),
    level: z
      .enum(['USER', 'ADMINISTRATOR'])
      .meta({ description: 'Administrative level required to enable this account permission.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of this account permission.' }).exactOptional(),
    permissionGroupId: z
      .string()
      .meta({ description: 'Permission group of this account permission.' })
      .exactOptional(),
  })
  .meta({
    description:
      'AccountPermissions contains information about a particular account permission. Some features of Campaign Manager require an account permission to be present in the account.',
  })

export type AccountPermission = z.infer<typeof AccountPermissionSchema>

export const AccountPermissionGroupSchema = z
  .object({
    id: z.string().meta({ description: 'ID of this account permission group.' }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountPermissionGroup".',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of this account permission group.' })
      .exactOptional(),
  })
  .meta({
    description:
      'AccountPermissionGroups contains a mapping of permission group IDs to names. A permission group is a grouping of account permissions.',
  })

export type AccountPermissionGroup = z.infer<typeof AccountPermissionGroupSchema>

export const AccountPermissionGroupsListResponseSchema = z
  .object({
    accountPermissionGroups: z
      .array(AccountPermissionGroupSchema)
      .meta({ description: 'Account permission group collection.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountPermissionGroupsListResponse".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Account Permission Group List Response' })

export type AccountPermissionGroupsListResponse = z.infer<
  typeof AccountPermissionGroupsListResponseSchema
>

export const AccountPermissionsListResponseSchema = z
  .object({
    accountPermissions: z
      .array(AccountPermissionSchema)
      .meta({ description: 'Account permission collection.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountPermissionsListResponse".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Account Permission List Response' })

export type AccountPermissionsListResponse = z.infer<typeof AccountPermissionsListResponseSchema>

export const ObjectFilterSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#objectFilter".',
      })
      .exactOptional(),
    objectIds: z
      .array(z.string())
      .meta({
        description:
          'Applicable when status is ASSIGNED. The user has access to objects with these object IDs.',
      })
      .exactOptional(),
    status: z
      .enum(['NONE', 'ASSIGNED', 'ALL'])
      .meta({
        description:
          'Status of the filter. NONE means the user has access to none of the objects. ALL means the user has access to all objects. ASSIGNED means the user has access to the objects with IDs in the objectIds list.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Object Filter.' })

export type ObjectFilter = z.infer<typeof ObjectFilterSchema>

export const AccountUserProfileSchema = z
  .object({
    accountId: z
      .string()
      .meta({
        description:
          'Account ID of the user profile. This is a read-only field that can be left blank.',
      })
      .exactOptional(),
    active: z
      .boolean()
      .meta({
        description:
          'Whether this user profile is active. This defaults to false, and must be set true on insert for the user profile to be usable.',
      })
      .exactOptional(),
    advertiserFilter: ObjectFilterSchema.meta({
      description: 'Filter that describes which advertisers are visible to the user profile.',
    }).exactOptional(),
    campaignFilter: ObjectFilterSchema.meta({
      description: 'Filter that describes which campaigns are visible to the user profile.',
    }).exactOptional(),
    comments: z.string().meta({ description: 'Comments for this user profile.' }).exactOptional(),
    email: z
      .string()
      .meta({
        description:
          'Email of the user profile. The email addresss must be linked to a Google Account. This field is required on insertion and is read-only after insertion.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'ID of the user profile. This is a read-only, auto-generated field.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountUserProfile".',
      })
      .exactOptional(),
    locale: z
      .string()
      .meta({
        description:
          'Locale of the user profile. This is a required field. Acceptable values are: - "cs" (Czech) - "de" (German) - "en" (English) - "en-GB" (English United Kingdom) - "es" (Spanish) - "fr" (French) - "it" (Italian) - "ja" (Japanese) - "ko" (Korean) - "pl" (Polish) - "pt-BR" (Portuguese Brazil) - "ru" (Russian) - "sv" (Swedish) - "tr" (Turkish) - "zh-CN" (Chinese Simplified) - "zh-TW" (Chinese Traditional) ',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of the user profile. This is a required field. Must be less than 64 characters long, must be globally unique, and cannot contain whitespace or any of the following characters: "&;<>"#%,".',
      })
      .exactOptional(),
    siteFilter: ObjectFilterSchema.meta({
      description: 'Filter that describes which sites are visible to the user profile.',
    }).exactOptional(),
    subaccountId: z
      .string()
      .meta({
        description:
          'Subaccount ID of the user profile. This is a read-only field that can be left blank.',
      })
      .exactOptional(),
    traffickerType: z
      .enum(['INTERNAL_NON_TRAFFICKER', 'INTERNAL_TRAFFICKER', 'EXTERNAL_TRAFFICKER'])
      .meta({ description: 'Trafficker type of this user profile. This is a read-only field.' })
      .exactOptional(),
    userAccessType: z
      .enum(['NORMAL_USER', 'SUPER_USER', 'INTERNAL_ADMINISTRATOR', 'READ_ONLY_SUPER_USER'])
      .meta({
        description:
          'User type of the user profile. This is a read-only field that can be left blank.',
      })
      .exactOptional(),
    userRoleFilter: ObjectFilterSchema.meta({
      description: 'Filter that describes which user roles are visible to the user profile.',
    }).exactOptional(),
    userRoleId: z
      .string()
      .meta({ description: 'User role ID of the user profile. This is a required field.' })
      .exactOptional(),
  })
  .meta({
    description:
      'AccountUserProfiles contains properties of a Campaign Manager user profile. This resource is specifically for managing user profiles, whereas UserProfiles is for accessing the API.',
  })

export type AccountUserProfile = z.infer<typeof AccountUserProfileSchema>

export const AccountUserProfilesListResponseSchema = z
  .object({
    accountUserProfiles: z
      .array(AccountUserProfileSchema)
      .meta({ description: 'Account user profile collection.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountUserProfilesListResponse".',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Pagination token to be used for the next list operation.' })
      .exactOptional(),
  })
  .meta({ description: 'Account User Profile List Response' })

export type AccountUserProfilesListResponse = z.infer<typeof AccountUserProfilesListResponseSchema>

export const AccountsListResponseSchema = z
  .object({
    accounts: z.array(AccountSchema).meta({ description: 'Account collection.' }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountsListResponse".',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Pagination token to be used for the next list operation.' })
      .exactOptional(),
  })
  .meta({ description: 'Account List Response' })

export type AccountsListResponse = z.infer<typeof AccountsListResponseSchema>

export const DimensionValueSchema = z
  .object({
    dimensionName: z.string().meta({ description: 'The name of the dimension.' }).exactOptional(),
    etag: z
      .string()
      .meta({ description: 'The eTag of this response for caching purposes.' })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The ID associated with the value if available.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description: 'The kind of resource this is, in this case dfareporting#dimensionValue.',
      })
      .exactOptional(),
    matchType: z
      .enum(['EXACT', 'BEGINS_WITH', 'CONTAINS', 'WILDCARD_EXPRESSION'])
      .meta({
        description:
          "Determines how the 'value' field is matched when filtering. If not specified, defaults to EXACT. If set to WILDCARD_EXPRESSION, '*' is allowed as a placeholder for variable length character sequences, and it can be escaped with a backslash. Note, only paid search dimensions ('dfa:paidSearch*') allow a matchType other than EXACT.",
      })
      .exactOptional(),
    value: z.string().meta({ description: 'The value of the dimension.' }).exactOptional(),
  })
  .meta({ description: 'Represents a DimensionValue resource.' })

export type DimensionValue = z.infer<typeof DimensionValueSchema>

export const ActivitiesSchema = z
  .object({
    filters: z
      .array(DimensionValueSchema)
      .meta({
        description:
          'List of activity filters. The dimension values need to be all either of type "dfa:activity" or "dfa:activityGroup".',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({ description: 'The kind of resource this is, in this case dfareporting#activities.' })
      .exactOptional(),
    metricNames: z
      .array(z.string())
      .meta({ description: 'List of names of floodlight activity metrics.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents an activity group.' })

export type Activities = z.infer<typeof ActivitiesSchema>

export const ClickThroughUrlSchema = z
  .object({
    computedClickThroughUrl: z
      .string()
      .meta({
        description:
          "Read-only convenience field representing the actual URL that will be used for this click-through. The URL is computed as follows: - If defaultLandingPage is enabled then the campaign's default landing page URL is assigned to this field. - If defaultLandingPage is not enabled and a landingPageId is specified then that landing page's URL is assigned to this field. - If neither of the above cases apply, then the customClickThroughUrl is assigned to this field. ",
      })
      .exactOptional(),
    customClickThroughUrl: z
      .string()
      .meta({
        description:
          'Custom click-through URL. Applicable if the defaultLandingPage field is set to false and the landingPageId field is left unset.',
      })
      .exactOptional(),
    defaultLandingPage: z
      .boolean()
      .meta({ description: 'Whether the campaign default landing page is used.' })
      .exactOptional(),
    landingPageId: z
      .string()
      .meta({
        description:
          'ID of the landing page for the click-through URL. Applicable if the defaultLandingPage field is set to false.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Click-through URL' })

export type ClickThroughUrl = z.infer<typeof ClickThroughUrlSchema>

export const ClickThroughUrlSuffixPropertiesSchema = z
  .object({
    clickThroughUrlSuffix: z
      .string()
      .meta({
        description:
          "Click-through URL suffix to apply to all ads in this entity's scope. Must be less than 128 characters long.",
      })
      .exactOptional(),
    overrideInheritedSuffix: z
      .boolean()
      .meta({
        description:
          'Whether this entity should override the inherited click-through URL suffix with its own defined value.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Click Through URL Suffix settings.' })

export type ClickThroughUrlSuffixProperties = z.infer<typeof ClickThroughUrlSuffixPropertiesSchema>

export const LastModifiedInfoSchema = z
  .object({
    time: z
      .string()
      .meta({ description: 'Timestamp of the last change in milliseconds since epoch.' })
      .exactOptional(),
  })
  .meta({ description: 'Modification timestamp.' })

export type LastModifiedInfo = z.infer<typeof LastModifiedInfoSchema>

export const CreativeGroupAssignmentSchema = z
  .object({
    creativeGroupId: z
      .string()
      .meta({ description: 'ID of the creative group to be assigned.' })
      .exactOptional(),
    creativeGroupNumber: z
      .enum(['CREATIVE_GROUP_ONE', 'CREATIVE_GROUP_TWO'])
      .meta({ description: 'Creative group number of the creative group assignment.' })
      .exactOptional(),
  })
  .meta({ description: 'Creative Group Assignment.' })

export type CreativeGroupAssignment = z.infer<typeof CreativeGroupAssignmentSchema>

export const CompanionClickThroughOverrideSchema = z
  .object({
    clickThroughUrl: ClickThroughUrlSchema.meta({
      description: 'Click-through URL of this companion click-through override.',
    }).exactOptional(),
    creativeId: z
      .string()
      .meta({ description: 'ID of the creative for this companion click-through override.' })
      .exactOptional(),
  })
  .meta({ description: 'Companion Click-through override.' })

export type CompanionClickThroughOverride = z.infer<typeof CompanionClickThroughOverrideSchema>

export const RichMediaExitOverrideSchema = z
  .object({
    clickThroughUrl: ClickThroughUrlSchema.meta({
      description:
        'Click-through URL of this rich media exit override. Applicable if the enabled field is set to true.',
    }).exactOptional(),
    enabled: z
      .boolean()
      .meta({
        description:
          'Whether to use the clickThroughUrl. If false, the creative-level exit will be used.',
      })
      .exactOptional(),
    exitId: z
      .string()
      .meta({ description: 'ID for the override to refer to a specific exit in the creative.' })
      .exactOptional(),
  })
  .meta({ description: 'Rich Media Exit Override.' })

export type RichMediaExitOverride = z.infer<typeof RichMediaExitOverrideSchema>

export const CreativeAssignmentSchema = z
  .object({
    active: z
      .boolean()
      .meta({
        description:
          "Whether this creative assignment is active. When true, the creative will be included in the ad's rotation.",
      })
      .exactOptional(),
    applyEventTags: z
      .boolean()
      .meta({
        description:
          'Whether applicable event tags should fire when this creative assignment is rendered. If this value is unset when the ad is inserted or updated, it will default to true for all creative types EXCEPT for INTERNAL_REDIRECT, INTERSTITIAL_INTERNAL_REDIRECT, and INSTREAM_VIDEO.',
      })
      .exactOptional(),
    clickThroughUrl: ClickThroughUrlSchema.meta({
      description: 'Click-through URL of the creative assignment.',
    }).exactOptional(),
    companionCreativeOverrides: z
      .array(CompanionClickThroughOverrideSchema)
      .meta({
        description:
          'Companion creative overrides for this creative assignment. Applicable to video ads.',
      })
      .exactOptional(),
    creativeGroupAssignments: z
      .array(CreativeGroupAssignmentSchema)
      .meta({
        description:
          'Creative group assignments for this creative assignment. Only one assignment per creative group number is allowed for a maximum of two assignments.',
      })
      .exactOptional(),
    creativeId: z
      .string()
      .meta({ description: 'ID of the creative to be assigned. This is a required field.' })
      .exactOptional(),
    creativeIdDimensionValue: DimensionValueSchema.meta({
      description:
        'Dimension value for the ID of the creative. This is a read-only, auto-generated field.',
    }).exactOptional(),
    endTime: z.iso.datetime({ offset: true }).exactOptional(),
    richMediaExitOverrides: z
      .array(RichMediaExitOverrideSchema)
      .meta({
        description:
          'Rich media exit overrides for this creative assignment. Applicable when the creative type is any of the following: - DISPLAY - RICH_MEDIA_INPAGE - RICH_MEDIA_INPAGE_FLOATING - RICH_MEDIA_IM_EXPAND - RICH_MEDIA_EXPANDING - RICH_MEDIA_INTERSTITIAL_FLOAT - RICH_MEDIA_MOBILE_IN_APP - RICH_MEDIA_MULTI_FLOATING - RICH_MEDIA_PEEL_DOWN - VPAID_LINEAR - VPAID_NON_LINEAR ',
      })
      .exactOptional(),
    sequence: z
      .int32()
      .meta({
        description:
          'Sequence number of the creative assignment, applicable when the rotation type is CREATIVE_ROTATION_TYPE_SEQUENTIAL. Acceptable values are 1 to 65535, inclusive.',
      })
      .exactOptional(),
    sslCompliant: z
      .boolean()
      .meta({
        description:
          'Whether the creative to be assigned is SSL-compliant. This is a read-only field that is auto-generated when the ad is inserted or updated.',
      })
      .exactOptional(),
    startTime: z.iso.datetime({ offset: true }).exactOptional(),
    weight: z
      .int32()
      .meta({
        description:
          'Weight of the creative assignment, applicable when the rotation type is CREATIVE_ROTATION_TYPE_RANDOM. Value must be greater than or equal to 1.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Creative Assignment.' })

export type CreativeAssignment = z.infer<typeof CreativeAssignmentSchema>

export const CreativeRotationSchema = z
  .object({
    creativeAssignments: z
      .array(CreativeAssignmentSchema)
      .meta({ description: 'Creative assignments in this creative rotation.' })
      .exactOptional(),
    creativeOptimizationConfigurationId: z
      .string()
      .meta({
        description:
          "Creative optimization configuration that is used by this ad. It should refer to one of the existing optimization configurations in the ad's campaign. If it is unset or set to 0, then the campaign's default optimization configuration will be used for this ad.",
      })
      .exactOptional(),
    type: z
      .enum(['CREATIVE_ROTATION_TYPE_SEQUENTIAL', 'CREATIVE_ROTATION_TYPE_RANDOM'])
      .meta({
        description:
          'Type of creative rotation. Can be used to specify whether to use sequential or random rotation.',
      })
      .exactOptional(),
    weightCalculationStrategy: z
      .enum([
        'WEIGHT_STRATEGY_EQUAL',
        'WEIGHT_STRATEGY_CUSTOM',
        'WEIGHT_STRATEGY_HIGHEST_CTR',
        'WEIGHT_STRATEGY_OPTIMIZED',
      ])
      .meta({
        description: 'Strategy for calculating weights. Used with CREATIVE_ROTATION_TYPE_RANDOM.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Creative Rotation.' })

export type CreativeRotation = z.infer<typeof CreativeRotationSchema>

export const DayPartTargetingSchema = z
  .object({
    daysOfWeek: z
      .array(z.enum(['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY']))
      .meta({
        description:
          'Days of the week when the ad will serve. Acceptable values are: - "SUNDAY" - "MONDAY" - "TUESDAY" - "WEDNESDAY" - "THURSDAY" - "FRIDAY" - "SATURDAY" ',
      })
      .exactOptional(),
    hoursOfDay: z
      .array(z.int32())
      .meta({
        description:
          'Hours of the day when the ad will serve, where 0 is midnight to 1 AM and 23 is 11 PM to midnight. Can be specified with days of week, in which case the ad would serve during these hours on the specified days. For example if Monday, Wednesday, Friday are the days of week specified and 9-10am, 3-5pm (hours 9, 15, and 16) is specified, the ad would serve Monday, Wednesdays, and Fridays at 9-10am and 3-5pm. Acceptable values are 0 to 23, inclusive.',
      })
      .exactOptional(),
    userLocalTime: z
      .boolean()
      .meta({
        description:
          "Whether or not to use the user's local time. If false, the America/New York time zone applies.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Day Part Targeting.' })

export type DayPartTargeting = z.infer<typeof DayPartTargetingSchema>

export const DefaultClickThroughEventTagPropertiesSchema = z
  .object({
    defaultClickThroughEventTagId: z
      .string()
      .meta({
        description:
          "ID of the click-through event tag to apply to all ads in this entity's scope.",
      })
      .exactOptional(),
    overrideInheritedEventTag: z
      .boolean()
      .meta({
        description:
          'Whether this entity should override the inherited default click-through event tag with its own defined value.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Properties of inheriting and overriding the default click-through event tag. A campaign may override the event tag defined at the advertiser level, and an ad may also override the campaign's setting further.",
  })

export type DefaultClickThroughEventTagProperties = z.infer<
  typeof DefaultClickThroughEventTagPropertiesSchema
>

export const FrequencyCapSchema = z
  .object({
    duration: z
      .string()
      .meta({
        description:
          'Duration of time, in seconds, for this frequency cap. The maximum duration is 90 days. Acceptable values are 1 to 7776000, inclusive.',
      })
      .exactOptional(),
    impressions: z
      .string()
      .meta({
        description:
          'Number of times an individual user can be served the ad within the specified duration. Acceptable values are 1 to 15, inclusive.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Frequency Cap.' })

export type FrequencyCap = z.infer<typeof FrequencyCapSchema>

export const DeliveryScheduleSchema = z
  .object({
    frequencyCap: FrequencyCapSchema.meta({
      description:
        'Limit on the number of times an individual user can be served the ad within a specified period of time.',
    }).exactOptional(),
    hardCutoff: z
      .boolean()
      .meta({
        description:
          'Whether or not hard cutoff is enabled. If true, the ad will not serve after the end date and time. Otherwise the ad will continue to be served until it has reached its delivery goals.',
      })
      .exactOptional(),
    impressionRatio: z
      .string()
      .meta({
        description:
          'Impression ratio for this ad. This ratio determines how often each ad is served relative to the others. For example, if ad A has an impression ratio of 1 and ad B has an impression ratio of 3, then Campaign Manager will serve ad B three times as often as ad A. Acceptable values are 1 to 10, inclusive.',
      })
      .exactOptional(),
    priority: z
      .enum([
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
      ])
      .meta({
        description:
          'Serving priority of an ad, with respect to other ads. The lower the priority number, the greater the priority with which it is served.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Delivery Schedule.' })

export type DeliverySchedule = z.infer<typeof DeliveryScheduleSchema>

export const EventTagOverrideSchema = z
  .object({
    enabled: z.boolean().meta({ description: 'Whether this override is enabled.' }).exactOptional(),
    id: z
      .string()
      .meta({
        description: 'ID of this event tag override. This is a read-only, auto-generated field.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Event tag override information.' })

export type EventTagOverride = z.infer<typeof EventTagOverrideSchema>

export const CitySchema = z
  .object({
    countryCode: z
      .string()
      .meta({ description: 'Country code of the country to which this city belongs.' })
      .exactOptional(),
    countryDartId: z
      .string()
      .meta({ description: 'DART ID of the country to which this city belongs.' })
      .exactOptional(),
    dartId: z
      .string()
      .meta({
        description:
          'DART ID of this city. This is the ID used for targeting and generating reports.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#city".',
      })
      .exactOptional(),
    metroCode: z
      .string()
      .meta({
        description: 'Metro region code of the metro region (DMA) to which this city belongs.',
      })
      .exactOptional(),
    metroDmaId: z
      .string()
      .meta({ description: 'ID of the metro region (DMA) to which this city belongs.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of this city.' }).exactOptional(),
    regionCode: z
      .string()
      .meta({ description: 'Region code of the region to which this city belongs.' })
      .exactOptional(),
    regionDartId: z
      .string()
      .meta({ description: 'DART ID of the region to which this city belongs.' })
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a city that can be targeted by ads.' })

export type City = z.infer<typeof CitySchema>

export const CountrySchema = z
  .object({
    countryCode: z.string().meta({ description: 'Country code.' }).exactOptional(),
    dartId: z
      .string()
      .meta({
        description:
          'DART ID of this country. This is the ID used for targeting and generating reports.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#country".',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of this country.' }).exactOptional(),
    sslEnabled: z
      .boolean()
      .meta({ description: 'Whether ad serving supports secure servers in this country.' })
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a country that can be targeted by ads.' })

export type Country = z.infer<typeof CountrySchema>

export const MetroSchema = z
  .object({
    countryCode: z
      .string()
      .meta({ description: 'Country code of the country to which this metro region belongs.' })
      .exactOptional(),
    countryDartId: z
      .string()
      .meta({ description: 'DART ID of the country to which this metro region belongs.' })
      .exactOptional(),
    dartId: z.string().meta({ description: 'DART ID of this metro region.' }).exactOptional(),
    dmaId: z
      .string()
      .meta({
        description:
          'DMA ID of this metro region. This is the ID used for targeting and generating reports, and is equivalent to metro_code.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#metro".',
      })
      .exactOptional(),
    metroCode: z
      .string()
      .meta({ description: 'Metro code of this metro region. This is equivalent to dma_id.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of this metro region.' }).exactOptional(),
  })
  .meta({ description: 'Contains information about a metro region that can be targeted by ads.' })

export type Metro = z.infer<typeof MetroSchema>

export const PostalCodeSchema = z
  .object({
    code: z
      .string()
      .meta({ description: 'Postal code. This is equivalent to the id field.' })
      .exactOptional(),
    countryCode: z
      .string()
      .meta({ description: 'Country code of the country to which this postal code belongs.' })
      .exactOptional(),
    countryDartId: z
      .string()
      .meta({ description: 'DART ID of the country to which this postal code belongs.' })
      .exactOptional(),
    id: z.string().meta({ description: 'ID of this postal code.' }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#postalCode".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a postal code that can be targeted by ads.' })

export type PostalCode = z.infer<typeof PostalCodeSchema>

export const RegionSchema = z
  .object({
    countryCode: z
      .string()
      .meta({ description: 'Country code of the country to which this region belongs.' })
      .exactOptional(),
    countryDartId: z
      .string()
      .meta({ description: 'DART ID of the country to which this region belongs.' })
      .exactOptional(),
    dartId: z.string().meta({ description: 'DART ID of this region.' }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#region".',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of this region.' }).exactOptional(),
    regionCode: z.string().meta({ description: 'Region code.' }).exactOptional(),
  })
  .meta({ description: 'Contains information about a region that can be targeted by ads.' })

export type Region = z.infer<typeof RegionSchema>

export const GeoTargetingSchema = z
  .object({
    cities: z
      .array(CitySchema)
      .meta({
        description:
          'Cities to be targeted. For each city only dartId is required. The other fields are populated automatically when the ad is inserted or updated. If targeting a city, do not target or exclude the country of the city, and do not target the metro or region of the city.',
      })
      .exactOptional(),
    countries: z
      .array(CountrySchema)
      .meta({
        description:
          'Countries to be targeted or excluded from targeting, depending on the setting of the excludeCountries field. For each country only dartId is required. The other fields are populated automatically when the ad is inserted or updated. If targeting or excluding a country, do not target regions, cities, metros, or postal codes in the same country.',
      })
      .exactOptional(),
    excludeCountries: z
      .boolean()
      .meta({
        description:
          'Whether or not to exclude the countries in the countries field from targeting. If false, the countries field refers to countries which will be targeted by the ad.',
      })
      .exactOptional(),
    metros: z
      .array(MetroSchema)
      .meta({
        description:
          'Metros to be targeted. For each metro only dmaId is required. The other fields are populated automatically when the ad is inserted or updated. If targeting a metro, do not target or exclude the country of the metro.',
      })
      .exactOptional(),
    postalCodes: z
      .array(PostalCodeSchema)
      .meta({
        description:
          'Postal codes to be targeted. For each postal code only id is required. The other fields are populated automatically when the ad is inserted or updated. If targeting a postal code, do not target or exclude the country of the postal code.',
      })
      .exactOptional(),
    regions: z
      .array(RegionSchema)
      .meta({
        description:
          'Regions to be targeted. For each region only dartId is required. The other fields are populated automatically when the ad is inserted or updated. If targeting a region, do not target or exclude the country of the region.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Geographical Targeting.' })

export type GeoTargeting = z.infer<typeof GeoTargetingSchema>

export const KeyValueTargetingExpressionSchema = z
  .object({
    expression: z
      .string()
      .meta({ description: 'Keyword expression being targeted by the ad.' })
      .exactOptional(),
  })
  .meta({ description: 'Key Value Targeting Expression.' })

export type KeyValueTargetingExpression = z.infer<typeof KeyValueTargetingExpressionSchema>

export const LanguageSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'Language ID of this language. This is the ID used for targeting and generating reports.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#language".',
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'Format of language code is an ISO 639 two-letter language code optionally followed by an underscore followed by an ISO 3166 code. Examples are "en" for English or "zh_CN" for Simplified Chinese.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of this language.' }).exactOptional(),
  })
  .meta({ description: 'Contains information about a language that can be targeted by ads.' })

export type Language = z.infer<typeof LanguageSchema>

export const LanguageTargetingSchema = z
  .object({
    languages: z
      .array(LanguageSchema)
      .meta({
        description:
          'Languages that this ad targets. For each language only languageId is required. The other fields are populated automatically when the ad is inserted or updated.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Language Targeting.' })

export type LanguageTargeting = z.infer<typeof LanguageTargetingSchema>

export const PlacementAssignmentSchema = z
  .object({
    active: z
      .boolean()
      .meta({
        description:
          "Whether this placement assignment is active. When true, the placement will be included in the ad's rotation.",
      })
      .exactOptional(),
    placementId: z
      .string()
      .meta({ description: 'ID of the placement to be assigned. This is a required field.' })
      .exactOptional(),
    placementIdDimensionValue: DimensionValueSchema.meta({
      description:
        'Dimension value for the ID of the placement. This is a read-only, auto-generated field.',
    }).exactOptional(),
    sslRequired: z
      .boolean()
      .meta({
        description:
          'Whether the placement to be assigned requires SSL. This is a read-only field that is auto-generated when the ad is inserted or updated.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Placement Assignment.' })

export type PlacementAssignment = z.infer<typeof PlacementAssignmentSchema>

export const ListTargetingExpressionSchema = z
  .object({
    expression: z
      .string()
      .meta({ description: 'Expression describing which lists are being targeted by the ad.' })
      .exactOptional(),
  })
  .meta({ description: 'Remarketing List Targeting Expression.' })

export type ListTargetingExpression = z.infer<typeof ListTargetingExpressionSchema>

export const SizeSchema = z
  .object({
    height: z
      .int32()
      .meta({ description: 'Height of this size. Acceptable values are 0 to 32767, inclusive.' })
      .exactOptional(),
    iab: z
      .boolean()
      .meta({ description: 'IAB standard size. This is a read-only, auto-generated field.' })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'ID of this size. This is a read-only, auto-generated field.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#size".',
      })
      .exactOptional(),
    width: z
      .int32()
      .meta({ description: 'Width of this size. Acceptable values are 0 to 32767, inclusive.' })
      .exactOptional(),
  })
  .meta({
    description: 'Represents the dimensions of ads, placements, creatives, or creative assets.',
  })

export type Size = z.infer<typeof SizeSchema>

export const BrowserSchema = z
  .object({
    browserVersionId: z
      .string()
      .meta({
        description:
          'ID referring to this grouping of browser and version numbers. This is the ID used for targeting.',
      })
      .exactOptional(),
    dartId: z
      .string()
      .meta({
        description: 'DART ID of this browser. This is the ID used when generating reports.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#browser".',
      })
      .exactOptional(),
    majorVersion: z
      .string()
      .meta({
        description:
          "Major version number (leftmost number) of this browser. For example, for Chrome 5.0.376.86 beta, this field should be set to 5. An asterisk (*) may be used to target any version number, and a question mark (?) may be used to target cases where the version number cannot be identified. For example, Chrome *.* targets any version of Chrome: 1.2, 2.5, 3.5, and so on. Chrome 3.* targets Chrome 3.1, 3.5, but not 4.0. Firefox ?.? targets cases where the ad server knows the browser is Firefox but can't tell which version it is.",
      })
      .exactOptional(),
    minorVersion: z
      .string()
      .meta({
        description:
          "Minor version number (number after first dot on left) of this browser. For example, for Chrome 5.0.375.86 beta, this field should be set to 0. An asterisk (*) may be used to target any version number, and a question mark (?) may be used to target cases where the version number cannot be identified. For example, Chrome *.* targets any version of Chrome: 1.2, 2.5, 3.5, and so on. Chrome 3.* targets Chrome 3.1, 3.5, but not 4.0. Firefox ?.? targets cases where the ad server knows the browser is Firefox but can't tell which version it is.",
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of this browser.' }).exactOptional(),
  })
  .meta({ description: 'Contains information about a browser that can be targeted by ads.' })

export type Browser = z.infer<typeof BrowserSchema>

export const ConnectionTypeSchema = z
  .object({
    id: z.string().meta({ description: 'ID of this connection type.' }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#connectionType".',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of this connection type.' }).exactOptional(),
  })
  .meta({
    description:
      'Contains information about an internet connection type that can be targeted by ads. Clients can use the connection type to target mobile vs. broadband users.',
  })

export type ConnectionType = z.infer<typeof ConnectionTypeSchema>

export const MobileCarrierSchema = z
  .object({
    countryCode: z
      .string()
      .meta({ description: 'Country code of the country to which this mobile carrier belongs.' })
      .exactOptional(),
    countryDartId: z
      .string()
      .meta({ description: 'DART ID of the country to which this mobile carrier belongs.' })
      .exactOptional(),
    id: z.string().meta({ description: 'ID of this mobile carrier.' }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#mobileCarrier".',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of this mobile carrier.' }).exactOptional(),
  })
  .meta({ description: 'Contains information about a mobile carrier that can be targeted by ads.' })

export type MobileCarrier = z.infer<typeof MobileCarrierSchema>

export const OperatingSystemSchema = z
  .object({
    dartId: z
      .string()
      .meta({ description: 'DART ID of this operating system. This is the ID used for targeting.' })
      .exactOptional(),
    desktop: z
      .boolean()
      .meta({ description: 'Whether this operating system is for desktop.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#operatingSystem".',
      })
      .exactOptional(),
    mobile: z
      .boolean()
      .meta({ description: 'Whether this operating system is for mobile.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of this operating system.' }).exactOptional(),
  })
  .meta({
    description: 'Contains information about an operating system that can be targeted by ads.',
  })

export type OperatingSystem = z.infer<typeof OperatingSystemSchema>

export const OperatingSystemVersionSchema = z
  .object({
    id: z.string().meta({ description: 'ID of this operating system version.' }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#operatingSystemVersion".',
      })
      .exactOptional(),
    majorVersion: z
      .string()
      .meta({ description: 'Major version (leftmost number) of this operating system version.' })
      .exactOptional(),
    minorVersion: z
      .string()
      .meta({
        description: 'Minor version (number after the first dot) of this operating system version.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of this operating system version.' })
      .exactOptional(),
    operatingSystem: OperatingSystemSchema.meta({
      description: 'Operating system of this operating system version.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Contains information about a particular version of an operating system that can be targeted by ads.',
  })

export type OperatingSystemVersion = z.infer<typeof OperatingSystemVersionSchema>

export const PlatformTypeSchema = z
  .object({
    id: z.string().meta({ description: 'ID of this platform type.' }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#platformType".',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of this platform type.' }).exactOptional(),
  })
  .meta({ description: 'Contains information about a platform type that can be targeted by ads.' })

export type PlatformType = z.infer<typeof PlatformTypeSchema>

export const TechnologyTargetingSchema = z
  .object({
    browsers: z
      .array(BrowserSchema)
      .meta({
        description:
          'Browsers that this ad targets. For each browser either set browserVersionId or dartId along with the version numbers. If both are specified, only browserVersionId will be used. The other fields are populated automatically when the ad is inserted or updated.',
      })
      .exactOptional(),
    connectionTypes: z
      .array(ConnectionTypeSchema)
      .meta({
        description:
          'Connection types that this ad targets. For each connection type only id is required. The other fields are populated automatically when the ad is inserted or updated.',
      })
      .exactOptional(),
    mobileCarriers: z
      .array(MobileCarrierSchema)
      .meta({
        description:
          'Mobile carriers that this ad targets. For each mobile carrier only id is required, and the other fields are populated automatically when the ad is inserted or updated. If targeting a mobile carrier, do not set targeting for any zip codes.',
      })
      .exactOptional(),
    operatingSystemVersions: z
      .array(OperatingSystemVersionSchema)
      .meta({
        description:
          'Operating system versions that this ad targets. To target all versions, use operatingSystems. For each operating system version, only id is required. The other fields are populated automatically when the ad is inserted or updated. If targeting an operating system version, do not set targeting for the corresponding operating system in operatingSystems.',
      })
      .exactOptional(),
    operatingSystems: z
      .array(OperatingSystemSchema)
      .meta({
        description:
          'Operating systems that this ad targets. To target specific versions, use operatingSystemVersions. For each operating system only dartId is required. The other fields are populated automatically when the ad is inserted or updated. If targeting an operating system, do not set targeting for operating system versions for the same operating system.',
      })
      .exactOptional(),
    platformTypes: z
      .array(PlatformTypeSchema)
      .meta({
        description:
          'Platform types that this ad targets. For example, desktop, mobile, or tablet. For each platform type, only id is required, and the other fields are populated automatically when the ad is inserted or updated.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Technology Targeting.' })

export type TechnologyTargeting = z.infer<typeof TechnologyTargetingSchema>

export const AdSchema = z
  .object({
    accountId: z
      .string()
      .meta({
        description: 'Account ID of this ad. This is a read-only field that can be left blank.',
      })
      .exactOptional(),
    active: z
      .boolean()
      .meta({ description: 'Whether this ad is active. When true, archived must be false.' })
      .exactOptional(),
    advertiserId: z
      .string()
      .meta({ description: 'Advertiser ID of this ad. This is a required field on insertion.' })
      .exactOptional(),
    advertiserIdDimensionValue: DimensionValueSchema.meta({
      description:
        'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
    }).exactOptional(),
    archived: z
      .boolean()
      .meta({ description: 'Whether this ad is archived. When true, active must be false.' })
      .exactOptional(),
    audienceSegmentId: z
      .string()
      .meta({
        description:
          'Audience segment ID that is being targeted for this ad. Applicable when type is AD_SERVING_STANDARD_AD.',
      })
      .exactOptional(),
    campaignId: z
      .string()
      .meta({ description: 'Campaign ID of this ad. This is a required field on insertion.' })
      .exactOptional(),
    campaignIdDimensionValue: DimensionValueSchema.meta({
      description:
        'Dimension value for the ID of the campaign. This is a read-only, auto-generated field.',
    }).exactOptional(),
    clickThroughUrl: ClickThroughUrlSchema.meta({
      description:
        'Click-through URL for this ad. This is a required field on insertion. Applicable when type is AD_SERVING_CLICK_TRACKER.',
    }).exactOptional(),
    clickThroughUrlSuffixProperties: ClickThroughUrlSuffixPropertiesSchema.meta({
      description:
        'Click-through URL suffix properties for this ad. Applies to the URL in the ad or (if overriding ad properties) the URL in the creative.',
    }).exactOptional(),
    comments: z.string().meta({ description: 'Comments for this ad.' }).exactOptional(),
    compatibility: z
      .enum([
        'DISPLAY',
        'DISPLAY_INTERSTITIAL',
        'APP',
        'APP_INTERSTITIAL',
        'IN_STREAM_VIDEO',
        'IN_STREAM_AUDIO',
      ])
      .meta({
        description:
          'Compatibility of this ad. Applicable when type is AD_SERVING_DEFAULT_AD. DISPLAY and DISPLAY_INTERSTITIAL refer to either rendering on desktop or on mobile devices or in mobile apps for regular or interstitial ads, respectively. APP and APP_INTERSTITIAL are only used for existing default ads. New mobile placements must be assigned DISPLAY or DISPLAY_INTERSTITIAL and default ads created for those placements will be limited to those compatibility types. IN_STREAM_VIDEO refers to rendering in-stream video ads developed with the VAST standard.',
      })
      .exactOptional(),
    createInfo: LastModifiedInfoSchema.meta({
      description: 'Information about the creation of this ad. This is a read-only field.',
    }).exactOptional(),
    creativeGroupAssignments: z
      .array(CreativeGroupAssignmentSchema)
      .meta({
        description:
          'Creative group assignments for this ad. Applicable when type is AD_SERVING_CLICK_TRACKER. Only one assignment per creative group number is allowed for a maximum of two assignments.',
      })
      .exactOptional(),
    creativeRotation: CreativeRotationSchema.meta({
      description:
        'Creative rotation for this ad. Applicable when type is AD_SERVING_DEFAULT_AD, AD_SERVING_STANDARD_AD, or AD_SERVING_TRACKING. When type is AD_SERVING_DEFAULT_AD, this field should have exactly one creativeAssignment .',
    }).exactOptional(),
    dayPartTargeting: DayPartTargetingSchema.meta({
      description:
        'Time and day targeting information for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
    }).exactOptional(),
    defaultClickThroughEventTagProperties: DefaultClickThroughEventTagPropertiesSchema.meta({
      description: 'Default click-through event tag properties for this ad.',
    }).exactOptional(),
    deliverySchedule: DeliveryScheduleSchema.meta({
      description:
        'Delivery schedule information for this ad. Applicable when type is AD_SERVING_STANDARD_AD or AD_SERVING_TRACKING. This field along with subfields priority and impressionRatio are required on insertion when type is AD_SERVING_STANDARD_AD.',
    }).exactOptional(),
    dynamicClickTracker: z
      .boolean()
      .meta({
        description:
          'Whether this ad is a dynamic click tracker. Applicable when type is AD_SERVING_CLICK_TRACKER. This is a required field on insert, and is read-only after insert.',
      })
      .exactOptional(),
    endTime: z.iso.datetime({ offset: true }).exactOptional(),
    eventTagOverrides: z
      .array(EventTagOverrideSchema)
      .meta({ description: 'Event tag overrides for this ad.' })
      .exactOptional(),
    geoTargeting: GeoTargetingSchema.meta({
      description:
        'Geographical targeting information for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
    }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'ID of this ad. This is a read-only, auto-generated field.' })
      .exactOptional(),
    idDimensionValue: DimensionValueSchema.meta({
      description:
        'Dimension value for the ID of this ad. This is a read-only, auto-generated field.',
    }).exactOptional(),
    keyValueTargetingExpression: KeyValueTargetingExpressionSchema.meta({
      description:
        'Key-value targeting information for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
    }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#ad".',
      })
      .exactOptional(),
    languageTargeting: LanguageTargetingSchema.meta({
      description:
        'Language targeting information for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
    }).exactOptional(),
    lastModifiedInfo: LastModifiedInfoSchema.meta({
      description:
        'Information about the most recent modification of this ad. This is a read-only field.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of this ad. This is a required field and must be less than 256 characters long.',
      })
      .exactOptional(),
    placementAssignments: z
      .array(PlacementAssignmentSchema)
      .meta({ description: 'Placement assignments for this ad.' })
      .exactOptional(),
    remarketingListExpression: ListTargetingExpressionSchema.meta({
      description:
        'Remarketing list targeting expression for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
    }).exactOptional(),
    size: SizeSchema.meta({
      description: 'Size of this ad. Applicable when type is AD_SERVING_DEFAULT_AD.',
    }).exactOptional(),
    sslCompliant: z
      .boolean()
      .meta({
        description:
          'Whether this ad is ssl compliant. This is a read-only field that is auto-generated when the ad is inserted or updated.',
      })
      .exactOptional(),
    sslRequired: z
      .boolean()
      .meta({
        description:
          'Whether this ad requires ssl. This is a read-only field that is auto-generated when the ad is inserted or updated.',
      })
      .exactOptional(),
    startTime: z.iso.datetime({ offset: true }).exactOptional(),
    subaccountId: z
      .string()
      .meta({
        description: 'Subaccount ID of this ad. This is a read-only field that can be left blank.',
      })
      .exactOptional(),
    targetingTemplateId: z
      .string()
      .meta({
        description:
          'Targeting template ID, used to apply preconfigured targeting information to this ad. This cannot be set while any of dayPartTargeting, geoTargeting, keyValueTargetingExpression, languageTargeting, remarketingListExpression, or technologyTargeting are set. Applicable when type is AD_SERVING_STANDARD_AD.',
      })
      .exactOptional(),
    technologyTargeting: TechnologyTargetingSchema.meta({
      description:
        'Technology platform targeting information for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
    }).exactOptional(),
    type: z
      .enum([
        'AD_SERVING_STANDARD_AD',
        'AD_SERVING_DEFAULT_AD',
        'AD_SERVING_CLICK_TRACKER',
        'AD_SERVING_TRACKING',
        'AD_SERVING_BRAND_SAFE_AD',
      ])
      .meta({
        description:
          'Type of ad. This is a required field on insertion. Note that default ads ( AD_SERVING_DEFAULT_AD) cannot be created directly (see Creative resource).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains properties of a Campaign Manager ad.' })

export type Ad = z.infer<typeof AdSchema>

export const AdBlockingConfigurationSchema = z
  .object({
    clickThroughUrl: z
      .string()
      .meta({
        description:
          'Click-through URL used by brand-neutral ads. This is a required field when overrideClickThroughUrl is set to true.',
      })
      .exactOptional(),
    creativeBundleId: z
      .string()
      .meta({
        description:
          'ID of a creative bundle to use for this campaign. If set, brand-neutral ads will select creatives from this bundle. Otherwise, a default transparent pixel will be used.',
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({
        description:
          'Whether this campaign has enabled ad blocking. When true, ad blocking is enabled for placements in the campaign, but this may be overridden by site and placement settings. When false, ad blocking is disabled for all placements under the campaign, regardless of site and placement settings.',
      })
      .exactOptional(),
    overrideClickThroughUrl: z
      .boolean()
      .meta({
        description:
          "Whether the brand-neutral ad's click-through URL comes from the campaign's creative bundle or the override URL. Must be set to true if ad blocking is enabled and no creative bundle is configured.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Campaign ad blocking settings.' })

export type AdBlockingConfiguration = z.infer<typeof AdBlockingConfigurationSchema>

export const AdSlotSchema = z
  .object({
    comment: z.string().meta({ description: 'Comment for this ad slot.' }).exactOptional(),
    compatibility: z
      .enum([
        'DISPLAY',
        'DISPLAY_INTERSTITIAL',
        'APP',
        'APP_INTERSTITIAL',
        'IN_STREAM_VIDEO',
        'IN_STREAM_AUDIO',
      ])
      .meta({
        description:
          'Ad slot compatibility. DISPLAY and DISPLAY_INTERSTITIAL refer to rendering either on desktop, mobile devices or in mobile apps for regular or interstitial ads respectively. APP and APP_INTERSTITIAL are for rendering in mobile apps. IN_STREAM_VIDEO refers to rendering in in-stream video ads developed with the VAST standard.',
      })
      .exactOptional(),
    height: z.string().meta({ description: 'Height of this ad slot.' }).exactOptional(),
    linkedPlacementId: z
      .string()
      .meta({
        description:
          'ID of the placement from an external platform that is linked to this ad slot.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of this ad slot.' }).exactOptional(),
    paymentSourceType: z
      .enum([
        'PLANNING_PAYMENT_SOURCE_TYPE_AGENCY_PAID',
        'PLANNING_PAYMENT_SOURCE_TYPE_PUBLISHER_PAID',
      ])
      .meta({ description: 'Payment source type of this ad slot.' })
      .exactOptional(),
    primary: z
      .boolean()
      .meta({ description: 'Primary ad slot of a roadblock inventory item.' })
      .exactOptional(),
    width: z.string().meta({ description: 'Width of this ad slot.' }).exactOptional(),
  })
  .meta({ description: 'Ad Slot' })

export type AdSlot = z.infer<typeof AdSlotSchema>

export const AdsListResponseSchema = z
  .object({
    ads: z.array(AdSchema).meta({ description: 'Ad collection.' }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#adsListResponse".',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Pagination token to be used for the next list operation.' })
      .exactOptional(),
  })
  .meta({ description: 'Ad List Response' })

export type AdsListResponse = z.infer<typeof AdsListResponseSchema>

export const AdvertiserSchema = z
  .object({
    accountId: z
      .string()
      .meta({
        description:
          'Account ID of this advertiser.This is a read-only field that can be left blank.',
      })
      .exactOptional(),
    advertiserGroupId: z
      .string()
      .meta({
        description:
          'ID of the advertiser group this advertiser belongs to. You can group advertisers for reporting purposes, allowing you to see aggregated information for all advertisers in each group.',
      })
      .exactOptional(),
    clickThroughUrlSuffix: z
      .string()
      .meta({
        description:
          'Suffix added to click-through URL of ad creative associations under this advertiser. Must be less than 129 characters long.',
      })
      .exactOptional(),
    defaultClickThroughEventTagId: z
      .string()
      .meta({
        description:
          "ID of the click-through event tag to apply by default to the landing pages of this advertiser's campaigns.",
      })
      .exactOptional(),
    defaultEmail: z
      .string()
      .meta({ description: 'Default email address used in sender field for tag emails.' })
      .exactOptional(),
    floodlightConfigurationId: z
      .string()
      .meta({
        description:
          "Floodlight configuration ID of this advertiser. The floodlight configuration ID will be created automatically, so on insert this field should be left blank. This field can be set to another advertiser's floodlight configuration ID in order to share that advertiser's floodlight configuration with this advertiser, so long as: - This advertiser's original floodlight configuration is not already associated with floodlight activities or floodlight activity groups. - This advertiser's original floodlight configuration is not already shared with another advertiser. ",
      })
      .exactOptional(),
    floodlightConfigurationIdDimensionValue: DimensionValueSchema.meta({
      description:
        'Dimension value for the ID of the floodlight configuration. This is a read-only, auto-generated field.',
    }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'ID of this advertiser. This is a read-only, auto-generated field.' })
      .exactOptional(),
    idDimensionValue: DimensionValueSchema.meta({
      description:
        'Dimension value for the ID of this advertiser. This is a read-only, auto-generated field.',
    }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#advertiser".',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of this advertiser. This is a required field and must be less than 256 characters long and unique among advertisers of the same account.',
      })
      .exactOptional(),
    originalFloodlightConfigurationId: z
      .string()
      .meta({
        description:
          "Original floodlight configuration before any sharing occurred. Set the floodlightConfigurationId of this advertiser to originalFloodlightConfigurationId to unshare the advertiser's current floodlight configuration. You cannot unshare an advertiser's floodlight configuration if the shared configuration has activities associated with any campaign or placement.",
      })
      .exactOptional(),
    status: z
      .enum(['APPROVED', 'ON_HOLD'])
      .meta({ description: 'Status of this advertiser.' })
      .exactOptional(),
    subaccountId: z
      .string()
      .meta({
        description:
          'Subaccount ID of this advertiser.This is a read-only field that can be left blank.',
      })
      .exactOptional(),
    suspended: z
      .boolean()
      .meta({ description: 'Suspension status of this advertiser.' })
      .exactOptional(),
  })
  .meta({ description: 'Contains properties of a Campaign Manager advertiser.' })

export type Advertiser = z.infer<typeof AdvertiserSchema>

export const AdvertiserGroupSchema = z
  .object({
    accountId: z
      .string()
      .meta({
        description:
          'Account ID of this advertiser group. This is a read-only field that can be left blank.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'ID of this advertiser group. This is a read-only, auto-generated field.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#advertiserGroup".',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of this advertiser group. This is a required field and must be less than 256 characters long and unique among advertiser groups of the same account.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Groups advertisers together so that reports can be generated for the entire group at once.',
  })

export type AdvertiserGroup = z.infer<typeof AdvertiserGroupSchema>

export const AdvertiserGroupsListResponseSchema = z
  .object({
    advertiserGroups: z
      .array(AdvertiserGroupSchema)
      .meta({ description: 'Advertiser group collection.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#advertiserGroupsListResponse".',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Pagination token to be used for the next list operation.' })
      .exactOptional(),
  })
  .meta({ description: 'Advertiser Group List Response' })

export type AdvertiserGroupsListResponse = z.infer<typeof AdvertiserGroupsListResponseSchema>

export const MobileAppSchema = z
  .object({
    directory: z
      .enum([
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
      ])
      .meta({ description: 'Mobile app directory.' })
      .exactOptional(),
    id: z.string().meta({ description: 'ID of this mobile app.' }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#mobileApp".',
      })
      .exactOptional(),
    publisherName: z.string().meta({ description: 'Publisher name.' }).exactOptional(),
    title: z.string().meta({ description: 'Title of this mobile app.' }).exactOptional(),
  })
  .meta({
    description: 'Contains information about a mobile app. Used as a landing page deep link.',
  })

export type MobileApp = z.infer<typeof MobileAppSchema>

export const DeepLinkSchema = z
  .object({
    appUrl: z
      .string()
      .meta({ description: 'The URL of the mobile app being linked to.' })
      .exactOptional(),
    fallbackUrl: z
      .string()
      .meta({
        description:
          'The fallback URL. This URL will be served to users who do not have the mobile app installed.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#deepLink".',
      })
      .exactOptional(),
    mobileApp: MobileAppSchema.meta({
      description: 'The mobile app targeted by this deep link.',
    }).exactOptional(),
    remarketingListIds: z
      .array(z.string())
      .meta({
        description:
          'Ads served to users on these remarketing lists will use this deep link. Applicable when mobileApp.directory is APPLE_APP_STORE.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a landing page deep link.' })

export type DeepLink = z.infer<typeof DeepLinkSchema>

export const LandingPageSchema = z
  .object({
    advertiserId: z
      .string()
      .meta({ description: 'Advertiser ID of this landing page. This is a required field.' })
      .exactOptional(),
    archived: z
      .boolean()
      .meta({ description: 'Whether this landing page has been archived.' })
      .exactOptional(),
    deepLinks: z
      .array(DeepLinkSchema)
      .meta({ description: 'Links that will direct the user to a mobile app, if installed.' })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'ID of this landing page. This is a read-only, auto-generated field.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#landingPage".',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of this landing page. This is a required field. It must be less than 256 characters long.',
      })
      .exactOptional(),
    url: z
      .string()
      .meta({ description: 'URL of this landing page. This is a required field.' })
      .exactOptional(),
  })
  .meta({
    description:
      "Contains information about where a user's browser is taken after the user clicks an ad.",
  })

export type LandingPage = z.infer<typeof LandingPageSchema>

export const AdvertiserLandingPagesListResponseSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#advertiserLandingPagesListResponse".',
      })
      .exactOptional(),
    landingPages: z
      .array(LandingPageSchema)
      .meta({ description: 'Landing page collection' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Pagination token to be used for the next list operation.' })
      .exactOptional(),
  })
  .meta({ description: 'Landing Page List Response' })

export type AdvertiserLandingPagesListResponse = z.infer<
  typeof AdvertiserLandingPagesListResponseSchema
>

export const AdvertisersListResponseSchema = z
  .object({
    advertisers: z
      .array(AdvertiserSchema)
      .meta({ description: 'Advertiser collection.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#advertisersListResponse".',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Pagination token to be used for the next list operation.' })
      .exactOptional(),
  })
  .meta({ description: 'Advertiser List Response' })

export type AdvertisersListResponse = z.infer<typeof AdvertisersListResponseSchema>

export const AudienceSegmentSchema = z
  .object({
    allocation: z
      .int32()
      .meta({
        description:
          'Weight allocated to this segment. The weight assigned will be understood in proportion to the weights assigned to other segments in the same segment group. Acceptable values are 1 to 1000, inclusive.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'ID of this audience segment. This is a read-only, auto-generated field.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of this audience segment. This is a required field and must be less than 65 characters long.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Audience Segment.' })

export type AudienceSegment = z.infer<typeof AudienceSegmentSchema>

export const AudienceSegmentGroupSchema = z
  .object({
    audienceSegments: z
      .array(AudienceSegmentSchema)
      .meta({
        description:
          'Audience segments assigned to this group. The number of segments must be between 2 and 100.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'ID of this audience segment group. This is a read-only, auto-generated field.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of this audience segment group. This is a required field and must be less than 65 characters long.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Audience Segment Group.' })

export type AudienceSegmentGroup = z.infer<typeof AudienceSegmentGroupSchema>

export const BrowsersListResponseSchema = z
  .object({
    browsers: z.array(BrowserSchema).meta({ description: 'Browser collection.' }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#browsersListResponse".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Browser List Response' })

export type BrowsersListResponse = z.infer<typeof BrowsersListResponseSchema>

export const OptimizationActivitySchema = z
  .object({
    floodlightActivityId: z
      .string()
      .meta({
        description:
          'Floodlight activity ID of this optimization activity. This is a required field.',
      })
      .exactOptional(),
    floodlightActivityIdDimensionValue: DimensionValueSchema.meta({
      description:
        'Dimension value for the ID of the floodlight activity. This is a read-only, auto-generated field.',
    }).exactOptional(),
    weight: z
      .int32()
      .meta({
        description:
          'Weight associated with this optimization. The weight assigned will be understood in proportion to the weights assigned to the other optimization activities. Value must be greater than or equal to 1.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Creative optimization activity.' })

export type OptimizationActivity = z.infer<typeof OptimizationActivitySchema>

export const CreativeOptimizationConfigurationSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'ID of this creative optimization config. This field is auto-generated when the campaign is inserted or updated. It can be null for existing campaigns.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of this creative optimization config. This is a required field and must be less than 129 characters long.',
      })
      .exactOptional(),
    optimizationActivitys: z
      .array(OptimizationActivitySchema)
      .meta({ description: 'List of optimization activities associated with this configuration.' })
      .exactOptional(),
    optimizationModel: z
      .enum([
        'CLICK',
        'POST_CLICK',
        'POST_IMPRESSION',
        'POST_CLICK_AND_IMPRESSION',
        'VIDEO_COMPLETION',
      ])
      .meta({ description: 'Optimization model for this configuration.' })
      .exactOptional(),
  })
  .meta({ description: 'Creative optimization settings.' })

export type CreativeOptimizationConfiguration = z.infer<
  typeof CreativeOptimizationConfigurationSchema
>

export const CampaignSchema = z
  .object({
    accountId: z
      .string()
      .meta({
        description:
          'Account ID of this campaign. This is a read-only field that can be left blank.',
      })
      .exactOptional(),
    adBlockingConfiguration: AdBlockingConfigurationSchema.meta({
      description: 'Ad blocking settings for this campaign.',
    }).exactOptional(),
    additionalCreativeOptimizationConfigurations: z
      .array(CreativeOptimizationConfigurationSchema)
      .meta({ description: 'Additional creative optimization configurations for the campaign.' })
      .exactOptional(),
    advertiserGroupId: z
      .string()
      .meta({ description: 'Advertiser group ID of the associated advertiser.' })
      .exactOptional(),
    advertiserId: z
      .string()
      .meta({ description: 'Advertiser ID of this campaign. This is a required field.' })
      .exactOptional(),
    advertiserIdDimensionValue: DimensionValueSchema.meta({
      description:
        'Dimension value for the advertiser ID of this campaign. This is a read-only, auto-generated field.',
    }).exactOptional(),
    archived: z
      .boolean()
      .meta({ description: 'Whether this campaign has been archived.' })
      .exactOptional(),
    audienceSegmentGroups: z
      .array(AudienceSegmentGroupSchema)
      .meta({
        description:
          'Audience segment groups assigned to this campaign. Cannot have more than 300 segment groups.',
      })
      .exactOptional(),
    billingInvoiceCode: z
      .string()
      .meta({
        description:
          'Billing invoice code included in the Campaign Manager client billing invoices associated with the campaign.',
      })
      .exactOptional(),
    clickThroughUrlSuffixProperties: ClickThroughUrlSuffixPropertiesSchema.meta({
      description: 'Click-through URL suffix override properties for this campaign.',
    }).exactOptional(),
    comment: z
      .string()
      .meta({
        description:
          'Arbitrary comments about this campaign. Must be less than 256 characters long.',
      })
      .exactOptional(),
    createInfo: LastModifiedInfoSchema.meta({
      description: 'Information about the creation of this campaign. This is a read-only field.',
    }).exactOptional(),
    creativeGroupIds: z
      .array(z.string())
      .meta({ description: 'List of creative group IDs that are assigned to the campaign.' })
      .exactOptional(),
    creativeOptimizationConfiguration: CreativeOptimizationConfigurationSchema.meta({
      description: 'Creative optimization configuration for the campaign.',
    }).exactOptional(),
    defaultClickThroughEventTagProperties: DefaultClickThroughEventTagPropertiesSchema.meta({
      description: 'Click-through event tag ID override properties for this campaign.',
    }).exactOptional(),
    defaultLandingPageId: z
      .string()
      .meta({ description: 'The default landing page ID for this campaign.' })
      .exactOptional(),
    endDate: z.iso.date().exactOptional(),
    eventTagOverrides: z
      .array(EventTagOverrideSchema)
      .meta({
        description: 'Overrides that can be used to activate or deactivate advertiser event tags.',
      })
      .exactOptional(),
    externalId: z.string().meta({ description: 'External ID for this campaign.' }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'ID of this campaign. This is a read-only auto-generated field.' })
      .exactOptional(),
    idDimensionValue: DimensionValueSchema.meta({
      description:
        'Dimension value for the ID of this campaign. This is a read-only, auto-generated field.',
    }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#campaign".',
      })
      .exactOptional(),
    lastModifiedInfo: LastModifiedInfoSchema.meta({
      description:
        'Information about the most recent modification of this campaign. This is a read-only field.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of this campaign. This is a required field and must be less than 512 characters long and unique among campaigns of the same advertiser.',
      })
      .exactOptional(),
    nielsenOcrEnabled: z
      .boolean()
      .meta({ description: 'Whether Nielsen reports are enabled for this campaign.' })
      .exactOptional(),
    startDate: z.iso.date().exactOptional(),
    subaccountId: z
      .string()
      .meta({
        description:
          'Subaccount ID of this campaign. This is a read-only field that can be left blank.',
      })
      .exactOptional(),
    traffickerEmails: z
      .array(z.string())
      .meta({ description: 'Campaign trafficker contact emails.' })
      .exactOptional(),
  })
  .meta({ description: 'Contains properties of a Campaign Manager campaign.' })

export type Campaign = z.infer<typeof CampaignSchema>

export const CampaignCreativeAssociationSchema = z
  .object({
    creativeId: z
      .string()
      .meta({
        description: 'ID of the creative associated with the campaign. This is a required field.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#campaignCreativeAssociation".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Identifies a creative which has been associated with a given campaign.' })

export type CampaignCreativeAssociation = z.infer<typeof CampaignCreativeAssociationSchema>

export const CampaignCreativeAssociationsListResponseSchema = z
  .object({
    campaignCreativeAssociations: z
      .array(CampaignCreativeAssociationSchema)
      .meta({ description: 'Campaign creative association collection' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#campaignCreativeAssociationsListResponse".',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Pagination token to be used for the next list operation.' })
      .exactOptional(),
  })
  .meta({ description: 'Campaign Creative Association List Response' })

export type CampaignCreativeAssociationsListResponse = z.infer<
  typeof CampaignCreativeAssociationsListResponseSchema
>

export const CampaignManagerIdsSchema = z
  .object({
    adId: z.string().meta({ description: 'Ad ID for Campaign Manager.' }).exactOptional(),
    campaignId: z
      .string()
      .meta({ description: 'Campaign ID for Campaign Manager.' })
      .exactOptional(),
    creativeId: z
      .string()
      .meta({ description: 'Creative ID for Campaign Manager.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#campaignManagerIds".',
      })
      .exactOptional(),
    placementId: z
      .string()
      .meta({ description: 'Placement ID for Campaign Manager.' })
      .exactOptional(),
    siteId: z.string().meta({ description: 'Site ID for Campaign Manager.' }).exactOptional(),
  })
  .meta({ description: 'Campaign Manager IDs related to the custom event.' })

export type CampaignManagerIds = z.infer<typeof CampaignManagerIdsSchema>

export const CampaignsListResponseSchema = z
  .object({
    campaigns: z
      .array(CampaignSchema)
      .meta({ description: 'Campaign collection.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#campaignsListResponse".',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Pagination token to be used for the next list operation.' })
      .exactOptional(),
  })
  .meta({ description: 'Campaign List Response' })

export type CampaignsListResponse = z.infer<typeof CampaignsListResponseSchema>

export const ChangeLogSchema = z
  .object({
    accountId: z
      .string()
      .meta({ description: 'Account ID of the modified object.' })
      .exactOptional(),
    action: z.string().meta({ description: 'Action which caused the change.' }).exactOptional(),
    changeTime: z.iso.datetime({ offset: true }).exactOptional(),
    fieldName: z
      .string()
      .meta({ description: 'Field name of the object which changed.' })
      .exactOptional(),
    id: z.string().meta({ description: 'ID of this change log.' }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#changeLog".',
      })
      .exactOptional(),
    newValue: z.string().meta({ description: 'New value of the object field.' }).exactOptional(),
    objectId: z
      .string()
      .meta({
        description:
          'ID of the object of this change log. The object could be a campaign, placement, ad, or other type.',
      })
      .exactOptional(),
    objectType: z.string().meta({ description: 'Object type of the change log.' }).exactOptional(),
    oldValue: z.string().meta({ description: 'Old value of the object field.' }).exactOptional(),
    subaccountId: z
      .string()
      .meta({ description: 'Subaccount ID of the modified object.' })
      .exactOptional(),
    transactionId: z
      .string()
      .meta({
        description:
          'Transaction ID of this change log. When a single API call results in many changes, each change will have a separate ID in the change log but will share the same transactionId.',
      })
      .exactOptional(),
    userProfileId: z
      .string()
      .meta({ description: 'ID of the user who modified the object.' })
      .exactOptional(),
    userProfileName: z
      .string()
      .meta({ description: 'User profile name of the user who modified the object.' })
      .exactOptional(),
  })
  .meta({ description: 'Describes a change that a user has made to a resource.' })

export type ChangeLog = z.infer<typeof ChangeLogSchema>

export const ChangeLogsListResponseSchema = z
  .object({
    changeLogs: z
      .array(ChangeLogSchema)
      .meta({ description: 'Change log collection.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#changeLogsListResponse".',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Pagination token to be used for the next list operation.' })
      .exactOptional(),
  })
  .meta({ description: 'Change Log List Response' })

export type ChangeLogsListResponse = z.infer<typeof ChangeLogsListResponseSchema>

export const PathReportDimensionValueSchema = z
  .object({
    dimensionName: z.string().meta({ description: 'The name of the dimension.' }).exactOptional(),
    ids: z
      .array(z.string())
      .meta({ description: "The possible ID's associated with the value if available." })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'The kind of resource this is, in this case dfareporting#pathReportDimensionValue.',
      })
      .exactOptional(),
    matchType: z
      .enum(['EXACT', 'BEGINS_WITH', 'CONTAINS', 'WILDCARD_EXPRESSION'])
      .meta({
        description:
          "Determines how the 'value' field is matched when filtering. If not specified, defaults to EXACT. If set to WILDCARD_EXPRESSION, '*' is allowed as a placeholder for variable length character sequences, and it can be escaped with a backslash. Note, only paid search dimensions ('dfa:paidSearch*') allow a matchType other than EXACT.",
      })
      .exactOptional(),
    values: z
      .array(z.string())
      .meta({ description: 'The possible values of the dimension.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a PathReportDimensionValue resource.' })

export type PathReportDimensionValue = z.infer<typeof PathReportDimensionValueSchema>

export const EventFilterSchema = z
  .object({
    dimensionFilter: PathReportDimensionValueSchema.meta({
      description: 'The dimension filter contained within this EventFilter.',
    }).exactOptional(),
    kind: z
      .string()
      .meta({ description: 'The kind of resource this is, in this case dfareporting#eventFilter.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a DfaReporting event filter.' })

export type EventFilter = z.infer<typeof EventFilterSchema>

export const DisjunctiveMatchStatementSchema = z
  .object({
    eventFilters: z
      .array(EventFilterSchema)
      .meta({ description: 'The event filters contained within this disjunctive match statement.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'The kind of resource this is, in this case dfareporting#disjunctiveMatchStatement.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a Disjunctive Match Statement resource, which is a conjunction (and) of disjunctive (or) boolean statements.',
  })

export type DisjunctiveMatchStatement = z.infer<typeof DisjunctiveMatchStatementSchema>

export const ChannelGroupingRuleSchema = z
  .object({
    disjunctiveMatchStatements: z
      .array(DisjunctiveMatchStatementSchema)
      .meta({ description: 'The disjunctive match statements contained within this rule.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description: 'The kind of resource this is, in this case dfareporting#channelGroupingRule.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Rule name.' }).exactOptional(),
  })
  .meta({ description: 'Represents a DfaReporting channel grouping rule.' })

export type ChannelGroupingRule = z.infer<typeof ChannelGroupingRuleSchema>

export const ChannelGroupingSchema = z
  .object({
    fallbackName: z
      .string()
      .meta({ description: 'ChannelGrouping fallback name.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description: 'The kind of resource this is, in this case dfareporting#channelGrouping.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'ChannelGrouping name.' }).exactOptional(),
    rules: z
      .array(ChannelGroupingRuleSchema)
      .meta({ description: 'The rules contained within this channel grouping.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a DfaReporting channel grouping.' })

export type ChannelGrouping = z.infer<typeof ChannelGroupingSchema>

export const CitiesListResponseSchema = z
  .object({
    cities: z.array(CitySchema).meta({ description: 'City collection.' }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#citiesListResponse".',
      })
      .exactOptional(),
  })
  .meta({ description: 'City List Response' })

export type CitiesListResponse = z.infer<typeof CitiesListResponseSchema>

export const CreativeClickThroughUrlSchema = z
  .object({
    computedClickThroughUrl: z
      .string()
      .meta({
        description:
          "Read-only convenience field representing the actual URL that will be used for this click-through. The URL is computed as follows: - If landingPageId is specified then that landing page's URL is assigned to this field. - Otherwise, the customClickThroughUrl is assigned to this field. ",
      })
      .exactOptional(),
    customClickThroughUrl: z
      .string()
      .meta({
        description:
          'Custom click-through URL. Applicable if the landingPageId field is left unset.',
      })
      .exactOptional(),
    landingPageId: z
      .string()
      .meta({ description: 'ID of the landing page for the click-through URL.' })
      .exactOptional(),
  })
  .meta({ description: 'Click-through URL' })

export type CreativeClickThroughUrl = z.infer<typeof CreativeClickThroughUrlSchema>

export const ClickTagSchema = z
  .object({
    clickThroughUrl: CreativeClickThroughUrlSchema.meta({
      description:
        'Parameter value for the specified click tag. This field contains a click-through url.',
    }).exactOptional(),
    eventName: z
      .string()
      .meta({
        description:
          'Advertiser event name associated with the click tag. This field is used by DISPLAY_IMAGE_GALLERY and HTML5_BANNER creatives. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "Parameter name for the specified click tag. For DISPLAY_IMAGE_GALLERY creative assets, this field must match the value of the creative asset's creativeAssetId.name field.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Creative Click Tag.' })

export type ClickTag = z.infer<typeof ClickTagSchema>

export const CompanionSettingSchema = z
  .object({
    companionsDisabled: z
      .boolean()
      .meta({ description: 'Whether companions are disabled for this placement.' })
      .exactOptional(),
    enabledSizes: z
      .array(SizeSchema)
      .meta({
        description:
          'Allowlist of companion sizes to be served to this placement. Set this list to null or empty to serve all companion sizes.',
      })
      .exactOptional(),
    imageOnly: z
      .boolean()
      .meta({ description: 'Whether to serve only static images as companions.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#companionSetting".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Companion Settings' })

export type CompanionSetting = z.infer<typeof CompanionSettingSchema>

export const DimensionSchema = z
  .object({
    kind: z
      .string()
      .meta({ description: 'The kind of resource this is, in this case dfareporting#dimension.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The dimension name, e.g. dfa:advertiser' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a dimension.' })

export type Dimension = z.infer<typeof DimensionSchema>

export const MetricSchema = z
  .object({
    kind: z
      .string()
      .meta({ description: 'The kind of resource this is, in this case dfareporting#metric.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The metric name, e.g. dfa:impressions' }).exactOptional(),
  })
  .meta({ description: 'Represents a metric.' })

export type Metric = z.infer<typeof MetricSchema>

export const CrossDimensionReachReportCompatibleFieldsSchema = z
  .object({
    breakdown: z
      .array(DimensionSchema)
      .meta({
        description:
          'Dimensions which are compatible to be selected in the "breakdown" section of the report.',
      })
      .exactOptional(),
    dimensionFilters: z
      .array(DimensionSchema)
      .meta({
        description:
          'Dimensions which are compatible to be selected in the "dimensionFilters" section of the report.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'The kind of resource this is, in this case dfareporting#crossDimensionReachReportCompatibleFields.',
      })
      .exactOptional(),
    metrics: z
      .array(MetricSchema)
      .meta({
        description:
          'Metrics which are compatible to be selected in the "metricNames" section of the report.',
      })
      .exactOptional(),
    overlapMetrics: z
      .array(MetricSchema)
      .meta({
        description:
          'Metrics which are compatible to be selected in the "overlapMetricNames" section of the report.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents fields that are compatible to be selected for a report of type "CROSS_DIMENSION_REACH".',
  })

export type CrossDimensionReachReportCompatibleFields = z.infer<
  typeof CrossDimensionReachReportCompatibleFieldsSchema
>

export const FloodlightReportCompatibleFieldsSchema = z
  .object({
    dimensionFilters: z
      .array(DimensionSchema)
      .meta({
        description:
          'Dimensions which are compatible to be selected in the "dimensionFilters" section of the report.',
      })
      .exactOptional(),
    dimensions: z
      .array(DimensionSchema)
      .meta({
        description:
          'Dimensions which are compatible to be selected in the "dimensions" section of the report.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'The kind of resource this is, in this case dfareporting#floodlightReportCompatibleFields.',
      })
      .exactOptional(),
    metrics: z
      .array(MetricSchema)
      .meta({
        description:
          'Metrics which are compatible to be selected in the "metricNames" section of the report.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents fields that are compatible to be selected for a report of type "FlOODLIGHT".',
  })

export type FloodlightReportCompatibleFields = z.infer<
  typeof FloodlightReportCompatibleFieldsSchema
>

export const PathReportCompatibleFieldsSchema = z
  .object({
    channelGroupings: z
      .array(DimensionSchema)
      .meta({
        description:
          'Dimensions which are compatible to be selected in the "channelGroupings" section of the report.',
      })
      .exactOptional(),
    dimensions: z
      .array(DimensionSchema)
      .meta({
        description:
          'Dimensions which are compatible to be selected in the "dimensions" section of the report.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'The kind of resource this is, in this case dfareporting#pathReportCompatibleFields.',
      })
      .exactOptional(),
    metrics: z
      .array(MetricSchema)
      .meta({
        description:
          'Metrics which are compatible to be selected in the "metricNames" section of the report.',
      })
      .exactOptional(),
    pathFilters: z
      .array(DimensionSchema)
      .meta({
        description:
          'Dimensions which are compatible to be selected in the "pathFilters" section of the report.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents fields that are compatible to be selected for a report of type "PATH".',
  })

export type PathReportCompatibleFields = z.infer<typeof PathReportCompatibleFieldsSchema>

export const PathToConversionReportCompatibleFieldsSchema = z
  .object({
    conversionDimensions: z
      .array(DimensionSchema)
      .meta({
        description:
          'Conversion dimensions which are compatible to be selected in the "conversionDimensions" section of the report.',
      })
      .exactOptional(),
    customFloodlightVariables: z
      .array(DimensionSchema)
      .meta({
        description:
          'Custom floodlight variables which are compatible to be selected in the "customFloodlightVariables" section of the report.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'The kind of resource this is, in this case dfareporting#pathToConversionReportCompatibleFields.',
      })
      .exactOptional(),
    metrics: z
      .array(MetricSchema)
      .meta({
        description:
          'Metrics which are compatible to be selected in the "metricNames" section of the report.',
      })
      .exactOptional(),
    perInteractionDimensions: z
      .array(DimensionSchema)
      .meta({
        description:
          'Per-interaction dimensions which are compatible to be selected in the "perInteractionDimensions" section of the report.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents fields that are compatible to be selected for a report of type "PATH_TO_CONVERSION".',
  })

export type PathToConversionReportCompatibleFields = z.infer<
  typeof PathToConversionReportCompatibleFieldsSchema
>

export const ReachReportCompatibleFieldsSchema = z
  .object({
    dimensionFilters: z
      .array(DimensionSchema)
      .meta({
        description:
          'Dimensions which are compatible to be selected in the "dimensionFilters" section of the report.',
      })
      .exactOptional(),
    dimensions: z
      .array(DimensionSchema)
      .meta({
        description:
          'Dimensions which are compatible to be selected in the "dimensions" section of the report.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'The kind of resource this is, in this case dfareporting#reachReportCompatibleFields.',
      })
      .exactOptional(),
    metrics: z
      .array(MetricSchema)
      .meta({
        description:
          'Metrics which are compatible to be selected in the "metricNames" section of the report.',
      })
      .exactOptional(),
    pivotedActivityMetrics: z
      .array(MetricSchema)
      .meta({
        description:
          'Metrics which are compatible to be selected as activity metrics to pivot on in the "activities" section of the report.',
      })
      .exactOptional(),
    reachByFrequencyMetrics: z
      .array(MetricSchema)
      .meta({
        description:
          'Metrics which are compatible to be selected in the "reachByFrequencyMetricNames" section of the report.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents fields that are compatible to be selected for a report of type "REACH".',
  })

export type ReachReportCompatibleFields = z.infer<typeof ReachReportCompatibleFieldsSchema>

export const ReportCompatibleFieldsSchema = z
  .object({
    dimensionFilters: z
      .array(DimensionSchema)
      .meta({
        description:
          'Dimensions which are compatible to be selected in the "dimensionFilters" section of the report.',
      })
      .exactOptional(),
    dimensions: z
      .array(DimensionSchema)
      .meta({
        description:
          'Dimensions which are compatible to be selected in the "dimensions" section of the report.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'The kind of resource this is, in this case dfareporting#reportCompatibleFields.',
      })
      .exactOptional(),
    metrics: z
      .array(MetricSchema)
      .meta({
        description:
          'Metrics which are compatible to be selected in the "metricNames" section of the report.',
      })
      .exactOptional(),
    pivotedActivityMetrics: z
      .array(MetricSchema)
      .meta({
        description:
          'Metrics which are compatible to be selected as activity metrics to pivot on in the "activities" section of the report.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents fields that are compatible to be selected for a report of type "STANDARD".',
  })

export type ReportCompatibleFields = z.infer<typeof ReportCompatibleFieldsSchema>

export const CompatibleFieldsSchema = z
  .object({
    crossDimensionReachReportCompatibleFields: CrossDimensionReachReportCompatibleFieldsSchema.meta(
      {
        description:
          'Contains items that are compatible to be selected for a report of type "CROSS_DIMENSION_REACH".',
      },
    ).exactOptional(),
    floodlightReportCompatibleFields: FloodlightReportCompatibleFieldsSchema.meta({
      description:
        'Contains items that are compatible to be selected for a report of type "FLOODLIGHT".',
    }).exactOptional(),
    kind: z
      .string()
      .meta({
        description: 'The kind of resource this is, in this case dfareporting#compatibleFields.',
      })
      .exactOptional(),
    pathAttributionReportCompatibleFields: PathReportCompatibleFieldsSchema.meta({
      description:
        'Contains items that are compatible to be selected for a report of type "PATH_ATTRIBUTION".',
    }).exactOptional(),
    pathReportCompatibleFields: PathReportCompatibleFieldsSchema.meta({
      description: 'Contains items that are compatible to be selected for a report of type "PATH".',
    }).exactOptional(),
    pathToConversionReportCompatibleFields: PathToConversionReportCompatibleFieldsSchema.meta({
      description:
        'Contains items that are compatible to be selected for a report of type "PATH_TO_CONVERSION".',
    }).exactOptional(),
    reachReportCompatibleFields: ReachReportCompatibleFieldsSchema.meta({
      description:
        'Contains items that are compatible to be selected for a report of type "REACH".',
    }).exactOptional(),
    reportCompatibleFields: ReportCompatibleFieldsSchema.meta({
      description:
        'Contains items that are compatible to be selected for a report of type "STANDARD".',
    }).exactOptional(),
  })
  .meta({ description: 'Represents a response to the queryCompatibleFields method.' })

export type CompatibleFields = z.infer<typeof CompatibleFieldsSchema>

export const ConnectionTypesListResponseSchema = z
  .object({
    connectionTypes: z
      .array(ConnectionTypeSchema)
      .meta({ description: 'Collection of connection types such as broadband and mobile.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#connectionTypesListResponse".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Connection Type List Response' })

export type ConnectionTypesListResponse = z.infer<typeof ConnectionTypesListResponseSchema>

export const ContentCategorySchema = z
  .object({
    accountId: z
      .string()
      .meta({
        description:
          'Account ID of this content category. This is a read-only field that can be left blank.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'ID of this content category. This is a read-only, auto-generated field.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#contentCategory".',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of this content category. This is a required field and must be less than 256 characters long and unique among content categories of the same account.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Organizes placements according to the contents of their associated webpages.',
  })

export type ContentCategory = z.infer<typeof ContentCategorySchema>

export const ContentCategoriesListResponseSchema = z
  .object({
    contentCategories: z
      .array(ContentCategorySchema)
      .meta({ description: 'Content category collection.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#contentCategoriesListResponse".',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Pagination token to be used for the next list operation.' })
      .exactOptional(),
  })
  .meta({ description: 'Content Category List Response' })

export type ContentCategoriesListResponse = z.infer<typeof ContentCategoriesListResponseSchema>

export const CustomFloodlightVariableSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customFloodlightVariable".',
      })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({
        description:
          'The type of custom floodlight variable to supply a value for. These map to the "u[1-20]=" in the tags.',
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'The value of the custom floodlight variable. The length of string must not exceed 100 characters.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A custom floodlight variable. This field may only be used when calling batchinsert; it is not supported by batchupdate.',
  })

export type CustomFloodlightVariable = z.infer<typeof CustomFloodlightVariableSchema>

export const ConversionSchema = z
  .object({
    childDirectedTreatment: z
      .boolean()
      .meta({
        description:
          'Whether this particular request may come from a user under the age of 13, under COPPA compliance.',
      })
      .exactOptional(),
    customVariables: z
      .array(CustomFloodlightVariableSchema)
      .meta({
        description:
          'Custom floodlight variables. This field may only be used when calling batchinsert; it is not supported by batchupdate.',
      })
      .exactOptional(),
    dclid: z
      .string()
      .meta({
        description:
          'The display click ID. This field is mutually exclusive with encryptedUserId, encryptedUserIdCandidates[], matchId, mobileDeviceId and gclid. This or encryptedUserId or encryptedUserIdCandidates[] or matchId or mobileDeviceId or gclid is a required field.',
      })
      .exactOptional(),
    encryptedUserId: z
      .string()
      .meta({
        description:
          'The alphanumeric encrypted user ID. When set, encryptionInfo should also be specified. This field is mutually exclusive with encryptedUserIdCandidates[], matchId, mobileDeviceId, gclid and dclid. This or encryptedUserIdCandidates[] or matchId or mobileDeviceId or gclid or dclid is a required field.',
      })
      .exactOptional(),
    encryptedUserIdCandidates: z
      .array(z.string())
      .meta({
        description:
          'A list of the alphanumeric encrypted user IDs. Any user ID with exposure prior to the conversion timestamp will be used in the inserted conversion. If no such user ID is found then the conversion will be rejected with INVALID_ARGUMENT error. When set, encryptionInfo should also be specified. This field may only be used when calling batchinsert; it is not supported by batchupdate. This field is mutually exclusive with encryptedUserId, matchId, mobileDeviceId, gclid and dclid. This or encryptedUserId or matchId or mobileDeviceId or gclid or dclid is a required field.',
      })
      .exactOptional(),
    floodlightActivityId: z
      .string()
      .meta({ description: 'Floodlight Activity ID of this conversion. This is a required field.' })
      .exactOptional(),
    floodlightConfigurationId: z
      .string()
      .meta({
        description: 'Floodlight Configuration ID of this conversion. This is a required field.',
      })
      .exactOptional(),
    gclid: z
      .string()
      .meta({
        description:
          'The Google click ID. This field is mutually exclusive with encryptedUserId, encryptedUserIdCandidates[], matchId, mobileDeviceId and dclid. This or encryptedUserId or encryptedUserIdCandidates[] or matchId or mobileDeviceId or dclid is a required field.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#conversion".',
      })
      .exactOptional(),
    limitAdTracking: z
      .boolean()
      .meta({
        description:
          'Whether Limit Ad Tracking is enabled. When set to true, the conversion will be used for reporting but not targeting. This will prevent remarketing.',
      })
      .exactOptional(),
    matchId: z
      .string()
      .meta({
        description:
          'The match ID field. A match ID is your own first-party identifier that has been synced with Google using the match ID feature in Floodlight. This field is mutually exclusive with encryptedUserId, encryptedUserIdCandidates[],mobileDeviceId, gclid and dclid. This or encryptedUserId or encryptedUserIdCandidates[] or mobileDeviceId or gclid or dclid is a required field.',
      })
      .exactOptional(),
    mobileDeviceId: z
      .string()
      .meta({
        description:
          'The mobile device ID. This field is mutually exclusive with encryptedUserId, encryptedUserIdCandidates[], matchId, gclid and dclid. This or encryptedUserId or encryptedUserIdCandidates[] or matchId or gclid or dclid is a required field.',
      })
      .exactOptional(),
    nonPersonalizedAd: z
      .boolean()
      .meta({ description: 'Whether the conversion was for a non personalized ad.' })
      .exactOptional(),
    ordinal: z
      .string()
      .meta({
        description:
          'The ordinal of the conversion. Use this field to control how conversions of the same user and day are de-duplicated. This is a required field.',
      })
      .exactOptional(),
    quantity: z.string().meta({ description: 'The quantity of the conversion.' }).exactOptional(),
    timestampMicros: z
      .string()
      .meta({
        description: 'The timestamp of conversion, in Unix epoch micros. This is a required field.',
      })
      .exactOptional(),
    treatmentForUnderage: z
      .boolean()
      .meta({
        description:
          "Whether this particular request may come from a user under the age of 16 (may differ by country), under compliance with the European Union's General Data Protection Regulation (GDPR).",
      })
      .exactOptional(),
    value: z.number().meta({ description: 'The value of the conversion.' }).exactOptional(),
  })
  .meta({
    description:
      'A Conversion represents when a user successfully performs a desired action after seeing an ad.',
  })

export type Conversion = z.infer<typeof ConversionSchema>

export const ConversionErrorSchema = z
  .object({
    code: z
      .enum(['INVALID_ARGUMENT', 'INTERNAL', 'PERMISSION_DENIED', 'NOT_FOUND'])
      .meta({ description: 'The error code.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#conversionError".',
      })
      .exactOptional(),
    message: z.string().meta({ description: 'A description of the error.' }).exactOptional(),
  })
  .meta({
    description: 'The error code and description for a conversion that failed to insert or update.',
  })

export type ConversionError = z.infer<typeof ConversionErrorSchema>

export const ConversionStatusSchema = z
  .object({
    conversion: ConversionSchema.meta({
      description: 'The original conversion that was inserted or updated.',
    }).exactOptional(),
    errors: z
      .array(ConversionErrorSchema)
      .meta({ description: 'A list of errors related to this conversion.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#conversionStatus".',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The original conversion that was inserted or updated and whether there were any errors.',
  })

export type ConversionStatus = z.infer<typeof ConversionStatusSchema>

export const EncryptionInfoSchema = z
  .object({
    encryptionEntityId: z
      .string()
      .meta({
        description:
          'The encryption entity ID. This should match the encryption configuration for ad serving or Data Transfer.',
      })
      .exactOptional(),
    encryptionEntityType: z
      .enum([
        'ENCRYPTION_ENTITY_TYPE_UNKNOWN',
        'DCM_ACCOUNT',
        'DCM_ADVERTISER',
        'DBM_PARTNER',
        'DBM_ADVERTISER',
        'ADWORDS_CUSTOMER',
        'DFP_NETWORK_CODE',
      ])
      .meta({
        description:
          'The encryption entity type. This should match the encryption configuration for ad serving or Data Transfer.',
      })
      .exactOptional(),
    encryptionSource: z
      .enum(['ENCRYPTION_SCOPE_UNKNOWN', 'AD_SERVING', 'DATA_TRANSFER'])
      .meta({
        description:
          'Describes whether the encrypted cookie was received from ad serving (the %m macro) or from Data Transfer.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#encryptionInfo".',
      })
      .exactOptional(),
  })
  .meta({ description: 'A description of how user IDs are encrypted.' })

export type EncryptionInfo = z.infer<typeof EncryptionInfoSchema>

export const ConversionsBatchInsertRequestSchema = z
  .object({
    conversions: z
      .array(ConversionSchema)
      .meta({ description: 'The set of conversions to insert.' })
      .exactOptional(),
    encryptionInfo: EncryptionInfoSchema.meta({
      description:
        'Describes how encryptedUserId or encryptedUserIdCandidates[] is encrypted. This is a required field if encryptedUserId or encryptedUserIdCandidates[] is used.',
    }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#conversionsBatchInsertRequest".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Insert Conversions Request.' })

export type ConversionsBatchInsertRequest = z.infer<typeof ConversionsBatchInsertRequestSchema>

export const ConversionsBatchInsertResponseSchema = z
  .object({
    hasFailures: z
      .boolean()
      .meta({ description: 'Indicates that some or all conversions failed to insert.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#conversionsBatchInsertResponse".',
      })
      .exactOptional(),
    status: z
      .array(ConversionStatusSchema)
      .meta({
        description:
          'The insert status of each conversion. Statuses are returned in the same order that conversions are inserted.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Insert Conversions Response.' })

export type ConversionsBatchInsertResponse = z.infer<typeof ConversionsBatchInsertResponseSchema>

export const ConversionsBatchUpdateRequestSchema = z
  .object({
    conversions: z
      .array(ConversionSchema)
      .meta({ description: 'The set of conversions to update.' })
      .exactOptional(),
    encryptionInfo: EncryptionInfoSchema.meta({
      description:
        'Describes how encryptedUserId is encrypted. This is a required field if encryptedUserId is used.',
    }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#conversionsBatchUpdateRequest".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Update Conversions Request.' })

export type ConversionsBatchUpdateRequest = z.infer<typeof ConversionsBatchUpdateRequestSchema>

export const ConversionsBatchUpdateResponseSchema = z
  .object({
    hasFailures: z
      .boolean()
      .meta({ description: 'Indicates that some or all conversions failed to update.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#conversionsBatchUpdateResponse".',
      })
      .exactOptional(),
    status: z
      .array(ConversionStatusSchema)
      .meta({
        description:
          'The update status of each conversion. Statuses are returned in the same order that conversions are updated.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Update Conversions Response.' })

export type ConversionsBatchUpdateResponse = z.infer<typeof ConversionsBatchUpdateResponseSchema>

export const CountriesListResponseSchema = z
  .object({
    countries: z.array(CountrySchema).meta({ description: 'Country collection.' }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#countriesListResponse".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Country List Response' })

export type CountriesListResponse = z.infer<typeof CountriesListResponseSchema>

export const TargetWindowSchema = z
  .object({
    customHtml: z.string().meta({ description: 'User-entered value.' }).exactOptional(),
    targetWindowOption: z
      .enum(['NEW_WINDOW', 'CURRENT_WINDOW', 'CUSTOM'])
      .meta({
        description:
          'Type of browser window for which the backup image of the flash creative can be displayed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Target Window.' })

export type TargetWindow = z.infer<typeof TargetWindowSchema>

export const OffsetPositionSchema = z
  .object({
    left: z
      .int32()
      .meta({ description: 'Offset distance from left side of an asset or a window.' })
      .exactOptional(),
    top: z
      .int32()
      .meta({ description: 'Offset distance from top side of an asset or a window.' })
      .exactOptional(),
  })
  .meta({ description: 'Offset Position.' })

export type OffsetPosition = z.infer<typeof OffsetPositionSchema>

export const PopupWindowPropertiesSchema = z
  .object({
    dimension: SizeSchema.meta({
      description:
        'Popup dimension for a creative. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA and all VPAID',
    }).exactOptional(),
    offset: OffsetPositionSchema.meta({
      description:
        'Upper-left corner coordinates of the popup window. Applicable if positionType is COORDINATES.',
    }).exactOptional(),
    positionType: z
      .enum(['CENTER', 'COORDINATES'])
      .meta({ description: 'Popup window position either centered or at specific coordinate.' })
      .exactOptional(),
    showAddressBar: z
      .boolean()
      .meta({ description: 'Whether to display the browser address bar.' })
      .exactOptional(),
    showMenuBar: z
      .boolean()
      .meta({ description: 'Whether to display the browser menu bar.' })
      .exactOptional(),
    showScrollBar: z
      .boolean()
      .meta({ description: 'Whether to display the browser scroll bar.' })
      .exactOptional(),
    showStatusBar: z
      .boolean()
      .meta({ description: 'Whether to display the browser status bar.' })
      .exactOptional(),
    showToolBar: z
      .boolean()
      .meta({ description: 'Whether to display the browser tool bar.' })
      .exactOptional(),
    title: z.string().meta({ description: 'Title of popup window.' }).exactOptional(),
  })
  .meta({ description: 'Popup Window Properties.' })

export type PopupWindowProperties = z.infer<typeof PopupWindowPropertiesSchema>

export const CreativeCustomEventSchema = z
  .object({
    advertiserCustomEventId: z
      .string()
      .meta({
        description:
          'Unique ID of this event used by Reporting and Data Transfer. This is a read-only field.',
      })
      .exactOptional(),
    advertiserCustomEventName: z
      .string()
      .meta({ description: 'User-entered name for the event.' })
      .exactOptional(),
    advertiserCustomEventType: z
      .enum(['ADVERTISER_EVENT_TIMER', 'ADVERTISER_EVENT_EXIT', 'ADVERTISER_EVENT_COUNTER'])
      .meta({ description: 'Type of the event. This is a read-only field.' })
      .exactOptional(),
    artworkLabel: z
      .string()
      .meta({
        description:
          'Artwork label column, used to link events in Campaign Manager back to events in Studio. This is a required field and should not be modified after insertion.',
      })
      .exactOptional(),
    artworkType: z
      .enum([
        'ARTWORK_TYPE_FLASH',
        'ARTWORK_TYPE_HTML5',
        'ARTWORK_TYPE_MIXED',
        'ARTWORK_TYPE_IMAGE',
      ])
      .meta({ description: 'Artwork type used by the creative.This is a read-only field.' })
      .exactOptional(),
    exitClickThroughUrl: CreativeClickThroughUrlSchema.meta({
      description: 'Exit click-through URL for the event. This field is used only for exit events.',
    }).exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'ID of this event. This is a required field and should not be modified after insertion.',
      })
      .exactOptional(),
    popupWindowProperties: PopupWindowPropertiesSchema.meta({
      description:
        'Properties for rich media popup windows. This field is used only for exit events.',
    }).exactOptional(),
    targetType: z
      .enum(['TARGET_BLANK', 'TARGET_TOP', 'TARGET_SELF', 'TARGET_PARENT', 'TARGET_POPUP'])
      .meta({ description: 'Target type used by the event.' })
      .exactOptional(),
    videoReportingId: z
      .string()
      .meta({
        description:
          'Video reporting ID, used to differentiate multiple videos in a single creative. This is a read-only field.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Creative Custom Event.' })

export type CreativeCustomEvent = z.infer<typeof CreativeCustomEventSchema>

export const RuleSchema = z
  .object({
    assetId: z
      .string()
      .meta({
        description:
          'A creativeAssets[].id. This should refer to one of the parent assets in this creative. This is a required field.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'A user-friendly name for this rule. This is a required field.' })
      .exactOptional(),
    targetingTemplateId: z
      .string()
      .meta({
        description:
          'A targeting template ID. The targeting from the targeting template will be used to determine whether this asset should be served. This is a required field.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A rule associates an asset with a targeting template for asset-level targeting. Applicable to INSTREAM_VIDEO creatives.',
  })

export type Rule = z.infer<typeof RuleSchema>

export const CreativeAssetSelectionSchema = z
  .object({
    defaultAssetId: z
      .string()
      .meta({
        description:
          'A creativeAssets[].id. This should refer to one of the parent assets in this creative, and will be served if none of the rules match. This is a required field.',
      })
      .exactOptional(),
    rules: z
      .array(RuleSchema)
      .meta({
        description:
          'Rules determine which asset will be served to a viewer. Rules will be evaluated in the order in which they are stored in this list. This list must contain at least one rule. Applicable to INSTREAM_VIDEO creatives.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Encapsulates the list of rules for asset selection and a default asset in case none of the rules match. Applicable to INSTREAM_VIDEO creatives.',
  })

export type CreativeAssetSelection = z.infer<typeof CreativeAssetSelectionSchema>

export const CreativeAssetIdSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Name of the creative asset. This is a required field while inserting an asset. After insertion, this assetIdentifier is used to identify the uploaded asset. Characters in the name must be alphanumeric or one of the following: ".-_ ". Spaces are allowed.',
      })
      .exactOptional(),
    type: z
      .enum(['IMAGE', 'FLASH', 'VIDEO', 'HTML', 'HTML_IMAGE', 'AUDIO'])
      .meta({
        description:
          'Type of asset to upload. This is a required field. FLASH and IMAGE are no longer supported for new uploads. All image assets should use HTML_IMAGE.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Creative Asset ID.' })

export type CreativeAssetId = z.infer<typeof CreativeAssetIdSchema>

export const CreativeAssetSchema = z
  .object({
    actionScript3: z
      .boolean()
      .meta({
        description:
          'Whether ActionScript3 is enabled for the flash asset. This is a read-only field. Applicable to the following creative type: FLASH_INPAGE. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
      })
      .exactOptional(),
    active: z
      .boolean()
      .meta({
        description:
          'Whether the video or audio asset is active. This is a read-only field for VPAID_NON_LINEAR_VIDEO assets. Applicable to the following creative types: INSTREAM_AUDIO, INSTREAM_VIDEO and all VPAID.',
      })
      .exactOptional(),
    additionalSizes: z
      .array(SizeSchema)
      .meta({
        description:
          'Additional sizes associated with this creative asset. HTML5 asset generated by compatible software such as GWD will be able to support more sizes this creative asset can render.',
      })
      .exactOptional(),
    alignment: z
      .enum(['ALIGNMENT_TOP', 'ALIGNMENT_RIGHT', 'ALIGNMENT_BOTTOM', 'ALIGNMENT_LEFT'])
      .meta({
        description:
          'Possible alignments for an asset. This is a read-only field. Applicable to the following creative types: RICH_MEDIA_DISPLAY_MULTI_FLOATING_INTERSTITIAL .',
      })
      .exactOptional(),
    artworkType: z
      .enum([
        'ARTWORK_TYPE_FLASH',
        'ARTWORK_TYPE_HTML5',
        'ARTWORK_TYPE_MIXED',
        'ARTWORK_TYPE_IMAGE',
      ])
      .meta({
        description:
          'Artwork type of rich media creative. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA.',
      })
      .exactOptional(),
    assetIdentifier: CreativeAssetIdSchema.meta({
      description:
        'Identifier of this asset. This is the same identifier returned during creative asset insert operation. This is a required field. Applicable to all but the following creative types: all REDIRECT and TRACKING_TEXT.',
    }).exactOptional(),
    audioBitRate: z
      .int32()
      .meta({
        description:
          'Audio stream bit rate in kbps. This is a read-only field. Applicable to the following creative types: INSTREAM_AUDIO, INSTREAM_VIDEO and all VPAID.',
      })
      .exactOptional(),
    audioSampleRate: z
      .int32()
      .meta({
        description:
          'Audio sample bit rate in hertz. This is a read-only field. Applicable to the following creative types: INSTREAM_AUDIO, INSTREAM_VIDEO and all VPAID.',
      })
      .exactOptional(),
    backupImageExit: CreativeCustomEventSchema.meta({
      description:
        'Exit event configured for the backup image. Applicable to the following creative types: all RICH_MEDIA.',
    }).exactOptional(),
    bitRate: z
      .int32()
      .meta({
        description:
          'Detected bit-rate for audio or video asset. This is a read-only field. Applicable to the following creative types: INSTREAM_AUDIO, INSTREAM_VIDEO and all VPAID.',
      })
      .exactOptional(),
    childAssetType: z
      .enum([
        'CHILD_ASSET_TYPE_FLASH',
        'CHILD_ASSET_TYPE_VIDEO',
        'CHILD_ASSET_TYPE_IMAGE',
        'CHILD_ASSET_TYPE_DATA',
      ])
      .meta({
        description:
          'Rich media child asset type. This is a read-only field. Applicable to the following creative types: all VPAID.',
      })
      .exactOptional(),
    collapsedSize: SizeSchema.meta({
      description:
        'Size of an asset when collapsed. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA and all VPAID. Additionally, applicable to assets whose displayType is ASSET_DISPLAY_TYPE_EXPANDING or ASSET_DISPLAY_TYPE_PEEL_DOWN.',
    }).exactOptional(),
    companionCreativeIds: z
      .array(z.string())
      .meta({
        description:
          'List of companion creatives assigned to an in-stream video creative asset. Acceptable values include IDs of existing flash and image creatives. Applicable to INSTREAM_VIDEO creative type with dynamicAssetSelection set to true.',
      })
      .exactOptional(),
    customStartTimeValue: z
      .int32()
      .meta({
        description:
          'Custom start time in seconds for making the asset visible. Applicable to the following creative types: all RICH_MEDIA. Value must be greater than or equal to 0.',
      })
      .exactOptional(),
    detectedFeatures: z
      .array(
        z.enum([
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
      )
      .meta({
        description:
          'List of feature dependencies for the creative asset that are detected by Campaign Manager. Feature dependencies are features that a browser must be able to support in order to render your HTML5 creative correctly. This is a read-only, auto-generated field. Applicable to the following creative types: HTML5_BANNER. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
      })
      .exactOptional(),
    displayType: z
      .enum([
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
      ])
      .meta({
        description:
          'Type of rich media asset. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA.',
      })
      .exactOptional(),
    duration: z
      .int32()
      .meta({
        description:
          'Duration in seconds for which an asset will be displayed. Applicable to the following creative types: INSTREAM_AUDIO, INSTREAM_VIDEO and VPAID_LINEAR_VIDEO. Value must be greater than or equal to 1.',
      })
      .exactOptional(),
    durationType: z
      .enum(['ASSET_DURATION_TYPE_AUTO', 'ASSET_DURATION_TYPE_NONE', 'ASSET_DURATION_TYPE_CUSTOM'])
      .meta({
        description:
          'Duration type for which an asset will be displayed. Applicable to the following creative types: all RICH_MEDIA.',
      })
      .exactOptional(),
    expandedDimension: SizeSchema.meta({
      description:
        'Detected expanded dimension for video asset. This is a read-only field. Applicable to the following creative types: INSTREAM_VIDEO and all VPAID.',
    }).exactOptional(),
    fileSize: z
      .string()
      .meta({
        description:
          'File size associated with this creative asset. This is a read-only field. Applicable to all but the following creative types: all REDIRECT and TRACKING_TEXT.',
      })
      .exactOptional(),
    flashVersion: z
      .int32()
      .meta({
        description:
          'Flash version of the asset. This is a read-only field. Applicable to the following creative types: FLASH_INPAGE, all RICH_MEDIA, and all VPAID. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
      })
      .exactOptional(),
    frameRate: z
      .float32()
      .meta({
        description:
          'Video frame rate for video asset in frames per second. This is a read-only field. Applicable to the following creative types: INSTREAM_VIDEO and all VPAID.',
      })
      .exactOptional(),
    hideFlashObjects: z
      .boolean()
      .meta({
        description:
          'Whether to hide Flash objects flag for an asset. Applicable to the following creative types: all RICH_MEDIA.',
      })
      .exactOptional(),
    hideSelectionBoxes: z
      .boolean()
      .meta({
        description:
          'Whether to hide selection boxes flag for an asset. Applicable to the following creative types: all RICH_MEDIA.',
      })
      .exactOptional(),
    horizontallyLocked: z
      .boolean()
      .meta({
        description:
          'Whether the asset is horizontally locked. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Numeric ID of this creative asset. This is a required field and should not be modified. Applicable to all but the following creative types: all REDIRECT and TRACKING_TEXT.',
      })
      .exactOptional(),
    idDimensionValue: DimensionValueSchema.meta({
      description:
        'Dimension value for the ID of the asset. This is a read-only, auto-generated field.',
    }).exactOptional(),
    mediaDuration: z
      .float32()
      .meta({
        description:
          'Detected duration for audio or video asset. This is a read-only field. Applicable to the following creative types: INSTREAM_AUDIO, INSTREAM_VIDEO and all VPAID.',
      })
      .exactOptional(),
    mimeType: z
      .string()
      .meta({
        description:
          'Detected MIME type for audio or video asset. This is a read-only field. Applicable to the following creative types: INSTREAM_AUDIO, INSTREAM_VIDEO and all VPAID.',
      })
      .exactOptional(),
    offset: OffsetPositionSchema.meta({
      description:
        'Offset position for an asset in collapsed mode. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA and all VPAID. Additionally, only applicable to assets whose displayType is ASSET_DISPLAY_TYPE_EXPANDING or ASSET_DISPLAY_TYPE_PEEL_DOWN.',
    }).exactOptional(),
    orientation: z
      .enum(['LANDSCAPE', 'PORTRAIT', 'SQUARE'])
      .meta({
        description: 'Orientation of video asset. This is a read-only, auto-generated field.',
      })
      .exactOptional(),
    originalBackup: z
      .boolean()
      .meta({
        description:
          'Whether the backup asset is original or changed by the user in Campaign Manager. Applicable to the following creative types: all RICH_MEDIA.',
      })
      .exactOptional(),
    politeLoad: z
      .boolean()
      .meta({ description: 'Whether this asset is used as a polite load asset.' })
      .exactOptional(),
    position: OffsetPositionSchema.meta({
      description:
        'Offset position for an asset. Applicable to the following creative types: all RICH_MEDIA.',
    }).exactOptional(),
    positionLeftUnit: z
      .enum(['OFFSET_UNIT_PIXEL', 'OFFSET_UNIT_PERCENT', 'OFFSET_UNIT_PIXEL_FROM_CENTER'])
      .meta({
        description:
          'Offset left unit for an asset. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA.',
      })
      .exactOptional(),
    positionTopUnit: z
      .enum(['OFFSET_UNIT_PIXEL', 'OFFSET_UNIT_PERCENT', 'OFFSET_UNIT_PIXEL_FROM_CENTER'])
      .meta({
        description:
          'Offset top unit for an asset. This is a read-only field if the asset displayType is ASSET_DISPLAY_TYPE_OVERLAY. Applicable to the following creative types: all RICH_MEDIA.',
      })
      .exactOptional(),
    progressiveServingUrl: z
      .string()
      .meta({
        description:
          'Progressive URL for video asset. This is a read-only field. Applicable to the following creative types: INSTREAM_VIDEO and all VPAID.',
      })
      .exactOptional(),
    pushdown: z
      .boolean()
      .meta({
        description:
          'Whether the asset pushes down other content. Applicable to the following creative types: all RICH_MEDIA. Additionally, only applicable when the asset offsets are 0, the collapsedSize.width matches size.width, and the collapsedSize.height is less than size.height.',
      })
      .exactOptional(),
    pushdownDuration: z
      .float32()
      .meta({
        description:
          'Pushdown duration in seconds for an asset. Applicable to the following creative types: all RICH_MEDIA.Additionally, only applicable when the asset pushdown field is true, the offsets are 0, the collapsedSize.width matches size.width, and the collapsedSize.height is less than size.height. Acceptable values are 0 to 9.99, inclusive.',
      })
      .exactOptional(),
    role: z
      .enum([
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
      ])
      .meta({
        description:
          'Role of the asset in relation to creative. Applicable to all but the following creative types: all REDIRECT and TRACKING_TEXT. This is a required field. PRIMARY applies to DISPLAY, FLASH_INPAGE, HTML5_BANNER, IMAGE, DISPLAY_IMAGE_GALLERY, all RICH_MEDIA (which may contain multiple primary assets), and all VPAID creatives. BACKUP_IMAGE applies to FLASH_INPAGE, HTML5_BANNER, all RICH_MEDIA, and all VPAID creatives. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE. ADDITIONAL_IMAGE and ADDITIONAL_FLASH apply to FLASH_INPAGE creatives. OTHER refers to assets from sources other than Campaign Manager, such as Studio uploaded assets, applicable to all RICH_MEDIA and all VPAID creatives. PARENT_VIDEO refers to videos uploaded by the user in Campaign Manager and is applicable to INSTREAM_VIDEO and VPAID_LINEAR_VIDEO creatives. TRANSCODED_VIDEO refers to videos transcoded by Campaign Manager from PARENT_VIDEO assets and is applicable to INSTREAM_VIDEO and VPAID_LINEAR_VIDEO creatives. ALTERNATE_VIDEO refers to the Campaign Manager representation of child asset videos from Studio, and is applicable to VPAID_LINEAR_VIDEO creatives. These cannot be added or removed within Campaign Manager. For VPAID_LINEAR_VIDEO creatives, PARENT_VIDEO, TRANSCODED_VIDEO and ALTERNATE_VIDEO assets that are marked active serve as backup in case the VPAID creative cannot be served. Only PARENT_VIDEO assets can be added or removed for an INSTREAM_VIDEO or VPAID_LINEAR_VIDEO creative. PARENT_AUDIO refers to audios uploaded by the user in Campaign Manager and is applicable to INSTREAM_AUDIO creatives. TRANSCODED_AUDIO refers to audios transcoded by Campaign Manager from PARENT_AUDIO assets and is applicable to INSTREAM_AUDIO creatives. ',
      })
      .exactOptional(),
    size: SizeSchema.meta({
      description:
        'Size associated with this creative asset. This is a required field when applicable; however for IMAGE and FLASH_INPAGE, creatives if left blank, this field will be automatically set using the actual size of the associated image asset. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, FLASH_INPAGE, HTML5_BANNER, IMAGE, and all RICH_MEDIA. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
    }).exactOptional(),
    sslCompliant: z
      .boolean()
      .meta({
        description:
          'Whether the asset is SSL-compliant. This is a read-only field. Applicable to all but the following creative types: all REDIRECT and TRACKING_TEXT.',
      })
      .exactOptional(),
    startTimeType: z
      .enum(['ASSET_START_TIME_TYPE_NONE', 'ASSET_START_TIME_TYPE_CUSTOM'])
      .meta({
        description:
          'Initial wait time type before making the asset visible. Applicable to the following creative types: all RICH_MEDIA.',
      })
      .exactOptional(),
    streamingServingUrl: z
      .string()
      .meta({
        description:
          'Streaming URL for video asset. This is a read-only field. Applicable to the following creative types: INSTREAM_VIDEO and all VPAID.',
      })
      .exactOptional(),
    transparency: z
      .boolean()
      .meta({
        description:
          'Whether the asset is transparent. Applicable to the following creative types: all RICH_MEDIA. Additionally, only applicable to HTML5 assets.',
      })
      .exactOptional(),
    verticallyLocked: z
      .boolean()
      .meta({
        description:
          'Whether the asset is vertically locked. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA.',
      })
      .exactOptional(),
    windowMode: z
      .enum(['OPAQUE', 'WINDOW', 'TRANSPARENT'])
      .meta({
        description:
          'Window mode options for flash assets. Applicable to the following creative types: FLASH_INPAGE, RICH_MEDIA_DISPLAY_EXPANDING, RICH_MEDIA_IM_EXPAND, RICH_MEDIA_DISPLAY_BANNER, and RICH_MEDIA_INPAGE_FLOATING.',
      })
      .exactOptional(),
    zIndex: z
      .int32()
      .meta({
        description:
          'zIndex value of an asset. Applicable to the following creative types: all RICH_MEDIA.Additionally, only applicable to assets whose displayType is NOT one of the following types: ASSET_DISPLAY_TYPE_INPAGE or ASSET_DISPLAY_TYPE_OVERLAY. Acceptable values are -999999999 to 999999999, inclusive.',
      })
      .exactOptional(),
    zipFilename: z
      .string()
      .meta({
        description:
          'File name of zip file. This is a read-only field. Applicable to the following creative types: HTML5_BANNER.',
      })
      .exactOptional(),
    zipFilesize: z
      .string()
      .meta({
        description:
          'Size of zip file. This is a read-only field. Applicable to the following creative types: HTML5_BANNER.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Creative Asset.' })

export type CreativeAsset = z.infer<typeof CreativeAssetSchema>

export const CreativeFieldAssignmentSchema = z
  .object({
    creativeFieldId: z.string().meta({ description: 'ID of the creative field.' }).exactOptional(),
    creativeFieldValueId: z
      .string()
      .meta({ description: 'ID of the creative field value.' })
      .exactOptional(),
  })
  .meta({ description: 'Creative Field Assignment.' })

export type CreativeFieldAssignment = z.infer<typeof CreativeFieldAssignmentSchema>

export const FsCommandSchema = z
  .object({
    left: z
      .int32()
      .meta({
        description:
          'Distance from the left of the browser.Applicable when positionOption is DISTANCE_FROM_TOP_LEFT_CORNER.',
      })
      .exactOptional(),
    positionOption: z
      .enum(['CENTERED', 'DISTANCE_FROM_TOP_LEFT_CORNER'])
      .meta({ description: 'Position in the browser where the window will open.' })
      .exactOptional(),
    top: z
      .int32()
      .meta({
        description:
          'Distance from the top of the browser. Applicable when positionOption is DISTANCE_FROM_TOP_LEFT_CORNER.',
      })
      .exactOptional(),
    windowHeight: z.int32().meta({ description: 'Height of the window.' }).exactOptional(),
    windowWidth: z.int32().meta({ description: 'Width of the window.' }).exactOptional(),
  })
  .meta({ description: 'FsCommand.' })

export type FsCommand = z.infer<typeof FsCommandSchema>

export const ObaIconSchema = z
  .object({
    iconClickThroughUrl: z
      .string()
      .meta({ description: 'URL to redirect to when an OBA icon is clicked.' })
      .exactOptional(),
    iconClickTrackingUrl: z
      .string()
      .meta({ description: 'URL to track click when an OBA icon is clicked.' })
      .exactOptional(),
    iconViewTrackingUrl: z
      .string()
      .meta({ description: 'URL to track view when an OBA icon is clicked.' })
      .exactOptional(),
    program: z
      .string()
      .meta({
        description:
          'Identifies the industry initiative that the icon supports. For example, AdChoices.',
      })
      .exactOptional(),
    resourceUrl: z
      .string()
      .meta({
        description:
          'OBA icon resource URL. Campaign Manager only supports image and JavaScript icons. Learn more',
      })
      .exactOptional(),
    size: SizeSchema.meta({ description: 'OBA icon size.' }).exactOptional(),
    xPosition: z
      .string()
      .meta({ description: 'OBA icon x coordinate position. Accepted values are left or right.' })
      .exactOptional(),
    yPosition: z
      .string()
      .meta({ description: 'OBA icon y coordinate position. Accepted values are top or bottom.' })
      .exactOptional(),
  })
  .meta({ description: 'Online Behavioral Advertiser icon.' })

export type ObaIcon = z.infer<typeof ObaIconSchema>

export const VideoOffsetSchema = z
  .object({
    offsetPercentage: z
      .int32()
      .meta({
        description:
          'Duration, as a percentage of video duration. Do not set when offsetSeconds is set. Acceptable values are 0 to 100, inclusive.',
      })
      .exactOptional(),
    offsetSeconds: z
      .int32()
      .meta({
        description:
          'Duration, in seconds. Do not set when offsetPercentage is set. Acceptable values are 0 to 86399, inclusive.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Video Offset' })

export type VideoOffset = z.infer<typeof VideoOffsetSchema>

export const ThirdPartyTrackingUrlSchema = z
  .object({
    thirdPartyUrlType: z
      .enum([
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
      ])
      .meta({
        description: 'Third-party URL type for in-stream video and in-stream audio creatives.',
      })
      .exactOptional(),
    url: z
      .string()
      .meta({ description: 'URL for the specified third-party URL type.' })
      .exactOptional(),
  })
  .meta({ description: 'Third-party Tracking URL.' })

export type ThirdPartyTrackingUrl = z.infer<typeof ThirdPartyTrackingUrlSchema>

export const UniversalAdIdSchema = z
  .object({
    registry: z
      .enum(['OTHER', 'AD_ID_OFFICIAL', 'CLEARCAST', 'DCM'])
      .meta({ description: 'Registry used for the Ad ID value.' })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'ID value for this creative. Only alphanumeric characters and the following symbols are valid: "_/\\-". Maximum length is 64 characters. Read only when registry is DCM.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A Universal Ad ID as per the VAST 4.0 spec. Applicable to the following creative types: INSTREAM_AUDIO, INSTREAM_VIDEO and VPAID.',
  })

export type UniversalAdId = z.infer<typeof UniversalAdIdSchema>

export const CreativeSchema = z
  .object({
    accountId: z
      .string()
      .meta({
        description:
          'Account ID of this creative. This field, if left unset, will be auto-generated for both insert and update operations. Applicable to all creative types.',
      })
      .exactOptional(),
    active: z
      .boolean()
      .meta({ description: 'Whether the creative is active. Applicable to all creative types.' })
      .exactOptional(),
    adParameters: z
      .string()
      .meta({
        description:
          'Ad parameters user for VPAID creative. This is a read-only field. Applicable to the following creative types: all VPAID.',
      })
      .exactOptional(),
    adTagKeys: z
      .array(z.string())
      .meta({
        description:
          'Keywords for a Rich Media creative. Keywords let you customize the creative settings of a Rich Media ad running on your site without having to contact the advertiser. You can use keywords to dynamically change the look or functionality of a creative. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
      })
      .exactOptional(),
    additionalSizes: z
      .array(SizeSchema)
      .meta({
        description:
          'Additional sizes associated with a responsive creative. When inserting or updating a creative either the size ID field or size width and height fields can be used. Applicable to DISPLAY creatives when the primary asset type is HTML_IMAGE.',
      })
      .exactOptional(),
    advertiserId: z
      .string()
      .meta({
        description:
          'Advertiser ID of this creative. This is a required field. Applicable to all creative types.',
      })
      .exactOptional(),
    allowScriptAccess: z
      .boolean()
      .meta({
        description:
          'Whether script access is allowed for this creative. This is a read-only and deprecated field which will automatically be set to true on update. Applicable to the following creative types: FLASH_INPAGE.',
      })
      .exactOptional(),
    archived: z
      .boolean()
      .meta({ description: 'Whether the creative is archived. Applicable to all creative types.' })
      .exactOptional(),
    artworkType: z
      .enum([
        'ARTWORK_TYPE_FLASH',
        'ARTWORK_TYPE_HTML5',
        'ARTWORK_TYPE_MIXED',
        'ARTWORK_TYPE_IMAGE',
      ])
      .meta({
        description:
          'Type of artwork used for the creative. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
      })
      .exactOptional(),
    authoringSource: z
      .enum([
        'CREATIVE_AUTHORING_SOURCE_DCM',
        'CREATIVE_AUTHORING_SOURCE_DBM',
        'CREATIVE_AUTHORING_SOURCE_STUDIO',
        'CREATIVE_AUTHORING_SOURCE_GWD',
        'CREATIVE_AUTHORING_SOURCE_ACS',
      ])
      .meta({
        description:
          'Source application where creative was authored. Presently, only DBM authored creatives will have this field set. Applicable to all creative types.',
      })
      .exactOptional(),
    authoringTool: z
      .enum(['NINJA', 'SWIFFY'])
      .meta({
        description:
          'Authoring tool for HTML5 banner creatives. This is a read-only field. Applicable to the following creative types: HTML5_BANNER.',
      })
      .exactOptional(),
    autoAdvanceImages: z
      .boolean()
      .meta({
        description:
          'Whether images are automatically advanced for image gallery creatives. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY.',
      })
      .exactOptional(),
    backgroundColor: z
      .string()
      .meta({
        description:
          'The 6-character HTML color code, beginning with #, for the background of the window area where the Flash file is displayed. Default is white. Applicable to the following creative types: FLASH_INPAGE.',
      })
      .exactOptional(),
    backupImageClickThroughUrl: CreativeClickThroughUrlSchema.meta({
      description:
        'Click-through URL for backup image. Applicable to ENHANCED_BANNER when the primary asset type is not HTML_IMAGE.',
    }).exactOptional(),
    backupImageFeatures: z
      .array(
        z.enum([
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
      )
      .meta({
        description:
          "List of feature dependencies that will cause a backup image to be served if the browser that serves the ad does not support them. Feature dependencies are features that a browser must be able to support in order to render your HTML5 creative asset correctly. This field is initially auto-generated to contain all features detected by Campaign Manager for all the assets of this creative and can then be modified by the client. To reset this field, copy over all the creativeAssets' detected features. Applicable to the following creative types: HTML5_BANNER. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.",
      })
      .exactOptional(),
    backupImageReportingLabel: z
      .string()
      .meta({
        description:
          'Reporting label used for HTML5 banner backup image. Applicable to the following creative types: DISPLAY when the primary asset type is not HTML_IMAGE.',
      })
      .exactOptional(),
    backupImageTargetWindow: TargetWindowSchema.meta({
      description:
        'Target window for backup image. Applicable to the following creative types: FLASH_INPAGE and HTML5_BANNER. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
    }).exactOptional(),
    clickTags: z
      .array(ClickTagSchema)
      .meta({
        description:
          'Click tags of the creative. For DISPLAY, FLASH_INPAGE, and HTML5_BANNER creatives, this is a subset of detected click tags for the assets associated with this creative. After creating a flash asset, detected click tags will be returned in the creativeAssetMetadata. When inserting the creative, populate the creative clickTags field using the creativeAssetMetadata.clickTags field. For DISPLAY_IMAGE_GALLERY creatives, there should be exactly one entry in this list for each image creative asset. A click tag is matched with a corresponding creative asset by matching the clickTag.name field with the creativeAsset.assetIdentifier.name field. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, FLASH_INPAGE, HTML5_BANNER. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
      })
      .exactOptional(),
    commercialId: z
      .string()
      .meta({
        description:
          'Industry standard ID assigned to creative for reach and frequency. Applicable to INSTREAM_VIDEO_REDIRECT creatives.',
      })
      .exactOptional(),
    companionCreatives: z
      .array(z.string())
      .meta({
        description:
          'List of companion creatives assigned to an in-Stream video creative. Acceptable values include IDs of existing flash and image creatives. Applicable to the following creative types: all VPAID, all INSTREAM_AUDIO and all INSTREAM_VIDEO with dynamicAssetSelection set to false.',
      })
      .exactOptional(),
    compatibility: z
      .array(
        z.enum([
          'DISPLAY',
          'DISPLAY_INTERSTITIAL',
          'APP',
          'APP_INTERSTITIAL',
          'IN_STREAM_VIDEO',
          'IN_STREAM_AUDIO',
        ]),
      )
      .meta({
        description:
          'Compatibilities associated with this creative. This is a read-only field. DISPLAY and DISPLAY_INTERSTITIAL refer to rendering either on desktop or on mobile devices or in mobile apps for regular or interstitial ads, respectively. APP and APP_INTERSTITIAL are for rendering in mobile apps. Only pre-existing creatives may have these compatibilities since new creatives will either be assigned DISPLAY or DISPLAY_INTERSTITIAL instead. IN_STREAM_VIDEO refers to rendering in in-stream video ads developed with the VAST standard. IN_STREAM_AUDIO refers to rendering in in-stream audio ads developed with the VAST standard. Applicable to all creative types. Acceptable values are: - "APP" - "APP_INTERSTITIAL" - "IN_STREAM_VIDEO" - "IN_STREAM_AUDIO" - "DISPLAY" - "DISPLAY_INTERSTITIAL" ',
      })
      .exactOptional(),
    convertFlashToHtml5: z
      .boolean()
      .meta({
        description:
          "Whether Flash assets associated with the creative need to be automatically converted to HTML5. This flag is enabled by default and users can choose to disable it if they don't want the system to generate and use HTML5 asset for this creative. Applicable to the following creative type: FLASH_INPAGE. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.",
      })
      .exactOptional(),
    counterCustomEvents: z
      .array(CreativeCustomEventSchema)
      .meta({
        description:
          'List of counter events configured for the creative. For DISPLAY_IMAGE_GALLERY creatives, these are read-only and auto-generated from clickTags. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, all RICH_MEDIA, and all VPAID.',
      })
      .exactOptional(),
    creativeAssetSelection: CreativeAssetSelectionSchema.meta({
      description: 'Required if dynamicAssetSelection is true.',
    }).exactOptional(),
    creativeAssets: z
      .array(CreativeAssetSchema)
      .meta({
        description:
          'Assets associated with a creative. Applicable to all but the following creative types: INTERNAL_REDIRECT, INTERSTITIAL_INTERNAL_REDIRECT, and REDIRECT',
      })
      .exactOptional(),
    creativeFieldAssignments: z
      .array(CreativeFieldAssignmentSchema)
      .meta({
        description:
          'Creative field assignments for this creative. Applicable to all creative types.',
      })
      .exactOptional(),
    customKeyValues: z
      .array(z.string())
      .meta({
        description:
          'Custom key-values for a Rich Media creative. Key-values let you customize the creative settings of a Rich Media ad running on your site without having to contact the advertiser. You can use key-values to dynamically change the look or functionality of a creative. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
      })
      .exactOptional(),
    dynamicAssetSelection: z
      .boolean()
      .meta({
        description:
          'Set this to true to enable the use of rules to target individual assets in this creative. When set to true creativeAssetSelection must be set. This also controls asset-level companions. When this is true, companion creatives should be assigned to creative assets. Learn more. Applicable to INSTREAM_VIDEO creatives.',
      })
      .exactOptional(),
    exitCustomEvents: z
      .array(CreativeCustomEventSchema)
      .meta({
        description:
          'List of exit events configured for the creative. For DISPLAY and DISPLAY_IMAGE_GALLERY creatives, these are read-only and auto-generated from clickTags, For DISPLAY, an event is also created from the backupImageReportingLabel. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, all RICH_MEDIA, and all VPAID. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
      })
      .exactOptional(),
    fsCommand: FsCommandSchema.meta({
      description:
        'OpenWindow FSCommand of this creative. This lets the SWF file communicate with either Flash Player or the program hosting Flash Player, such as a web browser. This is only triggered if allowScriptAccess field is true. Applicable to the following creative types: FLASH_INPAGE.',
    }).exactOptional(),
    htmlCode: z
      .string()
      .meta({
        description:
          'HTML code for the creative. This is a required field when applicable. This field is ignored if htmlCodeLocked is true. Applicable to the following creative types: all CUSTOM, FLASH_INPAGE, and HTML5_BANNER, and all RICH_MEDIA.',
      })
      .exactOptional(),
    htmlCodeLocked: z
      .boolean()
      .meta({
        description:
          'Whether HTML code is generated by Campaign Manager or manually entered. Set to true to ignore changes to htmlCode. Applicable to the following creative types: FLASH_INPAGE and HTML5_BANNER.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'ID of this creative. This is a read-only, auto-generated field. Applicable to all creative types.',
      })
      .exactOptional(),
    idDimensionValue: DimensionValueSchema.meta({
      description:
        'Dimension value for the ID of this creative. This is a read-only field. Applicable to all creative types.',
    }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creative".',
      })
      .exactOptional(),
    lastModifiedInfo: LastModifiedInfoSchema.meta({
      description:
        'Creative last modification information. This is a read-only field. Applicable to all creative types.',
    }).exactOptional(),
    latestTraffickedCreativeId: z
      .string()
      .meta({
        description:
          'Latest Studio trafficked creative ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
      })
      .exactOptional(),
    mediaDescription: z
      .string()
      .meta({
        description:
          'Description of the audio or video ad. Applicable to the following creative types: all INSTREAM_VIDEO, INSTREAM_AUDIO, and all VPAID.',
      })
      .exactOptional(),
    mediaDuration: z
      .float32()
      .meta({
        description:
          'Creative audio or video duration in seconds. This is a read-only field. Applicable to the following creative types: INSTREAM_VIDEO, INSTREAM_AUDIO, all RICH_MEDIA, and all VPAID.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of the creative. This is a required field and must be less than 256 characters long. Applicable to all creative types.',
      })
      .exactOptional(),
    obaIcon: ObaIconSchema.meta({
      description:
        'Online behavioral advertising icon to be added to the creative. Applicable to the following creative types: all INSTREAM_VIDEO.',
    }).exactOptional(),
    overrideCss: z
      .string()
      .meta({
        description:
          'Override CSS value for rich media creatives. Applicable to the following creative types: all RICH_MEDIA.',
      })
      .exactOptional(),
    progressOffset: VideoOffsetSchema.meta({
      description:
        'Amount of time to play the video before counting a view. Applicable to the following creative types: all INSTREAM_VIDEO.',
    }).exactOptional(),
    redirectUrl: z
      .string()
      .meta({
        description:
          'URL of hosted image or hosted video or another ad tag. For INSTREAM_VIDEO_REDIRECT creatives this is the in-stream video redirect URL. The standard for a VAST (Video Ad Serving Template) ad response allows for a redirect link to another VAST 2.0 or 3.0 call. This is a required field when applicable. Applicable to the following creative types: DISPLAY_REDIRECT, INTERNAL_REDIRECT, INTERSTITIAL_INTERNAL_REDIRECT, and INSTREAM_VIDEO_REDIRECT',
      })
      .exactOptional(),
    renderingId: z
      .string()
      .meta({
        description:
          'ID of current rendering version. This is a read-only field. Applicable to all creative types.',
      })
      .exactOptional(),
    renderingIdDimensionValue: DimensionValueSchema.meta({
      description:
        'Dimension value for the rendering ID of this creative. This is a read-only field. Applicable to all creative types.',
    }).exactOptional(),
    requiredFlashPluginVersion: z
      .string()
      .meta({
        description:
          'The minimum required Flash plugin version for this creative. For example, 11.2.202.235. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
      })
      .exactOptional(),
    requiredFlashVersion: z
      .int32()
      .meta({
        description:
          'The internal Flash version for this creative as calculated by Studio. This is a read-only field. Applicable to the following creative types: FLASH_INPAGE all RICH_MEDIA, and all VPAID. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
      })
      .exactOptional(),
    size: SizeSchema.meta({
      description:
        'Size associated with this creative. When inserting or updating a creative either the size ID field or size width and height fields can be used. This is a required field when applicable; however for IMAGE, FLASH_INPAGE creatives, and for DISPLAY creatives with a primary asset of type HTML_IMAGE, if left blank, this field will be automatically set using the actual size of the associated image assets. Applicable to the following creative types: DISPLAY, DISPLAY_IMAGE_GALLERY, FLASH_INPAGE, HTML5_BANNER, IMAGE, and all RICH_MEDIA.',
    }).exactOptional(),
    skipOffset: VideoOffsetSchema.meta({
      description:
        'Amount of time to play the video before the skip button appears. Applicable to the following creative types: all INSTREAM_VIDEO.',
    }).exactOptional(),
    skippable: z
      .boolean()
      .meta({
        description:
          'Whether the user can choose to skip the creative. Applicable to the following creative types: all INSTREAM_VIDEO and all VPAID.',
      })
      .exactOptional(),
    sslCompliant: z
      .boolean()
      .meta({
        description:
          'Whether the creative is SSL-compliant. This is a read-only field. Applicable to all creative types.',
      })
      .exactOptional(),
    sslOverride: z
      .boolean()
      .meta({
        description:
          "Whether creative should be treated as SSL compliant even if the system scan shows it's not. Applicable to all creative types.",
      })
      .exactOptional(),
    studioAdvertiserId: z
      .string()
      .meta({
        description:
          'Studio advertiser ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
      })
      .exactOptional(),
    studioCreativeId: z
      .string()
      .meta({
        description:
          'Studio creative ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
      })
      .exactOptional(),
    studioTraffickedCreativeId: z
      .string()
      .meta({
        description:
          'Studio trafficked creative ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
      })
      .exactOptional(),
    subaccountId: z
      .string()
      .meta({
        description:
          'Subaccount ID of this creative. This field, if left unset, will be auto-generated for both insert and update operations. Applicable to all creative types.',
      })
      .exactOptional(),
    thirdPartyBackupImageImpressionsUrl: z
      .string()
      .meta({
        description:
          'Third-party URL used to record backup image impressions. Applicable to the following creative types: all RICH_MEDIA.',
      })
      .exactOptional(),
    thirdPartyRichMediaImpressionsUrl: z
      .string()
      .meta({
        description:
          'Third-party URL used to record rich media impressions. Applicable to the following creative types: all RICH_MEDIA.',
      })
      .exactOptional(),
    thirdPartyUrls: z
      .array(ThirdPartyTrackingUrlSchema)
      .meta({
        description:
          'Third-party URLs for tracking in-stream creative events. Applicable to the following creative types: all INSTREAM_VIDEO, all INSTREAM_AUDIO, and all VPAID.',
      })
      .exactOptional(),
    timerCustomEvents: z
      .array(CreativeCustomEventSchema)
      .meta({
        description:
          'List of timer events configured for the creative. For DISPLAY_IMAGE_GALLERY creatives, these are read-only and auto-generated from clickTags. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, all RICH_MEDIA, and all VPAID. Applicable to DISPLAY when the primary asset is not HTML_IMAGE.',
      })
      .exactOptional(),
    totalFileSize: z
      .string()
      .meta({
        description:
          'Combined size of all creative assets. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
      })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({
        description:
          'Type of this creative. This is a required field. Applicable to all creative types. *Note:* FLASH_INPAGE, HTML5_BANNER, and IMAGE are only used for existing creatives. New creatives should use DISPLAY as a replacement for these types.',
      })
      .exactOptional(),
    universalAdId: UniversalAdIdSchema.meta({
      description:
        'A Universal Ad ID as per the VAST 4.0 spec. Applicable to the following creative types: INSTREAM_AUDIO and INSTREAM_VIDEO and VPAID.',
    }).exactOptional(),
    version: z
      .int32()
      .meta({
        description:
          'The version number helps you keep track of multiple versions of your creative in your reports. The version number will always be auto-generated during insert operations to start at 1. For tracking creatives the version cannot be incremented and will always remain at 1. For all other creative types the version can be incremented only by 1 during update operations. In addition, the version will be automatically incremented by 1 when undergoing Rich Media creative merging. Applicable to all creative types.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains properties of a Creative.' })

export type Creative = z.infer<typeof CreativeSchema>

export const CreativeAssetMetadataSchema = z
  .object({
    assetIdentifier: CreativeAssetIdSchema.meta({
      description: 'ID of the creative asset. This is a required field.',
    }).exactOptional(),
    clickTags: z
      .array(ClickTagSchema)
      .meta({
        description:
          'List of detected click tags for assets. This is a read-only, auto-generated field. This field is empty for a rich media asset.',
      })
      .exactOptional(),
    counterCustomEvents: z
      .array(CreativeCustomEventSchema)
      .meta({
        description:
          'List of counter events configured for the asset. This is a read-only, auto-generated field and only applicable to a rich media asset.',
      })
      .exactOptional(),
    detectedFeatures: z
      .array(
        z.enum([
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
      )
      .meta({
        description:
          'List of feature dependencies for the creative asset that are detected by Campaign Manager. Feature dependencies are features that a browser must be able to support in order to render your HTML5 creative correctly. This is a read-only, auto-generated field.',
      })
      .exactOptional(),
    exitCustomEvents: z
      .array(CreativeCustomEventSchema)
      .meta({
        description:
          'List of exit events configured for the asset. This is a read-only, auto-generated field and only applicable to a rich media asset.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Numeric ID of the asset. This is a read-only, auto-generated field.' })
      .exactOptional(),
    idDimensionValue: DimensionValueSchema.meta({
      description:
        'Dimension value for the numeric ID of the asset. This is a read-only, auto-generated field.',
    }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeAssetMetadata".',
      })
      .exactOptional(),
    richMedia: z
      .boolean()
      .meta({
        description:
          'True if the uploaded asset is a rich media asset. This is a read-only, auto-generated field.',
      })
      .exactOptional(),
    timerCustomEvents: z
      .array(CreativeCustomEventSchema)
      .meta({
        description:
          'List of timer events configured for the asset. This is a read-only, auto-generated field and only applicable to a rich media asset.',
      })
      .exactOptional(),
    warnedValidationRules: z
      .array(
        z.enum([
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
      )
      .meta({
        description:
          'Rules validated during code generation that generated a warning. This is a read-only, auto-generated field. Possible values are: - "ADMOB_REFERENCED" - "ASSET_FORMAT_UNSUPPORTED_DCM" - "ASSET_INVALID" - "CLICK_TAG_HARD_CODED" - "CLICK_TAG_INVALID" - "CLICK_TAG_IN_GWD" - "CLICK_TAG_MISSING" - "CLICK_TAG_MORE_THAN_ONE" - "CLICK_TAG_NON_TOP_LEVEL" - "COMPONENT_UNSUPPORTED_DCM" - "ENABLER_UNSUPPORTED_METHOD_DCM" - "EXTERNAL_FILE_REFERENCED" - "FILE_DETAIL_EMPTY" - "FILE_TYPE_INVALID" - "GWD_PROPERTIES_INVALID" - "HTML5_FEATURE_UNSUPPORTED" - "LINKED_FILE_NOT_FOUND" - "MAX_FLASH_VERSION_11" - "MRAID_REFERENCED" - "NOT_SSL_COMPLIANT" - "ORPHANED_ASSET" - "PRIMARY_HTML_MISSING" - "SVG_INVALID" - "ZIP_INVALID" ',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'CreativeAssets contains properties of a creative asset file which will be uploaded or has already been uploaded. Refer to the creative sample code for how to upload assets and insert a creative.',
  })

export type CreativeAssetMetadata = z.infer<typeof CreativeAssetMetadataSchema>

export const CreativeFieldSchema = z
  .object({
    accountId: z
      .string()
      .meta({
        description:
          'Account ID of this creative field. This is a read-only field that can be left blank.',
      })
      .exactOptional(),
    advertiserId: z
      .string()
      .meta({
        description: 'Advertiser ID of this creative field. This is a required field on insertion.',
      })
      .exactOptional(),
    advertiserIdDimensionValue: DimensionValueSchema.meta({
      description:
        'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
    }).exactOptional(),
    id: z
      .string()
      .meta({
        description: 'ID of this creative field. This is a read-only, auto-generated field.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeField".',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of this creative field. This is a required field and must be less than 256 characters long and unique among creative fields of the same advertiser.',
      })
      .exactOptional(),
    subaccountId: z
      .string()
      .meta({
        description:
          'Subaccount ID of this creative field. This is a read-only field that can be left blank.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains properties of a creative field.' })

export type CreativeField = z.infer<typeof CreativeFieldSchema>

export const CreativeFieldValueSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'ID of this creative field value. This is a read-only, auto-generated field.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeFieldValue".',
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'Value of this creative field value. It needs to be less than 256 characters in length and unique per creative field.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains properties of a creative field value.' })

export type CreativeFieldValue = z.infer<typeof CreativeFieldValueSchema>

export const CreativeFieldValuesListResponseSchema = z
  .object({
    creativeFieldValues: z
      .array(CreativeFieldValueSchema)
      .meta({ description: 'Creative field value collection.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeFieldValuesListResponse".',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Pagination token to be used for the next list operation.' })
      .exactOptional(),
  })
  .meta({ description: 'Creative Field Value List Response' })

export type CreativeFieldValuesListResponse = z.infer<typeof CreativeFieldValuesListResponseSchema>

export const CreativeFieldsListResponseSchema = z
  .object({
    creativeFields: z
      .array(CreativeFieldSchema)
      .meta({ description: 'Creative field collection.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeFieldsListResponse".',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Pagination token to be used for the next list operation.' })
      .exactOptional(),
  })
  .meta({ description: 'Creative Field List Response' })

export type CreativeFieldsListResponse = z.infer<typeof CreativeFieldsListResponseSchema>

export const CreativeGroupSchema = z
  .object({
    accountId: z
      .string()
      .meta({
        description:
          'Account ID of this creative group. This is a read-only field that can be left blank.',
      })
      .exactOptional(),
    advertiserId: z
      .string()
      .meta({
        description: 'Advertiser ID of this creative group. This is a required field on insertion.',
      })
      .exactOptional(),
    advertiserIdDimensionValue: DimensionValueSchema.meta({
      description:
        'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
    }).exactOptional(),
    groupNumber: z
      .int32()
      .meta({
        description:
          'Subgroup of the creative group. Assign your creative groups to a subgroup in order to filter or manage them more easily. This field is required on insertion and is read-only after insertion. Acceptable values are 1 to 2, inclusive.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'ID of this creative group. This is a read-only, auto-generated field.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeGroup".',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of this creative group. This is a required field and must be less than 256 characters long and unique among creative groups of the same advertiser.',
      })
      .exactOptional(),
    subaccountId: z
      .string()
      .meta({
        description:
          'Subaccount ID of this creative group. This is a read-only field that can be left blank.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains properties of a creative group.' })

export type CreativeGroup = z.infer<typeof CreativeGroupSchema>

export const CreativeGroupsListResponseSchema = z
  .object({
    creativeGroups: z
      .array(CreativeGroupSchema)
      .meta({ description: 'Creative group collection.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeGroupsListResponse".',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Pagination token to be used for the next list operation.' })
      .exactOptional(),
  })
  .meta({ description: 'Creative Group List Response' })

export type CreativeGroupsListResponse = z.infer<typeof CreativeGroupsListResponseSchema>

export const CreativesListResponseSchema = z
  .object({
    creatives: z
      .array(CreativeSchema)
      .meta({ description: 'Creative collection.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativesListResponse".',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Pagination token to be used for the next list operation.' })
      .exactOptional(),
  })
  .meta({ description: 'Creative List Response' })

export type CreativesListResponse = z.infer<typeof CreativesListResponseSchema>

export const CustomEventClickAnnotationSchema = z
  .object({
    gclid: z
      .string()
      .meta({
        description:
          'The Google click ID. Use this field to annotate the click associated with the gclid.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEventClickAnnotation".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Annotate a click event.' })

export type CustomEventClickAnnotation = z.infer<typeof CustomEventClickAnnotationSchema>

export const CustomEventImpressionAnnotationSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEventImpressionAnnotation".',
      })
      .exactOptional(),
    pathImpressionId: z
      .string()
      .meta({
        description:
          'The path impression ID. Use this field to annotate the impression associated with the pathImpressionId.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Annotate an impression.' })

export type CustomEventImpressionAnnotation = z.infer<typeof CustomEventImpressionAnnotationSchema>

export const CustomVariableSchema = z
  .object({
    index: z.string().meta({ description: 'The index of the custom variable.' }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customVariable".',
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'The value of the custom variable. The length of string must not exceed 50 characters.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Custom variable.' })

export type CustomVariable = z.infer<typeof CustomVariableSchema>

export const DV3IdsSchema = z
  .object({
    dvCampaignId: z.string().meta({ description: 'Campaign ID for DV360.' }).exactOptional(),
    dvCreativeId: z.string().meta({ description: 'Creative ID for DV360.' }).exactOptional(),
    dvInsertionOrderId: z
      .string()
      .meta({ description: 'Insertion Order ID for DV360.' })
      .exactOptional(),
    dvLineItemId: z.string().meta({ description: 'Line Item ID for DV360.' }).exactOptional(),
    dvSiteId: z.string().meta({ description: 'Site ID for DV360.' }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#dV3Ids".',
      })
      .exactOptional(),
  })
  .meta({ description: 'DV360 IDs related to the custom event.' })

export type DV3Ids = z.infer<typeof DV3IdsSchema>

export const CustomEventInsertSchema = z
  .object({
    cmDimensions: CampaignManagerIdsSchema.meta({
      description: 'Campaign Manager dimensions associated with the event.',
    }).exactOptional(),
    dv3Dimensions: DV3IdsSchema.meta({
      description: 'DV360 dimensions associated with the event.',
    }).exactOptional(),
    insertEventType: z
      .enum(['UNKNOWN', 'IMPRESSION', 'CLICK'])
      .meta({ description: 'The type of event to insert.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEventInsert".',
      })
      .exactOptional(),
    matchId: z
      .string()
      .meta({
        description:
          'The match ID field. A match ID is your own first-party identifier that has been synced with Google using the match ID feature in Floodlight. This field is mutually exclusive with mobileDeviceId, and at least one of the two fields is required.',
      })
      .exactOptional(),
    mobileDeviceId: z
      .string()
      .meta({
        description:
          'The mobile device ID. This field is mutually exclusive with matchId, and at least one of the two fields is required.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Custom event to be inserted.' })

export type CustomEventInsert = z.infer<typeof CustomEventInsertSchema>

export const CustomEventSchema = z
  .object({
    annotateClickEvent: CustomEventClickAnnotationSchema.meta({
      description:
        'Annotate a click event. This field is mutually exclusive with insertEvent and annotateImpressionEvent. This or insertEvent and annotateImpressionEvent is a required field.',
    }).exactOptional(),
    annotateImpressionEvent: CustomEventImpressionAnnotationSchema.meta({
      description:
        'Annotate an impression. This field is mutually exclusive with insertEvent and annotateClickEvent. This or insertEvent and annotateClickEvent is a required field.',
    }).exactOptional(),
    customVariables: z
      .array(CustomVariableSchema)
      .meta({ description: 'Custom variables associated with the event.' })
      .exactOptional(),
    eventType: z
      .enum(['UNKNOWN', 'INSERT', 'ANNOTATE'])
      .meta({
        description:
          'The type of event. If INSERT, the fields in insertEvent need to be populated. If ANNOTATE, the fields in either annotateClickEvent or annotateImpressionEvent need to be populated.',
      })
      .exactOptional(),
    floodlightConfigurationId: z
      .string()
      .meta({
        description:
          'Floodlight configuration ID of the advertiser the event is linked to. This is a required field.',
      })
      .exactOptional(),
    insertEvent: CustomEventInsertSchema.meta({
      description:
        'Insert custom event. This field is mutually exclusive with annotateClickEvent and annotateImpressionEvent. This or annotateClickEvent and annotateImpressionEvent is a required field.',
    }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEvent".',
      })
      .exactOptional(),
    ordinal: z
      .string()
      .meta({ description: 'The ordinal of this custom event. This is a required field.' })
      .exactOptional(),
    timestampMicros: z
      .string()
      .meta({
        description:
          'The timestamp of this custom event, in Unix epoch micros. This is a required field.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Experimental feature (no support provided) A custom event represents a third party impression, a third party click, an annotation on a first party impression, or an annotation on a first party click.',
  })

export type CustomEvent = z.infer<typeof CustomEventSchema>

export const CustomEventErrorSchema = z
  .object({
    code: z
      .enum(['UNKNOWN', 'INVALID_ARGUMENT', 'INTERNAL', 'PERMISSION_DENIED', 'NOT_FOUND'])
      .meta({ description: 'The error code.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEventError".',
      })
      .exactOptional(),
    message: z.string().meta({ description: 'A description of the error.' }).exactOptional(),
  })
  .meta({ description: 'The error code and description for a custom event that failed to insert.' })

export type CustomEventError = z.infer<typeof CustomEventErrorSchema>

export const CustomEventStatusSchema = z
  .object({
    customEvent: CustomEventSchema.meta({
      description: 'The original custom event that was inserted.',
    }).exactOptional(),
    errors: z
      .array(CustomEventErrorSchema)
      .meta({ description: 'A list of errors related to this custom event.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEventStatus".',
      })
      .exactOptional(),
  })
  .meta({
    description: 'The original custom event that was inserted and whether there were any errors.',
  })

export type CustomEventStatus = z.infer<typeof CustomEventStatusSchema>

export const CustomEventsBatchInsertRequestSchema = z
  .object({
    customEvents: z
      .array(CustomEventSchema)
      .meta({ description: 'The set of custom events to insert.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEventsBatchInsertRequest".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Insert Custom Events Request.' })

export type CustomEventsBatchInsertRequest = z.infer<typeof CustomEventsBatchInsertRequestSchema>

export const CustomEventsBatchInsertResponseSchema = z
  .object({
    hasFailures: z
      .boolean()
      .meta({ description: 'Indicates that some or all custom events failed to insert.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEventsBatchInsertResponse".',
      })
      .exactOptional(),
    status: z
      .array(CustomEventStatusSchema)
      .meta({
        description:
          'The insert status of each custom event. Statuses are returned in the same order that conversions are inserted.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Insert Custom Events Response.' })

export type CustomEventsBatchInsertResponse = z.infer<typeof CustomEventsBatchInsertResponseSchema>

export const CustomRichMediaEventsSchema = z
  .object({
    filteredEventIds: z
      .array(DimensionValueSchema)
      .meta({
        description:
          'List of custom rich media event IDs. Dimension values must be all of type dfa:richMediaEventTypeIdAndName.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'The kind of resource this is, in this case dfareporting#customRichMediaEvents.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a Custom Rich Media Events group.' })

export type CustomRichMediaEvents = z.infer<typeof CustomRichMediaEventsSchema>

export const CustomViewabilityMetricConfigurationSchema = z
  .object({
    audible: z
      .boolean()
      .meta({ description: 'Whether the video must be audible to count an impression.' })
      .exactOptional(),
    timeMillis: z
      .int32()
      .meta({
        description:
          'The time in milliseconds the video must play for the Custom Viewability Metric to count an impression. If both this and timePercent are specified, the earlier of the two will be used.',
      })
      .exactOptional(),
    timePercent: z
      .int32()
      .meta({
        description:
          'The percentage of video that must play for the Custom Viewability Metric to count an impression. If both this and timeMillis are specified, the earlier of the two will be used.',
      })
      .exactOptional(),
    viewabilityPercent: z
      .int32()
      .meta({
        description:
          'The percentage of video that must be on screen for the Custom Viewability Metric to count an impression.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The attributes, like playtime and percent onscreen, that define the Custom Viewability Metric.',
  })

export type CustomViewabilityMetricConfiguration = z.infer<
  typeof CustomViewabilityMetricConfigurationSchema
>

export const CustomViewabilityMetricSchema = z
  .object({
    configuration: CustomViewabilityMetricConfigurationSchema.meta({
      description: 'Configuration of the custom viewability metric.',
    }).exactOptional(),
    id: z.string().meta({ description: 'ID of the custom viewability metric.' }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of the custom viewability metric.' })
      .exactOptional(),
  })
  .meta({ description: 'Custom Viewability Metric' })

export type CustomViewabilityMetric = z.infer<typeof CustomViewabilityMetricSchema>

export const DateRangeSchema = z
  .object({
    endDate: z.iso.date().exactOptional(),
    kind: z
      .string()
      .meta({ description: 'The kind of resource this is, in this case dfareporting#dateRange.' })
      .exactOptional(),
    relativeDateRange: z
      .enum([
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
      ])
      .meta({ description: 'The date range relative to the date of when the report is run.' })
      .exactOptional(),
    startDate: z.iso.date().exactOptional(),
  })
  .meta({ description: 'Represents a date range.' })

export type DateRange = z.infer<typeof DateRangeSchema>

export const DfpSettingsSchema = z
  .object({
    dfpNetworkCode: z
      .string()
      .meta({ description: 'Ad Manager network code for this directory site.' })
      .exactOptional(),
    dfpNetworkName: z
      .string()
      .meta({ description: 'Ad Manager network name for this directory site.' })
      .exactOptional(),
    programmaticPlacementAccepted: z
      .boolean()
      .meta({ description: 'Whether this directory site accepts programmatic placements.' })
      .exactOptional(),
    pubPaidPlacementAccepted: z
      .boolean()
      .meta({ description: 'Whether this directory site accepts publisher-paid tags.' })
      .exactOptional(),
    publisherPortalOnly: z
      .boolean()
      .meta({ description: 'Whether this directory site is available only via Publisher Portal.' })
      .exactOptional(),
  })
  .meta({ description: 'Google Ad Manager Settings' })

export type DfpSettings = z.infer<typeof DfpSettingsSchema>

export const DimensionFilterSchema = z
  .object({
    dimensionName: z
      .string()
      .meta({ description: 'The name of the dimension to filter.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description: 'The kind of resource this is, in this case dfareporting#dimensionFilter.',
      })
      .exactOptional(),
    value: z
      .string()
      .meta({ description: 'The value of the dimension to filter.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a dimension filter.' })

export type DimensionFilter = z.infer<typeof DimensionFilterSchema>

export const DimensionValueListSchema = z
  .object({
    etag: z
      .string()
      .meta({ description: 'The eTag of this response for caching purposes.' })
      .exactOptional(),
    items: z
      .array(DimensionValueSchema)
      .meta({ description: 'The dimension values returned in this response.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description: 'The kind of list this is, in this case dfareporting#dimensionValueList.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Continuation token used to page through dimension values. To retrieve the next page of results, set the next request\'s "pageToken" to the value of this field. The page token is only valid for a limited amount of time and should not be persisted.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents the list of DimensionValue resources.' })

export type DimensionValueList = z.infer<typeof DimensionValueListSchema>

export const DimensionValueRequestSchema = z
  .object({
    dimensionName: z
      .string()
      .meta({ description: 'The name of the dimension for which values should be requested.' })
      .exactOptional(),
    endDate: z.iso.date().exactOptional(),
    filters: z
      .array(DimensionFilterSchema)
      .meta({
        description: 'The list of filters by which to filter values. The filters are ANDed.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'The kind of request this is, in this case dfareporting#dimensionValueRequest .',
      })
      .exactOptional(),
    startDate: z.iso.date().exactOptional(),
  })
  .meta({ description: 'Represents a DimensionValuesRequest.' })

export type DimensionValueRequest = z.infer<typeof DimensionValueRequestSchema>

export const DirectorySiteSettingsSchema = z
  .object({
    activeViewOptOut: z
      .boolean()
      .meta({ description: 'Whether this directory site has disabled active view creatives.' })
      .exactOptional(),
    dfpSettings: DfpSettingsSchema.meta({
      description: 'Directory site Ad Manager settings.',
    }).exactOptional(),
    instreamVideoPlacementAccepted: z
      .boolean()
      .meta({ description: 'Whether this site accepts in-stream video ads.' })
      .exactOptional(),
    interstitialPlacementAccepted: z
      .boolean()
      .meta({ description: 'Whether this site accepts interstitial ads.' })
      .exactOptional(),
  })
  .meta({ description: 'Directory Site Settings' })

export type DirectorySiteSettings = z.infer<typeof DirectorySiteSettingsSchema>

export const DirectorySiteSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'ID of this directory site. This is a read-only, auto-generated field.',
      })
      .exactOptional(),
    idDimensionValue: DimensionValueSchema.meta({
      description:
        'Dimension value for the ID of this directory site. This is a read-only, auto-generated field.',
    }).exactOptional(),
    inpageTagFormats: z
      .array(
        z.enum([
          'STANDARD',
          'IFRAME_JAVASCRIPT_INPAGE',
          'INTERNAL_REDIRECT_INPAGE',
          'JAVASCRIPT_INPAGE',
        ]),
      )
      .meta({
        description:
          'Tag types for regular placements. Acceptable values are: - "STANDARD" - "IFRAME_JAVASCRIPT_INPAGE" - "INTERNAL_REDIRECT_INPAGE" - "JAVASCRIPT_INPAGE" ',
      })
      .exactOptional(),
    interstitialTagFormats: z
      .array(
        z.enum([
          'IFRAME_JAVASCRIPT_INTERSTITIAL',
          'INTERNAL_REDIRECT_INTERSTITIAL',
          'JAVASCRIPT_INTERSTITIAL',
        ]),
      )
      .meta({
        description:
          'Tag types for interstitial placements. Acceptable values are: - "IFRAME_JAVASCRIPT_INTERSTITIAL" - "INTERNAL_REDIRECT_INTERSTITIAL" - "JAVASCRIPT_INTERSTITIAL" ',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#directorySite".',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of this directory site.' }).exactOptional(),
    settings: DirectorySiteSettingsSchema.meta({
      description: 'Directory site settings.',
    }).exactOptional(),
    url: z.string().meta({ description: 'URL of this directory site.' }).exactOptional(),
  })
  .meta({
    description:
      'DirectorySites contains properties of a website from the Site Directory. Sites need to be added to an account via the Sites resource before they can be assigned to a placement.',
  })

export type DirectorySite = z.infer<typeof DirectorySiteSchema>

export const DirectorySitesListResponseSchema = z
  .object({
    directorySites: z
      .array(DirectorySiteSchema)
      .meta({ description: 'Directory site collection.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#directorySitesListResponse".',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Pagination token to be used for the next list operation.' })
      .exactOptional(),
  })
  .meta({ description: 'Directory Site List Response' })

export type DirectorySitesListResponse = z.infer<typeof DirectorySitesListResponseSchema>

export const DynamicTargetingKeySchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#dynamicTargetingKey".',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of this dynamic targeting key. This is a required field. Must be less than 256 characters long and cannot contain commas. All characters are converted to lowercase.',
      })
      .exactOptional(),
    objectId: z
      .string()
      .meta({
        description: 'ID of the object of this dynamic targeting key. This is a required field.',
      })
      .exactOptional(),
    objectType: z
      .enum(['OBJECT_ADVERTISER', 'OBJECT_AD', 'OBJECT_CREATIVE', 'OBJECT_PLACEMENT'])
      .meta({
        description: 'Type of the object of this dynamic targeting key. This is a required field.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Contains properties of a dynamic targeting key. Dynamic targeting keys are unique, user-friendly labels, created at the advertiser level in DCM, that can be assigned to ads, creatives, and placements and used for targeting with Studio dynamic creatives. Use these labels instead of numeric Campaign Manager IDs (such as placement IDs) to save time and avoid errors in your dynamic feeds.',
  })

export type DynamicTargetingKey = z.infer<typeof DynamicTargetingKeySchema>

export const DynamicTargetingKeysListResponseSchema = z
  .object({
    dynamicTargetingKeys: z
      .array(DynamicTargetingKeySchema)
      .meta({ description: 'Dynamic targeting key collection.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#dynamicTargetingKeysListResponse".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Dynamic Targeting Key List Response' })

export type DynamicTargetingKeysListResponse = z.infer<
  typeof DynamicTargetingKeysListResponseSchema
>

export const EventTagSchema = z
  .object({
    accountId: z
      .string()
      .meta({
        description:
          'Account ID of this event tag. This is a read-only field that can be left blank.',
      })
      .exactOptional(),
    advertiserId: z
      .string()
      .meta({
        description:
          'Advertiser ID of this event tag. This field or the campaignId field is required on insertion.',
      })
      .exactOptional(),
    advertiserIdDimensionValue: DimensionValueSchema.meta({
      description:
        'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
    }).exactOptional(),
    campaignId: z
      .string()
      .meta({
        description:
          'Campaign ID of this event tag. This field or the advertiserId field is required on insertion.',
      })
      .exactOptional(),
    campaignIdDimensionValue: DimensionValueSchema.meta({
      description:
        'Dimension value for the ID of the campaign. This is a read-only, auto-generated field.',
    }).exactOptional(),
    enabledByDefault: z
      .boolean()
      .meta({
        description:
          "Whether this event tag should be automatically enabled for all of the advertiser's campaigns and ads.",
      })
      .exactOptional(),
    excludeFromAdxRequests: z
      .boolean()
      .meta({
        description:
          'Whether to remove this event tag from ads that are trafficked through Display & Video 360 to Ad Exchange. This may be useful if the event tag uses a pixel that is unapproved for Ad Exchange bids on one or more networks, such as the Google Display Network.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'ID of this event tag. This is a read-only, auto-generated field.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#eventTag".',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of this event tag. This is a required field and must be less than 256 characters long.',
      })
      .exactOptional(),
    siteFilterType: z
      .enum(['WHITELIST', 'BLACKLIST'])
      .meta({
        description:
          'Site filter type for this event tag. If no type is specified then the event tag will be applied to all sites.',
      })
      .exactOptional(),
    siteIds: z
      .array(z.string())
      .meta({
        description:
          'Filter list of site IDs associated with this event tag. The siteFilterType determines whether this is a allowlist or blocklist filter.',
      })
      .exactOptional(),
    sslCompliant: z
      .boolean()
      .meta({ description: 'Whether this tag is SSL-compliant or not. This is a read-only field.' })
      .exactOptional(),
    status: z
      .enum(['ENABLED', 'DISABLED'])
      .meta({
        description:
          'Status of this event tag. Must be ENABLED for this event tag to fire. This is a required field.',
      })
      .exactOptional(),
    subaccountId: z
      .string()
      .meta({
        description:
          'Subaccount ID of this event tag. This is a read-only field that can be left blank.',
      })
      .exactOptional(),
    type: z
      .enum([
        'IMPRESSION_IMAGE_EVENT_TAG',
        'IMPRESSION_JAVASCRIPT_EVENT_TAG',
        'CLICK_THROUGH_EVENT_TAG',
      ])
      .meta({
        description:
          'Event tag type. Can be used to specify whether to use a third-party pixel, a third-party JavaScript URL, or a third-party click-through URL for either impression or click tracking. This is a required field.',
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'Payload URL for this event tag. The URL on a click-through event tag should have a landing page URL appended to the end of it. This field is required on insertion.',
      })
      .exactOptional(),
    urlEscapeLevels: z
      .int32()
      .meta({
        description:
          'Number of times the landing page URL should be URL-escaped before being appended to the click-through event tag URL. Only applies to click-through event tags as specified by the event tag type.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains properties of an event tag.' })

export type EventTag = z.infer<typeof EventTagSchema>

export const EventTagsListResponseSchema = z
  .object({
    eventTags: z
      .array(EventTagSchema)
      .meta({ description: 'Event tag collection.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#eventTagsListResponse".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Event Tag List Response' })

export type EventTagsListResponse = z.infer<typeof EventTagsListResponseSchema>

export const FileSchema = z
  .object({
    dateRange: DateRangeSchema.meta({
      description:
        'The date range for which the file has report data. The date range will always be the absolute date range for which the report is run.',
    }).exactOptional(),
    etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
    fileName: z.string().meta({ description: 'The filename of the file.' }).exactOptional(),
    format: z
      .enum(['CSV', 'EXCEL'])
      .meta({
        description: 'The output format of the report. Only available once the file is available.',
      })
      .exactOptional(),
    id: z.string().meta({ description: 'The unique ID of this report file.' }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#file".',
      })
      .exactOptional(),
    lastModifiedTime: z
      .string()
      .meta({
        description: 'The timestamp in milliseconds since epoch when this file was last modified.',
      })
      .exactOptional(),
    reportId: z
      .string()
      .meta({ description: 'The ID of the report this file was generated from.' })
      .exactOptional(),
    status: z
      .enum(['PROCESSING', 'REPORT_AVAILABLE', 'FAILED', 'CANCELLED'])
      .meta({ description: 'The status of the report file.' })
      .exactOptional(),
    urls: z
      .object({
        apiUrl: z
          .string()
          .meta({ description: 'The URL for downloading the report data through the API.' })
          .exactOptional(),
        browserUrl: z
          .string()
          .meta({ description: 'The URL for downloading the report data through a browser.' })
          .exactOptional(),
      })
      .meta({ description: 'The URLs where the completed report file can be downloaded.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a File resource. A file contains the metadata for a report run. It shows the status of the run and holds the URLs to the generated report data if the run is finished and the status is "REPORT_AVAILABLE".',
  })

export type File = z.infer<typeof FileSchema>

export const FileListSchema = z
  .object({
    etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
    items: z
      .array(FileSchema)
      .meta({ description: 'The files returned in this response.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#fileList".',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Continuation token used to page through files. To retrieve the next page of results, set the next request\'s "pageToken" to the value of this field. The page token is only valid for a limited amount of time and should not be persisted.',
      })
      .exactOptional(),
  })
  .meta({ description: 'List of files for a report.' })

export type FileList = z.infer<typeof FileListSchema>

export const FlightSchema = z
  .object({
    endDate: z.iso.date().exactOptional(),
    rateOrCost: z.string().meta({ description: 'Rate or cost of this flight.' }).exactOptional(),
    startDate: z.iso.date().exactOptional(),
    units: z.string().meta({ description: 'Units of this flight.' }).exactOptional(),
  })
  .meta({ description: 'Flight' })

export type Flight = z.infer<typeof FlightSchema>

export const FloodlightActivitiesGenerateTagResponseSchema = z
  .object({
    floodlightActivityTag: z
      .string()
      .meta({
        description:
          'Generated tag for this Floodlight activity. For global site tags, this is the event snippet.',
      })
      .exactOptional(),
    globalSiteTagGlobalSnippet: z
      .string()
      .meta({
        description:
          'The global snippet section of a global site tag. The global site tag sets new cookies on your domain, which will store a unique identifier for a user or the ad click that brought the user to your site. Learn more.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightActivitiesGenerateTagResponse".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Floodlight Activity GenerateTag Response' })

export type FloodlightActivitiesGenerateTagResponse = z.infer<
  typeof FloodlightActivitiesGenerateTagResponseSchema
>

export const FloodlightActivityDynamicTagSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'ID of this dynamic tag. This is a read-only, auto-generated field.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of this tag.' }).exactOptional(),
    tag: z.string().meta({ description: 'Tag code.' }).exactOptional(),
  })
  .meta({ description: 'Dynamic Tag' })

export type FloodlightActivityDynamicTag = z.infer<typeof FloodlightActivityDynamicTagSchema>

export const FloodlightActivityPublisherDynamicTagSchema = z
  .object({
    clickThrough: z
      .boolean()
      .meta({ description: 'Whether this tag is applicable only for click-throughs.' })
      .exactOptional(),
    directorySiteId: z
      .string()
      .meta({
        description:
          'Directory site ID of this dynamic tag. This is a write-only field that can be used as an alternative to the siteId field. When this resource is retrieved, only the siteId field will be populated.',
      })
      .exactOptional(),
    dynamicTag: FloodlightActivityDynamicTagSchema.meta({
      description: 'Dynamic floodlight tag.',
    }).exactOptional(),
    siteId: z.string().meta({ description: 'Site ID of this dynamic tag.' }).exactOptional(),
    siteIdDimensionValue: DimensionValueSchema.meta({
      description:
        'Dimension value for the ID of the site. This is a read-only, auto-generated field.',
    }).exactOptional(),
    viewThrough: z
      .boolean()
      .meta({ description: 'Whether this tag is applicable only for view-throughs.' })
      .exactOptional(),
  })
  .meta({ description: 'Publisher Dynamic Tag' })

export type FloodlightActivityPublisherDynamicTag = z.infer<
  typeof FloodlightActivityPublisherDynamicTagSchema
>

export const FloodlightActivitySchema = z
  .object({
    accountId: z
      .string()
      .meta({
        description:
          'Account ID of this floodlight activity. This is a read-only field that can be left blank.',
      })
      .exactOptional(),
    advertiserId: z
      .string()
      .meta({
        description:
          "Advertiser ID of this floodlight activity. If this field is left blank, the value will be copied over either from the activity group's advertiser or the existing activity's advertiser.",
      })
      .exactOptional(),
    advertiserIdDimensionValue: DimensionValueSchema.meta({
      description:
        'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
    }).exactOptional(),
    attributionEnabled: z
      .boolean()
      .meta({ description: 'Whether the activity is enabled for attribution.' })
      .exactOptional(),
    cacheBustingType: z
      .enum(['JAVASCRIPT', 'ACTIVE_SERVER_PAGE', 'JSP', 'PHP', 'COLD_FUSION'])
      .meta({
        description:
          'Code type used for cache busting in the generated tag. Applicable only when floodlightActivityGroupType is COUNTER and countingMethod is STANDARD_COUNTING or UNIQUE_COUNTING.',
      })
      .exactOptional(),
    countingMethod: z
      .enum([
        'STANDARD_COUNTING',
        'UNIQUE_COUNTING',
        'SESSION_COUNTING',
        'TRANSACTIONS_COUNTING',
        'ITEMS_SOLD_COUNTING',
      ])
      .meta({
        description:
          'Counting method for conversions for this floodlight activity. This is a required field.',
      })
      .exactOptional(),
    defaultTags: z
      .array(FloodlightActivityDynamicTagSchema)
      .meta({ description: 'Dynamic floodlight tags.' })
      .exactOptional(),
    expectedUrl: z
      .string()
      .meta({
        description:
          'URL where this tag will be deployed. If specified, must be less than 256 characters long.',
      })
      .exactOptional(),
    floodlightActivityGroupId: z
      .string()
      .meta({
        description:
          'Floodlight activity group ID of this floodlight activity. This is a required field.',
      })
      .exactOptional(),
    floodlightActivityGroupName: z
      .string()
      .meta({
        description: 'Name of the associated floodlight activity group. This is a read-only field.',
      })
      .exactOptional(),
    floodlightActivityGroupTagString: z
      .string()
      .meta({
        description:
          'Tag string of the associated floodlight activity group. This is a read-only field.',
      })
      .exactOptional(),
    floodlightActivityGroupType: z
      .enum(['COUNTER', 'SALE'])
      .meta({
        description: 'Type of the associated floodlight activity group. This is a read-only field.',
      })
      .exactOptional(),
    floodlightConfigurationId: z
      .string()
      .meta({
        description:
          "Floodlight configuration ID of this floodlight activity. If this field is left blank, the value will be copied over either from the activity group's floodlight configuration or from the existing activity's floodlight configuration.",
      })
      .exactOptional(),
    floodlightConfigurationIdDimensionValue: DimensionValueSchema.meta({
      description:
        'Dimension value for the ID of the floodlight configuration. This is a read-only, auto-generated field.',
    }).exactOptional(),
    floodlightTagType: z
      .enum(['IFRAME', 'IMAGE', 'GLOBAL_SITE_TAG'])
      .meta({
        description:
          'The type of Floodlight tag this activity will generate. This is a required field.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'ID of this floodlight activity. This is a read-only, auto-generated field.',
      })
      .exactOptional(),
    idDimensionValue: DimensionValueSchema.meta({
      description:
        'Dimension value for the ID of this floodlight activity. This is a read-only, auto-generated field.',
    }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightActivity".',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of this floodlight activity. This is a required field. Must be less than 129 characters long and cannot contain quotes.',
      })
      .exactOptional(),
    notes: z
      .string()
      .meta({ description: 'General notes or implementation instructions for the tag.' })
      .exactOptional(),
    publisherTags: z
      .array(FloodlightActivityPublisherDynamicTagSchema)
      .meta({ description: 'Publisher dynamic floodlight tags.' })
      .exactOptional(),
    secure: z.boolean().meta({ description: 'Whether this tag should use SSL.' }).exactOptional(),
    sslCompliant: z
      .boolean()
      .meta({
        description:
          'Whether the floodlight activity is SSL-compliant. This is a read-only field, its value detected by the system from the floodlight tags.',
      })
      .exactOptional(),
    sslRequired: z
      .boolean()
      .meta({ description: 'Whether this floodlight activity must be SSL-compliant.' })
      .exactOptional(),
    status: z
      .enum(['ACTIVE', 'ARCHIVED_AND_DISABLED', 'ARCHIVED', 'DISABLED_POLICY'])
      .meta({
        description:
          'The status of the activity. This can only be set to ACTIVE or ARCHIVED_AND_DISABLED. The ARCHIVED status is no longer supported and cannot be set for Floodlight activities. The DISABLED_POLICY status indicates that a Floodlight activity is violating Google policy. Contact your account manager for more information.',
      })
      .exactOptional(),
    subaccountId: z
      .string()
      .meta({
        description:
          'Subaccount ID of this floodlight activity. This is a read-only field that can be left blank.',
      })
      .exactOptional(),
    tagFormat: z
      .enum(['HTML', 'XHTML'])
      .meta({
        description:
          'Tag format type for the floodlight activity. If left blank, the tag format will default to HTML.',
      })
      .exactOptional(),
    tagString: z
      .string()
      .meta({
        description:
          'Value of the cat= parameter in the floodlight tag, which the ad servers use to identify the activity. This is optional: if empty, a new tag string will be generated for you. This string must be 1 to 8 characters long, with valid characters being a-z0-9[ _ ]. This tag string must also be unique among activities of the same activity group. This field is read-only after insertion.',
      })
      .exactOptional(),
    userDefinedVariableTypes: z
      .array(
        z.enum([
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
      )
      .meta({
        description:
          'List of the user-defined variables used by this conversion tag. These map to the "u[1-100]=" in the tags. Each of these can have a user defined type. Acceptable values are U1 to U100, inclusive. ',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains properties of a Floodlight activity.' })

export type FloodlightActivity = z.infer<typeof FloodlightActivitySchema>

export const FloodlightActivitiesListResponseSchema = z
  .object({
    floodlightActivities: z
      .array(FloodlightActivitySchema)
      .meta({ description: 'Floodlight activity collection.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightActivitiesListResponse".',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Pagination token to be used for the next list operation.' })
      .exactOptional(),
  })
  .meta({ description: 'Floodlight Activity List Response' })

export type FloodlightActivitiesListResponse = z.infer<
  typeof FloodlightActivitiesListResponseSchema
>

export const FloodlightActivityGroupSchema = z
  .object({
    accountId: z
      .string()
      .meta({
        description:
          'Account ID of this floodlight activity group. This is a read-only field that can be left blank.',
      })
      .exactOptional(),
    advertiserId: z
      .string()
      .meta({
        description:
          "Advertiser ID of this floodlight activity group. If this field is left blank, the value will be copied over either from the floodlight configuration's advertiser or from the existing activity group's advertiser.",
      })
      .exactOptional(),
    advertiserIdDimensionValue: DimensionValueSchema.meta({
      description:
        'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
    }).exactOptional(),
    floodlightConfigurationId: z
      .string()
      .meta({
        description:
          'Floodlight configuration ID of this floodlight activity group. This is a required field.',
      })
      .exactOptional(),
    floodlightConfigurationIdDimensionValue: DimensionValueSchema.meta({
      description:
        'Dimension value for the ID of the floodlight configuration. This is a read-only, auto-generated field.',
    }).exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'ID of this floodlight activity group. This is a read-only, auto-generated field.',
      })
      .exactOptional(),
    idDimensionValue: DimensionValueSchema.meta({
      description:
        'Dimension value for the ID of this floodlight activity group. This is a read-only, auto-generated field.',
    }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightActivityGroup".',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of this floodlight activity group. This is a required field. Must be less than 65 characters long and cannot contain quotes.',
      })
      .exactOptional(),
    subaccountId: z
      .string()
      .meta({
        description:
          'Subaccount ID of this floodlight activity group. This is a read-only field that can be left blank.',
      })
      .exactOptional(),
    tagString: z
      .string()
      .meta({
        description:
          'Value of the type= parameter in the floodlight tag, which the ad servers use to identify the activity group that the activity belongs to. This is optional: if empty, a new tag string will be generated for you. This string must be 1 to 8 characters long, with valid characters being a-z0-9[ _ ]. This tag string must also be unique among activity groups of the same floodlight configuration. This field is read-only after insertion.',
      })
      .exactOptional(),
    type: z
      .enum(['COUNTER', 'SALE'])
      .meta({
        description:
          'Type of the floodlight activity group. This is a required field that is read-only after insertion.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains properties of a Floodlight activity group.' })

export type FloodlightActivityGroup = z.infer<typeof FloodlightActivityGroupSchema>

export const FloodlightActivityGroupsListResponseSchema = z
  .object({
    floodlightActivityGroups: z
      .array(FloodlightActivityGroupSchema)
      .meta({ description: 'Floodlight activity group collection.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightActivityGroupsListResponse".',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Pagination token to be used for the next list operation.' })
      .exactOptional(),
  })
  .meta({ description: 'Floodlight Activity Group List Response' })

export type FloodlightActivityGroupsListResponse = z.infer<
  typeof FloodlightActivityGroupsListResponseSchema
>

export const OmnitureSettingsSchema = z
  .object({
    omnitureCostDataEnabled: z
      .boolean()
      .meta({
        description:
          'Whether placement cost data will be sent to Omniture. This property can be enabled only if omnitureIntegrationEnabled is true.',
      })
      .exactOptional(),
    omnitureIntegrationEnabled: z
      .boolean()
      .meta({
        description:
          'Whether Omniture integration is enabled. This property can be enabled only when the "Advanced Ad Serving" account setting is enabled.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Omniture Integration Settings.' })

export type OmnitureSettings = z.infer<typeof OmnitureSettingsSchema>

export const TagSettingsSchema = z
  .object({
    dynamicTagEnabled: z
      .boolean()
      .meta({ description: 'Whether dynamic floodlight tags are enabled.' })
      .exactOptional(),
    imageTagEnabled: z
      .boolean()
      .meta({ description: 'Whether image tags are enabled.' })
      .exactOptional(),
  })
  .meta({ description: 'Dynamic and Image Tag Settings.' })

export type TagSettings = z.infer<typeof TagSettingsSchema>

export const ThirdPartyAuthenticationTokenSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Name of the third-party authentication token.' })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'Value of the third-party authentication token. This is a read-only, auto-generated field.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Third Party Authentication Token' })

export type ThirdPartyAuthenticationToken = z.infer<typeof ThirdPartyAuthenticationTokenSchema>

export const UserDefinedVariableConfigurationSchema = z
  .object({
    dataType: z
      .enum(['STRING', 'NUMBER'])
      .meta({ description: 'Data type for the variable. This is a required field.' })
      .exactOptional(),
    reportName: z
      .string()
      .meta({
        description:
          'User-friendly name for the variable which will appear in reports. This is a required field, must be less than 64 characters long, and cannot contain the following characters: ""<>".',
      })
      .exactOptional(),
    variableType: z
      .enum([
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
      ])
      .meta({ description: 'Variable name in the tag. This is a required field.' })
      .exactOptional(),
  })
  .meta({ description: 'User Defined Variable configuration.' })

export type UserDefinedVariableConfiguration = z.infer<
  typeof UserDefinedVariableConfigurationSchema
>

export const FloodlightConfigurationSchema = z
  .object({
    accountId: z
      .string()
      .meta({
        description:
          'Account ID of this floodlight configuration. This is a read-only field that can be left blank.',
      })
      .exactOptional(),
    advertiserId: z
      .string()
      .meta({
        description: 'Advertiser ID of the parent advertiser of this floodlight configuration.',
      })
      .exactOptional(),
    advertiserIdDimensionValue: DimensionValueSchema.meta({
      description:
        'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
    }).exactOptional(),
    analyticsDataSharingEnabled: z
      .boolean()
      .meta({ description: 'Whether advertiser data is shared with Google Analytics.' })
      .exactOptional(),
    customViewabilityMetric: CustomViewabilityMetricSchema.meta({
      description: 'Custom Viewability metric for the floodlight configuration.',
    }).exactOptional(),
    exposureToConversionEnabled: z
      .boolean()
      .meta({
        description:
          'Whether the exposure-to-conversion report is enabled. This report shows detailed pathway information on up to 10 of the most recent ad exposures seen by a user before converting.',
      })
      .exactOptional(),
    firstDayOfWeek: z
      .enum(['MONDAY', 'SUNDAY'])
      .meta({
        description:
          'Day that will be counted as the first day of the week in reports. This is a required field.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'ID of this floodlight configuration. This is a read-only, auto-generated field.',
      })
      .exactOptional(),
    idDimensionValue: DimensionValueSchema.meta({
      description:
        'Dimension value for the ID of this floodlight configuration. This is a read-only, auto-generated field.',
    }).exactOptional(),
    inAppAttributionTrackingEnabled: z
      .boolean()
      .meta({ description: 'Whether in-app attribution tracking is enabled.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightConfiguration".',
      })
      .exactOptional(),
    lookbackConfiguration: LookbackConfigurationSchema.meta({
      description: 'Lookback window settings for this floodlight configuration.',
    }).exactOptional(),
    naturalSearchConversionAttributionOption: z
      .enum([
        'EXCLUDE_NATURAL_SEARCH_CONVERSION_ATTRIBUTION',
        'INCLUDE_NATURAL_SEARCH_CONVERSION_ATTRIBUTION',
        'INCLUDE_NATURAL_SEARCH_TIERED_CONVERSION_ATTRIBUTION',
      ])
      .meta({ description: 'Types of attribution options for natural search conversions.' })
      .exactOptional(),
    omnitureSettings: OmnitureSettingsSchema.meta({
      description: 'Settings for Campaign Manager Omniture integration.',
    }).exactOptional(),
    subaccountId: z
      .string()
      .meta({
        description:
          'Subaccount ID of this floodlight configuration. This is a read-only field that can be left blank.',
      })
      .exactOptional(),
    tagSettings: TagSettingsSchema.meta({
      description: 'Configuration settings for dynamic and image floodlight tags.',
    }).exactOptional(),
    thirdPartyAuthenticationTokens: z
      .array(ThirdPartyAuthenticationTokenSchema)
      .meta({
        description: 'List of third-party authentication tokens enabled for this configuration.',
      })
      .exactOptional(),
    userDefinedVariableConfigurations: z
      .array(UserDefinedVariableConfigurationSchema)
      .meta({ description: 'List of user defined variables enabled for this configuration.' })
      .exactOptional(),
  })
  .meta({ description: 'Contains properties of a Floodlight configuration.' })

export type FloodlightConfiguration = z.infer<typeof FloodlightConfigurationSchema>

export const FloodlightConfigurationsListResponseSchema = z
  .object({
    floodlightConfigurations: z
      .array(FloodlightConfigurationSchema)
      .meta({ description: 'Floodlight configuration collection.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightConfigurationsListResponse".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Floodlight Configuration List Response' })

export type FloodlightConfigurationsListResponse = z.infer<
  typeof FloodlightConfigurationsListResponseSchema
>

export const PricingSchema = z
  .object({
    capCostType: z
      .enum([
        'PLANNING_PLACEMENT_CAP_COST_TYPE_NONE',
        'PLANNING_PLACEMENT_CAP_COST_TYPE_MONTHLY',
        'PLANNING_PLACEMENT_CAP_COST_TYPE_CUMULATIVE',
      ])
      .meta({ description: 'Cap cost type of this inventory item.' })
      .exactOptional(),
    endDate: z.iso.date().exactOptional(),
    flights: z
      .array(FlightSchema)
      .meta({
        description:
          'Flights of this inventory item. A flight (a.k.a. pricing period) represents the inventory item pricing information for a specific period of time.',
      })
      .exactOptional(),
    groupType: z
      .enum(['PLANNING_PLACEMENT_GROUP_TYPE_PACKAGE', 'PLANNING_PLACEMENT_GROUP_TYPE_ROADBLOCK'])
      .meta({
        description:
          'Group type of this inventory item if it represents a placement group. Is null otherwise. There are two type of placement groups: PLANNING_PLACEMENT_GROUP_TYPE_PACKAGE is a simple group of inventory items that acts as a single pricing point for a group of tags. PLANNING_PLACEMENT_GROUP_TYPE_ROADBLOCK is a group of inventory items that not only acts as a single pricing point, but also assumes that all the tags in it will be served at the same time. A roadblock requires one of its assigned inventory items to be marked as primary.',
      })
      .exactOptional(),
    pricingType: z
      .enum([
        'PLANNING_PLACEMENT_PRICING_TYPE_IMPRESSIONS',
        'PLANNING_PLACEMENT_PRICING_TYPE_CPM',
        'PLANNING_PLACEMENT_PRICING_TYPE_CLICKS',
        'PLANNING_PLACEMENT_PRICING_TYPE_CPC',
        'PLANNING_PLACEMENT_PRICING_TYPE_CPA',
        'PLANNING_PLACEMENT_PRICING_TYPE_FLAT_RATE_IMPRESSIONS',
        'PLANNING_PLACEMENT_PRICING_TYPE_FLAT_RATE_CLICKS',
        'PLANNING_PLACEMENT_PRICING_TYPE_CPM_ACTIVEVIEW',
      ])
      .meta({ description: 'Pricing type of this inventory item.' })
      .exactOptional(),
    startDate: z.iso.date().exactOptional(),
  })
  .meta({ description: 'Pricing Information' })

export type Pricing = z.infer<typeof PricingSchema>

export const InventoryItemSchema = z
  .object({
    accountId: z
      .string()
      .meta({ description: 'Account ID of this inventory item.' })
      .exactOptional(),
    adSlots: z
      .array(AdSlotSchema)
      .meta({
        description:
          'Ad slots of this inventory item. If this inventory item represents a standalone placement, there will be exactly one ad slot. If this inventory item represents a placement group, there will be more than one ad slot, each representing one child placement in that placement group.',
      })
      .exactOptional(),
    advertiserId: z
      .string()
      .meta({ description: 'Advertiser ID of this inventory item.' })
      .exactOptional(),
    contentCategoryId: z
      .string()
      .meta({ description: 'Content category ID of this inventory item.' })
      .exactOptional(),
    estimatedClickThroughRate: z
      .string()
      .meta({ description: 'Estimated click-through rate of this inventory item.' })
      .exactOptional(),
    estimatedConversionRate: z
      .string()
      .meta({ description: 'Estimated conversion rate of this inventory item.' })
      .exactOptional(),
    id: z.string().meta({ description: 'ID of this inventory item.' }).exactOptional(),
    inPlan: z
      .boolean()
      .meta({ description: 'Whether this inventory item is in plan.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#inventoryItem".',
      })
      .exactOptional(),
    lastModifiedInfo: LastModifiedInfoSchema.meta({
      description: 'Information about the most recent modification of this inventory item.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of this inventory item. For standalone inventory items, this is the same name as that of its only ad slot. For group inventory items, this can differ from the name of any of its ad slots.',
      })
      .exactOptional(),
    negotiationChannelId: z
      .string()
      .meta({ description: 'Negotiation channel ID of this inventory item.' })
      .exactOptional(),
    orderId: z.string().meta({ description: 'Order ID of this inventory item.' }).exactOptional(),
    placementStrategyId: z
      .string()
      .meta({ description: 'Placement strategy ID of this inventory item.' })
      .exactOptional(),
    pricing: PricingSchema.meta({ description: 'Pricing of this inventory item.' }).exactOptional(),
    projectId: z
      .string()
      .meta({ description: 'Project ID of this inventory item.' })
      .exactOptional(),
    rfpId: z.string().meta({ description: 'RFP ID of this inventory item.' }).exactOptional(),
    siteId: z
      .string()
      .meta({ description: 'ID of the site this inventory item is associated with.' })
      .exactOptional(),
    subaccountId: z
      .string()
      .meta({ description: 'Subaccount ID of this inventory item.' })
      .exactOptional(),
    type: z
      .enum(['PLANNING_PLACEMENT_TYPE_REGULAR', 'PLANNING_PLACEMENT_TYPE_CREDIT'])
      .meta({ description: 'Type of inventory item.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a buy from the Planning inventory store.' })

export type InventoryItem = z.infer<typeof InventoryItemSchema>

export const InventoryItemsListResponseSchema = z
  .object({
    inventoryItems: z
      .array(InventoryItemSchema)
      .meta({ description: 'Inventory item collection' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#inventoryItemsListResponse".',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Pagination token to be used for the next list operation.' })
      .exactOptional(),
  })
  .meta({ description: 'Inventory item List Response' })

export type InventoryItemsListResponse = z.infer<typeof InventoryItemsListResponseSchema>

export const LanguagesListResponseSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#languagesListResponse".',
      })
      .exactOptional(),
    languages: z
      .array(LanguageSchema)
      .meta({ description: 'Language collection.' })
      .exactOptional(),
  })
  .meta({ description: 'Language List Response' })

export type LanguagesListResponse = z.infer<typeof LanguagesListResponseSchema>

export const ListPopulationTermSchema = z
  .object({
    contains: z
      .boolean()
      .meta({
        description:
          'Will be true if the term should check if the user is in the list and false if the term should check if the user is not in the list. This field is only relevant when type is set to LIST_MEMBERSHIP_TERM. False by default.',
      })
      .exactOptional(),
    negation: z
      .boolean()
      .meta({
        description:
          'Whether to negate the comparison result of this term during rule evaluation. This field is only relevant when type is left unset or set to CUSTOM_VARIABLE_TERM or REFERRER_TERM.',
      })
      .exactOptional(),
    operator: z
      .enum([
        'NUM_EQUALS',
        'NUM_LESS_THAN',
        'NUM_LESS_THAN_EQUAL',
        'NUM_GREATER_THAN',
        'NUM_GREATER_THAN_EQUAL',
        'STRING_EQUALS',
        'STRING_CONTAINS',
      ])
      .meta({
        description:
          'Comparison operator of this term. This field is only relevant when type is left unset or set to CUSTOM_VARIABLE_TERM or REFERRER_TERM.',
      })
      .exactOptional(),
    remarketingListId: z
      .string()
      .meta({
        description:
          'ID of the list in question. This field is only relevant when type is set to LIST_MEMBERSHIP_TERM.',
      })
      .exactOptional(),
    type: z
      .enum(['CUSTOM_VARIABLE_TERM', 'LIST_MEMBERSHIP_TERM', 'REFERRER_TERM'])
      .meta({
        description:
          'List population term type determines the applicable fields in this object. If left unset or set to CUSTOM_VARIABLE_TERM, then variableName, variableFriendlyName, operator, value, and negation are applicable. If set to LIST_MEMBERSHIP_TERM then remarketingListId and contains are applicable. If set to REFERRER_TERM then operator, value, and negation are applicable.',
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'Literal to compare the variable to. This field is only relevant when type is left unset or set to CUSTOM_VARIABLE_TERM or REFERRER_TERM.',
      })
      .exactOptional(),
    variableFriendlyName: z
      .string()
      .meta({
        description:
          "Friendly name of this term's variable. This is a read-only, auto-generated field. This field is only relevant when type is left unset or set to CUSTOM_VARIABLE_TERM.",
      })
      .exactOptional(),
    variableName: z
      .string()
      .meta({
        description:
          'Name of the variable (U1, U2, etc.) being compared in this term. This field is only relevant when type is set to null, CUSTOM_VARIABLE_TERM or REFERRER_TERM.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Remarketing List Population Rule Term.' })

export type ListPopulationTerm = z.infer<typeof ListPopulationTermSchema>

export const ListPopulationClauseSchema = z
  .object({
    terms: z
      .array(ListPopulationTermSchema)
      .meta({
        description:
          'Terms of this list population clause. Each clause is made up of list population terms representing constraints and are joined by ORs.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A group clause made up of list population terms representing constraints joined by ORs.',
  })

export type ListPopulationClause = z.infer<typeof ListPopulationClauseSchema>

export const ListPopulationRuleSchema = z
  .object({
    floodlightActivityId: z
      .string()
      .meta({
        description:
          'Floodlight activity ID associated with this rule. This field can be left blank.',
      })
      .exactOptional(),
    floodlightActivityName: z
      .string()
      .meta({
        description:
          'Name of floodlight activity associated with this rule. This is a read-only, auto-generated field.',
      })
      .exactOptional(),
    listPopulationClauses: z
      .array(ListPopulationClauseSchema)
      .meta({
        description:
          'Clauses that make up this list population rule. Clauses are joined by ANDs, and the clauses themselves are made up of list population terms which are joined by ORs.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Remarketing List Population Rule.' })

export type ListPopulationRule = z.infer<typeof ListPopulationRuleSchema>

export const MetrosListResponseSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#metrosListResponse".',
      })
      .exactOptional(),
    metros: z.array(MetroSchema).meta({ description: 'Metro collection.' }).exactOptional(),
  })
  .meta({ description: 'Metro List Response' })

export type MetrosListResponse = z.infer<typeof MetrosListResponseSchema>

export const MobileAppsListResponseSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#mobileAppsListResponse".',
      })
      .exactOptional(),
    mobileApps: z
      .array(MobileAppSchema)
      .meta({ description: 'Mobile apps collection.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Pagination token to be used for the next list operation.' })
      .exactOptional(),
  })
  .meta({ description: 'Mobile app List Response' })

export type MobileAppsListResponse = z.infer<typeof MobileAppsListResponseSchema>

export const MobileCarriersListResponseSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#mobileCarriersListResponse".',
      })
      .exactOptional(),
    mobileCarriers: z
      .array(MobileCarrierSchema)
      .meta({ description: 'Mobile carrier collection.' })
      .exactOptional(),
  })
  .meta({ description: 'Mobile Carrier List Response' })

export type MobileCarriersListResponse = z.infer<typeof MobileCarriersListResponseSchema>

export const OperatingSystemVersionsListResponseSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#operatingSystemVersionsListResponse".',
      })
      .exactOptional(),
    operatingSystemVersions: z
      .array(OperatingSystemVersionSchema)
      .meta({ description: 'Operating system version collection.' })
      .exactOptional(),
  })
  .meta({ description: 'Operating System Version List Response' })

export type OperatingSystemVersionsListResponse = z.infer<
  typeof OperatingSystemVersionsListResponseSchema
>

export const OperatingSystemsListResponseSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#operatingSystemsListResponse".',
      })
      .exactOptional(),
    operatingSystems: z
      .array(OperatingSystemSchema)
      .meta({ description: 'Operating system collection.' })
      .exactOptional(),
  })
  .meta({ description: 'Operating System List Response' })

export type OperatingSystemsListResponse = z.infer<typeof OperatingSystemsListResponseSchema>

export const OrderContactSchema = z
  .object({
    contactInfo: z
      .string()
      .meta({
        description:
          'Free-form information about this contact. It could be any information related to this contact in addition to type, title, name, and signature user profile ID.',
      })
      .exactOptional(),
    contactName: z.string().meta({ description: 'Name of this contact.' }).exactOptional(),
    contactTitle: z.string().meta({ description: 'Title of this contact.' }).exactOptional(),
    contactType: z
      .enum([
        'PLANNING_ORDER_CONTACT_BUYER_CONTACT',
        'PLANNING_ORDER_CONTACT_BUYER_BILLING_CONTACT',
        'PLANNING_ORDER_CONTACT_SELLER_CONTACT',
      ])
      .meta({ description: 'Type of this contact.' })
      .exactOptional(),
    signatureUserProfileId: z
      .string()
      .meta({
        description:
          'ID of the user profile containing the signature that will be embedded into order documents.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contact of an order.' })

export type OrderContact = z.infer<typeof OrderContactSchema>

export const OrderSchema = z
  .object({
    accountId: z.string().meta({ description: 'Account ID of this order.' }).exactOptional(),
    advertiserId: z.string().meta({ description: 'Advertiser ID of this order.' }).exactOptional(),
    approverUserProfileIds: z
      .array(z.string())
      .meta({ description: 'IDs for users that have to approve documents created for this order.' })
      .exactOptional(),
    buyerInvoiceId: z
      .string()
      .meta({ description: 'Buyer invoice ID associated with this order.' })
      .exactOptional(),
    buyerOrganizationName: z
      .string()
      .meta({ description: 'Name of the buyer organization.' })
      .exactOptional(),
    comments: z.string().meta({ description: 'Comments in this order.' }).exactOptional(),
    contacts: z
      .array(OrderContactSchema)
      .meta({ description: 'Contacts for this order.' })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'ID of this order. This is a read-only, auto-generated field.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#order".',
      })
      .exactOptional(),
    lastModifiedInfo: LastModifiedInfoSchema.meta({
      description: 'Information about the most recent modification of this order.',
    }).exactOptional(),
    name: z.string().meta({ description: 'Name of this order.' }).exactOptional(),
    notes: z.string().meta({ description: 'Notes of this order.' }).exactOptional(),
    planningTermId: z
      .string()
      .meta({ description: 'ID of the terms and conditions template used in this order.' })
      .exactOptional(),
    projectId: z.string().meta({ description: 'Project ID of this order.' }).exactOptional(),
    sellerOrderId: z
      .string()
      .meta({ description: 'Seller order ID associated with this order.' })
      .exactOptional(),
    sellerOrganizationName: z
      .string()
      .meta({ description: 'Name of the seller organization.' })
      .exactOptional(),
    siteId: z
      .array(z.string())
      .meta({ description: 'Site IDs this order is associated with.' })
      .exactOptional(),
    siteNames: z
      .array(z.string())
      .meta({ description: 'Free-form site names this order is associated with.' })
      .exactOptional(),
    subaccountId: z.string().meta({ description: 'Subaccount ID of this order.' }).exactOptional(),
    termsAndConditions: z
      .string()
      .meta({ description: 'Terms and conditions of this order.' })
      .exactOptional(),
  })
  .meta({ description: 'Describes properties of a Planning order.' })

export type Order = z.infer<typeof OrderSchema>

export const OrderDocumentSchema = z
  .object({
    accountId: z
      .string()
      .meta({ description: 'Account ID of this order document.' })
      .exactOptional(),
    advertiserId: z
      .string()
      .meta({ description: 'Advertiser ID of this order document.' })
      .exactOptional(),
    amendedOrderDocumentId: z
      .string()
      .meta({
        description:
          'The amended order document ID of this order document. An order document can be created by optionally amending another order document so that the change history can be preserved.',
      })
      .exactOptional(),
    approvedByUserProfileIds: z
      .array(z.string())
      .meta({ description: 'IDs of users who have approved this order document.' })
      .exactOptional(),
    cancelled: z
      .boolean()
      .meta({ description: 'Whether this order document is cancelled.' })
      .exactOptional(),
    createdInfo: LastModifiedInfoSchema.meta({
      description: 'Information about the creation of this order document.',
    }).exactOptional(),
    effectiveDate: z.iso.date().exactOptional(),
    id: z.string().meta({ description: 'ID of this order document.' }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#orderDocument".',
      })
      .exactOptional(),
    lastSentRecipients: z
      .array(z.string())
      .meta({ description: 'List of email addresses that received the last sent document.' })
      .exactOptional(),
    lastSentTime: z.iso.datetime({ offset: true }).exactOptional(),
    orderId: z
      .string()
      .meta({ description: 'ID of the order from which this order document is created.' })
      .exactOptional(),
    projectId: z
      .string()
      .meta({ description: 'Project ID of this order document.' })
      .exactOptional(),
    signed: z
      .boolean()
      .meta({ description: 'Whether this order document has been signed.' })
      .exactOptional(),
    subaccountId: z
      .string()
      .meta({ description: 'Subaccount ID of this order document.' })
      .exactOptional(),
    title: z.string().meta({ description: 'Title of this order document.' }).exactOptional(),
    type: z
      .enum(['PLANNING_ORDER_TYPE_INSERTION_ORDER', 'PLANNING_ORDER_TYPE_CHANGE_ORDER'])
      .meta({ description: 'Type of this order document' })
      .exactOptional(),
  })
  .meta({ description: 'Contains properties of a Planning order document.' })

export type OrderDocument = z.infer<typeof OrderDocumentSchema>

export const OrderDocumentsListResponseSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#orderDocumentsListResponse".',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Pagination token to be used for the next list operation.' })
      .exactOptional(),
    orderDocuments: z
      .array(OrderDocumentSchema)
      .meta({ description: 'Order document collection' })
      .exactOptional(),
  })
  .meta({ description: 'Order document List Response' })

export type OrderDocumentsListResponse = z.infer<typeof OrderDocumentsListResponseSchema>

export const OrdersListResponseSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#ordersListResponse".',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Pagination token to be used for the next list operation.' })
      .exactOptional(),
    orders: z.array(OrderSchema).meta({ description: 'Order collection.' }).exactOptional(),
  })
  .meta({ description: 'Order List Response' })

export type OrdersListResponse = z.infer<typeof OrdersListResponseSchema>

export const PathFilterSchema = z
  .object({
    eventFilters: z
      .array(EventFilterSchema)
      .meta({ description: 'Event filters in path report.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({ description: 'The kind of resource this is, in this case dfareporting#pathFilter.' })
      .exactOptional(),
    pathMatchPosition: z
      .enum(['PATH_MATCH_POSITION_UNSPECIFIED', 'ANY', 'FIRST', 'LAST'])
      .meta({
        description:
          "Determines how the 'value' field is matched when filtering. If not specified, defaults to EXACT. If set to WILDCARD_EXPRESSION, '*' is allowed as a placeholder for variable length character sequences, and it can be escaped with a backslash. Note, only paid search dimensions ('dfa:paidSearch*') allow a matchType other than EXACT.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a DfaReporting path filter.' })

export type PathFilter = z.infer<typeof PathFilterSchema>

export const PricingSchedulePricingPeriodSchema = z
  .object({
    endDate: z.iso.date().exactOptional(),
    pricingComment: z
      .string()
      .meta({ description: 'Comments for this pricing period.' })
      .exactOptional(),
    rateOrCostNanos: z
      .string()
      .meta({
        description:
          'Rate or cost of this pricing period in nanos (i.e., multipled by 1000000000). Acceptable values are 0 to 1000000000000000000, inclusive.',
      })
      .exactOptional(),
    startDate: z.iso.date().exactOptional(),
    units: z
      .string()
      .meta({
        description:
          'Units of this pricing period. Acceptable values are 0 to 10000000000, inclusive.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Pricing Period' })

export type PricingSchedulePricingPeriod = z.infer<typeof PricingSchedulePricingPeriodSchema>

export const PricingScheduleSchema = z
  .object({
    capCostOption: z
      .enum(['CAP_COST_NONE', 'CAP_COST_MONTHLY', 'CAP_COST_CUMULATIVE'])
      .meta({ description: 'Placement cap cost option.' })
      .exactOptional(),
    endDate: z.iso.date().exactOptional(),
    flighted: z
      .boolean()
      .meta({
        description:
          'Whether this placement is flighted. If true, pricing periods will be computed automatically.',
      })
      .exactOptional(),
    floodlightActivityId: z
      .string()
      .meta({
        description:
          'Floodlight activity ID associated with this placement. This field should be set when placement pricing type is set to PRICING_TYPE_CPA.',
      })
      .exactOptional(),
    pricingPeriods: z
      .array(PricingSchedulePricingPeriodSchema)
      .meta({ description: 'Pricing periods for this placement.' })
      .exactOptional(),
    pricingType: z
      .enum([
        'PRICING_TYPE_CPM',
        'PRICING_TYPE_CPC',
        'PRICING_TYPE_CPA',
        'PRICING_TYPE_FLAT_RATE_IMPRESSIONS',
        'PRICING_TYPE_FLAT_RATE_CLICKS',
        'PRICING_TYPE_CPM_ACTIVEVIEW',
      ])
      .meta({ description: 'Placement pricing type. This field is required on insertion.' })
      .exactOptional(),
    startDate: z.iso.date().exactOptional(),
    testingStartDate: z.iso.date().exactOptional(),
  })
  .meta({ description: 'Pricing Schedule' })

export type PricingSchedule = z.infer<typeof PricingScheduleSchema>

export const TagSettingSchema = z
  .object({
    additionalKeyValues: z
      .string()
      .meta({
        description:
          'Additional key-values to be included in tags. Each key-value pair must be of the form key=value, and pairs must be separated by a semicolon (;). Keys and values must not contain commas. For example, id=2;color=red is a valid value for this field.',
      })
      .exactOptional(),
    includeClickThroughUrls: z
      .boolean()
      .meta({
        description:
          'Whether static landing page URLs should be included in the tags. This setting applies only to placements.',
      })
      .exactOptional(),
    includeClickTracking: z
      .boolean()
      .meta({ description: 'Whether click-tracking string should be included in the tags.' })
      .exactOptional(),
    keywordOption: z
      .enum([
        'PLACEHOLDER_WITH_LIST_OF_KEYWORDS',
        'IGNORE',
        'GENERATE_SEPARATE_TAG_FOR_EACH_KEYWORD',
      ])
      .meta({
        description:
          'Option specifying how keywords are embedded in ad tags. This setting can be used to specify whether keyword placeholders are inserted in placement tags for this site. Publishers can then add keywords to those placeholders.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Tag Settings' })

export type TagSetting = z.infer<typeof TagSettingSchema>

export const SkippableSettingSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#skippableSetting".',
      })
      .exactOptional(),
    progressOffset: VideoOffsetSchema.meta({
      description:
        'Amount of time to play videos served to this placement before counting a view. Applicable when skippable is true.',
    }).exactOptional(),
    skipOffset: VideoOffsetSchema.meta({
      description:
        'Amount of time to play videos served to this placement before the skip button should appear. Applicable when skippable is true.',
    }).exactOptional(),
    skippable: z
      .boolean()
      .meta({ description: 'Whether the user can skip creatives served to this placement.' })
      .exactOptional(),
  })
  .meta({ description: 'Skippable Settings' })

export type SkippableSetting = z.infer<typeof SkippableSettingSchema>

export const TranscodeSettingSchema = z
  .object({
    enabledVideoFormats: z
      .array(z.int32())
      .meta({
        description:
          'Allowlist of video formats to be served to this placement. Set this list to null or empty to serve all video formats.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#transcodeSetting".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Transcode Settings' })

export type TranscodeSetting = z.infer<typeof TranscodeSettingSchema>

export const VideoSettingsSchema = z
  .object({
    companionSettings: CompanionSettingSchema.meta({
      description:
        'Settings for the companion creatives of video creatives served to this placement.',
    }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#videoSettings".',
      })
      .exactOptional(),
    obaEnabled: z
      .boolean()
      .meta({ description: 'Whether OBA icons are enabled for this placement.' })
      .exactOptional(),
    obaSettings: ObaIconSchema.meta({
      description:
        'Settings for the OBA icon of video creatives served to this placement. If this object is provided, the creative-level OBA settings will be overridden.',
    }).exactOptional(),
    orientation: z
      .enum(['ANY', 'LANDSCAPE', 'PORTRAIT'])
      .meta({
        description:
          'Orientation of a video placement. If this value is set, placement will return assets matching the specified orientation.',
      })
      .exactOptional(),
    skippableSettings: SkippableSettingSchema.meta({
      description:
        'Settings for the skippability of video creatives served to this placement. If this object is provided, the creative-level skippable settings will be overridden.',
    }).exactOptional(),
    transcodeSettings: TranscodeSettingSchema.meta({
      description:
        'Settings for the transcodes of video creatives served to this placement. If this object is provided, the creative-level transcode settings will be overridden.',
    }).exactOptional(),
  })
  .meta({ description: 'Video Settings' })

export type VideoSettings = z.infer<typeof VideoSettingsSchema>

export const PlacementSchema = z
  .object({
    accountId: z
      .string()
      .meta({ description: 'Account ID of this placement. This field can be left blank.' })
      .exactOptional(),
    adBlockingOptOut: z
      .boolean()
      .meta({
        description:
          'Whether this placement opts out of ad blocking. When true, ad blocking is disabled for this placement. When false, the campaign and site settings take effect.',
      })
      .exactOptional(),
    additionalSizes: z
      .array(SizeSchema)
      .meta({
        description:
          'Additional sizes associated with this placement. When inserting or updating a placement, only the size ID field is used.',
      })
      .exactOptional(),
    advertiserId: z
      .string()
      .meta({ description: 'Advertiser ID of this placement. This field can be left blank.' })
      .exactOptional(),
    advertiserIdDimensionValue: DimensionValueSchema.meta({
      description:
        'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
    }).exactOptional(),
    archived: z
      .boolean()
      .meta({ description: 'Whether this placement is archived.' })
      .exactOptional(),
    campaignId: z
      .string()
      .meta({
        description: 'Campaign ID of this placement. This field is a required field on insertion.',
      })
      .exactOptional(),
    campaignIdDimensionValue: DimensionValueSchema.meta({
      description:
        'Dimension value for the ID of the campaign. This is a read-only, auto-generated field.',
    }).exactOptional(),
    comment: z.string().meta({ description: 'Comments for this placement.' }).exactOptional(),
    compatibility: z
      .enum([
        'DISPLAY',
        'DISPLAY_INTERSTITIAL',
        'APP',
        'APP_INTERSTITIAL',
        'IN_STREAM_VIDEO',
        'IN_STREAM_AUDIO',
      ])
      .meta({
        description:
          'Placement compatibility. DISPLAY and DISPLAY_INTERSTITIAL refer to rendering on desktop, on mobile devices or in mobile apps for regular or interstitial ads respectively. APP and APP_INTERSTITIAL are no longer allowed for new placement insertions. Instead, use DISPLAY or DISPLAY_INTERSTITIAL. IN_STREAM_VIDEO refers to rendering in in-stream video ads developed with the VAST standard. This field is required on insertion.',
      })
      .exactOptional(),
    contentCategoryId: z
      .string()
      .meta({ description: 'ID of the content category assigned to this placement.' })
      .exactOptional(),
    createInfo: LastModifiedInfoSchema.meta({
      description: 'Information about the creation of this placement. This is a read-only field.',
    }).exactOptional(),
    directorySiteId: z
      .string()
      .meta({
        description:
          'Directory site ID of this placement. On insert, you must set either this field or the siteId field to specify the site associated with this placement. This is a required field that is read-only after insertion.',
      })
      .exactOptional(),
    directorySiteIdDimensionValue: DimensionValueSchema.meta({
      description:
        'Dimension value for the ID of the directory site. This is a read-only, auto-generated field.',
    }).exactOptional(),
    externalId: z.string().meta({ description: 'External ID for this placement.' }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'ID of this placement. This is a read-only, auto-generated field.' })
      .exactOptional(),
    idDimensionValue: DimensionValueSchema.meta({
      description:
        'Dimension value for the ID of this placement. This is a read-only, auto-generated field.',
    }).exactOptional(),
    keyName: z
      .string()
      .meta({
        description: 'Key name of this placement. This is a read-only, auto-generated field.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placement".',
      })
      .exactOptional(),
    lastModifiedInfo: LastModifiedInfoSchema.meta({
      description:
        'Information about the most recent modification of this placement. This is a read-only field.',
    }).exactOptional(),
    lookbackConfiguration: LookbackConfigurationSchema.meta({
      description: 'Lookback window settings for this placement.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of this placement.This is a required field and must be less than or equal to 512 characters long.',
      })
      .exactOptional(),
    paymentApproved: z
      .boolean()
      .meta({
        description:
          'Whether payment was approved for this placement. This is a read-only field relevant only to publisher-paid placements.',
      })
      .exactOptional(),
    paymentSource: z
      .enum(['PLACEMENT_AGENCY_PAID', 'PLACEMENT_PUBLISHER_PAID'])
      .meta({
        description:
          'Payment source for this placement. This is a required field that is read-only after insertion.',
      })
      .exactOptional(),
    placementGroupId: z
      .string()
      .meta({ description: "ID of this placement's group, if applicable." })
      .exactOptional(),
    placementGroupIdDimensionValue: DimensionValueSchema.meta({
      description:
        'Dimension value for the ID of the placement group. This is a read-only, auto-generated field.',
    }).exactOptional(),
    placementStrategyId: z
      .string()
      .meta({ description: 'ID of the placement strategy assigned to this placement.' })
      .exactOptional(),
    pricingSchedule: PricingScheduleSchema.meta({
      description:
        'Pricing schedule of this placement. This field is required on insertion, specifically subfields startDate, endDate and pricingType.',
    }).exactOptional(),
    primary: z
      .boolean()
      .meta({
        description:
          "Whether this placement is the primary placement of a roadblock (placement group). You cannot change this field from true to false. Setting this field to true will automatically set the primary field on the original primary placement of the roadblock to false, and it will automatically set the roadblock's primaryPlacementId field to the ID of this placement.",
      })
      .exactOptional(),
    publisherUpdateInfo: LastModifiedInfoSchema.meta({
      description: 'Information about the last publisher update. This is a read-only field.',
    }).exactOptional(),
    siteId: z
      .string()
      .meta({
        description:
          'Site ID associated with this placement. On insert, you must set either this field or the directorySiteId field to specify the site associated with this placement. This is a required field that is read-only after insertion.',
      })
      .exactOptional(),
    siteIdDimensionValue: DimensionValueSchema.meta({
      description:
        'Dimension value for the ID of the site. This is a read-only, auto-generated field.',
    }).exactOptional(),
    size: SizeSchema.meta({
      description:
        'Size associated with this placement. When inserting or updating a placement, only the size ID field is used. This field is required on insertion.',
    }).exactOptional(),
    sslRequired: z
      .boolean()
      .meta({ description: 'Whether creatives assigned to this placement must be SSL-compliant.' })
      .exactOptional(),
    status: z
      .enum([
        'PENDING_REVIEW',
        'PAYMENT_ACCEPTED',
        'PAYMENT_REJECTED',
        'ACKNOWLEDGE_REJECTION',
        'ACKNOWLEDGE_ACCEPTANCE',
        'DRAFT',
      ])
      .meta({ description: 'Third-party placement status.' })
      .exactOptional(),
    subaccountId: z
      .string()
      .meta({ description: 'Subaccount ID of this placement. This field can be left blank.' })
      .exactOptional(),
    tagFormats: z
      .array(
        z.enum([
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
      )
      .meta({
        description:
          'Tag formats to generate for this placement. This field is required on insertion. Acceptable values are: - "PLACEMENT_TAG_STANDARD" - "PLACEMENT_TAG_IFRAME_JAVASCRIPT" - "PLACEMENT_TAG_IFRAME_ILAYER" - "PLACEMENT_TAG_INTERNAL_REDIRECT" - "PLACEMENT_TAG_JAVASCRIPT" - "PLACEMENT_TAG_INTERSTITIAL_IFRAME_JAVASCRIPT" - "PLACEMENT_TAG_INTERSTITIAL_INTERNAL_REDIRECT" - "PLACEMENT_TAG_INTERSTITIAL_JAVASCRIPT" - "PLACEMENT_TAG_CLICK_COMMANDS" - "PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH" - "PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_3" - "PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_4" - "PLACEMENT_TAG_TRACKING" - "PLACEMENT_TAG_TRACKING_IFRAME" - "PLACEMENT_TAG_TRACKING_JAVASCRIPT" ',
      })
      .exactOptional(),
    tagSetting: TagSettingSchema.meta({
      description: 'Tag settings for this placement.',
    }).exactOptional(),
    videoActiveViewOptOut: z
      .boolean()
      .meta({
        description:
          'Whether Verification and ActiveView are disabled for in-stream video creatives for this placement. The same setting videoActiveViewOptOut exists on the site level -- the opt out occurs if either of these settings are true. These settings are distinct from DirectorySites.settings.activeViewOptOut or Sites.siteSettings.activeViewOptOut which only apply to display ads. However, Accounts.activeViewOptOut opts out both video traffic, as well as display ads, from Verification and ActiveView.',
      })
      .exactOptional(),
    videoSettings: VideoSettingsSchema.meta({
      description:
        'A collection of settings which affect video creatives served through this placement. Applicable to placements with IN_STREAM_VIDEO compatibility.',
    }).exactOptional(),
    vpaidAdapterChoice: z
      .enum(['DEFAULT', 'FLASH', 'HTML5', 'BOTH'])
      .meta({
        description:
          'VPAID adapter setting for this placement. Controls which VPAID format the measurement adapter will use for in-stream video creatives assigned to this placement. *Note:* Flash is no longer supported. This field now defaults to HTML5 when the following values are provided: FLASH, BOTH.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains properties of a placement.' })

export type Placement = z.infer<typeof PlacementSchema>

export const PlacementGroupSchema = z
  .object({
    accountId: z
      .string()
      .meta({
        description:
          'Account ID of this placement group. This is a read-only field that can be left blank.',
      })
      .exactOptional(),
    advertiserId: z
      .string()
      .meta({
        description:
          'Advertiser ID of this placement group. This is a required field on insertion.',
      })
      .exactOptional(),
    advertiserIdDimensionValue: DimensionValueSchema.meta({
      description:
        'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
    }).exactOptional(),
    archived: z
      .boolean()
      .meta({ description: 'Whether this placement group is archived.' })
      .exactOptional(),
    campaignId: z
      .string()
      .meta({
        description: 'Campaign ID of this placement group. This field is required on insertion.',
      })
      .exactOptional(),
    campaignIdDimensionValue: DimensionValueSchema.meta({
      description:
        'Dimension value for the ID of the campaign. This is a read-only, auto-generated field.',
    }).exactOptional(),
    childPlacementIds: z
      .array(z.string())
      .meta({
        description:
          'IDs of placements which are assigned to this placement group. This is a read-only, auto-generated field.',
      })
      .exactOptional(),
    comment: z.string().meta({ description: 'Comments for this placement group.' }).exactOptional(),
    contentCategoryId: z
      .string()
      .meta({ description: 'ID of the content category assigned to this placement group.' })
      .exactOptional(),
    createInfo: LastModifiedInfoSchema.meta({
      description:
        'Information about the creation of this placement group. This is a read-only field.',
    }).exactOptional(),
    directorySiteId: z
      .string()
      .meta({
        description:
          'Directory site ID associated with this placement group. On insert, you must set either this field or the site_id field to specify the site associated with this placement group. This is a required field that is read-only after insertion.',
      })
      .exactOptional(),
    directorySiteIdDimensionValue: DimensionValueSchema.meta({
      description:
        'Dimension value for the ID of the directory site. This is a read-only, auto-generated field.',
    }).exactOptional(),
    externalId: z.string().meta({ description: 'External ID for this placement.' }).exactOptional(),
    id: z
      .string()
      .meta({
        description: 'ID of this placement group. This is a read-only, auto-generated field.',
      })
      .exactOptional(),
    idDimensionValue: DimensionValueSchema.meta({
      description:
        'Dimension value for the ID of this placement group. This is a read-only, auto-generated field.',
    }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementGroup".',
      })
      .exactOptional(),
    lastModifiedInfo: LastModifiedInfoSchema.meta({
      description:
        'Information about the most recent modification of this placement group. This is a read-only field.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of this placement group. This is a required field and must be less than 256 characters long.',
      })
      .exactOptional(),
    placementGroupType: z
      .enum(['PLACEMENT_PACKAGE', 'PLACEMENT_ROADBLOCK'])
      .meta({
        description:
          'Type of this placement group. A package is a simple group of placements that acts as a single pricing point for a group of tags. A roadblock is a group of placements that not only acts as a single pricing point, but also assumes that all the tags in it will be served at the same time. A roadblock requires one of its assigned placements to be marked as primary for reporting. This field is required on insertion.',
      })
      .exactOptional(),
    placementStrategyId: z
      .string()
      .meta({ description: 'ID of the placement strategy assigned to this placement group.' })
      .exactOptional(),
    pricingSchedule: PricingScheduleSchema.meta({
      description: 'Pricing schedule of this placement group. This field is required on insertion.',
    }).exactOptional(),
    primaryPlacementId: z
      .string()
      .meta({
        description:
          'ID of the primary placement, used to calculate the media cost of a roadblock (placement group). Modifying this field will automatically modify the primary field on all affected roadblock child placements.',
      })
      .exactOptional(),
    primaryPlacementIdDimensionValue: DimensionValueSchema.meta({
      description:
        'Dimension value for the ID of the primary placement. This is a read-only, auto-generated field.',
    }).exactOptional(),
    siteId: z
      .string()
      .meta({
        description:
          'Site ID associated with this placement group. On insert, you must set either this field or the directorySiteId field to specify the site associated with this placement group. This is a required field that is read-only after insertion.',
      })
      .exactOptional(),
    siteIdDimensionValue: DimensionValueSchema.meta({
      description:
        'Dimension value for the ID of the site. This is a read-only, auto-generated field.',
    }).exactOptional(),
    subaccountId: z
      .string()
      .meta({
        description:
          'Subaccount ID of this placement group. This is a read-only field that can be left blank.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains properties of a package or roadblock.' })

export type PlacementGroup = z.infer<typeof PlacementGroupSchema>

export const PlacementGroupsListResponseSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementGroupsListResponse".',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Pagination token to be used for the next list operation.' })
      .exactOptional(),
    placementGroups: z
      .array(PlacementGroupSchema)
      .meta({ description: 'Placement group collection.' })
      .exactOptional(),
  })
  .meta({ description: 'Placement Group List Response' })

export type PlacementGroupsListResponse = z.infer<typeof PlacementGroupsListResponseSchema>

export const PlacementStrategySchema = z
  .object({
    accountId: z
      .string()
      .meta({
        description:
          'Account ID of this placement strategy.This is a read-only field that can be left blank.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'ID of this placement strategy. This is a read-only, auto-generated field.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementStrategy".',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of this placement strategy. This is a required field. It must be less than 256 characters long and unique among placement strategies of the same account.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains properties of a placement strategy.' })

export type PlacementStrategy = z.infer<typeof PlacementStrategySchema>

export const PlacementStrategiesListResponseSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementStrategiesListResponse".',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Pagination token to be used for the next list operation.' })
      .exactOptional(),
    placementStrategies: z
      .array(PlacementStrategySchema)
      .meta({ description: 'Placement strategy collection.' })
      .exactOptional(),
  })
  .meta({ description: 'Placement Strategy List Response' })

export type PlacementStrategiesListResponse = z.infer<typeof PlacementStrategiesListResponseSchema>

export const TagDataSchema = z
  .object({
    adId: z
      .string()
      .meta({
        description:
          'Ad associated with this placement tag. Applicable only when format is PLACEMENT_TAG_TRACKING.',
      })
      .exactOptional(),
    clickTag: z.string().meta({ description: 'Tag string to record a click.' }).exactOptional(),
    creativeId: z
      .string()
      .meta({
        description:
          'Creative associated with this placement tag. Applicable only when format is PLACEMENT_TAG_TRACKING.',
      })
      .exactOptional(),
    format: z
      .enum([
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
      ])
      .meta({ description: 'TagData tag format of this tag.' })
      .exactOptional(),
    impressionTag: z
      .string()
      .meta({ description: 'Tag string for serving an ad.' })
      .exactOptional(),
  })
  .meta({ description: 'Placement Tag Data' })

export type TagData = z.infer<typeof TagDataSchema>

export const PlacementTagSchema = z
  .object({
    placementId: z.string().meta({ description: 'Placement ID' }).exactOptional(),
    tagDatas: z
      .array(TagDataSchema)
      .meta({ description: 'Tags generated for this placement.' })
      .exactOptional(),
  })
  .meta({ description: 'Placement Tag' })

export type PlacementTag = z.infer<typeof PlacementTagSchema>

export const PlacementsGenerateTagsResponseSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementsGenerateTagsResponse".',
      })
      .exactOptional(),
    placementTags: z
      .array(PlacementTagSchema)
      .meta({ description: 'Set of generated tags for the specified placements.' })
      .exactOptional(),
  })
  .meta({ description: 'Placement GenerateTags Response' })

export type PlacementsGenerateTagsResponse = z.infer<typeof PlacementsGenerateTagsResponseSchema>

export const PlacementsListResponseSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementsListResponse".',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Pagination token to be used for the next list operation.' })
      .exactOptional(),
    placements: z
      .array(PlacementSchema)
      .meta({ description: 'Placement collection.' })
      .exactOptional(),
  })
  .meta({ description: 'Placement List Response' })

export type PlacementsListResponse = z.infer<typeof PlacementsListResponseSchema>

export const PlatformTypesListResponseSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#platformTypesListResponse".',
      })
      .exactOptional(),
    platformTypes: z
      .array(PlatformTypeSchema)
      .meta({ description: 'Platform type collection.' })
      .exactOptional(),
  })
  .meta({ description: 'Platform Type List Response' })

export type PlatformTypesListResponse = z.infer<typeof PlatformTypesListResponseSchema>

export const PostalCodesListResponseSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#postalCodesListResponse".',
      })
      .exactOptional(),
    postalCodes: z
      .array(PostalCodeSchema)
      .meta({ description: 'Postal code collection.' })
      .exactOptional(),
  })
  .meta({ description: 'Postal Code List Response' })

export type PostalCodesListResponse = z.infer<typeof PostalCodesListResponseSchema>

export const ProjectSchema = z
  .object({
    accountId: z.string().meta({ description: 'Account ID of this project.' }).exactOptional(),
    advertiserId: z
      .string()
      .meta({ description: 'Advertiser ID of this project.' })
      .exactOptional(),
    audienceAgeGroup: z
      .enum([
        'PLANNING_AUDIENCE_AGE_18_24',
        'PLANNING_AUDIENCE_AGE_25_34',
        'PLANNING_AUDIENCE_AGE_35_44',
        'PLANNING_AUDIENCE_AGE_45_54',
        'PLANNING_AUDIENCE_AGE_55_64',
        'PLANNING_AUDIENCE_AGE_65_OR_MORE',
        'PLANNING_AUDIENCE_AGE_UNKNOWN',
      ])
      .meta({ description: 'Audience age group of this project.' })
      .exactOptional(),
    audienceGender: z
      .enum(['PLANNING_AUDIENCE_GENDER_MALE', 'PLANNING_AUDIENCE_GENDER_FEMALE'])
      .meta({ description: 'Audience gender of this project.' })
      .exactOptional(),
    budget: z
      .string()
      .meta({
        description:
          'Budget of this project in the currency specified by the current account. The value stored in this field represents only the non-fractional amount. For example, for USD, the smallest value that can be represented by this field is 1 US dollar.',
      })
      .exactOptional(),
    clientBillingCode: z
      .string()
      .meta({ description: 'Client billing code of this project.' })
      .exactOptional(),
    clientName: z.string().meta({ description: 'Name of the project client.' }).exactOptional(),
    endDate: z.iso.date().exactOptional(),
    id: z
      .string()
      .meta({ description: 'ID of this project. This is a read-only, auto-generated field.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#project".',
      })
      .exactOptional(),
    lastModifiedInfo: LastModifiedInfoSchema.meta({
      description: 'Information about the most recent modification of this project.',
    }).exactOptional(),
    name: z.string().meta({ description: 'Name of this project.' }).exactOptional(),
    overview: z.string().meta({ description: 'Overview of this project.' }).exactOptional(),
    startDate: z.iso.date().exactOptional(),
    subaccountId: z
      .string()
      .meta({ description: 'Subaccount ID of this project.' })
      .exactOptional(),
    targetClicks: z
      .string()
      .meta({ description: 'Number of clicks that the advertiser is targeting.' })
      .exactOptional(),
    targetConversions: z
      .string()
      .meta({ description: 'Number of conversions that the advertiser is targeting.' })
      .exactOptional(),
    targetCpaNanos: z
      .string()
      .meta({ description: 'CPA that the advertiser is targeting.' })
      .exactOptional(),
    targetCpcNanos: z
      .string()
      .meta({ description: 'CPC that the advertiser is targeting.' })
      .exactOptional(),
    targetCpmActiveViewNanos: z
      .string()
      .meta({ description: 'vCPM from Active View that the advertiser is targeting.' })
      .exactOptional(),
    targetCpmNanos: z
      .string()
      .meta({ description: 'CPM that the advertiser is targeting.' })
      .exactOptional(),
    targetImpressions: z
      .string()
      .meta({ description: 'Number of impressions that the advertiser is targeting.' })
      .exactOptional(),
  })
  .meta({ description: 'Contains properties of a Planning project.' })

export type Project = z.infer<typeof ProjectSchema>

export const ProjectsListResponseSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#projectsListResponse".',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Pagination token to be used for the next list operation.' })
      .exactOptional(),
    projects: z.array(ProjectSchema).meta({ description: 'Project collection.' }).exactOptional(),
  })
  .meta({ description: 'Project List Response' })

export type ProjectsListResponse = z.infer<typeof ProjectsListResponseSchema>

export const RecipientSchema = z
  .object({
    deliveryType: z
      .enum(['LINK', 'ATTACHMENT'])
      .meta({ description: 'The delivery type for the recipient.' })
      .exactOptional(),
    email: z.string().meta({ description: 'The email address of the recipient.' }).exactOptional(),
    kind: z
      .string()
      .meta({ description: 'The kind of resource this is, in this case dfareporting#recipient.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a recipient.' })

export type Recipient = z.infer<typeof RecipientSchema>

export const RegionsListResponseSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#regionsListResponse".',
      })
      .exactOptional(),
    regions: z.array(RegionSchema).meta({ description: 'Region collection.' }).exactOptional(),
  })
  .meta({ description: 'Region List Response' })

export type RegionsListResponse = z.infer<typeof RegionsListResponseSchema>

export const RemarketingListSchema = z
  .object({
    accountId: z
      .string()
      .meta({
        description:
          'Account ID of this remarketing list. This is a read-only, auto-generated field that is only returned in GET requests.',
      })
      .exactOptional(),
    active: z
      .boolean()
      .meta({ description: 'Whether this remarketing list is active.' })
      .exactOptional(),
    advertiserId: z
      .string()
      .meta({
        description:
          'Dimension value for the advertiser ID that owns this remarketing list. This is a required field.',
      })
      .exactOptional(),
    advertiserIdDimensionValue: DimensionValueSchema.meta({
      description:
        'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
    }).exactOptional(),
    description: z.string().meta({ description: 'Remarketing list description.' }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'Remarketing list ID. This is a read-only, auto-generated field.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#remarketingList".',
      })
      .exactOptional(),
    lifeSpan: z
      .string()
      .meta({
        description:
          'Number of days that a user should remain in the remarketing list without an impression. Acceptable values are 1 to 540, inclusive.',
      })
      .exactOptional(),
    listPopulationRule: ListPopulationRuleSchema.meta({
      description: 'Rule used to populate the remarketing list with users.',
    }).exactOptional(),
    listSize: z
      .string()
      .meta({ description: 'Number of users currently in the list. This is a read-only field.' })
      .exactOptional(),
    listSource: z
      .enum([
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
      ])
      .meta({ description: 'Product from which this remarketing list was originated.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of the remarketing list. This is a required field. Must be no greater than 128 characters long.',
      })
      .exactOptional(),
    subaccountId: z
      .string()
      .meta({
        description:
          'Subaccount ID of this remarketing list. This is a read-only, auto-generated field that is only returned in GET requests.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Contains properties of a remarketing list. Remarketing enables you to create lists of users who have performed specific actions on a site, then target ads to members of those lists. This resource can be used to manage remarketing lists that are owned by your advertisers. To see all remarketing lists that are visible to your advertisers, including those that are shared to your advertiser or account, use the TargetableRemarketingLists resource.',
  })

export type RemarketingList = z.infer<typeof RemarketingListSchema>

export const RemarketingListShareSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#remarketingListShare".',
      })
      .exactOptional(),
    remarketingListId: z
      .string()
      .meta({ description: 'Remarketing list ID. This is a read-only, auto-generated field.' })
      .exactOptional(),
    sharedAccountIds: z
      .array(z.string())
      .meta({ description: 'Accounts that the remarketing list is shared with.' })
      .exactOptional(),
    sharedAdvertiserIds: z
      .array(z.string())
      .meta({ description: 'Advertisers that the remarketing list is shared with.' })
      .exactOptional(),
  })
  .meta({
    description:
      "Contains properties of a remarketing list's sharing information. Sharing allows other accounts or advertisers to target to your remarketing lists. This resource can be used to manage remarketing list sharing to other accounts and advertisers.",
  })

export type RemarketingListShare = z.infer<typeof RemarketingListShareSchema>

export const RemarketingListsListResponseSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#remarketingListsListResponse".',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Pagination token to be used for the next list operation.' })
      .exactOptional(),
    remarketingLists: z
      .array(RemarketingListSchema)
      .meta({ description: 'Remarketing list collection.' })
      .exactOptional(),
  })
  .meta({ description: 'Remarketing list response' })

export type RemarketingListsListResponse = z.infer<typeof RemarketingListsListResponseSchema>

export const SortedDimensionSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description: 'The kind of resource this is, in this case dfareporting#sortedDimension.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the dimension.' }).exactOptional(),
    sortOrder: z
      .enum(['ASCENDING', 'DESCENDING'])
      .meta({ description: 'An optional sort order for the dimension column.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a sorted dimension.' })

export type SortedDimension = z.infer<typeof SortedDimensionSchema>

export const ReportSchema = z
  .object({
    accountId: z
      .string()
      .meta({ description: 'The account ID to which this report belongs.' })
      .exactOptional(),
    criteria: z
      .object({
        activities: ActivitiesSchema.meta({ description: 'Activity group.' }).exactOptional(),
        customRichMediaEvents: CustomRichMediaEventsSchema.meta({
          description: 'Custom Rich Media Events group.',
        }).exactOptional(),
        dateRange: DateRangeSchema.meta({
          description: 'The date range for which this report should be run.',
        }).exactOptional(),
        dimensionFilters: z
          .array(DimensionValueSchema)
          .meta({
            description:
              'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
          })
          .exactOptional(),
        dimensions: z
          .array(SortedDimensionSchema)
          .meta({ description: 'The list of standard dimensions the report should include.' })
          .exactOptional(),
        metricNames: z
          .array(z.string())
          .meta({ description: 'The list of names of metrics the report should include.' })
          .exactOptional(),
      })
      .meta({ description: 'The report criteria for a report of type "STANDARD".' })
      .exactOptional(),
    crossDimensionReachCriteria: z
      .object({
        breakdown: z
          .array(SortedDimensionSchema)
          .meta({ description: 'The list of dimensions the report should include.' })
          .exactOptional(),
        dateRange: DateRangeSchema.meta({
          description: 'The date range this report should be run for.',
        }).exactOptional(),
        dimension: z
          .enum(['ADVERTISER', 'CAMPAIGN', 'SITE_BY_ADVERTISER', 'SITE_BY_CAMPAIGN'])
          .meta({ description: 'The dimension option.' })
          .exactOptional(),
        dimensionFilters: z
          .array(DimensionValueSchema)
          .meta({ description: 'The list of filters on which dimensions are filtered.' })
          .exactOptional(),
        metricNames: z
          .array(z.string())
          .meta({ description: 'The list of names of metrics the report should include.' })
          .exactOptional(),
        overlapMetricNames: z
          .array(z.string())
          .meta({ description: 'The list of names of overlap metrics the report should include.' })
          .exactOptional(),
        pivoted: z
          .boolean()
          .meta({ description: 'Whether the report is pivoted or not. Defaults to true.' })
          .exactOptional(),
      })
      .meta({ description: 'The report criteria for a report of type "CROSS_DIMENSION_REACH".' })
      .exactOptional(),
    delivery: z
      .object({
        emailOwner: z
          .boolean()
          .meta({ description: 'Whether the report should be emailed to the report owner.' })
          .exactOptional(),
        emailOwnerDeliveryType: z
          .enum(['LINK', 'ATTACHMENT'])
          .meta({ description: 'The type of delivery for the owner to receive, if enabled.' })
          .exactOptional(),
        message: z
          .string()
          .meta({ description: 'The message to be sent with each email.' })
          .exactOptional(),
        recipients: z
          .array(RecipientSchema)
          .meta({ description: 'The list of recipients to which to email the report.' })
          .exactOptional(),
      })
      .meta({ description: "The report's email delivery settings." })
      .exactOptional(),
    etag: z
      .string()
      .meta({ description: 'The eTag of this response for caching purposes.' })
      .exactOptional(),
    fileName: z
      .string()
      .meta({ description: 'The filename used when generating report files for this report.' })
      .exactOptional(),
    floodlightCriteria: z
      .object({
        customRichMediaEvents: z
          .array(DimensionValueSchema)
          .meta({ description: 'The list of custom rich media events to include.' })
          .exactOptional(),
        dateRange: DateRangeSchema.meta({
          description: 'The date range this report should be run for.',
        }).exactOptional(),
        dimensionFilters: z
          .array(DimensionValueSchema)
          .meta({
            description:
              'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
          })
          .exactOptional(),
        dimensions: z
          .array(SortedDimensionSchema)
          .meta({ description: 'The list of dimensions the report should include.' })
          .exactOptional(),
        floodlightConfigId: DimensionValueSchema.meta({
          description:
            "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
        }).exactOptional(),
        metricNames: z
          .array(z.string())
          .meta({ description: 'The list of names of metrics the report should include.' })
          .exactOptional(),
        reportProperties: z
          .object({
            includeAttributedIPConversions: z
              .boolean()
              .meta({
                description:
                  'Include conversions that have no cookie, but do have an exposure path.',
              })
              .exactOptional(),
            includeUnattributedCookieConversions: z
              .boolean()
              .meta({
                description:
                  'Include conversions of users with a DoubleClick cookie but without an exposure. That means the user did not click or see an ad from the advertiser within the Floodlight group, or that the interaction happened outside the lookback window.',
              })
              .exactOptional(),
            includeUnattributedIPConversions: z
              .boolean()
              .meta({
                description:
                  'Include conversions that have no associated cookies and no exposures. It’s therefore impossible to know how the user was exposed to your ads during the lookback window prior to a conversion.',
              })
              .exactOptional(),
          })
          .meta({ description: 'The properties of the report.' })
          .exactOptional(),
      })
      .meta({ description: 'The report criteria for a report of type "FLOODLIGHT".' })
      .exactOptional(),
    format: z
      .enum(['CSV', 'EXCEL'])
      .meta({
        description:
          'The output format of the report. If not specified, default format is "CSV". Note that the actual format in the completed report file might differ if for instance the report\'s size exceeds the format\'s capabilities. "CSV" will then be the fallback format.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique ID identifying this report resource.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({ description: 'The kind of resource this is, in this case dfareporting#report.' })
      .exactOptional(),
    lastModifiedTime: z
      .string()
      .meta({
        description:
          'The timestamp (in milliseconds since epoch) of when this report was last modified.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the report.' }).exactOptional(),
    ownerProfileId: z
      .string()
      .meta({ description: 'The user profile id of the owner of this report.' })
      .exactOptional(),
    pathAttributionCriteria: z
      .object({
        activityFilters: z
          .array(DimensionValueSchema)
          .meta({ description: "The list of 'dfa:activity' values to filter on." })
          .exactOptional(),
        customChannelGrouping: ChannelGroupingSchema.meta({
          description: 'Channel Grouping.',
        }).exactOptional(),
        dateRange: DateRangeSchema.meta({
          description: 'The date range this report should be run for.',
        }).exactOptional(),
        dimensions: z
          .array(SortedDimensionSchema)
          .meta({ description: 'The list of dimensions the report should include.' })
          .exactOptional(),
        floodlightConfigId: DimensionValueSchema.meta({
          description:
            "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
        }).exactOptional(),
        metricNames: z
          .array(z.string())
          .meta({ description: 'The list of names of metrics the report should include.' })
          .exactOptional(),
        pathFilters: z
          .array(PathFilterSchema)
          .meta({ description: 'Path Filters.' })
          .exactOptional(),
      })
      .meta({ description: 'The report criteria for a report of type "PATH_ATTRIBUTION".' })
      .exactOptional(),
    pathCriteria: z
      .object({
        activityFilters: z
          .array(DimensionValueSchema)
          .meta({ description: "The list of 'dfa:activity' values to filter on." })
          .exactOptional(),
        customChannelGrouping: ChannelGroupingSchema.meta({
          description: 'Channel Grouping.',
        }).exactOptional(),
        dateRange: DateRangeSchema.meta({
          description: 'The date range this report should be run for.',
        }).exactOptional(),
        dimensions: z
          .array(SortedDimensionSchema)
          .meta({ description: 'The list of dimensions the report should include.' })
          .exactOptional(),
        floodlightConfigId: DimensionValueSchema.meta({
          description:
            "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
        }).exactOptional(),
        metricNames: z
          .array(z.string())
          .meta({ description: 'The list of names of metrics the report should include.' })
          .exactOptional(),
        pathFilters: z
          .array(PathFilterSchema)
          .meta({ description: 'Path Filters.' })
          .exactOptional(),
      })
      .meta({ description: 'The report criteria for a report of type "PATH".' })
      .exactOptional(),
    pathToConversionCriteria: z
      .object({
        activityFilters: z
          .array(DimensionValueSchema)
          .meta({ description: "The list of 'dfa:activity' values to filter on." })
          .exactOptional(),
        conversionDimensions: z
          .array(SortedDimensionSchema)
          .meta({ description: 'The list of conversion dimensions the report should include.' })
          .exactOptional(),
        customFloodlightVariables: z
          .array(SortedDimensionSchema)
          .meta({
            description: 'The list of custom floodlight variables the report should include.',
          })
          .exactOptional(),
        customRichMediaEvents: z
          .array(DimensionValueSchema)
          .meta({ description: 'The list of custom rich media events to include.' })
          .exactOptional(),
        dateRange: DateRangeSchema.meta({
          description: 'The date range this report should be run for.',
        }).exactOptional(),
        floodlightConfigId: DimensionValueSchema.meta({
          description:
            "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
        }).exactOptional(),
        metricNames: z
          .array(z.string())
          .meta({ description: 'The list of names of metrics the report should include.' })
          .exactOptional(),
        perInteractionDimensions: z
          .array(SortedDimensionSchema)
          .meta({
            description: 'The list of per interaction dimensions the report should include.',
          })
          .exactOptional(),
        reportProperties: z
          .object({
            clicksLookbackWindow: z
              .int32()
              .meta({
                description:
                  'CM360 checks to see if a click interaction occurred within the specified period of time before a conversion. By default the value is pulled from Floodlight or you can manually enter a custom value. Valid values: 1-90.',
              })
              .exactOptional(),
            impressionsLookbackWindow: z
              .int32()
              .meta({
                description:
                  'CM360 checks to see if an impression interaction occurred within the specified period of time before a conversion. By default the value is pulled from Floodlight or you can manually enter a custom value. Valid values: 1-90.',
              })
              .exactOptional(),
            includeAttributedIPConversions: z
              .boolean()
              .meta({ description: 'Deprecated: has no effect.' })
              .exactOptional(),
            includeUnattributedCookieConversions: z
              .boolean()
              .meta({
                description:
                  'Include conversions of users with a DoubleClick cookie but without an exposure. That means the user did not click or see an ad from the advertiser within the Floodlight group, or that the interaction happened outside the lookback window.',
              })
              .exactOptional(),
            includeUnattributedIPConversions: z
              .boolean()
              .meta({
                description:
                  'Include conversions that have no associated cookies and no exposures. It’s therefore impossible to know how the user was exposed to your ads during the lookback window prior to a conversion.',
              })
              .exactOptional(),
            maximumClickInteractions: z
              .int32()
              .meta({
                description:
                  'The maximum number of click interactions to include in the report. Advertisers currently paying for E2C reports get up to 200 (100 clicks, 100 impressions). If another advertiser in your network is paying for E2C, you can have up to 5 total exposures per report.',
              })
              .exactOptional(),
            maximumImpressionInteractions: z
              .int32()
              .meta({
                description:
                  'The maximum number of click interactions to include in the report. Advertisers currently paying for E2C reports get up to 200 (100 clicks, 100 impressions). If another advertiser in your network is paying for E2C, you can have up to 5 total exposures per report.',
              })
              .exactOptional(),
            maximumInteractionGap: z
              .int32()
              .meta({
                description:
                  'The maximum amount of time that can take place between interactions (clicks or impressions) by the same user. Valid values: 1-90.',
              })
              .exactOptional(),
            pivotOnInteractionPath: z
              .boolean()
              .meta({ description: 'Enable pivoting on interaction path.' })
              .exactOptional(),
          })
          .meta({ description: 'The properties of the report.' })
          .exactOptional(),
      })
      .meta({ description: 'The report criteria for a report of type "PATH_TO_CONVERSION".' })
      .exactOptional(),
    reachCriteria: z
      .object({
        activities: ActivitiesSchema.meta({ description: 'Activity group.' }).exactOptional(),
        customRichMediaEvents: CustomRichMediaEventsSchema.meta({
          description: 'Custom Rich Media Events group.',
        }).exactOptional(),
        dateRange: DateRangeSchema.meta({
          description: 'The date range this report should be run for.',
        }).exactOptional(),
        dimensionFilters: z
          .array(DimensionValueSchema)
          .meta({
            description:
              'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
          })
          .exactOptional(),
        dimensions: z
          .array(SortedDimensionSchema)
          .meta({ description: 'The list of dimensions the report should include.' })
          .exactOptional(),
        enableAllDimensionCombinations: z
          .boolean()
          .meta({
            description:
              'Whether to enable all reach dimension combinations in the report. Defaults to false. If enabled, the date range of the report should be within the last 42 days.',
          })
          .exactOptional(),
        metricNames: z
          .array(z.string())
          .meta({ description: 'The list of names of metrics the report should include.' })
          .exactOptional(),
        reachByFrequencyMetricNames: z
          .array(z.string())
          .meta({
            description:
              'The list of names of Reach By Frequency metrics the report should include.',
          })
          .exactOptional(),
      })
      .meta({ description: 'The report criteria for a report of type "REACH".' })
      .exactOptional(),
    schedule: z
      .object({
        active: z
          .boolean()
          .meta({
            description:
              'Whether the schedule is active or not. Must be set to either true or false.',
          })
          .exactOptional(),
        every: z
          .int32()
          .meta({
            description:
              'Defines every how many days, weeks or months the report should be run. Needs to be set when "repeats" is either "DAILY", "WEEKLY" or "MONTHLY".',
          })
          .exactOptional(),
        expirationDate: z.iso.date().exactOptional(),
        repeats: z
          .string()
          .meta({
            description:
              'The interval for which the report is repeated. Note: - "DAILY" also requires field "every" to be set. - "WEEKLY" also requires fields "every" and "repeatsOnWeekDays" to be set. - "MONTHLY" also requires fields "every" and "runsOnDayOfMonth" to be set. ',
          })
          .exactOptional(),
        repeatsOnWeekDays: z
          .array(
            z.enum(['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY']),
          )
          .meta({
            description: 'List of week days "WEEKLY" on which scheduled reports should run.',
          })
          .exactOptional(),
        runsOnDayOfMonth: z
          .enum(['DAY_OF_MONTH', 'WEEK_OF_MONTH'])
          .meta({
            description:
              'Enum to define for "MONTHLY" scheduled reports whether reports should be repeated on the same day of the month as "startDate" or the same day of the week of the month. Example: If \'startDate\' is Monday, April 2nd 2012 (2012-04-02), "DAY_OF_MONTH" would run subsequent reports on the 2nd of every Month, and "WEEK_OF_MONTH" would run subsequent reports on the first Monday of the month.',
          })
          .exactOptional(),
        startDate: z.iso.date().exactOptional(),
      })
      .meta({
        description:
          "The report's schedule. Can only be set if the report's 'dateRange' is a relative date range and the relative date range is not \"TODAY\".",
      })
      .exactOptional(),
    subAccountId: z
      .string()
      .meta({ description: 'The subaccount ID to which this report belongs if applicable.' })
      .exactOptional(),
    type: z
      .enum([
        'STANDARD',
        'REACH',
        'PATH_TO_CONVERSION',
        'CROSS_DIMENSION_REACH',
        'FLOODLIGHT',
        'PATH',
        'PATH_ATTRIBUTION',
      ])
      .meta({ description: 'The type of the report.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a Report resource.' })

export type Report = z.infer<typeof ReportSchema>

export const ReportListSchema = z
  .object({
    etag: z
      .string()
      .meta({ description: 'The eTag of this response for caching purposes.' })
      .exactOptional(),
    items: z
      .array(ReportSchema)
      .meta({ description: 'The reports returned in this response.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({ description: 'The kind of list this is, in this case dfareporting#reportList.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Continuation token used to page through reports. To retrieve the next page of results, set the next request\'s "pageToken" to the value of this field. The page token is only valid for a limited amount of time and should not be persisted.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents the list of reports.' })

export type ReportList = z.infer<typeof ReportListSchema>

export const SiteContactSchema = z
  .object({
    address: z.string().meta({ description: 'Address of this site contact.' }).exactOptional(),
    contactType: z
      .enum(['SALES_PERSON', 'TRAFFICKER'])
      .meta({ description: 'Site contact type.' })
      .exactOptional(),
    email: z
      .string()
      .meta({ description: 'Email address of this site contact. This is a required field.' })
      .exactOptional(),
    firstName: z.string().meta({ description: 'First name of this site contact.' }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'ID of this site contact. This is a read-only, auto-generated field.' })
      .exactOptional(),
    lastName: z.string().meta({ description: 'Last name of this site contact.' }).exactOptional(),
    phone: z
      .string()
      .meta({ description: 'Primary phone number of this site contact.' })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'Title or designation of this site contact.' })
      .exactOptional(),
  })
  .meta({ description: 'Site Contact' })

export type SiteContact = z.infer<typeof SiteContactSchema>

export const SiteSettingsSchema = z
  .object({
    activeViewOptOut: z
      .boolean()
      .meta({ description: 'Whether active view creatives are disabled for this site.' })
      .exactOptional(),
    adBlockingOptOut: z
      .boolean()
      .meta({
        description:
          'Whether this site opts out of ad blocking. When true, ad blocking is disabled for all placements under the site, regardless of the individual placement settings. When false, the campaign and placement settings take effect.',
      })
      .exactOptional(),
    disableNewCookie: z
      .boolean()
      .meta({ description: 'Whether new cookies are disabled for this site.' })
      .exactOptional(),
    tagSetting: TagSettingSchema.meta({
      description: 'Configuration settings for dynamic and image floodlight tags.',
    }).exactOptional(),
    videoActiveViewOptOutTemplate: z
      .boolean()
      .meta({
        description:
          'Whether Verification and ActiveView for in-stream video creatives are disabled by default for new placements created under this site. This value will be used to populate the placement.videoActiveViewOptOut field, when no value is specified for the new placement.',
      })
      .exactOptional(),
    vpaidAdapterChoiceTemplate: z
      .enum(['DEFAULT', 'FLASH', 'HTML5', 'BOTH'])
      .meta({
        description:
          "Default VPAID adapter setting for new placements created under this site. This value will be used to populate the placements.vpaidAdapterChoice field, when no value is specified for the new placement. Controls which VPAID format the measurement adapter will use for in-stream video creatives assigned to the placement. The publisher's specifications will typically determine this setting. For VPAID creatives, the adapter format will match the VPAID format (HTML5 VPAID creatives use the HTML5 adapter). *Note:* Flash is no longer supported. This field now defaults to HTML5 when the following values are provided: FLASH, BOTH.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Site Settings' })

export type SiteSettings = z.infer<typeof SiteSettingsSchema>

export const SiteCompanionSettingSchema = z
  .object({
    companionsDisabled: z
      .boolean()
      .meta({ description: 'Whether companions are disabled for this site template.' })
      .exactOptional(),
    enabledSizes: z
      .array(SizeSchema)
      .meta({
        description:
          'Allowlist of companion sizes to be served via this site template. Set this list to null or empty to serve all companion sizes.',
      })
      .exactOptional(),
    imageOnly: z
      .boolean()
      .meta({ description: 'Whether to serve only static images as companions.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#siteCompanionSetting".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Companion Settings' })

export type SiteCompanionSetting = z.infer<typeof SiteCompanionSettingSchema>

export const SiteSkippableSettingSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#siteSkippableSetting".',
      })
      .exactOptional(),
    progressOffset: VideoOffsetSchema.meta({
      description:
        'Amount of time to play videos served to this site template before counting a view. Applicable when skippable is true.',
    }).exactOptional(),
    skipOffset: VideoOffsetSchema.meta({
      description:
        'Amount of time to play videos served to this site before the skip button should appear. Applicable when skippable is true.',
    }).exactOptional(),
    skippable: z
      .boolean()
      .meta({
        description:
          'Whether the user can skip creatives served to this site. This will act as default for new placements created under this site.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Skippable Settings' })

export type SiteSkippableSetting = z.infer<typeof SiteSkippableSettingSchema>

export const SiteTranscodeSettingSchema = z
  .object({
    enabledVideoFormats: z
      .array(z.int32())
      .meta({
        description:
          'Allowlist of video formats to be served to this site template. Set this list to null or empty to serve all video formats.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#siteTranscodeSetting".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Transcode Settings' })

export type SiteTranscodeSetting = z.infer<typeof SiteTranscodeSettingSchema>

export const SiteVideoSettingsSchema = z
  .object({
    companionSettings: SiteCompanionSettingSchema.meta({
      description: 'Settings for the companion creatives of video creatives served to this site.',
    }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#siteVideoSettings".',
      })
      .exactOptional(),
    obaEnabled: z
      .boolean()
      .meta({ description: 'Whether OBA icons are enabled for this placement.' })
      .exactOptional(),
    obaSettings: ObaIconSchema.meta({
      description:
        'Settings for the OBA icon of video creatives served to this site. This will act as default for new placements created under this site.',
    }).exactOptional(),
    orientation: z
      .enum(['ANY', 'LANDSCAPE', 'PORTRAIT'])
      .meta({
        description:
          'Orientation of a site template used for video. This will act as default for new placements created under this site.',
      })
      .exactOptional(),
    skippableSettings: SiteSkippableSettingSchema.meta({
      description:
        'Settings for the skippability of video creatives served to this site. This will act as default for new placements created under this site.',
    }).exactOptional(),
    transcodeSettings: SiteTranscodeSettingSchema.meta({
      description:
        'Settings for the transcodes of video creatives served to this site. This will act as default for new placements created under this site.',
    }).exactOptional(),
  })
  .meta({ description: 'Video Settings' })

export type SiteVideoSettings = z.infer<typeof SiteVideoSettingsSchema>

export const SiteSchema = z
  .object({
    accountId: z
      .string()
      .meta({
        description: 'Account ID of this site. This is a read-only field that can be left blank.',
      })
      .exactOptional(),
    approved: z.boolean().meta({ description: 'Whether this site is approved.' }).exactOptional(),
    directorySiteId: z
      .string()
      .meta({
        description:
          'Directory site associated with this site. This is a required field that is read-only after insertion.',
      })
      .exactOptional(),
    directorySiteIdDimensionValue: DimensionValueSchema.meta({
      description:
        'Dimension value for the ID of the directory site. This is a read-only, auto-generated field.',
    }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'ID of this site. This is a read-only, auto-generated field.' })
      .exactOptional(),
    idDimensionValue: DimensionValueSchema.meta({
      description:
        'Dimension value for the ID of this site. This is a read-only, auto-generated field.',
    }).exactOptional(),
    keyName: z
      .string()
      .meta({ description: 'Key name of this site. This is a read-only, auto-generated field.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#site".',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of this site.This is a required field. Must be less than 128 characters long. If this site is under a subaccount, the name must be unique among sites of the same subaccount. Otherwise, this site is a top-level site, and the name must be unique among top-level sites of the same account.',
      })
      .exactOptional(),
    siteContacts: z
      .array(SiteContactSchema)
      .meta({ description: 'Site contacts.' })
      .exactOptional(),
    siteSettings: SiteSettingsSchema.meta({ description: 'Site-wide settings.' }).exactOptional(),
    subaccountId: z
      .string()
      .meta({
        description:
          'Subaccount ID of this site. This is a read-only field that can be left blank.',
      })
      .exactOptional(),
    videoSettings: SiteVideoSettingsSchema.meta({
      description:
        'Default video settings for new placements created under this site. This value will be used to populate the placements.videoSettings field, when no value is specified for the new placement.',
    }).exactOptional(),
  })
  .meta({ description: 'Contains properties of a site.' })

export type Site = z.infer<typeof SiteSchema>

export const SitesListResponseSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#sitesListResponse".',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Pagination token to be used for the next list operation.' })
      .exactOptional(),
    sites: z.array(SiteSchema).meta({ description: 'Site collection.' }).exactOptional(),
  })
  .meta({ description: 'Site List Response' })

export type SitesListResponse = z.infer<typeof SitesListResponseSchema>

export const SizesListResponseSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#sizesListResponse".',
      })
      .exactOptional(),
    sizes: z.array(SizeSchema).meta({ description: 'Size collection.' }).exactOptional(),
  })
  .meta({ description: 'Size List Response' })

export type SizesListResponse = z.infer<typeof SizesListResponseSchema>

export const SubaccountSchema = z
  .object({
    accountId: z
      .string()
      .meta({
        description:
          'ID of the account that contains this subaccount. This is a read-only field that can be left blank.',
      })
      .exactOptional(),
    availablePermissionIds: z
      .array(z.string())
      .meta({ description: 'IDs of the available user role permissions for this subaccount.' })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'ID of this subaccount. This is a read-only, auto-generated field.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#subaccount".',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of this subaccount. This is a required field. Must be less than 128 characters long and be unique among subaccounts of the same account.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains properties of a Campaign Manager subaccount.' })

export type Subaccount = z.infer<typeof SubaccountSchema>

export const SubaccountsListResponseSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#subaccountsListResponse".',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Pagination token to be used for the next list operation.' })
      .exactOptional(),
    subaccounts: z
      .array(SubaccountSchema)
      .meta({ description: 'Subaccount collection.' })
      .exactOptional(),
  })
  .meta({ description: 'Subaccount List Response' })

export type SubaccountsListResponse = z.infer<typeof SubaccountsListResponseSchema>

export const TargetableRemarketingListSchema = z
  .object({
    accountId: z
      .string()
      .meta({
        description:
          'Account ID of this remarketing list. This is a read-only, auto-generated field that is only returned in GET requests.',
      })
      .exactOptional(),
    active: z
      .boolean()
      .meta({ description: 'Whether this targetable remarketing list is active.' })
      .exactOptional(),
    advertiserId: z
      .string()
      .meta({
        description:
          'Dimension value for the advertiser ID that owns this targetable remarketing list.',
      })
      .exactOptional(),
    advertiserIdDimensionValue: DimensionValueSchema.meta({
      description: 'Dimension value for the ID of the advertiser.',
    }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'Targetable remarketing list description.' })
      .exactOptional(),
    id: z.string().meta({ description: 'Targetable remarketing list ID.' }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#targetableRemarketingList".',
      })
      .exactOptional(),
    lifeSpan: z
      .string()
      .meta({
        description:
          'Number of days that a user should remain in the targetable remarketing list without an impression.',
      })
      .exactOptional(),
    listSize: z
      .string()
      .meta({ description: 'Number of users currently in the list. This is a read-only field.' })
      .exactOptional(),
    listSource: z
      .enum([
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
      ])
      .meta({ description: 'Product from which this targetable remarketing list was originated.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of the targetable remarketing list. Is no greater than 128 characters long.',
      })
      .exactOptional(),
    subaccountId: z
      .string()
      .meta({
        description:
          'Subaccount ID of this remarketing list. This is a read-only, auto-generated field that is only returned in GET requests.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Contains properties of a targetable remarketing list. Remarketing enables you to create lists of users who have performed specific actions on a site, then target ads to members of those lists. This resource is a read-only view of a remarketing list to be used to faciliate targeting ads to specific lists. Remarketing lists that are owned by your advertisers and those that are shared to your advertisers or account are accessible via this resource. To manage remarketing lists that are owned by your advertisers, use the RemarketingLists resource.',
  })

export type TargetableRemarketingList = z.infer<typeof TargetableRemarketingListSchema>

export const TargetableRemarketingListsListResponseSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#targetableRemarketingListsListResponse".',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Pagination token to be used for the next list operation.' })
      .exactOptional(),
    targetableRemarketingLists: z
      .array(TargetableRemarketingListSchema)
      .meta({ description: 'Targetable remarketing list collection.' })
      .exactOptional(),
  })
  .meta({ description: 'Targetable remarketing list response' })

export type TargetableRemarketingListsListResponse = z.infer<
  typeof TargetableRemarketingListsListResponseSchema
>

export const TargetingTemplateSchema = z
  .object({
    accountId: z
      .string()
      .meta({
        description:
          'Account ID of this targeting template. This field, if left unset, will be auto-generated on insert and is read-only after insert.',
      })
      .exactOptional(),
    advertiserId: z
      .string()
      .meta({
        description:
          'Advertiser ID of this targeting template. This is a required field on insert and is read-only after insert.',
      })
      .exactOptional(),
    advertiserIdDimensionValue: DimensionValueSchema.meta({
      description:
        'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
    }).exactOptional(),
    dayPartTargeting: DayPartTargetingSchema.meta({
      description: 'Time and day targeting criteria.',
    }).exactOptional(),
    geoTargeting: GeoTargetingSchema.meta({
      description: 'Geographical targeting criteria.',
    }).exactOptional(),
    id: z
      .string()
      .meta({
        description: 'ID of this targeting template. This is a read-only, auto-generated field.',
      })
      .exactOptional(),
    keyValueTargetingExpression: KeyValueTargetingExpressionSchema.meta({
      description: 'Key-value targeting criteria.',
    }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#targetingTemplate".',
      })
      .exactOptional(),
    languageTargeting: LanguageTargetingSchema.meta({
      description: 'Language targeting criteria.',
    }).exactOptional(),
    listTargetingExpression: ListTargetingExpressionSchema.meta({
      description: 'Remarketing list targeting criteria.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of this targeting template. This field is required. It must be less than 256 characters long and unique within an advertiser.',
      })
      .exactOptional(),
    subaccountId: z
      .string()
      .meta({
        description:
          'Subaccount ID of this targeting template. This field, if left unset, will be auto-generated on insert and is read-only after insert.',
      })
      .exactOptional(),
    technologyTargeting: TechnologyTargetingSchema.meta({
      description: 'Technology platform targeting criteria.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Contains properties of a targeting template. A targeting template encapsulates targeting information which can be reused across multiple ads.',
  })

export type TargetingTemplate = z.infer<typeof TargetingTemplateSchema>

export const TargetingTemplatesListResponseSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#targetingTemplatesListResponse".',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Pagination token to be used for the next list operation.' })
      .exactOptional(),
    targetingTemplates: z
      .array(TargetingTemplateSchema)
      .meta({ description: 'Targeting template collection.' })
      .exactOptional(),
  })
  .meta({ description: 'Targeting Template List Response' })

export type TargetingTemplatesListResponse = z.infer<typeof TargetingTemplatesListResponseSchema>

export const UserProfileSchema = z
  .object({
    accountId: z
      .string()
      .meta({ description: 'The account ID to which this profile belongs.' })
      .exactOptional(),
    accountName: z
      .string()
      .meta({ description: 'The account name this profile belongs to.' })
      .exactOptional(),
    etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userProfile".',
      })
      .exactOptional(),
    profileId: z
      .string()
      .meta({ description: 'The unique ID of the user profile.' })
      .exactOptional(),
    subAccountId: z
      .string()
      .meta({ description: 'The sub account ID this profile belongs to if applicable.' })
      .exactOptional(),
    subAccountName: z
      .string()
      .meta({ description: 'The sub account name this profile belongs to if applicable.' })
      .exactOptional(),
    userName: z.string().meta({ description: 'The user name.' }).exactOptional(),
  })
  .meta({
    description:
      'A UserProfile resource lets you list all DFA user profiles that are associated with a Google user account. The profile_id needs to be specified in other API requests. ',
  })

export type UserProfile = z.infer<typeof UserProfileSchema>

export const UserProfileListSchema = z
  .object({
    etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
    items: z
      .array(UserProfileSchema)
      .meta({ description: 'The user profiles returned in this response.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userProfileList".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents the list of user profiles.' })

export type UserProfileList = z.infer<typeof UserProfileListSchema>

export const UserRolePermissionSchema = z
  .object({
    availability: z
      .enum([
        'NOT_AVAILABLE_BY_DEFAULT',
        'ACCOUNT_BY_DEFAULT',
        'SUBACCOUNT_AND_ACCOUNT_BY_DEFAULT',
        'ACCOUNT_ALWAYS',
        'SUBACCOUNT_AND_ACCOUNT_ALWAYS',
        'USER_PROFILE_ONLY',
      ])
      .meta({ description: 'Levels of availability for a user role permission.' })
      .exactOptional(),
    id: z.string().meta({ description: 'ID of this user role permission.' }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userRolePermission".',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of this user role permission.' }).exactOptional(),
    permissionGroupId: z
      .string()
      .meta({
        description: 'ID of the permission group that this user role permission belongs to.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains properties of a user role permission.' })

export type UserRolePermission = z.infer<typeof UserRolePermissionSchema>

export const UserRoleSchema = z
  .object({
    accountId: z
      .string()
      .meta({
        description:
          'Account ID of this user role. This is a read-only field that can be left blank.',
      })
      .exactOptional(),
    defaultUserRole: z
      .boolean()
      .meta({
        description:
          'Whether this is a default user role. Default user roles are created by the system for the account/subaccount and cannot be modified or deleted. Each default user role comes with a basic set of preassigned permissions.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'ID of this user role. This is a read-only, auto-generated field.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userRole".',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of this user role. This is a required field. Must be less than 256 characters long. If this user role is under a subaccount, the name must be unique among sites of the same subaccount. Otherwise, this user role is a top-level user role, and the name must be unique among top-level user roles of the same account.',
      })
      .exactOptional(),
    parentUserRoleId: z
      .string()
      .meta({
        description:
          'ID of the user role that this user role is based on or copied from. This is a required field.',
      })
      .exactOptional(),
    permissions: z
      .array(UserRolePermissionSchema)
      .meta({ description: 'List of permissions associated with this user role.' })
      .exactOptional(),
    subaccountId: z
      .string()
      .meta({
        description:
          'Subaccount ID of this user role. This is a read-only field that can be left blank.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains properties of auser role, which is used to manage user access.' })

export type UserRole = z.infer<typeof UserRoleSchema>

export const UserRolePermissionGroupSchema = z
  .object({
    id: z.string().meta({ description: 'ID of this user role permission.' }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userRolePermissionGroup".',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of this user role permission group.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a grouping of related user role permissions.' })

export type UserRolePermissionGroup = z.infer<typeof UserRolePermissionGroupSchema>

export const UserRolePermissionGroupsListResponseSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userRolePermissionGroupsListResponse".',
      })
      .exactOptional(),
    userRolePermissionGroups: z
      .array(UserRolePermissionGroupSchema)
      .meta({ description: 'User role permission group collection.' })
      .exactOptional(),
  })
  .meta({ description: 'User Role Permission Group List Response' })

export type UserRolePermissionGroupsListResponse = z.infer<
  typeof UserRolePermissionGroupsListResponseSchema
>

export const UserRolePermissionsListResponseSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userRolePermissionsListResponse".',
      })
      .exactOptional(),
    userRolePermissions: z
      .array(UserRolePermissionSchema)
      .meta({ description: 'User role permission collection.' })
      .exactOptional(),
  })
  .meta({ description: 'User Role Permission List Response' })

export type UserRolePermissionsListResponse = z.infer<typeof UserRolePermissionsListResponseSchema>

export const UserRolesListResponseSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userRolesListResponse".',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Pagination token to be used for the next list operation.' })
      .exactOptional(),
    userRoles: z
      .array(UserRoleSchema)
      .meta({ description: 'User role collection.' })
      .exactOptional(),
  })
  .meta({ description: 'User Role List Response' })

export type UserRolesListResponse = z.infer<typeof UserRolesListResponseSchema>

export const VideoFormatSchema = z
  .object({
    fileType: z
      .enum(['FLV', 'THREEGPP', 'MP4', 'WEBM', 'M3U8'])
      .meta({ description: 'File type of the video format.' })
      .exactOptional(),
    id: z.int32().meta({ description: 'ID of the video format.' }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#videoFormat".',
      })
      .exactOptional(),
    resolution: SizeSchema.meta({
      description: 'The resolution of this video format.',
    }).exactOptional(),
    targetBitRate: z
      .int32()
      .meta({ description: 'The target bit rate of this video format.' })
      .exactOptional(),
  })
  .meta({ description: 'Contains information about supported video formats.' })

export type VideoFormat = z.infer<typeof VideoFormatSchema>

export const VideoFormatsListResponseSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#videoFormatsListResponse".',
      })
      .exactOptional(),
    videoFormats: z
      .array(VideoFormatSchema)
      .meta({ description: 'Video format collection.' })
      .exactOptional(),
  })
  .meta({ description: 'Video Format List Response' })

export type VideoFormatsListResponse = z.infer<typeof VideoFormatsListResponseSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  param: z.object({ reportId: z.string(), fileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: FileSchema,
})

export const getUserprofilesHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: UserProfileListSchema,
})

export const getUserprofilesProfileIdHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: UserProfileSchema,
})

export const getUserprofilesProfileIdAccountActiveAdSummariesSummaryAccountIdHandler =
  defineHandler({
    param: z.object({ profileId: z.string(), summaryAccountId: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
    response: AccountActiveAdSummarySchema,
  })

export const getUserprofilesProfileIdAccountPermissionGroupsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: AccountPermissionGroupsListResponseSchema,
})

export const getUserprofilesProfileIdAccountPermissionGroupsIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: AccountPermissionGroupSchema,
})

export const getUserprofilesProfileIdAccountPermissionsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: AccountPermissionsListResponseSchema,
})

export const getUserprofilesProfileIdAccountPermissionsIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: AccountPermissionSchema,
})

export const getUserprofilesProfileIdAccountUserProfilesHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    active: z.stringbool().exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    searchString: z.string().exactOptional(),
    sortField: z.enum(['ID', 'NAME']).exactOptional(),
    sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
    subaccountId: z.string().exactOptional(),
    userRoleId: z.string().exactOptional(),
  }),
  response: AccountUserProfilesListResponseSchema,
})

export const putUserprofilesProfileIdAccountUserProfilesHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: AccountUserProfileSchema,
  response: AccountUserProfileSchema,
})

export const postUserprofilesProfileIdAccountUserProfilesHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: AccountUserProfileSchema,
  response: AccountUserProfileSchema,
})

export const patchUserprofilesProfileIdAccountUserProfilesHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    id: z.string(),
  }),
  json: AccountUserProfileSchema,
  response: AccountUserProfileSchema,
})

export const getUserprofilesProfileIdAccountUserProfilesIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: AccountUserProfileSchema,
})

export const getUserprofilesProfileIdAccountsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    active: z.stringbool().exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    searchString: z.string().exactOptional(),
    sortField: z.enum(['ID', 'NAME']).exactOptional(),
    sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
  }),
  response: AccountsListResponseSchema,
})

export const putUserprofilesProfileIdAccountsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: AccountSchema,
  response: AccountSchema,
})

export const patchUserprofilesProfileIdAccountsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    id: z.string(),
  }),
  json: AccountSchema,
  response: AccountSchema,
})

export const getUserprofilesProfileIdAccountsIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: AccountSchema,
})

export const getUserprofilesProfileIdAdsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    active: z.stringbool().exactOptional(),
    advertiserId: z.string().exactOptional(),
    archived: z.stringbool().exactOptional(),
    audienceSegmentIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    campaignIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    compatibility: z
      .enum([
        'DISPLAY',
        'DISPLAY_INTERSTITIAL',
        'APP',
        'APP_INTERSTITIAL',
        'IN_STREAM_VIDEO',
        'IN_STREAM_AUDIO',
      ])
      .exactOptional(),
    creativeIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    creativeOptimizationConfigurationIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    dynamicClickTracker: z.stringbool().exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    landingPageIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    overriddenEventTagId: z.string().exactOptional(),
    pageToken: z.string().exactOptional(),
    placementIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    remarketingListIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    searchString: z.string().exactOptional(),
    sizeIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sortField: z.enum(['ID', 'NAME']).exactOptional(),
    sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
    sslCompliant: z.stringbool().exactOptional(),
    sslRequired: z.stringbool().exactOptional(),
    type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'AD_SERVING_STANDARD_AD',
            'AD_SERVING_DEFAULT_AD',
            'AD_SERVING_CLICK_TRACKER',
            'AD_SERVING_TRACKING',
            'AD_SERVING_BRAND_SAFE_AD',
          ]),
        ),
      )
      .exactOptional(),
  }),
  response: AdsListResponseSchema,
})

export const putUserprofilesProfileIdAdsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: AdSchema,
  response: AdSchema,
})

export const postUserprofilesProfileIdAdsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: AdSchema,
  response: AdSchema,
})

export const patchUserprofilesProfileIdAdsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    id: z.string(),
  }),
  json: AdSchema,
  response: AdSchema,
})

export const getUserprofilesProfileIdAdsIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: AdSchema,
})

export const getUserprofilesProfileIdAdvertiserGroupsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    searchString: z.string().exactOptional(),
    sortField: z.enum(['ID', 'NAME']).exactOptional(),
    sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
  }),
  response: AdvertiserGroupsListResponseSchema,
})

export const putUserprofilesProfileIdAdvertiserGroupsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: AdvertiserGroupSchema,
  response: AdvertiserGroupSchema,
})

export const postUserprofilesProfileIdAdvertiserGroupsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: AdvertiserGroupSchema,
  response: AdvertiserGroupSchema,
})

export const patchUserprofilesProfileIdAdvertiserGroupsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    id: z.string(),
  }),
  json: AdvertiserGroupSchema,
  response: AdvertiserGroupSchema,
})

export const getUserprofilesProfileIdAdvertiserGroupsIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: AdvertiserGroupSchema,
})

export const deleteUserprofilesProfileIdAdvertiserGroupsIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
})

export const getUserprofilesProfileIdAdvertiserLandingPagesHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    advertiserIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    archived: z.stringbool().exactOptional(),
    campaignIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    searchString: z.string().exactOptional(),
    sortField: z.enum(['ID', 'NAME']).exactOptional(),
    sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
    subaccountId: z.string().exactOptional(),
  }),
  response: AdvertiserLandingPagesListResponseSchema,
})

export const putUserprofilesProfileIdAdvertiserLandingPagesHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: LandingPageSchema,
  response: LandingPageSchema,
})

export const postUserprofilesProfileIdAdvertiserLandingPagesHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: LandingPageSchema,
  response: LandingPageSchema,
})

export const patchUserprofilesProfileIdAdvertiserLandingPagesHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    id: z.string(),
  }),
  json: LandingPageSchema,
  response: LandingPageSchema,
})

export const getUserprofilesProfileIdAdvertiserLandingPagesIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: LandingPageSchema,
})

export const getUserprofilesProfileIdAdvertisersHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    advertiserGroupIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    floodlightConfigurationIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    includeAdvertisersWithoutGroupsOnly: z.stringbool().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    onlyParent: z.stringbool().exactOptional(),
    pageToken: z.string().exactOptional(),
    searchString: z.string().exactOptional(),
    sortField: z.enum(['ID', 'NAME']).exactOptional(),
    sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
    status: z.enum(['APPROVED', 'ON_HOLD']).exactOptional(),
    subaccountId: z.string().exactOptional(),
  }),
  response: AdvertisersListResponseSchema,
})

export const putUserprofilesProfileIdAdvertisersHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: AdvertiserSchema,
  response: AdvertiserSchema,
})

export const postUserprofilesProfileIdAdvertisersHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: AdvertiserSchema,
  response: AdvertiserSchema,
})

export const patchUserprofilesProfileIdAdvertisersHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    id: z.string(),
  }),
  json: AdvertiserSchema,
  response: AdvertiserSchema,
})

export const getUserprofilesProfileIdAdvertisersIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: AdvertiserSchema,
})

export const getUserprofilesProfileIdBrowsersHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: BrowsersListResponseSchema,
})

export const getUserprofilesProfileIdCampaignsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    advertiserGroupIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    advertiserIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    archived: z.stringbool().exactOptional(),
    atLeastOneOptimizationActivity: z.stringbool().exactOptional(),
    excludedIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    overriddenEventTagId: z.string().exactOptional(),
    pageToken: z.string().exactOptional(),
    searchString: z.string().exactOptional(),
    sortField: z.enum(['ID', 'NAME']).exactOptional(),
    sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
    subaccountId: z.string().exactOptional(),
  }),
  response: CampaignsListResponseSchema,
})

export const putUserprofilesProfileIdCampaignsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CampaignSchema,
  response: CampaignSchema,
})

export const postUserprofilesProfileIdCampaignsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CampaignSchema,
  response: CampaignSchema,
})

export const patchUserprofilesProfileIdCampaignsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    id: z.string(),
  }),
  json: CampaignSchema,
  response: CampaignSchema,
})

export const getUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociationsHandler =
  defineHandler({
    param: z.object({ profileId: z.string(), campaignId: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(1000),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
      sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
    }),
    response: CampaignCreativeAssociationsListResponseSchema,
  })

export const postUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociationsHandler =
  defineHandler({
    param: z.object({ profileId: z.string(), campaignId: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
    json: CampaignCreativeAssociationSchema,
    response: CampaignCreativeAssociationSchema,
  })

export const getUserprofilesProfileIdCampaignsIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: CampaignSchema,
})

export const getUserprofilesProfileIdChangeLogsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    action: z
      .enum([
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
      ])
      .exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    maxChangeTime: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    minChangeTime: z.string().exactOptional(),
    objectIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    objectType: z
      .enum([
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
      ])
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    searchString: z.string().exactOptional(),
    userProfileIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: ChangeLogsListResponseSchema,
})

export const getUserprofilesProfileIdChangeLogsIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ChangeLogSchema,
})

export const getUserprofilesProfileIdCitiesHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    countryDartIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    dartIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    namePrefix: z.string().exactOptional(),
    regionDartIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: CitiesListResponseSchema,
})

export const getUserprofilesProfileIdConnectionTypesHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ConnectionTypesListResponseSchema,
})

export const getUserprofilesProfileIdConnectionTypesIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ConnectionTypeSchema,
})

export const getUserprofilesProfileIdContentCategoriesHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    searchString: z.string().exactOptional(),
    sortField: z.enum(['ID', 'NAME']).exactOptional(),
    sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
  }),
  response: ContentCategoriesListResponseSchema,
})

export const putUserprofilesProfileIdContentCategoriesHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ContentCategorySchema,
  response: ContentCategorySchema,
})

export const postUserprofilesProfileIdContentCategoriesHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ContentCategorySchema,
  response: ContentCategorySchema,
})

export const patchUserprofilesProfileIdContentCategoriesHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    id: z.string(),
  }),
  json: ContentCategorySchema,
  response: ContentCategorySchema,
})

export const getUserprofilesProfileIdContentCategoriesIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ContentCategorySchema,
})

export const deleteUserprofilesProfileIdContentCategoriesIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
})

export const postUserprofilesProfileIdConversionsBatchinsertHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ConversionsBatchInsertRequestSchema,
  response: ConversionsBatchInsertResponseSchema,
})

export const postUserprofilesProfileIdConversionsBatchupdateHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ConversionsBatchUpdateRequestSchema,
  response: ConversionsBatchUpdateResponseSchema,
})

export const getUserprofilesProfileIdCountriesHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: CountriesListResponseSchema,
})

export const getUserprofilesProfileIdCountriesDartIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), dartId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: CountrySchema,
})

export const postUserprofilesProfileIdCreativeAssetsAdvertiserIdCreativeAssetsHandler =
  defineHandler({
    param: z.object({ profileId: z.string(), advertiserId: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
    response: CreativeAssetMetadataSchema,
  })

export const getUserprofilesProfileIdCreativeFieldsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    advertiserIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    searchString: z.string().exactOptional(),
    sortField: z.enum(['ID', 'NAME']).exactOptional(),
    sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
  }),
  response: CreativeFieldsListResponseSchema,
})

export const putUserprofilesProfileIdCreativeFieldsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CreativeFieldSchema,
  response: CreativeFieldSchema,
})

export const postUserprofilesProfileIdCreativeFieldsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CreativeFieldSchema,
  response: CreativeFieldSchema,
})

export const patchUserprofilesProfileIdCreativeFieldsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    id: z.string(),
  }),
  json: CreativeFieldSchema,
  response: CreativeFieldSchema,
})

export const getUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesHandler =
  defineHandler({
    param: z.object({ profileId: z.string(), creativeFieldId: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(1000),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
      searchString: z.string().exactOptional(),
      sortField: z.enum(['ID', 'VALUE']).exactOptional(),
      sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
    }),
    response: CreativeFieldValuesListResponseSchema,
  })

export const putUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesHandler =
  defineHandler({
    param: z.object({ profileId: z.string(), creativeFieldId: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
    json: CreativeFieldValueSchema,
    response: CreativeFieldValueSchema,
  })

export const postUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesHandler =
  defineHandler({
    param: z.object({ profileId: z.string(), creativeFieldId: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
    json: CreativeFieldValueSchema,
    response: CreativeFieldValueSchema,
  })

export const patchUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesHandler =
  defineHandler({
    param: z.object({ profileId: z.string(), creativeFieldId: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      id: z.string(),
    }),
    json: CreativeFieldValueSchema,
    response: CreativeFieldValueSchema,
  })

export const getUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesIdHandler =
  defineHandler({
    param: z.object({ profileId: z.string(), creativeFieldId: z.string(), id: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
    response: CreativeFieldValueSchema,
  })

export const deleteUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesIdHandler =
  defineHandler({
    param: z.object({ profileId: z.string(), creativeFieldId: z.string(), id: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  })

export const getUserprofilesProfileIdCreativeFieldsIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: CreativeFieldSchema,
})

export const deleteUserprofilesProfileIdCreativeFieldsIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
})

export const getUserprofilesProfileIdCreativeGroupsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    advertiserIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    groupNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(2),
      )
      .exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    searchString: z.string().exactOptional(),
    sortField: z.enum(['ID', 'NAME']).exactOptional(),
    sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
  }),
  response: CreativeGroupsListResponseSchema,
})

export const putUserprofilesProfileIdCreativeGroupsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CreativeGroupSchema,
  response: CreativeGroupSchema,
})

export const postUserprofilesProfileIdCreativeGroupsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CreativeGroupSchema,
  response: CreativeGroupSchema,
})

export const patchUserprofilesProfileIdCreativeGroupsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    id: z.string(),
  }),
  json: CreativeGroupSchema,
  response: CreativeGroupSchema,
})

export const getUserprofilesProfileIdCreativeGroupsIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: CreativeGroupSchema,
})

export const getUserprofilesProfileIdCreativesHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    active: z.stringbool().exactOptional(),
    advertiserId: z.string().exactOptional(),
    archived: z.stringbool().exactOptional(),
    campaignId: z.string().exactOptional(),
    companionCreativeIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    creativeFieldIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    renderingIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    searchString: z.string().exactOptional(),
    sizeIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sortField: z.enum(['ID', 'NAME']).exactOptional(),
    sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
    studioCreativeId: z.string().exactOptional(),
    types: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
  }),
  response: CreativesListResponseSchema,
})

export const putUserprofilesProfileIdCreativesHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CreativeSchema,
  response: CreativeSchema,
})

export const postUserprofilesProfileIdCreativesHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CreativeSchema,
  response: CreativeSchema,
})

export const patchUserprofilesProfileIdCreativesHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    id: z.string(),
  }),
  json: CreativeSchema,
  response: CreativeSchema,
})

export const getUserprofilesProfileIdCreativesIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: CreativeSchema,
})

export const postUserprofilesProfileIdCustomEventsBatchinsertHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CustomEventsBatchInsertRequestSchema,
  response: CustomEventsBatchInsertResponseSchema,
})

export const postUserprofilesProfileIdDimensionvaluesQueryHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(100),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  json: DimensionValueRequestSchema,
  response: DimensionValueListSchema,
})

export const getUserprofilesProfileIdDirectorySitesHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    acceptsInStreamVideoPlacements: z.stringbool().exactOptional(),
    acceptsInterstitialPlacements: z.stringbool().exactOptional(),
    acceptsPublisherPaidPlacements: z.stringbool().exactOptional(),
    active: z.stringbool().exactOptional(),
    dfpNetworkCode: z.string().exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    searchString: z.string().exactOptional(),
    sortField: z.enum(['ID', 'NAME']).exactOptional(),
    sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
  }),
  response: DirectorySitesListResponseSchema,
})

export const postUserprofilesProfileIdDirectorySitesHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: DirectorySiteSchema,
  response: DirectorySiteSchema,
})

export const getUserprofilesProfileIdDirectorySitesIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: DirectorySiteSchema,
})

export const getUserprofilesProfileIdDynamicTargetingKeysHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    advertiserId: z.string().exactOptional(),
    names: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    objectId: z.string().exactOptional(),
    objectType: z
      .enum(['OBJECT_ADVERTISER', 'OBJECT_AD', 'OBJECT_CREATIVE', 'OBJECT_PLACEMENT'])
      .exactOptional(),
  }),
  response: DynamicTargetingKeysListResponseSchema,
})

export const postUserprofilesProfileIdDynamicTargetingKeysHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: DynamicTargetingKeySchema,
  response: DynamicTargetingKeySchema,
})

export const deleteUserprofilesProfileIdDynamicTargetingKeysObjectIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), objectId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    name: z.string(),
    objectType: z.enum(['OBJECT_ADVERTISER', 'OBJECT_AD', 'OBJECT_CREATIVE', 'OBJECT_PLACEMENT']),
  }),
})

export const getUserprofilesProfileIdEventTagsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    adId: z.string().exactOptional(),
    advertiserId: z.string().exactOptional(),
    campaignId: z.string().exactOptional(),
    definitionsOnly: z.stringbool().exactOptional(),
    enabled: z.stringbool().exactOptional(),
    eventTagTypes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'IMPRESSION_IMAGE_EVENT_TAG',
            'IMPRESSION_JAVASCRIPT_EVENT_TAG',
            'CLICK_THROUGH_EVENT_TAG',
          ]),
        ),
      )
      .exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    searchString: z.string().exactOptional(),
    sortField: z.enum(['ID', 'NAME']).exactOptional(),
    sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
  }),
  response: EventTagsListResponseSchema,
})

export const putUserprofilesProfileIdEventTagsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: EventTagSchema,
  response: EventTagSchema,
})

export const postUserprofilesProfileIdEventTagsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: EventTagSchema,
  response: EventTagSchema,
})

export const patchUserprofilesProfileIdEventTagsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    id: z.string(),
  }),
  json: EventTagSchema,
  response: EventTagSchema,
})

export const getUserprofilesProfileIdEventTagsIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EventTagSchema,
})

export const deleteUserprofilesProfileIdEventTagsIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
})

export const getUserprofilesProfileIdFilesHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(10),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    scope: z.enum(['ALL', 'MINE', 'SHARED_WITH_ME']).exactOptional(),
    sortField: z.enum(['ID', 'LAST_MODIFIED_TIME']).exactOptional(),
    sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
  }),
  response: FileListSchema,
})

export const getUserprofilesProfileIdFloodlightActivitiesHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    advertiserId: z.string().exactOptional(),
    floodlightActivityGroupIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    floodlightActivityGroupName: z.string().exactOptional(),
    floodlightActivityGroupTagString: z.string().exactOptional(),
    floodlightActivityGroupType: z.enum(['COUNTER', 'SALE']).exactOptional(),
    floodlightConfigurationId: z.string().exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    searchString: z.string().exactOptional(),
    sortField: z.enum(['ID', 'NAME']).exactOptional(),
    sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
    tagString: z.string().exactOptional(),
  }),
  response: FloodlightActivitiesListResponseSchema,
})

export const putUserprofilesProfileIdFloodlightActivitiesHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: FloodlightActivitySchema,
  response: FloodlightActivitySchema,
})

export const postUserprofilesProfileIdFloodlightActivitiesHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: FloodlightActivitySchema,
  response: FloodlightActivitySchema,
})

export const patchUserprofilesProfileIdFloodlightActivitiesHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    id: z.string(),
  }),
  json: FloodlightActivitySchema,
  response: FloodlightActivitySchema,
})

export const postUserprofilesProfileIdFloodlightActivitiesGeneratetagHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    floodlightActivityId: z.string().exactOptional(),
  }),
  response: FloodlightActivitiesGenerateTagResponseSchema,
})

export const getUserprofilesProfileIdFloodlightActivitiesIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: FloodlightActivitySchema,
})

export const deleteUserprofilesProfileIdFloodlightActivitiesIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
})

export const getUserprofilesProfileIdFloodlightActivityGroupsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    advertiserId: z.string().exactOptional(),
    floodlightConfigurationId: z.string().exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    searchString: z.string().exactOptional(),
    sortField: z.enum(['ID', 'NAME']).exactOptional(),
    sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
    type: z.enum(['COUNTER', 'SALE']).exactOptional(),
  }),
  response: FloodlightActivityGroupsListResponseSchema,
})

export const putUserprofilesProfileIdFloodlightActivityGroupsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: FloodlightActivityGroupSchema,
  response: FloodlightActivityGroupSchema,
})

export const postUserprofilesProfileIdFloodlightActivityGroupsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: FloodlightActivityGroupSchema,
  response: FloodlightActivityGroupSchema,
})

export const patchUserprofilesProfileIdFloodlightActivityGroupsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    id: z.string(),
  }),
  json: FloodlightActivityGroupSchema,
  response: FloodlightActivityGroupSchema,
})

export const getUserprofilesProfileIdFloodlightActivityGroupsIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: FloodlightActivityGroupSchema,
})

export const getUserprofilesProfileIdFloodlightConfigurationsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: FloodlightConfigurationsListResponseSchema,
})

export const putUserprofilesProfileIdFloodlightConfigurationsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: FloodlightConfigurationSchema,
  response: FloodlightConfigurationSchema,
})

export const patchUserprofilesProfileIdFloodlightConfigurationsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    id: z.string(),
  }),
  json: FloodlightConfigurationSchema,
  response: FloodlightConfigurationSchema,
})

export const getUserprofilesProfileIdFloodlightConfigurationsIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: FloodlightConfigurationSchema,
})

export const getUserprofilesProfileIdLanguagesHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: LanguagesListResponseSchema,
})

export const getUserprofilesProfileIdMetrosHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: MetrosListResponseSchema,
})

export const getUserprofilesProfileIdMobileAppsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    directories: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    searchString: z.string().exactOptional(),
  }),
  response: MobileAppsListResponseSchema,
})

export const getUserprofilesProfileIdMobileAppsIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: MobileAppSchema,
})

export const getUserprofilesProfileIdMobileCarriersHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: MobileCarriersListResponseSchema,
})

export const getUserprofilesProfileIdMobileCarriersIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: MobileCarrierSchema,
})

export const getUserprofilesProfileIdOperatingSystemVersionsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: OperatingSystemVersionsListResponseSchema,
})

export const getUserprofilesProfileIdOperatingSystemVersionsIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: OperatingSystemVersionSchema,
})

export const getUserprofilesProfileIdOperatingSystemsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: OperatingSystemsListResponseSchema,
})

export const getUserprofilesProfileIdOperatingSystemsDartIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), dartId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: OperatingSystemSchema,
})

export const getUserprofilesProfileIdPlacementGroupsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    advertiserIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    archived: z.stringbool().exactOptional(),
    campaignIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    contentCategoryIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    directorySiteIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    maxEndDate: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(800),
      )
      .exactOptional(),
    maxStartDate: z.string().exactOptional(),
    minEndDate: z.string().exactOptional(),
    minStartDate: z.string().exactOptional(),
    pageToken: z.string().exactOptional(),
    placementGroupType: z.enum(['PLACEMENT_PACKAGE', 'PLACEMENT_ROADBLOCK']).exactOptional(),
    placementStrategyIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    pricingTypes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'PRICING_TYPE_CPM',
            'PRICING_TYPE_CPC',
            'PRICING_TYPE_CPA',
            'PRICING_TYPE_FLAT_RATE_IMPRESSIONS',
            'PRICING_TYPE_FLAT_RATE_CLICKS',
            'PRICING_TYPE_CPM_ACTIVEVIEW',
          ]),
        ),
      )
      .exactOptional(),
    searchString: z.string().exactOptional(),
    siteIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sortField: z.enum(['ID', 'NAME']).exactOptional(),
    sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
  }),
  response: PlacementGroupsListResponseSchema,
})

export const putUserprofilesProfileIdPlacementGroupsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: PlacementGroupSchema,
  response: PlacementGroupSchema,
})

export const postUserprofilesProfileIdPlacementGroupsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: PlacementGroupSchema,
  response: PlacementGroupSchema,
})

export const patchUserprofilesProfileIdPlacementGroupsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    id: z.string(),
  }),
  json: PlacementGroupSchema,
  response: PlacementGroupSchema,
})

export const getUserprofilesProfileIdPlacementGroupsIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: PlacementGroupSchema,
})

export const getUserprofilesProfileIdPlacementStrategiesHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    searchString: z.string().exactOptional(),
    sortField: z.enum(['ID', 'NAME']).exactOptional(),
    sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
  }),
  response: PlacementStrategiesListResponseSchema,
})

export const putUserprofilesProfileIdPlacementStrategiesHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: PlacementStrategySchema,
  response: PlacementStrategySchema,
})

export const postUserprofilesProfileIdPlacementStrategiesHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: PlacementStrategySchema,
  response: PlacementStrategySchema,
})

export const patchUserprofilesProfileIdPlacementStrategiesHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    id: z.string(),
  }),
  json: PlacementStrategySchema,
  response: PlacementStrategySchema,
})

export const getUserprofilesProfileIdPlacementStrategiesIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: PlacementStrategySchema,
})

export const deleteUserprofilesProfileIdPlacementStrategiesIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
})

export const getUserprofilesProfileIdPlacementsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    advertiserIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    archived: z.stringbool().exactOptional(),
    campaignIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    compatibilities: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'DISPLAY',
            'DISPLAY_INTERSTITIAL',
            'APP',
            'APP_INTERSTITIAL',
            'IN_STREAM_VIDEO',
            'IN_STREAM_AUDIO',
          ]),
        ),
      )
      .exactOptional(),
    contentCategoryIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    directorySiteIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    groupIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    maxEndDate: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    maxStartDate: z.string().exactOptional(),
    minEndDate: z.string().exactOptional(),
    minStartDate: z.string().exactOptional(),
    pageToken: z.string().exactOptional(),
    paymentSource: z.enum(['PLACEMENT_AGENCY_PAID', 'PLACEMENT_PUBLISHER_PAID']).exactOptional(),
    placementStrategyIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    pricingTypes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'PRICING_TYPE_CPM',
            'PRICING_TYPE_CPC',
            'PRICING_TYPE_CPA',
            'PRICING_TYPE_FLAT_RATE_IMPRESSIONS',
            'PRICING_TYPE_FLAT_RATE_CLICKS',
            'PRICING_TYPE_CPM_ACTIVEVIEW',
          ]),
        ),
      )
      .exactOptional(),
    searchString: z.string().exactOptional(),
    siteIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sizeIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sortField: z.enum(['ID', 'NAME']).exactOptional(),
    sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
  }),
  response: PlacementsListResponseSchema,
})

export const putUserprofilesProfileIdPlacementsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: PlacementSchema,
  response: PlacementSchema,
})

export const postUserprofilesProfileIdPlacementsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: PlacementSchema,
  response: PlacementSchema,
})

export const patchUserprofilesProfileIdPlacementsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    id: z.string(),
  }),
  json: PlacementSchema,
  response: PlacementSchema,
})

export const postUserprofilesProfileIdPlacementsGeneratetagsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    campaignId: z.string().exactOptional(),
    placementIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    tagFormats: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
  }),
  response: PlacementsGenerateTagsResponseSchema,
})

export const getUserprofilesProfileIdPlacementsIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: PlacementSchema,
})

export const getUserprofilesProfileIdPlatformTypesHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: PlatformTypesListResponseSchema,
})

export const getUserprofilesProfileIdPlatformTypesIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: PlatformTypeSchema,
})

export const getUserprofilesProfileIdPostalCodesHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: PostalCodesListResponseSchema,
})

export const getUserprofilesProfileIdPostalCodesCodeHandler = defineHandler({
  param: z.object({ profileId: z.string(), code: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: PostalCodeSchema,
})

export const getUserprofilesProfileIdProjectsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    advertiserIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    searchString: z.string().exactOptional(),
    sortField: z.enum(['ID', 'NAME']).exactOptional(),
    sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
  }),
  response: ProjectsListResponseSchema,
})

export const getUserprofilesProfileIdProjectsIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ProjectSchema,
})

export const getUserprofilesProfileIdProjectsProjectIdInventoryItemsHandler = defineHandler({
  param: z.object({ profileId: z.string(), projectId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    inPlan: z.stringbool().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    orderId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    siteId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sortField: z.enum(['ID', 'NAME']).exactOptional(),
    sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
    type: z
      .enum(['PLANNING_PLACEMENT_TYPE_REGULAR', 'PLANNING_PLACEMENT_TYPE_CREDIT'])
      .exactOptional(),
  }),
  response: InventoryItemsListResponseSchema,
})

export const getUserprofilesProfileIdProjectsProjectIdInventoryItemsIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), projectId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: InventoryItemSchema,
})

export const getUserprofilesProfileIdProjectsProjectIdOrderDocumentsHandler = defineHandler({
  param: z.object({ profileId: z.string(), projectId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    approved: z.stringbool().exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    orderId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    searchString: z.string().exactOptional(),
    siteId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sortField: z.enum(['ID', 'NAME']).exactOptional(),
    sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
  }),
  response: OrderDocumentsListResponseSchema,
})

export const getUserprofilesProfileIdProjectsProjectIdOrderDocumentsIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), projectId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: OrderDocumentSchema,
})

export const getUserprofilesProfileIdProjectsProjectIdOrdersHandler = defineHandler({
  param: z.object({ profileId: z.string(), projectId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    searchString: z.string().exactOptional(),
    siteId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sortField: z.enum(['ID', 'NAME']).exactOptional(),
    sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
  }),
  response: OrdersListResponseSchema,
})

export const getUserprofilesProfileIdProjectsProjectIdOrdersIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), projectId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: OrderSchema,
})

export const getUserprofilesProfileIdRegionsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: RegionsListResponseSchema,
})

export const putUserprofilesProfileIdRemarketingListSharesHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: RemarketingListShareSchema,
  response: RemarketingListShareSchema,
})

export const patchUserprofilesProfileIdRemarketingListSharesHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    id: z.string(),
  }),
  json: RemarketingListShareSchema,
  response: RemarketingListShareSchema,
})

export const getUserprofilesProfileIdRemarketingListSharesRemarketingListIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), remarketingListId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: RemarketingListShareSchema,
})

export const getUserprofilesProfileIdRemarketingListsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    advertiserId: z.string(),
    active: z.stringbool().exactOptional(),
    floodlightActivityId: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    name: z.string().exactOptional(),
    pageToken: z.string().exactOptional(),
    sortField: z.enum(['ID', 'NAME']).exactOptional(),
    sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
  }),
  response: RemarketingListsListResponseSchema,
})

export const putUserprofilesProfileIdRemarketingListsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: RemarketingListSchema,
  response: RemarketingListSchema,
})

export const postUserprofilesProfileIdRemarketingListsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: RemarketingListSchema,
  response: RemarketingListSchema,
})

export const patchUserprofilesProfileIdRemarketingListsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    id: z.string(),
  }),
  json: RemarketingListSchema,
  response: RemarketingListSchema,
})

export const getUserprofilesProfileIdRemarketingListsIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: RemarketingListSchema,
})

export const getUserprofilesProfileIdReportsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(10),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    scope: z.enum(['ALL', 'MINE']).exactOptional(),
    sortField: z.enum(['ID', 'LAST_MODIFIED_TIME', 'NAME']).exactOptional(),
    sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
  }),
  response: ReportListSchema,
})

export const postUserprofilesProfileIdReportsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ReportSchema,
  response: ReportSchema,
})

export const postUserprofilesProfileIdReportsCompatiblefieldsQueryHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ReportSchema,
  response: CompatibleFieldsSchema,
})

export const getUserprofilesProfileIdReportsReportIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), reportId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ReportSchema,
})

export const putUserprofilesProfileIdReportsReportIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), reportId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ReportSchema,
  response: ReportSchema,
})

export const deleteUserprofilesProfileIdReportsReportIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), reportId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
})

export const patchUserprofilesProfileIdReportsReportIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), reportId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ReportSchema,
  response: ReportSchema,
})

export const getUserprofilesProfileIdReportsReportIdFilesHandler = defineHandler({
  param: z.object({ profileId: z.string(), reportId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(10),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    sortField: z.enum(['ID', 'LAST_MODIFIED_TIME']).exactOptional(),
    sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
  }),
  response: FileListSchema,
})

export const getUserprofilesProfileIdReportsReportIdFilesFileIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), reportId: z.string(), fileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: FileSchema,
})

export const postUserprofilesProfileIdReportsReportIdRunHandler = defineHandler({
  param: z.object({ profileId: z.string(), reportId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    synchronous: z.stringbool().exactOptional(),
  }),
  response: FileSchema,
})

export const getUserprofilesProfileIdSitesHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    acceptsInStreamVideoPlacements: z.stringbool().exactOptional(),
    acceptsInterstitialPlacements: z.stringbool().exactOptional(),
    acceptsPublisherPaidPlacements: z.stringbool().exactOptional(),
    adWordsSite: z.stringbool().exactOptional(),
    approved: z.stringbool().exactOptional(),
    campaignIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    directorySiteIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    searchString: z.string().exactOptional(),
    sortField: z.enum(['ID', 'NAME']).exactOptional(),
    sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
    subaccountId: z.string().exactOptional(),
    unmappedSite: z.stringbool().exactOptional(),
  }),
  response: SitesListResponseSchema,
})

export const putUserprofilesProfileIdSitesHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: SiteSchema,
  response: SiteSchema,
})

export const postUserprofilesProfileIdSitesHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: SiteSchema,
  response: SiteSchema,
})

export const patchUserprofilesProfileIdSitesHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    id: z.string(),
  }),
  json: SiteSchema,
  response: SiteSchema,
})

export const getUserprofilesProfileIdSitesIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: SiteSchema,
})

export const getUserprofilesProfileIdSizesHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    height: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(32767),
      )
      .exactOptional(),
    iabStandard: z.stringbool().exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    width: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(32767),
      )
      .exactOptional(),
  }),
  response: SizesListResponseSchema,
})

export const postUserprofilesProfileIdSizesHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: SizeSchema,
  response: SizeSchema,
})

export const getUserprofilesProfileIdSizesIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: SizeSchema,
})

export const getUserprofilesProfileIdSubaccountsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    searchString: z.string().exactOptional(),
    sortField: z.enum(['ID', 'NAME']).exactOptional(),
    sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
  }),
  response: SubaccountsListResponseSchema,
})

export const putUserprofilesProfileIdSubaccountsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: SubaccountSchema,
  response: SubaccountSchema,
})

export const postUserprofilesProfileIdSubaccountsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: SubaccountSchema,
  response: SubaccountSchema,
})

export const patchUserprofilesProfileIdSubaccountsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    id: z.string(),
  }),
  json: SubaccountSchema,
  response: SubaccountSchema,
})

export const getUserprofilesProfileIdSubaccountsIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: SubaccountSchema,
})

export const getUserprofilesProfileIdTargetableRemarketingListsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    advertiserId: z.string(),
    active: z.stringbool().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    name: z.string().exactOptional(),
    pageToken: z.string().exactOptional(),
    sortField: z.enum(['ID', 'NAME']).exactOptional(),
    sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
  }),
  response: TargetableRemarketingListsListResponseSchema,
})

export const getUserprofilesProfileIdTargetableRemarketingListsIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: TargetableRemarketingListSchema,
})

export const getUserprofilesProfileIdTargetingTemplatesHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    advertiserId: z.string().exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    searchString: z.string().exactOptional(),
    sortField: z.enum(['ID', 'NAME']).exactOptional(),
    sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
  }),
  response: TargetingTemplatesListResponseSchema,
})

export const putUserprofilesProfileIdTargetingTemplatesHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: TargetingTemplateSchema,
  response: TargetingTemplateSchema,
})

export const postUserprofilesProfileIdTargetingTemplatesHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: TargetingTemplateSchema,
  response: TargetingTemplateSchema,
})

export const patchUserprofilesProfileIdTargetingTemplatesHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    id: z.string(),
  }),
  json: TargetingTemplateSchema,
  response: TargetingTemplateSchema,
})

export const getUserprofilesProfileIdTargetingTemplatesIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: TargetingTemplateSchema,
})

export const getUserprofilesProfileIdUserRolePermissionGroupsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: UserRolePermissionGroupsListResponseSchema,
})

export const getUserprofilesProfileIdUserRolePermissionGroupsIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: UserRolePermissionGroupSchema,
})

export const getUserprofilesProfileIdUserRolePermissionsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: UserRolePermissionsListResponseSchema,
})

export const getUserprofilesProfileIdUserRolePermissionsIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: UserRolePermissionSchema,
})

export const getUserprofilesProfileIdUserRolesHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    accountUserRoleOnly: z.stringbool().exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    searchString: z.string().exactOptional(),
    sortField: z.enum(['ID', 'NAME']).exactOptional(),
    sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
    subaccountId: z.string().exactOptional(),
  }),
  response: UserRolesListResponseSchema,
})

export const putUserprofilesProfileIdUserRolesHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: UserRoleSchema,
  response: UserRoleSchema,
})

export const postUserprofilesProfileIdUserRolesHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: UserRoleSchema,
  response: UserRoleSchema,
})

export const patchUserprofilesProfileIdUserRolesHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    id: z.string(),
  }),
  json: UserRoleSchema,
  response: UserRoleSchema,
})

export const getUserprofilesProfileIdUserRolesIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: UserRoleSchema,
})

export const deleteUserprofilesProfileIdUserRolesIdHandler = defineHandler({
  param: z.object({ profileId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
})

export const getUserprofilesProfileIdVideoFormatsHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: VideoFormatsListResponseSchema,
})

export const getUserprofilesProfileIdVideoFormatsIdHandler = defineHandler({
  param: z.object({
    profileId: z.string(),
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: VideoFormatSchema,
})
