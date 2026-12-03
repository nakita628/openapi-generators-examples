import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const LookbackConfigurationSchema = Type.Object(
  {
    clickDuration: Type.Optional(
      Type.Integer({
        description:
          'Lookback window, in days, from the last time a given user clicked on one of your ads. If you enter 0, clicks will not be considered as triggering events for floodlight tracking. If you leave this field blank, the default value for your account will be used. Acceptable values are 0 to 90, inclusive.',
      }),
    ),
    postImpressionActivitiesDuration: Type.Optional(
      Type.Integer({
        description:
          'Lookback window, in days, from the last time a given user viewed one of your ads. If you enter 0, impressions will not be considered as triggering events for floodlight tracking. If you leave this field blank, the default value for your account will be used. Acceptable values are 0 to 90, inclusive.',
      }),
    ),
  },
  { ref: 'LookbackConfiguration', description: 'Lookback configuration settings.' },
)

export type LookbackConfiguration = Static<typeof LookbackConfigurationSchema>

export const ReportsConfigurationSchema = Type.Object(
  {
    exposureToConversionEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether the exposure to conversion report is enabled. This report shows detailed pathway information on up to 10 of the most recent ad exposures seen by a user before converting.',
      }),
    ),
    lookbackConfiguration: Type.Optional(LookbackConfigurationSchema),
    reportGenerationTimeZoneId: Type.Optional(
      Type.String({
        description:
          'Report generation time zone ID of this account. This is a required field that can only be changed by a superuser. Acceptable values are: - "1" for "America/New_York" - "2" for "Europe/London" - "3" for "Europe/Paris" - "4" for "Africa/Johannesburg" - "5" for "Asia/Jerusalem" - "6" for "Asia/Shanghai" - "7" for "Asia/Hong_Kong" - "8" for "Asia/Tokyo" - "9" for "Australia/Sydney" - "10" for "Asia/Dubai" - "11" for "America/Los_Angeles" - "12" for "Pacific/Auckland" - "13" for "America/Sao_Paulo" - "16" for "America/Asuncion" - "17" for "America/Chicago" - "18" for "America/Denver" - "19" for "America/St_Johns" - "20" for "Asia/Dhaka" - "21" for "Asia/Jakarta" - "22" for "Asia/Kabul" - "23" for "Asia/Karachi" - "24" for "Asia/Calcutta" - "25" for "Asia/Pyongyang" - "26" for "Asia/Rangoon" - "27" for "Atlantic/Cape_Verde" - "28" for "Atlantic/South_Georgia" - "29" for "Australia/Adelaide" - "30" for "Australia/Lord_Howe" - "31" for "Europe/Moscow" - "32" for "Pacific/Kiritimati" - "35" for "Pacific/Norfolk" - "36" for "Pacific/Tongatapu" ',
      }),
    ),
  },
  { ref: 'ReportsConfiguration', description: 'Reporting Configuration' },
)

export type ReportsConfiguration = Static<typeof ReportsConfigurationSchema>

export const AccountSchema = Type.Object(
  {
    accountPermissionIds: Type.Optional(
      Type.Array(Type.String(), { description: 'Account permissions assigned to this account.' }),
    ),
    accountProfile: Type.Optional(
      Type.Union(
        [Type.Literal('ACCOUNT_PROFILE_BASIC'), Type.Literal('ACCOUNT_PROFILE_STANDARD')],
        {
          description:
            'Profile for this account. This is a read-only field that can be left blank.',
        },
      ),
    ),
    active: Type.Optional(Type.Boolean({ description: 'Whether this account is active.' })),
    activeAdsLimitTier: Type.Optional(
      Type.Union(
        [
          Type.Literal('ACTIVE_ADS_TIER_40K'),
          Type.Literal('ACTIVE_ADS_TIER_75K'),
          Type.Literal('ACTIVE_ADS_TIER_100K'),
          Type.Literal('ACTIVE_ADS_TIER_200K'),
          Type.Literal('ACTIVE_ADS_TIER_300K'),
          Type.Literal('ACTIVE_ADS_TIER_500K'),
          Type.Literal('ACTIVE_ADS_TIER_750K'),
          Type.Literal('ACTIVE_ADS_TIER_1M'),
        ],
        { description: 'Maximum number of active ads allowed for this account.' },
      ),
    ),
    activeViewOptOut: Type.Optional(
      Type.Boolean({
        description:
          'Whether to serve creatives with Active View tags. If disabled, viewability data will not be available for any impressions.',
      }),
    ),
    availablePermissionIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'User role permissions available to the user roles of this account.',
      }),
    ),
    countryId: Type.Optional(
      Type.String({ description: 'ID of the country associated with this account.' }),
    ),
    currencyId: Type.Optional(
      Type.String({
        description:
          'ID of currency associated with this account. This is a required field. Acceptable values are: - "1" for USD - "2" for GBP - "3" for ESP - "4" for SEK - "5" for CAD - "6" for JPY - "7" for DEM - "8" for AUD - "9" for FRF - "10" for ITL - "11" for DKK - "12" for NOK - "13" for FIM - "14" for ZAR - "15" for IEP - "16" for NLG - "17" for EUR - "18" for KRW - "19" for TWD - "20" for SGD - "21" for CNY - "22" for HKD - "23" for NZD - "24" for MYR - "25" for BRL - "26" for PTE - "28" for CLP - "29" for TRY - "30" for ARS - "31" for PEN - "32" for ILS - "33" for CHF - "34" for VEF - "35" for COP - "36" for GTQ - "37" for PLN - "39" for INR - "40" for THB - "41" for IDR - "42" for CZK - "43" for RON - "44" for HUF - "45" for RUB - "46" for AED - "47" for BGN - "48" for HRK - "49" for MXN - "50" for NGN - "51" for EGP ',
      }),
    ),
    defaultCreativeSizeId: Type.Optional(
      Type.String({ description: 'Default placement dimensions for this account.' }),
    ),
    description: Type.Optional(Type.String({ description: 'Description of this account.' })),
    id: Type.Optional(
      Type.String({
        description: 'ID of this account. This is a read-only, auto-generated field.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#account".',
      }),
    ),
    locale: Type.Optional(
      Type.String({
        description:
          'Locale of this account. Acceptable values are: - "cs" (Czech) - "de" (German) - "en" (English) - "en-GB" (English United Kingdom) - "es" (Spanish) - "fr" (French) - "it" (Italian) - "ja" (Japanese) - "ko" (Korean) - "pl" (Polish) - "pt-BR" (Portuguese Brazil) - "ru" (Russian) - "sv" (Swedish) - "tr" (Turkish) - "zh-CN" (Chinese Simplified) - "zh-TW" (Chinese Traditional) ',
      }),
    ),
    maximumImageSize: Type.Optional(
      Type.String({
        description:
          'Maximum image size allowed for this account, in kilobytes. Value must be greater than or equal to 1.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of this account. This is a required field, and must be less than 128 characters long and be globally unique.',
      }),
    ),
    nielsenOcrEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether campaigns created in this account will be enabled for Nielsen OCR reach ratings by default.',
      }),
    ),
    reportsConfiguration: Type.Optional(ReportsConfigurationSchema),
    shareReportsWithTwitter: Type.Optional(
      Type.Boolean({ description: 'Share Path to Conversion reports with Twitter.' }),
    ),
    teaserSizeLimit: Type.Optional(
      Type.String({
        description:
          'File size limit in kilobytes of Rich Media teaser creatives. Acceptable values are 1 to 10240, inclusive.',
      }),
    ),
  },
  { ref: 'Account', description: 'Contains properties of a Campaign Manager account.' },
)

export type Account = Static<typeof AccountSchema>

export const AccountActiveAdSummarySchema = Type.Object(
  {
    accountId: Type.Optional(Type.String({ description: 'ID of the account.' })),
    activeAds: Type.Optional(
      Type.String({ description: 'Ads that have been activated for the account' }),
    ),
    activeAdsLimitTier: Type.Optional(
      Type.Union(
        [
          Type.Literal('ACTIVE_ADS_TIER_40K'),
          Type.Literal('ACTIVE_ADS_TIER_75K'),
          Type.Literal('ACTIVE_ADS_TIER_100K'),
          Type.Literal('ACTIVE_ADS_TIER_200K'),
          Type.Literal('ACTIVE_ADS_TIER_300K'),
          Type.Literal('ACTIVE_ADS_TIER_500K'),
          Type.Literal('ACTIVE_ADS_TIER_750K'),
          Type.Literal('ACTIVE_ADS_TIER_1M'),
        ],
        { description: 'Maximum number of active ads allowed for the account.' },
      ),
    ),
    availableAds: Type.Optional(
      Type.String({ description: 'Ads that can be activated for the account.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountActiveAdSummary".',
      }),
    ),
  },
  { ref: 'AccountActiveAdSummary', description: 'Gets a summary of active ads in an account.' },
)

export type AccountActiveAdSummary = Static<typeof AccountActiveAdSummarySchema>

export const AccountPermissionSchema = Type.Object(
  {
    accountProfiles: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('ACCOUNT_PROFILE_BASIC'),
          Type.Literal('ACCOUNT_PROFILE_STANDARD'),
        ]),
        {
          description:
            'Account profiles associated with this account permission. Possible values are: - "ACCOUNT_PROFILE_BASIC" - "ACCOUNT_PROFILE_STANDARD" ',
        },
      ),
    ),
    id: Type.Optional(Type.String({ description: 'ID of this account permission.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountPermission".',
      }),
    ),
    level: Type.Optional(
      Type.Union([Type.Literal('USER'), Type.Literal('ADMINISTRATOR')], {
        description: 'Administrative level required to enable this account permission.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of this account permission.' })),
    permissionGroupId: Type.Optional(
      Type.String({ description: 'Permission group of this account permission.' }),
    ),
  },
  {
    ref: 'AccountPermission',
    description:
      'AccountPermissions contains information about a particular account permission. Some features of Campaign Manager require an account permission to be present in the account.',
  },
)

export type AccountPermission = Static<typeof AccountPermissionSchema>

export const AccountPermissionGroupSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'ID of this account permission group.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountPermissionGroup".',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of this account permission group.' })),
  },
  {
    ref: 'AccountPermissionGroup',
    description:
      'AccountPermissionGroups contains a mapping of permission group IDs to names. A permission group is a grouping of account permissions.',
  },
)

export type AccountPermissionGroup = Static<typeof AccountPermissionGroupSchema>

export const AccountPermissionGroupsListResponseSchema = Type.Object(
  {
    accountPermissionGroups: Type.Optional(
      Type.Array(AccountPermissionGroupSchema, {
        description: 'Account permission group collection.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountPermissionGroupsListResponse".',
      }),
    ),
  },
  {
    ref: 'AccountPermissionGroupsListResponse',
    description: 'Account Permission Group List Response',
  },
)

export type AccountPermissionGroupsListResponse = Static<
  typeof AccountPermissionGroupsListResponseSchema
>

export const AccountPermissionsListResponseSchema = Type.Object(
  {
    accountPermissions: Type.Optional(
      Type.Array(AccountPermissionSchema, { description: 'Account permission collection.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountPermissionsListResponse".',
      }),
    ),
  },
  { ref: 'AccountPermissionsListResponse', description: 'Account Permission List Response' },
)

export type AccountPermissionsListResponse = Static<typeof AccountPermissionsListResponseSchema>

export const ObjectFilterSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#objectFilter".',
      }),
    ),
    objectIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Applicable when status is ASSIGNED. The user has access to objects with these object IDs.',
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('NONE'), Type.Literal('ASSIGNED'), Type.Literal('ALL')], {
        description:
          'Status of the filter. NONE means the user has access to none of the objects. ALL means the user has access to all objects. ASSIGNED means the user has access to the objects with IDs in the objectIds list.',
      }),
    ),
  },
  { ref: 'ObjectFilter', description: 'Object Filter.' },
)

export type ObjectFilter = Static<typeof ObjectFilterSchema>

export const AccountUserProfileSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({
        description:
          'Account ID of the user profile. This is a read-only field that can be left blank.',
      }),
    ),
    active: Type.Optional(
      Type.Boolean({
        description:
          'Whether this user profile is active. This defaults to false, and must be set true on insert for the user profile to be usable.',
      }),
    ),
    advertiserFilter: Type.Optional(ObjectFilterSchema),
    campaignFilter: Type.Optional(ObjectFilterSchema),
    comments: Type.Optional(Type.String({ description: 'Comments for this user profile.' })),
    email: Type.Optional(
      Type.String({
        description:
          'Email of the user profile. The email addresss must be linked to a Google Account. This field is required on insertion and is read-only after insertion.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'ID of the user profile. This is a read-only, auto-generated field.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountUserProfile".',
      }),
    ),
    locale: Type.Optional(
      Type.String({
        description:
          'Locale of the user profile. This is a required field. Acceptable values are: - "cs" (Czech) - "de" (German) - "en" (English) - "en-GB" (English United Kingdom) - "es" (Spanish) - "fr" (French) - "it" (Italian) - "ja" (Japanese) - "ko" (Korean) - "pl" (Polish) - "pt-BR" (Portuguese Brazil) - "ru" (Russian) - "sv" (Swedish) - "tr" (Turkish) - "zh-CN" (Chinese Simplified) - "zh-TW" (Chinese Traditional) ',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of the user profile. This is a required field. Must be less than 64 characters long, must be globally unique, and cannot contain whitespace or any of the following characters: "&;<>"#%,".',
      }),
    ),
    siteFilter: Type.Optional(ObjectFilterSchema),
    subaccountId: Type.Optional(
      Type.String({
        description:
          'Subaccount ID of the user profile. This is a read-only field that can be left blank.',
      }),
    ),
    traffickerType: Type.Optional(
      Type.Union(
        [
          Type.Literal('INTERNAL_NON_TRAFFICKER'),
          Type.Literal('INTERNAL_TRAFFICKER'),
          Type.Literal('EXTERNAL_TRAFFICKER'),
        ],
        { description: 'Trafficker type of this user profile. This is a read-only field.' },
      ),
    ),
    userAccessType: Type.Optional(
      Type.Union(
        [
          Type.Literal('NORMAL_USER'),
          Type.Literal('SUPER_USER'),
          Type.Literal('INTERNAL_ADMINISTRATOR'),
          Type.Literal('READ_ONLY_SUPER_USER'),
        ],
        {
          description:
            'User type of the user profile. This is a read-only field that can be left blank.',
        },
      ),
    ),
    userRoleFilter: Type.Optional(ObjectFilterSchema),
    userRoleId: Type.Optional(
      Type.String({ description: 'User role ID of the user profile. This is a required field.' }),
    ),
  },
  {
    ref: 'AccountUserProfile',
    description:
      'AccountUserProfiles contains properties of a Campaign Manager user profile. This resource is specifically for managing user profiles, whereas UserProfiles is for accessing the API.',
  },
)

export type AccountUserProfile = Static<typeof AccountUserProfileSchema>

export const AccountUserProfilesListResponseSchema = Type.Object(
  {
    accountUserProfiles: Type.Optional(
      Type.Array(AccountUserProfileSchema, { description: 'Account user profile collection.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountUserProfilesListResponse".',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
  },
  { ref: 'AccountUserProfilesListResponse', description: 'Account User Profile List Response' },
)

export type AccountUserProfilesListResponse = Static<typeof AccountUserProfilesListResponseSchema>

export const AccountsListResponseSchema = Type.Object(
  {
    accounts: Type.Optional(Type.Array(AccountSchema, { description: 'Account collection.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountsListResponse".',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
  },
  { ref: 'AccountsListResponse', description: 'Account List Response' },
)

export type AccountsListResponse = Static<typeof AccountsListResponseSchema>

export const DimensionValueSchema = Type.Object(
  {
    dimensionName: Type.Optional(Type.String({ description: 'The name of the dimension.' })),
    etag: Type.Optional(
      Type.String({ description: 'The eTag of this response for caching purposes.' }),
    ),
    id: Type.Optional(
      Type.String({ description: 'The ID associated with the value if available.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'The kind of resource this is, in this case dfareporting#dimensionValue.',
      }),
    ),
    matchType: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXACT'),
          Type.Literal('BEGINS_WITH'),
          Type.Literal('CONTAINS'),
          Type.Literal('WILDCARD_EXPRESSION'),
        ],
        {
          description:
            "Determines how the 'value' field is matched when filtering. If not specified, defaults to EXACT. If set to WILDCARD_EXPRESSION, '*' is allowed as a placeholder for variable length character sequences, and it can be escaped with a backslash. Note, only paid search dimensions ('dfa:paidSearch*') allow a matchType other than EXACT.",
        },
      ),
    ),
    value: Type.Optional(Type.String({ description: 'The value of the dimension.' })),
  },
  { ref: 'DimensionValue', description: 'Represents a DimensionValue resource.' },
)

export type DimensionValue = Static<typeof DimensionValueSchema>

export const ActivitiesSchema = Type.Object(
  {
    filters: Type.Optional(
      Type.Array(DimensionValueSchema, {
        description:
          'List of activity filters. The dimension values need to be all either of type "dfa:activity" or "dfa:activityGroup".',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'The kind of resource this is, in this case dfareporting#activities.',
      }),
    ),
    metricNames: Type.Optional(
      Type.Array(Type.String(), { description: 'List of names of floodlight activity metrics.' }),
    ),
  },
  { ref: 'Activities', description: 'Represents an activity group.' },
)

export type Activities = Static<typeof ActivitiesSchema>

export const ClickThroughUrlSchema = Type.Object(
  {
    computedClickThroughUrl: Type.Optional(
      Type.String({
        description:
          "Read-only convenience field representing the actual URL that will be used for this click-through. The URL is computed as follows: - If defaultLandingPage is enabled then the campaign's default landing page URL is assigned to this field. - If defaultLandingPage is not enabled and a landingPageId is specified then that landing page's URL is assigned to this field. - If neither of the above cases apply, then the customClickThroughUrl is assigned to this field. ",
      }),
    ),
    customClickThroughUrl: Type.Optional(
      Type.String({
        description:
          'Custom click-through URL. Applicable if the defaultLandingPage field is set to false and the landingPageId field is left unset.',
      }),
    ),
    defaultLandingPage: Type.Optional(
      Type.Boolean({ description: 'Whether the campaign default landing page is used.' }),
    ),
    landingPageId: Type.Optional(
      Type.String({
        description:
          'ID of the landing page for the click-through URL. Applicable if the defaultLandingPage field is set to false.',
      }),
    ),
  },
  { ref: 'ClickThroughUrl', description: 'Click-through URL' },
)

export type ClickThroughUrl = Static<typeof ClickThroughUrlSchema>

export const ClickThroughUrlSuffixPropertiesSchema = Type.Object(
  {
    clickThroughUrlSuffix: Type.Optional(
      Type.String({
        description:
          "Click-through URL suffix to apply to all ads in this entity's scope. Must be less than 128 characters long.",
      }),
    ),
    overrideInheritedSuffix: Type.Optional(
      Type.Boolean({
        description:
          'Whether this entity should override the inherited click-through URL suffix with its own defined value.',
      }),
    ),
  },
  { ref: 'ClickThroughUrlSuffixProperties', description: 'Click Through URL Suffix settings.' },
)

export type ClickThroughUrlSuffixProperties = Static<typeof ClickThroughUrlSuffixPropertiesSchema>

export const LastModifiedInfoSchema = Type.Object(
  {
    time: Type.Optional(
      Type.String({ description: 'Timestamp of the last change in milliseconds since epoch.' }),
    ),
  },
  { ref: 'LastModifiedInfo', description: 'Modification timestamp.' },
)

export type LastModifiedInfo = Static<typeof LastModifiedInfoSchema>

export const CreativeGroupAssignmentSchema = Type.Object(
  {
    creativeGroupId: Type.Optional(
      Type.String({ description: 'ID of the creative group to be assigned.' }),
    ),
    creativeGroupNumber: Type.Optional(
      Type.Union([Type.Literal('CREATIVE_GROUP_ONE'), Type.Literal('CREATIVE_GROUP_TWO')], {
        description: 'Creative group number of the creative group assignment.',
      }),
    ),
  },
  { ref: 'CreativeGroupAssignment', description: 'Creative Group Assignment.' },
)

export type CreativeGroupAssignment = Static<typeof CreativeGroupAssignmentSchema>

export const CompanionClickThroughOverrideSchema = Type.Object(
  {
    clickThroughUrl: Type.Optional(ClickThroughUrlSchema),
    creativeId: Type.Optional(
      Type.String({ description: 'ID of the creative for this companion click-through override.' }),
    ),
  },
  { ref: 'CompanionClickThroughOverride', description: 'Companion Click-through override.' },
)

export type CompanionClickThroughOverride = Static<typeof CompanionClickThroughOverrideSchema>

export const RichMediaExitOverrideSchema = Type.Object(
  {
    clickThroughUrl: Type.Optional(ClickThroughUrlSchema),
    enabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether to use the clickThroughUrl. If false, the creative-level exit will be used.',
      }),
    ),
    exitId: Type.Optional(
      Type.String({
        description: 'ID for the override to refer to a specific exit in the creative.',
      }),
    ),
  },
  { ref: 'RichMediaExitOverride', description: 'Rich Media Exit Override.' },
)

export type RichMediaExitOverride = Static<typeof RichMediaExitOverrideSchema>

export const CreativeAssignmentSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Boolean({
        description:
          "Whether this creative assignment is active. When true, the creative will be included in the ad's rotation.",
      }),
    ),
    applyEventTags: Type.Optional(
      Type.Boolean({
        description:
          'Whether applicable event tags should fire when this creative assignment is rendered. If this value is unset when the ad is inserted or updated, it will default to true for all creative types EXCEPT for INTERNAL_REDIRECT, INTERSTITIAL_INTERNAL_REDIRECT, and INSTREAM_VIDEO.',
      }),
    ),
    clickThroughUrl: Type.Optional(ClickThroughUrlSchema),
    companionCreativeOverrides: Type.Optional(
      Type.Array(CompanionClickThroughOverrideSchema, {
        description:
          'Companion creative overrides for this creative assignment. Applicable to video ads.',
      }),
    ),
    creativeGroupAssignments: Type.Optional(
      Type.Array(CreativeGroupAssignmentSchema, {
        description:
          'Creative group assignments for this creative assignment. Only one assignment per creative group number is allowed for a maximum of two assignments.',
      }),
    ),
    creativeId: Type.Optional(
      Type.String({ description: 'ID of the creative to be assigned. This is a required field.' }),
    ),
    creativeIdDimensionValue: Type.Optional(DimensionValueSchema),
    endTime: Type.Optional(Type.String({ format: 'date-time' })),
    richMediaExitOverrides: Type.Optional(
      Type.Array(RichMediaExitOverrideSchema, {
        description:
          'Rich media exit overrides for this creative assignment. Applicable when the creative type is any of the following: - DISPLAY - RICH_MEDIA_INPAGE - RICH_MEDIA_INPAGE_FLOATING - RICH_MEDIA_IM_EXPAND - RICH_MEDIA_EXPANDING - RICH_MEDIA_INTERSTITIAL_FLOAT - RICH_MEDIA_MOBILE_IN_APP - RICH_MEDIA_MULTI_FLOATING - RICH_MEDIA_PEEL_DOWN - VPAID_LINEAR - VPAID_NON_LINEAR ',
      }),
    ),
    sequence: Type.Optional(
      Type.Integer({
        description:
          'Sequence number of the creative assignment, applicable when the rotation type is CREATIVE_ROTATION_TYPE_SEQUENTIAL. Acceptable values are 1 to 65535, inclusive.',
      }),
    ),
    sslCompliant: Type.Optional(
      Type.Boolean({
        description:
          'Whether the creative to be assigned is SSL-compliant. This is a read-only field that is auto-generated when the ad is inserted or updated.',
      }),
    ),
    startTime: Type.Optional(Type.String({ format: 'date-time' })),
    weight: Type.Optional(
      Type.Integer({
        description:
          'Weight of the creative assignment, applicable when the rotation type is CREATIVE_ROTATION_TYPE_RANDOM. Value must be greater than or equal to 1.',
      }),
    ),
  },
  { ref: 'CreativeAssignment', description: 'Creative Assignment.' },
)

export type CreativeAssignment = Static<typeof CreativeAssignmentSchema>

export const CreativeRotationSchema = Type.Object(
  {
    creativeAssignments: Type.Optional(
      Type.Array(CreativeAssignmentSchema, {
        description: 'Creative assignments in this creative rotation.',
      }),
    ),
    creativeOptimizationConfigurationId: Type.Optional(
      Type.String({
        description:
          "Creative optimization configuration that is used by this ad. It should refer to one of the existing optimization configurations in the ad's campaign. If it is unset or set to 0, then the campaign's default optimization configuration will be used for this ad.",
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('CREATIVE_ROTATION_TYPE_SEQUENTIAL'),
          Type.Literal('CREATIVE_ROTATION_TYPE_RANDOM'),
        ],
        {
          description:
            'Type of creative rotation. Can be used to specify whether to use sequential or random rotation.',
        },
      ),
    ),
    weightCalculationStrategy: Type.Optional(
      Type.Union(
        [
          Type.Literal('WEIGHT_STRATEGY_EQUAL'),
          Type.Literal('WEIGHT_STRATEGY_CUSTOM'),
          Type.Literal('WEIGHT_STRATEGY_HIGHEST_CTR'),
          Type.Literal('WEIGHT_STRATEGY_OPTIMIZED'),
        ],
        {
          description: 'Strategy for calculating weights. Used with CREATIVE_ROTATION_TYPE_RANDOM.',
        },
      ),
    ),
  },
  { ref: 'CreativeRotation', description: 'Creative Rotation.' },
)

export type CreativeRotation = Static<typeof CreativeRotationSchema>

export const DayPartTargetingSchema = Type.Object(
  {
    daysOfWeek: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('MONDAY'),
          Type.Literal('TUESDAY'),
          Type.Literal('WEDNESDAY'),
          Type.Literal('THURSDAY'),
          Type.Literal('FRIDAY'),
          Type.Literal('SATURDAY'),
          Type.Literal('SUNDAY'),
        ]),
        {
          description:
            'Days of the week when the ad will serve. Acceptable values are: - "SUNDAY" - "MONDAY" - "TUESDAY" - "WEDNESDAY" - "THURSDAY" - "FRIDAY" - "SATURDAY" ',
        },
      ),
    ),
    hoursOfDay: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'Hours of the day when the ad will serve, where 0 is midnight to 1 AM and 23 is 11 PM to midnight. Can be specified with days of week, in which case the ad would serve during these hours on the specified days. For example if Monday, Wednesday, Friday are the days of week specified and 9-10am, 3-5pm (hours 9, 15, and 16) is specified, the ad would serve Monday, Wednesdays, and Fridays at 9-10am and 3-5pm. Acceptable values are 0 to 23, inclusive.',
      }),
    ),
    userLocalTime: Type.Optional(
      Type.Boolean({
        description:
          "Whether or not to use the user's local time. If false, the America/New York time zone applies.",
      }),
    ),
  },
  { ref: 'DayPartTargeting', description: 'Day Part Targeting.' },
)

export type DayPartTargeting = Static<typeof DayPartTargetingSchema>

export const DefaultClickThroughEventTagPropertiesSchema = Type.Object(
  {
    defaultClickThroughEventTagId: Type.Optional(
      Type.String({
        description:
          "ID of the click-through event tag to apply to all ads in this entity's scope.",
      }),
    ),
    overrideInheritedEventTag: Type.Optional(
      Type.Boolean({
        description:
          'Whether this entity should override the inherited default click-through event tag with its own defined value.',
      }),
    ),
  },
  {
    ref: 'DefaultClickThroughEventTagProperties',
    description:
      "Properties of inheriting and overriding the default click-through event tag. A campaign may override the event tag defined at the advertiser level, and an ad may also override the campaign's setting further.",
  },
)

export type DefaultClickThroughEventTagProperties = Static<
  typeof DefaultClickThroughEventTagPropertiesSchema
>

export const FrequencyCapSchema = Type.Object(
  {
    duration: Type.Optional(
      Type.String({
        description:
          'Duration of time, in seconds, for this frequency cap. The maximum duration is 90 days. Acceptable values are 1 to 7776000, inclusive.',
      }),
    ),
    impressions: Type.Optional(
      Type.String({
        description:
          'Number of times an individual user can be served the ad within the specified duration. Acceptable values are 1 to 15, inclusive.',
      }),
    ),
  },
  { ref: 'FrequencyCap', description: 'Frequency Cap.' },
)

export type FrequencyCap = Static<typeof FrequencyCapSchema>

export const DeliveryScheduleSchema = Type.Object(
  {
    frequencyCap: Type.Optional(FrequencyCapSchema),
    hardCutoff: Type.Optional(
      Type.Boolean({
        description:
          'Whether or not hard cutoff is enabled. If true, the ad will not serve after the end date and time. Otherwise the ad will continue to be served until it has reached its delivery goals.',
      }),
    ),
    impressionRatio: Type.Optional(
      Type.String({
        description:
          'Impression ratio for this ad. This ratio determines how often each ad is served relative to the others. For example, if ad A has an impression ratio of 1 and ad B has an impression ratio of 3, then Campaign Manager will serve ad B three times as often as ad A. Acceptable values are 1 to 10, inclusive.',
      }),
    ),
    priority: Type.Optional(
      Type.Union(
        [
          Type.Literal('AD_PRIORITY_01'),
          Type.Literal('AD_PRIORITY_02'),
          Type.Literal('AD_PRIORITY_03'),
          Type.Literal('AD_PRIORITY_04'),
          Type.Literal('AD_PRIORITY_05'),
          Type.Literal('AD_PRIORITY_06'),
          Type.Literal('AD_PRIORITY_07'),
          Type.Literal('AD_PRIORITY_08'),
          Type.Literal('AD_PRIORITY_09'),
          Type.Literal('AD_PRIORITY_10'),
          Type.Literal('AD_PRIORITY_11'),
          Type.Literal('AD_PRIORITY_12'),
          Type.Literal('AD_PRIORITY_13'),
          Type.Literal('AD_PRIORITY_14'),
          Type.Literal('AD_PRIORITY_15'),
          Type.Literal('AD_PRIORITY_16'),
        ],
        {
          description:
            'Serving priority of an ad, with respect to other ads. The lower the priority number, the greater the priority with which it is served.',
        },
      ),
    ),
  },
  { ref: 'DeliverySchedule', description: 'Delivery Schedule.' },
)

export type DeliverySchedule = Static<typeof DeliveryScheduleSchema>

export const EventTagOverrideSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean({ description: 'Whether this override is enabled.' })),
    id: Type.Optional(
      Type.String({
        description: 'ID of this event tag override. This is a read-only, auto-generated field.',
      }),
    ),
  },
  { ref: 'EventTagOverride', description: 'Event tag override information.' },
)

export type EventTagOverride = Static<typeof EventTagOverrideSchema>

export const CitySchema = Type.Object(
  {
    countryCode: Type.Optional(
      Type.String({ description: 'Country code of the country to which this city belongs.' }),
    ),
    countryDartId: Type.Optional(
      Type.String({ description: 'DART ID of the country to which this city belongs.' }),
    ),
    dartId: Type.Optional(
      Type.String({
        description:
          'DART ID of this city. This is the ID used for targeting and generating reports.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#city".',
      }),
    ),
    metroCode: Type.Optional(
      Type.String({
        description: 'Metro region code of the metro region (DMA) to which this city belongs.',
      }),
    ),
    metroDmaId: Type.Optional(
      Type.String({ description: 'ID of the metro region (DMA) to which this city belongs.' }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of this city.' })),
    regionCode: Type.Optional(
      Type.String({ description: 'Region code of the region to which this city belongs.' }),
    ),
    regionDartId: Type.Optional(
      Type.String({ description: 'DART ID of the region to which this city belongs.' }),
    ),
  },
  { ref: 'City', description: 'Contains information about a city that can be targeted by ads.' },
)

export type City = Static<typeof CitySchema>

export const CountrySchema = Type.Object(
  {
    countryCode: Type.Optional(Type.String({ description: 'Country code.' })),
    dartId: Type.Optional(
      Type.String({
        description:
          'DART ID of this country. This is the ID used for targeting and generating reports.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#country".',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of this country.' })),
    sslEnabled: Type.Optional(
      Type.Boolean({ description: 'Whether ad serving supports secure servers in this country.' }),
    ),
  },
  {
    ref: 'Country',
    description: 'Contains information about a country that can be targeted by ads.',
  },
)

export type Country = Static<typeof CountrySchema>

export const MetroSchema = Type.Object(
  {
    countryCode: Type.Optional(
      Type.String({
        description: 'Country code of the country to which this metro region belongs.',
      }),
    ),
    countryDartId: Type.Optional(
      Type.String({ description: 'DART ID of the country to which this metro region belongs.' }),
    ),
    dartId: Type.Optional(Type.String({ description: 'DART ID of this metro region.' })),
    dmaId: Type.Optional(
      Type.String({
        description:
          'DMA ID of this metro region. This is the ID used for targeting and generating reports, and is equivalent to metro_code.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#metro".',
      }),
    ),
    metroCode: Type.Optional(
      Type.String({
        description: 'Metro code of this metro region. This is equivalent to dma_id.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of this metro region.' })),
  },
  {
    ref: 'Metro',
    description: 'Contains information about a metro region that can be targeted by ads.',
  },
)

export type Metro = Static<typeof MetroSchema>

export const PostalCodeSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({ description: 'Postal code. This is equivalent to the id field.' }),
    ),
    countryCode: Type.Optional(
      Type.String({
        description: 'Country code of the country to which this postal code belongs.',
      }),
    ),
    countryDartId: Type.Optional(
      Type.String({ description: 'DART ID of the country to which this postal code belongs.' }),
    ),
    id: Type.Optional(Type.String({ description: 'ID of this postal code.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#postalCode".',
      }),
    ),
  },
  {
    ref: 'PostalCode',
    description: 'Contains information about a postal code that can be targeted by ads.',
  },
)

export type PostalCode = Static<typeof PostalCodeSchema>

export const RegionSchema = Type.Object(
  {
    countryCode: Type.Optional(
      Type.String({ description: 'Country code of the country to which this region belongs.' }),
    ),
    countryDartId: Type.Optional(
      Type.String({ description: 'DART ID of the country to which this region belongs.' }),
    ),
    dartId: Type.Optional(Type.String({ description: 'DART ID of this region.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#region".',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of this region.' })),
    regionCode: Type.Optional(Type.String({ description: 'Region code.' })),
  },
  {
    ref: 'Region',
    description: 'Contains information about a region that can be targeted by ads.',
  },
)

export type Region = Static<typeof RegionSchema>

export const GeoTargetingSchema = Type.Object(
  {
    cities: Type.Optional(
      Type.Array(CitySchema, {
        description:
          'Cities to be targeted. For each city only dartId is required. The other fields are populated automatically when the ad is inserted or updated. If targeting a city, do not target or exclude the country of the city, and do not target the metro or region of the city.',
      }),
    ),
    countries: Type.Optional(
      Type.Array(CountrySchema, {
        description:
          'Countries to be targeted or excluded from targeting, depending on the setting of the excludeCountries field. For each country only dartId is required. The other fields are populated automatically when the ad is inserted or updated. If targeting or excluding a country, do not target regions, cities, metros, or postal codes in the same country.',
      }),
    ),
    excludeCountries: Type.Optional(
      Type.Boolean({
        description:
          'Whether or not to exclude the countries in the countries field from targeting. If false, the countries field refers to countries which will be targeted by the ad.',
      }),
    ),
    metros: Type.Optional(
      Type.Array(MetroSchema, {
        description:
          'Metros to be targeted. For each metro only dmaId is required. The other fields are populated automatically when the ad is inserted or updated. If targeting a metro, do not target or exclude the country of the metro.',
      }),
    ),
    postalCodes: Type.Optional(
      Type.Array(PostalCodeSchema, {
        description:
          'Postal codes to be targeted. For each postal code only id is required. The other fields are populated automatically when the ad is inserted or updated. If targeting a postal code, do not target or exclude the country of the postal code.',
      }),
    ),
    regions: Type.Optional(
      Type.Array(RegionSchema, {
        description:
          'Regions to be targeted. For each region only dartId is required. The other fields are populated automatically when the ad is inserted or updated. If targeting a region, do not target or exclude the country of the region.',
      }),
    ),
  },
  { ref: 'GeoTargeting', description: 'Geographical Targeting.' },
)

export type GeoTargeting = Static<typeof GeoTargetingSchema>

export const KeyValueTargetingExpressionSchema = Type.Object(
  {
    expression: Type.Optional(
      Type.String({ description: 'Keyword expression being targeted by the ad.' }),
    ),
  },
  { ref: 'KeyValueTargetingExpression', description: 'Key Value Targeting Expression.' },
)

export type KeyValueTargetingExpression = Static<typeof KeyValueTargetingExpressionSchema>

export const LanguageSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'Language ID of this language. This is the ID used for targeting and generating reports.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#language".',
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'Format of language code is an ISO 639 two-letter language code optionally followed by an underscore followed by an ISO 3166 code. Examples are "en" for English or "zh_CN" for Simplified Chinese.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of this language.' })),
  },
  {
    ref: 'Language',
    description: 'Contains information about a language that can be targeted by ads.',
  },
)

export type Language = Static<typeof LanguageSchema>

export const LanguageTargetingSchema = Type.Object(
  {
    languages: Type.Optional(
      Type.Array(LanguageSchema, {
        description:
          'Languages that this ad targets. For each language only languageId is required. The other fields are populated automatically when the ad is inserted or updated.',
      }),
    ),
  },
  { ref: 'LanguageTargeting', description: 'Language Targeting.' },
)

export type LanguageTargeting = Static<typeof LanguageTargetingSchema>

export const PlacementAssignmentSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Boolean({
        description:
          "Whether this placement assignment is active. When true, the placement will be included in the ad's rotation.",
      }),
    ),
    placementId: Type.Optional(
      Type.String({ description: 'ID of the placement to be assigned. This is a required field.' }),
    ),
    placementIdDimensionValue: Type.Optional(DimensionValueSchema),
    sslRequired: Type.Optional(
      Type.Boolean({
        description:
          'Whether the placement to be assigned requires SSL. This is a read-only field that is auto-generated when the ad is inserted or updated.',
      }),
    ),
  },
  { ref: 'PlacementAssignment', description: 'Placement Assignment.' },
)

export type PlacementAssignment = Static<typeof PlacementAssignmentSchema>

export const ListTargetingExpressionSchema = Type.Object(
  {
    expression: Type.Optional(
      Type.String({
        description: 'Expression describing which lists are being targeted by the ad.',
      }),
    ),
  },
  { ref: 'ListTargetingExpression', description: 'Remarketing List Targeting Expression.' },
)

export type ListTargetingExpression = Static<typeof ListTargetingExpressionSchema>

export const SizeSchema = Type.Object(
  {
    height: Type.Optional(
      Type.Integer({
        description: 'Height of this size. Acceptable values are 0 to 32767, inclusive.',
      }),
    ),
    iab: Type.Optional(
      Type.Boolean({
        description: 'IAB standard size. This is a read-only, auto-generated field.',
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'ID of this size. This is a read-only, auto-generated field.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#size".',
      }),
    ),
    width: Type.Optional(
      Type.Integer({
        description: 'Width of this size. Acceptable values are 0 to 32767, inclusive.',
      }),
    ),
  },
  {
    ref: 'Size',
    description: 'Represents the dimensions of ads, placements, creatives, or creative assets.',
  },
)

export type Size = Static<typeof SizeSchema>

export const BrowserSchema = Type.Object(
  {
    browserVersionId: Type.Optional(
      Type.String({
        description:
          'ID referring to this grouping of browser and version numbers. This is the ID used for targeting.',
      }),
    ),
    dartId: Type.Optional(
      Type.String({
        description: 'DART ID of this browser. This is the ID used when generating reports.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#browser".',
      }),
    ),
    majorVersion: Type.Optional(
      Type.String({
        description:
          "Major version number (leftmost number) of this browser. For example, for Chrome 5.0.376.86 beta, this field should be set to 5. An asterisk (*) may be used to target any version number, and a question mark (?) may be used to target cases where the version number cannot be identified. For example, Chrome *.* targets any version of Chrome: 1.2, 2.5, 3.5, and so on. Chrome 3.* targets Chrome 3.1, 3.5, but not 4.0. Firefox ?.? targets cases where the ad server knows the browser is Firefox but can't tell which version it is.",
      }),
    ),
    minorVersion: Type.Optional(
      Type.String({
        description:
          "Minor version number (number after first dot on left) of this browser. For example, for Chrome 5.0.375.86 beta, this field should be set to 0. An asterisk (*) may be used to target any version number, and a question mark (?) may be used to target cases where the version number cannot be identified. For example, Chrome *.* targets any version of Chrome: 1.2, 2.5, 3.5, and so on. Chrome 3.* targets Chrome 3.1, 3.5, but not 4.0. Firefox ?.? targets cases where the ad server knows the browser is Firefox but can't tell which version it is.",
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of this browser.' })),
  },
  {
    ref: 'Browser',
    description: 'Contains information about a browser that can be targeted by ads.',
  },
)

export type Browser = Static<typeof BrowserSchema>

export const ConnectionTypeSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'ID of this connection type.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#connectionType".',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of this connection type.' })),
  },
  {
    ref: 'ConnectionType',
    description:
      'Contains information about an internet connection type that can be targeted by ads. Clients can use the connection type to target mobile vs. broadband users.',
  },
)

export type ConnectionType = Static<typeof ConnectionTypeSchema>

export const MobileCarrierSchema = Type.Object(
  {
    countryCode: Type.Optional(
      Type.String({
        description: 'Country code of the country to which this mobile carrier belongs.',
      }),
    ),
    countryDartId: Type.Optional(
      Type.String({ description: 'DART ID of the country to which this mobile carrier belongs.' }),
    ),
    id: Type.Optional(Type.String({ description: 'ID of this mobile carrier.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#mobileCarrier".',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of this mobile carrier.' })),
  },
  {
    ref: 'MobileCarrier',
    description: 'Contains information about a mobile carrier that can be targeted by ads.',
  },
)

export type MobileCarrier = Static<typeof MobileCarrierSchema>

export const OperatingSystemSchema = Type.Object(
  {
    dartId: Type.Optional(
      Type.String({
        description: 'DART ID of this operating system. This is the ID used for targeting.',
      }),
    ),
    desktop: Type.Optional(
      Type.Boolean({ description: 'Whether this operating system is for desktop.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#operatingSystem".',
      }),
    ),
    mobile: Type.Optional(
      Type.Boolean({ description: 'Whether this operating system is for mobile.' }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of this operating system.' })),
  },
  {
    ref: 'OperatingSystem',
    description: 'Contains information about an operating system that can be targeted by ads.',
  },
)

export type OperatingSystem = Static<typeof OperatingSystemSchema>

export const OperatingSystemVersionSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'ID of this operating system version.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#operatingSystemVersion".',
      }),
    ),
    majorVersion: Type.Optional(
      Type.String({
        description: 'Major version (leftmost number) of this operating system version.',
      }),
    ),
    minorVersion: Type.Optional(
      Type.String({
        description: 'Minor version (number after the first dot) of this operating system version.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of this operating system version.' })),
    operatingSystem: Type.Optional(OperatingSystemSchema),
  },
  {
    ref: 'OperatingSystemVersion',
    description:
      'Contains information about a particular version of an operating system that can be targeted by ads.',
  },
)

export type OperatingSystemVersion = Static<typeof OperatingSystemVersionSchema>

export const PlatformTypeSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'ID of this platform type.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#platformType".',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of this platform type.' })),
  },
  {
    ref: 'PlatformType',
    description: 'Contains information about a platform type that can be targeted by ads.',
  },
)

export type PlatformType = Static<typeof PlatformTypeSchema>

export const TechnologyTargetingSchema = Type.Object(
  {
    browsers: Type.Optional(
      Type.Array(BrowserSchema, {
        description:
          'Browsers that this ad targets. For each browser either set browserVersionId or dartId along with the version numbers. If both are specified, only browserVersionId will be used. The other fields are populated automatically when the ad is inserted or updated.',
      }),
    ),
    connectionTypes: Type.Optional(
      Type.Array(ConnectionTypeSchema, {
        description:
          'Connection types that this ad targets. For each connection type only id is required. The other fields are populated automatically when the ad is inserted or updated.',
      }),
    ),
    mobileCarriers: Type.Optional(
      Type.Array(MobileCarrierSchema, {
        description:
          'Mobile carriers that this ad targets. For each mobile carrier only id is required, and the other fields are populated automatically when the ad is inserted or updated. If targeting a mobile carrier, do not set targeting for any zip codes.',
      }),
    ),
    operatingSystemVersions: Type.Optional(
      Type.Array(OperatingSystemVersionSchema, {
        description:
          'Operating system versions that this ad targets. To target all versions, use operatingSystems. For each operating system version, only id is required. The other fields are populated automatically when the ad is inserted or updated. If targeting an operating system version, do not set targeting for the corresponding operating system in operatingSystems.',
      }),
    ),
    operatingSystems: Type.Optional(
      Type.Array(OperatingSystemSchema, {
        description:
          'Operating systems that this ad targets. To target specific versions, use operatingSystemVersions. For each operating system only dartId is required. The other fields are populated automatically when the ad is inserted or updated. If targeting an operating system, do not set targeting for operating system versions for the same operating system.',
      }),
    ),
    platformTypes: Type.Optional(
      Type.Array(PlatformTypeSchema, {
        description:
          'Platform types that this ad targets. For example, desktop, mobile, or tablet. For each platform type, only id is required, and the other fields are populated automatically when the ad is inserted or updated.',
      }),
    ),
  },
  { ref: 'TechnologyTargeting', description: 'Technology Targeting.' },
)

export type TechnologyTargeting = Static<typeof TechnologyTargetingSchema>

export const AdSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({
        description: 'Account ID of this ad. This is a read-only field that can be left blank.',
      }),
    ),
    active: Type.Optional(
      Type.Boolean({
        description: 'Whether this ad is active. When true, archived must be false.',
      }),
    ),
    advertiserId: Type.Optional(
      Type.String({
        description: 'Advertiser ID of this ad. This is a required field on insertion.',
      }),
    ),
    advertiserIdDimensionValue: Type.Optional(DimensionValueSchema),
    archived: Type.Optional(
      Type.Boolean({
        description: 'Whether this ad is archived. When true, active must be false.',
      }),
    ),
    audienceSegmentId: Type.Optional(
      Type.String({
        description:
          'Audience segment ID that is being targeted for this ad. Applicable when type is AD_SERVING_STANDARD_AD.',
      }),
    ),
    campaignId: Type.Optional(
      Type.String({
        description: 'Campaign ID of this ad. This is a required field on insertion.',
      }),
    ),
    campaignIdDimensionValue: Type.Optional(DimensionValueSchema),
    clickThroughUrl: Type.Optional(ClickThroughUrlSchema),
    clickThroughUrlSuffixProperties: Type.Optional(ClickThroughUrlSuffixPropertiesSchema),
    comments: Type.Optional(Type.String({ description: 'Comments for this ad.' })),
    compatibility: Type.Optional(
      Type.Union(
        [
          Type.Literal('DISPLAY'),
          Type.Literal('DISPLAY_INTERSTITIAL'),
          Type.Literal('APP'),
          Type.Literal('APP_INTERSTITIAL'),
          Type.Literal('IN_STREAM_VIDEO'),
          Type.Literal('IN_STREAM_AUDIO'),
        ],
        {
          description:
            'Compatibility of this ad. Applicable when type is AD_SERVING_DEFAULT_AD. DISPLAY and DISPLAY_INTERSTITIAL refer to either rendering on desktop or on mobile devices or in mobile apps for regular or interstitial ads, respectively. APP and APP_INTERSTITIAL are only used for existing default ads. New mobile placements must be assigned DISPLAY or DISPLAY_INTERSTITIAL and default ads created for those placements will be limited to those compatibility types. IN_STREAM_VIDEO refers to rendering in-stream video ads developed with the VAST standard.',
        },
      ),
    ),
    createInfo: Type.Optional(LastModifiedInfoSchema),
    creativeGroupAssignments: Type.Optional(
      Type.Array(CreativeGroupAssignmentSchema, {
        description:
          'Creative group assignments for this ad. Applicable when type is AD_SERVING_CLICK_TRACKER. Only one assignment per creative group number is allowed for a maximum of two assignments.',
      }),
    ),
    creativeRotation: Type.Optional(CreativeRotationSchema),
    dayPartTargeting: Type.Optional(DayPartTargetingSchema),
    defaultClickThroughEventTagProperties: Type.Optional(
      DefaultClickThroughEventTagPropertiesSchema,
    ),
    deliverySchedule: Type.Optional(DeliveryScheduleSchema),
    dynamicClickTracker: Type.Optional(
      Type.Boolean({
        description:
          'Whether this ad is a dynamic click tracker. Applicable when type is AD_SERVING_CLICK_TRACKER. This is a required field on insert, and is read-only after insert.',
      }),
    ),
    endTime: Type.Optional(Type.String({ format: 'date-time' })),
    eventTagOverrides: Type.Optional(
      Type.Array(EventTagOverrideSchema, { description: 'Event tag overrides for this ad.' }),
    ),
    geoTargeting: Type.Optional(GeoTargetingSchema),
    id: Type.Optional(
      Type.String({ description: 'ID of this ad. This is a read-only, auto-generated field.' }),
    ),
    idDimensionValue: Type.Optional(DimensionValueSchema),
    keyValueTargetingExpression: Type.Optional(KeyValueTargetingExpressionSchema),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#ad".',
      }),
    ),
    languageTargeting: Type.Optional(LanguageTargetingSchema),
    lastModifiedInfo: Type.Optional(LastModifiedInfoSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Name of this ad. This is a required field and must be less than 256 characters long.',
      }),
    ),
    placementAssignments: Type.Optional(
      Type.Array(PlacementAssignmentSchema, { description: 'Placement assignments for this ad.' }),
    ),
    remarketingListExpression: Type.Optional(ListTargetingExpressionSchema),
    size: Type.Optional(SizeSchema),
    sslCompliant: Type.Optional(
      Type.Boolean({
        description:
          'Whether this ad is ssl compliant. This is a read-only field that is auto-generated when the ad is inserted or updated.',
      }),
    ),
    sslRequired: Type.Optional(
      Type.Boolean({
        description:
          'Whether this ad requires ssl. This is a read-only field that is auto-generated when the ad is inserted or updated.',
      }),
    ),
    startTime: Type.Optional(Type.String({ format: 'date-time' })),
    subaccountId: Type.Optional(
      Type.String({
        description: 'Subaccount ID of this ad. This is a read-only field that can be left blank.',
      }),
    ),
    targetingTemplateId: Type.Optional(
      Type.String({
        description:
          'Targeting template ID, used to apply preconfigured targeting information to this ad. This cannot be set while any of dayPartTargeting, geoTargeting, keyValueTargetingExpression, languageTargeting, remarketingListExpression, or technologyTargeting are set. Applicable when type is AD_SERVING_STANDARD_AD.',
      }),
    ),
    technologyTargeting: Type.Optional(TechnologyTargetingSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('AD_SERVING_STANDARD_AD'),
          Type.Literal('AD_SERVING_DEFAULT_AD'),
          Type.Literal('AD_SERVING_CLICK_TRACKER'),
          Type.Literal('AD_SERVING_TRACKING'),
          Type.Literal('AD_SERVING_BRAND_SAFE_AD'),
        ],
        {
          description:
            'Type of ad. This is a required field on insertion. Note that default ads ( AD_SERVING_DEFAULT_AD) cannot be created directly (see Creative resource).',
        },
      ),
    ),
  },
  { ref: 'Ad', description: 'Contains properties of a Campaign Manager ad.' },
)

export type Ad = Static<typeof AdSchema>

export const AdBlockingConfigurationSchema = Type.Object(
  {
    clickThroughUrl: Type.Optional(
      Type.String({
        description:
          'Click-through URL used by brand-neutral ads. This is a required field when overrideClickThroughUrl is set to true.',
      }),
    ),
    creativeBundleId: Type.Optional(
      Type.String({
        description:
          'ID of a creative bundle to use for this campaign. If set, brand-neutral ads will select creatives from this bundle. Otherwise, a default transparent pixel will be used.',
      }),
    ),
    enabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether this campaign has enabled ad blocking. When true, ad blocking is enabled for placements in the campaign, but this may be overridden by site and placement settings. When false, ad blocking is disabled for all placements under the campaign, regardless of site and placement settings.',
      }),
    ),
    overrideClickThroughUrl: Type.Optional(
      Type.Boolean({
        description:
          "Whether the brand-neutral ad's click-through URL comes from the campaign's creative bundle or the override URL. Must be set to true if ad blocking is enabled and no creative bundle is configured.",
      }),
    ),
  },
  { ref: 'AdBlockingConfiguration', description: 'Campaign ad blocking settings.' },
)

export type AdBlockingConfiguration = Static<typeof AdBlockingConfigurationSchema>

export const AdSlotSchema = Type.Object(
  {
    comment: Type.Optional(Type.String({ description: 'Comment for this ad slot.' })),
    compatibility: Type.Optional(
      Type.Union(
        [
          Type.Literal('DISPLAY'),
          Type.Literal('DISPLAY_INTERSTITIAL'),
          Type.Literal('APP'),
          Type.Literal('APP_INTERSTITIAL'),
          Type.Literal('IN_STREAM_VIDEO'),
          Type.Literal('IN_STREAM_AUDIO'),
        ],
        {
          description:
            'Ad slot compatibility. DISPLAY and DISPLAY_INTERSTITIAL refer to rendering either on desktop, mobile devices or in mobile apps for regular or interstitial ads respectively. APP and APP_INTERSTITIAL are for rendering in mobile apps. IN_STREAM_VIDEO refers to rendering in in-stream video ads developed with the VAST standard.',
        },
      ),
    ),
    height: Type.Optional(Type.String({ description: 'Height of this ad slot.' })),
    linkedPlacementId: Type.Optional(
      Type.String({
        description:
          'ID of the placement from an external platform that is linked to this ad slot.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of this ad slot.' })),
    paymentSourceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PLANNING_PAYMENT_SOURCE_TYPE_AGENCY_PAID'),
          Type.Literal('PLANNING_PAYMENT_SOURCE_TYPE_PUBLISHER_PAID'),
        ],
        { description: 'Payment source type of this ad slot.' },
      ),
    ),
    primary: Type.Optional(
      Type.Boolean({ description: 'Primary ad slot of a roadblock inventory item.' }),
    ),
    width: Type.Optional(Type.String({ description: 'Width of this ad slot.' })),
  },
  { ref: 'AdSlot', description: 'Ad Slot' },
)

export type AdSlot = Static<typeof AdSlotSchema>

export const AdsListResponseSchema = Type.Object(
  {
    ads: Type.Optional(Type.Array(AdSchema, { description: 'Ad collection.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#adsListResponse".',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
  },
  { ref: 'AdsListResponse', description: 'Ad List Response' },
)

export type AdsListResponse = Static<typeof AdsListResponseSchema>

export const AdvertiserSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({
        description:
          'Account ID of this advertiser.This is a read-only field that can be left blank.',
      }),
    ),
    advertiserGroupId: Type.Optional(
      Type.String({
        description:
          'ID of the advertiser group this advertiser belongs to. You can group advertisers for reporting purposes, allowing you to see aggregated information for all advertisers in each group.',
      }),
    ),
    clickThroughUrlSuffix: Type.Optional(
      Type.String({
        description:
          'Suffix added to click-through URL of ad creative associations under this advertiser. Must be less than 129 characters long.',
      }),
    ),
    defaultClickThroughEventTagId: Type.Optional(
      Type.String({
        description:
          "ID of the click-through event tag to apply by default to the landing pages of this advertiser's campaigns.",
      }),
    ),
    defaultEmail: Type.Optional(
      Type.String({ description: 'Default email address used in sender field for tag emails.' }),
    ),
    floodlightConfigurationId: Type.Optional(
      Type.String({
        description:
          "Floodlight configuration ID of this advertiser. The floodlight configuration ID will be created automatically, so on insert this field should be left blank. This field can be set to another advertiser's floodlight configuration ID in order to share that advertiser's floodlight configuration with this advertiser, so long as: - This advertiser's original floodlight configuration is not already associated with floodlight activities or floodlight activity groups. - This advertiser's original floodlight configuration is not already shared with another advertiser. ",
      }),
    ),
    floodlightConfigurationIdDimensionValue: Type.Optional(DimensionValueSchema),
    id: Type.Optional(
      Type.String({
        description: 'ID of this advertiser. This is a read-only, auto-generated field.',
      }),
    ),
    idDimensionValue: Type.Optional(DimensionValueSchema),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#advertiser".',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of this advertiser. This is a required field and must be less than 256 characters long and unique among advertisers of the same account.',
      }),
    ),
    originalFloodlightConfigurationId: Type.Optional(
      Type.String({
        description:
          "Original floodlight configuration before any sharing occurred. Set the floodlightConfigurationId of this advertiser to originalFloodlightConfigurationId to unshare the advertiser's current floodlight configuration. You cannot unshare an advertiser's floodlight configuration if the shared configuration has activities associated with any campaign or placement.",
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('APPROVED'), Type.Literal('ON_HOLD')], {
        description: 'Status of this advertiser.',
      }),
    ),
    subaccountId: Type.Optional(
      Type.String({
        description:
          'Subaccount ID of this advertiser.This is a read-only field that can be left blank.',
      }),
    ),
    suspended: Type.Optional(
      Type.Boolean({ description: 'Suspension status of this advertiser.' }),
    ),
  },
  { ref: 'Advertiser', description: 'Contains properties of a Campaign Manager advertiser.' },
)

export type Advertiser = Static<typeof AdvertiserSchema>

export const AdvertiserGroupSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({
        description:
          'Account ID of this advertiser group. This is a read-only field that can be left blank.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'ID of this advertiser group. This is a read-only, auto-generated field.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#advertiserGroup".',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of this advertiser group. This is a required field and must be less than 256 characters long and unique among advertiser groups of the same account.',
      }),
    ),
  },
  {
    ref: 'AdvertiserGroup',
    description:
      'Groups advertisers together so that reports can be generated for the entire group at once.',
  },
)

export type AdvertiserGroup = Static<typeof AdvertiserGroupSchema>

export const AdvertiserGroupsListResponseSchema = Type.Object(
  {
    advertiserGroups: Type.Optional(
      Type.Array(AdvertiserGroupSchema, { description: 'Advertiser group collection.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#advertiserGroupsListResponse".',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
  },
  { ref: 'AdvertiserGroupsListResponse', description: 'Advertiser Group List Response' },
)

export type AdvertiserGroupsListResponse = Static<typeof AdvertiserGroupsListResponseSchema>

export const MobileAppSchema = Type.Object(
  {
    directory: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('APPLE_APP_STORE'),
          Type.Literal('GOOGLE_PLAY_STORE'),
          Type.Literal('ROKU_APP_STORE'),
          Type.Literal('AMAZON_FIRETV_APP_STORE'),
          Type.Literal('PLAYSTATION_APP_STORE'),
          Type.Literal('APPLE_TV_APP_STORE'),
          Type.Literal('XBOX_APP_STORE'),
          Type.Literal('SAMSUNG_TV_APP_STORE'),
          Type.Literal('ANDROID_TV_APP_STORE'),
          Type.Literal('GENERIC_CTV_APP_STORE'),
        ],
        { description: 'Mobile app directory.' },
      ),
    ),
    id: Type.Optional(Type.String({ description: 'ID of this mobile app.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#mobileApp".',
      }),
    ),
    publisherName: Type.Optional(Type.String({ description: 'Publisher name.' })),
    title: Type.Optional(Type.String({ description: 'Title of this mobile app.' })),
  },
  {
    ref: 'MobileApp',
    description: 'Contains information about a mobile app. Used as a landing page deep link.',
  },
)

export type MobileApp = Static<typeof MobileAppSchema>

export const DeepLinkSchema = Type.Object(
  {
    appUrl: Type.Optional(
      Type.String({ description: 'The URL of the mobile app being linked to.' }),
    ),
    fallbackUrl: Type.Optional(
      Type.String({
        description:
          'The fallback URL. This URL will be served to users who do not have the mobile app installed.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#deepLink".',
      }),
    ),
    mobileApp: Type.Optional(MobileAppSchema),
    remarketingListIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Ads served to users on these remarketing lists will use this deep link. Applicable when mobileApp.directory is APPLE_APP_STORE.',
      }),
    ),
  },
  { ref: 'DeepLink', description: 'Contains information about a landing page deep link.' },
)

export type DeepLink = Static<typeof DeepLinkSchema>

export const LandingPageSchema = Type.Object(
  {
    advertiserId: Type.Optional(
      Type.String({ description: 'Advertiser ID of this landing page. This is a required field.' }),
    ),
    archived: Type.Optional(
      Type.Boolean({ description: 'Whether this landing page has been archived.' }),
    ),
    deepLinks: Type.Optional(
      Type.Array(DeepLinkSchema, {
        description: 'Links that will direct the user to a mobile app, if installed.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'ID of this landing page. This is a read-only, auto-generated field.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#landingPage".',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of this landing page. This is a required field. It must be less than 256 characters long.',
      }),
    ),
    url: Type.Optional(
      Type.String({ description: 'URL of this landing page. This is a required field.' }),
    ),
  },
  {
    ref: 'LandingPage',
    description:
      "Contains information about where a user's browser is taken after the user clicks an ad.",
  },
)

export type LandingPage = Static<typeof LandingPageSchema>

export const AdvertiserLandingPagesListResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#advertiserLandingPagesListResponse".',
      }),
    ),
    landingPages: Type.Optional(
      Type.Array(LandingPageSchema, { description: 'Landing page collection' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
  },
  { ref: 'AdvertiserLandingPagesListResponse', description: 'Landing Page List Response' },
)

export type AdvertiserLandingPagesListResponse = Static<
  typeof AdvertiserLandingPagesListResponseSchema
>

export const AdvertisersListResponseSchema = Type.Object(
  {
    advertisers: Type.Optional(
      Type.Array(AdvertiserSchema, { description: 'Advertiser collection.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#advertisersListResponse".',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
  },
  { ref: 'AdvertisersListResponse', description: 'Advertiser List Response' },
)

export type AdvertisersListResponse = Static<typeof AdvertisersListResponseSchema>

export const AudienceSegmentSchema = Type.Object(
  {
    allocation: Type.Optional(
      Type.Integer({
        description:
          'Weight allocated to this segment. The weight assigned will be understood in proportion to the weights assigned to other segments in the same segment group. Acceptable values are 1 to 1000, inclusive.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'ID of this audience segment. This is a read-only, auto-generated field.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of this audience segment. This is a required field and must be less than 65 characters long.',
      }),
    ),
  },
  { ref: 'AudienceSegment', description: 'Audience Segment.' },
)

export type AudienceSegment = Static<typeof AudienceSegmentSchema>

export const AudienceSegmentGroupSchema = Type.Object(
  {
    audienceSegments: Type.Optional(
      Type.Array(AudienceSegmentSchema, {
        description:
          'Audience segments assigned to this group. The number of segments must be between 2 and 100.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'ID of this audience segment group. This is a read-only, auto-generated field.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of this audience segment group. This is a required field and must be less than 65 characters long.',
      }),
    ),
  },
  { ref: 'AudienceSegmentGroup', description: 'Audience Segment Group.' },
)

export type AudienceSegmentGroup = Static<typeof AudienceSegmentGroupSchema>

export const BrowsersListResponseSchema = Type.Object(
  {
    browsers: Type.Optional(Type.Array(BrowserSchema, { description: 'Browser collection.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#browsersListResponse".',
      }),
    ),
  },
  { ref: 'BrowsersListResponse', description: 'Browser List Response' },
)

export type BrowsersListResponse = Static<typeof BrowsersListResponseSchema>

export const OptimizationActivitySchema = Type.Object(
  {
    floodlightActivityId: Type.Optional(
      Type.String({
        description:
          'Floodlight activity ID of this optimization activity. This is a required field.',
      }),
    ),
    floodlightActivityIdDimensionValue: Type.Optional(DimensionValueSchema),
    weight: Type.Optional(
      Type.Integer({
        description:
          'Weight associated with this optimization. The weight assigned will be understood in proportion to the weights assigned to the other optimization activities. Value must be greater than or equal to 1.',
      }),
    ),
  },
  { ref: 'OptimizationActivity', description: 'Creative optimization activity.' },
)

export type OptimizationActivity = Static<typeof OptimizationActivitySchema>

export const CreativeOptimizationConfigurationSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'ID of this creative optimization config. This field is auto-generated when the campaign is inserted or updated. It can be null for existing campaigns.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of this creative optimization config. This is a required field and must be less than 129 characters long.',
      }),
    ),
    optimizationActivitys: Type.Optional(
      Type.Array(OptimizationActivitySchema, {
        description: 'List of optimization activities associated with this configuration.',
      }),
    ),
    optimizationModel: Type.Optional(
      Type.Union(
        [
          Type.Literal('CLICK'),
          Type.Literal('POST_CLICK'),
          Type.Literal('POST_IMPRESSION'),
          Type.Literal('POST_CLICK_AND_IMPRESSION'),
          Type.Literal('VIDEO_COMPLETION'),
        ],
        { description: 'Optimization model for this configuration.' },
      ),
    ),
  },
  { ref: 'CreativeOptimizationConfiguration', description: 'Creative optimization settings.' },
)

export type CreativeOptimizationConfiguration = Static<
  typeof CreativeOptimizationConfigurationSchema
>

export const CampaignSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({
        description:
          'Account ID of this campaign. This is a read-only field that can be left blank.',
      }),
    ),
    adBlockingConfiguration: Type.Optional(AdBlockingConfigurationSchema),
    additionalCreativeOptimizationConfigurations: Type.Optional(
      Type.Array(CreativeOptimizationConfigurationSchema, {
        description: 'Additional creative optimization configurations for the campaign.',
      }),
    ),
    advertiserGroupId: Type.Optional(
      Type.String({ description: 'Advertiser group ID of the associated advertiser.' }),
    ),
    advertiserId: Type.Optional(
      Type.String({ description: 'Advertiser ID of this campaign. This is a required field.' }),
    ),
    advertiserIdDimensionValue: Type.Optional(DimensionValueSchema),
    archived: Type.Optional(
      Type.Boolean({ description: 'Whether this campaign has been archived.' }),
    ),
    audienceSegmentGroups: Type.Optional(
      Type.Array(AudienceSegmentGroupSchema, {
        description:
          'Audience segment groups assigned to this campaign. Cannot have more than 300 segment groups.',
      }),
    ),
    billingInvoiceCode: Type.Optional(
      Type.String({
        description:
          'Billing invoice code included in the Campaign Manager client billing invoices associated with the campaign.',
      }),
    ),
    clickThroughUrlSuffixProperties: Type.Optional(ClickThroughUrlSuffixPropertiesSchema),
    comment: Type.Optional(
      Type.String({
        description:
          'Arbitrary comments about this campaign. Must be less than 256 characters long.',
      }),
    ),
    createInfo: Type.Optional(LastModifiedInfoSchema),
    creativeGroupIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of creative group IDs that are assigned to the campaign.',
      }),
    ),
    creativeOptimizationConfiguration: Type.Optional(CreativeOptimizationConfigurationSchema),
    defaultClickThroughEventTagProperties: Type.Optional(
      DefaultClickThroughEventTagPropertiesSchema,
    ),
    defaultLandingPageId: Type.Optional(
      Type.String({ description: 'The default landing page ID for this campaign.' }),
    ),
    endDate: Type.Optional(Type.String({ format: 'date' })),
    eventTagOverrides: Type.Optional(
      Type.Array(EventTagOverrideSchema, {
        description: 'Overrides that can be used to activate or deactivate advertiser event tags.',
      }),
    ),
    externalId: Type.Optional(Type.String({ description: 'External ID for this campaign.' })),
    id: Type.Optional(
      Type.String({
        description: 'ID of this campaign. This is a read-only auto-generated field.',
      }),
    ),
    idDimensionValue: Type.Optional(DimensionValueSchema),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#campaign".',
      }),
    ),
    lastModifiedInfo: Type.Optional(LastModifiedInfoSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Name of this campaign. This is a required field and must be less than 512 characters long and unique among campaigns of the same advertiser.',
      }),
    ),
    nielsenOcrEnabled: Type.Optional(
      Type.Boolean({ description: 'Whether Nielsen reports are enabled for this campaign.' }),
    ),
    startDate: Type.Optional(Type.String({ format: 'date' })),
    subaccountId: Type.Optional(
      Type.String({
        description:
          'Subaccount ID of this campaign. This is a read-only field that can be left blank.',
      }),
    ),
    traffickerEmails: Type.Optional(
      Type.Array(Type.String(), { description: 'Campaign trafficker contact emails.' }),
    ),
  },
  { ref: 'Campaign', description: 'Contains properties of a Campaign Manager campaign.' },
)

export type Campaign = Static<typeof CampaignSchema>

export const CampaignCreativeAssociationSchema = Type.Object(
  {
    creativeId: Type.Optional(
      Type.String({
        description: 'ID of the creative associated with the campaign. This is a required field.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#campaignCreativeAssociation".',
      }),
    ),
  },
  {
    ref: 'CampaignCreativeAssociation',
    description: 'Identifies a creative which has been associated with a given campaign.',
  },
)

export type CampaignCreativeAssociation = Static<typeof CampaignCreativeAssociationSchema>

export const CampaignCreativeAssociationsListResponseSchema = Type.Object(
  {
    campaignCreativeAssociations: Type.Optional(
      Type.Array(CampaignCreativeAssociationSchema, {
        description: 'Campaign creative association collection',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#campaignCreativeAssociationsListResponse".',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
  },
  {
    ref: 'CampaignCreativeAssociationsListResponse',
    description: 'Campaign Creative Association List Response',
  },
)

export type CampaignCreativeAssociationsListResponse = Static<
  typeof CampaignCreativeAssociationsListResponseSchema
>

export const CampaignManagerIdsSchema = Type.Object(
  {
    adId: Type.Optional(Type.String({ description: 'Ad ID for Campaign Manager.' })),
    campaignId: Type.Optional(Type.String({ description: 'Campaign ID for Campaign Manager.' })),
    creativeId: Type.Optional(Type.String({ description: 'Creative ID for Campaign Manager.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#campaignManagerIds".',
      }),
    ),
    placementId: Type.Optional(Type.String({ description: 'Placement ID for Campaign Manager.' })),
    siteId: Type.Optional(Type.String({ description: 'Site ID for Campaign Manager.' })),
  },
  { ref: 'CampaignManagerIds', description: 'Campaign Manager IDs related to the custom event.' },
)

export type CampaignManagerIds = Static<typeof CampaignManagerIdsSchema>

export const CampaignsListResponseSchema = Type.Object(
  {
    campaigns: Type.Optional(Type.Array(CampaignSchema, { description: 'Campaign collection.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#campaignsListResponse".',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
  },
  { ref: 'CampaignsListResponse', description: 'Campaign List Response' },
)

export type CampaignsListResponse = Static<typeof CampaignsListResponseSchema>

export const ChangeLogSchema = Type.Object(
  {
    accountId: Type.Optional(Type.String({ description: 'Account ID of the modified object.' })),
    action: Type.Optional(Type.String({ description: 'Action which caused the change.' })),
    changeTime: Type.Optional(Type.String({ format: 'date-time' })),
    fieldName: Type.Optional(
      Type.String({ description: 'Field name of the object which changed.' }),
    ),
    id: Type.Optional(Type.String({ description: 'ID of this change log.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#changeLog".',
      }),
    ),
    newValue: Type.Optional(Type.String({ description: 'New value of the object field.' })),
    objectId: Type.Optional(
      Type.String({
        description:
          'ID of the object of this change log. The object could be a campaign, placement, ad, or other type.',
      }),
    ),
    objectType: Type.Optional(Type.String({ description: 'Object type of the change log.' })),
    oldValue: Type.Optional(Type.String({ description: 'Old value of the object field.' })),
    subaccountId: Type.Optional(
      Type.String({ description: 'Subaccount ID of the modified object.' }),
    ),
    transactionId: Type.Optional(
      Type.String({
        description:
          'Transaction ID of this change log. When a single API call results in many changes, each change will have a separate ID in the change log but will share the same transactionId.',
      }),
    ),
    userProfileId: Type.Optional(
      Type.String({ description: 'ID of the user who modified the object.' }),
    ),
    userProfileName: Type.Optional(
      Type.String({ description: 'User profile name of the user who modified the object.' }),
    ),
  },
  { ref: 'ChangeLog', description: 'Describes a change that a user has made to a resource.' },
)

export type ChangeLog = Static<typeof ChangeLogSchema>

export const ChangeLogsListResponseSchema = Type.Object(
  {
    changeLogs: Type.Optional(
      Type.Array(ChangeLogSchema, { description: 'Change log collection.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#changeLogsListResponse".',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
  },
  { ref: 'ChangeLogsListResponse', description: 'Change Log List Response' },
)

export type ChangeLogsListResponse = Static<typeof ChangeLogsListResponseSchema>

export const PathReportDimensionValueSchema = Type.Object(
  {
    dimensionName: Type.Optional(Type.String({ description: 'The name of the dimension.' })),
    ids: Type.Optional(
      Type.Array(Type.String(), {
        description: "The possible ID's associated with the value if available.",
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'The kind of resource this is, in this case dfareporting#pathReportDimensionValue.',
      }),
    ),
    matchType: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXACT'),
          Type.Literal('BEGINS_WITH'),
          Type.Literal('CONTAINS'),
          Type.Literal('WILDCARD_EXPRESSION'),
        ],
        {
          description:
            "Determines how the 'value' field is matched when filtering. If not specified, defaults to EXACT. If set to WILDCARD_EXPRESSION, '*' is allowed as a placeholder for variable length character sequences, and it can be escaped with a backslash. Note, only paid search dimensions ('dfa:paidSearch*') allow a matchType other than EXACT.",
        },
      ),
    ),
    values: Type.Optional(
      Type.Array(Type.String(), { description: 'The possible values of the dimension.' }),
    ),
  },
  {
    ref: 'PathReportDimensionValue',
    description: 'Represents a PathReportDimensionValue resource.',
  },
)

export type PathReportDimensionValue = Static<typeof PathReportDimensionValueSchema>

export const EventFilterSchema = Type.Object(
  {
    dimensionFilter: Type.Optional(PathReportDimensionValueSchema),
    kind: Type.Optional(
      Type.String({
        description: 'The kind of resource this is, in this case dfareporting#eventFilter.',
      }),
    ),
  },
  { ref: 'EventFilter', description: 'Represents a DfaReporting event filter.' },
)

export type EventFilter = Static<typeof EventFilterSchema>

export const DisjunctiveMatchStatementSchema = Type.Object(
  {
    eventFilters: Type.Optional(
      Type.Array(EventFilterSchema, {
        description: 'The event filters contained within this disjunctive match statement.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'The kind of resource this is, in this case dfareporting#disjunctiveMatchStatement.',
      }),
    ),
  },
  {
    ref: 'DisjunctiveMatchStatement',
    description:
      'Represents a Disjunctive Match Statement resource, which is a conjunction (and) of disjunctive (or) boolean statements.',
  },
)

export type DisjunctiveMatchStatement = Static<typeof DisjunctiveMatchStatementSchema>

export const ChannelGroupingRuleSchema = Type.Object(
  {
    disjunctiveMatchStatements: Type.Optional(
      Type.Array(DisjunctiveMatchStatementSchema, {
        description: 'The disjunctive match statements contained within this rule.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'The kind of resource this is, in this case dfareporting#channelGroupingRule.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Rule name.' })),
  },
  { ref: 'ChannelGroupingRule', description: 'Represents a DfaReporting channel grouping rule.' },
)

export type ChannelGroupingRule = Static<typeof ChannelGroupingRuleSchema>

export const ChannelGroupingSchema = Type.Object(
  {
    fallbackName: Type.Optional(Type.String({ description: 'ChannelGrouping fallback name.' })),
    kind: Type.Optional(
      Type.String({
        description: 'The kind of resource this is, in this case dfareporting#channelGrouping.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'ChannelGrouping name.' })),
    rules: Type.Optional(
      Type.Array(ChannelGroupingRuleSchema, {
        description: 'The rules contained within this channel grouping.',
      }),
    ),
  },
  { ref: 'ChannelGrouping', description: 'Represents a DfaReporting channel grouping.' },
)

export type ChannelGrouping = Static<typeof ChannelGroupingSchema>

export const CitiesListResponseSchema = Type.Object(
  {
    cities: Type.Optional(Type.Array(CitySchema, { description: 'City collection.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#citiesListResponse".',
      }),
    ),
  },
  { ref: 'CitiesListResponse', description: 'City List Response' },
)

export type CitiesListResponse = Static<typeof CitiesListResponseSchema>

export const CreativeClickThroughUrlSchema = Type.Object(
  {
    computedClickThroughUrl: Type.Optional(
      Type.String({
        description:
          "Read-only convenience field representing the actual URL that will be used for this click-through. The URL is computed as follows: - If landingPageId is specified then that landing page's URL is assigned to this field. - Otherwise, the customClickThroughUrl is assigned to this field. ",
      }),
    ),
    customClickThroughUrl: Type.Optional(
      Type.String({
        description:
          'Custom click-through URL. Applicable if the landingPageId field is left unset.',
      }),
    ),
    landingPageId: Type.Optional(
      Type.String({ description: 'ID of the landing page for the click-through URL.' }),
    ),
  },
  { ref: 'CreativeClickThroughUrl', description: 'Click-through URL' },
)

export type CreativeClickThroughUrl = Static<typeof CreativeClickThroughUrlSchema>

export const ClickTagSchema = Type.Object(
  {
    clickThroughUrl: Type.Optional(CreativeClickThroughUrlSchema),
    eventName: Type.Optional(
      Type.String({
        description:
          'Advertiser event name associated with the click tag. This field is used by DISPLAY_IMAGE_GALLERY and HTML5_BANNER creatives. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "Parameter name for the specified click tag. For DISPLAY_IMAGE_GALLERY creative assets, this field must match the value of the creative asset's creativeAssetId.name field.",
      }),
    ),
  },
  { ref: 'ClickTag', description: 'Creative Click Tag.' },
)

export type ClickTag = Static<typeof ClickTagSchema>

export const CompanionSettingSchema = Type.Object(
  {
    companionsDisabled: Type.Optional(
      Type.Boolean({ description: 'Whether companions are disabled for this placement.' }),
    ),
    enabledSizes: Type.Optional(
      Type.Array(SizeSchema, {
        description:
          'Allowlist of companion sizes to be served to this placement. Set this list to null or empty to serve all companion sizes.',
      }),
    ),
    imageOnly: Type.Optional(
      Type.Boolean({ description: 'Whether to serve only static images as companions.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#companionSetting".',
      }),
    ),
  },
  { ref: 'CompanionSetting', description: 'Companion Settings' },
)

export type CompanionSetting = Static<typeof CompanionSettingSchema>

export const DimensionSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description: 'The kind of resource this is, in this case dfareporting#dimension.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The dimension name, e.g. dfa:advertiser' })),
  },
  { ref: 'Dimension', description: 'Represents a dimension.' },
)

export type Dimension = Static<typeof DimensionSchema>

export const MetricSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description: 'The kind of resource this is, in this case dfareporting#metric.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The metric name, e.g. dfa:impressions' })),
  },
  { ref: 'Metric', description: 'Represents a metric.' },
)

export type Metric = Static<typeof MetricSchema>

export const CrossDimensionReachReportCompatibleFieldsSchema = Type.Object(
  {
    breakdown: Type.Optional(
      Type.Array(DimensionSchema, {
        description:
          'Dimensions which are compatible to be selected in the "breakdown" section of the report.',
      }),
    ),
    dimensionFilters: Type.Optional(
      Type.Array(DimensionSchema, {
        description:
          'Dimensions which are compatible to be selected in the "dimensionFilters" section of the report.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'The kind of resource this is, in this case dfareporting#crossDimensionReachReportCompatibleFields.',
      }),
    ),
    metrics: Type.Optional(
      Type.Array(MetricSchema, {
        description:
          'Metrics which are compatible to be selected in the "metricNames" section of the report.',
      }),
    ),
    overlapMetrics: Type.Optional(
      Type.Array(MetricSchema, {
        description:
          'Metrics which are compatible to be selected in the "overlapMetricNames" section of the report.',
      }),
    ),
  },
  {
    ref: 'CrossDimensionReachReportCompatibleFields',
    description:
      'Represents fields that are compatible to be selected for a report of type "CROSS_DIMENSION_REACH".',
  },
)

export type CrossDimensionReachReportCompatibleFields = Static<
  typeof CrossDimensionReachReportCompatibleFieldsSchema
>

export const FloodlightReportCompatibleFieldsSchema = Type.Object(
  {
    dimensionFilters: Type.Optional(
      Type.Array(DimensionSchema, {
        description:
          'Dimensions which are compatible to be selected in the "dimensionFilters" section of the report.',
      }),
    ),
    dimensions: Type.Optional(
      Type.Array(DimensionSchema, {
        description:
          'Dimensions which are compatible to be selected in the "dimensions" section of the report.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'The kind of resource this is, in this case dfareporting#floodlightReportCompatibleFields.',
      }),
    ),
    metrics: Type.Optional(
      Type.Array(MetricSchema, {
        description:
          'Metrics which are compatible to be selected in the "metricNames" section of the report.',
      }),
    ),
  },
  {
    ref: 'FloodlightReportCompatibleFields',
    description:
      'Represents fields that are compatible to be selected for a report of type "FlOODLIGHT".',
  },
)

export type FloodlightReportCompatibleFields = Static<typeof FloodlightReportCompatibleFieldsSchema>

export const PathReportCompatibleFieldsSchema = Type.Object(
  {
    channelGroupings: Type.Optional(
      Type.Array(DimensionSchema, {
        description:
          'Dimensions which are compatible to be selected in the "channelGroupings" section of the report.',
      }),
    ),
    dimensions: Type.Optional(
      Type.Array(DimensionSchema, {
        description:
          'Dimensions which are compatible to be selected in the "dimensions" section of the report.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'The kind of resource this is, in this case dfareporting#pathReportCompatibleFields.',
      }),
    ),
    metrics: Type.Optional(
      Type.Array(MetricSchema, {
        description:
          'Metrics which are compatible to be selected in the "metricNames" section of the report.',
      }),
    ),
    pathFilters: Type.Optional(
      Type.Array(DimensionSchema, {
        description:
          'Dimensions which are compatible to be selected in the "pathFilters" section of the report.',
      }),
    ),
  },
  {
    ref: 'PathReportCompatibleFields',
    description:
      'Represents fields that are compatible to be selected for a report of type "PATH".',
  },
)

export type PathReportCompatibleFields = Static<typeof PathReportCompatibleFieldsSchema>

export const PathToConversionReportCompatibleFieldsSchema = Type.Object(
  {
    conversionDimensions: Type.Optional(
      Type.Array(DimensionSchema, {
        description:
          'Conversion dimensions which are compatible to be selected in the "conversionDimensions" section of the report.',
      }),
    ),
    customFloodlightVariables: Type.Optional(
      Type.Array(DimensionSchema, {
        description:
          'Custom floodlight variables which are compatible to be selected in the "customFloodlightVariables" section of the report.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'The kind of resource this is, in this case dfareporting#pathToConversionReportCompatibleFields.',
      }),
    ),
    metrics: Type.Optional(
      Type.Array(MetricSchema, {
        description:
          'Metrics which are compatible to be selected in the "metricNames" section of the report.',
      }),
    ),
    perInteractionDimensions: Type.Optional(
      Type.Array(DimensionSchema, {
        description:
          'Per-interaction dimensions which are compatible to be selected in the "perInteractionDimensions" section of the report.',
      }),
    ),
  },
  {
    ref: 'PathToConversionReportCompatibleFields',
    description:
      'Represents fields that are compatible to be selected for a report of type "PATH_TO_CONVERSION".',
  },
)

export type PathToConversionReportCompatibleFields = Static<
  typeof PathToConversionReportCompatibleFieldsSchema
>

export const ReachReportCompatibleFieldsSchema = Type.Object(
  {
    dimensionFilters: Type.Optional(
      Type.Array(DimensionSchema, {
        description:
          'Dimensions which are compatible to be selected in the "dimensionFilters" section of the report.',
      }),
    ),
    dimensions: Type.Optional(
      Type.Array(DimensionSchema, {
        description:
          'Dimensions which are compatible to be selected in the "dimensions" section of the report.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'The kind of resource this is, in this case dfareporting#reachReportCompatibleFields.',
      }),
    ),
    metrics: Type.Optional(
      Type.Array(MetricSchema, {
        description:
          'Metrics which are compatible to be selected in the "metricNames" section of the report.',
      }),
    ),
    pivotedActivityMetrics: Type.Optional(
      Type.Array(MetricSchema, {
        description:
          'Metrics which are compatible to be selected as activity metrics to pivot on in the "activities" section of the report.',
      }),
    ),
    reachByFrequencyMetrics: Type.Optional(
      Type.Array(MetricSchema, {
        description:
          'Metrics which are compatible to be selected in the "reachByFrequencyMetricNames" section of the report.',
      }),
    ),
  },
  {
    ref: 'ReachReportCompatibleFields',
    description:
      'Represents fields that are compatible to be selected for a report of type "REACH".',
  },
)

export type ReachReportCompatibleFields = Static<typeof ReachReportCompatibleFieldsSchema>

export const ReportCompatibleFieldsSchema = Type.Object(
  {
    dimensionFilters: Type.Optional(
      Type.Array(DimensionSchema, {
        description:
          'Dimensions which are compatible to be selected in the "dimensionFilters" section of the report.',
      }),
    ),
    dimensions: Type.Optional(
      Type.Array(DimensionSchema, {
        description:
          'Dimensions which are compatible to be selected in the "dimensions" section of the report.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'The kind of resource this is, in this case dfareporting#reportCompatibleFields.',
      }),
    ),
    metrics: Type.Optional(
      Type.Array(MetricSchema, {
        description:
          'Metrics which are compatible to be selected in the "metricNames" section of the report.',
      }),
    ),
    pivotedActivityMetrics: Type.Optional(
      Type.Array(MetricSchema, {
        description:
          'Metrics which are compatible to be selected as activity metrics to pivot on in the "activities" section of the report.',
      }),
    ),
  },
  {
    ref: 'ReportCompatibleFields',
    description:
      'Represents fields that are compatible to be selected for a report of type "STANDARD".',
  },
)

export type ReportCompatibleFields = Static<typeof ReportCompatibleFieldsSchema>

export const CompatibleFieldsSchema = Type.Object(
  {
    crossDimensionReachReportCompatibleFields: Type.Optional(
      CrossDimensionReachReportCompatibleFieldsSchema,
    ),
    floodlightReportCompatibleFields: Type.Optional(FloodlightReportCompatibleFieldsSchema),
    kind: Type.Optional(
      Type.String({
        description: 'The kind of resource this is, in this case dfareporting#compatibleFields.',
      }),
    ),
    pathAttributionReportCompatibleFields: Type.Optional(PathReportCompatibleFieldsSchema),
    pathReportCompatibleFields: Type.Optional(PathReportCompatibleFieldsSchema),
    pathToConversionReportCompatibleFields: Type.Optional(
      PathToConversionReportCompatibleFieldsSchema,
    ),
    reachReportCompatibleFields: Type.Optional(ReachReportCompatibleFieldsSchema),
    reportCompatibleFields: Type.Optional(ReportCompatibleFieldsSchema),
  },
  {
    ref: 'CompatibleFields',
    description: 'Represents a response to the queryCompatibleFields method.',
  },
)

export type CompatibleFields = Static<typeof CompatibleFieldsSchema>

export const ConnectionTypesListResponseSchema = Type.Object(
  {
    connectionTypes: Type.Optional(
      Type.Array(ConnectionTypeSchema, {
        description: 'Collection of connection types such as broadband and mobile.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#connectionTypesListResponse".',
      }),
    ),
  },
  { ref: 'ConnectionTypesListResponse', description: 'Connection Type List Response' },
)

export type ConnectionTypesListResponse = Static<typeof ConnectionTypesListResponseSchema>

export const ContentCategorySchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({
        description:
          'Account ID of this content category. This is a read-only field that can be left blank.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'ID of this content category. This is a read-only, auto-generated field.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#contentCategory".',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of this content category. This is a required field and must be less than 256 characters long and unique among content categories of the same account.',
      }),
    ),
  },
  {
    ref: 'ContentCategory',
    description: 'Organizes placements according to the contents of their associated webpages.',
  },
)

export type ContentCategory = Static<typeof ContentCategorySchema>

export const ContentCategoriesListResponseSchema = Type.Object(
  {
    contentCategories: Type.Optional(
      Type.Array(ContentCategorySchema, { description: 'Content category collection.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#contentCategoriesListResponse".',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
  },
  { ref: 'ContentCategoriesListResponse', description: 'Content Category List Response' },
)

export type ContentCategoriesListResponse = Static<typeof ContentCategoriesListResponseSchema>

export const CustomFloodlightVariableSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customFloodlightVariable".',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('U1'),
          Type.Literal('U2'),
          Type.Literal('U3'),
          Type.Literal('U4'),
          Type.Literal('U5'),
          Type.Literal('U6'),
          Type.Literal('U7'),
          Type.Literal('U8'),
          Type.Literal('U9'),
          Type.Literal('U10'),
          Type.Literal('U11'),
          Type.Literal('U12'),
          Type.Literal('U13'),
          Type.Literal('U14'),
          Type.Literal('U15'),
          Type.Literal('U16'),
          Type.Literal('U17'),
          Type.Literal('U18'),
          Type.Literal('U19'),
          Type.Literal('U20'),
          Type.Literal('U21'),
          Type.Literal('U22'),
          Type.Literal('U23'),
          Type.Literal('U24'),
          Type.Literal('U25'),
          Type.Literal('U26'),
          Type.Literal('U27'),
          Type.Literal('U28'),
          Type.Literal('U29'),
          Type.Literal('U30'),
          Type.Literal('U31'),
          Type.Literal('U32'),
          Type.Literal('U33'),
          Type.Literal('U34'),
          Type.Literal('U35'),
          Type.Literal('U36'),
          Type.Literal('U37'),
          Type.Literal('U38'),
          Type.Literal('U39'),
          Type.Literal('U40'),
          Type.Literal('U41'),
          Type.Literal('U42'),
          Type.Literal('U43'),
          Type.Literal('U44'),
          Type.Literal('U45'),
          Type.Literal('U46'),
          Type.Literal('U47'),
          Type.Literal('U48'),
          Type.Literal('U49'),
          Type.Literal('U50'),
          Type.Literal('U51'),
          Type.Literal('U52'),
          Type.Literal('U53'),
          Type.Literal('U54'),
          Type.Literal('U55'),
          Type.Literal('U56'),
          Type.Literal('U57'),
          Type.Literal('U58'),
          Type.Literal('U59'),
          Type.Literal('U60'),
          Type.Literal('U61'),
          Type.Literal('U62'),
          Type.Literal('U63'),
          Type.Literal('U64'),
          Type.Literal('U65'),
          Type.Literal('U66'),
          Type.Literal('U67'),
          Type.Literal('U68'),
          Type.Literal('U69'),
          Type.Literal('U70'),
          Type.Literal('U71'),
          Type.Literal('U72'),
          Type.Literal('U73'),
          Type.Literal('U74'),
          Type.Literal('U75'),
          Type.Literal('U76'),
          Type.Literal('U77'),
          Type.Literal('U78'),
          Type.Literal('U79'),
          Type.Literal('U80'),
          Type.Literal('U81'),
          Type.Literal('U82'),
          Type.Literal('U83'),
          Type.Literal('U84'),
          Type.Literal('U85'),
          Type.Literal('U86'),
          Type.Literal('U87'),
          Type.Literal('U88'),
          Type.Literal('U89'),
          Type.Literal('U90'),
          Type.Literal('U91'),
          Type.Literal('U92'),
          Type.Literal('U93'),
          Type.Literal('U94'),
          Type.Literal('U95'),
          Type.Literal('U96'),
          Type.Literal('U97'),
          Type.Literal('U98'),
          Type.Literal('U99'),
          Type.Literal('U100'),
        ],
        {
          description:
            'The type of custom floodlight variable to supply a value for. These map to the "u[1-20]=" in the tags.',
        },
      ),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'The value of the custom floodlight variable. The length of string must not exceed 100 characters.',
      }),
    ),
  },
  {
    ref: 'CustomFloodlightVariable',
    description:
      'A custom floodlight variable. This field may only be used when calling batchinsert; it is not supported by batchupdate.',
  },
)

export type CustomFloodlightVariable = Static<typeof CustomFloodlightVariableSchema>

export const ConversionSchema = Type.Object(
  {
    childDirectedTreatment: Type.Optional(
      Type.Boolean({
        description:
          'Whether this particular request may come from a user under the age of 13, under COPPA compliance.',
      }),
    ),
    customVariables: Type.Optional(
      Type.Array(CustomFloodlightVariableSchema, {
        description:
          'Custom floodlight variables. This field may only be used when calling batchinsert; it is not supported by batchupdate.',
      }),
    ),
    dclid: Type.Optional(
      Type.String({
        description:
          'The display click ID. This field is mutually exclusive with encryptedUserId, encryptedUserIdCandidates[], matchId, mobileDeviceId and gclid. This or encryptedUserId or encryptedUserIdCandidates[] or matchId or mobileDeviceId or gclid is a required field.',
      }),
    ),
    encryptedUserId: Type.Optional(
      Type.String({
        description:
          'The alphanumeric encrypted user ID. When set, encryptionInfo should also be specified. This field is mutually exclusive with encryptedUserIdCandidates[], matchId, mobileDeviceId, gclid and dclid. This or encryptedUserIdCandidates[] or matchId or mobileDeviceId or gclid or dclid is a required field.',
      }),
    ),
    encryptedUserIdCandidates: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of the alphanumeric encrypted user IDs. Any user ID with exposure prior to the conversion timestamp will be used in the inserted conversion. If no such user ID is found then the conversion will be rejected with INVALID_ARGUMENT error. When set, encryptionInfo should also be specified. This field may only be used when calling batchinsert; it is not supported by batchupdate. This field is mutually exclusive with encryptedUserId, matchId, mobileDeviceId, gclid and dclid. This or encryptedUserId or matchId or mobileDeviceId or gclid or dclid is a required field.',
      }),
    ),
    floodlightActivityId: Type.Optional(
      Type.String({
        description: 'Floodlight Activity ID of this conversion. This is a required field.',
      }),
    ),
    floodlightConfigurationId: Type.Optional(
      Type.String({
        description: 'Floodlight Configuration ID of this conversion. This is a required field.',
      }),
    ),
    gclid: Type.Optional(
      Type.String({
        description:
          'The Google click ID. This field is mutually exclusive with encryptedUserId, encryptedUserIdCandidates[], matchId, mobileDeviceId and dclid. This or encryptedUserId or encryptedUserIdCandidates[] or matchId or mobileDeviceId or dclid is a required field.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#conversion".',
      }),
    ),
    limitAdTracking: Type.Optional(
      Type.Boolean({
        description:
          'Whether Limit Ad Tracking is enabled. When set to true, the conversion will be used for reporting but not targeting. This will prevent remarketing.',
      }),
    ),
    matchId: Type.Optional(
      Type.String({
        description:
          'The match ID field. A match ID is your own first-party identifier that has been synced with Google using the match ID feature in Floodlight. This field is mutually exclusive with encryptedUserId, encryptedUserIdCandidates[],mobileDeviceId, gclid and dclid. This or encryptedUserId or encryptedUserIdCandidates[] or mobileDeviceId or gclid or dclid is a required field.',
      }),
    ),
    mobileDeviceId: Type.Optional(
      Type.String({
        description:
          'The mobile device ID. This field is mutually exclusive with encryptedUserId, encryptedUserIdCandidates[], matchId, gclid and dclid. This or encryptedUserId or encryptedUserIdCandidates[] or matchId or gclid or dclid is a required field.',
      }),
    ),
    nonPersonalizedAd: Type.Optional(
      Type.Boolean({ description: 'Whether the conversion was for a non personalized ad.' }),
    ),
    ordinal: Type.Optional(
      Type.String({
        description:
          'The ordinal of the conversion. Use this field to control how conversions of the same user and day are de-duplicated. This is a required field.',
      }),
    ),
    quantity: Type.Optional(Type.String({ description: 'The quantity of the conversion.' })),
    timestampMicros: Type.Optional(
      Type.String({
        description: 'The timestamp of conversion, in Unix epoch micros. This is a required field.',
      }),
    ),
    treatmentForUnderage: Type.Optional(
      Type.Boolean({
        description:
          "Whether this particular request may come from a user under the age of 16 (may differ by country), under compliance with the European Union's General Data Protection Regulation (GDPR).",
      }),
    ),
    value: Type.Optional(Type.Number({ description: 'The value of the conversion.' })),
  },
  {
    ref: 'Conversion',
    description:
      'A Conversion represents when a user successfully performs a desired action after seeing an ad.',
  },
)

export type Conversion = Static<typeof ConversionSchema>

export const ConversionErrorSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Union(
        [
          Type.Literal('INVALID_ARGUMENT'),
          Type.Literal('INTERNAL'),
          Type.Literal('PERMISSION_DENIED'),
          Type.Literal('NOT_FOUND'),
        ],
        { description: 'The error code.' },
      ),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#conversionError".',
      }),
    ),
    message: Type.Optional(Type.String({ description: 'A description of the error.' })),
  },
  {
    ref: 'ConversionError',
    description: 'The error code and description for a conversion that failed to insert or update.',
  },
)

export type ConversionError = Static<typeof ConversionErrorSchema>

export const ConversionStatusSchema = Type.Object(
  {
    conversion: Type.Optional(ConversionSchema),
    errors: Type.Optional(
      Type.Array(ConversionErrorSchema, {
        description: 'A list of errors related to this conversion.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#conversionStatus".',
      }),
    ),
  },
  {
    ref: 'ConversionStatus',
    description:
      'The original conversion that was inserted or updated and whether there were any errors.',
  },
)

export type ConversionStatus = Static<typeof ConversionStatusSchema>

export const EncryptionInfoSchema = Type.Object(
  {
    encryptionEntityId: Type.Optional(
      Type.String({
        description:
          'The encryption entity ID. This should match the encryption configuration for ad serving or Data Transfer.',
      }),
    ),
    encryptionEntityType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ENCRYPTION_ENTITY_TYPE_UNKNOWN'),
          Type.Literal('DCM_ACCOUNT'),
          Type.Literal('DCM_ADVERTISER'),
          Type.Literal('DBM_PARTNER'),
          Type.Literal('DBM_ADVERTISER'),
          Type.Literal('ADWORDS_CUSTOMER'),
          Type.Literal('DFP_NETWORK_CODE'),
        ],
        {
          description:
            'The encryption entity type. This should match the encryption configuration for ad serving or Data Transfer.',
        },
      ),
    ),
    encryptionSource: Type.Optional(
      Type.Union(
        [
          Type.Literal('ENCRYPTION_SCOPE_UNKNOWN'),
          Type.Literal('AD_SERVING'),
          Type.Literal('DATA_TRANSFER'),
        ],
        {
          description:
            'Describes whether the encrypted cookie was received from ad serving (the %m macro) or from Data Transfer.',
        },
      ),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#encryptionInfo".',
      }),
    ),
  },
  { ref: 'EncryptionInfo', description: 'A description of how user IDs are encrypted.' },
)

export type EncryptionInfo = Static<typeof EncryptionInfoSchema>

export const ConversionsBatchInsertRequestSchema = Type.Object(
  {
    conversions: Type.Optional(
      Type.Array(ConversionSchema, { description: 'The set of conversions to insert.' }),
    ),
    encryptionInfo: Type.Optional(EncryptionInfoSchema),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#conversionsBatchInsertRequest".',
      }),
    ),
  },
  { ref: 'ConversionsBatchInsertRequest', description: 'Insert Conversions Request.' },
)

export type ConversionsBatchInsertRequest = Static<typeof ConversionsBatchInsertRequestSchema>

export const ConversionsBatchInsertResponseSchema = Type.Object(
  {
    hasFailures: Type.Optional(
      Type.Boolean({ description: 'Indicates that some or all conversions failed to insert.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#conversionsBatchInsertResponse".',
      }),
    ),
    status: Type.Optional(
      Type.Array(ConversionStatusSchema, {
        description:
          'The insert status of each conversion. Statuses are returned in the same order that conversions are inserted.',
      }),
    ),
  },
  { ref: 'ConversionsBatchInsertResponse', description: 'Insert Conversions Response.' },
)

export type ConversionsBatchInsertResponse = Static<typeof ConversionsBatchInsertResponseSchema>

export const ConversionsBatchUpdateRequestSchema = Type.Object(
  {
    conversions: Type.Optional(
      Type.Array(ConversionSchema, { description: 'The set of conversions to update.' }),
    ),
    encryptionInfo: Type.Optional(EncryptionInfoSchema),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#conversionsBatchUpdateRequest".',
      }),
    ),
  },
  { ref: 'ConversionsBatchUpdateRequest', description: 'Update Conversions Request.' },
)

export type ConversionsBatchUpdateRequest = Static<typeof ConversionsBatchUpdateRequestSchema>

export const ConversionsBatchUpdateResponseSchema = Type.Object(
  {
    hasFailures: Type.Optional(
      Type.Boolean({ description: 'Indicates that some or all conversions failed to update.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#conversionsBatchUpdateResponse".',
      }),
    ),
    status: Type.Optional(
      Type.Array(ConversionStatusSchema, {
        description:
          'The update status of each conversion. Statuses are returned in the same order that conversions are updated.',
      }),
    ),
  },
  { ref: 'ConversionsBatchUpdateResponse', description: 'Update Conversions Response.' },
)

export type ConversionsBatchUpdateResponse = Static<typeof ConversionsBatchUpdateResponseSchema>

export const CountriesListResponseSchema = Type.Object(
  {
    countries: Type.Optional(Type.Array(CountrySchema, { description: 'Country collection.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#countriesListResponse".',
      }),
    ),
  },
  { ref: 'CountriesListResponse', description: 'Country List Response' },
)

export type CountriesListResponse = Static<typeof CountriesListResponseSchema>

export const TargetWindowSchema = Type.Object(
  {
    customHtml: Type.Optional(Type.String({ description: 'User-entered value.' })),
    targetWindowOption: Type.Optional(
      Type.Union(
        [Type.Literal('NEW_WINDOW'), Type.Literal('CURRENT_WINDOW'), Type.Literal('CUSTOM')],
        {
          description:
            'Type of browser window for which the backup image of the flash creative can be displayed.',
        },
      ),
    ),
  },
  { ref: 'TargetWindow', description: 'Target Window.' },
)

export type TargetWindow = Static<typeof TargetWindowSchema>

export const OffsetPositionSchema = Type.Object(
  {
    left: Type.Optional(
      Type.Integer({ description: 'Offset distance from left side of an asset or a window.' }),
    ),
    top: Type.Optional(
      Type.Integer({ description: 'Offset distance from top side of an asset or a window.' }),
    ),
  },
  { ref: 'OffsetPosition', description: 'Offset Position.' },
)

export type OffsetPosition = Static<typeof OffsetPositionSchema>

export const PopupWindowPropertiesSchema = Type.Object(
  {
    dimension: Type.Optional(SizeSchema),
    offset: Type.Optional(OffsetPositionSchema),
    positionType: Type.Optional(
      Type.Union([Type.Literal('CENTER'), Type.Literal('COORDINATES')], {
        description: 'Popup window position either centered or at specific coordinate.',
      }),
    ),
    showAddressBar: Type.Optional(
      Type.Boolean({ description: 'Whether to display the browser address bar.' }),
    ),
    showMenuBar: Type.Optional(
      Type.Boolean({ description: 'Whether to display the browser menu bar.' }),
    ),
    showScrollBar: Type.Optional(
      Type.Boolean({ description: 'Whether to display the browser scroll bar.' }),
    ),
    showStatusBar: Type.Optional(
      Type.Boolean({ description: 'Whether to display the browser status bar.' }),
    ),
    showToolBar: Type.Optional(
      Type.Boolean({ description: 'Whether to display the browser tool bar.' }),
    ),
    title: Type.Optional(Type.String({ description: 'Title of popup window.' })),
  },
  { ref: 'PopupWindowProperties', description: 'Popup Window Properties.' },
)

export type PopupWindowProperties = Static<typeof PopupWindowPropertiesSchema>

export const CreativeCustomEventSchema = Type.Object(
  {
    advertiserCustomEventId: Type.Optional(
      Type.String({
        description:
          'Unique ID of this event used by Reporting and Data Transfer. This is a read-only field.',
      }),
    ),
    advertiserCustomEventName: Type.Optional(
      Type.String({ description: 'User-entered name for the event.' }),
    ),
    advertiserCustomEventType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ADVERTISER_EVENT_TIMER'),
          Type.Literal('ADVERTISER_EVENT_EXIT'),
          Type.Literal('ADVERTISER_EVENT_COUNTER'),
        ],
        { description: 'Type of the event. This is a read-only field.' },
      ),
    ),
    artworkLabel: Type.Optional(
      Type.String({
        description:
          'Artwork label column, used to link events in Campaign Manager back to events in Studio. This is a required field and should not be modified after insertion.',
      }),
    ),
    artworkType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ARTWORK_TYPE_FLASH'),
          Type.Literal('ARTWORK_TYPE_HTML5'),
          Type.Literal('ARTWORK_TYPE_MIXED'),
          Type.Literal('ARTWORK_TYPE_IMAGE'),
        ],
        { description: 'Artwork type used by the creative.This is a read-only field.' },
      ),
    ),
    exitClickThroughUrl: Type.Optional(CreativeClickThroughUrlSchema),
    id: Type.Optional(
      Type.String({
        description:
          'ID of this event. This is a required field and should not be modified after insertion.',
      }),
    ),
    popupWindowProperties: Type.Optional(PopupWindowPropertiesSchema),
    targetType: Type.Optional(
      Type.Union(
        [
          Type.Literal('TARGET_BLANK'),
          Type.Literal('TARGET_TOP'),
          Type.Literal('TARGET_SELF'),
          Type.Literal('TARGET_PARENT'),
          Type.Literal('TARGET_POPUP'),
        ],
        { description: 'Target type used by the event.' },
      ),
    ),
    videoReportingId: Type.Optional(
      Type.String({
        description:
          'Video reporting ID, used to differentiate multiple videos in a single creative. This is a read-only field.',
      }),
    ),
  },
  { ref: 'CreativeCustomEvent', description: 'Creative Custom Event.' },
)

export type CreativeCustomEvent = Static<typeof CreativeCustomEventSchema>

export const RuleSchema = Type.Object(
  {
    assetId: Type.Optional(
      Type.String({
        description:
          'A creativeAssets[].id. This should refer to one of the parent assets in this creative. This is a required field.',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'A user-friendly name for this rule. This is a required field.' }),
    ),
    targetingTemplateId: Type.Optional(
      Type.String({
        description:
          'A targeting template ID. The targeting from the targeting template will be used to determine whether this asset should be served. This is a required field.',
      }),
    ),
  },
  {
    ref: 'Rule',
    description:
      'A rule associates an asset with a targeting template for asset-level targeting. Applicable to INSTREAM_VIDEO creatives.',
  },
)

export type Rule = Static<typeof RuleSchema>

export const CreativeAssetSelectionSchema = Type.Object(
  {
    defaultAssetId: Type.Optional(
      Type.String({
        description:
          'A creativeAssets[].id. This should refer to one of the parent assets in this creative, and will be served if none of the rules match. This is a required field.',
      }),
    ),
    rules: Type.Optional(
      Type.Array(RuleSchema, {
        description:
          'Rules determine which asset will be served to a viewer. Rules will be evaluated in the order in which they are stored in this list. This list must contain at least one rule. Applicable to INSTREAM_VIDEO creatives.',
      }),
    ),
  },
  {
    ref: 'CreativeAssetSelection',
    description:
      'Encapsulates the list of rules for asset selection and a default asset in case none of the rules match. Applicable to INSTREAM_VIDEO creatives.',
  },
)

export type CreativeAssetSelection = Static<typeof CreativeAssetSelectionSchema>

export const CreativeAssetIdSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Name of the creative asset. This is a required field while inserting an asset. After insertion, this assetIdentifier is used to identify the uploaded asset. Characters in the name must be alphanumeric or one of the following: ".-_ ". Spaces are allowed.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('IMAGE'),
          Type.Literal('FLASH'),
          Type.Literal('VIDEO'),
          Type.Literal('HTML'),
          Type.Literal('HTML_IMAGE'),
          Type.Literal('AUDIO'),
        ],
        {
          description:
            'Type of asset to upload. This is a required field. FLASH and IMAGE are no longer supported for new uploads. All image assets should use HTML_IMAGE.',
        },
      ),
    ),
  },
  { ref: 'CreativeAssetId', description: 'Creative Asset ID.' },
)

export type CreativeAssetId = Static<typeof CreativeAssetIdSchema>

export const CreativeAssetSchema = Type.Object(
  {
    actionScript3: Type.Optional(
      Type.Boolean({
        description:
          'Whether ActionScript3 is enabled for the flash asset. This is a read-only field. Applicable to the following creative type: FLASH_INPAGE. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
      }),
    ),
    active: Type.Optional(
      Type.Boolean({
        description:
          'Whether the video or audio asset is active. This is a read-only field for VPAID_NON_LINEAR_VIDEO assets. Applicable to the following creative types: INSTREAM_AUDIO, INSTREAM_VIDEO and all VPAID.',
      }),
    ),
    additionalSizes: Type.Optional(
      Type.Array(SizeSchema, {
        description:
          'Additional sizes associated with this creative asset. HTML5 asset generated by compatible software such as GWD will be able to support more sizes this creative asset can render.',
      }),
    ),
    alignment: Type.Optional(
      Type.Union(
        [
          Type.Literal('ALIGNMENT_TOP'),
          Type.Literal('ALIGNMENT_RIGHT'),
          Type.Literal('ALIGNMENT_BOTTOM'),
          Type.Literal('ALIGNMENT_LEFT'),
        ],
        {
          description:
            'Possible alignments for an asset. This is a read-only field. Applicable to the following creative types: RICH_MEDIA_DISPLAY_MULTI_FLOATING_INTERSTITIAL .',
        },
      ),
    ),
    artworkType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ARTWORK_TYPE_FLASH'),
          Type.Literal('ARTWORK_TYPE_HTML5'),
          Type.Literal('ARTWORK_TYPE_MIXED'),
          Type.Literal('ARTWORK_TYPE_IMAGE'),
        ],
        {
          description:
            'Artwork type of rich media creative. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA.',
        },
      ),
    ),
    assetIdentifier: Type.Optional(CreativeAssetIdSchema),
    audioBitRate: Type.Optional(
      Type.Integer({
        description:
          'Audio stream bit rate in kbps. This is a read-only field. Applicable to the following creative types: INSTREAM_AUDIO, INSTREAM_VIDEO and all VPAID.',
      }),
    ),
    audioSampleRate: Type.Optional(
      Type.Integer({
        description:
          'Audio sample bit rate in hertz. This is a read-only field. Applicable to the following creative types: INSTREAM_AUDIO, INSTREAM_VIDEO and all VPAID.',
      }),
    ),
    backupImageExit: Type.Optional(CreativeCustomEventSchema),
    bitRate: Type.Optional(
      Type.Integer({
        description:
          'Detected bit-rate for audio or video asset. This is a read-only field. Applicable to the following creative types: INSTREAM_AUDIO, INSTREAM_VIDEO and all VPAID.',
      }),
    ),
    childAssetType: Type.Optional(
      Type.Union(
        [
          Type.Literal('CHILD_ASSET_TYPE_FLASH'),
          Type.Literal('CHILD_ASSET_TYPE_VIDEO'),
          Type.Literal('CHILD_ASSET_TYPE_IMAGE'),
          Type.Literal('CHILD_ASSET_TYPE_DATA'),
        ],
        {
          description:
            'Rich media child asset type. This is a read-only field. Applicable to the following creative types: all VPAID.',
        },
      ),
    ),
    collapsedSize: Type.Optional(SizeSchema),
    companionCreativeIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of companion creatives assigned to an in-stream video creative asset. Acceptable values include IDs of existing flash and image creatives. Applicable to INSTREAM_VIDEO creative type with dynamicAssetSelection set to true.',
      }),
    ),
    customStartTimeValue: Type.Optional(
      Type.Integer({
        description:
          'Custom start time in seconds for making the asset visible. Applicable to the following creative types: all RICH_MEDIA. Value must be greater than or equal to 0.',
      }),
    ),
    detectedFeatures: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('CSS_FONT_FACE'),
          Type.Literal('CSS_BACKGROUND_SIZE'),
          Type.Literal('CSS_BORDER_IMAGE'),
          Type.Literal('CSS_BORDER_RADIUS'),
          Type.Literal('CSS_BOX_SHADOW'),
          Type.Literal('CSS_FLEX_BOX'),
          Type.Literal('CSS_HSLA'),
          Type.Literal('CSS_MULTIPLE_BGS'),
          Type.Literal('CSS_OPACITY'),
          Type.Literal('CSS_RGBA'),
          Type.Literal('CSS_TEXT_SHADOW'),
          Type.Literal('CSS_ANIMATIONS'),
          Type.Literal('CSS_COLUMNS'),
          Type.Literal('CSS_GENERATED_CONTENT'),
          Type.Literal('CSS_GRADIENTS'),
          Type.Literal('CSS_REFLECTIONS'),
          Type.Literal('CSS_TRANSFORMS'),
          Type.Literal('CSS_TRANSFORMS3D'),
          Type.Literal('CSS_TRANSITIONS'),
          Type.Literal('APPLICATION_CACHE'),
          Type.Literal('CANVAS'),
          Type.Literal('CANVAS_TEXT'),
          Type.Literal('DRAG_AND_DROP'),
          Type.Literal('HASH_CHANGE'),
          Type.Literal('HISTORY'),
          Type.Literal('AUDIO'),
          Type.Literal('VIDEO'),
          Type.Literal('INDEXED_DB'),
          Type.Literal('INPUT_ATTR_AUTOCOMPLETE'),
          Type.Literal('INPUT_ATTR_AUTOFOCUS'),
          Type.Literal('INPUT_ATTR_LIST'),
          Type.Literal('INPUT_ATTR_PLACEHOLDER'),
          Type.Literal('INPUT_ATTR_MAX'),
          Type.Literal('INPUT_ATTR_MIN'),
          Type.Literal('INPUT_ATTR_MULTIPLE'),
          Type.Literal('INPUT_ATTR_PATTERN'),
          Type.Literal('INPUT_ATTR_REQUIRED'),
          Type.Literal('INPUT_ATTR_STEP'),
          Type.Literal('INPUT_TYPE_SEARCH'),
          Type.Literal('INPUT_TYPE_TEL'),
          Type.Literal('INPUT_TYPE_URL'),
          Type.Literal('INPUT_TYPE_EMAIL'),
          Type.Literal('INPUT_TYPE_DATETIME'),
          Type.Literal('INPUT_TYPE_DATE'),
          Type.Literal('INPUT_TYPE_MONTH'),
          Type.Literal('INPUT_TYPE_WEEK'),
          Type.Literal('INPUT_TYPE_TIME'),
          Type.Literal('INPUT_TYPE_DATETIME_LOCAL'),
          Type.Literal('INPUT_TYPE_NUMBER'),
          Type.Literal('INPUT_TYPE_RANGE'),
          Type.Literal('INPUT_TYPE_COLOR'),
          Type.Literal('LOCAL_STORAGE'),
          Type.Literal('POST_MESSAGE'),
          Type.Literal('SESSION_STORAGE'),
          Type.Literal('WEB_SOCKETS'),
          Type.Literal('WEB_SQL_DATABASE'),
          Type.Literal('WEB_WORKERS'),
          Type.Literal('GEO_LOCATION'),
          Type.Literal('INLINE_SVG'),
          Type.Literal('SMIL'),
          Type.Literal('SVG_HREF'),
          Type.Literal('SVG_CLIP_PATHS'),
          Type.Literal('TOUCH'),
          Type.Literal('WEBGL'),
          Type.Literal('SVG_FILTERS'),
          Type.Literal('SVG_FE_IMAGE'),
        ]),
        {
          description:
            'List of feature dependencies for the creative asset that are detected by Campaign Manager. Feature dependencies are features that a browser must be able to support in order to render your HTML5 creative correctly. This is a read-only, auto-generated field. Applicable to the following creative types: HTML5_BANNER. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
        },
      ),
    ),
    displayType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ASSET_DISPLAY_TYPE_INPAGE'),
          Type.Literal('ASSET_DISPLAY_TYPE_FLOATING'),
          Type.Literal('ASSET_DISPLAY_TYPE_OVERLAY'),
          Type.Literal('ASSET_DISPLAY_TYPE_EXPANDING'),
          Type.Literal('ASSET_DISPLAY_TYPE_FLASH_IN_FLASH'),
          Type.Literal('ASSET_DISPLAY_TYPE_FLASH_IN_FLASH_EXPANDING'),
          Type.Literal('ASSET_DISPLAY_TYPE_PEEL_DOWN'),
          Type.Literal('ASSET_DISPLAY_TYPE_VPAID_LINEAR'),
          Type.Literal('ASSET_DISPLAY_TYPE_VPAID_NON_LINEAR'),
          Type.Literal('ASSET_DISPLAY_TYPE_BACKDROP'),
        ],
        {
          description:
            'Type of rich media asset. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA.',
        },
      ),
    ),
    duration: Type.Optional(
      Type.Integer({
        description:
          'Duration in seconds for which an asset will be displayed. Applicable to the following creative types: INSTREAM_AUDIO, INSTREAM_VIDEO and VPAID_LINEAR_VIDEO. Value must be greater than or equal to 1.',
      }),
    ),
    durationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ASSET_DURATION_TYPE_AUTO'),
          Type.Literal('ASSET_DURATION_TYPE_NONE'),
          Type.Literal('ASSET_DURATION_TYPE_CUSTOM'),
        ],
        {
          description:
            'Duration type for which an asset will be displayed. Applicable to the following creative types: all RICH_MEDIA.',
        },
      ),
    ),
    expandedDimension: Type.Optional(SizeSchema),
    fileSize: Type.Optional(
      Type.String({
        description:
          'File size associated with this creative asset. This is a read-only field. Applicable to all but the following creative types: all REDIRECT and TRACKING_TEXT.',
      }),
    ),
    flashVersion: Type.Optional(
      Type.Integer({
        description:
          'Flash version of the asset. This is a read-only field. Applicable to the following creative types: FLASH_INPAGE, all RICH_MEDIA, and all VPAID. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
      }),
    ),
    frameRate: Type.Optional(
      Type.Number({
        description:
          'Video frame rate for video asset in frames per second. This is a read-only field. Applicable to the following creative types: INSTREAM_VIDEO and all VPAID.',
      }),
    ),
    hideFlashObjects: Type.Optional(
      Type.Boolean({
        description:
          'Whether to hide Flash objects flag for an asset. Applicable to the following creative types: all RICH_MEDIA.',
      }),
    ),
    hideSelectionBoxes: Type.Optional(
      Type.Boolean({
        description:
          'Whether to hide selection boxes flag for an asset. Applicable to the following creative types: all RICH_MEDIA.',
      }),
    ),
    horizontallyLocked: Type.Optional(
      Type.Boolean({
        description:
          'Whether the asset is horizontally locked. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Numeric ID of this creative asset. This is a required field and should not be modified. Applicable to all but the following creative types: all REDIRECT and TRACKING_TEXT.',
      }),
    ),
    idDimensionValue: Type.Optional(DimensionValueSchema),
    mediaDuration: Type.Optional(
      Type.Number({
        description:
          'Detected duration for audio or video asset. This is a read-only field. Applicable to the following creative types: INSTREAM_AUDIO, INSTREAM_VIDEO and all VPAID.',
      }),
    ),
    mimeType: Type.Optional(
      Type.String({
        description:
          'Detected MIME type for audio or video asset. This is a read-only field. Applicable to the following creative types: INSTREAM_AUDIO, INSTREAM_VIDEO and all VPAID.',
      }),
    ),
    offset: Type.Optional(OffsetPositionSchema),
    orientation: Type.Optional(
      Type.Union([Type.Literal('LANDSCAPE'), Type.Literal('PORTRAIT'), Type.Literal('SQUARE')], {
        description: 'Orientation of video asset. This is a read-only, auto-generated field.',
      }),
    ),
    originalBackup: Type.Optional(
      Type.Boolean({
        description:
          'Whether the backup asset is original or changed by the user in Campaign Manager. Applicable to the following creative types: all RICH_MEDIA.',
      }),
    ),
    politeLoad: Type.Optional(
      Type.Boolean({ description: 'Whether this asset is used as a polite load asset.' }),
    ),
    position: Type.Optional(OffsetPositionSchema),
    positionLeftUnit: Type.Optional(
      Type.Union(
        [
          Type.Literal('OFFSET_UNIT_PIXEL'),
          Type.Literal('OFFSET_UNIT_PERCENT'),
          Type.Literal('OFFSET_UNIT_PIXEL_FROM_CENTER'),
        ],
        {
          description:
            'Offset left unit for an asset. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA.',
        },
      ),
    ),
    positionTopUnit: Type.Optional(
      Type.Union(
        [
          Type.Literal('OFFSET_UNIT_PIXEL'),
          Type.Literal('OFFSET_UNIT_PERCENT'),
          Type.Literal('OFFSET_UNIT_PIXEL_FROM_CENTER'),
        ],
        {
          description:
            'Offset top unit for an asset. This is a read-only field if the asset displayType is ASSET_DISPLAY_TYPE_OVERLAY. Applicable to the following creative types: all RICH_MEDIA.',
        },
      ),
    ),
    progressiveServingUrl: Type.Optional(
      Type.String({
        description:
          'Progressive URL for video asset. This is a read-only field. Applicable to the following creative types: INSTREAM_VIDEO and all VPAID.',
      }),
    ),
    pushdown: Type.Optional(
      Type.Boolean({
        description:
          'Whether the asset pushes down other content. Applicable to the following creative types: all RICH_MEDIA. Additionally, only applicable when the asset offsets are 0, the collapsedSize.width matches size.width, and the collapsedSize.height is less than size.height.',
      }),
    ),
    pushdownDuration: Type.Optional(
      Type.Number({
        description:
          'Pushdown duration in seconds for an asset. Applicable to the following creative types: all RICH_MEDIA.Additionally, only applicable when the asset pushdown field is true, the offsets are 0, the collapsedSize.width matches size.width, and the collapsedSize.height is less than size.height. Acceptable values are 0 to 9.99, inclusive.',
      }),
    ),
    role: Type.Optional(
      Type.Union(
        [
          Type.Literal('PRIMARY'),
          Type.Literal('BACKUP_IMAGE'),
          Type.Literal('ADDITIONAL_IMAGE'),
          Type.Literal('ADDITIONAL_FLASH'),
          Type.Literal('PARENT_VIDEO'),
          Type.Literal('TRANSCODED_VIDEO'),
          Type.Literal('OTHER'),
          Type.Literal('ALTERNATE_VIDEO'),
          Type.Literal('PARENT_AUDIO'),
          Type.Literal('TRANSCODED_AUDIO'),
        ],
        {
          description:
            'Role of the asset in relation to creative. Applicable to all but the following creative types: all REDIRECT and TRACKING_TEXT. This is a required field. PRIMARY applies to DISPLAY, FLASH_INPAGE, HTML5_BANNER, IMAGE, DISPLAY_IMAGE_GALLERY, all RICH_MEDIA (which may contain multiple primary assets), and all VPAID creatives. BACKUP_IMAGE applies to FLASH_INPAGE, HTML5_BANNER, all RICH_MEDIA, and all VPAID creatives. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE. ADDITIONAL_IMAGE and ADDITIONAL_FLASH apply to FLASH_INPAGE creatives. OTHER refers to assets from sources other than Campaign Manager, such as Studio uploaded assets, applicable to all RICH_MEDIA and all VPAID creatives. PARENT_VIDEO refers to videos uploaded by the user in Campaign Manager and is applicable to INSTREAM_VIDEO and VPAID_LINEAR_VIDEO creatives. TRANSCODED_VIDEO refers to videos transcoded by Campaign Manager from PARENT_VIDEO assets and is applicable to INSTREAM_VIDEO and VPAID_LINEAR_VIDEO creatives. ALTERNATE_VIDEO refers to the Campaign Manager representation of child asset videos from Studio, and is applicable to VPAID_LINEAR_VIDEO creatives. These cannot be added or removed within Campaign Manager. For VPAID_LINEAR_VIDEO creatives, PARENT_VIDEO, TRANSCODED_VIDEO and ALTERNATE_VIDEO assets that are marked active serve as backup in case the VPAID creative cannot be served. Only PARENT_VIDEO assets can be added or removed for an INSTREAM_VIDEO or VPAID_LINEAR_VIDEO creative. PARENT_AUDIO refers to audios uploaded by the user in Campaign Manager and is applicable to INSTREAM_AUDIO creatives. TRANSCODED_AUDIO refers to audios transcoded by Campaign Manager from PARENT_AUDIO assets and is applicable to INSTREAM_AUDIO creatives. ',
        },
      ),
    ),
    size: Type.Optional(SizeSchema),
    sslCompliant: Type.Optional(
      Type.Boolean({
        description:
          'Whether the asset is SSL-compliant. This is a read-only field. Applicable to all but the following creative types: all REDIRECT and TRACKING_TEXT.',
      }),
    ),
    startTimeType: Type.Optional(
      Type.Union(
        [Type.Literal('ASSET_START_TIME_TYPE_NONE'), Type.Literal('ASSET_START_TIME_TYPE_CUSTOM')],
        {
          description:
            'Initial wait time type before making the asset visible. Applicable to the following creative types: all RICH_MEDIA.',
        },
      ),
    ),
    streamingServingUrl: Type.Optional(
      Type.String({
        description:
          'Streaming URL for video asset. This is a read-only field. Applicable to the following creative types: INSTREAM_VIDEO and all VPAID.',
      }),
    ),
    transparency: Type.Optional(
      Type.Boolean({
        description:
          'Whether the asset is transparent. Applicable to the following creative types: all RICH_MEDIA. Additionally, only applicable to HTML5 assets.',
      }),
    ),
    verticallyLocked: Type.Optional(
      Type.Boolean({
        description:
          'Whether the asset is vertically locked. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA.',
      }),
    ),
    windowMode: Type.Optional(
      Type.Union([Type.Literal('OPAQUE'), Type.Literal('WINDOW'), Type.Literal('TRANSPARENT')], {
        description:
          'Window mode options for flash assets. Applicable to the following creative types: FLASH_INPAGE, RICH_MEDIA_DISPLAY_EXPANDING, RICH_MEDIA_IM_EXPAND, RICH_MEDIA_DISPLAY_BANNER, and RICH_MEDIA_INPAGE_FLOATING.',
      }),
    ),
    zIndex: Type.Optional(
      Type.Integer({
        description:
          'zIndex value of an asset. Applicable to the following creative types: all RICH_MEDIA.Additionally, only applicable to assets whose displayType is NOT one of the following types: ASSET_DISPLAY_TYPE_INPAGE or ASSET_DISPLAY_TYPE_OVERLAY. Acceptable values are -999999999 to 999999999, inclusive.',
      }),
    ),
    zipFilename: Type.Optional(
      Type.String({
        description:
          'File name of zip file. This is a read-only field. Applicable to the following creative types: HTML5_BANNER.',
      }),
    ),
    zipFilesize: Type.Optional(
      Type.String({
        description:
          'Size of zip file. This is a read-only field. Applicable to the following creative types: HTML5_BANNER.',
      }),
    ),
  },
  { ref: 'CreativeAsset', description: 'Creative Asset.' },
)

export type CreativeAsset = Static<typeof CreativeAssetSchema>

export const CreativeFieldAssignmentSchema = Type.Object(
  {
    creativeFieldId: Type.Optional(Type.String({ description: 'ID of the creative field.' })),
    creativeFieldValueId: Type.Optional(
      Type.String({ description: 'ID of the creative field value.' }),
    ),
  },
  { ref: 'CreativeFieldAssignment', description: 'Creative Field Assignment.' },
)

export type CreativeFieldAssignment = Static<typeof CreativeFieldAssignmentSchema>

export const FsCommandSchema = Type.Object(
  {
    left: Type.Optional(
      Type.Integer({
        description:
          'Distance from the left of the browser.Applicable when positionOption is DISTANCE_FROM_TOP_LEFT_CORNER.',
      }),
    ),
    positionOption: Type.Optional(
      Type.Union([Type.Literal('CENTERED'), Type.Literal('DISTANCE_FROM_TOP_LEFT_CORNER')], {
        description: 'Position in the browser where the window will open.',
      }),
    ),
    top: Type.Optional(
      Type.Integer({
        description:
          'Distance from the top of the browser. Applicable when positionOption is DISTANCE_FROM_TOP_LEFT_CORNER.',
      }),
    ),
    windowHeight: Type.Optional(Type.Integer({ description: 'Height of the window.' })),
    windowWidth: Type.Optional(Type.Integer({ description: 'Width of the window.' })),
  },
  { ref: 'FsCommand', description: 'FsCommand.' },
)

export type FsCommand = Static<typeof FsCommandSchema>

export const ObaIconSchema = Type.Object(
  {
    iconClickThroughUrl: Type.Optional(
      Type.String({ description: 'URL to redirect to when an OBA icon is clicked.' }),
    ),
    iconClickTrackingUrl: Type.Optional(
      Type.String({ description: 'URL to track click when an OBA icon is clicked.' }),
    ),
    iconViewTrackingUrl: Type.Optional(
      Type.String({ description: 'URL to track view when an OBA icon is clicked.' }),
    ),
    program: Type.Optional(
      Type.String({
        description:
          'Identifies the industry initiative that the icon supports. For example, AdChoices.',
      }),
    ),
    resourceUrl: Type.Optional(
      Type.String({
        description:
          'OBA icon resource URL. Campaign Manager only supports image and JavaScript icons. Learn more',
      }),
    ),
    size: Type.Optional(SizeSchema),
    xPosition: Type.Optional(
      Type.String({
        description: 'OBA icon x coordinate position. Accepted values are left or right.',
      }),
    ),
    yPosition: Type.Optional(
      Type.String({
        description: 'OBA icon y coordinate position. Accepted values are top or bottom.',
      }),
    ),
  },
  { ref: 'ObaIcon', description: 'Online Behavioral Advertiser icon.' },
)

export type ObaIcon = Static<typeof ObaIconSchema>

export const VideoOffsetSchema = Type.Object(
  {
    offsetPercentage: Type.Optional(
      Type.Integer({
        description:
          'Duration, as a percentage of video duration. Do not set when offsetSeconds is set. Acceptable values are 0 to 100, inclusive.',
      }),
    ),
    offsetSeconds: Type.Optional(
      Type.Integer({
        description:
          'Duration, in seconds. Do not set when offsetPercentage is set. Acceptable values are 0 to 86399, inclusive.',
      }),
    ),
  },
  { ref: 'VideoOffset', description: 'Video Offset' },
)

export type VideoOffset = Static<typeof VideoOffsetSchema>

export const ThirdPartyTrackingUrlSchema = Type.Object(
  {
    thirdPartyUrlType: Type.Optional(
      Type.Union(
        [
          Type.Literal('IMPRESSION'),
          Type.Literal('CLICK_TRACKING'),
          Type.Literal('VIDEO_START'),
          Type.Literal('VIDEO_FIRST_QUARTILE'),
          Type.Literal('VIDEO_MIDPOINT'),
          Type.Literal('VIDEO_THIRD_QUARTILE'),
          Type.Literal('VIDEO_COMPLETE'),
          Type.Literal('VIDEO_MUTE'),
          Type.Literal('VIDEO_PAUSE'),
          Type.Literal('VIDEO_REWIND'),
          Type.Literal('VIDEO_FULLSCREEN'),
          Type.Literal('VIDEO_STOP'),
          Type.Literal('VIDEO_CUSTOM'),
          Type.Literal('SURVEY'),
          Type.Literal('RICH_MEDIA_IMPRESSION'),
          Type.Literal('RICH_MEDIA_RM_IMPRESSION'),
          Type.Literal('RICH_MEDIA_BACKUP_IMPRESSION'),
          Type.Literal('VIDEO_SKIP'),
          Type.Literal('VIDEO_PROGRESS'),
        ],
        { description: 'Third-party URL type for in-stream video and in-stream audio creatives.' },
      ),
    ),
    url: Type.Optional(Type.String({ description: 'URL for the specified third-party URL type.' })),
  },
  { ref: 'ThirdPartyTrackingUrl', description: 'Third-party Tracking URL.' },
)

export type ThirdPartyTrackingUrl = Static<typeof ThirdPartyTrackingUrlSchema>

export const UniversalAdIdSchema = Type.Object(
  {
    registry: Type.Optional(
      Type.Union(
        [
          Type.Literal('OTHER'),
          Type.Literal('AD_ID_OFFICIAL'),
          Type.Literal('CLEARCAST'),
          Type.Literal('DCM'),
        ],
        { description: 'Registry used for the Ad ID value.' },
      ),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'ID value for this creative. Only alphanumeric characters and the following symbols are valid: "_/\\-". Maximum length is 64 characters. Read only when registry is DCM.',
      }),
    ),
  },
  {
    ref: 'UniversalAdId',
    description:
      'A Universal Ad ID as per the VAST 4.0 spec. Applicable to the following creative types: INSTREAM_AUDIO, INSTREAM_VIDEO and VPAID.',
  },
)

export type UniversalAdId = Static<typeof UniversalAdIdSchema>

export const CreativeSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({
        description:
          'Account ID of this creative. This field, if left unset, will be auto-generated for both insert and update operations. Applicable to all creative types.',
      }),
    ),
    active: Type.Optional(
      Type.Boolean({
        description: 'Whether the creative is active. Applicable to all creative types.',
      }),
    ),
    adParameters: Type.Optional(
      Type.String({
        description:
          'Ad parameters user for VPAID creative. This is a read-only field. Applicable to the following creative types: all VPAID.',
      }),
    ),
    adTagKeys: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Keywords for a Rich Media creative. Keywords let you customize the creative settings of a Rich Media ad running on your site without having to contact the advertiser. You can use keywords to dynamically change the look or functionality of a creative. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
      }),
    ),
    additionalSizes: Type.Optional(
      Type.Array(SizeSchema, {
        description:
          'Additional sizes associated with a responsive creative. When inserting or updating a creative either the size ID field or size width and height fields can be used. Applicable to DISPLAY creatives when the primary asset type is HTML_IMAGE.',
      }),
    ),
    advertiserId: Type.Optional(
      Type.String({
        description:
          'Advertiser ID of this creative. This is a required field. Applicable to all creative types.',
      }),
    ),
    allowScriptAccess: Type.Optional(
      Type.Boolean({
        description:
          'Whether script access is allowed for this creative. This is a read-only and deprecated field which will automatically be set to true on update. Applicable to the following creative types: FLASH_INPAGE.',
      }),
    ),
    archived: Type.Optional(
      Type.Boolean({
        description: 'Whether the creative is archived. Applicable to all creative types.',
      }),
    ),
    artworkType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ARTWORK_TYPE_FLASH'),
          Type.Literal('ARTWORK_TYPE_HTML5'),
          Type.Literal('ARTWORK_TYPE_MIXED'),
          Type.Literal('ARTWORK_TYPE_IMAGE'),
        ],
        {
          description:
            'Type of artwork used for the creative. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
        },
      ),
    ),
    authoringSource: Type.Optional(
      Type.Union(
        [
          Type.Literal('CREATIVE_AUTHORING_SOURCE_DCM'),
          Type.Literal('CREATIVE_AUTHORING_SOURCE_DBM'),
          Type.Literal('CREATIVE_AUTHORING_SOURCE_STUDIO'),
          Type.Literal('CREATIVE_AUTHORING_SOURCE_GWD'),
          Type.Literal('CREATIVE_AUTHORING_SOURCE_ACS'),
        ],
        {
          description:
            'Source application where creative was authored. Presently, only DBM authored creatives will have this field set. Applicable to all creative types.',
        },
      ),
    ),
    authoringTool: Type.Optional(
      Type.Union([Type.Literal('NINJA'), Type.Literal('SWIFFY')], {
        description:
          'Authoring tool for HTML5 banner creatives. This is a read-only field. Applicable to the following creative types: HTML5_BANNER.',
      }),
    ),
    autoAdvanceImages: Type.Optional(
      Type.Boolean({
        description:
          'Whether images are automatically advanced for image gallery creatives. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY.',
      }),
    ),
    backgroundColor: Type.Optional(
      Type.String({
        description:
          'The 6-character HTML color code, beginning with #, for the background of the window area where the Flash file is displayed. Default is white. Applicable to the following creative types: FLASH_INPAGE.',
      }),
    ),
    backupImageClickThroughUrl: Type.Optional(CreativeClickThroughUrlSchema),
    backupImageFeatures: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('CSS_FONT_FACE'),
          Type.Literal('CSS_BACKGROUND_SIZE'),
          Type.Literal('CSS_BORDER_IMAGE'),
          Type.Literal('CSS_BORDER_RADIUS'),
          Type.Literal('CSS_BOX_SHADOW'),
          Type.Literal('CSS_FLEX_BOX'),
          Type.Literal('CSS_HSLA'),
          Type.Literal('CSS_MULTIPLE_BGS'),
          Type.Literal('CSS_OPACITY'),
          Type.Literal('CSS_RGBA'),
          Type.Literal('CSS_TEXT_SHADOW'),
          Type.Literal('CSS_ANIMATIONS'),
          Type.Literal('CSS_COLUMNS'),
          Type.Literal('CSS_GENERATED_CONTENT'),
          Type.Literal('CSS_GRADIENTS'),
          Type.Literal('CSS_REFLECTIONS'),
          Type.Literal('CSS_TRANSFORMS'),
          Type.Literal('CSS_TRANSFORMS3D'),
          Type.Literal('CSS_TRANSITIONS'),
          Type.Literal('APPLICATION_CACHE'),
          Type.Literal('CANVAS'),
          Type.Literal('CANVAS_TEXT'),
          Type.Literal('DRAG_AND_DROP'),
          Type.Literal('HASH_CHANGE'),
          Type.Literal('HISTORY'),
          Type.Literal('AUDIO'),
          Type.Literal('VIDEO'),
          Type.Literal('INDEXED_DB'),
          Type.Literal('INPUT_ATTR_AUTOCOMPLETE'),
          Type.Literal('INPUT_ATTR_AUTOFOCUS'),
          Type.Literal('INPUT_ATTR_LIST'),
          Type.Literal('INPUT_ATTR_PLACEHOLDER'),
          Type.Literal('INPUT_ATTR_MAX'),
          Type.Literal('INPUT_ATTR_MIN'),
          Type.Literal('INPUT_ATTR_MULTIPLE'),
          Type.Literal('INPUT_ATTR_PATTERN'),
          Type.Literal('INPUT_ATTR_REQUIRED'),
          Type.Literal('INPUT_ATTR_STEP'),
          Type.Literal('INPUT_TYPE_SEARCH'),
          Type.Literal('INPUT_TYPE_TEL'),
          Type.Literal('INPUT_TYPE_URL'),
          Type.Literal('INPUT_TYPE_EMAIL'),
          Type.Literal('INPUT_TYPE_DATETIME'),
          Type.Literal('INPUT_TYPE_DATE'),
          Type.Literal('INPUT_TYPE_MONTH'),
          Type.Literal('INPUT_TYPE_WEEK'),
          Type.Literal('INPUT_TYPE_TIME'),
          Type.Literal('INPUT_TYPE_DATETIME_LOCAL'),
          Type.Literal('INPUT_TYPE_NUMBER'),
          Type.Literal('INPUT_TYPE_RANGE'),
          Type.Literal('INPUT_TYPE_COLOR'),
          Type.Literal('LOCAL_STORAGE'),
          Type.Literal('POST_MESSAGE'),
          Type.Literal('SESSION_STORAGE'),
          Type.Literal('WEB_SOCKETS'),
          Type.Literal('WEB_SQL_DATABASE'),
          Type.Literal('WEB_WORKERS'),
          Type.Literal('GEO_LOCATION'),
          Type.Literal('INLINE_SVG'),
          Type.Literal('SMIL'),
          Type.Literal('SVG_HREF'),
          Type.Literal('SVG_CLIP_PATHS'),
          Type.Literal('TOUCH'),
          Type.Literal('WEBGL'),
          Type.Literal('SVG_FILTERS'),
          Type.Literal('SVG_FE_IMAGE'),
        ]),
        {
          description:
            "List of feature dependencies that will cause a backup image to be served if the browser that serves the ad does not support them. Feature dependencies are features that a browser must be able to support in order to render your HTML5 creative asset correctly. This field is initially auto-generated to contain all features detected by Campaign Manager for all the assets of this creative and can then be modified by the client. To reset this field, copy over all the creativeAssets' detected features. Applicable to the following creative types: HTML5_BANNER. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.",
        },
      ),
    ),
    backupImageReportingLabel: Type.Optional(
      Type.String({
        description:
          'Reporting label used for HTML5 banner backup image. Applicable to the following creative types: DISPLAY when the primary asset type is not HTML_IMAGE.',
      }),
    ),
    backupImageTargetWindow: Type.Optional(TargetWindowSchema),
    clickTags: Type.Optional(
      Type.Array(ClickTagSchema, {
        description:
          'Click tags of the creative. For DISPLAY, FLASH_INPAGE, and HTML5_BANNER creatives, this is a subset of detected click tags for the assets associated with this creative. After creating a flash asset, detected click tags will be returned in the creativeAssetMetadata. When inserting the creative, populate the creative clickTags field using the creativeAssetMetadata.clickTags field. For DISPLAY_IMAGE_GALLERY creatives, there should be exactly one entry in this list for each image creative asset. A click tag is matched with a corresponding creative asset by matching the clickTag.name field with the creativeAsset.assetIdentifier.name field. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, FLASH_INPAGE, HTML5_BANNER. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
      }),
    ),
    commercialId: Type.Optional(
      Type.String({
        description:
          'Industry standard ID assigned to creative for reach and frequency. Applicable to INSTREAM_VIDEO_REDIRECT creatives.',
      }),
    ),
    companionCreatives: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of companion creatives assigned to an in-Stream video creative. Acceptable values include IDs of existing flash and image creatives. Applicable to the following creative types: all VPAID, all INSTREAM_AUDIO and all INSTREAM_VIDEO with dynamicAssetSelection set to false.',
      }),
    ),
    compatibility: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('DISPLAY'),
          Type.Literal('DISPLAY_INTERSTITIAL'),
          Type.Literal('APP'),
          Type.Literal('APP_INTERSTITIAL'),
          Type.Literal('IN_STREAM_VIDEO'),
          Type.Literal('IN_STREAM_AUDIO'),
        ]),
        {
          description:
            'Compatibilities associated with this creative. This is a read-only field. DISPLAY and DISPLAY_INTERSTITIAL refer to rendering either on desktop or on mobile devices or in mobile apps for regular or interstitial ads, respectively. APP and APP_INTERSTITIAL are for rendering in mobile apps. Only pre-existing creatives may have these compatibilities since new creatives will either be assigned DISPLAY or DISPLAY_INTERSTITIAL instead. IN_STREAM_VIDEO refers to rendering in in-stream video ads developed with the VAST standard. IN_STREAM_AUDIO refers to rendering in in-stream audio ads developed with the VAST standard. Applicable to all creative types. Acceptable values are: - "APP" - "APP_INTERSTITIAL" - "IN_STREAM_VIDEO" - "IN_STREAM_AUDIO" - "DISPLAY" - "DISPLAY_INTERSTITIAL" ',
        },
      ),
    ),
    convertFlashToHtml5: Type.Optional(
      Type.Boolean({
        description:
          "Whether Flash assets associated with the creative need to be automatically converted to HTML5. This flag is enabled by default and users can choose to disable it if they don't want the system to generate and use HTML5 asset for this creative. Applicable to the following creative type: FLASH_INPAGE. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.",
      }),
    ),
    counterCustomEvents: Type.Optional(
      Type.Array(CreativeCustomEventSchema, {
        description:
          'List of counter events configured for the creative. For DISPLAY_IMAGE_GALLERY creatives, these are read-only and auto-generated from clickTags. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, all RICH_MEDIA, and all VPAID.',
      }),
    ),
    creativeAssetSelection: Type.Optional(CreativeAssetSelectionSchema),
    creativeAssets: Type.Optional(
      Type.Array(CreativeAssetSchema, {
        description:
          'Assets associated with a creative. Applicable to all but the following creative types: INTERNAL_REDIRECT, INTERSTITIAL_INTERNAL_REDIRECT, and REDIRECT',
      }),
    ),
    creativeFieldAssignments: Type.Optional(
      Type.Array(CreativeFieldAssignmentSchema, {
        description:
          'Creative field assignments for this creative. Applicable to all creative types.',
      }),
    ),
    customKeyValues: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Custom key-values for a Rich Media creative. Key-values let you customize the creative settings of a Rich Media ad running on your site without having to contact the advertiser. You can use key-values to dynamically change the look or functionality of a creative. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
      }),
    ),
    dynamicAssetSelection: Type.Optional(
      Type.Boolean({
        description:
          'Set this to true to enable the use of rules to target individual assets in this creative. When set to true creativeAssetSelection must be set. This also controls asset-level companions. When this is true, companion creatives should be assigned to creative assets. Learn more. Applicable to INSTREAM_VIDEO creatives.',
      }),
    ),
    exitCustomEvents: Type.Optional(
      Type.Array(CreativeCustomEventSchema, {
        description:
          'List of exit events configured for the creative. For DISPLAY and DISPLAY_IMAGE_GALLERY creatives, these are read-only and auto-generated from clickTags, For DISPLAY, an event is also created from the backupImageReportingLabel. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, all RICH_MEDIA, and all VPAID. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
      }),
    ),
    fsCommand: Type.Optional(FsCommandSchema),
    htmlCode: Type.Optional(
      Type.String({
        description:
          'HTML code for the creative. This is a required field when applicable. This field is ignored if htmlCodeLocked is true. Applicable to the following creative types: all CUSTOM, FLASH_INPAGE, and HTML5_BANNER, and all RICH_MEDIA.',
      }),
    ),
    htmlCodeLocked: Type.Optional(
      Type.Boolean({
        description:
          'Whether HTML code is generated by Campaign Manager or manually entered. Set to true to ignore changes to htmlCode. Applicable to the following creative types: FLASH_INPAGE and HTML5_BANNER.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'ID of this creative. This is a read-only, auto-generated field. Applicable to all creative types.',
      }),
    ),
    idDimensionValue: Type.Optional(DimensionValueSchema),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creative".',
      }),
    ),
    lastModifiedInfo: Type.Optional(LastModifiedInfoSchema),
    latestTraffickedCreativeId: Type.Optional(
      Type.String({
        description:
          'Latest Studio trafficked creative ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
      }),
    ),
    mediaDescription: Type.Optional(
      Type.String({
        description:
          'Description of the audio or video ad. Applicable to the following creative types: all INSTREAM_VIDEO, INSTREAM_AUDIO, and all VPAID.',
      }),
    ),
    mediaDuration: Type.Optional(
      Type.Number({
        description:
          'Creative audio or video duration in seconds. This is a read-only field. Applicable to the following creative types: INSTREAM_VIDEO, INSTREAM_AUDIO, all RICH_MEDIA, and all VPAID.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of the creative. This is a required field and must be less than 256 characters long. Applicable to all creative types.',
      }),
    ),
    obaIcon: Type.Optional(ObaIconSchema),
    overrideCss: Type.Optional(
      Type.String({
        description:
          'Override CSS value for rich media creatives. Applicable to the following creative types: all RICH_MEDIA.',
      }),
    ),
    progressOffset: Type.Optional(VideoOffsetSchema),
    redirectUrl: Type.Optional(
      Type.String({
        description:
          'URL of hosted image or hosted video or another ad tag. For INSTREAM_VIDEO_REDIRECT creatives this is the in-stream video redirect URL. The standard for a VAST (Video Ad Serving Template) ad response allows for a redirect link to another VAST 2.0 or 3.0 call. This is a required field when applicable. Applicable to the following creative types: DISPLAY_REDIRECT, INTERNAL_REDIRECT, INTERSTITIAL_INTERNAL_REDIRECT, and INSTREAM_VIDEO_REDIRECT',
      }),
    ),
    renderingId: Type.Optional(
      Type.String({
        description:
          'ID of current rendering version. This is a read-only field. Applicable to all creative types.',
      }),
    ),
    renderingIdDimensionValue: Type.Optional(DimensionValueSchema),
    requiredFlashPluginVersion: Type.Optional(
      Type.String({
        description:
          'The minimum required Flash plugin version for this creative. For example, 11.2.202.235. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
      }),
    ),
    requiredFlashVersion: Type.Optional(
      Type.Integer({
        description:
          'The internal Flash version for this creative as calculated by Studio. This is a read-only field. Applicable to the following creative types: FLASH_INPAGE all RICH_MEDIA, and all VPAID. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
      }),
    ),
    size: Type.Optional(SizeSchema),
    skipOffset: Type.Optional(VideoOffsetSchema),
    skippable: Type.Optional(
      Type.Boolean({
        description:
          'Whether the user can choose to skip the creative. Applicable to the following creative types: all INSTREAM_VIDEO and all VPAID.',
      }),
    ),
    sslCompliant: Type.Optional(
      Type.Boolean({
        description:
          'Whether the creative is SSL-compliant. This is a read-only field. Applicable to all creative types.',
      }),
    ),
    sslOverride: Type.Optional(
      Type.Boolean({
        description:
          "Whether creative should be treated as SSL compliant even if the system scan shows it's not. Applicable to all creative types.",
      }),
    ),
    studioAdvertiserId: Type.Optional(
      Type.String({
        description:
          'Studio advertiser ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
      }),
    ),
    studioCreativeId: Type.Optional(
      Type.String({
        description:
          'Studio creative ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
      }),
    ),
    studioTraffickedCreativeId: Type.Optional(
      Type.String({
        description:
          'Studio trafficked creative ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
      }),
    ),
    subaccountId: Type.Optional(
      Type.String({
        description:
          'Subaccount ID of this creative. This field, if left unset, will be auto-generated for both insert and update operations. Applicable to all creative types.',
      }),
    ),
    thirdPartyBackupImageImpressionsUrl: Type.Optional(
      Type.String({
        description:
          'Third-party URL used to record backup image impressions. Applicable to the following creative types: all RICH_MEDIA.',
      }),
    ),
    thirdPartyRichMediaImpressionsUrl: Type.Optional(
      Type.String({
        description:
          'Third-party URL used to record rich media impressions. Applicable to the following creative types: all RICH_MEDIA.',
      }),
    ),
    thirdPartyUrls: Type.Optional(
      Type.Array(ThirdPartyTrackingUrlSchema, {
        description:
          'Third-party URLs for tracking in-stream creative events. Applicable to the following creative types: all INSTREAM_VIDEO, all INSTREAM_AUDIO, and all VPAID.',
      }),
    ),
    timerCustomEvents: Type.Optional(
      Type.Array(CreativeCustomEventSchema, {
        description:
          'List of timer events configured for the creative. For DISPLAY_IMAGE_GALLERY creatives, these are read-only and auto-generated from clickTags. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, all RICH_MEDIA, and all VPAID. Applicable to DISPLAY when the primary asset is not HTML_IMAGE.',
      }),
    ),
    totalFileSize: Type.Optional(
      Type.String({
        description:
          'Combined size of all creative assets. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('IMAGE'),
          Type.Literal('DISPLAY_REDIRECT'),
          Type.Literal('CUSTOM_DISPLAY'),
          Type.Literal('INTERNAL_REDIRECT'),
          Type.Literal('CUSTOM_DISPLAY_INTERSTITIAL'),
          Type.Literal('INTERSTITIAL_INTERNAL_REDIRECT'),
          Type.Literal('TRACKING_TEXT'),
          Type.Literal('RICH_MEDIA_DISPLAY_BANNER'),
          Type.Literal('RICH_MEDIA_INPAGE_FLOATING'),
          Type.Literal('RICH_MEDIA_IM_EXPAND'),
          Type.Literal('RICH_MEDIA_DISPLAY_EXPANDING'),
          Type.Literal('RICH_MEDIA_DISPLAY_INTERSTITIAL'),
          Type.Literal('RICH_MEDIA_DISPLAY_MULTI_FLOATING_INTERSTITIAL'),
          Type.Literal('RICH_MEDIA_MOBILE_IN_APP'),
          Type.Literal('FLASH_INPAGE'),
          Type.Literal('INSTREAM_VIDEO'),
          Type.Literal('VPAID_LINEAR_VIDEO'),
          Type.Literal('VPAID_NON_LINEAR_VIDEO'),
          Type.Literal('INSTREAM_VIDEO_REDIRECT'),
          Type.Literal('RICH_MEDIA_PEEL_DOWN'),
          Type.Literal('HTML5_BANNER'),
          Type.Literal('DISPLAY'),
          Type.Literal('DISPLAY_IMAGE_GALLERY'),
          Type.Literal('BRAND_SAFE_DEFAULT_INSTREAM_VIDEO'),
          Type.Literal('INSTREAM_AUDIO'),
        ],
        {
          description:
            'Type of this creative. This is a required field. Applicable to all creative types. *Note:* FLASH_INPAGE, HTML5_BANNER, and IMAGE are only used for existing creatives. New creatives should use DISPLAY as a replacement for these types.',
        },
      ),
    ),
    universalAdId: Type.Optional(UniversalAdIdSchema),
    version: Type.Optional(
      Type.Integer({
        description:
          'The version number helps you keep track of multiple versions of your creative in your reports. The version number will always be auto-generated during insert operations to start at 1. For tracking creatives the version cannot be incremented and will always remain at 1. For all other creative types the version can be incremented only by 1 during update operations. In addition, the version will be automatically incremented by 1 when undergoing Rich Media creative merging. Applicable to all creative types.',
      }),
    ),
  },
  { ref: 'Creative', description: 'Contains properties of a Creative.' },
)

export type Creative = Static<typeof CreativeSchema>

export const CreativeAssetMetadataSchema = Type.Object(
  {
    assetIdentifier: Type.Optional(CreativeAssetIdSchema),
    clickTags: Type.Optional(
      Type.Array(ClickTagSchema, {
        description:
          'List of detected click tags for assets. This is a read-only, auto-generated field. This field is empty for a rich media asset.',
      }),
    ),
    counterCustomEvents: Type.Optional(
      Type.Array(CreativeCustomEventSchema, {
        description:
          'List of counter events configured for the asset. This is a read-only, auto-generated field and only applicable to a rich media asset.',
      }),
    ),
    detectedFeatures: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('CSS_FONT_FACE'),
          Type.Literal('CSS_BACKGROUND_SIZE'),
          Type.Literal('CSS_BORDER_IMAGE'),
          Type.Literal('CSS_BORDER_RADIUS'),
          Type.Literal('CSS_BOX_SHADOW'),
          Type.Literal('CSS_FLEX_BOX'),
          Type.Literal('CSS_HSLA'),
          Type.Literal('CSS_MULTIPLE_BGS'),
          Type.Literal('CSS_OPACITY'),
          Type.Literal('CSS_RGBA'),
          Type.Literal('CSS_TEXT_SHADOW'),
          Type.Literal('CSS_ANIMATIONS'),
          Type.Literal('CSS_COLUMNS'),
          Type.Literal('CSS_GENERATED_CONTENT'),
          Type.Literal('CSS_GRADIENTS'),
          Type.Literal('CSS_REFLECTIONS'),
          Type.Literal('CSS_TRANSFORMS'),
          Type.Literal('CSS_TRANSFORMS3D'),
          Type.Literal('CSS_TRANSITIONS'),
          Type.Literal('APPLICATION_CACHE'),
          Type.Literal('CANVAS'),
          Type.Literal('CANVAS_TEXT'),
          Type.Literal('DRAG_AND_DROP'),
          Type.Literal('HASH_CHANGE'),
          Type.Literal('HISTORY'),
          Type.Literal('AUDIO'),
          Type.Literal('VIDEO'),
          Type.Literal('INDEXED_DB'),
          Type.Literal('INPUT_ATTR_AUTOCOMPLETE'),
          Type.Literal('INPUT_ATTR_AUTOFOCUS'),
          Type.Literal('INPUT_ATTR_LIST'),
          Type.Literal('INPUT_ATTR_PLACEHOLDER'),
          Type.Literal('INPUT_ATTR_MAX'),
          Type.Literal('INPUT_ATTR_MIN'),
          Type.Literal('INPUT_ATTR_MULTIPLE'),
          Type.Literal('INPUT_ATTR_PATTERN'),
          Type.Literal('INPUT_ATTR_REQUIRED'),
          Type.Literal('INPUT_ATTR_STEP'),
          Type.Literal('INPUT_TYPE_SEARCH'),
          Type.Literal('INPUT_TYPE_TEL'),
          Type.Literal('INPUT_TYPE_URL'),
          Type.Literal('INPUT_TYPE_EMAIL'),
          Type.Literal('INPUT_TYPE_DATETIME'),
          Type.Literal('INPUT_TYPE_DATE'),
          Type.Literal('INPUT_TYPE_MONTH'),
          Type.Literal('INPUT_TYPE_WEEK'),
          Type.Literal('INPUT_TYPE_TIME'),
          Type.Literal('INPUT_TYPE_DATETIME_LOCAL'),
          Type.Literal('INPUT_TYPE_NUMBER'),
          Type.Literal('INPUT_TYPE_RANGE'),
          Type.Literal('INPUT_TYPE_COLOR'),
          Type.Literal('LOCAL_STORAGE'),
          Type.Literal('POST_MESSAGE'),
          Type.Literal('SESSION_STORAGE'),
          Type.Literal('WEB_SOCKETS'),
          Type.Literal('WEB_SQL_DATABASE'),
          Type.Literal('WEB_WORKERS'),
          Type.Literal('GEO_LOCATION'),
          Type.Literal('INLINE_SVG'),
          Type.Literal('SMIL'),
          Type.Literal('SVG_HREF'),
          Type.Literal('SVG_CLIP_PATHS'),
          Type.Literal('TOUCH'),
          Type.Literal('WEBGL'),
          Type.Literal('SVG_FILTERS'),
          Type.Literal('SVG_FE_IMAGE'),
        ]),
        {
          description:
            'List of feature dependencies for the creative asset that are detected by Campaign Manager. Feature dependencies are features that a browser must be able to support in order to render your HTML5 creative correctly. This is a read-only, auto-generated field.',
        },
      ),
    ),
    exitCustomEvents: Type.Optional(
      Type.Array(CreativeCustomEventSchema, {
        description:
          'List of exit events configured for the asset. This is a read-only, auto-generated field and only applicable to a rich media asset.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'Numeric ID of the asset. This is a read-only, auto-generated field.',
      }),
    ),
    idDimensionValue: Type.Optional(DimensionValueSchema),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeAssetMetadata".',
      }),
    ),
    richMedia: Type.Optional(
      Type.Boolean({
        description:
          'True if the uploaded asset is a rich media asset. This is a read-only, auto-generated field.',
      }),
    ),
    timerCustomEvents: Type.Optional(
      Type.Array(CreativeCustomEventSchema, {
        description:
          'List of timer events configured for the asset. This is a read-only, auto-generated field and only applicable to a rich media asset.',
      }),
    ),
    warnedValidationRules: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('CLICK_TAG_NON_TOP_LEVEL'),
          Type.Literal('CLICK_TAG_MISSING'),
          Type.Literal('CLICK_TAG_MORE_THAN_ONE'),
          Type.Literal('CLICK_TAG_INVALID'),
          Type.Literal('ORPHANED_ASSET'),
          Type.Literal('PRIMARY_HTML_MISSING'),
          Type.Literal('EXTERNAL_FILE_REFERENCED'),
          Type.Literal('MRAID_REFERENCED'),
          Type.Literal('ADMOB_REFERENCED'),
          Type.Literal('FILE_TYPE_INVALID'),
          Type.Literal('ZIP_INVALID'),
          Type.Literal('LINKED_FILE_NOT_FOUND'),
          Type.Literal('MAX_FLASH_VERSION_11'),
          Type.Literal('NOT_SSL_COMPLIANT'),
          Type.Literal('FILE_DETAIL_EMPTY'),
          Type.Literal('ASSET_INVALID'),
          Type.Literal('GWD_PROPERTIES_INVALID'),
          Type.Literal('ENABLER_UNSUPPORTED_METHOD_DCM'),
          Type.Literal('ASSET_FORMAT_UNSUPPORTED_DCM'),
          Type.Literal('COMPONENT_UNSUPPORTED_DCM'),
          Type.Literal('HTML5_FEATURE_UNSUPPORTED'),
          Type.Literal('CLICK_TAG_IN_GWD'),
          Type.Literal('CLICK_TAG_HARD_CODED'),
          Type.Literal('SVG_INVALID'),
          Type.Literal('CLICK_TAG_IN_RICH_MEDIA'),
          Type.Literal('MISSING_ENABLER_REFERENCE'),
        ]),
        {
          description:
            'Rules validated during code generation that generated a warning. This is a read-only, auto-generated field. Possible values are: - "ADMOB_REFERENCED" - "ASSET_FORMAT_UNSUPPORTED_DCM" - "ASSET_INVALID" - "CLICK_TAG_HARD_CODED" - "CLICK_TAG_INVALID" - "CLICK_TAG_IN_GWD" - "CLICK_TAG_MISSING" - "CLICK_TAG_MORE_THAN_ONE" - "CLICK_TAG_NON_TOP_LEVEL" - "COMPONENT_UNSUPPORTED_DCM" - "ENABLER_UNSUPPORTED_METHOD_DCM" - "EXTERNAL_FILE_REFERENCED" - "FILE_DETAIL_EMPTY" - "FILE_TYPE_INVALID" - "GWD_PROPERTIES_INVALID" - "HTML5_FEATURE_UNSUPPORTED" - "LINKED_FILE_NOT_FOUND" - "MAX_FLASH_VERSION_11" - "MRAID_REFERENCED" - "NOT_SSL_COMPLIANT" - "ORPHANED_ASSET" - "PRIMARY_HTML_MISSING" - "SVG_INVALID" - "ZIP_INVALID" ',
        },
      ),
    ),
  },
  {
    ref: 'CreativeAssetMetadata',
    description:
      'CreativeAssets contains properties of a creative asset file which will be uploaded or has already been uploaded. Refer to the creative sample code for how to upload assets and insert a creative.',
  },
)

export type CreativeAssetMetadata = Static<typeof CreativeAssetMetadataSchema>

export const CreativeFieldSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({
        description:
          'Account ID of this creative field. This is a read-only field that can be left blank.',
      }),
    ),
    advertiserId: Type.Optional(
      Type.String({
        description: 'Advertiser ID of this creative field. This is a required field on insertion.',
      }),
    ),
    advertiserIdDimensionValue: Type.Optional(DimensionValueSchema),
    id: Type.Optional(
      Type.String({
        description: 'ID of this creative field. This is a read-only, auto-generated field.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeField".',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of this creative field. This is a required field and must be less than 256 characters long and unique among creative fields of the same advertiser.',
      }),
    ),
    subaccountId: Type.Optional(
      Type.String({
        description:
          'Subaccount ID of this creative field. This is a read-only field that can be left blank.',
      }),
    ),
  },
  { ref: 'CreativeField', description: 'Contains properties of a creative field.' },
)

export type CreativeField = Static<typeof CreativeFieldSchema>

export const CreativeFieldValueSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'ID of this creative field value. This is a read-only, auto-generated field.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeFieldValue".',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'Value of this creative field value. It needs to be less than 256 characters in length and unique per creative field.',
      }),
    ),
  },
  { ref: 'CreativeFieldValue', description: 'Contains properties of a creative field value.' },
)

export type CreativeFieldValue = Static<typeof CreativeFieldValueSchema>

export const CreativeFieldValuesListResponseSchema = Type.Object(
  {
    creativeFieldValues: Type.Optional(
      Type.Array(CreativeFieldValueSchema, { description: 'Creative field value collection.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeFieldValuesListResponse".',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
  },
  { ref: 'CreativeFieldValuesListResponse', description: 'Creative Field Value List Response' },
)

export type CreativeFieldValuesListResponse = Static<typeof CreativeFieldValuesListResponseSchema>

export const CreativeFieldsListResponseSchema = Type.Object(
  {
    creativeFields: Type.Optional(
      Type.Array(CreativeFieldSchema, { description: 'Creative field collection.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeFieldsListResponse".',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
  },
  { ref: 'CreativeFieldsListResponse', description: 'Creative Field List Response' },
)

export type CreativeFieldsListResponse = Static<typeof CreativeFieldsListResponseSchema>

export const CreativeGroupSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({
        description:
          'Account ID of this creative group. This is a read-only field that can be left blank.',
      }),
    ),
    advertiserId: Type.Optional(
      Type.String({
        description: 'Advertiser ID of this creative group. This is a required field on insertion.',
      }),
    ),
    advertiserIdDimensionValue: Type.Optional(DimensionValueSchema),
    groupNumber: Type.Optional(
      Type.Integer({
        description:
          'Subgroup of the creative group. Assign your creative groups to a subgroup in order to filter or manage them more easily. This field is required on insertion and is read-only after insertion. Acceptable values are 1 to 2, inclusive.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'ID of this creative group. This is a read-only, auto-generated field.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeGroup".',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of this creative group. This is a required field and must be less than 256 characters long and unique among creative groups of the same advertiser.',
      }),
    ),
    subaccountId: Type.Optional(
      Type.String({
        description:
          'Subaccount ID of this creative group. This is a read-only field that can be left blank.',
      }),
    ),
  },
  { ref: 'CreativeGroup', description: 'Contains properties of a creative group.' },
)

export type CreativeGroup = Static<typeof CreativeGroupSchema>

export const CreativeGroupsListResponseSchema = Type.Object(
  {
    creativeGroups: Type.Optional(
      Type.Array(CreativeGroupSchema, { description: 'Creative group collection.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeGroupsListResponse".',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
  },
  { ref: 'CreativeGroupsListResponse', description: 'Creative Group List Response' },
)

export type CreativeGroupsListResponse = Static<typeof CreativeGroupsListResponseSchema>

export const CreativesListResponseSchema = Type.Object(
  {
    creatives: Type.Optional(Type.Array(CreativeSchema, { description: 'Creative collection.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativesListResponse".',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
  },
  { ref: 'CreativesListResponse', description: 'Creative List Response' },
)

export type CreativesListResponse = Static<typeof CreativesListResponseSchema>

export const CustomEventClickAnnotationSchema = Type.Object(
  {
    gclid: Type.Optional(
      Type.String({
        description:
          'The Google click ID. Use this field to annotate the click associated with the gclid.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEventClickAnnotation".',
      }),
    ),
  },
  { ref: 'CustomEventClickAnnotation', description: 'Annotate a click event.' },
)

export type CustomEventClickAnnotation = Static<typeof CustomEventClickAnnotationSchema>

export const CustomEventImpressionAnnotationSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEventImpressionAnnotation".',
      }),
    ),
    pathImpressionId: Type.Optional(
      Type.String({
        description:
          'The path impression ID. Use this field to annotate the impression associated with the pathImpressionId.',
      }),
    ),
  },
  { ref: 'CustomEventImpressionAnnotation', description: 'Annotate an impression.' },
)

export type CustomEventImpressionAnnotation = Static<typeof CustomEventImpressionAnnotationSchema>

export const CustomVariableSchema = Type.Object(
  {
    index: Type.Optional(Type.String({ description: 'The index of the custom variable.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customVariable".',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'The value of the custom variable. The length of string must not exceed 50 characters.',
      }),
    ),
  },
  { ref: 'CustomVariable', description: 'Custom variable.' },
)

export type CustomVariable = Static<typeof CustomVariableSchema>

export const DV3IdsSchema = Type.Object(
  {
    dvCampaignId: Type.Optional(Type.String({ description: 'Campaign ID for DV360.' })),
    dvCreativeId: Type.Optional(Type.String({ description: 'Creative ID for DV360.' })),
    dvInsertionOrderId: Type.Optional(
      Type.String({ description: 'Insertion Order ID for DV360.' }),
    ),
    dvLineItemId: Type.Optional(Type.String({ description: 'Line Item ID for DV360.' })),
    dvSiteId: Type.Optional(Type.String({ description: 'Site ID for DV360.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#dV3Ids".',
      }),
    ),
  },
  { ref: 'DV3Ids', description: 'DV360 IDs related to the custom event.' },
)

export type DV3Ids = Static<typeof DV3IdsSchema>

export const CustomEventInsertSchema = Type.Object(
  {
    cmDimensions: Type.Optional(CampaignManagerIdsSchema),
    dv3Dimensions: Type.Optional(DV3IdsSchema),
    insertEventType: Type.Optional(
      Type.Union([Type.Literal('UNKNOWN'), Type.Literal('IMPRESSION'), Type.Literal('CLICK')], {
        description: 'The type of event to insert.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEventInsert".',
      }),
    ),
    matchId: Type.Optional(
      Type.String({
        description:
          'The match ID field. A match ID is your own first-party identifier that has been synced with Google using the match ID feature in Floodlight. This field is mutually exclusive with mobileDeviceId, and at least one of the two fields is required.',
      }),
    ),
    mobileDeviceId: Type.Optional(
      Type.String({
        description:
          'The mobile device ID. This field is mutually exclusive with matchId, and at least one of the two fields is required.',
      }),
    ),
  },
  { ref: 'CustomEventInsert', description: 'Custom event to be inserted.' },
)

export type CustomEventInsert = Static<typeof CustomEventInsertSchema>

export const CustomEventSchema = Type.Object(
  {
    annotateClickEvent: Type.Optional(CustomEventClickAnnotationSchema),
    annotateImpressionEvent: Type.Optional(CustomEventImpressionAnnotationSchema),
    customVariables: Type.Optional(
      Type.Array(CustomVariableSchema, {
        description: 'Custom variables associated with the event.',
      }),
    ),
    eventType: Type.Optional(
      Type.Union([Type.Literal('UNKNOWN'), Type.Literal('INSERT'), Type.Literal('ANNOTATE')], {
        description:
          'The type of event. If INSERT, the fields in insertEvent need to be populated. If ANNOTATE, the fields in either annotateClickEvent or annotateImpressionEvent need to be populated.',
      }),
    ),
    floodlightConfigurationId: Type.Optional(
      Type.String({
        description:
          'Floodlight configuration ID of the advertiser the event is linked to. This is a required field.',
      }),
    ),
    insertEvent: Type.Optional(CustomEventInsertSchema),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEvent".',
      }),
    ),
    ordinal: Type.Optional(
      Type.String({ description: 'The ordinal of this custom event. This is a required field.' }),
    ),
    timestampMicros: Type.Optional(
      Type.String({
        description:
          'The timestamp of this custom event, in Unix epoch micros. This is a required field.',
      }),
    ),
  },
  {
    ref: 'CustomEvent',
    description:
      'Experimental feature (no support provided) A custom event represents a third party impression, a third party click, an annotation on a first party impression, or an annotation on a first party click.',
  },
)

export type CustomEvent = Static<typeof CustomEventSchema>

export const CustomEventErrorSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('INVALID_ARGUMENT'),
          Type.Literal('INTERNAL'),
          Type.Literal('PERMISSION_DENIED'),
          Type.Literal('NOT_FOUND'),
        ],
        { description: 'The error code.' },
      ),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEventError".',
      }),
    ),
    message: Type.Optional(Type.String({ description: 'A description of the error.' })),
  },
  {
    ref: 'CustomEventError',
    description: 'The error code and description for a custom event that failed to insert.',
  },
)

export type CustomEventError = Static<typeof CustomEventErrorSchema>

export const CustomEventStatusSchema = Type.Object(
  {
    customEvent: Type.Optional(CustomEventSchema),
    errors: Type.Optional(
      Type.Array(CustomEventErrorSchema, {
        description: 'A list of errors related to this custom event.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEventStatus".',
      }),
    ),
  },
  {
    ref: 'CustomEventStatus',
    description: 'The original custom event that was inserted and whether there were any errors.',
  },
)

export type CustomEventStatus = Static<typeof CustomEventStatusSchema>

export const CustomEventsBatchInsertRequestSchema = Type.Object(
  {
    customEvents: Type.Optional(
      Type.Array(CustomEventSchema, { description: 'The set of custom events to insert.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEventsBatchInsertRequest".',
      }),
    ),
  },
  { ref: 'CustomEventsBatchInsertRequest', description: 'Insert Custom Events Request.' },
)

export type CustomEventsBatchInsertRequest = Static<typeof CustomEventsBatchInsertRequestSchema>

export const CustomEventsBatchInsertResponseSchema = Type.Object(
  {
    hasFailures: Type.Optional(
      Type.Boolean({ description: 'Indicates that some or all custom events failed to insert.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEventsBatchInsertResponse".',
      }),
    ),
    status: Type.Optional(
      Type.Array(CustomEventStatusSchema, {
        description:
          'The insert status of each custom event. Statuses are returned in the same order that conversions are inserted.',
      }),
    ),
  },
  { ref: 'CustomEventsBatchInsertResponse', description: 'Insert Custom Events Response.' },
)

export type CustomEventsBatchInsertResponse = Static<typeof CustomEventsBatchInsertResponseSchema>

export const CustomRichMediaEventsSchema = Type.Object(
  {
    filteredEventIds: Type.Optional(
      Type.Array(DimensionValueSchema, {
        description:
          'List of custom rich media event IDs. Dimension values must be all of type dfa:richMediaEventTypeIdAndName.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'The kind of resource this is, in this case dfareporting#customRichMediaEvents.',
      }),
    ),
  },
  { ref: 'CustomRichMediaEvents', description: 'Represents a Custom Rich Media Events group.' },
)

export type CustomRichMediaEvents = Static<typeof CustomRichMediaEventsSchema>

export const CustomViewabilityMetricConfigurationSchema = Type.Object(
  {
    audible: Type.Optional(
      Type.Boolean({ description: 'Whether the video must be audible to count an impression.' }),
    ),
    timeMillis: Type.Optional(
      Type.Integer({
        description:
          'The time in milliseconds the video must play for the Custom Viewability Metric to count an impression. If both this and timePercent are specified, the earlier of the two will be used.',
      }),
    ),
    timePercent: Type.Optional(
      Type.Integer({
        description:
          'The percentage of video that must play for the Custom Viewability Metric to count an impression. If both this and timeMillis are specified, the earlier of the two will be used.',
      }),
    ),
    viewabilityPercent: Type.Optional(
      Type.Integer({
        description:
          'The percentage of video that must be on screen for the Custom Viewability Metric to count an impression.',
      }),
    ),
  },
  {
    ref: 'CustomViewabilityMetricConfiguration',
    description:
      'The attributes, like playtime and percent onscreen, that define the Custom Viewability Metric.',
  },
)

export type CustomViewabilityMetricConfiguration = Static<
  typeof CustomViewabilityMetricConfigurationSchema
>

export const CustomViewabilityMetricSchema = Type.Object(
  {
    configuration: Type.Optional(CustomViewabilityMetricConfigurationSchema),
    id: Type.Optional(Type.String({ description: 'ID of the custom viewability metric.' })),
    name: Type.Optional(Type.String({ description: 'Name of the custom viewability metric.' })),
  },
  { ref: 'CustomViewabilityMetric', description: 'Custom Viewability Metric' },
)

export type CustomViewabilityMetric = Static<typeof CustomViewabilityMetricSchema>

export const DateRangeSchema = Type.Object(
  {
    endDate: Type.Optional(Type.String({ format: 'date' })),
    kind: Type.Optional(
      Type.String({
        description: 'The kind of resource this is, in this case dfareporting#dateRange.',
      }),
    ),
    relativeDateRange: Type.Optional(
      Type.Union(
        [
          Type.Literal('TODAY'),
          Type.Literal('YESTERDAY'),
          Type.Literal('WEEK_TO_DATE'),
          Type.Literal('MONTH_TO_DATE'),
          Type.Literal('QUARTER_TO_DATE'),
          Type.Literal('YEAR_TO_DATE'),
          Type.Literal('PREVIOUS_WEEK'),
          Type.Literal('PREVIOUS_MONTH'),
          Type.Literal('PREVIOUS_QUARTER'),
          Type.Literal('PREVIOUS_YEAR'),
          Type.Literal('LAST_7_DAYS'),
          Type.Literal('LAST_30_DAYS'),
          Type.Literal('LAST_90_DAYS'),
          Type.Literal('LAST_365_DAYS'),
          Type.Literal('LAST_24_MONTHS'),
          Type.Literal('LAST_14_DAYS'),
          Type.Literal('LAST_60_DAYS'),
        ],
        { description: 'The date range relative to the date of when the report is run.' },
      ),
    ),
    startDate: Type.Optional(Type.String({ format: 'date' })),
  },
  { ref: 'DateRange', description: 'Represents a date range.' },
)

export type DateRange = Static<typeof DateRangeSchema>

export const DfpSettingsSchema = Type.Object(
  {
    dfpNetworkCode: Type.Optional(
      Type.String({ description: 'Ad Manager network code for this directory site.' }),
    ),
    dfpNetworkName: Type.Optional(
      Type.String({ description: 'Ad Manager network name for this directory site.' }),
    ),
    programmaticPlacementAccepted: Type.Optional(
      Type.Boolean({ description: 'Whether this directory site accepts programmatic placements.' }),
    ),
    pubPaidPlacementAccepted: Type.Optional(
      Type.Boolean({ description: 'Whether this directory site accepts publisher-paid tags.' }),
    ),
    publisherPortalOnly: Type.Optional(
      Type.Boolean({
        description: 'Whether this directory site is available only via Publisher Portal.',
      }),
    ),
  },
  { ref: 'DfpSettings', description: 'Google Ad Manager Settings' },
)

export type DfpSettings = Static<typeof DfpSettingsSchema>

export const DimensionFilterSchema = Type.Object(
  {
    dimensionName: Type.Optional(
      Type.String({ description: 'The name of the dimension to filter.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'The kind of resource this is, in this case dfareporting#dimensionFilter.',
      }),
    ),
    value: Type.Optional(Type.String({ description: 'The value of the dimension to filter.' })),
  },
  { ref: 'DimensionFilter', description: 'Represents a dimension filter.' },
)

export type DimensionFilter = Static<typeof DimensionFilterSchema>

export const DimensionValueListSchema = Type.Object(
  {
    etag: Type.Optional(
      Type.String({ description: 'The eTag of this response for caching purposes.' }),
    ),
    items: Type.Optional(
      Type.Array(DimensionValueSchema, {
        description: 'The dimension values returned in this response.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'The kind of list this is, in this case dfareporting#dimensionValueList.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Continuation token used to page through dimension values. To retrieve the next page of results, set the next request\'s "pageToken" to the value of this field. The page token is only valid for a limited amount of time and should not be persisted.',
      }),
    ),
  },
  { ref: 'DimensionValueList', description: 'Represents the list of DimensionValue resources.' },
)

export type DimensionValueList = Static<typeof DimensionValueListSchema>

export const DimensionValueRequestSchema = Type.Object(
  {
    dimensionName: Type.Optional(
      Type.String({
        description: 'The name of the dimension for which values should be requested.',
      }),
    ),
    endDate: Type.Optional(Type.String({ format: 'date' })),
    filters: Type.Optional(
      Type.Array(DimensionFilterSchema, {
        description: 'The list of filters by which to filter values. The filters are ANDed.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'The kind of request this is, in this case dfareporting#dimensionValueRequest .',
      }),
    ),
    startDate: Type.Optional(Type.String({ format: 'date' })),
  },
  { ref: 'DimensionValueRequest', description: 'Represents a DimensionValuesRequest.' },
)

export type DimensionValueRequest = Static<typeof DimensionValueRequestSchema>

export const DirectorySiteSettingsSchema = Type.Object(
  {
    activeViewOptOut: Type.Optional(
      Type.Boolean({
        description: 'Whether this directory site has disabled active view creatives.',
      }),
    ),
    dfpSettings: Type.Optional(DfpSettingsSchema),
    instreamVideoPlacementAccepted: Type.Optional(
      Type.Boolean({ description: 'Whether this site accepts in-stream video ads.' }),
    ),
    interstitialPlacementAccepted: Type.Optional(
      Type.Boolean({ description: 'Whether this site accepts interstitial ads.' }),
    ),
  },
  { ref: 'DirectorySiteSettings', description: 'Directory Site Settings' },
)

export type DirectorySiteSettings = Static<typeof DirectorySiteSettingsSchema>

export const DirectorySiteSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'ID of this directory site. This is a read-only, auto-generated field.',
      }),
    ),
    idDimensionValue: Type.Optional(DimensionValueSchema),
    inpageTagFormats: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('STANDARD'),
          Type.Literal('IFRAME_JAVASCRIPT_INPAGE'),
          Type.Literal('INTERNAL_REDIRECT_INPAGE'),
          Type.Literal('JAVASCRIPT_INPAGE'),
        ]),
        {
          description:
            'Tag types for regular placements. Acceptable values are: - "STANDARD" - "IFRAME_JAVASCRIPT_INPAGE" - "INTERNAL_REDIRECT_INPAGE" - "JAVASCRIPT_INPAGE" ',
        },
      ),
    ),
    interstitialTagFormats: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('IFRAME_JAVASCRIPT_INTERSTITIAL'),
          Type.Literal('INTERNAL_REDIRECT_INTERSTITIAL'),
          Type.Literal('JAVASCRIPT_INTERSTITIAL'),
        ]),
        {
          description:
            'Tag types for interstitial placements. Acceptable values are: - "IFRAME_JAVASCRIPT_INTERSTITIAL" - "INTERNAL_REDIRECT_INTERSTITIAL" - "JAVASCRIPT_INTERSTITIAL" ',
        },
      ),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#directorySite".',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of this directory site.' })),
    settings: Type.Optional(DirectorySiteSettingsSchema),
    url: Type.Optional(Type.String({ description: 'URL of this directory site.' })),
  },
  {
    ref: 'DirectorySite',
    description:
      'DirectorySites contains properties of a website from the Site Directory. Sites need to be added to an account via the Sites resource before they can be assigned to a placement.',
  },
)

export type DirectorySite = Static<typeof DirectorySiteSchema>

export const DirectorySitesListResponseSchema = Type.Object(
  {
    directorySites: Type.Optional(
      Type.Array(DirectorySiteSchema, { description: 'Directory site collection.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#directorySitesListResponse".',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
  },
  { ref: 'DirectorySitesListResponse', description: 'Directory Site List Response' },
)

export type DirectorySitesListResponse = Static<typeof DirectorySitesListResponseSchema>

export const DynamicTargetingKeySchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#dynamicTargetingKey".',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of this dynamic targeting key. This is a required field. Must be less than 256 characters long and cannot contain commas. All characters are converted to lowercase.',
      }),
    ),
    objectId: Type.Optional(
      Type.String({
        description: 'ID of the object of this dynamic targeting key. This is a required field.',
      }),
    ),
    objectType: Type.Optional(
      Type.Union(
        [
          Type.Literal('OBJECT_ADVERTISER'),
          Type.Literal('OBJECT_AD'),
          Type.Literal('OBJECT_CREATIVE'),
          Type.Literal('OBJECT_PLACEMENT'),
        ],
        {
          description:
            'Type of the object of this dynamic targeting key. This is a required field.',
        },
      ),
    ),
  },
  {
    ref: 'DynamicTargetingKey',
    description:
      'Contains properties of a dynamic targeting key. Dynamic targeting keys are unique, user-friendly labels, created at the advertiser level in DCM, that can be assigned to ads, creatives, and placements and used for targeting with Studio dynamic creatives. Use these labels instead of numeric Campaign Manager IDs (such as placement IDs) to save time and avoid errors in your dynamic feeds.',
  },
)

export type DynamicTargetingKey = Static<typeof DynamicTargetingKeySchema>

export const DynamicTargetingKeysListResponseSchema = Type.Object(
  {
    dynamicTargetingKeys: Type.Optional(
      Type.Array(DynamicTargetingKeySchema, { description: 'Dynamic targeting key collection.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#dynamicTargetingKeysListResponse".',
      }),
    ),
  },
  { ref: 'DynamicTargetingKeysListResponse', description: 'Dynamic Targeting Key List Response' },
)

export type DynamicTargetingKeysListResponse = Static<typeof DynamicTargetingKeysListResponseSchema>

export const EventTagSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({
        description:
          'Account ID of this event tag. This is a read-only field that can be left blank.',
      }),
    ),
    advertiserId: Type.Optional(
      Type.String({
        description:
          'Advertiser ID of this event tag. This field or the campaignId field is required on insertion.',
      }),
    ),
    advertiserIdDimensionValue: Type.Optional(DimensionValueSchema),
    campaignId: Type.Optional(
      Type.String({
        description:
          'Campaign ID of this event tag. This field or the advertiserId field is required on insertion.',
      }),
    ),
    campaignIdDimensionValue: Type.Optional(DimensionValueSchema),
    enabledByDefault: Type.Optional(
      Type.Boolean({
        description:
          "Whether this event tag should be automatically enabled for all of the advertiser's campaigns and ads.",
      }),
    ),
    excludeFromAdxRequests: Type.Optional(
      Type.Boolean({
        description:
          'Whether to remove this event tag from ads that are trafficked through Display & Video 360 to Ad Exchange. This may be useful if the event tag uses a pixel that is unapproved for Ad Exchange bids on one or more networks, such as the Google Display Network.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'ID of this event tag. This is a read-only, auto-generated field.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#eventTag".',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of this event tag. This is a required field and must be less than 256 characters long.',
      }),
    ),
    siteFilterType: Type.Optional(
      Type.Union([Type.Literal('WHITELIST'), Type.Literal('BLACKLIST')], {
        description:
          'Site filter type for this event tag. If no type is specified then the event tag will be applied to all sites.',
      }),
    ),
    siteIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Filter list of site IDs associated with this event tag. The siteFilterType determines whether this is a allowlist or blocklist filter.',
      }),
    ),
    sslCompliant: Type.Optional(
      Type.Boolean({
        description: 'Whether this tag is SSL-compliant or not. This is a read-only field.',
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')], {
        description:
          'Status of this event tag. Must be ENABLED for this event tag to fire. This is a required field.',
      }),
    ),
    subaccountId: Type.Optional(
      Type.String({
        description:
          'Subaccount ID of this event tag. This is a read-only field that can be left blank.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('IMPRESSION_IMAGE_EVENT_TAG'),
          Type.Literal('IMPRESSION_JAVASCRIPT_EVENT_TAG'),
          Type.Literal('CLICK_THROUGH_EVENT_TAG'),
        ],
        {
          description:
            'Event tag type. Can be used to specify whether to use a third-party pixel, a third-party JavaScript URL, or a third-party click-through URL for either impression or click tracking. This is a required field.',
        },
      ),
    ),
    url: Type.Optional(
      Type.String({
        description:
          'Payload URL for this event tag. The URL on a click-through event tag should have a landing page URL appended to the end of it. This field is required on insertion.',
      }),
    ),
    urlEscapeLevels: Type.Optional(
      Type.Integer({
        description:
          'Number of times the landing page URL should be URL-escaped before being appended to the click-through event tag URL. Only applies to click-through event tags as specified by the event tag type.',
      }),
    ),
  },
  { ref: 'EventTag', description: 'Contains properties of an event tag.' },
)

export type EventTag = Static<typeof EventTagSchema>

export const EventTagsListResponseSchema = Type.Object(
  {
    eventTags: Type.Optional(Type.Array(EventTagSchema, { description: 'Event tag collection.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#eventTagsListResponse".',
      }),
    ),
  },
  { ref: 'EventTagsListResponse', description: 'Event Tag List Response' },
)

export type EventTagsListResponse = Static<typeof EventTagsListResponseSchema>

export const FileSchema = Type.Object(
  {
    dateRange: Type.Optional(DateRangeSchema),
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    fileName: Type.Optional(Type.String({ description: 'The filename of the file.' })),
    format: Type.Optional(
      Type.Union([Type.Literal('CSV'), Type.Literal('EXCEL')], {
        description: 'The output format of the report. Only available once the file is available.',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The unique ID of this report file.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#file".',
      }),
    ),
    lastModifiedTime: Type.Optional(
      Type.String({
        description: 'The timestamp in milliseconds since epoch when this file was last modified.',
      }),
    ),
    reportId: Type.Optional(
      Type.String({ description: 'The ID of the report this file was generated from.' }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROCESSING'),
          Type.Literal('REPORT_AVAILABLE'),
          Type.Literal('FAILED'),
          Type.Literal('CANCELLED'),
        ],
        { description: 'The status of the report file.' },
      ),
    ),
    urls: Type.Optional(
      Type.Object(
        {
          apiUrl: Type.Optional(
            Type.String({
              description: 'The URL for downloading the report data through the API.',
            }),
          ),
          browserUrl: Type.Optional(
            Type.String({
              description: 'The URL for downloading the report data through a browser.',
            }),
          ),
        },
        { description: 'The URLs where the completed report file can be downloaded.' },
      ),
    ),
  },
  {
    ref: 'File',
    description:
      'Represents a File resource. A file contains the metadata for a report run. It shows the status of the run and holds the URLs to the generated report data if the run is finished and the status is "REPORT_AVAILABLE".',
  },
)

export type File = Static<typeof FileSchema>

export const FileListSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    items: Type.Optional(
      Type.Array(FileSchema, { description: 'The files returned in this response.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#fileList".',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Continuation token used to page through files. To retrieve the next page of results, set the next request\'s "pageToken" to the value of this field. The page token is only valid for a limited amount of time and should not be persisted.',
      }),
    ),
  },
  { ref: 'FileList', description: 'List of files for a report.' },
)

export type FileList = Static<typeof FileListSchema>

export const FlightSchema = Type.Object(
  {
    endDate: Type.Optional(Type.String({ format: 'date' })),
    rateOrCost: Type.Optional(Type.String({ description: 'Rate or cost of this flight.' })),
    startDate: Type.Optional(Type.String({ format: 'date' })),
    units: Type.Optional(Type.String({ description: 'Units of this flight.' })),
  },
  { ref: 'Flight', description: 'Flight' },
)

export type Flight = Static<typeof FlightSchema>

export const FloodlightActivitiesGenerateTagResponseSchema = Type.Object(
  {
    floodlightActivityTag: Type.Optional(
      Type.String({
        description:
          'Generated tag for this Floodlight activity. For global site tags, this is the event snippet.',
      }),
    ),
    globalSiteTagGlobalSnippet: Type.Optional(
      Type.String({
        description:
          'The global snippet section of a global site tag. The global site tag sets new cookies on your domain, which will store a unique identifier for a user or the ad click that brought the user to your site. Learn more.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightActivitiesGenerateTagResponse".',
      }),
    ),
  },
  {
    ref: 'FloodlightActivitiesGenerateTagResponse',
    description: 'Floodlight Activity GenerateTag Response',
  },
)

export type FloodlightActivitiesGenerateTagResponse = Static<
  typeof FloodlightActivitiesGenerateTagResponseSchema
>

export const FloodlightActivityDynamicTagSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'ID of this dynamic tag. This is a read-only, auto-generated field.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of this tag.' })),
    tag: Type.Optional(Type.String({ description: 'Tag code.' })),
  },
  { ref: 'FloodlightActivityDynamicTag', description: 'Dynamic Tag' },
)

export type FloodlightActivityDynamicTag = Static<typeof FloodlightActivityDynamicTagSchema>

export const FloodlightActivityPublisherDynamicTagSchema = Type.Object(
  {
    clickThrough: Type.Optional(
      Type.Boolean({ description: 'Whether this tag is applicable only for click-throughs.' }),
    ),
    directorySiteId: Type.Optional(
      Type.String({
        description:
          'Directory site ID of this dynamic tag. This is a write-only field that can be used as an alternative to the siteId field. When this resource is retrieved, only the siteId field will be populated.',
      }),
    ),
    dynamicTag: Type.Optional(FloodlightActivityDynamicTagSchema),
    siteId: Type.Optional(Type.String({ description: 'Site ID of this dynamic tag.' })),
    siteIdDimensionValue: Type.Optional(DimensionValueSchema),
    viewThrough: Type.Optional(
      Type.Boolean({ description: 'Whether this tag is applicable only for view-throughs.' }),
    ),
  },
  { ref: 'FloodlightActivityPublisherDynamicTag', description: 'Publisher Dynamic Tag' },
)

export type FloodlightActivityPublisherDynamicTag = Static<
  typeof FloodlightActivityPublisherDynamicTagSchema
>

export const FloodlightActivitySchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({
        description:
          'Account ID of this floodlight activity. This is a read-only field that can be left blank.',
      }),
    ),
    advertiserId: Type.Optional(
      Type.String({
        description:
          "Advertiser ID of this floodlight activity. If this field is left blank, the value will be copied over either from the activity group's advertiser or the existing activity's advertiser.",
      }),
    ),
    advertiserIdDimensionValue: Type.Optional(DimensionValueSchema),
    attributionEnabled: Type.Optional(
      Type.Boolean({ description: 'Whether the activity is enabled for attribution.' }),
    ),
    cacheBustingType: Type.Optional(
      Type.Union(
        [
          Type.Literal('JAVASCRIPT'),
          Type.Literal('ACTIVE_SERVER_PAGE'),
          Type.Literal('JSP'),
          Type.Literal('PHP'),
          Type.Literal('COLD_FUSION'),
        ],
        {
          description:
            'Code type used for cache busting in the generated tag. Applicable only when floodlightActivityGroupType is COUNTER and countingMethod is STANDARD_COUNTING or UNIQUE_COUNTING.',
        },
      ),
    ),
    countingMethod: Type.Optional(
      Type.Union(
        [
          Type.Literal('STANDARD_COUNTING'),
          Type.Literal('UNIQUE_COUNTING'),
          Type.Literal('SESSION_COUNTING'),
          Type.Literal('TRANSACTIONS_COUNTING'),
          Type.Literal('ITEMS_SOLD_COUNTING'),
        ],
        {
          description:
            'Counting method for conversions for this floodlight activity. This is a required field.',
        },
      ),
    ),
    defaultTags: Type.Optional(
      Type.Array(FloodlightActivityDynamicTagSchema, { description: 'Dynamic floodlight tags.' }),
    ),
    expectedUrl: Type.Optional(
      Type.String({
        description:
          'URL where this tag will be deployed. If specified, must be less than 256 characters long.',
      }),
    ),
    floodlightActivityGroupId: Type.Optional(
      Type.String({
        description:
          'Floodlight activity group ID of this floodlight activity. This is a required field.',
      }),
    ),
    floodlightActivityGroupName: Type.Optional(
      Type.String({
        description: 'Name of the associated floodlight activity group. This is a read-only field.',
      }),
    ),
    floodlightActivityGroupTagString: Type.Optional(
      Type.String({
        description:
          'Tag string of the associated floodlight activity group. This is a read-only field.',
      }),
    ),
    floodlightActivityGroupType: Type.Optional(
      Type.Union([Type.Literal('COUNTER'), Type.Literal('SALE')], {
        description: 'Type of the associated floodlight activity group. This is a read-only field.',
      }),
    ),
    floodlightConfigurationId: Type.Optional(
      Type.String({
        description:
          "Floodlight configuration ID of this floodlight activity. If this field is left blank, the value will be copied over either from the activity group's floodlight configuration or from the existing activity's floodlight configuration.",
      }),
    ),
    floodlightConfigurationIdDimensionValue: Type.Optional(DimensionValueSchema),
    floodlightTagType: Type.Optional(
      Type.Union([Type.Literal('IFRAME'), Type.Literal('IMAGE'), Type.Literal('GLOBAL_SITE_TAG')], {
        description:
          'The type of Floodlight tag this activity will generate. This is a required field.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'ID of this floodlight activity. This is a read-only, auto-generated field.',
      }),
    ),
    idDimensionValue: Type.Optional(DimensionValueSchema),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightActivity".',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of this floodlight activity. This is a required field. Must be less than 129 characters long and cannot contain quotes.',
      }),
    ),
    notes: Type.Optional(
      Type.String({ description: 'General notes or implementation instructions for the tag.' }),
    ),
    publisherTags: Type.Optional(
      Type.Array(FloodlightActivityPublisherDynamicTagSchema, {
        description: 'Publisher dynamic floodlight tags.',
      }),
    ),
    secure: Type.Optional(Type.Boolean({ description: 'Whether this tag should use SSL.' })),
    sslCompliant: Type.Optional(
      Type.Boolean({
        description:
          'Whether the floodlight activity is SSL-compliant. This is a read-only field, its value detected by the system from the floodlight tags.',
      }),
    ),
    sslRequired: Type.Optional(
      Type.Boolean({ description: 'Whether this floodlight activity must be SSL-compliant.' }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('ACTIVE'),
          Type.Literal('ARCHIVED_AND_DISABLED'),
          Type.Literal('ARCHIVED'),
          Type.Literal('DISABLED_POLICY'),
        ],
        {
          description:
            'The status of the activity. This can only be set to ACTIVE or ARCHIVED_AND_DISABLED. The ARCHIVED status is no longer supported and cannot be set for Floodlight activities. The DISABLED_POLICY status indicates that a Floodlight activity is violating Google policy. Contact your account manager for more information.',
        },
      ),
    ),
    subaccountId: Type.Optional(
      Type.String({
        description:
          'Subaccount ID of this floodlight activity. This is a read-only field that can be left blank.',
      }),
    ),
    tagFormat: Type.Optional(
      Type.Union([Type.Literal('HTML'), Type.Literal('XHTML')], {
        description:
          'Tag format type for the floodlight activity. If left blank, the tag format will default to HTML.',
      }),
    ),
    tagString: Type.Optional(
      Type.String({
        description:
          'Value of the cat= parameter in the floodlight tag, which the ad servers use to identify the activity. This is optional: if empty, a new tag string will be generated for you. This string must be 1 to 8 characters long, with valid characters being a-z0-9[ _ ]. This tag string must also be unique among activities of the same activity group. This field is read-only after insertion.',
      }),
    ),
    userDefinedVariableTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('U1'),
          Type.Literal('U2'),
          Type.Literal('U3'),
          Type.Literal('U4'),
          Type.Literal('U5'),
          Type.Literal('U6'),
          Type.Literal('U7'),
          Type.Literal('U8'),
          Type.Literal('U9'),
          Type.Literal('U10'),
          Type.Literal('U11'),
          Type.Literal('U12'),
          Type.Literal('U13'),
          Type.Literal('U14'),
          Type.Literal('U15'),
          Type.Literal('U16'),
          Type.Literal('U17'),
          Type.Literal('U18'),
          Type.Literal('U19'),
          Type.Literal('U20'),
          Type.Literal('U21'),
          Type.Literal('U22'),
          Type.Literal('U23'),
          Type.Literal('U24'),
          Type.Literal('U25'),
          Type.Literal('U26'),
          Type.Literal('U27'),
          Type.Literal('U28'),
          Type.Literal('U29'),
          Type.Literal('U30'),
          Type.Literal('U31'),
          Type.Literal('U32'),
          Type.Literal('U33'),
          Type.Literal('U34'),
          Type.Literal('U35'),
          Type.Literal('U36'),
          Type.Literal('U37'),
          Type.Literal('U38'),
          Type.Literal('U39'),
          Type.Literal('U40'),
          Type.Literal('U41'),
          Type.Literal('U42'),
          Type.Literal('U43'),
          Type.Literal('U44'),
          Type.Literal('U45'),
          Type.Literal('U46'),
          Type.Literal('U47'),
          Type.Literal('U48'),
          Type.Literal('U49'),
          Type.Literal('U50'),
          Type.Literal('U51'),
          Type.Literal('U52'),
          Type.Literal('U53'),
          Type.Literal('U54'),
          Type.Literal('U55'),
          Type.Literal('U56'),
          Type.Literal('U57'),
          Type.Literal('U58'),
          Type.Literal('U59'),
          Type.Literal('U60'),
          Type.Literal('U61'),
          Type.Literal('U62'),
          Type.Literal('U63'),
          Type.Literal('U64'),
          Type.Literal('U65'),
          Type.Literal('U66'),
          Type.Literal('U67'),
          Type.Literal('U68'),
          Type.Literal('U69'),
          Type.Literal('U70'),
          Type.Literal('U71'),
          Type.Literal('U72'),
          Type.Literal('U73'),
          Type.Literal('U74'),
          Type.Literal('U75'),
          Type.Literal('U76'),
          Type.Literal('U77'),
          Type.Literal('U78'),
          Type.Literal('U79'),
          Type.Literal('U80'),
          Type.Literal('U81'),
          Type.Literal('U82'),
          Type.Literal('U83'),
          Type.Literal('U84'),
          Type.Literal('U85'),
          Type.Literal('U86'),
          Type.Literal('U87'),
          Type.Literal('U88'),
          Type.Literal('U89'),
          Type.Literal('U90'),
          Type.Literal('U91'),
          Type.Literal('U92'),
          Type.Literal('U93'),
          Type.Literal('U94'),
          Type.Literal('U95'),
          Type.Literal('U96'),
          Type.Literal('U97'),
          Type.Literal('U98'),
          Type.Literal('U99'),
          Type.Literal('U100'),
        ]),
        {
          description:
            'List of the user-defined variables used by this conversion tag. These map to the "u[1-100]=" in the tags. Each of these can have a user defined type. Acceptable values are U1 to U100, inclusive. ',
        },
      ),
    ),
  },
  { ref: 'FloodlightActivity', description: 'Contains properties of a Floodlight activity.' },
)

export type FloodlightActivity = Static<typeof FloodlightActivitySchema>

export const FloodlightActivitiesListResponseSchema = Type.Object(
  {
    floodlightActivities: Type.Optional(
      Type.Array(FloodlightActivitySchema, { description: 'Floodlight activity collection.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightActivitiesListResponse".',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
  },
  { ref: 'FloodlightActivitiesListResponse', description: 'Floodlight Activity List Response' },
)

export type FloodlightActivitiesListResponse = Static<typeof FloodlightActivitiesListResponseSchema>

export const FloodlightActivityGroupSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({
        description:
          'Account ID of this floodlight activity group. This is a read-only field that can be left blank.',
      }),
    ),
    advertiserId: Type.Optional(
      Type.String({
        description:
          "Advertiser ID of this floodlight activity group. If this field is left blank, the value will be copied over either from the floodlight configuration's advertiser or from the existing activity group's advertiser.",
      }),
    ),
    advertiserIdDimensionValue: Type.Optional(DimensionValueSchema),
    floodlightConfigurationId: Type.Optional(
      Type.String({
        description:
          'Floodlight configuration ID of this floodlight activity group. This is a required field.',
      }),
    ),
    floodlightConfigurationIdDimensionValue: Type.Optional(DimensionValueSchema),
    id: Type.Optional(
      Type.String({
        description:
          'ID of this floodlight activity group. This is a read-only, auto-generated field.',
      }),
    ),
    idDimensionValue: Type.Optional(DimensionValueSchema),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightActivityGroup".',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of this floodlight activity group. This is a required field. Must be less than 65 characters long and cannot contain quotes.',
      }),
    ),
    subaccountId: Type.Optional(
      Type.String({
        description:
          'Subaccount ID of this floodlight activity group. This is a read-only field that can be left blank.',
      }),
    ),
    tagString: Type.Optional(
      Type.String({
        description:
          'Value of the type= parameter in the floodlight tag, which the ad servers use to identify the activity group that the activity belongs to. This is optional: if empty, a new tag string will be generated for you. This string must be 1 to 8 characters long, with valid characters being a-z0-9[ _ ]. This tag string must also be unique among activity groups of the same floodlight configuration. This field is read-only after insertion.',
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('COUNTER'), Type.Literal('SALE')], {
        description:
          'Type of the floodlight activity group. This is a required field that is read-only after insertion.',
      }),
    ),
  },
  {
    ref: 'FloodlightActivityGroup',
    description: 'Contains properties of a Floodlight activity group.',
  },
)

export type FloodlightActivityGroup = Static<typeof FloodlightActivityGroupSchema>

export const FloodlightActivityGroupsListResponseSchema = Type.Object(
  {
    floodlightActivityGroups: Type.Optional(
      Type.Array(FloodlightActivityGroupSchema, {
        description: 'Floodlight activity group collection.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightActivityGroupsListResponse".',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
  },
  {
    ref: 'FloodlightActivityGroupsListResponse',
    description: 'Floodlight Activity Group List Response',
  },
)

export type FloodlightActivityGroupsListResponse = Static<
  typeof FloodlightActivityGroupsListResponseSchema
>

export const OmnitureSettingsSchema = Type.Object(
  {
    omnitureCostDataEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether placement cost data will be sent to Omniture. This property can be enabled only if omnitureIntegrationEnabled is true.',
      }),
    ),
    omnitureIntegrationEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether Omniture integration is enabled. This property can be enabled only when the "Advanced Ad Serving" account setting is enabled.',
      }),
    ),
  },
  { ref: 'OmnitureSettings', description: 'Omniture Integration Settings.' },
)

export type OmnitureSettings = Static<typeof OmnitureSettingsSchema>

export const TagSettingsSchema = Type.Object(
  {
    dynamicTagEnabled: Type.Optional(
      Type.Boolean({ description: 'Whether dynamic floodlight tags are enabled.' }),
    ),
    imageTagEnabled: Type.Optional(
      Type.Boolean({ description: 'Whether image tags are enabled.' }),
    ),
  },
  { ref: 'TagSettings', description: 'Dynamic and Image Tag Settings.' },
)

export type TagSettings = Static<typeof TagSettingsSchema>

export const ThirdPartyAuthenticationTokenSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'Name of the third-party authentication token.' }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'Value of the third-party authentication token. This is a read-only, auto-generated field.',
      }),
    ),
  },
  { ref: 'ThirdPartyAuthenticationToken', description: 'Third Party Authentication Token' },
)

export type ThirdPartyAuthenticationToken = Static<typeof ThirdPartyAuthenticationTokenSchema>

export const UserDefinedVariableConfigurationSchema = Type.Object(
  {
    dataType: Type.Optional(
      Type.Union([Type.Literal('STRING'), Type.Literal('NUMBER')], {
        description: 'Data type for the variable. This is a required field.',
      }),
    ),
    reportName: Type.Optional(
      Type.String({
        description:
          'User-friendly name for the variable which will appear in reports. This is a required field, must be less than 64 characters long, and cannot contain the following characters: ""<>".',
      }),
    ),
    variableType: Type.Optional(
      Type.Union(
        [
          Type.Literal('U1'),
          Type.Literal('U2'),
          Type.Literal('U3'),
          Type.Literal('U4'),
          Type.Literal('U5'),
          Type.Literal('U6'),
          Type.Literal('U7'),
          Type.Literal('U8'),
          Type.Literal('U9'),
          Type.Literal('U10'),
          Type.Literal('U11'),
          Type.Literal('U12'),
          Type.Literal('U13'),
          Type.Literal('U14'),
          Type.Literal('U15'),
          Type.Literal('U16'),
          Type.Literal('U17'),
          Type.Literal('U18'),
          Type.Literal('U19'),
          Type.Literal('U20'),
          Type.Literal('U21'),
          Type.Literal('U22'),
          Type.Literal('U23'),
          Type.Literal('U24'),
          Type.Literal('U25'),
          Type.Literal('U26'),
          Type.Literal('U27'),
          Type.Literal('U28'),
          Type.Literal('U29'),
          Type.Literal('U30'),
          Type.Literal('U31'),
          Type.Literal('U32'),
          Type.Literal('U33'),
          Type.Literal('U34'),
          Type.Literal('U35'),
          Type.Literal('U36'),
          Type.Literal('U37'),
          Type.Literal('U38'),
          Type.Literal('U39'),
          Type.Literal('U40'),
          Type.Literal('U41'),
          Type.Literal('U42'),
          Type.Literal('U43'),
          Type.Literal('U44'),
          Type.Literal('U45'),
          Type.Literal('U46'),
          Type.Literal('U47'),
          Type.Literal('U48'),
          Type.Literal('U49'),
          Type.Literal('U50'),
          Type.Literal('U51'),
          Type.Literal('U52'),
          Type.Literal('U53'),
          Type.Literal('U54'),
          Type.Literal('U55'),
          Type.Literal('U56'),
          Type.Literal('U57'),
          Type.Literal('U58'),
          Type.Literal('U59'),
          Type.Literal('U60'),
          Type.Literal('U61'),
          Type.Literal('U62'),
          Type.Literal('U63'),
          Type.Literal('U64'),
          Type.Literal('U65'),
          Type.Literal('U66'),
          Type.Literal('U67'),
          Type.Literal('U68'),
          Type.Literal('U69'),
          Type.Literal('U70'),
          Type.Literal('U71'),
          Type.Literal('U72'),
          Type.Literal('U73'),
          Type.Literal('U74'),
          Type.Literal('U75'),
          Type.Literal('U76'),
          Type.Literal('U77'),
          Type.Literal('U78'),
          Type.Literal('U79'),
          Type.Literal('U80'),
          Type.Literal('U81'),
          Type.Literal('U82'),
          Type.Literal('U83'),
          Type.Literal('U84'),
          Type.Literal('U85'),
          Type.Literal('U86'),
          Type.Literal('U87'),
          Type.Literal('U88'),
          Type.Literal('U89'),
          Type.Literal('U90'),
          Type.Literal('U91'),
          Type.Literal('U92'),
          Type.Literal('U93'),
          Type.Literal('U94'),
          Type.Literal('U95'),
          Type.Literal('U96'),
          Type.Literal('U97'),
          Type.Literal('U98'),
          Type.Literal('U99'),
          Type.Literal('U100'),
        ],
        { description: 'Variable name in the tag. This is a required field.' },
      ),
    ),
  },
  { ref: 'UserDefinedVariableConfiguration', description: 'User Defined Variable configuration.' },
)

export type UserDefinedVariableConfiguration = Static<typeof UserDefinedVariableConfigurationSchema>

export const FloodlightConfigurationSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({
        description:
          'Account ID of this floodlight configuration. This is a read-only field that can be left blank.',
      }),
    ),
    advertiserId: Type.Optional(
      Type.String({
        description: 'Advertiser ID of the parent advertiser of this floodlight configuration.',
      }),
    ),
    advertiserIdDimensionValue: Type.Optional(DimensionValueSchema),
    analyticsDataSharingEnabled: Type.Optional(
      Type.Boolean({ description: 'Whether advertiser data is shared with Google Analytics.' }),
    ),
    customViewabilityMetric: Type.Optional(CustomViewabilityMetricSchema),
    exposureToConversionEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether the exposure-to-conversion report is enabled. This report shows detailed pathway information on up to 10 of the most recent ad exposures seen by a user before converting.',
      }),
    ),
    firstDayOfWeek: Type.Optional(
      Type.Union([Type.Literal('MONDAY'), Type.Literal('SUNDAY')], {
        description:
          'Day that will be counted as the first day of the week in reports. This is a required field.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'ID of this floodlight configuration. This is a read-only, auto-generated field.',
      }),
    ),
    idDimensionValue: Type.Optional(DimensionValueSchema),
    inAppAttributionTrackingEnabled: Type.Optional(
      Type.Boolean({ description: 'Whether in-app attribution tracking is enabled.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightConfiguration".',
      }),
    ),
    lookbackConfiguration: Type.Optional(LookbackConfigurationSchema),
    naturalSearchConversionAttributionOption: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCLUDE_NATURAL_SEARCH_CONVERSION_ATTRIBUTION'),
          Type.Literal('INCLUDE_NATURAL_SEARCH_CONVERSION_ATTRIBUTION'),
          Type.Literal('INCLUDE_NATURAL_SEARCH_TIERED_CONVERSION_ATTRIBUTION'),
        ],
        { description: 'Types of attribution options for natural search conversions.' },
      ),
    ),
    omnitureSettings: Type.Optional(OmnitureSettingsSchema),
    subaccountId: Type.Optional(
      Type.String({
        description:
          'Subaccount ID of this floodlight configuration. This is a read-only field that can be left blank.',
      }),
    ),
    tagSettings: Type.Optional(TagSettingsSchema),
    thirdPartyAuthenticationTokens: Type.Optional(
      Type.Array(ThirdPartyAuthenticationTokenSchema, {
        description: 'List of third-party authentication tokens enabled for this configuration.',
      }),
    ),
    userDefinedVariableConfigurations: Type.Optional(
      Type.Array(UserDefinedVariableConfigurationSchema, {
        description: 'List of user defined variables enabled for this configuration.',
      }),
    ),
  },
  {
    ref: 'FloodlightConfiguration',
    description: 'Contains properties of a Floodlight configuration.',
  },
)

export type FloodlightConfiguration = Static<typeof FloodlightConfigurationSchema>

export const FloodlightConfigurationsListResponseSchema = Type.Object(
  {
    floodlightConfigurations: Type.Optional(
      Type.Array(FloodlightConfigurationSchema, {
        description: 'Floodlight configuration collection.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightConfigurationsListResponse".',
      }),
    ),
  },
  {
    ref: 'FloodlightConfigurationsListResponse',
    description: 'Floodlight Configuration List Response',
  },
)

export type FloodlightConfigurationsListResponse = Static<
  typeof FloodlightConfigurationsListResponseSchema
>

export const PricingSchema = Type.Object(
  {
    capCostType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PLANNING_PLACEMENT_CAP_COST_TYPE_NONE'),
          Type.Literal('PLANNING_PLACEMENT_CAP_COST_TYPE_MONTHLY'),
          Type.Literal('PLANNING_PLACEMENT_CAP_COST_TYPE_CUMULATIVE'),
        ],
        { description: 'Cap cost type of this inventory item.' },
      ),
    ),
    endDate: Type.Optional(Type.String({ format: 'date' })),
    flights: Type.Optional(
      Type.Array(FlightSchema, {
        description:
          'Flights of this inventory item. A flight (a.k.a. pricing period) represents the inventory item pricing information for a specific period of time.',
      }),
    ),
    groupType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PLANNING_PLACEMENT_GROUP_TYPE_PACKAGE'),
          Type.Literal('PLANNING_PLACEMENT_GROUP_TYPE_ROADBLOCK'),
        ],
        {
          description:
            'Group type of this inventory item if it represents a placement group. Is null otherwise. There are two type of placement groups: PLANNING_PLACEMENT_GROUP_TYPE_PACKAGE is a simple group of inventory items that acts as a single pricing point for a group of tags. PLANNING_PLACEMENT_GROUP_TYPE_ROADBLOCK is a group of inventory items that not only acts as a single pricing point, but also assumes that all the tags in it will be served at the same time. A roadblock requires one of its assigned inventory items to be marked as primary.',
        },
      ),
    ),
    pricingType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PLANNING_PLACEMENT_PRICING_TYPE_IMPRESSIONS'),
          Type.Literal('PLANNING_PLACEMENT_PRICING_TYPE_CPM'),
          Type.Literal('PLANNING_PLACEMENT_PRICING_TYPE_CLICKS'),
          Type.Literal('PLANNING_PLACEMENT_PRICING_TYPE_CPC'),
          Type.Literal('PLANNING_PLACEMENT_PRICING_TYPE_CPA'),
          Type.Literal('PLANNING_PLACEMENT_PRICING_TYPE_FLAT_RATE_IMPRESSIONS'),
          Type.Literal('PLANNING_PLACEMENT_PRICING_TYPE_FLAT_RATE_CLICKS'),
          Type.Literal('PLANNING_PLACEMENT_PRICING_TYPE_CPM_ACTIVEVIEW'),
        ],
        { description: 'Pricing type of this inventory item.' },
      ),
    ),
    startDate: Type.Optional(Type.String({ format: 'date' })),
  },
  { ref: 'Pricing', description: 'Pricing Information' },
)

export type Pricing = Static<typeof PricingSchema>

export const InventoryItemSchema = Type.Object(
  {
    accountId: Type.Optional(Type.String({ description: 'Account ID of this inventory item.' })),
    adSlots: Type.Optional(
      Type.Array(AdSlotSchema, {
        description:
          'Ad slots of this inventory item. If this inventory item represents a standalone placement, there will be exactly one ad slot. If this inventory item represents a placement group, there will be more than one ad slot, each representing one child placement in that placement group.',
      }),
    ),
    advertiserId: Type.Optional(
      Type.String({ description: 'Advertiser ID of this inventory item.' }),
    ),
    contentCategoryId: Type.Optional(
      Type.String({ description: 'Content category ID of this inventory item.' }),
    ),
    estimatedClickThroughRate: Type.Optional(
      Type.String({ description: 'Estimated click-through rate of this inventory item.' }),
    ),
    estimatedConversionRate: Type.Optional(
      Type.String({ description: 'Estimated conversion rate of this inventory item.' }),
    ),
    id: Type.Optional(Type.String({ description: 'ID of this inventory item.' })),
    inPlan: Type.Optional(Type.Boolean({ description: 'Whether this inventory item is in plan.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#inventoryItem".',
      }),
    ),
    lastModifiedInfo: Type.Optional(LastModifiedInfoSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Name of this inventory item. For standalone inventory items, this is the same name as that of its only ad slot. For group inventory items, this can differ from the name of any of its ad slots.',
      }),
    ),
    negotiationChannelId: Type.Optional(
      Type.String({ description: 'Negotiation channel ID of this inventory item.' }),
    ),
    orderId: Type.Optional(Type.String({ description: 'Order ID of this inventory item.' })),
    placementStrategyId: Type.Optional(
      Type.String({ description: 'Placement strategy ID of this inventory item.' }),
    ),
    pricing: Type.Optional(PricingSchema),
    projectId: Type.Optional(Type.String({ description: 'Project ID of this inventory item.' })),
    rfpId: Type.Optional(Type.String({ description: 'RFP ID of this inventory item.' })),
    siteId: Type.Optional(
      Type.String({ description: 'ID of the site this inventory item is associated with.' }),
    ),
    subaccountId: Type.Optional(
      Type.String({ description: 'Subaccount ID of this inventory item.' }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('PLANNING_PLACEMENT_TYPE_REGULAR'),
          Type.Literal('PLANNING_PLACEMENT_TYPE_CREDIT'),
        ],
        { description: 'Type of inventory item.' },
      ),
    ),
  },
  { ref: 'InventoryItem', description: 'Represents a buy from the Planning inventory store.' },
)

export type InventoryItem = Static<typeof InventoryItemSchema>

export const InventoryItemsListResponseSchema = Type.Object(
  {
    inventoryItems: Type.Optional(
      Type.Array(InventoryItemSchema, { description: 'Inventory item collection' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#inventoryItemsListResponse".',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
  },
  { ref: 'InventoryItemsListResponse', description: 'Inventory item List Response' },
)

export type InventoryItemsListResponse = Static<typeof InventoryItemsListResponseSchema>

export const LanguagesListResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#languagesListResponse".',
      }),
    ),
    languages: Type.Optional(Type.Array(LanguageSchema, { description: 'Language collection.' })),
  },
  { ref: 'LanguagesListResponse', description: 'Language List Response' },
)

export type LanguagesListResponse = Static<typeof LanguagesListResponseSchema>

export const ListPopulationTermSchema = Type.Object(
  {
    contains: Type.Optional(
      Type.Boolean({
        description:
          'Will be true if the term should check if the user is in the list and false if the term should check if the user is not in the list. This field is only relevant when type is set to LIST_MEMBERSHIP_TERM. False by default.',
      }),
    ),
    negation: Type.Optional(
      Type.Boolean({
        description:
          'Whether to negate the comparison result of this term during rule evaluation. This field is only relevant when type is left unset or set to CUSTOM_VARIABLE_TERM or REFERRER_TERM.',
      }),
    ),
    operator: Type.Optional(
      Type.Union(
        [
          Type.Literal('NUM_EQUALS'),
          Type.Literal('NUM_LESS_THAN'),
          Type.Literal('NUM_LESS_THAN_EQUAL'),
          Type.Literal('NUM_GREATER_THAN'),
          Type.Literal('NUM_GREATER_THAN_EQUAL'),
          Type.Literal('STRING_EQUALS'),
          Type.Literal('STRING_CONTAINS'),
        ],
        {
          description:
            'Comparison operator of this term. This field is only relevant when type is left unset or set to CUSTOM_VARIABLE_TERM or REFERRER_TERM.',
        },
      ),
    ),
    remarketingListId: Type.Optional(
      Type.String({
        description:
          'ID of the list in question. This field is only relevant when type is set to LIST_MEMBERSHIP_TERM.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('CUSTOM_VARIABLE_TERM'),
          Type.Literal('LIST_MEMBERSHIP_TERM'),
          Type.Literal('REFERRER_TERM'),
        ],
        {
          description:
            'List population term type determines the applicable fields in this object. If left unset or set to CUSTOM_VARIABLE_TERM, then variableName, variableFriendlyName, operator, value, and negation are applicable. If set to LIST_MEMBERSHIP_TERM then remarketingListId and contains are applicable. If set to REFERRER_TERM then operator, value, and negation are applicable.',
        },
      ),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'Literal to compare the variable to. This field is only relevant when type is left unset or set to CUSTOM_VARIABLE_TERM or REFERRER_TERM.',
      }),
    ),
    variableFriendlyName: Type.Optional(
      Type.String({
        description:
          "Friendly name of this term's variable. This is a read-only, auto-generated field. This field is only relevant when type is left unset or set to CUSTOM_VARIABLE_TERM.",
      }),
    ),
    variableName: Type.Optional(
      Type.String({
        description:
          'Name of the variable (U1, U2, etc.) being compared in this term. This field is only relevant when type is set to null, CUSTOM_VARIABLE_TERM or REFERRER_TERM.',
      }),
    ),
  },
  { ref: 'ListPopulationTerm', description: 'Remarketing List Population Rule Term.' },
)

export type ListPopulationTerm = Static<typeof ListPopulationTermSchema>

export const ListPopulationClauseSchema = Type.Object(
  {
    terms: Type.Optional(
      Type.Array(ListPopulationTermSchema, {
        description:
          'Terms of this list population clause. Each clause is made up of list population terms representing constraints and are joined by ORs.',
      }),
    ),
  },
  {
    ref: 'ListPopulationClause',
    description:
      'A group clause made up of list population terms representing constraints joined by ORs.',
  },
)

export type ListPopulationClause = Static<typeof ListPopulationClauseSchema>

export const ListPopulationRuleSchema = Type.Object(
  {
    floodlightActivityId: Type.Optional(
      Type.String({
        description:
          'Floodlight activity ID associated with this rule. This field can be left blank.',
      }),
    ),
    floodlightActivityName: Type.Optional(
      Type.String({
        description:
          'Name of floodlight activity associated with this rule. This is a read-only, auto-generated field.',
      }),
    ),
    listPopulationClauses: Type.Optional(
      Type.Array(ListPopulationClauseSchema, {
        description:
          'Clauses that make up this list population rule. Clauses are joined by ANDs, and the clauses themselves are made up of list population terms which are joined by ORs.',
      }),
    ),
  },
  { ref: 'ListPopulationRule', description: 'Remarketing List Population Rule.' },
)

export type ListPopulationRule = Static<typeof ListPopulationRuleSchema>

export const MetrosListResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#metrosListResponse".',
      }),
    ),
    metros: Type.Optional(Type.Array(MetroSchema, { description: 'Metro collection.' })),
  },
  { ref: 'MetrosListResponse', description: 'Metro List Response' },
)

export type MetrosListResponse = Static<typeof MetrosListResponseSchema>

export const MobileAppsListResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#mobileAppsListResponse".',
      }),
    ),
    mobileApps: Type.Optional(
      Type.Array(MobileAppSchema, { description: 'Mobile apps collection.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
  },
  { ref: 'MobileAppsListResponse', description: 'Mobile app List Response' },
)

export type MobileAppsListResponse = Static<typeof MobileAppsListResponseSchema>

export const MobileCarriersListResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#mobileCarriersListResponse".',
      }),
    ),
    mobileCarriers: Type.Optional(
      Type.Array(MobileCarrierSchema, { description: 'Mobile carrier collection.' }),
    ),
  },
  { ref: 'MobileCarriersListResponse', description: 'Mobile Carrier List Response' },
)

export type MobileCarriersListResponse = Static<typeof MobileCarriersListResponseSchema>

export const OperatingSystemVersionsListResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#operatingSystemVersionsListResponse".',
      }),
    ),
    operatingSystemVersions: Type.Optional(
      Type.Array(OperatingSystemVersionSchema, {
        description: 'Operating system version collection.',
      }),
    ),
  },
  {
    ref: 'OperatingSystemVersionsListResponse',
    description: 'Operating System Version List Response',
  },
)

export type OperatingSystemVersionsListResponse = Static<
  typeof OperatingSystemVersionsListResponseSchema
>

export const OperatingSystemsListResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#operatingSystemsListResponse".',
      }),
    ),
    operatingSystems: Type.Optional(
      Type.Array(OperatingSystemSchema, { description: 'Operating system collection.' }),
    ),
  },
  { ref: 'OperatingSystemsListResponse', description: 'Operating System List Response' },
)

export type OperatingSystemsListResponse = Static<typeof OperatingSystemsListResponseSchema>

export const OrderContactSchema = Type.Object(
  {
    contactInfo: Type.Optional(
      Type.String({
        description:
          'Free-form information about this contact. It could be any information related to this contact in addition to type, title, name, and signature user profile ID.',
      }),
    ),
    contactName: Type.Optional(Type.String({ description: 'Name of this contact.' })),
    contactTitle: Type.Optional(Type.String({ description: 'Title of this contact.' })),
    contactType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PLANNING_ORDER_CONTACT_BUYER_CONTACT'),
          Type.Literal('PLANNING_ORDER_CONTACT_BUYER_BILLING_CONTACT'),
          Type.Literal('PLANNING_ORDER_CONTACT_SELLER_CONTACT'),
        ],
        { description: 'Type of this contact.' },
      ),
    ),
    signatureUserProfileId: Type.Optional(
      Type.String({
        description:
          'ID of the user profile containing the signature that will be embedded into order documents.',
      }),
    ),
  },
  { ref: 'OrderContact', description: 'Contact of an order.' },
)

export type OrderContact = Static<typeof OrderContactSchema>

export const OrderSchema = Type.Object(
  {
    accountId: Type.Optional(Type.String({ description: 'Account ID of this order.' })),
    advertiserId: Type.Optional(Type.String({ description: 'Advertiser ID of this order.' })),
    approverUserProfileIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'IDs for users that have to approve documents created for this order.',
      }),
    ),
    buyerInvoiceId: Type.Optional(
      Type.String({ description: 'Buyer invoice ID associated with this order.' }),
    ),
    buyerOrganizationName: Type.Optional(
      Type.String({ description: 'Name of the buyer organization.' }),
    ),
    comments: Type.Optional(Type.String({ description: 'Comments in this order.' })),
    contacts: Type.Optional(
      Type.Array(OrderContactSchema, { description: 'Contacts for this order.' }),
    ),
    id: Type.Optional(
      Type.String({ description: 'ID of this order. This is a read-only, auto-generated field.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#order".',
      }),
    ),
    lastModifiedInfo: Type.Optional(LastModifiedInfoSchema),
    name: Type.Optional(Type.String({ description: 'Name of this order.' })),
    notes: Type.Optional(Type.String({ description: 'Notes of this order.' })),
    planningTermId: Type.Optional(
      Type.String({ description: 'ID of the terms and conditions template used in this order.' }),
    ),
    projectId: Type.Optional(Type.String({ description: 'Project ID of this order.' })),
    sellerOrderId: Type.Optional(
      Type.String({ description: 'Seller order ID associated with this order.' }),
    ),
    sellerOrganizationName: Type.Optional(
      Type.String({ description: 'Name of the seller organization.' }),
    ),
    siteId: Type.Optional(
      Type.Array(Type.String(), { description: 'Site IDs this order is associated with.' }),
    ),
    siteNames: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Free-form site names this order is associated with.',
      }),
    ),
    subaccountId: Type.Optional(Type.String({ description: 'Subaccount ID of this order.' })),
    termsAndConditions: Type.Optional(
      Type.String({ description: 'Terms and conditions of this order.' }),
    ),
  },
  { ref: 'Order', description: 'Describes properties of a Planning order.' },
)

export type Order = Static<typeof OrderSchema>

export const OrderDocumentSchema = Type.Object(
  {
    accountId: Type.Optional(Type.String({ description: 'Account ID of this order document.' })),
    advertiserId: Type.Optional(
      Type.String({ description: 'Advertiser ID of this order document.' }),
    ),
    amendedOrderDocumentId: Type.Optional(
      Type.String({
        description:
          'The amended order document ID of this order document. An order document can be created by optionally amending another order document so that the change history can be preserved.',
      }),
    ),
    approvedByUserProfileIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'IDs of users who have approved this order document.',
      }),
    ),
    cancelled: Type.Optional(
      Type.Boolean({ description: 'Whether this order document is cancelled.' }),
    ),
    createdInfo: Type.Optional(LastModifiedInfoSchema),
    effectiveDate: Type.Optional(Type.String({ format: 'date' })),
    id: Type.Optional(Type.String({ description: 'ID of this order document.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#orderDocument".',
      }),
    ),
    lastSentRecipients: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of email addresses that received the last sent document.',
      }),
    ),
    lastSentTime: Type.Optional(Type.String({ format: 'date-time' })),
    orderId: Type.Optional(
      Type.String({ description: 'ID of the order from which this order document is created.' }),
    ),
    projectId: Type.Optional(Type.String({ description: 'Project ID of this order document.' })),
    signed: Type.Optional(
      Type.Boolean({ description: 'Whether this order document has been signed.' }),
    ),
    subaccountId: Type.Optional(
      Type.String({ description: 'Subaccount ID of this order document.' }),
    ),
    title: Type.Optional(Type.String({ description: 'Title of this order document.' })),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('PLANNING_ORDER_TYPE_INSERTION_ORDER'),
          Type.Literal('PLANNING_ORDER_TYPE_CHANGE_ORDER'),
        ],
        { description: 'Type of this order document' },
      ),
    ),
  },
  { ref: 'OrderDocument', description: 'Contains properties of a Planning order document.' },
)

export type OrderDocument = Static<typeof OrderDocumentSchema>

export const OrderDocumentsListResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#orderDocumentsListResponse".',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
    orderDocuments: Type.Optional(
      Type.Array(OrderDocumentSchema, { description: 'Order document collection' }),
    ),
  },
  { ref: 'OrderDocumentsListResponse', description: 'Order document List Response' },
)

export type OrderDocumentsListResponse = Static<typeof OrderDocumentsListResponseSchema>

export const OrdersListResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#ordersListResponse".',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
    orders: Type.Optional(Type.Array(OrderSchema, { description: 'Order collection.' })),
  },
  { ref: 'OrdersListResponse', description: 'Order List Response' },
)

export type OrdersListResponse = Static<typeof OrdersListResponseSchema>

export const PathFilterSchema = Type.Object(
  {
    eventFilters: Type.Optional(
      Type.Array(EventFilterSchema, { description: 'Event filters in path report.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'The kind of resource this is, in this case dfareporting#pathFilter.',
      }),
    ),
    pathMatchPosition: Type.Optional(
      Type.Union(
        [
          Type.Literal('PATH_MATCH_POSITION_UNSPECIFIED'),
          Type.Literal('ANY'),
          Type.Literal('FIRST'),
          Type.Literal('LAST'),
        ],
        {
          description:
            "Determines how the 'value' field is matched when filtering. If not specified, defaults to EXACT. If set to WILDCARD_EXPRESSION, '*' is allowed as a placeholder for variable length character sequences, and it can be escaped with a backslash. Note, only paid search dimensions ('dfa:paidSearch*') allow a matchType other than EXACT.",
        },
      ),
    ),
  },
  { ref: 'PathFilter', description: 'Represents a DfaReporting path filter.' },
)

export type PathFilter = Static<typeof PathFilterSchema>

export const PricingSchedulePricingPeriodSchema = Type.Object(
  {
    endDate: Type.Optional(Type.String({ format: 'date' })),
    pricingComment: Type.Optional(
      Type.String({ description: 'Comments for this pricing period.' }),
    ),
    rateOrCostNanos: Type.Optional(
      Type.String({
        description:
          'Rate or cost of this pricing period in nanos (i.e., multipled by 1000000000). Acceptable values are 0 to 1000000000000000000, inclusive.',
      }),
    ),
    startDate: Type.Optional(Type.String({ format: 'date' })),
    units: Type.Optional(
      Type.String({
        description:
          'Units of this pricing period. Acceptable values are 0 to 10000000000, inclusive.',
      }),
    ),
  },
  { ref: 'PricingSchedulePricingPeriod', description: 'Pricing Period' },
)

export type PricingSchedulePricingPeriod = Static<typeof PricingSchedulePricingPeriodSchema>

export const PricingScheduleSchema = Type.Object(
  {
    capCostOption: Type.Optional(
      Type.Union(
        [
          Type.Literal('CAP_COST_NONE'),
          Type.Literal('CAP_COST_MONTHLY'),
          Type.Literal('CAP_COST_CUMULATIVE'),
        ],
        { description: 'Placement cap cost option.' },
      ),
    ),
    endDate: Type.Optional(Type.String({ format: 'date' })),
    flighted: Type.Optional(
      Type.Boolean({
        description:
          'Whether this placement is flighted. If true, pricing periods will be computed automatically.',
      }),
    ),
    floodlightActivityId: Type.Optional(
      Type.String({
        description:
          'Floodlight activity ID associated with this placement. This field should be set when placement pricing type is set to PRICING_TYPE_CPA.',
      }),
    ),
    pricingPeriods: Type.Optional(
      Type.Array(PricingSchedulePricingPeriodSchema, {
        description: 'Pricing periods for this placement.',
      }),
    ),
    pricingType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PRICING_TYPE_CPM'),
          Type.Literal('PRICING_TYPE_CPC'),
          Type.Literal('PRICING_TYPE_CPA'),
          Type.Literal('PRICING_TYPE_FLAT_RATE_IMPRESSIONS'),
          Type.Literal('PRICING_TYPE_FLAT_RATE_CLICKS'),
          Type.Literal('PRICING_TYPE_CPM_ACTIVEVIEW'),
        ],
        { description: 'Placement pricing type. This field is required on insertion.' },
      ),
    ),
    startDate: Type.Optional(Type.String({ format: 'date' })),
    testingStartDate: Type.Optional(Type.String({ format: 'date' })),
  },
  { ref: 'PricingSchedule', description: 'Pricing Schedule' },
)

export type PricingSchedule = Static<typeof PricingScheduleSchema>

export const TagSettingSchema = Type.Object(
  {
    additionalKeyValues: Type.Optional(
      Type.String({
        description:
          'Additional key-values to be included in tags. Each key-value pair must be of the form key=value, and pairs must be separated by a semicolon (;). Keys and values must not contain commas. For example, id=2;color=red is a valid value for this field.',
      }),
    ),
    includeClickThroughUrls: Type.Optional(
      Type.Boolean({
        description:
          'Whether static landing page URLs should be included in the tags. This setting applies only to placements.',
      }),
    ),
    includeClickTracking: Type.Optional(
      Type.Boolean({
        description: 'Whether click-tracking string should be included in the tags.',
      }),
    ),
    keywordOption: Type.Optional(
      Type.Union(
        [
          Type.Literal('PLACEHOLDER_WITH_LIST_OF_KEYWORDS'),
          Type.Literal('IGNORE'),
          Type.Literal('GENERATE_SEPARATE_TAG_FOR_EACH_KEYWORD'),
        ],
        {
          description:
            'Option specifying how keywords are embedded in ad tags. This setting can be used to specify whether keyword placeholders are inserted in placement tags for this site. Publishers can then add keywords to those placeholders.',
        },
      ),
    ),
  },
  { ref: 'TagSetting', description: 'Tag Settings' },
)

export type TagSetting = Static<typeof TagSettingSchema>

export const SkippableSettingSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#skippableSetting".',
      }),
    ),
    progressOffset: Type.Optional(VideoOffsetSchema),
    skipOffset: Type.Optional(VideoOffsetSchema),
    skippable: Type.Optional(
      Type.Boolean({
        description: 'Whether the user can skip creatives served to this placement.',
      }),
    ),
  },
  { ref: 'SkippableSetting', description: 'Skippable Settings' },
)

export type SkippableSetting = Static<typeof SkippableSettingSchema>

export const TranscodeSettingSchema = Type.Object(
  {
    enabledVideoFormats: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'Allowlist of video formats to be served to this placement. Set this list to null or empty to serve all video formats.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#transcodeSetting".',
      }),
    ),
  },
  { ref: 'TranscodeSetting', description: 'Transcode Settings' },
)

export type TranscodeSetting = Static<typeof TranscodeSettingSchema>

export const VideoSettingsSchema = Type.Object(
  {
    companionSettings: Type.Optional(CompanionSettingSchema),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#videoSettings".',
      }),
    ),
    obaEnabled: Type.Optional(
      Type.Boolean({ description: 'Whether OBA icons are enabled for this placement.' }),
    ),
    obaSettings: Type.Optional(ObaIconSchema),
    orientation: Type.Optional(
      Type.Union([Type.Literal('ANY'), Type.Literal('LANDSCAPE'), Type.Literal('PORTRAIT')], {
        description:
          'Orientation of a video placement. If this value is set, placement will return assets matching the specified orientation.',
      }),
    ),
    skippableSettings: Type.Optional(SkippableSettingSchema),
    transcodeSettings: Type.Optional(TranscodeSettingSchema),
  },
  { ref: 'VideoSettings', description: 'Video Settings' },
)

export type VideoSettings = Static<typeof VideoSettingsSchema>

export const PlacementSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({ description: 'Account ID of this placement. This field can be left blank.' }),
    ),
    adBlockingOptOut: Type.Optional(
      Type.Boolean({
        description:
          'Whether this placement opts out of ad blocking. When true, ad blocking is disabled for this placement. When false, the campaign and site settings take effect.',
      }),
    ),
    additionalSizes: Type.Optional(
      Type.Array(SizeSchema, {
        description:
          'Additional sizes associated with this placement. When inserting or updating a placement, only the size ID field is used.',
      }),
    ),
    advertiserId: Type.Optional(
      Type.String({
        description: 'Advertiser ID of this placement. This field can be left blank.',
      }),
    ),
    advertiserIdDimensionValue: Type.Optional(DimensionValueSchema),
    archived: Type.Optional(Type.Boolean({ description: 'Whether this placement is archived.' })),
    campaignId: Type.Optional(
      Type.String({
        description: 'Campaign ID of this placement. This field is a required field on insertion.',
      }),
    ),
    campaignIdDimensionValue: Type.Optional(DimensionValueSchema),
    comment: Type.Optional(Type.String({ description: 'Comments for this placement.' })),
    compatibility: Type.Optional(
      Type.Union(
        [
          Type.Literal('DISPLAY'),
          Type.Literal('DISPLAY_INTERSTITIAL'),
          Type.Literal('APP'),
          Type.Literal('APP_INTERSTITIAL'),
          Type.Literal('IN_STREAM_VIDEO'),
          Type.Literal('IN_STREAM_AUDIO'),
        ],
        {
          description:
            'Placement compatibility. DISPLAY and DISPLAY_INTERSTITIAL refer to rendering on desktop, on mobile devices or in mobile apps for regular or interstitial ads respectively. APP and APP_INTERSTITIAL are no longer allowed for new placement insertions. Instead, use DISPLAY or DISPLAY_INTERSTITIAL. IN_STREAM_VIDEO refers to rendering in in-stream video ads developed with the VAST standard. This field is required on insertion.',
        },
      ),
    ),
    contentCategoryId: Type.Optional(
      Type.String({ description: 'ID of the content category assigned to this placement.' }),
    ),
    createInfo: Type.Optional(LastModifiedInfoSchema),
    directorySiteId: Type.Optional(
      Type.String({
        description:
          'Directory site ID of this placement. On insert, you must set either this field or the siteId field to specify the site associated with this placement. This is a required field that is read-only after insertion.',
      }),
    ),
    directorySiteIdDimensionValue: Type.Optional(DimensionValueSchema),
    externalId: Type.Optional(Type.String({ description: 'External ID for this placement.' })),
    id: Type.Optional(
      Type.String({
        description: 'ID of this placement. This is a read-only, auto-generated field.',
      }),
    ),
    idDimensionValue: Type.Optional(DimensionValueSchema),
    keyName: Type.Optional(
      Type.String({
        description: 'Key name of this placement. This is a read-only, auto-generated field.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placement".',
      }),
    ),
    lastModifiedInfo: Type.Optional(LastModifiedInfoSchema),
    lookbackConfiguration: Type.Optional(LookbackConfigurationSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Name of this placement.This is a required field and must be less than or equal to 512 characters long.',
      }),
    ),
    paymentApproved: Type.Optional(
      Type.Boolean({
        description:
          'Whether payment was approved for this placement. This is a read-only field relevant only to publisher-paid placements.',
      }),
    ),
    paymentSource: Type.Optional(
      Type.Union(
        [Type.Literal('PLACEMENT_AGENCY_PAID'), Type.Literal('PLACEMENT_PUBLISHER_PAID')],
        {
          description:
            'Payment source for this placement. This is a required field that is read-only after insertion.',
        },
      ),
    ),
    placementGroupId: Type.Optional(
      Type.String({ description: "ID of this placement's group, if applicable." }),
    ),
    placementGroupIdDimensionValue: Type.Optional(DimensionValueSchema),
    placementStrategyId: Type.Optional(
      Type.String({ description: 'ID of the placement strategy assigned to this placement.' }),
    ),
    pricingSchedule: Type.Optional(PricingScheduleSchema),
    primary: Type.Optional(
      Type.Boolean({
        description:
          "Whether this placement is the primary placement of a roadblock (placement group). You cannot change this field from true to false. Setting this field to true will automatically set the primary field on the original primary placement of the roadblock to false, and it will automatically set the roadblock's primaryPlacementId field to the ID of this placement.",
      }),
    ),
    publisherUpdateInfo: Type.Optional(LastModifiedInfoSchema),
    siteId: Type.Optional(
      Type.String({
        description:
          'Site ID associated with this placement. On insert, you must set either this field or the directorySiteId field to specify the site associated with this placement. This is a required field that is read-only after insertion.',
      }),
    ),
    siteIdDimensionValue: Type.Optional(DimensionValueSchema),
    size: Type.Optional(SizeSchema),
    sslRequired: Type.Optional(
      Type.Boolean({
        description: 'Whether creatives assigned to this placement must be SSL-compliant.',
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('PENDING_REVIEW'),
          Type.Literal('PAYMENT_ACCEPTED'),
          Type.Literal('PAYMENT_REJECTED'),
          Type.Literal('ACKNOWLEDGE_REJECTION'),
          Type.Literal('ACKNOWLEDGE_ACCEPTANCE'),
          Type.Literal('DRAFT'),
        ],
        { description: 'Third-party placement status.' },
      ),
    ),
    subaccountId: Type.Optional(
      Type.String({
        description: 'Subaccount ID of this placement. This field can be left blank.',
      }),
    ),
    tagFormats: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('PLACEMENT_TAG_STANDARD'),
          Type.Literal('PLACEMENT_TAG_IFRAME_JAVASCRIPT'),
          Type.Literal('PLACEMENT_TAG_IFRAME_ILAYER'),
          Type.Literal('PLACEMENT_TAG_INTERNAL_REDIRECT'),
          Type.Literal('PLACEMENT_TAG_JAVASCRIPT'),
          Type.Literal('PLACEMENT_TAG_INTERSTITIAL_IFRAME_JAVASCRIPT'),
          Type.Literal('PLACEMENT_TAG_INTERSTITIAL_INTERNAL_REDIRECT'),
          Type.Literal('PLACEMENT_TAG_INTERSTITIAL_JAVASCRIPT'),
          Type.Literal('PLACEMENT_TAG_CLICK_COMMANDS'),
          Type.Literal('PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH'),
          Type.Literal('PLACEMENT_TAG_TRACKING'),
          Type.Literal('PLACEMENT_TAG_TRACKING_IFRAME'),
          Type.Literal('PLACEMENT_TAG_TRACKING_JAVASCRIPT'),
          Type.Literal('PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_3'),
          Type.Literal('PLACEMENT_TAG_IFRAME_JAVASCRIPT_LEGACY'),
          Type.Literal('PLACEMENT_TAG_JAVASCRIPT_LEGACY'),
          Type.Literal('PLACEMENT_TAG_INTERSTITIAL_IFRAME_JAVASCRIPT_LEGACY'),
          Type.Literal('PLACEMENT_TAG_INTERSTITIAL_JAVASCRIPT_LEGACY'),
          Type.Literal('PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_4'),
          Type.Literal('PLACEMENT_TAG_TRACKING_THIRD_PARTY_MEASUREMENT'),
        ]),
        {
          description:
            'Tag formats to generate for this placement. This field is required on insertion. Acceptable values are: - "PLACEMENT_TAG_STANDARD" - "PLACEMENT_TAG_IFRAME_JAVASCRIPT" - "PLACEMENT_TAG_IFRAME_ILAYER" - "PLACEMENT_TAG_INTERNAL_REDIRECT" - "PLACEMENT_TAG_JAVASCRIPT" - "PLACEMENT_TAG_INTERSTITIAL_IFRAME_JAVASCRIPT" - "PLACEMENT_TAG_INTERSTITIAL_INTERNAL_REDIRECT" - "PLACEMENT_TAG_INTERSTITIAL_JAVASCRIPT" - "PLACEMENT_TAG_CLICK_COMMANDS" - "PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH" - "PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_3" - "PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_4" - "PLACEMENT_TAG_TRACKING" - "PLACEMENT_TAG_TRACKING_IFRAME" - "PLACEMENT_TAG_TRACKING_JAVASCRIPT" ',
        },
      ),
    ),
    tagSetting: Type.Optional(TagSettingSchema),
    videoActiveViewOptOut: Type.Optional(
      Type.Boolean({
        description:
          'Whether Verification and ActiveView are disabled for in-stream video creatives for this placement. The same setting videoActiveViewOptOut exists on the site level -- the opt out occurs if either of these settings are true. These settings are distinct from DirectorySites.settings.activeViewOptOut or Sites.siteSettings.activeViewOptOut which only apply to display ads. However, Accounts.activeViewOptOut opts out both video traffic, as well as display ads, from Verification and ActiveView.',
      }),
    ),
    videoSettings: Type.Optional(VideoSettingsSchema),
    vpaidAdapterChoice: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEFAULT'),
          Type.Literal('FLASH'),
          Type.Literal('HTML5'),
          Type.Literal('BOTH'),
        ],
        {
          description:
            'VPAID adapter setting for this placement. Controls which VPAID format the measurement adapter will use for in-stream video creatives assigned to this placement. *Note:* Flash is no longer supported. This field now defaults to HTML5 when the following values are provided: FLASH, BOTH.',
        },
      ),
    ),
  },
  { ref: 'Placement', description: 'Contains properties of a placement.' },
)

export type Placement = Static<typeof PlacementSchema>

export const PlacementGroupSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({
        description:
          'Account ID of this placement group. This is a read-only field that can be left blank.',
      }),
    ),
    advertiserId: Type.Optional(
      Type.String({
        description:
          'Advertiser ID of this placement group. This is a required field on insertion.',
      }),
    ),
    advertiserIdDimensionValue: Type.Optional(DimensionValueSchema),
    archived: Type.Optional(
      Type.Boolean({ description: 'Whether this placement group is archived.' }),
    ),
    campaignId: Type.Optional(
      Type.String({
        description: 'Campaign ID of this placement group. This field is required on insertion.',
      }),
    ),
    campaignIdDimensionValue: Type.Optional(DimensionValueSchema),
    childPlacementIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'IDs of placements which are assigned to this placement group. This is a read-only, auto-generated field.',
      }),
    ),
    comment: Type.Optional(Type.String({ description: 'Comments for this placement group.' })),
    contentCategoryId: Type.Optional(
      Type.String({ description: 'ID of the content category assigned to this placement group.' }),
    ),
    createInfo: Type.Optional(LastModifiedInfoSchema),
    directorySiteId: Type.Optional(
      Type.String({
        description:
          'Directory site ID associated with this placement group. On insert, you must set either this field or the site_id field to specify the site associated with this placement group. This is a required field that is read-only after insertion.',
      }),
    ),
    directorySiteIdDimensionValue: Type.Optional(DimensionValueSchema),
    externalId: Type.Optional(Type.String({ description: 'External ID for this placement.' })),
    id: Type.Optional(
      Type.String({
        description: 'ID of this placement group. This is a read-only, auto-generated field.',
      }),
    ),
    idDimensionValue: Type.Optional(DimensionValueSchema),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementGroup".',
      }),
    ),
    lastModifiedInfo: Type.Optional(LastModifiedInfoSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Name of this placement group. This is a required field and must be less than 256 characters long.',
      }),
    ),
    placementGroupType: Type.Optional(
      Type.Union([Type.Literal('PLACEMENT_PACKAGE'), Type.Literal('PLACEMENT_ROADBLOCK')], {
        description:
          'Type of this placement group. A package is a simple group of placements that acts as a single pricing point for a group of tags. A roadblock is a group of placements that not only acts as a single pricing point, but also assumes that all the tags in it will be served at the same time. A roadblock requires one of its assigned placements to be marked as primary for reporting. This field is required on insertion.',
      }),
    ),
    placementStrategyId: Type.Optional(
      Type.String({
        description: 'ID of the placement strategy assigned to this placement group.',
      }),
    ),
    pricingSchedule: Type.Optional(PricingScheduleSchema),
    primaryPlacementId: Type.Optional(
      Type.String({
        description:
          'ID of the primary placement, used to calculate the media cost of a roadblock (placement group). Modifying this field will automatically modify the primary field on all affected roadblock child placements.',
      }),
    ),
    primaryPlacementIdDimensionValue: Type.Optional(DimensionValueSchema),
    siteId: Type.Optional(
      Type.String({
        description:
          'Site ID associated with this placement group. On insert, you must set either this field or the directorySiteId field to specify the site associated with this placement group. This is a required field that is read-only after insertion.',
      }),
    ),
    siteIdDimensionValue: Type.Optional(DimensionValueSchema),
    subaccountId: Type.Optional(
      Type.String({
        description:
          'Subaccount ID of this placement group. This is a read-only field that can be left blank.',
      }),
    ),
  },
  { ref: 'PlacementGroup', description: 'Contains properties of a package or roadblock.' },
)

export type PlacementGroup = Static<typeof PlacementGroupSchema>

export const PlacementGroupsListResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementGroupsListResponse".',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
    placementGroups: Type.Optional(
      Type.Array(PlacementGroupSchema, { description: 'Placement group collection.' }),
    ),
  },
  { ref: 'PlacementGroupsListResponse', description: 'Placement Group List Response' },
)

export type PlacementGroupsListResponse = Static<typeof PlacementGroupsListResponseSchema>

export const PlacementStrategySchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({
        description:
          'Account ID of this placement strategy.This is a read-only field that can be left blank.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'ID of this placement strategy. This is a read-only, auto-generated field.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementStrategy".',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of this placement strategy. This is a required field. It must be less than 256 characters long and unique among placement strategies of the same account.',
      }),
    ),
  },
  { ref: 'PlacementStrategy', description: 'Contains properties of a placement strategy.' },
)

export type PlacementStrategy = Static<typeof PlacementStrategySchema>

export const PlacementStrategiesListResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementStrategiesListResponse".',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
    placementStrategies: Type.Optional(
      Type.Array(PlacementStrategySchema, { description: 'Placement strategy collection.' }),
    ),
  },
  { ref: 'PlacementStrategiesListResponse', description: 'Placement Strategy List Response' },
)

export type PlacementStrategiesListResponse = Static<typeof PlacementStrategiesListResponseSchema>

export const TagDataSchema = Type.Object(
  {
    adId: Type.Optional(
      Type.String({
        description:
          'Ad associated with this placement tag. Applicable only when format is PLACEMENT_TAG_TRACKING.',
      }),
    ),
    clickTag: Type.Optional(Type.String({ description: 'Tag string to record a click.' })),
    creativeId: Type.Optional(
      Type.String({
        description:
          'Creative associated with this placement tag. Applicable only when format is PLACEMENT_TAG_TRACKING.',
      }),
    ),
    format: Type.Optional(
      Type.Union(
        [
          Type.Literal('PLACEMENT_TAG_STANDARD'),
          Type.Literal('PLACEMENT_TAG_IFRAME_JAVASCRIPT'),
          Type.Literal('PLACEMENT_TAG_IFRAME_ILAYER'),
          Type.Literal('PLACEMENT_TAG_INTERNAL_REDIRECT'),
          Type.Literal('PLACEMENT_TAG_JAVASCRIPT'),
          Type.Literal('PLACEMENT_TAG_INTERSTITIAL_IFRAME_JAVASCRIPT'),
          Type.Literal('PLACEMENT_TAG_INTERSTITIAL_INTERNAL_REDIRECT'),
          Type.Literal('PLACEMENT_TAG_INTERSTITIAL_JAVASCRIPT'),
          Type.Literal('PLACEMENT_TAG_CLICK_COMMANDS'),
          Type.Literal('PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH'),
          Type.Literal('PLACEMENT_TAG_TRACKING'),
          Type.Literal('PLACEMENT_TAG_TRACKING_IFRAME'),
          Type.Literal('PLACEMENT_TAG_TRACKING_JAVASCRIPT'),
          Type.Literal('PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_3'),
          Type.Literal('PLACEMENT_TAG_IFRAME_JAVASCRIPT_LEGACY'),
          Type.Literal('PLACEMENT_TAG_JAVASCRIPT_LEGACY'),
          Type.Literal('PLACEMENT_TAG_INTERSTITIAL_IFRAME_JAVASCRIPT_LEGACY'),
          Type.Literal('PLACEMENT_TAG_INTERSTITIAL_JAVASCRIPT_LEGACY'),
          Type.Literal('PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_4'),
          Type.Literal('PLACEMENT_TAG_TRACKING_THIRD_PARTY_MEASUREMENT'),
        ],
        { description: 'TagData tag format of this tag.' },
      ),
    ),
    impressionTag: Type.Optional(Type.String({ description: 'Tag string for serving an ad.' })),
  },
  { ref: 'TagData', description: 'Placement Tag Data' },
)

export type TagData = Static<typeof TagDataSchema>

export const PlacementTagSchema = Type.Object(
  {
    placementId: Type.Optional(Type.String({ description: 'Placement ID' })),
    tagDatas: Type.Optional(
      Type.Array(TagDataSchema, { description: 'Tags generated for this placement.' }),
    ),
  },
  { ref: 'PlacementTag', description: 'Placement Tag' },
)

export type PlacementTag = Static<typeof PlacementTagSchema>

export const PlacementsGenerateTagsResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementsGenerateTagsResponse".',
      }),
    ),
    placementTags: Type.Optional(
      Type.Array(PlacementTagSchema, {
        description: 'Set of generated tags for the specified placements.',
      }),
    ),
  },
  { ref: 'PlacementsGenerateTagsResponse', description: 'Placement GenerateTags Response' },
)

export type PlacementsGenerateTagsResponse = Static<typeof PlacementsGenerateTagsResponseSchema>

export const PlacementsListResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementsListResponse".',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
    placements: Type.Optional(
      Type.Array(PlacementSchema, { description: 'Placement collection.' }),
    ),
  },
  { ref: 'PlacementsListResponse', description: 'Placement List Response' },
)

export type PlacementsListResponse = Static<typeof PlacementsListResponseSchema>

export const PlatformTypesListResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#platformTypesListResponse".',
      }),
    ),
    platformTypes: Type.Optional(
      Type.Array(PlatformTypeSchema, { description: 'Platform type collection.' }),
    ),
  },
  { ref: 'PlatformTypesListResponse', description: 'Platform Type List Response' },
)

export type PlatformTypesListResponse = Static<typeof PlatformTypesListResponseSchema>

export const PostalCodesListResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#postalCodesListResponse".',
      }),
    ),
    postalCodes: Type.Optional(
      Type.Array(PostalCodeSchema, { description: 'Postal code collection.' }),
    ),
  },
  { ref: 'PostalCodesListResponse', description: 'Postal Code List Response' },
)

export type PostalCodesListResponse = Static<typeof PostalCodesListResponseSchema>

export const ProjectSchema = Type.Object(
  {
    accountId: Type.Optional(Type.String({ description: 'Account ID of this project.' })),
    advertiserId: Type.Optional(Type.String({ description: 'Advertiser ID of this project.' })),
    audienceAgeGroup: Type.Optional(
      Type.Union(
        [
          Type.Literal('PLANNING_AUDIENCE_AGE_18_24'),
          Type.Literal('PLANNING_AUDIENCE_AGE_25_34'),
          Type.Literal('PLANNING_AUDIENCE_AGE_35_44'),
          Type.Literal('PLANNING_AUDIENCE_AGE_45_54'),
          Type.Literal('PLANNING_AUDIENCE_AGE_55_64'),
          Type.Literal('PLANNING_AUDIENCE_AGE_65_OR_MORE'),
          Type.Literal('PLANNING_AUDIENCE_AGE_UNKNOWN'),
        ],
        { description: 'Audience age group of this project.' },
      ),
    ),
    audienceGender: Type.Optional(
      Type.Union(
        [
          Type.Literal('PLANNING_AUDIENCE_GENDER_MALE'),
          Type.Literal('PLANNING_AUDIENCE_GENDER_FEMALE'),
        ],
        { description: 'Audience gender of this project.' },
      ),
    ),
    budget: Type.Optional(
      Type.String({
        description:
          'Budget of this project in the currency specified by the current account. The value stored in this field represents only the non-fractional amount. For example, for USD, the smallest value that can be represented by this field is 1 US dollar.',
      }),
    ),
    clientBillingCode: Type.Optional(
      Type.String({ description: 'Client billing code of this project.' }),
    ),
    clientName: Type.Optional(Type.String({ description: 'Name of the project client.' })),
    endDate: Type.Optional(Type.String({ format: 'date' })),
    id: Type.Optional(
      Type.String({
        description: 'ID of this project. This is a read-only, auto-generated field.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#project".',
      }),
    ),
    lastModifiedInfo: Type.Optional(LastModifiedInfoSchema),
    name: Type.Optional(Type.String({ description: 'Name of this project.' })),
    overview: Type.Optional(Type.String({ description: 'Overview of this project.' })),
    startDate: Type.Optional(Type.String({ format: 'date' })),
    subaccountId: Type.Optional(Type.String({ description: 'Subaccount ID of this project.' })),
    targetClicks: Type.Optional(
      Type.String({ description: 'Number of clicks that the advertiser is targeting.' }),
    ),
    targetConversions: Type.Optional(
      Type.String({ description: 'Number of conversions that the advertiser is targeting.' }),
    ),
    targetCpaNanos: Type.Optional(
      Type.String({ description: 'CPA that the advertiser is targeting.' }),
    ),
    targetCpcNanos: Type.Optional(
      Type.String({ description: 'CPC that the advertiser is targeting.' }),
    ),
    targetCpmActiveViewNanos: Type.Optional(
      Type.String({ description: 'vCPM from Active View that the advertiser is targeting.' }),
    ),
    targetCpmNanos: Type.Optional(
      Type.String({ description: 'CPM that the advertiser is targeting.' }),
    ),
    targetImpressions: Type.Optional(
      Type.String({ description: 'Number of impressions that the advertiser is targeting.' }),
    ),
  },
  { ref: 'Project', description: 'Contains properties of a Planning project.' },
)

export type Project = Static<typeof ProjectSchema>

export const ProjectsListResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#projectsListResponse".',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
    projects: Type.Optional(Type.Array(ProjectSchema, { description: 'Project collection.' })),
  },
  { ref: 'ProjectsListResponse', description: 'Project List Response' },
)

export type ProjectsListResponse = Static<typeof ProjectsListResponseSchema>

export const RecipientSchema = Type.Object(
  {
    deliveryType: Type.Optional(
      Type.Union([Type.Literal('LINK'), Type.Literal('ATTACHMENT')], {
        description: 'The delivery type for the recipient.',
      }),
    ),
    email: Type.Optional(Type.String({ description: 'The email address of the recipient.' })),
    kind: Type.Optional(
      Type.String({
        description: 'The kind of resource this is, in this case dfareporting#recipient.',
      }),
    ),
  },
  { ref: 'Recipient', description: 'Represents a recipient.' },
)

export type Recipient = Static<typeof RecipientSchema>

export const RegionsListResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#regionsListResponse".',
      }),
    ),
    regions: Type.Optional(Type.Array(RegionSchema, { description: 'Region collection.' })),
  },
  { ref: 'RegionsListResponse', description: 'Region List Response' },
)

export type RegionsListResponse = Static<typeof RegionsListResponseSchema>

export const RemarketingListSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({
        description:
          'Account ID of this remarketing list. This is a read-only, auto-generated field that is only returned in GET requests.',
      }),
    ),
    active: Type.Optional(
      Type.Boolean({ description: 'Whether this remarketing list is active.' }),
    ),
    advertiserId: Type.Optional(
      Type.String({
        description:
          'Dimension value for the advertiser ID that owns this remarketing list. This is a required field.',
      }),
    ),
    advertiserIdDimensionValue: Type.Optional(DimensionValueSchema),
    description: Type.Optional(Type.String({ description: 'Remarketing list description.' })),
    id: Type.Optional(
      Type.String({
        description: 'Remarketing list ID. This is a read-only, auto-generated field.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#remarketingList".',
      }),
    ),
    lifeSpan: Type.Optional(
      Type.String({
        description:
          'Number of days that a user should remain in the remarketing list without an impression. Acceptable values are 1 to 540, inclusive.',
      }),
    ),
    listPopulationRule: Type.Optional(ListPopulationRuleSchema),
    listSize: Type.Optional(
      Type.String({
        description: 'Number of users currently in the list. This is a read-only field.',
      }),
    ),
    listSource: Type.Optional(
      Type.Union(
        [
          Type.Literal('REMARKETING_LIST_SOURCE_OTHER'),
          Type.Literal('REMARKETING_LIST_SOURCE_ADX'),
          Type.Literal('REMARKETING_LIST_SOURCE_DFP'),
          Type.Literal('REMARKETING_LIST_SOURCE_XFP'),
          Type.Literal('REMARKETING_LIST_SOURCE_DFA'),
          Type.Literal('REMARKETING_LIST_SOURCE_GA'),
          Type.Literal('REMARKETING_LIST_SOURCE_YOUTUBE'),
          Type.Literal('REMARKETING_LIST_SOURCE_DBM'),
          Type.Literal('REMARKETING_LIST_SOURCE_GPLUS'),
          Type.Literal('REMARKETING_LIST_SOURCE_DMP'),
          Type.Literal('REMARKETING_LIST_SOURCE_PLAY_STORE'),
        ],
        { description: 'Product from which this remarketing list was originated.' },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of the remarketing list. This is a required field. Must be no greater than 128 characters long.',
      }),
    ),
    subaccountId: Type.Optional(
      Type.String({
        description:
          'Subaccount ID of this remarketing list. This is a read-only, auto-generated field that is only returned in GET requests.',
      }),
    ),
  },
  {
    ref: 'RemarketingList',
    description:
      'Contains properties of a remarketing list. Remarketing enables you to create lists of users who have performed specific actions on a site, then target ads to members of those lists. This resource can be used to manage remarketing lists that are owned by your advertisers. To see all remarketing lists that are visible to your advertisers, including those that are shared to your advertiser or account, use the TargetableRemarketingLists resource.',
  },
)

export type RemarketingList = Static<typeof RemarketingListSchema>

export const RemarketingListShareSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#remarketingListShare".',
      }),
    ),
    remarketingListId: Type.Optional(
      Type.String({
        description: 'Remarketing list ID. This is a read-only, auto-generated field.',
      }),
    ),
    sharedAccountIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Accounts that the remarketing list is shared with.',
      }),
    ),
    sharedAdvertiserIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Advertisers that the remarketing list is shared with.',
      }),
    ),
  },
  {
    ref: 'RemarketingListShare',
    description:
      "Contains properties of a remarketing list's sharing information. Sharing allows other accounts or advertisers to target to your remarketing lists. This resource can be used to manage remarketing list sharing to other accounts and advertisers.",
  },
)

export type RemarketingListShare = Static<typeof RemarketingListShareSchema>

export const RemarketingListsListResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#remarketingListsListResponse".',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
    remarketingLists: Type.Optional(
      Type.Array(RemarketingListSchema, { description: 'Remarketing list collection.' }),
    ),
  },
  { ref: 'RemarketingListsListResponse', description: 'Remarketing list response' },
)

export type RemarketingListsListResponse = Static<typeof RemarketingListsListResponseSchema>

export const SortedDimensionSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description: 'The kind of resource this is, in this case dfareporting#sortedDimension.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the dimension.' })),
    sortOrder: Type.Optional(
      Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')], {
        description: 'An optional sort order for the dimension column.',
      }),
    ),
  },
  { ref: 'SortedDimension', description: 'Represents a sorted dimension.' },
)

export type SortedDimension = Static<typeof SortedDimensionSchema>

export const ReportSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({ description: 'The account ID to which this report belongs.' }),
    ),
    criteria: Type.Optional(
      Type.Object(
        {
          activities: Type.Optional(ActivitiesSchema),
          customRichMediaEvents: Type.Optional(CustomRichMediaEventsSchema),
          dateRange: Type.Optional(DateRangeSchema),
          dimensionFilters: Type.Optional(
            Type.Array(DimensionValueSchema, {
              description:
                'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
            }),
          ),
          dimensions: Type.Optional(
            Type.Array(SortedDimensionSchema, {
              description: 'The list of standard dimensions the report should include.',
            }),
          ),
          metricNames: Type.Optional(
            Type.Array(Type.String(), {
              description: 'The list of names of metrics the report should include.',
            }),
          ),
        },
        { description: 'The report criteria for a report of type "STANDARD".' },
      ),
    ),
    crossDimensionReachCriteria: Type.Optional(
      Type.Object(
        {
          breakdown: Type.Optional(
            Type.Array(SortedDimensionSchema, {
              description: 'The list of dimensions the report should include.',
            }),
          ),
          dateRange: Type.Optional(DateRangeSchema),
          dimension: Type.Optional(
            Type.Union(
              [
                Type.Literal('ADVERTISER'),
                Type.Literal('CAMPAIGN'),
                Type.Literal('SITE_BY_ADVERTISER'),
                Type.Literal('SITE_BY_CAMPAIGN'),
              ],
              { description: 'The dimension option.' },
            ),
          ),
          dimensionFilters: Type.Optional(
            Type.Array(DimensionValueSchema, {
              description: 'The list of filters on which dimensions are filtered.',
            }),
          ),
          metricNames: Type.Optional(
            Type.Array(Type.String(), {
              description: 'The list of names of metrics the report should include.',
            }),
          ),
          overlapMetricNames: Type.Optional(
            Type.Array(Type.String(), {
              description: 'The list of names of overlap metrics the report should include.',
            }),
          ),
          pivoted: Type.Optional(
            Type.Boolean({
              description: 'Whether the report is pivoted or not. Defaults to true.',
            }),
          ),
        },
        { description: 'The report criteria for a report of type "CROSS_DIMENSION_REACH".' },
      ),
    ),
    delivery: Type.Optional(
      Type.Object(
        {
          emailOwner: Type.Optional(
            Type.Boolean({
              description: 'Whether the report should be emailed to the report owner.',
            }),
          ),
          emailOwnerDeliveryType: Type.Optional(
            Type.Union([Type.Literal('LINK'), Type.Literal('ATTACHMENT')], {
              description: 'The type of delivery for the owner to receive, if enabled.',
            }),
          ),
          message: Type.Optional(
            Type.String({ description: 'The message to be sent with each email.' }),
          ),
          recipients: Type.Optional(
            Type.Array(RecipientSchema, {
              description: 'The list of recipients to which to email the report.',
            }),
          ),
        },
        { description: "The report's email delivery settings." },
      ),
    ),
    etag: Type.Optional(
      Type.String({ description: 'The eTag of this response for caching purposes.' }),
    ),
    fileName: Type.Optional(
      Type.String({
        description: 'The filename used when generating report files for this report.',
      }),
    ),
    floodlightCriteria: Type.Optional(
      Type.Object(
        {
          customRichMediaEvents: Type.Optional(
            Type.Array(DimensionValueSchema, {
              description: 'The list of custom rich media events to include.',
            }),
          ),
          dateRange: Type.Optional(DateRangeSchema),
          dimensionFilters: Type.Optional(
            Type.Array(DimensionValueSchema, {
              description:
                'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
            }),
          ),
          dimensions: Type.Optional(
            Type.Array(SortedDimensionSchema, {
              description: 'The list of dimensions the report should include.',
            }),
          ),
          floodlightConfigId: Type.Optional(DimensionValueSchema),
          metricNames: Type.Optional(
            Type.Array(Type.String(), {
              description: 'The list of names of metrics the report should include.',
            }),
          ),
          reportProperties: Type.Optional(
            Type.Object(
              {
                includeAttributedIPConversions: Type.Optional(
                  Type.Boolean({
                    description:
                      'Include conversions that have no cookie, but do have an exposure path.',
                  }),
                ),
                includeUnattributedCookieConversions: Type.Optional(
                  Type.Boolean({
                    description:
                      'Include conversions of users with a DoubleClick cookie but without an exposure. That means the user did not click or see an ad from the advertiser within the Floodlight group, or that the interaction happened outside the lookback window.',
                  }),
                ),
                includeUnattributedIPConversions: Type.Optional(
                  Type.Boolean({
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
    format: Type.Optional(
      Type.Union([Type.Literal('CSV'), Type.Literal('EXCEL')], {
        description:
          'The output format of the report. If not specified, default format is "CSV". Note that the actual format in the completed report file might differ if for instance the report\'s size exceeds the format\'s capabilities. "CSV" will then be the fallback format.',
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'The unique ID identifying this report resource.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'The kind of resource this is, in this case dfareporting#report.',
      }),
    ),
    lastModifiedTime: Type.Optional(
      Type.String({
        description:
          'The timestamp (in milliseconds since epoch) of when this report was last modified.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the report.' })),
    ownerProfileId: Type.Optional(
      Type.String({ description: 'The user profile id of the owner of this report.' }),
    ),
    pathAttributionCriteria: Type.Optional(
      Type.Object(
        {
          activityFilters: Type.Optional(
            Type.Array(DimensionValueSchema, {
              description: "The list of 'dfa:activity' values to filter on.",
            }),
          ),
          customChannelGrouping: Type.Optional(ChannelGroupingSchema),
          dateRange: Type.Optional(DateRangeSchema),
          dimensions: Type.Optional(
            Type.Array(SortedDimensionSchema, {
              description: 'The list of dimensions the report should include.',
            }),
          ),
          floodlightConfigId: Type.Optional(DimensionValueSchema),
          metricNames: Type.Optional(
            Type.Array(Type.String(), {
              description: 'The list of names of metrics the report should include.',
            }),
          ),
          pathFilters: Type.Optional(
            Type.Array(PathFilterSchema, { description: 'Path Filters.' }),
          ),
        },
        { description: 'The report criteria for a report of type "PATH_ATTRIBUTION".' },
      ),
    ),
    pathCriteria: Type.Optional(
      Type.Object(
        {
          activityFilters: Type.Optional(
            Type.Array(DimensionValueSchema, {
              description: "The list of 'dfa:activity' values to filter on.",
            }),
          ),
          customChannelGrouping: Type.Optional(ChannelGroupingSchema),
          dateRange: Type.Optional(DateRangeSchema),
          dimensions: Type.Optional(
            Type.Array(SortedDimensionSchema, {
              description: 'The list of dimensions the report should include.',
            }),
          ),
          floodlightConfigId: Type.Optional(DimensionValueSchema),
          metricNames: Type.Optional(
            Type.Array(Type.String(), {
              description: 'The list of names of metrics the report should include.',
            }),
          ),
          pathFilters: Type.Optional(
            Type.Array(PathFilterSchema, { description: 'Path Filters.' }),
          ),
        },
        { description: 'The report criteria for a report of type "PATH".' },
      ),
    ),
    pathToConversionCriteria: Type.Optional(
      Type.Object(
        {
          activityFilters: Type.Optional(
            Type.Array(DimensionValueSchema, {
              description: "The list of 'dfa:activity' values to filter on.",
            }),
          ),
          conversionDimensions: Type.Optional(
            Type.Array(SortedDimensionSchema, {
              description: 'The list of conversion dimensions the report should include.',
            }),
          ),
          customFloodlightVariables: Type.Optional(
            Type.Array(SortedDimensionSchema, {
              description: 'The list of custom floodlight variables the report should include.',
            }),
          ),
          customRichMediaEvents: Type.Optional(
            Type.Array(DimensionValueSchema, {
              description: 'The list of custom rich media events to include.',
            }),
          ),
          dateRange: Type.Optional(DateRangeSchema),
          floodlightConfigId: Type.Optional(DimensionValueSchema),
          metricNames: Type.Optional(
            Type.Array(Type.String(), {
              description: 'The list of names of metrics the report should include.',
            }),
          ),
          perInteractionDimensions: Type.Optional(
            Type.Array(SortedDimensionSchema, {
              description: 'The list of per interaction dimensions the report should include.',
            }),
          ),
          reportProperties: Type.Optional(
            Type.Object(
              {
                clicksLookbackWindow: Type.Optional(
                  Type.Integer({
                    description:
                      'CM360 checks to see if a click interaction occurred within the specified period of time before a conversion. By default the value is pulled from Floodlight or you can manually enter a custom value. Valid values: 1-90.',
                  }),
                ),
                impressionsLookbackWindow: Type.Optional(
                  Type.Integer({
                    description:
                      'CM360 checks to see if an impression interaction occurred within the specified period of time before a conversion. By default the value is pulled from Floodlight or you can manually enter a custom value. Valid values: 1-90.',
                  }),
                ),
                includeAttributedIPConversions: Type.Optional(
                  Type.Boolean({ description: 'Deprecated: has no effect.' }),
                ),
                includeUnattributedCookieConversions: Type.Optional(
                  Type.Boolean({
                    description:
                      'Include conversions of users with a DoubleClick cookie but without an exposure. That means the user did not click or see an ad from the advertiser within the Floodlight group, or that the interaction happened outside the lookback window.',
                  }),
                ),
                includeUnattributedIPConversions: Type.Optional(
                  Type.Boolean({
                    description:
                      'Include conversions that have no associated cookies and no exposures. It’s therefore impossible to know how the user was exposed to your ads during the lookback window prior to a conversion.',
                  }),
                ),
                maximumClickInteractions: Type.Optional(
                  Type.Integer({
                    description:
                      'The maximum number of click interactions to include in the report. Advertisers currently paying for E2C reports get up to 200 (100 clicks, 100 impressions). If another advertiser in your network is paying for E2C, you can have up to 5 total exposures per report.',
                  }),
                ),
                maximumImpressionInteractions: Type.Optional(
                  Type.Integer({
                    description:
                      'The maximum number of click interactions to include in the report. Advertisers currently paying for E2C reports get up to 200 (100 clicks, 100 impressions). If another advertiser in your network is paying for E2C, you can have up to 5 total exposures per report.',
                  }),
                ),
                maximumInteractionGap: Type.Optional(
                  Type.Integer({
                    description:
                      'The maximum amount of time that can take place between interactions (clicks or impressions) by the same user. Valid values: 1-90.',
                  }),
                ),
                pivotOnInteractionPath: Type.Optional(
                  Type.Boolean({ description: 'Enable pivoting on interaction path.' }),
                ),
              },
              { description: 'The properties of the report.' },
            ),
          ),
        },
        { description: 'The report criteria for a report of type "PATH_TO_CONVERSION".' },
      ),
    ),
    reachCriteria: Type.Optional(
      Type.Object(
        {
          activities: Type.Optional(ActivitiesSchema),
          customRichMediaEvents: Type.Optional(CustomRichMediaEventsSchema),
          dateRange: Type.Optional(DateRangeSchema),
          dimensionFilters: Type.Optional(
            Type.Array(DimensionValueSchema, {
              description:
                'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
            }),
          ),
          dimensions: Type.Optional(
            Type.Array(SortedDimensionSchema, {
              description: 'The list of dimensions the report should include.',
            }),
          ),
          enableAllDimensionCombinations: Type.Optional(
            Type.Boolean({
              description:
                'Whether to enable all reach dimension combinations in the report. Defaults to false. If enabled, the date range of the report should be within the last 42 days.',
            }),
          ),
          metricNames: Type.Optional(
            Type.Array(Type.String(), {
              description: 'The list of names of metrics the report should include.',
            }),
          ),
          reachByFrequencyMetricNames: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'The list of names of Reach By Frequency metrics the report should include.',
            }),
          ),
        },
        { description: 'The report criteria for a report of type "REACH".' },
      ),
    ),
    schedule: Type.Optional(
      Type.Object(
        {
          active: Type.Optional(
            Type.Boolean({
              description:
                'Whether the schedule is active or not. Must be set to either true or false.',
            }),
          ),
          every: Type.Optional(
            Type.Integer({
              description:
                'Defines every how many days, weeks or months the report should be run. Needs to be set when "repeats" is either "DAILY", "WEEKLY" or "MONTHLY".',
            }),
          ),
          expirationDate: Type.Optional(Type.String({ format: 'date' })),
          repeats: Type.Optional(
            Type.String({
              description:
                'The interval for which the report is repeated. Note: - "DAILY" also requires field "every" to be set. - "WEEKLY" also requires fields "every" and "repeatsOnWeekDays" to be set. - "MONTHLY" also requires fields "every" and "runsOnDayOfMonth" to be set. ',
            }),
          ),
          repeatsOnWeekDays: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('SUNDAY'),
                Type.Literal('MONDAY'),
                Type.Literal('TUESDAY'),
                Type.Literal('WEDNESDAY'),
                Type.Literal('THURSDAY'),
                Type.Literal('FRIDAY'),
                Type.Literal('SATURDAY'),
              ]),
              { description: 'List of week days "WEEKLY" on which scheduled reports should run.' },
            ),
          ),
          runsOnDayOfMonth: Type.Optional(
            Type.Union([Type.Literal('DAY_OF_MONTH'), Type.Literal('WEEK_OF_MONTH')], {
              description:
                'Enum to define for "MONTHLY" scheduled reports whether reports should be repeated on the same day of the month as "startDate" or the same day of the week of the month. Example: If \'startDate\' is Monday, April 2nd 2012 (2012-04-02), "DAY_OF_MONTH" would run subsequent reports on the 2nd of every Month, and "WEEK_OF_MONTH" would run subsequent reports on the first Monday of the month.',
            }),
          ),
          startDate: Type.Optional(Type.String({ format: 'date' })),
        },
        {
          description:
            "The report's schedule. Can only be set if the report's 'dateRange' is a relative date range and the relative date range is not \"TODAY\".",
        },
      ),
    ),
    subAccountId: Type.Optional(
      Type.String({ description: 'The subaccount ID to which this report belongs if applicable.' }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('STANDARD'),
          Type.Literal('REACH'),
          Type.Literal('PATH_TO_CONVERSION'),
          Type.Literal('CROSS_DIMENSION_REACH'),
          Type.Literal('FLOODLIGHT'),
          Type.Literal('PATH'),
          Type.Literal('PATH_ATTRIBUTION'),
        ],
        { description: 'The type of the report.' },
      ),
    ),
  },
  { ref: 'Report', description: 'Represents a Report resource.' },
)

export type Report = Static<typeof ReportSchema>

export const ReportListSchema = Type.Object(
  {
    etag: Type.Optional(
      Type.String({ description: 'The eTag of this response for caching purposes.' }),
    ),
    items: Type.Optional(
      Type.Array(ReportSchema, { description: 'The reports returned in this response.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'The kind of list this is, in this case dfareporting#reportList.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Continuation token used to page through reports. To retrieve the next page of results, set the next request\'s "pageToken" to the value of this field. The page token is only valid for a limited amount of time and should not be persisted.',
      }),
    ),
  },
  { ref: 'ReportList', description: 'Represents the list of reports.' },
)

export type ReportList = Static<typeof ReportListSchema>

export const SiteContactSchema = Type.Object(
  {
    address: Type.Optional(Type.String({ description: 'Address of this site contact.' })),
    contactType: Type.Optional(
      Type.Union([Type.Literal('SALES_PERSON'), Type.Literal('TRAFFICKER')], {
        description: 'Site contact type.',
      }),
    ),
    email: Type.Optional(
      Type.String({ description: 'Email address of this site contact. This is a required field.' }),
    ),
    firstName: Type.Optional(Type.String({ description: 'First name of this site contact.' })),
    id: Type.Optional(
      Type.String({
        description: 'ID of this site contact. This is a read-only, auto-generated field.',
      }),
    ),
    lastName: Type.Optional(Type.String({ description: 'Last name of this site contact.' })),
    phone: Type.Optional(
      Type.String({ description: 'Primary phone number of this site contact.' }),
    ),
    title: Type.Optional(
      Type.String({ description: 'Title or designation of this site contact.' }),
    ),
  },
  { ref: 'SiteContact', description: 'Site Contact' },
)

export type SiteContact = Static<typeof SiteContactSchema>

export const SiteSettingsSchema = Type.Object(
  {
    activeViewOptOut: Type.Optional(
      Type.Boolean({ description: 'Whether active view creatives are disabled for this site.' }),
    ),
    adBlockingOptOut: Type.Optional(
      Type.Boolean({
        description:
          'Whether this site opts out of ad blocking. When true, ad blocking is disabled for all placements under the site, regardless of the individual placement settings. When false, the campaign and placement settings take effect.',
      }),
    ),
    disableNewCookie: Type.Optional(
      Type.Boolean({ description: 'Whether new cookies are disabled for this site.' }),
    ),
    tagSetting: Type.Optional(TagSettingSchema),
    videoActiveViewOptOutTemplate: Type.Optional(
      Type.Boolean({
        description:
          'Whether Verification and ActiveView for in-stream video creatives are disabled by default for new placements created under this site. This value will be used to populate the placement.videoActiveViewOptOut field, when no value is specified for the new placement.',
      }),
    ),
    vpaidAdapterChoiceTemplate: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEFAULT'),
          Type.Literal('FLASH'),
          Type.Literal('HTML5'),
          Type.Literal('BOTH'),
        ],
        {
          description:
            "Default VPAID adapter setting for new placements created under this site. This value will be used to populate the placements.vpaidAdapterChoice field, when no value is specified for the new placement. Controls which VPAID format the measurement adapter will use for in-stream video creatives assigned to the placement. The publisher's specifications will typically determine this setting. For VPAID creatives, the adapter format will match the VPAID format (HTML5 VPAID creatives use the HTML5 adapter). *Note:* Flash is no longer supported. This field now defaults to HTML5 when the following values are provided: FLASH, BOTH.",
        },
      ),
    ),
  },
  { ref: 'SiteSettings', description: 'Site Settings' },
)

export type SiteSettings = Static<typeof SiteSettingsSchema>

export const SiteCompanionSettingSchema = Type.Object(
  {
    companionsDisabled: Type.Optional(
      Type.Boolean({ description: 'Whether companions are disabled for this site template.' }),
    ),
    enabledSizes: Type.Optional(
      Type.Array(SizeSchema, {
        description:
          'Allowlist of companion sizes to be served via this site template. Set this list to null or empty to serve all companion sizes.',
      }),
    ),
    imageOnly: Type.Optional(
      Type.Boolean({ description: 'Whether to serve only static images as companions.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#siteCompanionSetting".',
      }),
    ),
  },
  { ref: 'SiteCompanionSetting', description: 'Companion Settings' },
)

export type SiteCompanionSetting = Static<typeof SiteCompanionSettingSchema>

export const SiteSkippableSettingSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#siteSkippableSetting".',
      }),
    ),
    progressOffset: Type.Optional(VideoOffsetSchema),
    skipOffset: Type.Optional(VideoOffsetSchema),
    skippable: Type.Optional(
      Type.Boolean({
        description:
          'Whether the user can skip creatives served to this site. This will act as default for new placements created under this site.',
      }),
    ),
  },
  { ref: 'SiteSkippableSetting', description: 'Skippable Settings' },
)

export type SiteSkippableSetting = Static<typeof SiteSkippableSettingSchema>

export const SiteTranscodeSettingSchema = Type.Object(
  {
    enabledVideoFormats: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'Allowlist of video formats to be served to this site template. Set this list to null or empty to serve all video formats.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#siteTranscodeSetting".',
      }),
    ),
  },
  { ref: 'SiteTranscodeSetting', description: 'Transcode Settings' },
)

export type SiteTranscodeSetting = Static<typeof SiteTranscodeSettingSchema>

export const SiteVideoSettingsSchema = Type.Object(
  {
    companionSettings: Type.Optional(SiteCompanionSettingSchema),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#siteVideoSettings".',
      }),
    ),
    obaEnabled: Type.Optional(
      Type.Boolean({ description: 'Whether OBA icons are enabled for this placement.' }),
    ),
    obaSettings: Type.Optional(ObaIconSchema),
    orientation: Type.Optional(
      Type.Union([Type.Literal('ANY'), Type.Literal('LANDSCAPE'), Type.Literal('PORTRAIT')], {
        description:
          'Orientation of a site template used for video. This will act as default for new placements created under this site.',
      }),
    ),
    skippableSettings: Type.Optional(SiteSkippableSettingSchema),
    transcodeSettings: Type.Optional(SiteTranscodeSettingSchema),
  },
  { ref: 'SiteVideoSettings', description: 'Video Settings' },
)

export type SiteVideoSettings = Static<typeof SiteVideoSettingsSchema>

export const SiteSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({
        description: 'Account ID of this site. This is a read-only field that can be left blank.',
      }),
    ),
    approved: Type.Optional(Type.Boolean({ description: 'Whether this site is approved.' })),
    directorySiteId: Type.Optional(
      Type.String({
        description:
          'Directory site associated with this site. This is a required field that is read-only after insertion.',
      }),
    ),
    directorySiteIdDimensionValue: Type.Optional(DimensionValueSchema),
    id: Type.Optional(
      Type.String({ description: 'ID of this site. This is a read-only, auto-generated field.' }),
    ),
    idDimensionValue: Type.Optional(DimensionValueSchema),
    keyName: Type.Optional(
      Type.String({
        description: 'Key name of this site. This is a read-only, auto-generated field.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#site".',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of this site.This is a required field. Must be less than 128 characters long. If this site is under a subaccount, the name must be unique among sites of the same subaccount. Otherwise, this site is a top-level site, and the name must be unique among top-level sites of the same account.',
      }),
    ),
    siteContacts: Type.Optional(Type.Array(SiteContactSchema, { description: 'Site contacts.' })),
    siteSettings: Type.Optional(SiteSettingsSchema),
    subaccountId: Type.Optional(
      Type.String({
        description:
          'Subaccount ID of this site. This is a read-only field that can be left blank.',
      }),
    ),
    videoSettings: Type.Optional(SiteVideoSettingsSchema),
  },
  { ref: 'Site', description: 'Contains properties of a site.' },
)

export type Site = Static<typeof SiteSchema>

export const SitesListResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#sitesListResponse".',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
    sites: Type.Optional(Type.Array(SiteSchema, { description: 'Site collection.' })),
  },
  { ref: 'SitesListResponse', description: 'Site List Response' },
)

export type SitesListResponse = Static<typeof SitesListResponseSchema>

export const SizesListResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#sizesListResponse".',
      }),
    ),
    sizes: Type.Optional(Type.Array(SizeSchema, { description: 'Size collection.' })),
  },
  { ref: 'SizesListResponse', description: 'Size List Response' },
)

export type SizesListResponse = Static<typeof SizesListResponseSchema>

export const SubaccountSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({
        description:
          'ID of the account that contains this subaccount. This is a read-only field that can be left blank.',
      }),
    ),
    availablePermissionIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'IDs of the available user role permissions for this subaccount.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'ID of this subaccount. This is a read-only, auto-generated field.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#subaccount".',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of this subaccount. This is a required field. Must be less than 128 characters long and be unique among subaccounts of the same account.',
      }),
    ),
  },
  { ref: 'Subaccount', description: 'Contains properties of a Campaign Manager subaccount.' },
)

export type Subaccount = Static<typeof SubaccountSchema>

export const SubaccountsListResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#subaccountsListResponse".',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
    subaccounts: Type.Optional(
      Type.Array(SubaccountSchema, { description: 'Subaccount collection.' }),
    ),
  },
  { ref: 'SubaccountsListResponse', description: 'Subaccount List Response' },
)

export type SubaccountsListResponse = Static<typeof SubaccountsListResponseSchema>

export const TargetableRemarketingListSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({
        description:
          'Account ID of this remarketing list. This is a read-only, auto-generated field that is only returned in GET requests.',
      }),
    ),
    active: Type.Optional(
      Type.Boolean({ description: 'Whether this targetable remarketing list is active.' }),
    ),
    advertiserId: Type.Optional(
      Type.String({
        description:
          'Dimension value for the advertiser ID that owns this targetable remarketing list.',
      }),
    ),
    advertiserIdDimensionValue: Type.Optional(DimensionValueSchema),
    description: Type.Optional(
      Type.String({ description: 'Targetable remarketing list description.' }),
    ),
    id: Type.Optional(Type.String({ description: 'Targetable remarketing list ID.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#targetableRemarketingList".',
      }),
    ),
    lifeSpan: Type.Optional(
      Type.String({
        description:
          'Number of days that a user should remain in the targetable remarketing list without an impression.',
      }),
    ),
    listSize: Type.Optional(
      Type.String({
        description: 'Number of users currently in the list. This is a read-only field.',
      }),
    ),
    listSource: Type.Optional(
      Type.Union(
        [
          Type.Literal('REMARKETING_LIST_SOURCE_OTHER'),
          Type.Literal('REMARKETING_LIST_SOURCE_ADX'),
          Type.Literal('REMARKETING_LIST_SOURCE_DFP'),
          Type.Literal('REMARKETING_LIST_SOURCE_XFP'),
          Type.Literal('REMARKETING_LIST_SOURCE_DFA'),
          Type.Literal('REMARKETING_LIST_SOURCE_GA'),
          Type.Literal('REMARKETING_LIST_SOURCE_YOUTUBE'),
          Type.Literal('REMARKETING_LIST_SOURCE_DBM'),
          Type.Literal('REMARKETING_LIST_SOURCE_GPLUS'),
          Type.Literal('REMARKETING_LIST_SOURCE_DMP'),
          Type.Literal('REMARKETING_LIST_SOURCE_PLAY_STORE'),
        ],
        { description: 'Product from which this targetable remarketing list was originated.' },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of the targetable remarketing list. Is no greater than 128 characters long.',
      }),
    ),
    subaccountId: Type.Optional(
      Type.String({
        description:
          'Subaccount ID of this remarketing list. This is a read-only, auto-generated field that is only returned in GET requests.',
      }),
    ),
  },
  {
    ref: 'TargetableRemarketingList',
    description:
      'Contains properties of a targetable remarketing list. Remarketing enables you to create lists of users who have performed specific actions on a site, then target ads to members of those lists. This resource is a read-only view of a remarketing list to be used to faciliate targeting ads to specific lists. Remarketing lists that are owned by your advertisers and those that are shared to your advertisers or account are accessible via this resource. To manage remarketing lists that are owned by your advertisers, use the RemarketingLists resource.',
  },
)

export type TargetableRemarketingList = Static<typeof TargetableRemarketingListSchema>

export const TargetableRemarketingListsListResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#targetableRemarketingListsListResponse".',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
    targetableRemarketingLists: Type.Optional(
      Type.Array(TargetableRemarketingListSchema, {
        description: 'Targetable remarketing list collection.',
      }),
    ),
  },
  {
    ref: 'TargetableRemarketingListsListResponse',
    description: 'Targetable remarketing list response',
  },
)

export type TargetableRemarketingListsListResponse = Static<
  typeof TargetableRemarketingListsListResponseSchema
>

export const TargetingTemplateSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({
        description:
          'Account ID of this targeting template. This field, if left unset, will be auto-generated on insert and is read-only after insert.',
      }),
    ),
    advertiserId: Type.Optional(
      Type.String({
        description:
          'Advertiser ID of this targeting template. This is a required field on insert and is read-only after insert.',
      }),
    ),
    advertiserIdDimensionValue: Type.Optional(DimensionValueSchema),
    dayPartTargeting: Type.Optional(DayPartTargetingSchema),
    geoTargeting: Type.Optional(GeoTargetingSchema),
    id: Type.Optional(
      Type.String({
        description: 'ID of this targeting template. This is a read-only, auto-generated field.',
      }),
    ),
    keyValueTargetingExpression: Type.Optional(KeyValueTargetingExpressionSchema),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#targetingTemplate".',
      }),
    ),
    languageTargeting: Type.Optional(LanguageTargetingSchema),
    listTargetingExpression: Type.Optional(ListTargetingExpressionSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Name of this targeting template. This field is required. It must be less than 256 characters long and unique within an advertiser.',
      }),
    ),
    subaccountId: Type.Optional(
      Type.String({
        description:
          'Subaccount ID of this targeting template. This field, if left unset, will be auto-generated on insert and is read-only after insert.',
      }),
    ),
    technologyTargeting: Type.Optional(TechnologyTargetingSchema),
  },
  {
    ref: 'TargetingTemplate',
    description:
      'Contains properties of a targeting template. A targeting template encapsulates targeting information which can be reused across multiple ads.',
  },
)

export type TargetingTemplate = Static<typeof TargetingTemplateSchema>

export const TargetingTemplatesListResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#targetingTemplatesListResponse".',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
    targetingTemplates: Type.Optional(
      Type.Array(TargetingTemplateSchema, { description: 'Targeting template collection.' }),
    ),
  },
  { ref: 'TargetingTemplatesListResponse', description: 'Targeting Template List Response' },
)

export type TargetingTemplatesListResponse = Static<typeof TargetingTemplatesListResponseSchema>

export const UserProfileSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({ description: 'The account ID to which this profile belongs.' }),
    ),
    accountName: Type.Optional(
      Type.String({ description: 'The account name this profile belongs to.' }),
    ),
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userProfile".',
      }),
    ),
    profileId: Type.Optional(Type.String({ description: 'The unique ID of the user profile.' })),
    subAccountId: Type.Optional(
      Type.String({ description: 'The sub account ID this profile belongs to if applicable.' }),
    ),
    subAccountName: Type.Optional(
      Type.String({ description: 'The sub account name this profile belongs to if applicable.' }),
    ),
    userName: Type.Optional(Type.String({ description: 'The user name.' })),
  },
  {
    ref: 'UserProfile',
    description:
      'A UserProfile resource lets you list all DFA user profiles that are associated with a Google user account. The profile_id needs to be specified in other API requests. ',
  },
)

export type UserProfile = Static<typeof UserProfileSchema>

export const UserProfileListSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    items: Type.Optional(
      Type.Array(UserProfileSchema, {
        description: 'The user profiles returned in this response.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userProfileList".',
      }),
    ),
  },
  { ref: 'UserProfileList', description: 'Represents the list of user profiles.' },
)

export type UserProfileList = Static<typeof UserProfileListSchema>

export const UserRolePermissionSchema = Type.Object(
  {
    availability: Type.Optional(
      Type.Union(
        [
          Type.Literal('NOT_AVAILABLE_BY_DEFAULT'),
          Type.Literal('ACCOUNT_BY_DEFAULT'),
          Type.Literal('SUBACCOUNT_AND_ACCOUNT_BY_DEFAULT'),
          Type.Literal('ACCOUNT_ALWAYS'),
          Type.Literal('SUBACCOUNT_AND_ACCOUNT_ALWAYS'),
          Type.Literal('USER_PROFILE_ONLY'),
        ],
        { description: 'Levels of availability for a user role permission.' },
      ),
    ),
    id: Type.Optional(Type.String({ description: 'ID of this user role permission.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userRolePermission".',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of this user role permission.' })),
    permissionGroupId: Type.Optional(
      Type.String({
        description: 'ID of the permission group that this user role permission belongs to.',
      }),
    ),
  },
  { ref: 'UserRolePermission', description: 'Contains properties of a user role permission.' },
)

export type UserRolePermission = Static<typeof UserRolePermissionSchema>

export const UserRoleSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({
        description:
          'Account ID of this user role. This is a read-only field that can be left blank.',
      }),
    ),
    defaultUserRole: Type.Optional(
      Type.Boolean({
        description:
          'Whether this is a default user role. Default user roles are created by the system for the account/subaccount and cannot be modified or deleted. Each default user role comes with a basic set of preassigned permissions.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'ID of this user role. This is a read-only, auto-generated field.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userRole".',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of this user role. This is a required field. Must be less than 256 characters long. If this user role is under a subaccount, the name must be unique among sites of the same subaccount. Otherwise, this user role is a top-level user role, and the name must be unique among top-level user roles of the same account.',
      }),
    ),
    parentUserRoleId: Type.Optional(
      Type.String({
        description:
          'ID of the user role that this user role is based on or copied from. This is a required field.',
      }),
    ),
    permissions: Type.Optional(
      Type.Array(UserRolePermissionSchema, {
        description: 'List of permissions associated with this user role.',
      }),
    ),
    subaccountId: Type.Optional(
      Type.String({
        description:
          'Subaccount ID of this user role. This is a read-only field that can be left blank.',
      }),
    ),
  },
  {
    ref: 'UserRole',
    description: 'Contains properties of auser role, which is used to manage user access.',
  },
)

export type UserRole = Static<typeof UserRoleSchema>

export const UserRolePermissionGroupSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'ID of this user role permission.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userRolePermissionGroup".',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of this user role permission group.' })),
  },
  {
    ref: 'UserRolePermissionGroup',
    description: 'Represents a grouping of related user role permissions.',
  },
)

export type UserRolePermissionGroup = Static<typeof UserRolePermissionGroupSchema>

export const UserRolePermissionGroupsListResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userRolePermissionGroupsListResponse".',
      }),
    ),
    userRolePermissionGroups: Type.Optional(
      Type.Array(UserRolePermissionGroupSchema, {
        description: 'User role permission group collection.',
      }),
    ),
  },
  {
    ref: 'UserRolePermissionGroupsListResponse',
    description: 'User Role Permission Group List Response',
  },
)

export type UserRolePermissionGroupsListResponse = Static<
  typeof UserRolePermissionGroupsListResponseSchema
>

export const UserRolePermissionsListResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userRolePermissionsListResponse".',
      }),
    ),
    userRolePermissions: Type.Optional(
      Type.Array(UserRolePermissionSchema, { description: 'User role permission collection.' }),
    ),
  },
  { ref: 'UserRolePermissionsListResponse', description: 'User Role Permission List Response' },
)

export type UserRolePermissionsListResponse = Static<typeof UserRolePermissionsListResponseSchema>

export const UserRolesListResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userRolesListResponse".',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Pagination token to be used for the next list operation.' }),
    ),
    userRoles: Type.Optional(Type.Array(UserRoleSchema, { description: 'User role collection.' })),
  },
  { ref: 'UserRolesListResponse', description: 'User Role List Response' },
)

export type UserRolesListResponse = Static<typeof UserRolesListResponseSchema>

export const VideoFormatSchema = Type.Object(
  {
    fileType: Type.Optional(
      Type.Union(
        [
          Type.Literal('FLV'),
          Type.Literal('THREEGPP'),
          Type.Literal('MP4'),
          Type.Literal('WEBM'),
          Type.Literal('M3U8'),
        ],
        { description: 'File type of the video format.' },
      ),
    ),
    id: Type.Optional(Type.Integer({ description: 'ID of the video format.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#videoFormat".',
      }),
    ),
    resolution: Type.Optional(SizeSchema),
    targetBitRate: Type.Optional(
      Type.Integer({ description: 'The target bit rate of this video format.' }),
    ),
  },
  { ref: 'VideoFormat', description: 'Contains information about supported video formats.' },
)

export type VideoFormat = Static<typeof VideoFormatSchema>

export const VideoFormatsListResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "dfareporting#videoFormatsListResponse".',
      }),
    ),
    videoFormats: Type.Optional(
      Type.Array(VideoFormatSchema, { description: 'Video format collection.' }),
    ),
  },
  { ref: 'VideoFormatsListResponse', description: 'Video Format List Response' },
)

export type VideoFormatsListResponse = Static<typeof VideoFormatsListResponseSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
