import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ActivateManualTriggerRequestSchema = type({}).describe(
  'Request message for ManualTriggerService.ActivateManualTrigger.',
)

export type ActivateManualTriggerRequest = typeof ActivateManualTriggerRequestSchema.infer

export const ActiveViewVideoViewabilityMetricConfigSchema = type({
  'displayName?': type('string').describe('Required. The display name of the custom metric.'),
  'minimumDuration?': type
    .enumerated(
      'VIDEO_DURATION_UNSPECIFIED',
      'VIDEO_DURATION_SECONDS_NONE',
      'VIDEO_DURATION_SECONDS_0',
      'VIDEO_DURATION_SECONDS_1',
      'VIDEO_DURATION_SECONDS_2',
      'VIDEO_DURATION_SECONDS_3',
      'VIDEO_DURATION_SECONDS_4',
      'VIDEO_DURATION_SECONDS_5',
      'VIDEO_DURATION_SECONDS_6',
      'VIDEO_DURATION_SECONDS_7',
      'VIDEO_DURATION_SECONDS_8',
      'VIDEO_DURATION_SECONDS_9',
      'VIDEO_DURATION_SECONDS_10',
      'VIDEO_DURATION_SECONDS_11',
      'VIDEO_DURATION_SECONDS_12',
      'VIDEO_DURATION_SECONDS_13',
      'VIDEO_DURATION_SECONDS_14',
      'VIDEO_DURATION_SECONDS_15',
      'VIDEO_DURATION_SECONDS_30',
      'VIDEO_DURATION_SECONDS_45',
      'VIDEO_DURATION_SECONDS_60',
    )
    .describe(
      'The minimum visible video duration required (in seconds) in order for an impression to be recorded. You must specify minimum_duration, minimum_quartile or both. If both are specified, an impression meets the metric criteria if either requirement is met (whichever happens first).',
    ),
  'minimumQuartile?': type(
    "'VIDEO_DURATION_QUARTILE_UNSPECIFIED' | 'VIDEO_DURATION_QUARTILE_NONE' | 'VIDEO_DURATION_QUARTILE_FIRST' | 'VIDEO_DURATION_QUARTILE_SECOND' | 'VIDEO_DURATION_QUARTILE_THIRD' | 'VIDEO_DURATION_QUARTILE_FOURTH'",
  ).describe(
    'The minimum visible video duration required, based on the video quartiles, in order for an impression to be recorded. You must specify minimum_duration, minimum_quartile or both. If both are specified, an impression meets the metric criteria if either requirement is met (whichever happens first).',
  ),
  'minimumViewability?': type(
    "'VIEWABILITY_PERCENT_UNSPECIFIED' | 'VIEWABILITY_PERCENT_0' | 'VIEWABILITY_PERCENT_25' | 'VIEWABILITY_PERCENT_50' | 'VIEWABILITY_PERCENT_75' | 'VIEWABILITY_PERCENT_100'",
  ).describe(
    "Required. The minimum percentage of the video ad's pixels visible on the screen in order for an impression to be recorded.",
  ),
  'minimumVolume?': type(
    "'VIDEO_VOLUME_PERCENT_UNSPECIFIED' | 'VIDEO_VOLUME_PERCENT_0' | 'VIDEO_VOLUME_PERCENT_10'",
  ).describe(
    "Required. The minimum percentage of the video ad's volume required in order for an impression to be recorded.",
  ),
}).describe('Configuration for custom Active View video viewability metrics.')

export type ActiveViewVideoViewabilityMetricConfig =
  typeof ActiveViewVideoViewabilityMetricConfigSchema.infer

export const AdUrlSchema = type({
  'type?': type(
    "'AD_URL_TYPE_UNSPECIFIED' | 'AD_URL_TYPE_BEACON_IMPRESSION' | 'AD_URL_TYPE_BEACON_EXPANDABLE_DCM_IMPRESSION' | 'AD_URL_TYPE_BEACON_CLICK' | 'AD_URL_TYPE_BEACON_SKIP'",
  ).describe('The type of the Ad URL.'),
  'url?': type('string').describe('The URL string value.'),
}).describe('Additional URLs related to the ad, including beacons.')

export type AdUrl = typeof AdUrlSchema.infer

export const AdlooxSchema = type({
  'excludedAdlooxCategories?': type(
    "'ADLOOX_UNSPECIFIED' | 'ADULT_CONTENT_HARD' | 'ADULT_CONTENT_SOFT' | 'ILLEGAL_CONTENT' | 'BORDERLINE_CONTENT' | 'DISCRIMINATORY_CONTENT' | 'VIOLENT_CONTENT_WEAPONS' | 'LOW_VIEWABILITY_DOMAINS' | 'FRAUD'",
  )
    .array()
    .describe("Adloox's brand safety settings."),
}).describe('Details of Adloox settings.')

export type Adloox = typeof AdlooxSchema.infer

export const CmHybridConfigSchema = type({
  'cmAccountId?': type('string').describe(
    'Required. Immutable. Account ID of the CM360 Floodlight configuration linked with the DV360 advertiser.',
  ),
  'cmFloodlightConfigId?': type('string').describe(
    'Required. Immutable. ID of the CM360 Floodlight configuration linked with the DV360 advertiser.',
  ),
  'cmFloodlightLinkingAuthorized?': type('boolean').describe(
    'Required. Immutable. By setting this field to `true`, you, on behalf of your company, authorize the sharing of information from the given Floodlight configuration to this Display & Video 360 advertiser.',
  ),
  'cmSyncableSiteIds?': type('string[]').describe(
    'A list of CM360 sites whose placements will be synced to DV360 as creatives. If absent or empty in CreateAdvertiser method, the system will automatically create a CM360 site. Removing sites from this list may cause DV360 creatives synced from CM360 to be deleted. At least one site must be specified.',
  ),
  'dv360ToCmCostReportingEnabled?': type('boolean').describe(
    'Whether or not to report DV360 cost to CM360.',
  ),
  'dv360ToCmDataSharingEnabled?': type('boolean').describe(
    'Whether or not to include DV360 data in CM360 data transfer reports.',
  ),
}).describe(
  'Settings for advertisers that use both Campaign Manager 360 (CM360) and third-party ad servers.',
)

export type CmHybridConfig = typeof CmHybridConfigSchema.infer

export const ThirdPartyOnlyConfigSchema = type({
  'pixelOrderIdReportingEnabled?': type('boolean').describe(
    'Whether or not order ID reporting for pixels is enabled. This value cannot be changed once set to `true`.',
  ),
}).describe('Settings for advertisers that use third-party ad servers only.')

export type ThirdPartyOnlyConfig = typeof ThirdPartyOnlyConfigSchema.infer

export const AdvertiserAdServerConfigSchema = type({
  'cmHybridConfig?': CmHybridConfigSchema.describe(
    'The configuration for advertisers that use both Campaign Manager 360 (CM360) and third-party ad servers.',
  ),
  'thirdPartyOnlyConfig?': ThirdPartyOnlyConfigSchema.describe(
    'The configuration for advertisers that use third-party ad servers only.',
  ),
}).describe('Ad server related settings of an advertiser.')

export type AdvertiserAdServerConfig = typeof AdvertiserAdServerConfigSchema.infer

export const AdvertiserBillingConfigSchema = type({
  'billingProfileId?': type('string').describe(
    "The ID of a billing profile assigned to the advertiser. This field will default to the default billing profile ID of the advertiser's parent partner if a value is not provided.",
  ),
}).describe('Billing related settings of an advertiser.')

export type AdvertiserBillingConfig = typeof AdvertiserBillingConfigSchema.infer

export const AdvertiserCreativeConfigSchema = type({
  'dynamicCreativeEnabled?': type('boolean').describe(
    'Whether or not the advertiser is enabled for dynamic creatives.',
  ),
  'iasClientId?': type('string').describe(
    'An ID for configuring campaign monitoring provided by Integral Ad Service (IAS). The DV360 system will append an IAS "Campaign Monitor" tag containing this ID to the creative tag.',
  ),
  'obaComplianceDisabled?': type('boolean').describe(
    "Whether or not to use DV360's Online Behavioral Advertising (OBA) compliance. Warning: Changing OBA settings may cause the audit status of your creatives to be reset by some ad exchanges, making them ineligible to serve until they are re-approved.",
  ),
  'videoCreativeDataSharingAuthorized?': type('boolean').describe(
    "By setting this field to `true`, you, on behalf of your company, authorize Google to use video creatives associated with this Display & Video 360 advertiser to provide reporting and features related to the advertiser's television campaigns. Applicable only when the advertiser has a CM360 hybrid ad server configuration.",
  ),
}).describe('Creatives related settings of an advertiser.')

export type AdvertiserCreativeConfig = typeof AdvertiserCreativeConfigSchema.infer

export const SdfConfigSchema = type({
  'adminEmail?': type('string').describe(
    'An administrator email address to which the SDF processing status reports will be sent.',
  ),
  'version?': type(
    "'SDF_VERSION_UNSPECIFIED' | 'SDF_VERSION_3_1' | 'SDF_VERSION_4' | 'SDF_VERSION_4_1' | 'SDF_VERSION_4_2' | 'SDF_VERSION_5' | 'SDF_VERSION_5_1' | 'SDF_VERSION_5_2' | 'SDF_VERSION_5_3' | 'SDF_VERSION_5_4' | 'SDF_VERSION_5_5'",
  ).describe('Required. The version of SDF being used.'),
}).describe('Structured Data File (SDF) related settings.')

export type SdfConfig = typeof SdfConfigSchema.infer

export const AdvertiserSdfConfigSchema = type({
  'overridePartnerSdfConfig?': type('boolean').describe(
    'Whether or not this advertiser overrides the SDF configuration of its parent partner. By default, an advertiser inherits the SDF configuration from the parent partner. To override the partner configuration, set this field to `true` and provide the new configuration in sdfConfig.',
  ),
  'sdfConfig?': SdfConfigSchema.describe(
    'The SDF configuration for the advertiser. * Required when overridePartnerSdfConfig is `true`. * Output only when overridePartnerSdfConfig is `false`.',
  ),
}).describe('Structured Data Files (SDF) settings of an advertiser.')

export type AdvertiserSdfConfig = typeof AdvertiserSdfConfigSchema.infer

export const AdvertiserDataAccessConfigSchema = type({
  'sdfConfig?': AdvertiserSdfConfigSchema.describe(
    'Structured Data Files (SDF) settings for the advertiser. If not specified, the SDF settings of the parent partner are used.',
  ),
}).describe('Settings that control how advertiser related data may be accessed.')

export type AdvertiserDataAccessConfig = typeof AdvertiserDataAccessConfigSchema.infer

export const AdvertiserGeneralConfigSchema = type({
  'currencyCode?': type('string').describe(
    "Required. Immutable. Advertiser's currency in ISO 4217 format. Accepted codes and the currencies they represent are: Currency Code : Currency Name * `ARS` : Argentine Peso * `AUD` : Australian Dollar * `BRL` : Brazilian Real * `CAD` : Canadian Dollar * `CHF` : Swiss Franc * `CLP` : Chilean Peso * `CNY` : Chinese Yuan * `COP` : Colombian Peso * `CZK` : Czech Koruna * `DKK` : Danish Krone * `EGP` : Egyption Pound * `EUR` : Euro * `GBP` : British Pound * `HKD` : Hong Kong Dollar * `HUF` : Hungarian Forint * `IDR` : Indonesian Rupiah * `ILS` : Israeli Shekel * `INR` : Indian Rupee * `JPY` : Japanese Yen * `KRW` : South Korean Won * `MXN` : Mexican Pesos * `MYR` : Malaysian Ringgit * `NGN` : Nigerian Naira * `NOK` : Norwegian Krone * `NZD` : New Zealand Dollar * `PEN` : Peruvian Nuevo Sol * `PLN` : Polish Zloty * `RON` : New Romanian Leu * `RUB` : Russian Ruble * `SEK` : Swedish Krona * `TRY` : Turkish Lira * `TWD` : New Taiwan Dollar * `USD` : US Dollar * `ZAR` : South African Rand",
  ),
  'domainUrl?': type('string').describe(
    "Required. The domain URL of the advertiser's primary website. The system will send this information to publishers that require website URL to associate a campaign with an advertiser. Provide a URL with no path or query string, beginning with `http:` or `https:`. For example, http://www.example.com",
  ),
  'timeZone?': type('string').describe(
    "Output only. The standard TZ database name of the advertiser's time zone. For example, `America/New_York`. See more at: https://en.wikipedia.org/wiki/List_of_tz_database_time_zones For CM360 hybrid advertisers, the time zone is the same as that of the associated CM360 account; for third-party only advertisers, the time zone is the same as that of the parent partner.",
  ),
}).describe('General settings of an advertiser.')

export type AdvertiserGeneralConfig = typeof AdvertiserGeneralConfigSchema.infer

export const IntegrationDetailsSchema = type({
  'details?': type('string').describe(
    'Additional details of the entry in string format. Must be UTF-8 encoded with a length of no more than 1000 characters.',
  ),
  'integrationCode?': type('string').describe(
    'An external identifier to be associated with the entry. The integration code will show up together with the entry in many places in the system, for example, reporting. Must be UTF-8 encoded with a length of no more than 500 characters.',
  ),
}).describe('Integration details of an entry.')

export type IntegrationDetails = typeof IntegrationDetailsSchema.infer

export const AdvertiserTargetingConfigSchema = type({
  'exemptTvFromViewabilityTargeting?': type('boolean').describe(
    'Whether or not connected TV devices are exempt from viewability targeting for all video line items under the advertiser.',
  ),
}).describe('Targeting settings related to ad serving of an advertiser.')

export type AdvertiserTargetingConfig = typeof AdvertiserTargetingConfigSchema.infer

export const AdvertiserSchema = type({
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
}).describe('A single advertiser in Display & Video 360 (DV360).')

export type Advertiser = typeof AdvertiserSchema.infer

export const AgeRangeAssignedTargetingOptionDetailsSchema = type({
  'ageRange?': type
    .enumerated(
      'AGE_RANGE_UNSPECIFIED',
      'AGE_RANGE_18_24',
      'AGE_RANGE_25_34',
      'AGE_RANGE_35_44',
      'AGE_RANGE_45_54',
      'AGE_RANGE_55_64',
      'AGE_RANGE_65_PLUS',
      'AGE_RANGE_UNKNOWN',
      'AGE_RANGE_18_20',
      'AGE_RANGE_21_24',
      'AGE_RANGE_25_29',
      'AGE_RANGE_30_34',
      'AGE_RANGE_35_39',
      'AGE_RANGE_40_44',
      'AGE_RANGE_45_49',
      'AGE_RANGE_50_54',
      'AGE_RANGE_55_59',
      'AGE_RANGE_60_64',
    )
    .describe(
      'The age range of an audience. We only support targeting a continuous age range of an audience. Thus, the age range represented in this field can be 1) targeted solely, or, 2) part of a larger continuous age range. The reach of a continuous age range targeting can be expanded by also targeting an audience of an unknown age. Output only in v1. Required in v2.',
    ),
}).describe(
  'Represents a targetable age range. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_AGE_RANGE`.',
)

export type AgeRangeAssignedTargetingOptionDetails =
  typeof AgeRangeAssignedTargetingOptionDetailsSchema.infer

export const AgeRangeTargetingOptionDetailsSchema = type({
  'ageRange?': type
    .enumerated(
      'AGE_RANGE_UNSPECIFIED',
      'AGE_RANGE_18_24',
      'AGE_RANGE_25_34',
      'AGE_RANGE_35_44',
      'AGE_RANGE_45_54',
      'AGE_RANGE_55_64',
      'AGE_RANGE_65_PLUS',
      'AGE_RANGE_UNKNOWN',
      'AGE_RANGE_18_20',
      'AGE_RANGE_21_24',
      'AGE_RANGE_25_29',
      'AGE_RANGE_30_34',
      'AGE_RANGE_35_39',
      'AGE_RANGE_40_44',
      'AGE_RANGE_45_49',
      'AGE_RANGE_50_54',
      'AGE_RANGE_55_59',
      'AGE_RANGE_60_64',
    )
    .describe('Output only. The age range of an audience.'),
}).describe(
  'Represents a targetable age range. This will be populated in the age_range_details field when targeting_type is `TARGETING_TYPE_AGE_RANGE`.',
)

export type AgeRangeTargetingOptionDetails = typeof AgeRangeTargetingOptionDetailsSchema.infer

export const AppAssignedTargetingOptionDetailsSchema = type({
  'appId?': type('string').describe(
    "Required. The ID of the app. Android's Play store app uses bundle ID, for example `com.google.android.gm`. Apple's App store app ID uses 9 digit string, for example `422689480`.",
  ),
  'appPlatform?': type(
    "'APP_PLATFORM_UNSPECIFIED' | 'APP_PLATFORM_IOS' | 'APP_PLATFORM_ANDROID' | 'APP_PLATFORM_ROKU' | 'APP_PLATFORM_AMAZON_FIRETV' | 'APP_PLATFORM_PLAYSTATION' | 'APP_PLATFORM_APPLE_TV' | 'APP_PLATFORM_XBOX' | 'APP_PLATFORM_SAMSUNG_TV' | 'APP_PLATFORM_ANDROID_TV' | 'APP_PLATFORM_GENERIC_CTV'",
  ).describe(
    'Indicates the platform of the targeted app. If this field is not specified, the app platform will be assumed to be mobile (i.e., Android or iOS), and we will derive the appropriate mobile platform from the app ID.',
  ),
  'displayName?': type('string').describe('Output only. The display name of the app.'),
  'negative?': type('boolean').describe('Indicates if this option is being negatively targeted.'),
}).describe(
  'Details for assigned app targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_APP`.',
)

export type AppAssignedTargetingOptionDetails = typeof AppAssignedTargetingOptionDetailsSchema.infer

export const AppCategoryAssignedTargetingOptionDetailsSchema = type({
  'displayName?': type('string').describe('Output only. The display name of the app category.'),
  'negative?': type('boolean').describe('Indicates if this option is being negatively targeted.'),
  'targetingOptionId?': type('string').describe(
    'Required. The targeting_option_id field when targeting_type is `TARGETING_TYPE_APP_CATEGORY`.',
  ),
}).describe(
  'Details for assigned app category targeting option. This will be populated in the app_category_details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_APP_CATEGORY`.',
)

export type AppCategoryAssignedTargetingOptionDetails =
  typeof AppCategoryAssignedTargetingOptionDetailsSchema.infer

export const AppCategoryTargetingOptionDetailsSchema = type({
  'displayName?': type('string').describe('Output only. The name of the app collection.'),
}).describe(
  'Represents a targetable collection of apps. A collection lets you target dynamic groups of related apps that are maintained by the platform, for example `All Apps/Google Play/Games`. This will be populated in the app_category_details field when targeting_type is `TARGETING_TYPE_APP_CATEGORY`.',
)

export type AppCategoryTargetingOptionDetails = typeof AppCategoryTargetingOptionDetailsSchema.infer

export const AssetSchema = type({
  'content?': type('string').describe(
    'The asset content. For uploaded assets, the content is the serving path.',
  ),
  'mediaId?': type('string').describe(
    'Media ID of the uploaded asset. This is a unique identifier for the asset. This ID can be passed to other API calls, e.g. CreateCreative to associate the asset with a creative. The Media ID space updated on **April 5, 2023**. Update media IDs cached before **April 5, 2023** by retrieving the new media ID from associated creative resources or re-uploading the asset.',
  ),
}).describe('A single asset.')

export type Asset = typeof AssetSchema.infer

export const AssetAssociationSchema = type({
  'asset?': AssetSchema.describe('The associated asset.'),
  'role?': type
    .enumerated(
      'ASSET_ROLE_UNSPECIFIED',
      'ASSET_ROLE_MAIN',
      'ASSET_ROLE_BACKUP',
      'ASSET_ROLE_POLITE_LOAD',
      'ASSET_ROLE_HEADLINE',
      'ASSET_ROLE_LONG_HEADLINE',
      'ASSET_ROLE_BODY',
      'ASSET_ROLE_LONG_BODY',
      'ASSET_ROLE_CAPTION_URL',
      'ASSET_ROLE_CALL_TO_ACTION',
      'ASSET_ROLE_ADVERTISER_NAME',
      'ASSET_ROLE_PRICE',
      'ASSET_ROLE_ANDROID_APP_ID',
      'ASSET_ROLE_IOS_APP_ID',
      'ASSET_ROLE_RATING',
      'ASSET_ROLE_ICON',
      'ASSET_ROLE_COVER_IMAGE',
    )
    .describe('The role of this asset for the creative.'),
}).describe('Asset association for the creative.')

export type AssetAssociation = typeof AssetAssociationSchema.infer

export const AssignedInventorySourceSchema = type({
  'assignedInventorySourceId?': type('string').describe(
    'Output only. The unique ID of the assigned inventory source. The ID is only unique within a given inventory source group. It may be reused in other contexts.',
  ),
  'inventorySourceId?': type('string').describe(
    'Required. The ID of the inventory source entity being targeted.',
  ),
  'name?': type('string').describe(
    'Output only. The resource name of the assigned inventory source.',
  ),
}).describe('An assignment between a targetable inventory source and an inventory source group.')

export type AssignedInventorySource = typeof AssignedInventorySourceSchema.infer

export const AssignedLocationSchema = type({
  'assignedLocationId?': type('string').describe(
    'Output only. The unique ID of the assigned location. The ID is only unique within a location list. It may be reused in other contexts.',
  ),
  'name?': type('string').describe('Output only. The resource name of the assigned location.'),
  'targetingOptionId?': type('string').describe(
    'Required. The ID of the targeting option assigned to the location list. Must be of type TARGETING_TYPE_GEO_REGION.',
  ),
}).describe(
  'An assignment between a location list and a relevant targeting option. Currently, geo region targeting options are the only supported option for assignment.',
)

export type AssignedLocation = typeof AssignedLocationSchema.infer

export const FirstAndThirdPartyAudienceTargetingSettingSchema = type({
  'firstAndThirdPartyAudienceId?': type('string').describe(
    'Required. First and third party audience id of the first and third party audience targeting setting. This id is first_and_third_party_audience_id.',
  ),
  'recency?': type
    .enumerated(
      'RECENCY_NO_LIMIT',
      'RECENCY_1_MINUTE',
      'RECENCY_5_MINUTES',
      'RECENCY_10_MINUTES',
      'RECENCY_15_MINUTES',
      'RECENCY_30_MINUTES',
      'RECENCY_1_HOUR',
      'RECENCY_2_HOURS',
      'RECENCY_3_HOURS',
      'RECENCY_6_HOURS',
      'RECENCY_12_HOURS',
      'RECENCY_1_DAY',
      'RECENCY_2_DAYS',
      'RECENCY_3_DAYS',
      'RECENCY_5_DAYS',
      'RECENCY_7_DAYS',
      'RECENCY_10_DAYS',
      'RECENCY_14_DAYS',
      'RECENCY_15_DAYS',
      'RECENCY_21_DAYS',
      'RECENCY_28_DAYS',
      'RECENCY_30_DAYS',
      'RECENCY_40_DAYS',
      'RECENCY_45_DAYS',
      'RECENCY_60_DAYS',
      'RECENCY_90_DAYS',
      'RECENCY_120_DAYS',
      'RECENCY_180_DAYS',
      'RECENCY_270_DAYS',
      'RECENCY_365_DAYS',
    )
    .describe(
      'The recency of the first and third party audience targeting setting. Only applicable to first party audiences, otherwise will be ignored. For more info, refer to https://support.google.com/displayvideo/answer/2949947#recency When unspecified, no recency limit will be used.',
    ),
}).describe('Details of first and third party audience targeting setting.')

export type FirstAndThirdPartyAudienceTargetingSetting =
  typeof FirstAndThirdPartyAudienceTargetingSettingSchema.infer

export const FirstAndThirdPartyAudienceGroupSchema = type({
  'settings?': type(FirstAndThirdPartyAudienceTargetingSettingSchema)
    .array()
    .describe(
      'Required. All first and third party audience targeting settings in first and third party audience group. Repeated settings with same id are not allowed.',
    ),
}).describe(
  'Details of first and third party audience group. All first and third party audience targeting settings are logically ‘OR’ of each other.',
)

export type FirstAndThirdPartyAudienceGroup = typeof FirstAndThirdPartyAudienceGroupSchema.infer

export const GoogleAudienceTargetingSettingSchema = type({
  'googleAudienceId?': type('string').describe(
    'Required. Google audience id of the Google audience targeting setting. This id is google_audience_id.',
  ),
}).describe('Details of Google audience targeting setting.')

export type GoogleAudienceTargetingSetting = typeof GoogleAudienceTargetingSettingSchema.infer

export const GoogleAudienceGroupSchema = type({
  'settings?': type(GoogleAudienceTargetingSettingSchema)
    .array()
    .describe(
      'Required. All Google audience targeting settings in Google audience group. Repeated settings with same id will be ignored.',
    ),
}).describe(
  'Details of Google audience group. All Google audience targeting settings are logically ‘OR’ of each other.',
)

export type GoogleAudienceGroup = typeof GoogleAudienceGroupSchema.infer

export const CombinedAudienceTargetingSettingSchema = type({
  'combinedAudienceId?': type('string').describe(
    'Required. Combined audience id of combined audience targeting setting. This id is combined_audience_id.',
  ),
}).describe('Details of combined audience targeting setting.')

export type CombinedAudienceTargetingSetting = typeof CombinedAudienceTargetingSettingSchema.infer

export const CombinedAudienceGroupSchema = type({
  'settings?': type(CombinedAudienceTargetingSettingSchema)
    .array()
    .describe(
      'Required. All combined audience targeting settings in combined audience group. Repeated settings with same id will be ignored. The number of combined audience settings should be no more than five, error will be thrown otherwise.',
    ),
}).describe(
  'Details of combined audience group. All combined audience targeting settings are logically ‘OR’ of each other.',
)

export type CombinedAudienceGroup = typeof CombinedAudienceGroupSchema.infer

export const CustomListTargetingSettingSchema = type({
  'customListId?': type('string').describe(
    'Required. Custom id of custom list targeting setting. This id is custom_list_id.',
  ),
}).describe('Details of custom list targeting setting.')

export type CustomListTargetingSetting = typeof CustomListTargetingSettingSchema.infer

export const CustomListGroupSchema = type({
  'settings?': type(CustomListTargetingSettingSchema)
    .array()
    .describe(
      'Required. All custom list targeting settings in custom list group. Repeated settings with same id will be ignored.',
    ),
}).describe(
  'Details of custom list group. All custom list targeting settings are logically ‘OR’ of each other.',
)

export type CustomListGroup = typeof CustomListGroupSchema.infer

export const AudienceGroupAssignedTargetingOptionDetailsSchema = type({
  'excludedFirstAndThirdPartyAudienceGroup?': FirstAndThirdPartyAudienceGroupSchema.describe(
    'The first and third party audience ids and recencies of the excluded first and third party audience group. Used for negative targeting. The COMPLEMENT of the UNION of this group and other excluded audience groups is used as an INTERSECTION to any positive audience targeting. All items are logically ‘OR’ of each other.',
  ),
  'excludedGoogleAudienceGroup?': GoogleAudienceGroupSchema.describe(
    'The Google audience ids of the excluded Google audience group. Used for negative targeting. The COMPLEMENT of the UNION of this group and other excluded audience groups is used as an INTERSECTION to any positive audience targeting. Only contains Affinity, In-market and Installed-apps type Google audiences. All items are logically ‘OR’ of each other.',
  ),
  'includedCombinedAudienceGroup?': CombinedAudienceGroupSchema.describe(
    'The combined audience ids of the included combined audience group. Contains combined audience ids only.',
  ),
  'includedCustomListGroup?': CustomListGroupSchema.describe(
    'The custom list ids of the included custom list group. Contains custom list ids only.',
  ),
  'includedFirstAndThirdPartyAudienceGroups?': type(FirstAndThirdPartyAudienceGroupSchema)
    .array()
    .describe(
      "The first and third party audience ids and recencies of included first and third party audience groups. Each first and third party audience group contains first and third party audience ids only. The relation between each first and third party audience group is INTERSECTION, and the result is UNION'ed with other audience groups. Repeated groups with same settings will be ignored.",
    ),
  'includedGoogleAudienceGroup?': GoogleAudienceGroupSchema.describe(
    'The Google audience ids of the included Google audience group. Contains Google audience ids only.',
  ),
}).describe(
  'Assigned audience group targeting option details. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_AUDIENCE_GROUP`. The relation between each group is UNION, except for excluded_first_and_third_party_audience_group and excluded_google_audience_group, of which COMPLEMENT is used as an INTERSECTION with other groups.',
)

export type AudienceGroupAssignedTargetingOptionDetails =
  typeof AudienceGroupAssignedTargetingOptionDetailsSchema.infer

export const AudioContentTypeAssignedTargetingOptionDetailsSchema = type({
  'audioContentType?': type(
    "'AUDIO_CONTENT_TYPE_UNSPECIFIED' | 'AUDIO_CONTENT_TYPE_UNKNOWN' | 'AUDIO_CONTENT_TYPE_MUSIC' | 'AUDIO_CONTENT_TYPE_BROADCAST' | 'AUDIO_CONTENT_TYPE_PODCAST'",
  ).describe('The audio content type. Output only in v1. Required in v2.'),
}).describe(
  'Details for audio content type assigned targeting option. This will be populated in the audio_content_type_details field when targeting_type is `TARGETING_TYPE_AUDIO_CONTENT_TYPE`. Explicitly targeting all options is not supported. Remove all audio content type targeting options to achieve this effect.',
)

export type AudioContentTypeAssignedTargetingOptionDetails =
  typeof AudioContentTypeAssignedTargetingOptionDetailsSchema.infer

export const AuthorizedSellerStatusAssignedTargetingOptionDetailsSchema = type({
  'authorizedSellerStatus?': type(
    "'AUTHORIZED_SELLER_STATUS_UNSPECIFIED' | 'AUTHORIZED_SELLER_STATUS_AUTHORIZED_DIRECT_SELLERS_ONLY' | 'AUTHORIZED_SELLER_STATUS_AUTHORIZED_AND_NON_PARTICIPATING_PUBLISHERS'",
  ).describe('Output only. The authorized seller status to target.'),
  'targetingOptionId?': type('string').describe(
    'Required. The targeting_option_id of a TargetingOption of type `TARGETING_TYPE_AUTHORIZED_SELLER_STATUS`.',
  ),
}).describe(
  'Represents an assigned authorized seller status. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_AUTHORIZED_SELLER_STATUS`.',
)

export type AuthorizedSellerStatusAssignedTargetingOptionDetails =
  typeof AuthorizedSellerStatusAssignedTargetingOptionDetailsSchema.infer

export const BrowserAssignedTargetingOptionDetailsSchema = type({
  'displayName?': type('string').describe('Output only. The display name of the browser.'),
  'negative?': type('boolean').describe(
    'Indicates if this option is being negatively targeted. All assigned browser targeting options on the same resource must have the same value for this field.',
  ),
  'targetingOptionId?': type('string').describe(
    'Required. The targeting_option_id of a TargetingOption of type `TARGETING_TYPE_BROWSER`.',
  ),
}).describe(
  'Details for assigned browser targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_BROWSER`.',
)

export type BrowserAssignedTargetingOptionDetails =
  typeof BrowserAssignedTargetingOptionDetailsSchema.infer

export const BusinessChainAssignedTargetingOptionDetailsSchema = type({
  'displayName?': type('string').describe(
    'Output only. The display name of a business chain, e.g. "KFC", "Chase Bank".',
  ),
  'proximityRadiusAmount?': type('number').describe(
    'Required. The radius of the area around the business chain that will be targeted. The units of the radius are specified by proximity_radius_unit. Must be 1 to 800 if unit is `DISTANCE_UNIT_KILOMETERS` and 1 to 500 if unit is `DISTANCE_UNIT_MILES`. The minimum increment for both cases is 0.1. Inputs will be rounded to the nearest acceptable value if it is too granular, e.g. 15.57 will become 15.6.',
  ),
  'proximityRadiusUnit?': type(
    "'DISTANCE_UNIT_UNSPECIFIED' | 'DISTANCE_UNIT_MILES' | 'DISTANCE_UNIT_KILOMETERS'",
  ).describe('Required. The unit of distance by which the targeting radius is measured.'),
  'targetingOptionId?': type('string').describe(
    'Required. The targeting_option_id of a TargetingOption of type `TARGETING_TYPE_BUSINESS_CHAIN`. Accepted business chain targeting option IDs can be retrieved using SearchTargetingOptions.',
  ),
}).describe(
  'Details for assigned Business chain targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_BUSINESS_CHAIN`.',
)

export type BusinessChainAssignedTargetingOptionDetails =
  typeof BusinessChainAssignedTargetingOptionDetailsSchema.infer

export const CarrierAndIspAssignedTargetingOptionDetailsSchema = type({
  'displayName?': type('string').describe('Output only. The display name of the carrier or ISP.'),
  'negative?': type('boolean').describe(
    'Indicates if this option is being negatively targeted. All assigned carrier and ISP targeting options on the same resource must have the same value for this field.',
  ),
  'targetingOptionId?': type('string').describe(
    'Required. The targeting_option_id of a TargetingOption of type `TARGETING_TYPE_CARRIER_AND_ISP`.',
  ),
}).describe(
  'Details for assigned carrier and ISP targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_CARRIER_AND_ISP`.',
)

export type CarrierAndIspAssignedTargetingOptionDetails =
  typeof CarrierAndIspAssignedTargetingOptionDetailsSchema.infer

export const CategoryAssignedTargetingOptionDetailsSchema = type({
  'displayName?': type('string').describe('Output only. The display name of the category.'),
  'negative?': type('boolean').describe('Indicates if this option is being negatively targeted.'),
  'targetingOptionId?': type('string').describe(
    'Required. The targeting_option_id field when targeting_type is `TARGETING_TYPE_CATEGORY`.',
  ),
}).describe(
  'Assigned category targeting option details. This will be populated in the category_details field when targeting_type is `TARGETING_TYPE_CATEGORY`.',
)

export type CategoryAssignedTargetingOptionDetails =
  typeof CategoryAssignedTargetingOptionDetailsSchema.infer

export const ChannelAssignedTargetingOptionDetailsSchema = type({
  'channelId?': type('string').describe(
    'Required. ID of the channel. Should refer to the channel ID field on a [Partner-owned channel](partners.channels#Channel.FIELDS.channel_id) or [advertiser-owned channel](advertisers.channels#Channel.FIELDS.channel_id) resource.',
  ),
  'negative?': type('boolean').describe(
    'Indicates if this option is being negatively targeted. For advertiser level assigned targeting option, this field must be true.',
  ),
}).describe(
  'Details for assigned channel targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_CHANNEL`.',
)

export type ChannelAssignedTargetingOptionDetails =
  typeof ChannelAssignedTargetingOptionDetailsSchema.infer

export const ContentDurationAssignedTargetingOptionDetailsSchema = type({
  'contentDuration?': type(
    "'CONTENT_DURATION_UNSPECIFIED' | 'CONTENT_DURATION_UNKNOWN' | 'CONTENT_DURATION_0_TO_1_MIN' | 'CONTENT_DURATION_1_TO_5_MIN' | 'CONTENT_DURATION_5_TO_15_MIN' | 'CONTENT_DURATION_15_TO_30_MIN' | 'CONTENT_DURATION_30_TO_60_MIN' | 'CONTENT_DURATION_OVER_60_MIN'",
  ).describe('Output only. The content duration.'),
  'targetingOptionId?': type('string').describe(
    'Required. The targeting_option_id field when targeting_type is `TARGETING_TYPE_CONTENT_DURATION`.',
  ),
}).describe(
  'Details for content duration assigned targeting option. This will be populated in the content_duration_details field when targeting_type is `TARGETING_TYPE_CONTENT_DURATION`. Explicitly targeting all options is not supported. Remove all content duration targeting options to achieve this effect.',
)

export type ContentDurationAssignedTargetingOptionDetails =
  typeof ContentDurationAssignedTargetingOptionDetailsSchema.infer

export const ContentGenreAssignedTargetingOptionDetailsSchema = type({
  'displayName?': type('string').describe('Output only. The display name of the content genre.'),
  'negative?': type('boolean').describe('Indicates if this option is being negatively targeted.'),
  'targetingOptionId?': type('string').describe(
    'Required. The targeting_option_id field when targeting_type is `TARGETING_TYPE_CONTENT_GENRE`.',
  ),
}).describe(
  'Details for content genre assigned targeting option. This will be populated in the content_genre_details field when targeting_type is `TARGETING_TYPE_CONTENT_GENRE`. Explicitly targeting all options is not supported. Remove all content genre targeting options to achieve this effect.',
)

export type ContentGenreAssignedTargetingOptionDetails =
  typeof ContentGenreAssignedTargetingOptionDetailsSchema.infer

export const ContentInstreamPositionAssignedTargetingOptionDetailsSchema = type({
  'adType?': type(
    "'AD_TYPE_UNSPECIFIED' | 'AD_TYPE_DISPLAY' | 'AD_TYPE_VIDEO' | 'AD_TYPE_AUDIO'",
  ).describe(
    'Output only. The ad type to target. Only applicable to insertion order targeting and new line items supporting the specified ad type will inherit this targeting option by default. Possible values are: * `AD_TYPE_VIDEO`, the setting will be inherited by new line item when line_item_type is `LINE_ITEM_TYPE_VIDEO_DEFAULT`. * `AD_TYPE_AUDIO`, the setting will be inherited by new line item when line_item_type is `LINE_ITEM_TYPE_AUDIO_DEFAULT`.',
  ),
  'contentInstreamPosition?': type(
    "'CONTENT_INSTREAM_POSITION_UNSPECIFIED' | 'CONTENT_INSTREAM_POSITION_PRE_ROLL' | 'CONTENT_INSTREAM_POSITION_MID_ROLL' | 'CONTENT_INSTREAM_POSITION_POST_ROLL' | 'CONTENT_INSTREAM_POSITION_UNKNOWN'",
  ).describe(
    'The content instream position for video or audio ads. Output only in v1. Required in v2.',
  ),
}).describe(
  'Assigned content instream position targeting option details. This will be populated in the content_instream_position_details field when targeting_type is `TARGETING_TYPE_CONTENT_INSTREAM_POSITION`.',
)

export type ContentInstreamPositionAssignedTargetingOptionDetails =
  typeof ContentInstreamPositionAssignedTargetingOptionDetailsSchema.infer

export const ContentOutstreamPositionAssignedTargetingOptionDetailsSchema = type({
  'adType?': type(
    "'AD_TYPE_UNSPECIFIED' | 'AD_TYPE_DISPLAY' | 'AD_TYPE_VIDEO' | 'AD_TYPE_AUDIO'",
  ).describe(
    'Output only. The ad type to target. Only applicable to insertion order targeting and new line items supporting the specified ad type will inherit this targeting option by default. Possible values are: * `AD_TYPE_DISPLAY`, the setting will be inherited by new line item when line_item_type is `LINE_ITEM_TYPE_DISPLAY_DEFAULT`. * `AD_TYPE_VIDEO`, the setting will be inherited by new line item when line_item_type is `LINE_ITEM_TYPE_VIDEO_DEFAULT`.',
  ),
  'contentOutstreamPosition?': type(
    "'CONTENT_OUTSTREAM_POSITION_UNSPECIFIED' | 'CONTENT_OUTSTREAM_POSITION_UNKNOWN' | 'CONTENT_OUTSTREAM_POSITION_IN_ARTICLE' | 'CONTENT_OUTSTREAM_POSITION_IN_BANNER' | 'CONTENT_OUTSTREAM_POSITION_IN_FEED' | 'CONTENT_OUTSTREAM_POSITION_INTERSTITIAL'",
  ).describe('The content outstream position. Output only in v1. Required in v2.'),
}).describe(
  'Assigned content outstream position targeting option details. This will be populated in the content_outstream_position_details field when targeting_type is `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION`.',
)

export type ContentOutstreamPositionAssignedTargetingOptionDetails =
  typeof ContentOutstreamPositionAssignedTargetingOptionDetailsSchema.infer

export const ContentStreamTypeAssignedTargetingOptionDetailsSchema = type({
  'contentStreamType?': type(
    "'CONTENT_STREAM_TYPE_UNSPECIFIED' | 'CONTENT_LIVE_STREAM' | 'CONTENT_ON_DEMAND'",
  ).describe('Output only. The content stream type.'),
  'targetingOptionId?': type('string').describe(
    'Required. The targeting_option_id field when targeting_type is `TARGETING_TYPE_CONTENT_STREAM_TYPE`.',
  ),
}).describe(
  'Details for content stream type assigned targeting option. This will be populated in the content_stream_type_details field when targeting_type is `TARGETING_TYPE_CONTENT_STREAM_TYPE`. Explicitly targeting all options is not supported. Remove all content stream type targeting options to achieve this effect.',
)

export type ContentStreamTypeAssignedTargetingOptionDetails =
  typeof ContentStreamTypeAssignedTargetingOptionDetailsSchema.infer

export const DayAndTimeAssignedTargetingOptionDetailsSchema = type({
  'dayOfWeek?': type(
    "'DAY_OF_WEEK_UNSPECIFIED' | 'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY'",
  ).describe('Required. The day of the week for this day and time targeting setting.'),
  'endHour?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Required. The end hour for day and time targeting. Must be between 1 (1 hour after start of day) and 24 (end of day).',
  ),
  'startHour?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Required. The start hour for day and time targeting. Must be between 0 (start of day) and 23 (1 hour before end of day).',
  ),
  'timeZoneResolution?': type(
    "'TIME_ZONE_RESOLUTION_UNSPECIFIED' | 'TIME_ZONE_RESOLUTION_END_USER' | 'TIME_ZONE_RESOLUTION_ADVERTISER'",
  ).describe(
    'Required. The mechanism used to determine which timezone to use for this day and time targeting setting.',
  ),
}).describe(
  'Representation of a segment of time defined on a specific day of the week and with a start and end time. The time represented by `start_hour` must be before the time represented by `end_hour`.',
)

export type DayAndTimeAssignedTargetingOptionDetails =
  typeof DayAndTimeAssignedTargetingOptionDetailsSchema.infer

export const DeviceMakeModelAssignedTargetingOptionDetailsSchema = type({
  'displayName?': type('string').describe(
    'Output only. The display name of the device make and model.',
  ),
  'negative?': type('boolean').describe('Indicates if this option is being negatively targeted.'),
  'targetingOptionId?': type('string').describe(
    'Required. The targeting_option_id field when targeting_type is `TARGETING_TYPE_DEVICE_MAKE_MODEL`.',
  ),
}).describe(
  'Assigned device make and model targeting option details. This will be populated in the device_make_model_details field when targeting_type is `TARGETING_TYPE_DEVICE_MAKE_MODEL`.',
)

export type DeviceMakeModelAssignedTargetingOptionDetails =
  typeof DeviceMakeModelAssignedTargetingOptionDetailsSchema.infer

export const DeviceTypeAssignedTargetingOptionDetailsSchema = type({
  'deviceType?': type(
    "'DEVICE_TYPE_UNSPECIFIED' | 'DEVICE_TYPE_COMPUTER' | 'DEVICE_TYPE_CONNECTED_TV' | 'DEVICE_TYPE_SMART_PHONE' | 'DEVICE_TYPE_TABLET'",
  ).describe('The display name of the device type. Output only in v1. Required in v2.'),
  'youtubeAndPartnersBidMultiplier?': type('number').describe(
    'Output only. Bid multiplier allows you to show your ads more or less frequently based on the device type. It will apply a multiplier on the original bid price. When this field is 0, it indicates this field is not applicable instead of multiplying 0 on the original bid price. For example, if the bid price without multiplier is $10.0 and the multiplier is 1.5 for Tablet, the resulting bid price for Tablet will be $15.0. Only applicable to YouTube and Partners line items.',
  ),
}).describe(
  'Targeting details for device type. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_DEVICE_TYPE`.',
)

export type DeviceTypeAssignedTargetingOptionDetails =
  typeof DeviceTypeAssignedTargetingOptionDetailsSchema.infer

export const DigitalContentLabelAssignedTargetingOptionDetailsSchema = type({
  'excludedContentRatingTier?': type(
    "'CONTENT_RATING_TIER_UNSPECIFIED' | 'CONTENT_RATING_TIER_UNRATED' | 'CONTENT_RATING_TIER_GENERAL' | 'CONTENT_RATING_TIER_PARENTAL_GUIDANCE' | 'CONTENT_RATING_TIER_TEENS' | 'CONTENT_RATING_TIER_MATURE' | 'CONTENT_RATING_TIER_FAMILIES'",
  ).describe('Required. The display name of the digital content label rating tier to be EXCLUDED.'),
}).describe(
  'Targeting details for digital content label. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION`.',
)

export type DigitalContentLabelAssignedTargetingOptionDetails =
  typeof DigitalContentLabelAssignedTargetingOptionDetailsSchema.infer

export const EnvironmentAssignedTargetingOptionDetailsSchema = type({
  'environment?': type(
    "'ENVIRONMENT_UNSPECIFIED' | 'ENVIRONMENT_WEB_OPTIMIZED' | 'ENVIRONMENT_WEB_NOT_OPTIMIZED' | 'ENVIRONMENT_APP'",
  ).describe('The serving environment. Output only in v1. Required in v2.'),
}).describe(
  'Assigned environment targeting option details. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_ENVIRONMENT`.',
)

export type EnvironmentAssignedTargetingOptionDetails =
  typeof EnvironmentAssignedTargetingOptionDetailsSchema.infer

export const ExchangeAssignedTargetingOptionDetailsSchema = type({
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
    .describe('Required. The enum value for the exchange.'),
}).describe(
  'Details for assigned exchange targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_EXCHANGE`.',
)

export type ExchangeAssignedTargetingOptionDetails =
  typeof ExchangeAssignedTargetingOptionDetailsSchema.infer

export const GenderAssignedTargetingOptionDetailsSchema = type({
  'gender?': type(
    "'GENDER_UNSPECIFIED' | 'GENDER_MALE' | 'GENDER_FEMALE' | 'GENDER_UNKNOWN'",
  ).describe('The gender of the audience. Output only in v1. Required in v2.'),
}).describe(
  'Details for assigned gender targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_GENDER`.',
)

export type GenderAssignedTargetingOptionDetails =
  typeof GenderAssignedTargetingOptionDetailsSchema.infer

export const GeoRegionAssignedTargetingOptionDetailsSchema = type({
  'displayName?': type('string').describe(
    'Output only. The display name of the geographic region (e.g., "Ontario, Canada").',
  ),
  'geoRegionType?': type
    .enumerated(
      'GEO_REGION_TYPE_UNKNOWN',
      'GEO_REGION_TYPE_OTHER',
      'GEO_REGION_TYPE_COUNTRY',
      'GEO_REGION_TYPE_REGION',
      'GEO_REGION_TYPE_TERRITORY',
      'GEO_REGION_TYPE_PROVINCE',
      'GEO_REGION_TYPE_STATE',
      'GEO_REGION_TYPE_PREFECTURE',
      'GEO_REGION_TYPE_GOVERNORATE',
      'GEO_REGION_TYPE_CANTON',
      'GEO_REGION_TYPE_UNION_TERRITORY',
      'GEO_REGION_TYPE_AUTONOMOUS_COMMUNITY',
      'GEO_REGION_TYPE_DMA_REGION',
      'GEO_REGION_TYPE_METRO',
      'GEO_REGION_TYPE_CONGRESSIONAL_DISTRICT',
      'GEO_REGION_TYPE_COUNTY',
      'GEO_REGION_TYPE_MUNICIPALITY',
      'GEO_REGION_TYPE_CITY',
      'GEO_REGION_TYPE_POSTAL_CODE',
      'GEO_REGION_TYPE_DEPARTMENT',
      'GEO_REGION_TYPE_AIRPORT',
      'GEO_REGION_TYPE_TV_REGION',
      'GEO_REGION_TYPE_OKRUG',
      'GEO_REGION_TYPE_BOROUGH',
      'GEO_REGION_TYPE_CITY_REGION',
      'GEO_REGION_TYPE_ARRONDISSEMENT',
      'GEO_REGION_TYPE_NEIGHBORHOOD',
      'GEO_REGION_TYPE_UNIVERSITY',
      'GEO_REGION_TYPE_DISTRICT',
    )
    .describe('Output only. The type of geographic region targeting.'),
  'negative?': type('boolean').describe('Indicates if this option is being negatively targeted.'),
  'targetingOptionId?': type('string').describe(
    'Required. The targeting_option_id of a TargetingOption of type `TARGETING_TYPE_GEO_REGION`.',
  ),
}).describe(
  'Details for assigned geographic region targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_GEO_REGION`.',
)

export type GeoRegionAssignedTargetingOptionDetails =
  typeof GeoRegionAssignedTargetingOptionDetailsSchema.infer

export const HouseholdIncomeAssignedTargetingOptionDetailsSchema = type({
  'householdIncome?': type(
    "'HOUSEHOLD_INCOME_UNSPECIFIED' | 'HOUSEHOLD_INCOME_UNKNOWN' | 'HOUSEHOLD_INCOME_LOWER_50_PERCENT' | 'HOUSEHOLD_INCOME_TOP_41_TO_50_PERCENT' | 'HOUSEHOLD_INCOME_TOP_31_TO_40_PERCENT' | 'HOUSEHOLD_INCOME_TOP_21_TO_30_PERCENT' | 'HOUSEHOLD_INCOME_TOP_11_TO_20_PERCENT' | 'HOUSEHOLD_INCOME_TOP_10_PERCENT'",
  ).describe('The household income of the audience. Output only in v1. Required in v2.'),
}).describe(
  'Details for assigned household income targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_HOUSEHOLD_INCOME`.',
)

export type HouseholdIncomeAssignedTargetingOptionDetails =
  typeof HouseholdIncomeAssignedTargetingOptionDetailsSchema.infer

export const InventorySourceAssignedTargetingOptionDetailsSchema = type({
  'inventorySourceId?': type('string').describe(
    'Required. ID of the inventory source. Should refer to the inventory_source_id field of an InventorySource resource.',
  ),
}).describe(
  'Targeting details for inventory source. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_INVENTORY_SOURCE`.',
)

export type InventorySourceAssignedTargetingOptionDetails =
  typeof InventorySourceAssignedTargetingOptionDetailsSchema.infer

export const InventorySourceGroupAssignedTargetingOptionDetailsSchema = type({
  'inventorySourceGroupId?': type('string').describe(
    'Required. ID of the inventory source group. Should refer to the inventory_source_group_id field of an InventorySourceGroup resource.',
  ),
}).describe(
  'Targeting details for inventory source group. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_INVENTORY_SOURCE_GROUP`.',
)

export type InventorySourceGroupAssignedTargetingOptionDetails =
  typeof InventorySourceGroupAssignedTargetingOptionDetailsSchema.infer

export const KeywordAssignedTargetingOptionDetailsSchema = type({
  'keyword?': type('string').describe(
    'Required. The keyword, for example `car insurance`. Positive keyword cannot be offensive word. Must be UTF-8 encoded with a maximum size of 255 bytes. Maximum number of characters is 80. Maximum number of words is 10.',
  ),
  'negative?': type('boolean').describe('Indicates if this option is being negatively targeted.'),
}).describe(
  'Details for assigned keyword targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_KEYWORD`.',
)

export type KeywordAssignedTargetingOptionDetails =
  typeof KeywordAssignedTargetingOptionDetailsSchema.infer

export const LanguageAssignedTargetingOptionDetailsSchema = type({
  'displayName?': type('string').describe(
    'Output only. The display name of the language (e.g., "French").',
  ),
  'negative?': type('boolean').describe(
    'Indicates if this option is being negatively targeted. All assigned language targeting options on the same resource must have the same value for this field.',
  ),
  'targetingOptionId?': type('string').describe(
    'Required. The targeting_option_id of a TargetingOption of type `TARGETING_TYPE_LANGUAGE`.',
  ),
}).describe(
  'Details for assigned language targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_LANGUAGE`.',
)

export type LanguageAssignedTargetingOptionDetails =
  typeof LanguageAssignedTargetingOptionDetailsSchema.infer

export const NativeContentPositionAssignedTargetingOptionDetailsSchema = type({
  'contentPosition?': type(
    "'NATIVE_CONTENT_POSITION_UNSPECIFIED' | 'NATIVE_CONTENT_POSITION_UNKNOWN' | 'NATIVE_CONTENT_POSITION_IN_ARTICLE' | 'NATIVE_CONTENT_POSITION_IN_FEED' | 'NATIVE_CONTENT_POSITION_PERIPHERAL' | 'NATIVE_CONTENT_POSITION_RECOMMENDATION'",
  ).describe('The content position. Output only in v1. Required in v2.'),
}).describe(
  'Details for native content position assigned targeting option. This will be populated in the native_content_position_details field when targeting_type is `TARGETING_TYPE_NATIVE_CONTENT_POSITION`. Explicitly targeting all options is not supported. Remove all native content position targeting options to achieve this effect.',
)

export type NativeContentPositionAssignedTargetingOptionDetails =
  typeof NativeContentPositionAssignedTargetingOptionDetailsSchema.infer

export const NegativeKeywordListAssignedTargetingOptionDetailsSchema = type({
  'negativeKeywordListId?': type('string').describe(
    'Required. ID of the negative keyword list. Should refer to the negative_keyword_list_id field of a NegativeKeywordList resource.',
  ),
}).describe(
  'Targeting details for negative keyword list. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_NEGATIVE_KEYWORD_LIST`.',
)

export type NegativeKeywordListAssignedTargetingOptionDetails =
  typeof NegativeKeywordListAssignedTargetingOptionDetailsSchema.infer

export const OmidAssignedTargetingOptionDetailsSchema = type({
  'omid?': type("'OMID_UNSPECIFIED' | 'OMID_FOR_MOBILE_DISPLAY_ADS'").describe(
    'The type of Open Measurement enabled inventory. Output only in v1. Required in v2.',
  ),
}).describe(
  'Represents a targetable Open Measurement enabled inventory type. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_OMID`.',
)

export type OmidAssignedTargetingOptionDetails =
  typeof OmidAssignedTargetingOptionDetailsSchema.infer

export const OnScreenPositionAssignedTargetingOptionDetailsSchema = type({
  'adType?': type(
    "'AD_TYPE_UNSPECIFIED' | 'AD_TYPE_DISPLAY' | 'AD_TYPE_VIDEO' | 'AD_TYPE_AUDIO'",
  ).describe(
    'Output only. The ad type to target. Only applicable to insertion order targeting and new line items supporting the specified ad type will inherit this targeting option by default. Possible values are: * `AD_TYPE_DISPLAY`, the setting will be inherited by new line item when line_item_type is `LINE_ITEM_TYPE_DISPLAY_DEFAULT`. * `AD_TYPE_VIDEO`, the setting will be inherited by new line item when line_item_type is `LINE_ITEM_TYPE_VIDEO_DEFAULT`.',
  ),
  'onScreenPosition?': type(
    "'ON_SCREEN_POSITION_UNSPECIFIED' | 'ON_SCREEN_POSITION_UNKNOWN' | 'ON_SCREEN_POSITION_ABOVE_THE_FOLD' | 'ON_SCREEN_POSITION_BELOW_THE_FOLD'",
  ).describe('Output only. The on screen position.'),
  'targetingOptionId?': type('string').describe(
    'Required. The targeting_option_id field when targeting_type is `TARGETING_TYPE_ON_SCREEN_POSITION`.',
  ),
}).describe(
  'On screen position targeting option details. This will be populated in the on_screen_position_details field when targeting_type is `TARGETING_TYPE_ON_SCREEN_POSITION`.',
)

export type OnScreenPositionAssignedTargetingOptionDetails =
  typeof OnScreenPositionAssignedTargetingOptionDetailsSchema.infer

export const OperatingSystemAssignedTargetingOptionDetailsSchema = type({
  'displayName?': type('string').describe('Output only. The display name of the operating system.'),
  'negative?': type('boolean').describe('Indicates if this option is being negatively targeted.'),
  'targetingOptionId?': type('string').describe(
    'Required. The targeting option ID populated in targeting_option_id field when targeting_type is `TARGETING_TYPE_OPERATING_SYSTEM`.',
  ),
}).describe(
  'Assigned operating system targeting option details. This will be populated in the operating_system_details field when targeting_type is `TARGETING_TYPE_OPERATING_SYSTEM`.',
)

export type OperatingSystemAssignedTargetingOptionDetails =
  typeof OperatingSystemAssignedTargetingOptionDetailsSchema.infer

export const ParentalStatusAssignedTargetingOptionDetailsSchema = type({
  'parentalStatus?': type(
    "'PARENTAL_STATUS_UNSPECIFIED' | 'PARENTAL_STATUS_PARENT' | 'PARENTAL_STATUS_NOT_A_PARENT' | 'PARENTAL_STATUS_UNKNOWN'",
  ).describe('The parental status of the audience. Output only in v1. Required in v2.'),
}).describe(
  'Details for assigned parental status targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_PARENTAL_STATUS`.',
)

export type ParentalStatusAssignedTargetingOptionDetails =
  typeof ParentalStatusAssignedTargetingOptionDetailsSchema.infer

export const PoiAssignedTargetingOptionDetailsSchema = type({
  'displayName?': type('string').describe(
    'Output only. The display name of a POI, e.g. "Times Square", "Space Needle", followed by its full address if available.',
  ),
  'latitude?': type('number').describe(
    'Output only. Latitude of the POI rounding to 6th decimal place.',
  ),
  'longitude?': type('number').describe(
    'Output only. Longitude of the POI rounding to 6th decimal place.',
  ),
  'proximityRadiusAmount?': type('number').describe(
    'Required. The radius of the area around the POI that will be targeted. The units of the radius are specified by proximity_radius_unit. Must be 1 to 800 if unit is `DISTANCE_UNIT_KILOMETERS` and 1 to 500 if unit is `DISTANCE_UNIT_MILES`.',
  ),
  'proximityRadiusUnit?': type(
    "'DISTANCE_UNIT_UNSPECIFIED' | 'DISTANCE_UNIT_MILES' | 'DISTANCE_UNIT_KILOMETERS'",
  ).describe('Required. The unit of distance by which the targeting radius is measured.'),
  'targetingOptionId?': type('string').describe(
    'Required. The targeting_option_id of a TargetingOption of type `TARGETING_TYPE_POI`. Accepted POI targeting option IDs can be retrieved using SearchTargetingOptions. If targeting a specific latitude/longitude coordinate removed from an address or POI name, you can generate the necessary targeting option ID by rounding the desired coordinate values to the 6th decimal place, removing the decimals, and concatenating the string values separated by a semicolon. For example, you can target the latitude/longitude pair of 40.7414691, -74.003387 using the targeting option ID "40741469;-74003387".',
  ),
}).describe(
  'Details for assigned POI targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_POI`.',
)

export type PoiAssignedTargetingOptionDetails = typeof PoiAssignedTargetingOptionDetailsSchema.infer

export const ProximityLocationListAssignedTargetingOptionDetailsSchema = type({
  'proximityLocationListId?': type('string').describe(
    'Required. ID of the proximity location list. Should refer to the location_list_id field of a LocationList resource whose type is `TARGETING_LOCATION_TYPE_PROXIMITY`.',
  ),
  'proximityRadius?': type('number').describe(
    'Required. Radius expressed in the distance units set in proximity_radius_unit. This represents the size of the area around a chosen location that will be targeted. Radius should be between 1 and 500 miles or 800 kilometers.',
  ),
  'proximityRadiusUnit?': type(
    "'PROXIMITY_RADIUS_UNIT_UNSPECIFIED' | 'PROXIMITY_RADIUS_UNIT_MILES' | 'PROXIMITY_RADIUS_UNIT_KILOMETERS'",
  ).describe('Required. Radius distance units.'),
}).describe(
  'Targeting details for proximity location list. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_PROXIMITY_LOCATION_LIST`.',
)

export type ProximityLocationListAssignedTargetingOptionDetails =
  typeof ProximityLocationListAssignedTargetingOptionDetailsSchema.infer

export const RegionalLocationListAssignedTargetingOptionDetailsSchema = type({
  'negative?': type('boolean').describe('Indicates if this option is being negatively targeted.'),
  'regionalLocationListId?': type('string').describe(
    'Required. ID of the regional location list. Should refer to the location_list_id field of a LocationList resource whose type is `TARGETING_LOCATION_TYPE_REGIONAL`.',
  ),
}).describe(
  'Targeting details for regional location list. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_REGIONAL_LOCATION_LIST`.',
)

export type RegionalLocationListAssignedTargetingOptionDetails =
  typeof RegionalLocationListAssignedTargetingOptionDetailsSchema.infer

export const SensitiveCategoryAssignedTargetingOptionDetailsSchema = type({
  'excludedSensitiveCategory?': type
    .enumerated(
      'SENSITIVE_CATEGORY_UNSPECIFIED',
      'SENSITIVE_CATEGORY_ADULT',
      'SENSITIVE_CATEGORY_DEROGATORY',
      'SENSITIVE_CATEGORY_DOWNLOADS_SHARING',
      'SENSITIVE_CATEGORY_WEAPONS',
      'SENSITIVE_CATEGORY_GAMBLING',
      'SENSITIVE_CATEGORY_VIOLENCE',
      'SENSITIVE_CATEGORY_SUGGESTIVE',
      'SENSITIVE_CATEGORY_PROFANITY',
      'SENSITIVE_CATEGORY_ALCOHOL',
      'SENSITIVE_CATEGORY_DRUGS',
      'SENSITIVE_CATEGORY_TOBACCO',
      'SENSITIVE_CATEGORY_POLITICS',
      'SENSITIVE_CATEGORY_RELIGION',
      'SENSITIVE_CATEGORY_TRAGEDY',
      'SENSITIVE_CATEGORY_TRANSPORTATION_ACCIDENTS',
      'SENSITIVE_CATEGORY_SENSITIVE_SOCIAL_ISSUES',
      'SENSITIVE_CATEGORY_SHOCKING',
      'SENSITIVE_CATEGORY_EMBEDDED_VIDEO',
      'SENSITIVE_CATEGORY_LIVE_STREAMING_VIDEO',
    )
    .describe(
      'Required. An enum for the DV360 Sensitive category content classified to be EXCLUDED.',
    ),
}).describe(
  'Targeting details for sensitive category. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION`.',
)

export type SensitiveCategoryAssignedTargetingOptionDetails =
  typeof SensitiveCategoryAssignedTargetingOptionDetailsSchema.infer

export const SessionPositionAssignedTargetingOptionDetailsSchema = type({
  'sessionPosition?': type(
    "'SESSION_POSITION_UNSPECIFIED' | 'SESSION_POSITION_FIRST_IMPRESSION'",
  ).describe('The position where the ad will show in a session.'),
}).describe(
  'Details for session position assigned targeting option. This will be populated in the session_position_details field when targeting_type is `TARGETING_TYPE_SESSION_POSITION`.',
)

export type SessionPositionAssignedTargetingOptionDetails =
  typeof SessionPositionAssignedTargetingOptionDetailsSchema.infer

export const SubExchangeAssignedTargetingOptionDetailsSchema = type({
  'targetingOptionId?': type('string').describe(
    'Required. The targeting_option_id of a TargetingOption of type `TARGETING_TYPE_SUB_EXCHANGE`.',
  ),
}).describe(
  'Details for assigned sub-exchange targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_SUB_EXCHANGE`.',
)

export type SubExchangeAssignedTargetingOptionDetails =
  typeof SubExchangeAssignedTargetingOptionDetailsSchema.infer

export const DoubleVerifyAppStarRatingSchema = type({
  'avoidInsufficientStarRating?': type('boolean').describe(
    'Avoid bidding on apps with insufficient star ratings.',
  ),
  'avoidedStarRating?': type(
    "'APP_STAR_RATE_UNSPECIFIED' | 'APP_STAR_RATE_1_POINT_5_LESS' | 'APP_STAR_RATE_2_LESS' | 'APP_STAR_RATE_2_POINT_5_LESS' | 'APP_STAR_RATE_3_LESS' | 'APP_STAR_RATE_3_POINT_5_LESS' | 'APP_STAR_RATE_4_LESS' | 'APP_STAR_RATE_4_POINT_5_LESS'",
  ).describe('Avoid bidding on apps with the star ratings.'),
}).describe('Details of DoubleVerify star ratings settings.')

export type DoubleVerifyAppStarRating = typeof DoubleVerifyAppStarRatingSchema.infer

export const DoubleVerifyBrandSafetyCategoriesSchema = type({
  'avoidUnknownBrandSafetyCategory?': type('boolean').describe('Unknown or unrateable.'),
  'avoidedHighSeverityCategories?': type(
    "'HIGHER_SEVERITY_UNSPECIFIED' | 'ADULT_CONTENT_PORNOGRAPHY' | 'COPYRIGHT_INFRINGEMENT' | 'SUBSTANCE_ABUSE' | 'GRAPHIC_VIOLENCE_WEAPONS' | 'HATE_PROFANITY' | 'CRIMINAL_SKILLS' | 'NUISANCE_INCENTIVIZED_MALWARE_CLUTTER'",
  )
    .array()
    .describe('Brand safety high severity avoidance categories.'),
  'avoidedMediumSeverityCategories?': type(
    type.enumerated(
      'MEDIUM_SEVERITY_UNSPECIFIED',
      'AD_SERVERS',
      'ADULT_CONTENT_SWIMSUIT',
      'ALTERNATIVE_LIFESTYLES',
      'CELEBRITY_GOSSIP',
      'GAMBLING',
      'OCCULT',
      'SEX_EDUCATION',
      'DISASTER_AVIATION',
      'DISASTER_MAN_MADE',
      'DISASTER_NATURAL',
      'DISASTER_TERRORIST_EVENTS',
      'DISASTER_VEHICLE',
      'ALCOHOL',
      'SMOKING',
      'NEGATIVE_NEWS_FINANCIAL',
      'NON_ENGLISH',
      'PARKING_PAGE',
      'UNMODERATED_UGC',
      'INFLAMMATORY_POLITICS_AND_NEWS',
      'NEGATIVE_NEWS_PHARMACEUTICAL',
    ),
  )
    .array()
    .describe('Brand safety medium severity avoidance categories.'),
}).describe('Settings for brand safety controls.')

export type DoubleVerifyBrandSafetyCategories = typeof DoubleVerifyBrandSafetyCategoriesSchema.infer

export const DoubleVerifyDisplayViewabilitySchema = type({
  'iab?': type(
    "'IAB_VIEWED_RATE_UNSPECIFIED' | 'IAB_VIEWED_RATE_80_PERCENT_HIGHER' | 'IAB_VIEWED_RATE_75_PERCENT_HIGHER' | 'IAB_VIEWED_RATE_70_PERCENT_HIGHER' | 'IAB_VIEWED_RATE_65_PERCENT_HIGHER' | 'IAB_VIEWED_RATE_60_PERCENT_HIGHER' | 'IAB_VIEWED_RATE_55_PERCENT_HIGHER' | 'IAB_VIEWED_RATE_50_PERCENT_HIGHER' | 'IAB_VIEWED_RATE_40_PERCENT_HIGHER' | 'IAB_VIEWED_RATE_30_PERCENT_HIGHER'",
  ).describe('Target web and app inventory to maximize IAB viewable rate.'),
  'viewableDuring?': type(
    "'AVERAGE_VIEW_DURATION_UNSPECIFIED' | 'AVERAGE_VIEW_DURATION_5_SEC' | 'AVERAGE_VIEW_DURATION_10_SEC' | 'AVERAGE_VIEW_DURATION_15_SEC'",
  ).describe('Target web and app inventory to maximize 100% viewable duration.'),
}).describe('Details of DoubleVerify display viewability settings.')

export type DoubleVerifyDisplayViewability = typeof DoubleVerifyDisplayViewabilitySchema.infer

export const DoubleVerifyFraudInvalidTrafficSchema = type({
  'avoidInsufficientOption?': type('boolean').describe(
    'Insufficient Historical Fraud & IVT Stats.',
  ),
  'avoidedFraudOption?': type(
    "'FRAUD_UNSPECIFIED' | 'AD_IMPRESSION_FRAUD_100' | 'AD_IMPRESSION_FRAUD_50' | 'AD_IMPRESSION_FRAUD_25' | 'AD_IMPRESSION_FRAUD_10' | 'AD_IMPRESSION_FRAUD_8' | 'AD_IMPRESSION_FRAUD_6' | 'AD_IMPRESSION_FRAUD_4' | 'AD_IMPRESSION_FRAUD_2'",
  ).describe('Avoid Sites and Apps with historical Fraud & IVT.'),
}).describe('DoubleVerify Fraud & Invalid Traffic settings.')

export type DoubleVerifyFraudInvalidTraffic = typeof DoubleVerifyFraudInvalidTrafficSchema.infer

export const DoubleVerifyVideoViewabilitySchema = type({
  'playerImpressionRate?': type(
    "'PLAYER_SIZE_400X300_UNSPECIFIED' | 'PLAYER_SIZE_400X300_95' | 'PLAYER_SIZE_400X300_70' | 'PLAYER_SIZE_400X300_25' | 'PLAYER_SIZE_400X300_5'",
  ).describe('Target inventory to maximize impressions with 400x300 or greater player size.'),
  'videoIab?': type(
    "'VIDEO_IAB_UNSPECIFIED' | 'IAB_VIEWABILITY_80_PERCENT_HIGHER' | 'IAB_VIEWABILITY_75_PERCENT_HIGHER' | 'IAB_VIEWABILITY_70_PERCENT_HIGHER' | 'IAB_VIEWABILITY_65_PERCENT_HIHGER' | 'IAB_VIEWABILITY_60_PERCENT_HIGHER' | 'IAB_VIEWABILITY_55_PERCENT_HIHGER' | 'IAB_VIEWABILITY_50_PERCENT_HIGHER' | 'IAB_VIEWABILITY_40_PERCENT_HIHGER' | 'IAB_VIEWABILITY_30_PERCENT_HIHGER'",
  ).describe('Target web inventory to maximize IAB viewable rate.'),
  'videoViewableRate?': type(
    "'VIDEO_VIEWABLE_RATE_UNSPECIFIED' | 'VIEWED_PERFORMANCE_40_PERCENT_HIGHER' | 'VIEWED_PERFORMANCE_35_PERCENT_HIGHER' | 'VIEWED_PERFORMANCE_30_PERCENT_HIGHER' | 'VIEWED_PERFORMANCE_25_PERCENT_HIGHER' | 'VIEWED_PERFORMANCE_20_PERCENT_HIGHER' | 'VIEWED_PERFORMANCE_10_PERCENT_HIGHER'",
  ).describe('Target web inventory to maximize fully viewable rate.'),
}).describe('Details of DoubleVerify video viewability settings.')

export type DoubleVerifyVideoViewability = typeof DoubleVerifyVideoViewabilitySchema.infer

export const DoubleVerifySchema = type({
  'appStarRating?': DoubleVerifyAppStarRatingSchema.describe(
    'Avoid bidding on apps with the star ratings.',
  ),
  'avoidedAgeRatings?': type(
    "'AGE_RATING_UNSPECIFIED' | 'APP_AGE_RATE_UNKNOWN' | 'APP_AGE_RATE_4_PLUS' | 'APP_AGE_RATE_9_PLUS' | 'APP_AGE_RATE_12_PLUS' | 'APP_AGE_RATE_17_PLUS' | 'APP_AGE_RATE_18_PLUS'",
  )
    .array()
    .describe('Avoid bidding on apps with the age rating.'),
  'brandSafetyCategories?': DoubleVerifyBrandSafetyCategoriesSchema.describe(
    'DV Brand Safety Controls.',
  ),
  'customSegmentId?': type('string').describe(
    'The custom segment ID provided by DoubleVerify. The ID must start with "51" and consist of eight digits. Custom segment ID cannot be specified along with any of the following fields: * brand_safety_categories * avoided_age_ratings * app_star_rating * fraud_invalid_traffic',
  ),
  'displayViewability?': DoubleVerifyDisplayViewabilitySchema.describe(
    'Display viewability settings (applicable to display line items only).',
  ),
  'fraudInvalidTraffic?': DoubleVerifyFraudInvalidTrafficSchema.describe(
    'Avoid Sites and Apps with historical Fraud & IVT Rates.',
  ),
  'videoViewability?': DoubleVerifyVideoViewabilitySchema.describe(
    'Video viewability settings (applicable to video line items only).',
  ),
}).describe('Details of DoubleVerify settings.')

export type DoubleVerify = typeof DoubleVerifySchema.infer

export const IntegralAdScienceSchema = type({
  'customSegmentId?': type('string[]').describe(
    'The custom segment ID provided by Integral Ad Science. The ID must be between `1000001` and `1999999`, inclusive.',
  ),
  'displayViewability?': type(
    "'PERFORMANCE_VIEWABILITY_UNSPECIFIED' | 'PERFORMANCE_VIEWABILITY_40' | 'PERFORMANCE_VIEWABILITY_50' | 'PERFORMANCE_VIEWABILITY_60' | 'PERFORMANCE_VIEWABILITY_70'",
  ).describe('Display Viewability section (applicable to display line items only).'),
  'excludeUnrateable?': type('boolean').describe('Brand Safety - **Unrateable**.'),
  'excludedAdFraudRisk?': type(
    "'SUSPICIOUS_ACTIVITY_UNSPECIFIED' | 'SUSPICIOUS_ACTIVITY_HR' | 'SUSPICIOUS_ACTIVITY_HMR'",
  ).describe('Ad Fraud settings.'),
  'excludedAdultRisk?': type("'ADULT_UNSPECIFIED' | 'ADULT_HR' | 'ADULT_HMR'").describe(
    'Brand Safety - **Adult content**.',
  ),
  'excludedAlcoholRisk?': type("'ALCOHOL_UNSPECIFIED' | 'ALCOHOL_HR' | 'ALCOHOL_HMR'").describe(
    'Brand Safety - **Alcohol**.',
  ),
  'excludedDrugsRisk?': type("'DRUGS_UNSPECIFIED' | 'DRUGS_HR' | 'DRUGS_HMR'").describe(
    'Brand Safety - **Drugs**.',
  ),
  'excludedGamblingRisk?': type("'GAMBLING_UNSPECIFIED' | 'GAMBLING_HR' | 'GAMBLING_HMR'").describe(
    'Brand Safety - **Gambling**.',
  ),
  'excludedHateSpeechRisk?': type(
    "'HATE_SPEECH_UNSPECIFIED' | 'HATE_SPEECH_HR' | 'HATE_SPEECH_HMR'",
  ).describe('Brand Safety - **Hate speech**.'),
  'excludedIllegalDownloadsRisk?': type(
    "'ILLEGAL_DOWNLOADS_UNSPECIFIED' | 'ILLEGAL_DOWNLOADS_HR' | 'ILLEGAL_DOWNLOADS_HMR'",
  ).describe('Brand Safety - **Illegal downloads**.'),
  'excludedOffensiveLanguageRisk?': type(
    "'OFFENSIVE_LANGUAGE_UNSPECIFIED' | 'OFFENSIVE_LANGUAGE_HR' | 'OFFENSIVE_LANGUAGE_HMR'",
  ).describe('Brand Safety - **Offensive language**.'),
  'excludedViolenceRisk?': type("'VIOLENCE_UNSPECIFIED' | 'VIOLENCE_HR' | 'VIOLENCE_HMR'").describe(
    'Brand Safety - **Violence**.',
  ),
  'traqScoreOption?': type(
    "'TRAQ_UNSPECIFIED' | 'TRAQ_250' | 'TRAQ_500' | 'TRAQ_600' | 'TRAQ_700' | 'TRAQ_750' | 'TRAQ_875' | 'TRAQ_1000'",
  ).describe('True advertising quality (applicable to Display line items only).'),
  'videoViewability?': type(
    "'VIDEO_VIEWABILITY_UNSPECIFIED' | 'VIDEO_VIEWABILITY_40' | 'VIDEO_VIEWABILITY_50' | 'VIDEO_VIEWABILITY_60' | 'VIDEO_VIEWABILITY_70'",
  ).describe('Video Viewability Section (applicable to video line items only).'),
}).describe('Details of Integral Ad Science settings.')

export type IntegralAdScience = typeof IntegralAdScienceSchema.infer

export const ThirdPartyVerifierAssignedTargetingOptionDetailsSchema = type({
  'adloox?': AdlooxSchema.describe('Third party brand verifier -- Adloox.'),
  'doubleVerify?': DoubleVerifySchema.describe('Third party brand verifier -- DoubleVerify.'),
  'integralAdScience?': IntegralAdScienceSchema.describe(
    'Third party brand verifier -- Integral Ad Science.',
  ),
}).describe(
  'Assigned third party verifier targeting option details. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_THIRD_PARTY_VERIFIER`.',
)

export type ThirdPartyVerifierAssignedTargetingOptionDetails =
  typeof ThirdPartyVerifierAssignedTargetingOptionDetailsSchema.infer

export const UrlAssignedTargetingOptionDetailsSchema = type({
  'negative?': type('boolean').describe('Indicates if this option is being negatively targeted.'),
  'url?': type('string').describe(
    'Required. The URL, for example `example.com`. DV360 supports two levels of subdirectory targeting, for example `www.example.com/one-subdirectory-level/second-level`, and five levels of subdomain targeting, for example `five.four.three.two.one.example.com`.',
  ),
}).describe(
  'Details for assigned URL targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_URL`.',
)

export type UrlAssignedTargetingOptionDetails = typeof UrlAssignedTargetingOptionDetailsSchema.infer

export const UserRewardedContentAssignedTargetingOptionDetailsSchema = type({
  'targetingOptionId?': type('string').describe(
    'Required. The targeting_option_id field when targeting_type is `TARGETING_TYPE_USER_REWARDED_CONTENT`.',
  ),
  'userRewardedContent?': type(
    "'USER_REWARDED_CONTENT_UNSPECIFIED' | 'USER_REWARDED_CONTENT_USER_REWARDED' | 'USER_REWARDED_CONTENT_NOT_USER_REWARDED'",
  ).describe('Output only. User rewarded content status for video ads.'),
}).describe(
  'User rewarded content targeting option details. This will be populated in the user_rewarded_content_details field when targeting_type is `TARGETING_TYPE_USER_REWARDED_CONTENT`.',
)

export type UserRewardedContentAssignedTargetingOptionDetails =
  typeof UserRewardedContentAssignedTargetingOptionDetailsSchema.infer

export const VideoPlayerSizeAssignedTargetingOptionDetailsSchema = type({
  'videoPlayerSize?': type(
    "'VIDEO_PLAYER_SIZE_UNSPECIFIED' | 'VIDEO_PLAYER_SIZE_SMALL' | 'VIDEO_PLAYER_SIZE_LARGE' | 'VIDEO_PLAYER_SIZE_HD' | 'VIDEO_PLAYER_SIZE_UNKNOWN'",
  ).describe('The video player size. Output only in v1. Required in v2.'),
}).describe(
  'Video player size targeting option details. This will be populated in the video_player_size_details field when targeting_type is `TARGETING_TYPE_VIDEO_PLAYER_SIZE`. Explicitly targeting all options is not supported. Remove all video player size targeting options to achieve this effect.',
)

export type VideoPlayerSizeAssignedTargetingOptionDetails =
  typeof VideoPlayerSizeAssignedTargetingOptionDetailsSchema.infer

export const ViewabilityAssignedTargetingOptionDetailsSchema = type({
  'viewability?': type(
    "'VIEWABILITY_UNSPECIFIED' | 'VIEWABILITY_10_PERCENT_OR_MORE' | 'VIEWABILITY_20_PERCENT_OR_MORE' | 'VIEWABILITY_30_PERCENT_OR_MORE' | 'VIEWABILITY_40_PERCENT_OR_MORE' | 'VIEWABILITY_50_PERCENT_OR_MORE' | 'VIEWABILITY_60_PERCENT_OR_MORE' | 'VIEWABILITY_70_PERCENT_OR_MORE' | 'VIEWABILITY_80_PERCENT_OR_MORE' | 'VIEWABILITY_90_PERCENT_OR_MORE'",
  ).describe('The predicted viewability percentage. Output only in v1. Required in v2.'),
}).describe(
  'Assigned viewability targeting option details. This will be populated in the viewability_details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_VIEWABILITY`.',
)

export type ViewabilityAssignedTargetingOptionDetails =
  typeof ViewabilityAssignedTargetingOptionDetailsSchema.infer

export const YoutubeChannelAssignedTargetingOptionDetailsSchema = type({
  'channelId?': type('string').describe(
    'The YouTube uploader channel id or the channel code of a YouTube channel.',
  ),
  'negative?': type('boolean').describe('Indicates if this option is being negatively targeted.'),
}).describe(
  'Details for YouTube channel assigned targeting option. This will be populated in the youtube_channel_details field when targeting_type is `TARGETING_TYPE_YOUTUBE_CHANNEL`.',
)

export type YoutubeChannelAssignedTargetingOptionDetails =
  typeof YoutubeChannelAssignedTargetingOptionDetailsSchema.infer

export const YoutubeVideoAssignedTargetingOptionDetailsSchema = type({
  'negative?': type('boolean').describe('Indicates if this option is being negatively targeted.'),
  'videoId?': type('string').describe('YouTube video id as it appears on the YouTube watch page.'),
}).describe(
  'Details for YouTube video assigned targeting option. This will be populated in the youtube_video_details field when targeting_type is `TARGETING_TYPE_YOUTUBE_VIDEO`.',
)

export type YoutubeVideoAssignedTargetingOptionDetails =
  typeof YoutubeVideoAssignedTargetingOptionDetailsSchema.infer

export const AssignedTargetingOptionSchema = type({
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
  'inventorySourceGroupDetails?': InventorySourceGroupAssignedTargetingOptionDetailsSchema.describe(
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
  'negativeKeywordListDetails?': NegativeKeywordListAssignedTargetingOptionDetailsSchema.describe(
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
  'regionalLocationListDetails?': RegionalLocationListAssignedTargetingOptionDetailsSchema.describe(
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
  'targetingType?': type
    .enumerated(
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
    )
    .describe('Output only. Identifies the type of this assigned targeting option.'),
  'thirdPartyVerifierDetails?': ThirdPartyVerifierAssignedTargetingOptionDetailsSchema.describe(
    'Third party verification details. This field will be populated when the targeting_type is `TARGETING_TYPE_THIRD_PARTY_VERIFIER`.',
  ),
  'urlDetails?': UrlAssignedTargetingOptionDetailsSchema.describe(
    'URL details. This field will be populated when the targeting_type is `TARGETING_TYPE_URL`.',
  ),
  'userRewardedContentDetails?': UserRewardedContentAssignedTargetingOptionDetailsSchema.describe(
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
}).describe(
  'A single assigned targeting option, which defines the state of a targeting option for an entity with targeting settings.',
)

export type AssignedTargetingOption = typeof AssignedTargetingOptionSchema.infer

export const AssignedUserRoleSchema = type({
  'advertiserId?': type('string').describe(
    'The ID of the advertiser that the assigend user role applies to.',
  ),
  'assignedUserRoleId?': type('string').describe('Output only. The ID of the assigned user role.'),
  'partnerId?': type('string').describe(
    'The ID of the partner that the assigned user role applies to.',
  ),
  'userRole?': type(
    "'USER_ROLE_UNSPECIFIED' | 'ADMIN' | 'ADMIN_PARTNER_CLIENT' | 'STANDARD' | 'STANDARD_PLANNER' | 'STANDARD_PLANNER_LIMITED' | 'STANDARD_PARTNER_CLIENT' | 'READ_ONLY' | 'REPORTING_ONLY' | 'LIMITED_REPORTING_ONLY' | 'CREATIVE' | 'CREATIVE_ADMIN'",
  ).describe('Required. The user role to assign to a user for the entity.'),
}).describe(
  "A single assigned user role, which defines a user's authorized interaction with a specified partner or advertiser.",
)

export type AssignedUserRole = typeof AssignedUserRoleSchema.infer

export const YoutubeVideoDetailsSchema = type({
  'id?': type('string').describe('The YouTube video ID which can be searched on YouTube webpage.'),
  'unavailableReason?': type(
    "'VIDEO_UNAVAILABLE_REASON_UNSPECIFIED' | 'VIDEO_UNAVAILABLE_REASON_PRIVATE' | 'VIDEO_UNAVAILABLE_REASON_DELETED'",
  ).describe('The reason why the video data is not available.'),
}).describe('Details of a YouTube video.')

export type YoutubeVideoDetails = typeof YoutubeVideoDetailsSchema.infer

export const AudioAdSchema = type({
  'displayUrl?': type('string').describe('The webpage address that appears with the ad.'),
  'finalUrl?': type('string').describe(
    'The URL address of the webpage that people reach after they click the ad.',
  ),
  'trackingUrl?': type('string').describe(
    'The URL address loaded in the background for tracking purposes.',
  ),
  'video?': YoutubeVideoDetailsSchema.describe('The YouTube video of the ad.'),
}).describe('Details for an audio ad.')

export type AudioAd = typeof AudioAdSchema.infer

export const AudioContentTypeTargetingOptionDetailsSchema = type({
  'audioContentType?': type(
    "'AUDIO_CONTENT_TYPE_UNSPECIFIED' | 'AUDIO_CONTENT_TYPE_UNKNOWN' | 'AUDIO_CONTENT_TYPE_MUSIC' | 'AUDIO_CONTENT_TYPE_BROADCAST' | 'AUDIO_CONTENT_TYPE_PODCAST'",
  ).describe('Output only. The audio content type.'),
}).describe(
  'Represents a targetable audio content type. This will be populated in the audio_content_type_details field when targeting_type is `TARGETING_TYPE_AUDIO_CONTENT_TYPE`.',
)

export type AudioContentTypeTargetingOptionDetails =
  typeof AudioContentTypeTargetingOptionDetailsSchema.infer

export const AudioVideoOffsetSchema = type({
  'percentage?': type('string').describe(
    'The offset in percentage of the audio or video duration.',
  ),
  'seconds?': type('string').describe(
    'The offset in seconds from the start of the audio or video.',
  ),
}).describe('The length an audio or a video has been played.')

export type AudioVideoOffset = typeof AudioVideoOffsetSchema.infer

export const AuditAdvertiserResponseSchema = type({
  'adGroupCriteriaCount?': type('string').describe(
    'The number of individual targeting options from the following targeting types that are assigned to a line item under this advertiser. These individual targeting options count towards the limit of 4500000 ad group targeting options per advertiser. Qualifying Targeting types: * Channels, URLs, apps, and collections * Demographic * Google Audiences, including Affinity, Custom Affinity, and In-market audiences * Inventory source * Keyword * Mobile app category * User lists * Video targeting * Viewability',
  ),
  'campaignCriteriaCount?': type('string').describe(
    'The number of individual targeting options from the following targeting types that are assigned to a line item under this advertiser. These individual targeting options count towards the limit of 900000 campaign targeting options per advertiser. Qualifying Targeting types: * Position * Browser * Connection speed * Day and time * Device and operating system * Digital content label * Sensitive categories * Environment * Geography, including business chains and proximity * ISP * Language * Third-party verification',
  ),
  'channelsCount?': type('string').describe(
    'The number of channels created under this advertiser. These channels count towards the limit of 1000 channels per advertiser.',
  ),
  'negativeKeywordListsCount?': type('string').describe(
    'The number of negative keyword lists created under this advertiser. These negative keyword lists count towards the limit of 20 negative keyword lists per advertiser.',
  ),
  'negativelyTargetedChannelsCount?': type('string').describe(
    'The number of negatively targeted channels created under this advertiser. These negatively targeted channels count towards the limit of 5 negatively targeted channels per advertiser.',
  ),
  'usedCampaignsCount?': type('string').describe(
    'The number of ACTIVE and PAUSED campaigns under this advertiser. These campaigns count towards the limit of 9999 campaigns per advertiser.',
  ),
  'usedInsertionOrdersCount?': type('string').describe(
    'The number of ACTIVE, PAUSED and DRAFT insertion orders under this advertiser. These insertion orders count towards the limit of 9999 insertion orders per advertiser.',
  ),
  'usedLineItemsCount?': type('string').describe(
    'The number of ACTIVE, PAUSED, and DRAFT line items under this advertiser. These line items count towards the limit of 9999 line items per advertiser.',
  ),
}).describe('Response message for AdvertiserService.AuditAdvertiser.')

export type AuditAdvertiserResponse = typeof AuditAdvertiserResponseSchema.infer

export const AuthorizedSellerStatusTargetingOptionDetailsSchema = type({
  'authorizedSellerStatus?': type(
    "'AUTHORIZED_SELLER_STATUS_UNSPECIFIED' | 'AUTHORIZED_SELLER_STATUS_AUTHORIZED_DIRECT_SELLERS_ONLY' | 'AUTHORIZED_SELLER_STATUS_AUTHORIZED_AND_NON_PARTICIPATING_PUBLISHERS'",
  ).describe('Output only. The authorized seller status.'),
}).describe(
  'Represents a targetable authorized seller status. This will be populated in the authorized_seller_status_details field when targeting_type is `TARGETING_TYPE_AUTHORIZED_SELLER_STATUS`.',
)

export type AuthorizedSellerStatusTargetingOptionDetails =
  typeof AuthorizedSellerStatusTargetingOptionDetailsSchema.infer

export const FixedBidStrategySchema = type({
  'bidAmountMicros?': type('string').describe(
    "The fixed bid amount, in micros of the advertiser's currency. For insertion order entity, bid_amount_micros should be set as 0. For line item entity, bid_amount_micros must be greater than or equal to billable unit of the given currency and smaller than or equal to the upper limit 1000000000. For example, 1500000 represents 1.5 standard units of the currency.",
  ),
}).describe('A strategy that uses a fixed bidding price.')

export type FixedBidStrategy = typeof FixedBidStrategySchema.infer

export const MaximizeSpendBidStrategySchema = type({
  'customBiddingAlgorithmId?': type('string').describe(
    'The ID of the Custom Bidding Algorithm used by this strategy. Only applicable when performance_goal_type is set to `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CUSTOM_ALGO`.',
  ),
  'maxAverageCpmBidAmountMicros?': type('string').describe(
    "The maximum average CPM that may be bid, in micros of the advertiser's currency. Must be greater than or equal to a billable unit of the given currency. For example, 1500000 represents 1.5 standard units of the currency.",
  ),
  'performanceGoalType?': type(
    "'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_UNSPECIFIED' | 'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPA' | 'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPC' | 'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_VIEWABLE_CPM' | 'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CUSTOM_ALGO' | 'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CIVA' | 'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_IVO_TEN' | 'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_AV_VIEWED'",
  ).describe(
    'Required. The type of the performance goal that the bidding strategy tries to minimize while spending the full budget. `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_VIEWABLE_CPM` is not supported for this strategy.',
  ),
  'raiseBidForDeals?': type('boolean').describe(
    'Whether the strategy takes deal floor prices into account.',
  ),
}).describe(
  'A strategy that automatically adjusts the bid to optimize a specified performance goal while spending the full budget.',
)

export type MaximizeSpendBidStrategy = typeof MaximizeSpendBidStrategySchema.infer

export const PerformanceGoalBidStrategySchema = type({
  'customBiddingAlgorithmId?': type('string').describe(
    'The ID of the Custom Bidding Algorithm used by this strategy. Only applicable when performance_goal_type is set to `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CUSTOM_ALGO`.',
  ),
  'maxAverageCpmBidAmountMicros?': type('string').describe(
    "The maximum average CPM that may be bid, in micros of the advertiser's currency. Must be greater than or equal to a billable unit of the given currency. Not applicable when performance_goal_type is set to `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_VIEWABLE_CPM`. For example, 1500000 represents 1.5 standard units of the currency.",
  ),
  'performanceGoalAmountMicros?': type('string').describe(
    "Required. The performance goal the bidding strategy will attempt to meet or beat, in micros of the advertiser's currency or in micro of the ROAS (Return On Advertising Spend) value which is also based on advertiser's currency. Must be greater than or equal to a billable unit of the given currency and smaller or equal to upper bounds. Each performance_goal_type has its upper bound: * when performance_goal_type is `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPA`, upper bound is 10000.00 USD. * when performance_goal_type is `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPC`, upper bound is 1000.00 USD. * when performance_goal_type is `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_VIEWABLE_CPM`, upper bound is 1000.00 USD. * when performance_goal_type is `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CUSTOM_ALGO`, upper bound is 1000.00 and lower bound is 0.01. Example: If set to `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_VIEWABLE_CPM`, the bid price will be based on the probability that each available impression will be viewable. For example, if viewable CPM target is $2 and an impression is 40% likely to be viewable, the bid price will be $0.80 CPM (40% of $2). For example, 1500000 represents 1.5 standard units of the currency or ROAS value.",
  ),
  'performanceGoalType?': type(
    "'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_UNSPECIFIED' | 'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPA' | 'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPC' | 'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_VIEWABLE_CPM' | 'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CUSTOM_ALGO' | 'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CIVA' | 'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_IVO_TEN' | 'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_AV_VIEWED'",
  ).describe(
    'Required. The type of the performance goal that the bidding strategy will try to meet or beat. For line item level usage, the value must be one of: * `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPA` * `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPC` * `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_VIEWABLE_CPM` * `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CUSTOM_ALGO`.',
  ),
}).describe(
  'A strategy that automatically adjusts the bid to meet or beat a specified performance goal.',
)

export type PerformanceGoalBidStrategy = typeof PerformanceGoalBidStrategySchema.infer

export const BiddingStrategySchema = type({
  'fixedBid?': FixedBidStrategySchema.describe('A strategy that uses a fixed bid price.'),
  'maximizeSpendAutoBid?': MaximizeSpendBidStrategySchema.describe(
    'A strategy that automatically adjusts the bid to optimize to your performance goal while spending the full budget. At insertion order level, the markup_type of line items cannot be set to `PARTNER_REVENUE_MODEL_MARKUP_TYPE_CPM`. In addition, when performance_goal_type is one of: * `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPA` * `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPC` * `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_AV_VIEWED` , the line_item_type of the insertion order line items must be either: * `LINE_ITEM_TYPE_DISPLAY_DEFAULT` * `LINE_ITEM_TYPE_VIDEO_DEFAULT` , and when performance_goal_type is either: * `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CIVA` * `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_IVO_TEN` the line_item_type of the insertion order line items must be `LINE_ITEM_TYPE_VIDEO_DEFAULT`.',
  ),
  'performanceGoalAutoBid?': PerformanceGoalBidStrategySchema.describe(
    'A strategy that automatically adjusts the bid to meet or beat a specified performance goal. It is to be used only for a line item entity.',
  ),
}).describe('Settings that control the bid strategy. Bid strategy determines the bid price.')

export type BiddingStrategy = typeof BiddingStrategySchema.infer

export const BrowserTargetingOptionDetailsSchema = type({
  'displayName?': type('string').describe('Output only. The display name of the browser.'),
}).describe(
  'Represents a targetable browser. This will be populated in the browser_details field when targeting_type is `TARGETING_TYPE_BROWSER`.',
)

export type BrowserTargetingOptionDetails = typeof BrowserTargetingOptionDetailsSchema.infer

export const PrismaCpeCodeSchema = type({
  'prismaClientCode?': type('string').describe('The Prisma client code.'),
  'prismaEstimateCode?': type('string').describe('The Prisma estimate code.'),
  'prismaProductCode?': type('string').describe('The Prisma product code.'),
}).describe(
  'Google Payments Center supports searching and filtering on the component fields of this code.',
)

export type PrismaCpeCode = typeof PrismaCpeCodeSchema.infer

export const BudgetSummarySchema = type({
  'externalBudgetId?': type('string').describe(
    'Corresponds to the external_budget_id of a campaign budget. If the value is not set in the campaign budget, this field will be empty.',
  ),
  'preTaxAmountMicros?': type('string').describe(
    "The sum of charges made under this budget before taxes, in micros of the invoice's currency. For example, if currency_code is `USD`, then 1000000 represents one US dollar.",
  ),
  'prismaCpeCode?': PrismaCpeCodeSchema.describe(
    'Relevant client, product, and estimate codes from the Mediaocean Prisma tool. Only applicable for campaign budgets with an external_budget_source of EXTERNAL_BUDGET_SOURCE_MEDIA_OCEAN.',
  ),
  'taxAmountMicros?': type('string').describe(
    "The amount of tax applied to charges under this budget, in micros of the invoice's currency. For example, if currency_code is `USD`, then 1000000 represents one US dollar.",
  ),
  'totalAmountMicros?': type('string').describe(
    "The total sum of charges made under this budget, including tax, in micros of the invoice's currency. For example, if currency_code is `USD`, then 1000000 represents one US dollar.",
  ),
}).describe('Summarized information of an individual campaign budget.')

export type BudgetSummary = typeof BudgetSummarySchema.infer

export const CreateAssignedTargetingOptionsRequestSchema = type({
  'assignedTargetingOptions?': type(AssignedTargetingOptionSchema)
    .array()
    .describe('Required. The assigned targeting options to create and add.'),
  'targetingType?': type
    .enumerated(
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
    )
    .describe('Required. Identifies the type of this assigned targeting option.'),
}).describe(
  'A request listing which assigned targeting options of a given targeting type should be created and added.',
)

export type CreateAssignedTargetingOptionsRequest =
  typeof CreateAssignedTargetingOptionsRequestSchema.infer

export const DeleteAssignedTargetingOptionsRequestSchema = type({
  'assignedTargetingOptionIds?': type('string[]').describe(
    'Required. The assigned targeting option IDs to delete.',
  ),
  'targetingType?': type
    .enumerated(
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
    )
    .describe('Required. Identifies the type of this assigned targeting option.'),
}).describe(
  'A request listing which assigned targeting options of a given targeting type should be deleted.',
)

export type DeleteAssignedTargetingOptionsRequest =
  typeof DeleteAssignedTargetingOptionsRequestSchema.infer

export const BulkEditAdvertiserAssignedTargetingOptionsRequestSchema = type({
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
}).describe('Request message for BulkEditAdvertiserAssignedTargetingOptions.')

export type BulkEditAdvertiserAssignedTargetingOptionsRequest =
  typeof BulkEditAdvertiserAssignedTargetingOptionsRequestSchema.infer

export const BulkEditAdvertiserAssignedTargetingOptionsResponseSchema = type({
  'createdAssignedTargetingOptions?': type(AssignedTargetingOptionSchema)
    .array()
    .describe(
      'The list of assigned targeting options that have been successfully created. This list will be absent if empty.',
    ),
})

export type BulkEditAdvertiserAssignedTargetingOptionsResponse =
  typeof BulkEditAdvertiserAssignedTargetingOptionsResponseSchema.infer

export const BulkEditAssignedInventorySourcesRequestSchema = type({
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
}).describe('Request message for AssignedInventorySourceService.BulkEdit.')

export type BulkEditAssignedInventorySourcesRequest =
  typeof BulkEditAssignedInventorySourcesRequestSchema.infer

export const BulkEditAssignedInventorySourcesResponseSchema = type({
  'assignedInventorySources?': type(AssignedInventorySourceSchema)
    .array()
    .describe(
      'The list of assigned inventory sources that have been successfully created. This list will be absent if empty.',
    ),
}).describe('Response message for AssignedInventorySourceService.BulkEdit.')

export type BulkEditAssignedInventorySourcesResponse =
  typeof BulkEditAssignedInventorySourcesResponseSchema.infer

export const BulkEditAssignedLocationsRequestSchema = type({
  'createdAssignedLocations?': type(AssignedLocationSchema)
    .array()
    .describe(
      'The assigned locations to create in bulk, specified as a list of AssignedLocations.',
    ),
  'deletedAssignedLocations?': type('string[]').describe(
    'The IDs of the assigned locations to delete in bulk, specified as a list of assigned_location_ids.',
  ),
}).describe('Request message for AssignedLocationService.BulkEditAssignedLocations.')

export type BulkEditAssignedLocationsRequest = typeof BulkEditAssignedLocationsRequestSchema.infer

export const BulkEditAssignedLocationsResponseSchema = type({
  'assignedLocations?': type(AssignedLocationSchema)
    .array()
    .describe(
      'The list of assigned locations that have been successfully created. This list will be absent if empty.',
    ),
}).describe('Response message for AssignedLocationService.BulkEditAssignedLocations.')

export type BulkEditAssignedLocationsResponse = typeof BulkEditAssignedLocationsResponseSchema.infer

export const BulkEditAssignedTargetingOptionsRequestSchema = type({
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
}).describe('Request message for BulkEditLineItemsAssignedTargetingOptions.')

export type BulkEditAssignedTargetingOptionsRequest =
  typeof BulkEditAssignedTargetingOptionsRequestSchema.infer

export const StatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status code, which should be an enum value of google.rpc.Code.',
  ),
  'details?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
  ),
}).describe(
  'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
)

export type Status = typeof StatusSchema.infer

export const BulkEditAssignedTargetingOptionsResponseSchema = type({
  'errors?': type(StatusSchema)
    .array()
    .describe('The error information for each line item that failed to update.'),
  'failedLineItemIds?': type('string[]').describe(
    'Output only. The IDs of the line items which failed.',
  ),
  'updatedLineItemIds?': type('string[]').describe(
    'Output only. The IDs of the line items which successfully updated.',
  ),
})

export type BulkEditAssignedTargetingOptionsResponse =
  typeof BulkEditAssignedTargetingOptionsResponseSchema.infer

export const BulkEditAssignedUserRolesRequestSchema = type({
  'createdAssignedUserRoles?': type(AssignedUserRoleSchema)
    .array()
    .describe(
      'The assigned user roles to create in batch, specified as a list of AssignedUserRoles.',
    ),
  'deletedAssignedUserRoles?': type('string[]').describe(
    'The assigned user roles to delete in batch, specified as a list of assigned_user_role_ids. The format of assigned_user_role_id is `entityType-entityid`, for example `partner-123`.',
  ),
}).describe('Request message for BulkEditAssignedUserRoles.')

export type BulkEditAssignedUserRolesRequest = typeof BulkEditAssignedUserRolesRequestSchema.infer

export const BulkEditAssignedUserRolesResponseSchema = type({
  'createdAssignedUserRoles?': type(AssignedUserRoleSchema)
    .array()
    .describe(
      'The list of assigned user roles that have been successfully created. This list will be absent if empty.',
    ),
})

export type BulkEditAssignedUserRolesResponse = typeof BulkEditAssignedUserRolesResponseSchema.infer

export const NegativeKeywordSchema = type({
  'keywordValue?': type('string').describe(
    'Required. Immutable. The negatively targeted keyword, for example `car insurance`. Must be UTF-8 encoded with a maximum size of 255 bytes. Maximum number of characters is 80. Maximum number of words is 10. Valid characters are restricted to ASCII characters only. The only URL-escaping permitted is for representing whitespace between words. Leading or trailing whitespace is ignored.',
  ),
  'name?': type('string').describe('Output only. The resource name of the negative keyword.'),
}).describe('A negatively targeted keyword that belongs to a negative keyword list.')

export type NegativeKeyword = typeof NegativeKeywordSchema.infer

export const BulkEditNegativeKeywordsRequestSchema = type({
  'createdNegativeKeywords?': type(NegativeKeywordSchema)
    .array()
    .describe('The negative keywords to create in batch, specified as a list of NegativeKeywords.'),
  'deletedNegativeKeywords?': type('string[]').describe(
    'The negative keywords to delete in batch, specified as a list of keyword_values.',
  ),
}).describe('Request message for NegativeKeywordService.BulkEditNegativeKeywords.')

export type BulkEditNegativeKeywordsRequest = typeof BulkEditNegativeKeywordsRequestSchema.infer

export const BulkEditNegativeKeywordsResponseSchema = type({
  'negativeKeywords?': type(NegativeKeywordSchema)
    .array()
    .describe(
      'The list of negative keywords that have been successfully created. This list will be absent if empty.',
    ),
}).describe('Response message for NegativeKeywordService.BulkEditNegativeKeywords.')

export type BulkEditNegativeKeywordsResponse = typeof BulkEditNegativeKeywordsResponseSchema.infer

export const BulkEditPartnerAssignedTargetingOptionsRequestSchema = type({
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
}).describe('Request message for BulkEditPartnerAssignedTargetingOptions.')

export type BulkEditPartnerAssignedTargetingOptionsRequest =
  typeof BulkEditPartnerAssignedTargetingOptionsRequestSchema.infer

export const BulkEditPartnerAssignedTargetingOptionsResponseSchema = type({
  'createdAssignedTargetingOptions?': type(AssignedTargetingOptionSchema)
    .array()
    .describe(
      'The list of assigned targeting options that have been successfully created. This list will be absent if empty.',
    ),
})

export type BulkEditPartnerAssignedTargetingOptionsResponse =
  typeof BulkEditPartnerAssignedTargetingOptionsResponseSchema.infer

export const SiteSchema = type({
  'name?': type('string').describe('Output only. The resource name of the site.'),
  'urlOrAppId?': type('string').describe(
    'Required. The app ID or URL of the site. Must be UTF-8 encoded with a maximum length of 240 bytes.',
  ),
}).describe('A single site. Sites are apps or websites belonging to a channel.')

export type Site = typeof SiteSchema.infer

export const BulkEditSitesRequestSchema = type({
  'advertiserId?': type('string').describe(
    'The ID of the advertiser that owns the parent channel.',
  ),
  'createdSites?': type(SiteSchema)
    .array()
    .describe('The sites to create in batch, specified as a list of Sites.'),
  'deletedSites?': type('string[]').describe(
    'The sites to delete in batch, specified as a list of site url_or_app_ids.',
  ),
  'partnerId?': type('string').describe('The ID of the partner that owns the parent channel.'),
}).describe('Request message for SiteService.BulkEditSites.')

export type BulkEditSitesRequest = typeof BulkEditSitesRequestSchema.infer

export const BulkEditSitesResponseSchema = type({
  'sites?': type(SiteSchema)
    .array()
    .describe(
      'The list of sites that have been successfully created. This list will be absent if empty.',
    ),
}).describe('Response message for SiteService.BulkEditSites.')

export type BulkEditSitesResponse = typeof BulkEditSitesResponseSchema.infer

export const YoutubeAdGroupAssignedTargetingOptionSchema = type({
  'assignedTargetingOption?': AssignedTargetingOptionSchema.describe(
    'The assigned targeting option resource.',
  ),
  'youtubeAdGroupId?': type('string').describe(
    'The ID of the youtube ad group the assigned targeting option is assigned to.',
  ),
}).describe(
  'Wrapper object associating an assigned_targeting_option resource and the youtube ad group it is assigned to.',
)

export type YoutubeAdGroupAssignedTargetingOption =
  typeof YoutubeAdGroupAssignedTargetingOptionSchema.infer

export const BulkListAdGroupAssignedTargetingOptionsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent call to `BulkListAdGroupAssignedTargetingOptions` to fetch the next page of results. This token will be absent if there are no more youtube_ad_group_assigned_targeting_options to return.',
  ),
  'youtubeAdGroupAssignedTargetingOptions?': type(YoutubeAdGroupAssignedTargetingOptionSchema)
    .array()
    .describe(
      'The list of wrapper objects, each providing an assigned targeting option and the youtube ad group it is assigned to. This list will be absent if empty.',
    ),
})

export type BulkListAdGroupAssignedTargetingOptionsResponse =
  typeof BulkListAdGroupAssignedTargetingOptionsResponseSchema.infer

export const BulkListAdvertiserAssignedTargetingOptionsResponseSchema = type({
  'assignedTargetingOptions?': type(AssignedTargetingOptionSchema)
    .array()
    .describe('The list of assigned targeting options. This list will be absent if empty.'),
  'nextPageToken?': type('string').describe(
    'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent BulkListAdvertiserAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
  ),
})

export type BulkListAdvertiserAssignedTargetingOptionsResponse =
  typeof BulkListAdvertiserAssignedTargetingOptionsResponseSchema.infer

export const LineItemAssignedTargetingOptionSchema = type({
  'assignedTargetingOption?': AssignedTargetingOptionSchema.describe(
    'The assigned targeting option resource.',
  ),
  'lineItemId?': type('string').describe(
    'The ID of the line item the assigned targeting option is assigned to.',
  ),
}).describe(
  'Wrapper object associating an assigned_targeting_option resource and the line item it is assigned to.',
)

export type LineItemAssignedTargetingOption = typeof LineItemAssignedTargetingOptionSchema.infer

export const BulkListAssignedTargetingOptionsResponseSchema = type({
  'lineItemAssignedTargetingOptions?': type(LineItemAssignedTargetingOptionSchema)
    .array()
    .describe(
      'The list of wrapper objects, each providing an assigned targeting option and the line item it is assigned to. This list will be absent if empty.',
    ),
  'nextPageToken?': type('string').describe(
    'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent call to `BulkListAssignedTargetingOptions` to fetch the next page of results. This token will be absent if there are no more line_item_assigned_targeting_options to return.',
  ),
})

export type BulkListAssignedTargetingOptionsResponse =
  typeof BulkListAssignedTargetingOptionsResponseSchema.infer

export const BulkListCampaignAssignedTargetingOptionsResponseSchema = type({
  'assignedTargetingOptions?': type(AssignedTargetingOptionSchema)
    .array()
    .describe('The list of assigned targeting options. This list will be absent if empty.'),
  'nextPageToken?': type('string').describe(
    'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent BulkListCampaignAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
  ),
}).describe('Response message for BulkListCampaignAssignedTargetingOptions.')

export type BulkListCampaignAssignedTargetingOptionsResponse =
  typeof BulkListCampaignAssignedTargetingOptionsResponseSchema.infer

export const BulkListInsertionOrderAssignedTargetingOptionsResponseSchema = type({
  'assignedTargetingOptions?': type(AssignedTargetingOptionSchema)
    .array()
    .describe('The list of assigned targeting options. This list will be absent if empty.'),
  'nextPageToken?': type('string').describe(
    'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent BulkListInsertionOrderAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
  ),
}).describe('Response message for BulkListInsertionOrderAssignedTargetingOptions.')

export type BulkListInsertionOrderAssignedTargetingOptionsResponse =
  typeof BulkListInsertionOrderAssignedTargetingOptionsResponseSchema.infer

export const LineItemBudgetSchema = type({
  'budgetAllocationType?': type(
    "'LINE_ITEM_BUDGET_ALLOCATION_TYPE_UNSPECIFIED' | 'LINE_ITEM_BUDGET_ALLOCATION_TYPE_AUTOMATIC' | 'LINE_ITEM_BUDGET_ALLOCATION_TYPE_FIXED' | 'LINE_ITEM_BUDGET_ALLOCATION_TYPE_UNLIMITED'",
  ).describe(
    'Required. The type of the budget allocation. `LINE_ITEM_BUDGET_ALLOCATION_TYPE_AUTOMATIC` is only applicable when automatic budget allocation is enabled for the parent insertion order.',
  ),
  'budgetUnit?': type(
    "'BUDGET_UNIT_UNSPECIFIED' | 'BUDGET_UNIT_CURRENCY' | 'BUDGET_UNIT_IMPRESSIONS'",
  ).describe(
    'Output only. The budget unit specifies whether the budget is currency based or impression based. This value is inherited from the parent insertion order.',
  ),
  'maxAmount?': type('string').describe(
    "The maximum budget amount the line item will spend. Must be greater than 0. When budget_allocation_type is: * `LINE_ITEM_BUDGET_ALLOCATION_TYPE_AUTOMATIC`, this field is immutable and is set by the system. * `LINE_ITEM_BUDGET_ALLOCATION_TYPE_FIXED`, if budget_unit is: - `BUDGET_UNIT_CURRENCY`, this field represents maximum budget amount to spend, in micros of the advertiser's currency. For example, 1500000 represents 1.5 standard units of the currency. - `BUDGET_UNIT_IMPRESSIONS`, this field represents the maximum number of impressions to serve. * `LINE_ITEM_BUDGET_ALLOCATION_TYPE_UNLIMITED`, this field is not applicable and will be ignored by the system.",
  ),
}).describe('Settings that control how budget is allocated.')

export type LineItemBudget = typeof LineItemBudgetSchema.infer

export const TrackingFloodlightActivityConfigSchema = type({
  'floodlightActivityId?': type('string').describe('Required. The ID of the Floodlight activity.'),
  'postClickLookbackWindowDays?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Required. The number of days after an ad has been clicked in which a conversion may be counted. Must be between 0 and 90 inclusive.',
  ),
  'postViewLookbackWindowDays?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Required. The number of days after an ad has been viewed in which a conversion may be counted. Must be between 0 and 90 inclusive.',
  ),
}).describe('Settings that control the behavior of a single Floodlight activity config.')

export type TrackingFloodlightActivityConfig = typeof TrackingFloodlightActivityConfigSchema.infer

export const ConversionCountingConfigSchema = type({
  'floodlightActivityConfigs?': type(TrackingFloodlightActivityConfigSchema)
    .array()
    .describe(
      'The Floodlight activity configs used to track conversions. The number of conversions counted is the sum of all of the conversions counted by all of the Floodlight activity IDs specified in this field.',
    ),
  'postViewCountPercentageMillis?': type('string').describe(
    'The percentage of post-view conversions to count, in millis (1/1000 of a percent). Must be between 0 and 100000 inclusive. For example, to track 50% of the post-click conversions, set a value of 50000.',
  ),
}).describe(
  'Settings that control how conversions are counted. All post-click conversions will be counted. A percentage value can be set for post-view conversions counting.',
)

export type ConversionCountingConfig = typeof ConversionCountingConfigSchema.infer

export const DateSchema = type({
  'day?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
  ),
  'month?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
  ),
  'year?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
  ),
}).describe(
  'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
)

export type Date = typeof DateSchema.infer

export const DateRangeSchema = type({
  'endDate?': DateSchema.describe(
    'The upper bound of the date range, inclusive. Must specify a positive value for `year`, `month`, and `day`.',
  ),
  'startDate?': DateSchema.describe(
    'The lower bound of the date range, inclusive. Must specify a positive value for `year`, `month`, and `day`.',
  ),
}).describe('A date range.')

export type DateRange = typeof DateRangeSchema.infer

export const LineItemFlightSchema = type({
  'dateRange?': DateRangeSchema.describe(
    "The flight start and end dates of the line item. They are resolved relative to the parent advertiser's time zone. * Required when flight_date_type is `LINE_ITEM_FLIGHT_DATE_TYPE_CUSTOM`. Output only otherwise. * When creating a new flight, both `start_date` and `end_date` must be in the future. * An existing flight with a `start_date` in the past has a mutable `end_date` but an immutable `start_date`. * `end_date` must be the `start_date` or later, both before the year 2037.",
  ),
  'flightDateType?': type(
    "'LINE_ITEM_FLIGHT_DATE_TYPE_UNSPECIFIED' | 'LINE_ITEM_FLIGHT_DATE_TYPE_INHERITED' | 'LINE_ITEM_FLIGHT_DATE_TYPE_CUSTOM'",
  ).describe("Required. The type of the line item's flight dates."),
}).describe('Settings that control the active duration of a line item.')

export type LineItemFlight = typeof LineItemFlightSchema.infer

export const FrequencyCapSchema = type({
  'maxImpressions?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of times a user may be shown the same ad during this period. Must be greater than 0. Required when unlimited is `false` and max_views is not set.',
  ),
  'maxViews?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of times a user may click-through or fully view an ad during this period until it is no longer served to them. Must be greater than 0. Only applicable to YouTube and Partners resources. Required when unlimited is `false` and max_impressions is not set.',
  ),
  'timeUnit?': type(
    "'TIME_UNIT_UNSPECIFIED' | 'TIME_UNIT_LIFETIME' | 'TIME_UNIT_MONTHS' | 'TIME_UNIT_WEEKS' | 'TIME_UNIT_DAYS' | 'TIME_UNIT_HOURS' | 'TIME_UNIT_MINUTES'",
  ).describe(
    'The time unit in which the frequency cap will be applied. Required when unlimited is `false`.',
  ),
  'timeUnitCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of time_unit the frequency cap will last. Required when unlimited is `false`. The following restrictions apply based on the value of time_unit: * `TIME_UNIT_LIFETIME` - this field is output only and will default to 1 * `TIME_UNIT_MONTHS` - must be between 1 and 2 * `TIME_UNIT_WEEKS` - must be between 1 and 4 * `TIME_UNIT_DAYS` - must be between 1 and 6 * `TIME_UNIT_HOURS` - must be between 1 and 23 * `TIME_UNIT_MINUTES` - must be between 1 and 59',
  ),
  'unlimited?': type('boolean').describe(
    'Whether unlimited frequency capping is applied. When this field is set to `true`, the remaining frequency cap fields are not applicable.',
  ),
}).describe(
  'Settings that control the number of times a user may be shown with the same ad during a given time period.',
)

export type FrequencyCap = typeof FrequencyCapSchema.infer

export const MobileAppSchema = type({
  'appId?': type('string').describe(
    "Required. The ID of the app provided by the platform store. Android apps are identified by the bundle ID used by Android's Play store, such as `com.google.android.gm`. iOS apps are identified by a nine-digit app ID used by Apple's App store, such as `422689480`.",
  ),
  'displayName?': type('string').describe('Output only. The app name.'),
  'platform?': type("'PLATFORM_UNSPECIFIED' | 'IOS' | 'ANDROID'").describe(
    'Output only. The app platform.',
  ),
  'publisher?': type('string').describe('Output only. The app publisher.'),
}).describe('A mobile app promoted by a mobile app install line item.')

export type MobileApp = typeof MobileAppSchema.infer

export const PacingSchema = type({
  'dailyMaxImpressions?': type('string').describe(
    'Maximum number of impressions to serve every day. Applicable when the budget is impression based. Must be greater than 0.',
  ),
  'dailyMaxMicros?': type('string').describe(
    "Maximum currency amount to spend every day in micros of advertiser's currency. Applicable when the budget is currency based. Must be greater than 0. For example, for 1.5 standard unit of the currency, set this field to 1500000. The value assigned will be rounded to whole billable units for the relevant currency by the following rules: any positive value less than a single billable unit will be rounded up to one billable unit and any value larger than a single billable unit will be rounded down to the nearest billable value. For example, if the currency's billable unit is 0.01, and this field is set to 10257770, it will round down to 10250000, a value of 10.25. If set to 505, it will round up to 10000, a value of 0.01.",
  ),
  'pacingPeriod?': type(
    "'PACING_PERIOD_UNSPECIFIED' | 'PACING_PERIOD_DAILY' | 'PACING_PERIOD_FLIGHT'",
  ).describe(
    'Required. The time period in which the pacing budget will be spent. When automatic budget allocation is enabled at the insertion order via auto_budget_allocation, this field is output only and defaults to `PACING_PERIOD_FLIGHT`.',
  ),
  'pacingType?': type(
    "'PACING_TYPE_UNSPECIFIED' | 'PACING_TYPE_AHEAD' | 'PACING_TYPE_ASAP' | 'PACING_TYPE_EVEN'",
  ).describe(
    'Required. The type of pacing that defines how the budget amount will be spent across the pacing_period.',
  ),
}).describe('Settings that control the rate at which a budget is spent.')

export type Pacing = typeof PacingSchema.infer

export const PartnerCostSchema = type({
  'costType?': type
    .enumerated(
      'PARTNER_COST_TYPE_UNSPECIFIED',
      'PARTNER_COST_TYPE_ADLOOX',
      'PARTNER_COST_TYPE_ADLOOX_PREBID',
      'PARTNER_COST_TYPE_ADSAFE',
      'PARTNER_COST_TYPE_ADXPOSE',
      'PARTNER_COST_TYPE_AGGREGATE_KNOWLEDGE',
      'PARTNER_COST_TYPE_AGENCY_TRADING_DESK',
      'PARTNER_COST_TYPE_DV360_FEE',
      'PARTNER_COST_TYPE_COMSCORE_VCE',
      'PARTNER_COST_TYPE_DATA_MANAGEMENT_PLATFORM',
      'PARTNER_COST_TYPE_DEFAULT',
      'PARTNER_COST_TYPE_DOUBLE_VERIFY',
      'PARTNER_COST_TYPE_DOUBLE_VERIFY_PREBID',
      'PARTNER_COST_TYPE_EVIDON',
      'PARTNER_COST_TYPE_INTEGRAL_AD_SCIENCE_VIDEO',
      'PARTNER_COST_TYPE_INTEGRAL_AD_SCIENCE_PREBID',
      'PARTNER_COST_TYPE_MEDIA_COST_DATA',
      'PARTNER_COST_TYPE_MOAT_VIDEO',
      'PARTNER_COST_TYPE_NIELSEN_DAR',
      'PARTNER_COST_TYPE_SHOP_LOCAL',
      'PARTNER_COST_TYPE_TERACENT',
      'PARTNER_COST_TYPE_THIRD_PARTY_AD_SERVER',
      'PARTNER_COST_TYPE_TRUST_METRICS',
      'PARTNER_COST_TYPE_VIZU',
      'PARTNER_COST_TYPE_ADLINGO_FEE',
      'PARTNER_COST_TYPE_CUSTOM_FEE_1',
      'PARTNER_COST_TYPE_CUSTOM_FEE_2',
      'PARTNER_COST_TYPE_CUSTOM_FEE_3',
      'PARTNER_COST_TYPE_CUSTOM_FEE_4',
      'PARTNER_COST_TYPE_CUSTOM_FEE_5',
    )
    .describe('Required. The type of the partner cost.'),
  'feeAmount?': type('string').describe(
    "The CPM fee amount in micros of advertiser's currency. Applicable when the fee_type is `PARTNER_FEE_TYPE_CPM_FEE`. Must be greater than or equal to 0. For example, for 1.5 standard unit of the advertiser's currency, set this field to 1500000.",
  ),
  'feePercentageMillis?': type('string').describe(
    'The media fee percentage in millis (1/1000 of a percent). Applicable when the fee_type is `PARTNER_FEE_TYPE_MEDIA_FEE`. Must be greater than or equal to 0. For example: 100 represents 0.1%.',
  ),
  'feeType?': type(
    "'PARTNER_COST_FEE_TYPE_UNSPECIFIED' | 'PARTNER_COST_FEE_TYPE_CPM_FEE' | 'PARTNER_COST_FEE_TYPE_MEDIA_FEE'",
  ).describe('Required. The fee type for this partner cost.'),
  'invoiceType?': type(
    "'PARTNER_COST_INVOICE_TYPE_UNSPECIFIED' | 'PARTNER_COST_INVOICE_TYPE_DV360' | 'PARTNER_COST_INVOICE_TYPE_PARTNER'",
  ).describe(
    'The invoice type for this partner cost. * Required when cost_type is one of: - `PARTNER_COST_TYPE_ADLOOX` - `PARTNER_COST_TYPE_DOUBLE_VERIFY` - `PARTNER_COST_TYPE_INTEGRAL_AD_SCIENCE`. * Output only for other types.',
  ),
}).describe(
  'Settings that control a partner cost. A partner cost is any type of expense involved in running a campaign, other than the costs of purchasing impressions (which is called the media cost) and using third-party audience segment data (data fee). Some examples of partner costs include the fees for using DV360, a third-party ad server, or a third-party ad serving verification service.',
)

export type PartnerCost = typeof PartnerCostSchema.infer

export const PartnerRevenueModelSchema = type({
  'markupAmount?': type('string').describe(
    "Required. The markup amount of the partner revenue model. Must be greater than or equal to 0. * When the markup_type is set to be `PARTNER_REVENUE_MODEL_MARKUP_TYPE_CPM`, this field represents the CPM markup in micros of advertiser's currency. For example, 1500000 represents 1.5 standard units of the currency. * When the markup_type is set to be `PARTNER_REVENUE_MODEL_MARKUP_TYPE_MEDIA_COST_MARKUP`, this field represents the media cost percent markup in millis. For example, 100 represents 0.1% (decimal 0.001). * When the markup_type is set to be `PARTNER_REVENUE_MODEL_MARKUP_TYPE_TOTAL_MEDIA_COST_MARKUP`, this field represents the total media cost percent markup in millis. For example, 100 represents 0.1% (decimal 0.001).",
  ),
  'markupType?': type(
    "'PARTNER_REVENUE_MODEL_MARKUP_TYPE_UNSPECIFIED' | 'PARTNER_REVENUE_MODEL_MARKUP_TYPE_CPM' | 'PARTNER_REVENUE_MODEL_MARKUP_TYPE_MEDIA_COST_MARKUP' | 'PARTNER_REVENUE_MODEL_MARKUP_TYPE_TOTAL_MEDIA_COST_MARKUP'",
  ).describe('Required. The markup type of the partner revenue model.'),
}).describe('Settings that control how partner revenue is calculated.')

export type PartnerRevenueModel = typeof PartnerRevenueModelSchema.infer

export const TargetingExpansionConfigSchema = type({
  'excludeFirstPartyAudience?': type('boolean').describe(
    'Required. Whether to exclude first-party audiences from use in targeting expansion or optimized targeting. Similar audiences of the excluded first-party lists will not be excluded. Only applicable when a first-party audience is positively targeted (directly or included in a combined audience), otherwise this selection will be ignored. Beginning **March 25, 2023**, this field may be deprecated with the replacement of targeting expansion with [optimized targeting](//support.google.com/displayvideo/answer/12060859). Upon deprecation, this field will be set to `false`. If this field is set to `true` when deprecated, all positive first-party audience targeting assigned to this line item will be replaced with negative targeting of the same first-party audiences to ensure the continued exclusion of those audiences. This field will be deprecated for all partners by early May 2023.',
  ),
  'targetingExpansionLevel?': type(
    "'TARGETING_EXPANSION_LEVEL_UNSPECIFIED' | 'NO_EXPANSION' | 'LEAST_EXPANSION' | 'SOME_EXPANSION' | 'BALANCED_EXPANSION' | 'MORE_EXPANSION' | 'MOST_EXPANSION'",
  ).describe(
    'Required. Magnitude of expansion for applicable targeting under this line item. Beginning **March 25, 2023**, the behavior of this field may change in the following ways with the replacement of targeting expansion with [optimized targeting](//support.google.com/displayvideo/answer/12060859): * This field will represent the optimized targeting checkbox, with a `NO_EXPANSION` value representing optimized targeting turned off and a `LEAST_EXPANSION` value representing optimized targeting turned on. * `NO_EXPANSION` will be the default value for the field and will be automatically assigned if you do not set the field. * If you set the field to any value other than `NO_EXPANSION`, it will automatically be set to `LEAST_EXPANSION`. This behavior will be rolled out to all partners by early May 2023.',
  ),
}).describe(
  'Settings that control the targeting expansion of the line item. Targeting expansion allows the line item to reach a larger audience based on the original audience list and the targeting expansion level. Beginning **March 25, 2023**, these settings may represent the [optimized targeting feature](//support.google.com/displayvideo/answer/12060859) in place of targeting expansion. This feature will be rolled out to all partners by early May 2023.',
)

export type TargetingExpansionConfig = typeof TargetingExpansionConfigSchema.infer

export const YoutubeAndPartnersBiddingStrategySchema = type({
  'adGroupEffectiveTargetCpaSource?': type(
    "'BIDDING_SOURCE_UNSPECIFIED' | 'BIDDING_SOURCE_LINE_ITEM' | 'BIDDING_SOURCE_AD_GROUP'",
  ).describe('Output only. Source of the effective targetCpa value for AdGroup.'),
  'adGroupEffectiveTargetCpaValue?': type('string').describe(
    "Output only. The effective targetCpa for AdGroup, in micros of advertiser's currency.",
  ),
  'type?': type(
    "'YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_UNSPECIFIED' | 'YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_MANUAL_CPV' | 'YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_MANUAL_CPM' | 'YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_TARGET_CPA' | 'YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_TARGET_CPM' | 'YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_MAXIMIZE_LIFT' | 'YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_MAXIMIZE_CONVERSIONS'",
  ).describe('The type of the bidding strategy.'),
  'value?': type('string').describe(
    'The value used by the bidding strategy. When the bidding strategy is assigned at the line item level, this field is only applicable for the following strategy types: * `YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_TARGET_CPA` When the bidding strategy is assigned at the ad group level, this field is only applicable for the following strategy types: * `YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_MANUAL_CPM` * `YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_MANUAL_CPV` * `YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_TARGET_CPA` * `YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_TARGET_CPM` If not using an applicable strategy, the value of this field will be 0.',
  ),
}).describe('Settings that control the bid strategy for YouTube and Partners resources.')

export type YoutubeAndPartnersBiddingStrategy = typeof YoutubeAndPartnersBiddingStrategySchema.infer

export const YoutubeAndPartnersInventorySourceConfigSchema = type({
  'includeYoutubeSearch?': type('boolean').describe(
    'Whether to target inventory on the YouTube search results page.',
  ),
  'includeYoutubeVideoPartners?': type('boolean').describe(
    'Whether to target inventory on a collection of partner sites and apps that follow the same brand safety standards as YouTube.',
  ),
  'includeYoutubeVideos?': type('boolean').describe(
    'Whether to target inventory of channels and videos on YouTube and YouTube videos embedded on other sites.',
  ),
}).describe(
  'Settings that control what YouTube related inventories the YouTube and Partners line item will target.',
)

export type YoutubeAndPartnersInventorySourceConfig =
  typeof YoutubeAndPartnersInventorySourceConfigSchema.infer

export const TargetFrequencySchema = type({
  'targetCount?': type('string').describe(
    'The target number of times, on average, the ads will be shown to the same person in the timespan dictated by time_unit and time_unit_count.',
  ),
  'timeUnit?': type(
    "'TIME_UNIT_UNSPECIFIED' | 'TIME_UNIT_LIFETIME' | 'TIME_UNIT_MONTHS' | 'TIME_UNIT_WEEKS' | 'TIME_UNIT_DAYS' | 'TIME_UNIT_HOURS' | 'TIME_UNIT_MINUTES'",
  ).describe(
    'The unit of time in which the target frequency will be applied. The following time unit is applicable: * `TIME_UNIT_WEEKS`',
  ),
  'timeUnitCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of time_unit the target frequency will last. The following restrictions apply based on the value of time_unit: * `TIME_UNIT_WEEKS` - must be 1',
  ),
}).describe(
  'Setting that controls the average number of times the ads will show to the same person over a certain period of time.',
)

export type TargetFrequency = typeof TargetFrequencySchema.infer

export const ThirdPartyVendorConfigSchema = type({
  'placementId?': type('string').describe(
    'The ID used by the platform of the third-party vendor to identify the line item.',
  ),
  'vendor?': type(
    "'THIRD_PARTY_VENDOR_UNSPECIFIED' | 'THIRD_PARTY_VENDOR_MOAT' | 'THIRD_PARTY_VENDOR_DOUBLE_VERIFY' | 'THIRD_PARTY_VENDOR_INTEGRAL_AD_SCIENCE' | 'THIRD_PARTY_VENDOR_COMSCORE' | 'THIRD_PARTY_VENDOR_TELEMETRY' | 'THIRD_PARTY_VENDOR_MEETRICS' | 'THIRD_PARTY_VENDOR_ZEFR' | 'THIRD_PARTY_VENDOR_NIELSEN' | 'THIRD_PARTY_VENDOR_KANTAR' | 'THIRD_PARTY_VENDOR_DYNATA'",
  ).describe('The third-party measurement vendor.'),
}).describe('Settings that control how third-party measurement vendors are configured.')

export type ThirdPartyVendorConfig = typeof ThirdPartyVendorConfigSchema.infer

export const YoutubeAndPartnersThirdPartyMeasurementSettingsSchema = type({
  'brandLiftVendorConfigs?': type(ThirdPartyVendorConfigSchema)
    .array()
    .describe(
      'The third-party vendors measuring brand lift. The following third-party vendors are applicable: * `THIRD_PARTY_VENDOR_DYNATA` * `THIRD_PARTY_VENDOR_KANTAR`',
    ),
  'brandSafetyVendorConfigs?': type(ThirdPartyVendorConfigSchema)
    .array()
    .describe(
      'The third-party vendors measuring brand safety. The following third-party vendors are applicable: * `THIRD_PARTY_VENDOR_ZERF` * `THIRD_PARTY_VENDOR_DOUBLE_VERIFY` * `THIRD_PARTY_VENDOR_INTEGRAL_AD_SCIENCE`',
    ),
  'reachVendorConfigs?': type(ThirdPartyVendorConfigSchema)
    .array()
    .describe(
      'The third-party vendors measuring reach. The following third-party vendors are applicable: * `THIRD_PARTY_VENDOR_NIELSEN` * `THIRD_PARTY_VENDOR_COMSCORE` * `THIRD_PARTY_VENDOR_KANTAR`',
    ),
  'viewabilityVendorConfigs?': type(ThirdPartyVendorConfigSchema)
    .array()
    .describe(
      'The third-party vendors measuring viewability. The following third-party vendors are applicable: * `THIRD_PARTY_VENDOR_MOAT` * `THIRD_PARTY_VENDOR_DOUBLE_VERIFY` * `THIRD_PARTY_VENDOR_INTEGRAL_AD_SCIENCE` * `THIRD_PARTY_VENDOR_COMSCORE` * `THIRD_PARTY_VENDOR_TELEMETRY` * `THIRD_PARTY_VENDOR_MEETRICS`',
    ),
}).describe(
  'Settings that control what third-party vendors are measuring specific line item metrics.',
)

export type YoutubeAndPartnersThirdPartyMeasurementSettings =
  typeof YoutubeAndPartnersThirdPartyMeasurementSettingsSchema.infer

export const VideoAdSequenceStepSchema = type({
  'adGroupId?': type('string').describe('The ID of the corresponding ad group of the step.'),
  'interactionType?': type(
    "'INTERACTION_TYPE_UNSPECIFIED' | 'INTERACTION_TYPE_PAID_VIEW' | 'INTERACTION_TYPE_SKIP' | 'INTERACTION_TYPE_IMPRESSION' | 'INTERACTION_TYPE_ENGAGED_IMPRESSION'",
  ).describe(
    'The interaction on the previous step that will lead the viewer to this step. The first step does not have interaction_type.',
  ),
  'previousStepId?': type('string').describe(
    'The ID of the previous step. The first step does not have previous step.',
  ),
  'stepId?': type('string').describe('The ID of the step.'),
}).describe('The detail of a single step in a VideoAdSequence.')

export type VideoAdSequenceStep = typeof VideoAdSequenceStepSchema.infer

export const VideoAdSequenceSettingsSchema = type({
  'minimumDuration?': type(
    "'VIDEO_AD_SEQUENCE_MINIMUM_DURATION_UNSPECIFIED' | 'VIDEO_AD_SEQUENCE_MINIMUM_DURATION_WEEK' | 'VIDEO_AD_SEQUENCE_MINIMUM_DURATION_MONTH'",
  ).describe('The minimum time interval before the same user sees this sequence again.'),
  'steps?': type(VideoAdSequenceStepSchema)
    .array()
    .describe('The steps of which the sequence consists.'),
}).describe('Settings related to VideoAdSequence.')

export type VideoAdSequenceSettings = typeof VideoAdSequenceSettingsSchema.infer

export const YoutubeAndPartnersSettingsSchema = type({
  'biddingStrategy?': YoutubeAndPartnersBiddingStrategySchema.describe(
    'The bidding strategy of the YouTube and Partners line item.',
  ),
  'contentCategory?': type(
    "'YOUTUBE_AND_PARTNERS_CONTENT_CATEGORY_UNSPECIFIED' | 'YOUTUBE_AND_PARTNERS_CONTENT_CATEGORY_STANDARD' | 'YOUTUBE_AND_PARTNERS_CONTENT_CATEGORY_EXPANDED' | 'YOUTUBE_AND_PARTNERS_CONTENT_CATEGORY_LIMITED'",
  ).describe('The kind of content on which the YouTube and Partners ads will be shown.'),
  'inventorySourceSettings?': YoutubeAndPartnersInventorySourceConfigSchema.describe(
    'Settings that control what YouTube and Partners inventories the line item will target.',
  ),
  'leadFormId?': type('string').describe('The ID of the form to generate leads.'),
  'linkedMerchantId?': type('string').describe(
    'The ID of the merchant which is linked to the line item for product feed.',
  ),
  'relatedVideoIds?': type('string[]').describe(
    'The IDs of the videos appear below the primary video ad when the ad is playing in the YouTube app on mobile devices.',
  ),
  'targetFrequency?': TargetFrequencySchema.describe(
    'The average number of times you want ads from this line item to show to the same person over a certain period of time.',
  ),
  'thirdPartyMeasurementSettings?': YoutubeAndPartnersThirdPartyMeasurementSettingsSchema.describe(
    'The third-party measurement settings of the line item.',
  ),
  'videoAdSequenceSettings?': VideoAdSequenceSettingsSchema.describe(
    'The settings related to VideoAdSequence.',
  ),
  'viewFrequencyCap?': FrequencyCapSchema.describe(
    'The view frequency cap settings of the line item. The max_views field in this settings object must be used if assigning a limited cap.',
  ),
}).describe('Settings for YouTube and Partners line items.')

export type YoutubeAndPartnersSettings = typeof YoutubeAndPartnersSettingsSchema.infer

export const LineItemSchema = type({
  'advertiserId?': type('string').describe(
    'Output only. The unique ID of the advertiser the line item belongs to.',
  ),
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
  'integrationDetails?': IntegrationDetailsSchema.describe('Integration details of the line item.'),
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
  'pacing?': PacingSchema.describe('Required. The budget spending speed setting of the line item.'),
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
}).describe('A single line item.')

export type LineItem = typeof LineItemSchema.infer

export const BulkUpdateLineItemsRequestSchema = type({
  'lineItemIds?': type('string[]').describe('Required. IDs of line items to update.'),
  'targetLineItem?': LineItemSchema.describe(
    'Required. A line item object containing the fields to be updated and the new values to assign to all line items specified in line_item_ids."',
  ),
  'updateMask?': type('string').describe(
    'Required. A field mask identifying which fields to update. Only the following fields are currently supported: * entityStatus',
  ),
}).describe('Request message for LineItemService.BulkUpdateLineItems.')

export type BulkUpdateLineItemsRequest = typeof BulkUpdateLineItemsRequestSchema.infer

export const BulkUpdateLineItemsResponseSchema = type({
  'errors?': type(StatusSchema)
    .array()
    .describe('Errors returned by line items that failed to update.'),
  'failedLineItemIds?': type('string[]').describe('The IDs of line items that failed to update.'),
  'skippedLineItemIds?': type('string[]').describe(
    'The IDs of line items that are skipped for updates. For example, unnecessary mutates that will result in effectively no changes to line items will be skipped and corresponding line item IDs can be tracked here.',
  ),
  'updatedLineItemIds?': type('string[]').describe('The IDs of successfully updated line items.'),
}).describe('Response message for LineItemService.BulkUpdateLineItems.')

export type BulkUpdateLineItemsResponse = typeof BulkUpdateLineItemsResponseSchema.infer

export const DimensionsSchema = type({
  'heightPixels?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The height in pixels.',
  ),
  'widthPixels?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The width in pixels.',
  ),
}).describe('Dimensions.')

export type Dimensions = typeof DimensionsSchema.infer

export const ImageAssetSchema = type({
  'fileSize?': type('string').describe('File size of the image asset in bytes.'),
  'fullSize?': DimensionsSchema.describe('Metadata for this image at its original size.'),
  'mimeType?': type('string').describe('MIME type of the image asset.'),
}).describe('Meta data of an image asset.')

export type ImageAsset = typeof ImageAssetSchema.infer

export const CommonInStreamAttributeSchema = type({
  'actionButtonLabel?': type('string').describe('The text on the call-to-action button.'),
  'actionHeadline?': type('string').describe('The headline of the call-to-action banner.'),
  'companionBanner?': ImageAssetSchema.describe('The image which shows next to the video ad.'),
  'displayUrl?': type('string').describe('The webpage address that appears with the ad.'),
  'finalUrl?': type('string').describe(
    'The URL address of the webpage that people reach after they click the ad.',
  ),
  'trackingUrl?': type('string').describe(
    'The URL address loaded in the background for tracking purposes.',
  ),
  'video?': YoutubeVideoDetailsSchema.describe('The YouTube video of the ad.'),
}).describe('Common attributes for in-stream, non-skippable and bumper ads.')

export type CommonInStreamAttribute = typeof CommonInStreamAttributeSchema.infer

export const BumperAdSchema = type({
  'commonInStreamAttribute?': CommonInStreamAttributeSchema.describe('Common ad attributes.'),
}).describe('Details for a bumper ad.')

export type BumperAd = typeof BumperAdSchema.infer

export const BusinessChainSearchTermsSchema = type({
  'businessChainQuery?': type('string').describe(
    'The search query for the desired business chain. The query must be the full name of the business, e.g. "KFC", "mercedes-benz".',
  ),
  'regionQuery?': type('string').describe(
    'The search query for the desired geo region, e.g. "Seattle", "United State".',
  ),
}).describe(
  'Search terms for Business Chain targeting options. At least one of the field should be populated.',
)

export type BusinessChainSearchTerms = typeof BusinessChainSearchTermsSchema.infer

export const BusinessChainTargetingOptionDetailsSchema = type({
  'businessChain?': type('string').describe(
    'Output only. The display name of the business chain, e.g. "KFC", "Chase Bank".',
  ),
  'geoRegion?': type('string').describe(
    'Output only. The display name of the geographic region, e.g. "Ontario, Canada".',
  ),
  'geoRegionType?': type
    .enumerated(
      'GEO_REGION_TYPE_UNKNOWN',
      'GEO_REGION_TYPE_OTHER',
      'GEO_REGION_TYPE_COUNTRY',
      'GEO_REGION_TYPE_REGION',
      'GEO_REGION_TYPE_TERRITORY',
      'GEO_REGION_TYPE_PROVINCE',
      'GEO_REGION_TYPE_STATE',
      'GEO_REGION_TYPE_PREFECTURE',
      'GEO_REGION_TYPE_GOVERNORATE',
      'GEO_REGION_TYPE_CANTON',
      'GEO_REGION_TYPE_UNION_TERRITORY',
      'GEO_REGION_TYPE_AUTONOMOUS_COMMUNITY',
      'GEO_REGION_TYPE_DMA_REGION',
      'GEO_REGION_TYPE_METRO',
      'GEO_REGION_TYPE_CONGRESSIONAL_DISTRICT',
      'GEO_REGION_TYPE_COUNTY',
      'GEO_REGION_TYPE_MUNICIPALITY',
      'GEO_REGION_TYPE_CITY',
      'GEO_REGION_TYPE_POSTAL_CODE',
      'GEO_REGION_TYPE_DEPARTMENT',
      'GEO_REGION_TYPE_AIRPORT',
      'GEO_REGION_TYPE_TV_REGION',
      'GEO_REGION_TYPE_OKRUG',
      'GEO_REGION_TYPE_BOROUGH',
      'GEO_REGION_TYPE_CITY_REGION',
      'GEO_REGION_TYPE_ARRONDISSEMENT',
      'GEO_REGION_TYPE_NEIGHBORHOOD',
      'GEO_REGION_TYPE_UNIVERSITY',
      'GEO_REGION_TYPE_DISTRICT',
    )
    .describe('Output only. The type of the geographic region.'),
}).describe(
  'Represents a targetable business chain within a geo region. This will be populated in the business_chain_details field when targeting_type is `TARGETING_TYPE_BUSINESS_CHAIN`.',
)

export type BusinessChainTargetingOptionDetails =
  typeof BusinessChainTargetingOptionDetailsSchema.infer

export const PrismaConfigSchema = type({
  'prismaCpeCode?': PrismaCpeCodeSchema.describe(
    'Required. Relevant client, product, and estimate codes from the Mediaocean Prisma tool.',
  ),
  'prismaType?': type(
    "'PRISMA_TYPE_UNSPECIFIED' | 'PRISMA_TYPE_DISPLAY' | 'PRISMA_TYPE_SEARCH' | 'PRISMA_TYPE_VIDEO' | 'PRISMA_TYPE_AUDIO' | 'PRISMA_TYPE_SOCIAL' | 'PRISMA_TYPE_FEE'",
  ).describe('Required. The Prisma type.'),
  'supplier?': type('string').describe(
    'Required. The entity allocated this budget (DSP, site, etc.).',
  ),
}).describe('Settings specific to the Mediaocean Prisma tool.')

export type PrismaConfig = typeof PrismaConfigSchema.infer

export const CampaignBudgetSchema = type({
  'budgetAmountMicros?': type('string').describe(
    'Required. The total amount the linked insertion order segments can budget. The amount is in micros. Must be greater than 0. For example, 500000000 represents 500 standard units of the currency.',
  ),
  'budgetId?': type('string').describe(
    'The unique ID of the campaign budget. Assigned by the system. Do not set for new budgets. Must be included when updating or adding budgets to campaign_budgets. Otherwise, a new ID will be generated and assigned.',
  ),
  'budgetUnit?': type(
    "'BUDGET_UNIT_UNSPECIFIED' | 'BUDGET_UNIT_CURRENCY' | 'BUDGET_UNIT_IMPRESSIONS'",
  ).describe(
    'Required. Immutable. Specifies whether the budget is measured in currency or impressions.',
  ),
  'dateRange?': DateRangeSchema.describe(
    "Required. The date range for the campaign budget. Linked budget segments may have a different date range. They are resolved relative to the parent advertiser's time zone. Both `start_date` and `end_date` must be before the year 2037.",
  ),
  'displayName?': type('string').describe(
    'Required. The display name of the budget. Must be UTF-8 encoded with a maximum size of 240 bytes.',
  ),
  'externalBudgetId?': type('string').describe(
    'Immutable. The ID identifying this budget to the external source. If this field is set and the invoice detail level of the corresponding billing profile is set to "Budget level PO", all impressions served against this budget will include this ID on the invoice. Must be unique under the campaign.',
  ),
  'externalBudgetSource?': type(
    "'EXTERNAL_BUDGET_SOURCE_UNSPECIFIED' | 'EXTERNAL_BUDGET_SOURCE_NONE' | 'EXTERNAL_BUDGET_SOURCE_MEDIA_OCEAN'",
  ).describe('Required. The external source of the budget.'),
  'invoiceGroupingId?': type('string').describe(
    'Immutable. The ID used to group budgets to be included the same invoice. If this field is set and the invoice level of the corresponding billing profile is set to "Budget invoice grouping ID", all external_budget_id sharing the same invoice_grouping_id will be grouped in the same invoice.',
  ),
  'prismaConfig?': PrismaConfigSchema.describe(
    'Additional metadata for use by the Mediaocean Prisma tool. Required for Mediaocean budgets. Only applicable to prisma_enabled advertisers.',
  ),
}).describe('Settings that control how the campaign budget is allocated.')

export type CampaignBudget = typeof CampaignBudgetSchema.infer

export const CampaignFlightSchema = type({
  'plannedDates?': DateRangeSchema.describe(
    "Required. The dates that the campaign is expected to run. They are resolved relative to the parent advertiser's time zone. * The dates specified here will not affect serving. They are used to generate alerts and warnings. For example, if the flight date of any child insertion order is outside the range of these dates, the user interface will show a warning. * `start_date` is required and must be the current date or later. * `end_date` is optional. If specified, it must be the `start_date` or later. * Any specified date must be before the year 2037.",
  ),
  'plannedSpendAmountMicros?': type('string').describe(
    'The amount the campaign is expected to spend for its given planned_dates. This will not limit serving, but will be used for tracking spend in the DV360 UI. The amount is in micros. Must be greater than or equal to 0. For example, 500000000 represents 500 standard units of the currency.',
  ),
}).describe('Settings that track the planned spend and duration of a campaign.')

export type CampaignFlight = typeof CampaignFlightSchema.infer

export const PerformanceGoalSchema = type({
  'performanceGoalAmountMicros?': type('string').describe(
    "The goal amount, in micros of the advertiser's currency. Applicable when performance_goal_type is one of: * `PERFORMANCE_GOAL_TYPE_CPM` * `PERFORMANCE_GOAL_TYPE_CPC` * `PERFORMANCE_GOAL_TYPE_CPA` * `PERFORMANCE_GOAL_TYPE_CPIAVC` * `PERFORMANCE_GOAL_TYPE_VCPM` For example 1500000 represents 1.5 standard units of the currency.",
  ),
  'performanceGoalPercentageMicros?': type('string').describe(
    'The decimal representation of the goal percentage in micros. Applicable when performance_goal_type is one of: * `PERFORMANCE_GOAL_TYPE_CTR` * `PERFORMANCE_GOAL_TYPE_VIEWABILITY` * `PERFORMANCE_GOAL_TYPE_CLICK_CVR` * `PERFORMANCE_GOAL_TYPE_IMPRESSION_CVR` * `PERFORMANCE_GOAL_TYPE_VTR` * `PERFORMANCE_GOAL_TYPE_AUDIO_COMPLETION_RATE` * `PERFORMANCE_GOAL_TYPE_VIDEO_COMPLETION_RATE` For example, 70000 represents 7% (decimal 0.07).',
  ),
  'performanceGoalString?': type('string').describe(
    'A key performance indicator (KPI) string, which can be empty. Must be UTF-8 encoded with a length of no more than 100 characters. Applicable when performance_goal_type is set to `PERFORMANCE_GOAL_TYPE_OTHER`.',
  ),
  'performanceGoalType?': type(
    "'PERFORMANCE_GOAL_TYPE_UNSPECIFIED' | 'PERFORMANCE_GOAL_TYPE_CPM' | 'PERFORMANCE_GOAL_TYPE_CPC' | 'PERFORMANCE_GOAL_TYPE_CPA' | 'PERFORMANCE_GOAL_TYPE_CTR' | 'PERFORMANCE_GOAL_TYPE_VIEWABILITY' | 'PERFORMANCE_GOAL_TYPE_CPIAVC' | 'PERFORMANCE_GOAL_TYPE_CPE' | 'PERFORMANCE_GOAL_TYPE_CLICK_CVR' | 'PERFORMANCE_GOAL_TYPE_IMPRESSION_CVR' | 'PERFORMANCE_GOAL_TYPE_VCPM' | 'PERFORMANCE_GOAL_TYPE_VTR' | 'PERFORMANCE_GOAL_TYPE_AUDIO_COMPLETION_RATE' | 'PERFORMANCE_GOAL_TYPE_VIDEO_COMPLETION_RATE' | 'PERFORMANCE_GOAL_TYPE_OTHER'",
  ).describe('Required. The type of the performance goal.'),
}).describe('Settings that control the performance goal of a campaign or insertion order.')

export type PerformanceGoal = typeof PerformanceGoalSchema.infer

export const CampaignGoalSchema = type({
  'campaignGoalType?': type(
    "'CAMPAIGN_GOAL_TYPE_UNSPECIFIED' | 'CAMPAIGN_GOAL_TYPE_APP_INSTALL' | 'CAMPAIGN_GOAL_TYPE_BRAND_AWARENESS' | 'CAMPAIGN_GOAL_TYPE_OFFLINE_ACTION' | 'CAMPAIGN_GOAL_TYPE_ONLINE_ACTION'",
  ).describe('Required. The type of the campaign goal.'),
  'performanceGoal?': PerformanceGoalSchema.describe(
    'Required. The performance goal of the campaign. Acceptable values for performance_goal_type are: * `PERFORMANCE_GOAL_TYPE_CPM` * `PERFORMANCE_GOAL_TYPE_CPC` * `PERFORMANCE_GOAL_TYPE_CPA` * `PERFORMANCE_GOAL_TYPE_CPIAVC` * `PERFORMANCE_GOAL_TYPE_CTR` * `PERFORMANCE_GOAL_TYPE_VIEWABILITY` * `PERFORMANCE_GOAL_TYPE_OTHER`',
  ),
}).describe('Settings that control the goal of a campaign.')

export type CampaignGoal = typeof CampaignGoalSchema.infer

export const CampaignSchema = type({
  'advertiserId?': type('string').describe(
    'Output only. The unique ID of the advertiser the campaign belongs to.',
  ),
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
}).describe('A single campaign.')

export type Campaign = typeof CampaignSchema.infer

export const CarrierAndIspTargetingOptionDetailsSchema = type({
  'displayName?': type('string').describe('Output only. The display name of the carrier or ISP.'),
  'type?': type(
    "'CARRIER_AND_ISP_TYPE_UNSPECIFIED' | 'CARRIER_AND_ISP_TYPE_ISP' | 'CARRIER_AND_ISP_TYPE_CARRIER'",
  ).describe("Output only. The type indicating if it's carrier or ISP."),
}).describe(
  'Represents a targetable carrier or ISP. This will be populated in the carrier_and_isp_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_CARRIER_AND_ISP`.',
)

export type CarrierAndIspTargetingOptionDetails =
  typeof CarrierAndIspTargetingOptionDetailsSchema.infer

export const CategoryTargetingOptionDetailsSchema = type({
  'displayName?': type('string').describe('Output only. The display name of the category.'),
}).describe(
  'Represents a targetable category. This will be populated in the category_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_CATEGORY`.',
)

export type CategoryTargetingOptionDetails = typeof CategoryTargetingOptionDetailsSchema.infer

export const ChannelSchema = type({
  'advertiserId?': type('string').describe('The ID of the advertiser that owns the channel.'),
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
  'partnerId?': type('string').describe('The ID of the partner that owns the channel.'),
  'positivelyTargetedLineItemCount?': type('string').describe(
    'Output only. Number of line items that are directly targeting this channel positively.',
  ),
}).describe('A single channel. Channels are custom groups of related websites and apps.')

export type Channel = typeof ChannelSchema.infer

export const CmTrackingAdSchema = type({
  'cmAdId?': type('string').describe('The ad ID of the campaign manager 360 tracking Ad.'),
  'cmCreativeId?': type('string').describe(
    'The creative ID of the campaign manager 360 tracking Ad.',
  ),
  'cmPlacementId?': type('string').describe(
    'The placement ID of the campaign manager 360 tracking Ad.',
  ),
}).describe('A Campaign Manager 360 tracking ad.')

export type CmTrackingAd = typeof CmTrackingAdSchema.infer

export const CombinedAudienceSchema = type({
  'combinedAudienceId?': type('string').describe(
    'Output only. The unique ID of the combined audience. Assigned by the system.',
  ),
  'displayName?': type('string').describe(
    'Output only. The display name of the combined audience. .',
  ),
  'name?': type('string').describe('Output only. The resource name of the combined audience.'),
}).describe('Describes a combined audience resource.')

export type CombinedAudience = typeof CombinedAudienceSchema.infer

export const ContactInfoSchema = type({
  'countryCode?': type('string').describe(
    'Country code of the member. Must also be set with the following fields: * hashed_first_name * hashed_last_name * zip_codes',
  ),
  'hashedEmails?': type('string[]').describe(
    'A list of SHA256 hashed email of the member. Before hashing, remove all whitespace and make sure the string is all lowercase.',
  ),
  'hashedFirstName?': type('string').describe(
    'SHA256 hashed first name of the member. Before hashing, remove all whitespace and make sure the string is all lowercase. Must also be set with the following fields: * country_code * hashed_last_name * zip_codes',
  ),
  'hashedLastName?': type('string').describe(
    'SHA256 hashed last name of the member. Before hashing, remove all whitespace and make sure the string is all lowercase. Must also be set with the following fields: * country_code * hashed_first_name * zip_codes',
  ),
  'hashedPhoneNumbers?': type('string[]').describe(
    'A list of SHA256 hashed phone numbers of the member. Before hashing, all phone numbers must be formatted using the [E.164 format](//en.wikipedia.org/wiki/E.164) and include the country calling code.',
  ),
  'zipCodes?': type('string[]').describe(
    'A list of zip codes of the member. Must also be set with the following fields: * country_code * hashed_first_name * hashed_last_name',
  ),
}).describe('Contact information defining a Customer Match audience member.')

export type ContactInfo = typeof ContactInfoSchema.infer

export const ContactInfoListSchema = type({
  'contactInfos?': type(ContactInfoSchema)
    .array()
    .describe(
      "A list of ContactInfo objects defining Customer Match audience members. The size of members after splitting the contact_infos mustn't be greater than 500,000.",
    ),
}).describe(
  'Wrapper message for a list of contact information defining Customer Match audience members.',
)

export type ContactInfoList = typeof ContactInfoListSchema.infer

export const ContentDurationTargetingOptionDetailsSchema = type({
  'contentDuration?': type(
    "'CONTENT_DURATION_UNSPECIFIED' | 'CONTENT_DURATION_UNKNOWN' | 'CONTENT_DURATION_0_TO_1_MIN' | 'CONTENT_DURATION_1_TO_5_MIN' | 'CONTENT_DURATION_5_TO_15_MIN' | 'CONTENT_DURATION_15_TO_30_MIN' | 'CONTENT_DURATION_30_TO_60_MIN' | 'CONTENT_DURATION_OVER_60_MIN'",
  ).describe('Output only. The content duration.'),
}).describe(
  'Represents a targetable content duration. This will be populated in the content_duration_details field when targeting_type is `TARGETING_TYPE_CONTENT_DURATION`.',
)

export type ContentDurationTargetingOptionDetails =
  typeof ContentDurationTargetingOptionDetailsSchema.infer

export const ContentGenreTargetingOptionDetailsSchema = type({
  'displayName?': type('string').describe('Output only. The display name of the content genre'),
}).describe(
  'Represents a targetable content genre. This will be populated in the content_genre_details field when targeting_type is `TARGETING_TYPE_CONTENT_GENRE`.',
)

export type ContentGenreTargetingOptionDetails =
  typeof ContentGenreTargetingOptionDetailsSchema.infer

export const ContentInstreamPositionTargetingOptionDetailsSchema = type({
  'contentInstreamPosition?': type(
    "'CONTENT_INSTREAM_POSITION_UNSPECIFIED' | 'CONTENT_INSTREAM_POSITION_PRE_ROLL' | 'CONTENT_INSTREAM_POSITION_MID_ROLL' | 'CONTENT_INSTREAM_POSITION_POST_ROLL' | 'CONTENT_INSTREAM_POSITION_UNKNOWN'",
  ).describe('Output only. The content instream position.'),
}).describe(
  'Represents a targetable content instream position, which could be used by video and audio ads. This will be populated in the content_instream_position_details field when targeting_type is `TARGETING_TYPE_CONTENT_INSTREAM_POSITION`.',
)

export type ContentInstreamPositionTargetingOptionDetails =
  typeof ContentInstreamPositionTargetingOptionDetailsSchema.infer

export const ContentOutstreamPositionTargetingOptionDetailsSchema = type({
  'contentOutstreamPosition?': type(
    "'CONTENT_OUTSTREAM_POSITION_UNSPECIFIED' | 'CONTENT_OUTSTREAM_POSITION_UNKNOWN' | 'CONTENT_OUTSTREAM_POSITION_IN_ARTICLE' | 'CONTENT_OUTSTREAM_POSITION_IN_BANNER' | 'CONTENT_OUTSTREAM_POSITION_IN_FEED' | 'CONTENT_OUTSTREAM_POSITION_INTERSTITIAL'",
  ).describe('Output only. The content outstream position.'),
}).describe(
  'Represents a targetable content outstream position, which could be used by display and video ads. This will be populated in the content_outstream_position_details field when targeting_type is `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION`.',
)

export type ContentOutstreamPositionTargetingOptionDetails =
  typeof ContentOutstreamPositionTargetingOptionDetailsSchema.infer

export const ContentStreamTypeTargetingOptionDetailsSchema = type({
  'contentStreamType?': type(
    "'CONTENT_STREAM_TYPE_UNSPECIFIED' | 'CONTENT_LIVE_STREAM' | 'CONTENT_ON_DEMAND'",
  ).describe('Output only. The content stream type.'),
}).describe(
  'Represents a targetable content stream type. This will be populated in the content_stream_type_details field when targeting_type is `TARGETING_TYPE_CONTENT_STREAM_TYPE`.',
)

export type ContentStreamTypeTargetingOptionDetails =
  typeof ContentStreamTypeTargetingOptionDetailsSchema.infer

export const CounterEventSchema = type({
  'name?': type('string').describe('Required. The name of the counter event.'),
  'reportingName?': type('string').describe(
    'Required. The name used to identify this counter event in reports.',
  ),
}).describe('Counter event of the creative.')

export type CounterEvent = typeof CounterEventSchema.infer

export const CreateAssetRequestSchema = type({
  'filename?': type('string').describe(
    'Required. The filename of the asset, including the file extension. The filename must be UTF-8 encoded with a maximum size of 240 bytes.',
  ),
}).describe('A request message for CreateAsset.')

export type CreateAssetRequest = typeof CreateAssetRequestSchema.infer

export const CreateAssetResponseSchema = type({
  'asset?': AssetSchema.describe('The uploaded asset, if successful.'),
}).describe('A response message for CreateAsset.')

export type CreateAssetResponse = typeof CreateAssetResponseSchema.infer

export const IdFilterSchema = type({
  'adGroupAdIds?': type('string[]').describe(
    'YouTube Ads to download by ID. All IDs must belong to the same Advertiser or Partner specified in CreateSdfDownloadTaskRequest.',
  ),
  'adGroupIds?': type('string[]').describe(
    'YouTube Ad Groups to download by ID. All IDs must belong to the same Advertiser or Partner specified in CreateSdfDownloadTaskRequest.',
  ),
  'campaignIds?': type('string[]').describe(
    'Campaigns to download by ID. All IDs must belong to the same Advertiser or Partner specified in CreateSdfDownloadTaskRequest.',
  ),
  'insertionOrderIds?': type('string[]').describe(
    'Insertion Orders to download by ID. All IDs must belong to the same Advertiser or Partner specified in CreateSdfDownloadTaskRequest.',
  ),
  'lineItemIds?': type('string[]').describe(
    'Line Items to download by ID. All IDs must belong to the same Advertiser or Partner specified in CreateSdfDownloadTaskRequest.',
  ),
  'mediaProductIds?': type('string[]').describe(
    'Media Products to download by ID. All IDs must belong to the same Advertiser or Partner specified in CreateSdfDownloadTaskRequest.',
  ),
}).describe('A filtering option that filters entities by their entity IDs.')

export type IdFilter = typeof IdFilterSchema.infer

export const InventorySourceFilterSchema = type({
  'inventorySourceIds?': type('string[]').describe(
    'Inventory Sources to download by ID. All IDs must belong to the same Advertiser or Partner specified in CreateSdfDownloadTaskRequest. Leave empty to download all Inventory Sources for the selected Advertiser or Partner.',
  ),
}).describe('A filtering option for filtering on Inventory Source entities.')

export type InventorySourceFilter = typeof InventorySourceFilterSchema.infer

export const ParentEntityFilterSchema = type({
  'fileType?': type(
    "'FILE_TYPE_UNSPECIFIED' | 'FILE_TYPE_CAMPAIGN' | 'FILE_TYPE_MEDIA_PRODUCT' | 'FILE_TYPE_INSERTION_ORDER' | 'FILE_TYPE_LINE_ITEM' | 'FILE_TYPE_AD_GROUP' | 'FILE_TYPE_AD'",
  )
    .array()
    .describe('Required. File types that will be returned.'),
  'filterIds?': type('string[]').describe(
    'The IDs of the specified filter type. This is used to filter entities to fetch. If filter type is not `FILTER_TYPE_NONE`, at least one ID must be specified.',
  ),
  'filterType?': type(
    "'FILTER_TYPE_UNSPECIFIED' | 'FILTER_TYPE_NONE' | 'FILTER_TYPE_ADVERTISER_ID' | 'FILTER_TYPE_CAMPAIGN_ID' | 'FILTER_TYPE_MEDIA_PRODUCT_ID' | 'FILTER_TYPE_INSERTION_ORDER_ID' | 'FILTER_TYPE_LINE_ITEM_ID'",
  ).describe('Required. Filter type used to filter fetched entities.'),
}).describe(
  'A filtering option that filters on selected file types belonging to a chosen set of filter entities.',
)

export type ParentEntityFilter = typeof ParentEntityFilterSchema.infer

export const CreateSdfDownloadTaskRequestSchema = type({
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
}).describe('Request message for [SdfDownloadTaskService.CreateSdfDownloadTask].')

export type CreateSdfDownloadTaskRequest = typeof CreateSdfDownloadTaskRequestSchema.infer

export const ExitEventSchema = type({
  'name?': type('string').describe(
    'The name of the click tag of the exit event. The name must be unique within one creative. Leave it empty or unset for creatives containing image assets only.',
  ),
  'reportingName?': type('string').describe(
    'The name used to identify this event in reports. Leave it empty or unset for creatives containing image assets only.',
  ),
  'type?': type(
    "'EXIT_EVENT_TYPE_UNSPECIFIED' | 'EXIT_EVENT_TYPE_DEFAULT' | 'EXIT_EVENT_TYPE_BACKUP'",
  ).describe('Required. The type of the exit event.'),
  'url?': type('string').describe(
    'Required. The click through URL of the exit event. This is required when type is: * `EXIT_EVENT_TYPE_DEFAULT` * `EXIT_EVENT_TYPE_BACKUP`',
  ),
}).describe('Exit event of the creative.')

export type ExitEvent = typeof ExitEventSchema.infer

export const ObaIconSchema = type({
  'clickTrackingUrl?': type('string').describe(
    'Required. The click tracking URL of the OBA icon. Only URLs of the following domains are allowed: * https://info.evidon.com * https://l.betrad.com',
  ),
  'dimensions?': DimensionsSchema.describe('The dimensions of the OBA icon.'),
  'landingPageUrl?': type('string').describe(
    'Required. The landing page URL of the OBA icon. Only URLs of the following domains are allowed: * https://info.evidon.com * https://l.betrad.com',
  ),
  'position?': type(
    "'OBA_ICON_POSITION_UNSPECIFIED' | 'OBA_ICON_POSITION_UPPER_RIGHT' | 'OBA_ICON_POSITION_UPPER_LEFT' | 'OBA_ICON_POSITION_LOWER_RIGHT' | 'OBA_ICON_POSITION_LOWER_LEFT'",
  ).describe('The position of the OBA icon on the creative.'),
  'program?': type('string').describe('The program of the OBA icon. For example: “AdChoices”.'),
  'resourceMimeType?': type('string').describe('The MIME type of the OBA icon resource.'),
  'resourceUrl?': type('string').describe('The URL of the OBA icon resource.'),
  'viewTrackingUrl?': type('string').describe(
    'Required. The view tracking URL of the OBA icon. Only URLs of the following domains are allowed: * https://info.evidon.com * https://l.betrad.com',
  ),
}).describe('OBA Icon for a Creative')

export type ObaIcon = typeof ObaIconSchema.infer

export const ExchangeReviewStatusSchema = type({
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
    .describe('The exchange reviewing the creative.'),
  'status?': type(
    "'REVIEW_STATUS_UNSPECIFIED' | 'REVIEW_STATUS_APPROVED' | 'REVIEW_STATUS_REJECTED' | 'REVIEW_STATUS_PENDING'",
  ).describe('Status of the exchange review.'),
}).describe('Exchange review status for the creative.')

export type ExchangeReviewStatus = typeof ExchangeReviewStatusSchema.infer

export const PublisherReviewStatusSchema = type({
  'publisherName?': type('string').describe('The publisher reviewing the creative.'),
  'status?': type(
    "'REVIEW_STATUS_UNSPECIFIED' | 'REVIEW_STATUS_APPROVED' | 'REVIEW_STATUS_REJECTED' | 'REVIEW_STATUS_PENDING'",
  ).describe('Status of the publisher review.'),
}).describe('Publisher review status for the creative.')

export type PublisherReviewStatus = typeof PublisherReviewStatusSchema.infer

export const ReviewStatusInfoSchema = type({
  'approvalStatus?': type(
    "'APPROVAL_STATUS_UNSPECIFIED' | 'APPROVAL_STATUS_PENDING_NOT_SERVABLE' | 'APPROVAL_STATUS_PENDING_SERVABLE' | 'APPROVAL_STATUS_APPROVED_SERVABLE' | 'APPROVAL_STATUS_REJECTED_NOT_SERVABLE'",
  ).describe(
    'Represents the basic approval needed for a creative to begin serving. Summary of creative_and_landing_page_review_status and content_and_policy_review_status.',
  ),
  'contentAndPolicyReviewStatus?': type(
    "'REVIEW_STATUS_UNSPECIFIED' | 'REVIEW_STATUS_APPROVED' | 'REVIEW_STATUS_REJECTED' | 'REVIEW_STATUS_PENDING'",
  ).describe('Content and policy review status for the creative.'),
  'creativeAndLandingPageReviewStatus?': type(
    "'REVIEW_STATUS_UNSPECIFIED' | 'REVIEW_STATUS_APPROVED' | 'REVIEW_STATUS_REJECTED' | 'REVIEW_STATUS_PENDING'",
  ).describe('Creative and landing page review status for the creative.'),
  'exchangeReviewStatuses?': type(ExchangeReviewStatusSchema)
    .array()
    .describe('Exchange review statuses for the creative.'),
  'publisherReviewStatuses?': type(PublisherReviewStatusSchema)
    .array()
    .describe('Publisher review statuses for the creative.'),
}).describe('Review statuses for the creative.')

export type ReviewStatusInfo = typeof ReviewStatusInfoSchema.infer

export const ThirdPartyUrlSchema = type({
  'type?': type(
    "'THIRD_PARTY_URL_TYPE_UNSPECIFIED' | 'THIRD_PARTY_URL_TYPE_IMPRESSION' | 'THIRD_PARTY_URL_TYPE_CLICK_TRACKING' | 'THIRD_PARTY_URL_TYPE_AUDIO_VIDEO_START' | 'THIRD_PARTY_URL_TYPE_AUDIO_VIDEO_FIRST_QUARTILE' | 'THIRD_PARTY_URL_TYPE_AUDIO_VIDEO_MIDPOINT' | 'THIRD_PARTY_URL_TYPE_AUDIO_VIDEO_THIRD_QUARTILE' | 'THIRD_PARTY_URL_TYPE_AUDIO_VIDEO_COMPLETE' | 'THIRD_PARTY_URL_TYPE_AUDIO_VIDEO_MUTE' | 'THIRD_PARTY_URL_TYPE_AUDIO_VIDEO_PAUSE' | 'THIRD_PARTY_URL_TYPE_AUDIO_VIDEO_REWIND' | 'THIRD_PARTY_URL_TYPE_AUDIO_VIDEO_FULLSCREEN' | 'THIRD_PARTY_URL_TYPE_AUDIO_VIDEO_STOP' | 'THIRD_PARTY_URL_TYPE_AUDIO_VIDEO_CUSTOM' | 'THIRD_PARTY_URL_TYPE_AUDIO_VIDEO_SKIP' | 'THIRD_PARTY_URL_TYPE_AUDIO_VIDEO_PROGRESS'",
  ).describe('The type of interaction needs to be tracked by the tracking URL'),
  'url?': type('string').describe(
    'Tracking URL used to track the interaction. Provide a URL with optional path or query string, beginning with `https:`. For example, https://www.example.com/path',
  ),
}).describe(
  'Tracking URLs from third parties to track interactions with an audio or a video creative.',
)

export type ThirdPartyUrl = typeof ThirdPartyUrlSchema.infer

export const TimerEventSchema = type({
  'name?': type('string').describe('Required. The name of the timer event.'),
  'reportingName?': type('string').describe(
    'Required. The name used to identify this timer event in reports.',
  ),
}).describe('Timer event of the creative.')

export type TimerEvent = typeof TimerEventSchema.infer

export const TranscodeSchema = type({
  'audioBitRateKbps?': type('string').describe(
    'The bit rate for the audio stream of the transcoded video, or the bit rate for the transcoded audio, in kilobits per second.',
  ),
  'audioSampleRateHz?': type('string').describe(
    'The sample rate for the audio stream of the transcoded video, or the sample rate for the transcoded audio, in hertz.',
  ),
  'bitRateKbps?': type('string').describe(
    'The transcoding bit rate of the transcoded video, in kilobits per second.',
  ),
  'dimensions?': DimensionsSchema.describe('The dimensions of the transcoded video.'),
  'fileSizeBytes?': type('string').describe('The size of the transcoded file, in bytes.'),
  'frameRate?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The frame rate of the transcoded video, in frames per second.'),
  'mimeType?': type('string').describe('The MIME type of the transcoded file.'),
  'name?': type('string').describe('The name of the transcoded file.'),
  'transcoded?': type('boolean').describe('Indicates if the transcoding was successful.'),
}).describe('Represents information about the transcoded audio or video file.')

export type Transcode = typeof TranscodeSchema.infer

export const UniversalAdIdSchema = type({
  'id?': type('string').describe('The unique creative identifier.'),
  'registry?': type(
    "'UNIVERSAL_AD_REGISTRY_UNSPECIFIED' | 'UNIVERSAL_AD_REGISTRY_OTHER' | 'UNIVERSAL_AD_REGISTRY_AD_ID' | 'UNIVERSAL_AD_REGISTRY_CLEARCAST' | 'UNIVERSAL_AD_REGISTRY_DV360' | 'UNIVERSAL_AD_REGISTRY_CM'",
  ).describe('The registry provides unique creative identifiers.'),
}).describe(
  'A creative identifier provided by a registry that is unique across all platforms. This is part of the VAST 4.0 standard.',
)

export type UniversalAdId = typeof UniversalAdIdSchema.infer

export const CreativeSchema = type({
  'additionalDimensions?': type(DimensionsSchema)
    .array()
    .describe(
      'Additional dimensions. Applicable when creative_type is one of: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE` * `CREATIVE_TYPE_NATIVE` * `CREATIVE_TYPE_NATIVE_SITE_SQUARE` * `CREATIVE_TYPE_LIGHTBOX` * `CREATIVE_TYPE_PUBLISHER_HOSTED` If this field is specified, width_pixels and height_pixels are both required and must be greater than or equal to 0.',
    ),
  'advertiserId?': type('string').describe(
    'Output only. The unique ID of the advertiser the creative belongs to.',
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
    .describe('Output only. A list of attributes of the creative that is generated by the system.'),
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
  'dynamic?': type('boolean').describe('Output only. Indicates whether the creative is dynamic.'),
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
}).describe('A single Creative.')

export type Creative = typeof CreativeSchema.infer

export const InventorySourceDisplayCreativeConfigSchema = type({
  'creativeSize?': DimensionsSchema.describe(
    'The size requirements for display creatives that can be assigned to the inventory source.',
  ),
}).describe('The configuration for display creatives.')

export type InventorySourceDisplayCreativeConfig =
  typeof InventorySourceDisplayCreativeConfigSchema.infer

export const InventorySourceVideoCreativeConfigSchema = type({
  'duration?': type('string').describe(
    'The duration requirements for the video creatives that can be assigned to the inventory source.',
  ),
}).describe('The configuration for video creatives.')

export type InventorySourceVideoCreativeConfig =
  typeof InventorySourceVideoCreativeConfigSchema.infer

export const CreativeConfigSchema = type({
  'creativeType?': type(
    "'CREATIVE_TYPE_UNSPECIFIED' | 'CREATIVE_TYPE_STANDARD' | 'CREATIVE_TYPE_EXPANDABLE' | 'CREATIVE_TYPE_VIDEO' | 'CREATIVE_TYPE_NATIVE' | 'CREATIVE_TYPE_TEMPLATED_APP_INSTALL' | 'CREATIVE_TYPE_NATIVE_SITE_SQUARE' | 'CREATIVE_TYPE_TEMPLATED_APP_INSTALL_INTERSTITIAL' | 'CREATIVE_TYPE_LIGHTBOX' | 'CREATIVE_TYPE_NATIVE_APP_INSTALL' | 'CREATIVE_TYPE_NATIVE_APP_INSTALL_SQUARE' | 'CREATIVE_TYPE_AUDIO' | 'CREATIVE_TYPE_PUBLISHER_HOSTED' | 'CREATIVE_TYPE_NATIVE_VIDEO' | 'CREATIVE_TYPE_TEMPLATED_APP_INSTALL_VIDEO'",
  ).describe(
    'The type of creative that can be assigned to the inventory source. Only the following types are supported: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_VIDEO`',
  ),
  'displayCreativeConfig?': InventorySourceDisplayCreativeConfigSchema.describe(
    'The configuration for display creatives. Applicable when creative_type is `CREATIVE_TYPE_STANDARD`.',
  ),
  'videoCreativeConfig?': InventorySourceVideoCreativeConfigSchema.describe(
    'The configuration for video creatives. Applicable when creative_type is `CREATIVE_TYPE_VIDEO`.',
  ),
}).describe('Creative requirements configuration for the inventory source.')

export type CreativeConfig = typeof CreativeConfigSchema.infer

export const CustomBiddingModelDetailsSchema = type({
  'advertiserId?': type('string').describe('The unique ID of the relevant advertiser.'),
  'readinessState?': type(
    "'READINESS_STATE_UNSPECIFIED' | 'READINESS_STATE_ACTIVE' | 'READINESS_STATE_INSUFFICIENT_DATA' | 'READINESS_STATE_TRAINING' | 'READINESS_STATE_NO_VALID_SCRIPT'",
  ).describe('The readiness state of custom bidding model.'),
  'suspensionState?': type(
    "'SUSPENSION_STATE_UNSPECIFIED' | 'SUSPENSION_STATE_ENABLED' | 'SUSPENSION_STATE_DORMANT' | 'SUSPENSION_STATE_SUSPENDED'",
  ).describe('Output only. The suspension state of custom bidding model.'),
}).describe('The details of a custom bidding algorithm model for a single shared advertiser.')

export type CustomBiddingModelDetails = typeof CustomBiddingModelDetailsSchema.infer

export const CustomBiddingAlgorithmSchema = type({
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
}).describe('A single custom bidding algorithm.')

export type CustomBiddingAlgorithm = typeof CustomBiddingAlgorithmSchema.infer

export const ScriptErrorSchema = type({
  'column?': type('string').describe('The column number in the script where the error was thrown.'),
  'errorCode?': type(
    "'ERROR_CODE_UNSPECIFIED' | 'SYNTAX_ERROR' | 'DEPRECATED_SYNTAX' | 'INTERNAL_ERROR'",
  ).describe('The type of error.'),
  'errorMessage?': type('string').describe('The detailed error message.'),
  'line?': type('string').describe('The line number in the script where the error was thrown.'),
}).describe('An error message for a custom bidding script.')

export type ScriptError = typeof ScriptErrorSchema.infer

export const CustomBiddingScriptRefSchema = type({
  'resourceName?': type('string').describe(
    'A resource name to be used in media.download to Download the script files. Or media.upload to Upload the script files. Resource names have the format `customBiddingAlgorithms/{custom_bidding_algorithm_id}/scriptRef/{ref_id}`.',
  ),
}).describe('The reference to the uploaded custom bidding script file.')

export type CustomBiddingScriptRef = typeof CustomBiddingScriptRefSchema.infer

export const CustomBiddingScriptSchema = type({
  'active?': type('boolean').describe(
    'Output only. Whether the script is currently being used for scoring by the parent algorithm.',
  ),
  'createTime?': type('string').describe('Output only. The time when the script was created.'),
  'customBiddingAlgorithmId?': type('string').describe(
    'Output only. The unique ID of the custom bidding algorithm the script belongs to.',
  ),
  'customBiddingScriptId?': type('string').describe(
    'Output only. The unique ID of the custom bidding script.',
  ),
  'errors?': type(ScriptErrorSchema)
    .array()
    .describe(
      'Output only. Error details of a rejected custom bidding script. This field will only be populated when Script.state is REJECTED.',
    ),
  'name?': type('string').describe('Output only. The resource name of the custom bidding script.'),
  'script?': CustomBiddingScriptRefSchema.describe('The reference to the uploaded script file.'),
  'state?': type("'STATE_UNSPECIFIED' | 'ACCEPTED' | 'REJECTED' | 'PENDING'").describe(
    'Output only. The state of the custom bidding script.',
  ),
}).describe('A single custom bidding script.')

export type CustomBiddingScript = typeof CustomBiddingScriptSchema.infer

export const CustomLabelSchema = type({
  'key?': type(
    "'CUSTOM_LABEL_KEY_UNSPECIFIED' | 'CUSTOM_LABEL_KEY_0' | 'CUSTOM_LABEL_KEY_1' | 'CUSTOM_LABEL_KEY_2' | 'CUSTOM_LABEL_KEY_3' | 'CUSTOM_LABEL_KEY_4'",
  ).describe('The key of the label.'),
  'value?': type('string').describe('The value of the label.'),
}).describe('The key and value of a custom label.')

export type CustomLabel = typeof CustomLabelSchema.infer

export const CustomListSchema = type({
  'customListId?': type('string').describe(
    'Output only. The unique ID of the custom list. Assigned by the system.',
  ),
  'displayName?': type('string').describe('Output only. The display name of the custom list. .'),
  'name?': type('string').describe('Output only. The resource name of the custom list.'),
}).describe(
  'Describes a custom list entity, such as a custom affinity or custom intent audience list.',
)

export type CustomList = typeof CustomListSchema.infer

export const DeactivateManualTriggerRequestSchema = type({}).describe(
  'Request message for ManualTriggerService.DeactivateManualTrigger.',
)

export type DeactivateManualTriggerRequest = typeof DeactivateManualTriggerRequestSchema.infer

export const DeviceMakeModelTargetingOptionDetailsSchema = type({
  'displayName?': type('string').describe(
    'Output only. The display name of the device make and model.',
  ),
}).describe(
  'Represents a targetable device make and model. This will be populated in the device_make_model_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_DEVICE_MAKE_MODEL`.',
)

export type DeviceMakeModelTargetingOptionDetails =
  typeof DeviceMakeModelTargetingOptionDetailsSchema.infer

export const DeviceTypeTargetingOptionDetailsSchema = type({
  'deviceType?': type(
    "'DEVICE_TYPE_UNSPECIFIED' | 'DEVICE_TYPE_COMPUTER' | 'DEVICE_TYPE_CONNECTED_TV' | 'DEVICE_TYPE_SMART_PHONE' | 'DEVICE_TYPE_TABLET'",
  ).describe('Output only. The device type that is used to be targeted.'),
}).describe(
  'Represents a targetable device type. This will be populated in the device_type_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_DEVICE_TYPE`.',
)

export type DeviceTypeTargetingOptionDetails = typeof DeviceTypeTargetingOptionDetailsSchema.infer

export const DigitalContentLabelTargetingOptionDetailsSchema = type({
  'contentRatingTier?': type(
    "'CONTENT_RATING_TIER_UNSPECIFIED' | 'CONTENT_RATING_TIER_UNRATED' | 'CONTENT_RATING_TIER_GENERAL' | 'CONTENT_RATING_TIER_PARENTAL_GUIDANCE' | 'CONTENT_RATING_TIER_TEENS' | 'CONTENT_RATING_TIER_MATURE' | 'CONTENT_RATING_TIER_FAMILIES'",
  ).describe('Output only. An enum for the content label brand safety tiers.'),
}).describe(
  'Represents a targetable digital content label rating tier. This will be populated in the digital_content_label_details field of the TargetingOption when targeting_type is `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION`.',
)

export type DigitalContentLabelTargetingOptionDetails =
  typeof DigitalContentLabelTargetingOptionDetailsSchema.infer

export const DisplayVideoSourceAdSchema = type({
  'creativeId?': type('string').describe('The ID of the source creative.'),
}).describe('The ad sourced from a DV360 creative.')

export type DisplayVideoSourceAd = typeof DisplayVideoSourceAdSchema.infer

export const DuplicateLineItemRequestSchema = type({
  'targetDisplayName?': type('string').describe(
    'The display name of the new line item. Must be UTF-8 encoded with a maximum size of 240 bytes.',
  ),
}).describe('Request message for LineItemService.DuplicateLineItem.')

export type DuplicateLineItemRequest = typeof DuplicateLineItemRequestSchema.infer

export const DuplicateLineItemResponseSchema = type({
  'duplicateLineItemId?': type('string').describe('The ID of the created line item.'),
})

export type DuplicateLineItemResponse = typeof DuplicateLineItemResponseSchema.infer

export const MobileDeviceIdListSchema = type({
  'mobileDeviceIds?': type('string[]').describe(
    "A list of mobile device IDs defining Customer Match audience members. The size of mobile_device_ids mustn't be greater than 500,000.",
  ),
}).describe(
  'Wrapper message for a list of mobile device IDs defining Customer Match audience members.',
)

export type MobileDeviceIdList = typeof MobileDeviceIdListSchema.infer

export const EditCustomerMatchMembersRequestSchema = type({
  'addedContactInfoList?': ContactInfoListSchema.describe(
    'Input only. A list of contact information to define the members to be added.',
  ),
  'addedMobileDeviceIdList?': MobileDeviceIdListSchema.describe(
    'Input only. A list of mobile device IDs to define the members to be added.',
  ),
  'advertiserId?': type('string').describe(
    'Required. The ID of the owner advertiser of the updated Customer Match FirstAndThirdPartyAudience.',
  ),
}).describe('Request message for FirstAndThirdPartyAudienceService.EditCustomerMatchMembers.')

export type EditCustomerMatchMembersRequest = typeof EditCustomerMatchMembersRequestSchema.infer

export const EditCustomerMatchMembersResponseSchema = type({
  'firstAndThirdPartyAudienceId?': type('string').describe(
    'Required. The ID of the updated Customer Match FirstAndThirdPartyAudience.',
  ),
}).describe('The response of FirstAndThirdPartyAudienceService.EditCustomerMatchMembers.')

export type EditCustomerMatchMembersResponse = typeof EditCustomerMatchMembersResponseSchema.infer

export const EditGuaranteedOrderReadAccessorsRequestSchema = type({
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
}).describe('Request message for GuaranteedOrderService.EditGuaranteedOrderReadAccessors.')

export type EditGuaranteedOrderReadAccessorsRequest =
  typeof EditGuaranteedOrderReadAccessorsRequestSchema.infer

export const EditGuaranteedOrderReadAccessorsResponseSchema = type({
  'readAccessInherited?': type('boolean').describe(
    'Whether all advertisers of read_write_partner_id have read access to the guaranteed order.',
  ),
  'readAdvertiserIds?': type('string[]').describe(
    'The IDs of advertisers with read access to the guaranteed order.',
  ),
})

export type EditGuaranteedOrderReadAccessorsResponse =
  typeof EditGuaranteedOrderReadAccessorsResponseSchema.infer

export const EditInventorySourceReadWriteAccessorsRequestAdvertisersUpdateSchema = type({
  'addedAdvertisers?': type('string[]').describe('The advertisers to add.'),
  'removedAdvertisers?': type('string[]').describe('The advertisers to remove.'),
}).describe('Update to the list of advertisers with read/write access to the inventory source.')

export type EditInventorySourceReadWriteAccessorsRequestAdvertisersUpdate =
  typeof EditInventorySourceReadWriteAccessorsRequestAdvertisersUpdateSchema.infer

export const EditInventorySourceReadWriteAccessorsRequestSchema = type({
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
}).describe('Request message for InventorySourceService.EditInventorySourceReadWriteAccessors.')

export type EditInventorySourceReadWriteAccessorsRequest =
  typeof EditInventorySourceReadWriteAccessorsRequestSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const EnvironmentTargetingOptionDetailsSchema = type({
  'environment?': type(
    "'ENVIRONMENT_UNSPECIFIED' | 'ENVIRONMENT_WEB_OPTIMIZED' | 'ENVIRONMENT_WEB_NOT_OPTIMIZED' | 'ENVIRONMENT_APP'",
  ).describe('Output only. The serving environment.'),
}).describe(
  'Represents a targetable environment. This will be populated in the environment_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_ENVIRONMENT`.',
)

export type EnvironmentTargetingOptionDetails = typeof EnvironmentTargetingOptionDetailsSchema.infer

export const ExchangeConfigEnabledExchangeSchema = type({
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
    .describe('The enabled exchange.'),
  'googleAdManagerAgencyId?': type('string').describe(
    'Output only. Agency ID of Google Ad Manager. The field is only relevant when Google Ad Manager is the enabled exchange.',
  ),
  'googleAdManagerBuyerNetworkId?': type('string').describe(
    'Output only. Network ID of Google Ad Manager. The field is only relevant when Google Ad Manager is the enabled exchange.',
  ),
  'seatId?': type('string').describe('Output only. Seat ID of the enabled exchange.'),
}).describe('An enabled exchange in the partner.')

export type ExchangeConfigEnabledExchange = typeof ExchangeConfigEnabledExchangeSchema.infer

export const ExchangeConfigSchema = type({
  'enabledExchanges?': type(ExchangeConfigEnabledExchangeSchema)
    .array()
    .describe('All enabled exchanges in the partner. Duplicate enabled exchanges will be ignored.'),
}).describe('Settings that control which exchanges are enabled for a partner.')

export type ExchangeConfig = typeof ExchangeConfigSchema.infer

export const ExchangeTargetingOptionDetailsSchema = type({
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
    .describe('Output only. The type of exchange.'),
}).describe(
  'Represents a targetable exchange. This will be populated in the exchange_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_EXCHANGE`.',
)

export type ExchangeTargetingOptionDetails = typeof ExchangeTargetingOptionDetailsSchema.infer

export const FirstAndThirdPartyAudienceSchema = type({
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
}).describe(
  'Describes a first or third party audience list used for targeting. First party audiences are created via usage of client data. Third party audiences are provided by Third Party data providers and can only be licensed to customers.',
)

export type FirstAndThirdPartyAudience = typeof FirstAndThirdPartyAudienceSchema.infer

export const LookbackWindowSchema = type({
  'clickDays?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Lookback window, in days, from the last time a given user clicked on one of your ads.',
  ),
  'impressionDays?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Lookback window, in days, from the last time a given user viewed one of your ads.',
  ),
}).describe(
  'Specifies how many days into the past to look when determining whether to record a conversion.',
)

export type LookbackWindow = typeof LookbackWindowSchema.infer

export const FloodlightGroupSchema = type({
  'activeViewConfig?': ActiveViewVideoViewabilityMetricConfigSchema.describe(
    'The Active View video viewability metric configuration for the Floodlight group.',
  ),
  'customVariables?': type({
    '[string]': type('unknown').describe('Properties of the object.'),
  }).describe(
    'User-defined custom variables owned by the Floodlight group. Use custom Floodlight variables to create reporting data that is tailored to your unique business needs. Custom Floodlight variables use the keys `U1=`, `U2=`, and so on, and can take any values that you choose to pass to them. You can use them to track virtually any type of data that you collect about your customers, such as the genre of movie that a customer purchases, the country to which the item is shipped, and so on. Custom Floodlight variables may not be used to pass any data that could be used or recognized as personally identifiable information (PII). Example: `custom_variables { fields { "U1": value { number_value: 123.4 }, "U2": value { string_value: "MyVariable2" }, "U3": value { string_value: "MyVariable3" } } }` Acceptable values for keys are "U1" through "U100", inclusive. String values must be less than 64 characters long, and cannot contain the following characters: `"<>`.',
  ),
  'displayName?': type('string').describe('Required. The display name of the Floodlight group.'),
  'floodlightGroupId?': type('string').describe(
    'Output only. The unique ID of the Floodlight group. Assigned by the system.',
  ),
  'lookbackWindow?': LookbackWindowSchema.describe(
    'Required. The lookback window for the Floodlight group. Both click_days and impression_days are required. Acceptable values for both are `0` to `90`, inclusive.',
  ),
  'name?': type('string').describe('Output only. The resource name of the Floodlight group.'),
  'webTagType?': type(
    "'WEB_TAG_TYPE_UNSPECIFIED' | 'WEB_TAG_TYPE_NONE' | 'WEB_TAG_TYPE_IMAGE' | 'WEB_TAG_TYPE_DYNAMIC'",
  ).describe('Required. The web tag type enabled for the Floodlight group.'),
}).describe('A single Floodlight group.')

export type FloodlightGroup = typeof FloodlightGroupSchema.infer

export const GenderTargetingOptionDetailsSchema = type({
  'gender?': type(
    "'GENDER_UNSPECIFIED' | 'GENDER_MALE' | 'GENDER_FEMALE' | 'GENDER_UNKNOWN'",
  ).describe('Output only. The gender of an audience.'),
}).describe(
  'Represents a targetable gender. This will be populated in the gender_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_GENDER`.',
)

export type GenderTargetingOptionDetails = typeof GenderTargetingOptionDetailsSchema.infer

export const GenerateDefaultLineItemRequestSchema = type({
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
}).describe('Request message for LineItemService.GenerateDefaultLineItem.')

export type GenerateDefaultLineItemRequest = typeof GenerateDefaultLineItemRequestSchema.infer

export const GeoRegionSearchTermsSchema = type({
  'geoRegionQuery?': type('string').describe(
    'The search query for the desired geo region. The query can be a prefix, e.g. "New Yor", "Seattle", "USA", etc.',
  ),
}).describe('Search terms for geo region targeting options.')

export type GeoRegionSearchTerms = typeof GeoRegionSearchTermsSchema.infer

export const GeoRegionTargetingOptionDetailsSchema = type({
  'displayName?': type('string').describe(
    'Output only. The display name of the geographic region (e.g., "Ontario, Canada").',
  ),
  'geoRegionType?': type
    .enumerated(
      'GEO_REGION_TYPE_UNKNOWN',
      'GEO_REGION_TYPE_OTHER',
      'GEO_REGION_TYPE_COUNTRY',
      'GEO_REGION_TYPE_REGION',
      'GEO_REGION_TYPE_TERRITORY',
      'GEO_REGION_TYPE_PROVINCE',
      'GEO_REGION_TYPE_STATE',
      'GEO_REGION_TYPE_PREFECTURE',
      'GEO_REGION_TYPE_GOVERNORATE',
      'GEO_REGION_TYPE_CANTON',
      'GEO_REGION_TYPE_UNION_TERRITORY',
      'GEO_REGION_TYPE_AUTONOMOUS_COMMUNITY',
      'GEO_REGION_TYPE_DMA_REGION',
      'GEO_REGION_TYPE_METRO',
      'GEO_REGION_TYPE_CONGRESSIONAL_DISTRICT',
      'GEO_REGION_TYPE_COUNTY',
      'GEO_REGION_TYPE_MUNICIPALITY',
      'GEO_REGION_TYPE_CITY',
      'GEO_REGION_TYPE_POSTAL_CODE',
      'GEO_REGION_TYPE_DEPARTMENT',
      'GEO_REGION_TYPE_AIRPORT',
      'GEO_REGION_TYPE_TV_REGION',
      'GEO_REGION_TYPE_OKRUG',
      'GEO_REGION_TYPE_BOROUGH',
      'GEO_REGION_TYPE_CITY_REGION',
      'GEO_REGION_TYPE_ARRONDISSEMENT',
      'GEO_REGION_TYPE_NEIGHBORHOOD',
      'GEO_REGION_TYPE_UNIVERSITY',
      'GEO_REGION_TYPE_DISTRICT',
    )
    .describe('Output only. The type of geographic region targeting.'),
}).describe(
  'Represents a targetable geographic region. This will be populated in the geo_region_details field when targeting_type is `TARGETING_TYPE_GEO_REGION`.',
)

export type GeoRegionTargetingOptionDetails = typeof GeoRegionTargetingOptionDetailsSchema.infer

export const GoogleAudienceSchema = type({
  'displayName?': type('string').describe(
    'Output only. The display name of the Google audience. .',
  ),
  'googleAudienceId?': type('string').describe(
    'Output only. The unique ID of the Google audience. Assigned by the system.',
  ),
  'googleAudienceType?': type(
    "'GOOGLE_AUDIENCE_TYPE_UNSPECIFIED' | 'GOOGLE_AUDIENCE_TYPE_AFFINITY' | 'GOOGLE_AUDIENCE_TYPE_IN_MARKET' | 'GOOGLE_AUDIENCE_TYPE_INSTALLED_APPS' | 'GOOGLE_AUDIENCE_TYPE_NEW_MOBILE_DEVICES' | 'GOOGLE_AUDIENCE_TYPE_LIFE_EVENT' | 'GOOGLE_AUDIENCE_TYPE_EXTENDED_DEMOGRAPHIC'",
  ).describe('Output only. The type of Google audience. .'),
  'name?': type('string').describe('Output only. The resource name of the google audience.'),
}).describe('Describes a Google audience resource. Includes Google audience lists.')

export type GoogleAudience = typeof GoogleAudienceSchema.infer

export const GoogleBytestreamMediaSchema = type({
  'resourceName?': type('string').describe('Name of the media resource.'),
}).describe('Media resource.')

export type GoogleBytestreamMedia = typeof GoogleBytestreamMediaSchema.infer

export const GuaranteedOrderStatusSchema = type({
  'configStatus?': type(
    "'GUARANTEED_ORDER_CONFIG_STATUS_UNSPECIFIED' | 'PENDING' | 'COMPLETED'",
  ).describe(
    'Output only. The configuration status of the guaranteed order. Acceptable values are `PENDING` and `COMPLETED`. A guaranteed order must be configured (fill in the required fields, choose creatives, and select a default campaign) before it can serve. Currently the configuration action can only be performed via UI.',
  ),
  'entityPauseReason?': type('string').describe(
    'The user-provided reason for pausing this guaranteed order. Must be UTF-8 encoded with a maximum length of 100 bytes. Only applicable when entity_status is set to `ENTITY_STATUS_PAUSED`.',
  ),
  'entityStatus?': type(
    "'ENTITY_STATUS_UNSPECIFIED' | 'ENTITY_STATUS_ACTIVE' | 'ENTITY_STATUS_ARCHIVED' | 'ENTITY_STATUS_DRAFT' | 'ENTITY_STATUS_PAUSED' | 'ENTITY_STATUS_SCHEDULED_FOR_DELETION'",
  ).describe(
    'Whether or not the guaranteed order is servable. Acceptable values are `ENTITY_STATUS_ACTIVE`, `ENTITY_STATUS_ARCHIVED`, and `ENTITY_STATUS_PAUSED`. Default value is `ENTITY_STATUS_ACTIVE`.',
  ),
}).describe('The status settings of the guaranteed order.')

export type GuaranteedOrderStatus = typeof GuaranteedOrderStatusSchema.infer

export const GuaranteedOrderSchema = type({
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
  'status?': GuaranteedOrderStatusSchema.describe('The status settings of the guaranteed order.'),
  'updateTime?': type('string').describe(
    'Output only. The timestamp when the guaranteed order was last updated. Assigned by the system.',
  ),
}).describe(
  'A guaranteed order. Guaranteed orders are parent entity of guaranteed inventory sources. When creating a guaranteed inventory source, a guaranteed order ID must be assigned to the inventory source.',
)

export type GuaranteedOrder = typeof GuaranteedOrderSchema.infer

export const HouseholdIncomeTargetingOptionDetailsSchema = type({
  'householdIncome?': type(
    "'HOUSEHOLD_INCOME_UNSPECIFIED' | 'HOUSEHOLD_INCOME_UNKNOWN' | 'HOUSEHOLD_INCOME_LOWER_50_PERCENT' | 'HOUSEHOLD_INCOME_TOP_41_TO_50_PERCENT' | 'HOUSEHOLD_INCOME_TOP_31_TO_40_PERCENT' | 'HOUSEHOLD_INCOME_TOP_21_TO_30_PERCENT' | 'HOUSEHOLD_INCOME_TOP_11_TO_20_PERCENT' | 'HOUSEHOLD_INCOME_TOP_10_PERCENT'",
  ).describe('Output only. The household income of an audience.'),
}).describe(
  'Represents a targetable household income. This will be populated in the household_income_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_HOUSEHOLD_INCOME`.',
)

export type HouseholdIncomeTargetingOptionDetails =
  typeof HouseholdIncomeTargetingOptionDetailsSchema.infer

export const InStreamAdSchema = type({
  'commonInStreamAttribute?': CommonInStreamAttributeSchema.describe('Common ad attributes.'),
  'customParameters?': type({ '[string]': 'string' }).describe(
    'The custom parameters to pass custom values to tracking URL template.',
  ),
}).describe('Details for an in-stream ad.')

export type InStreamAd = typeof InStreamAdSchema.infer

export const InsertionOrderBudgetSegmentSchema = type({
  'budgetAmountMicros?': type('string').describe(
    'Required. The budget amount the insertion order will spend for the given date_range. The amount is in micros. Must be greater than 0. For example, 500000000 represents 500 standard units of the currency.',
  ),
  'campaignBudgetId?': type('string').describe(
    'The budget_id of the campaign budget that this insertion order budget segment is a part of.',
  ),
  'dateRange?': DateRangeSchema.describe(
    "Required. The start and end date settings of the budget segment. They are resolved relative to the parent advertiser's time zone. * When creating a new budget segment, both `start_date` and `end_date` must be in the future. * An existing budget segment with a `start_date` in the past has a mutable `end_date` but an immutable `start_date`. * `end_date` must be the `start_date` or later, both before the year 2037.",
  ),
  'description?': type('string').describe(
    'The budget segment description. It can be used to enter Purchase Order information for each budget segment and have that information printed on the invoices. Must be UTF-8 encoded.',
  ),
}).describe('Settings that control the budget of a single budget segment.')

export type InsertionOrderBudgetSegment = typeof InsertionOrderBudgetSegmentSchema.infer

export const InsertionOrderBudgetSchema = type({
  'automationType?': type(
    "'INSERTION_ORDER_AUTOMATION_TYPE_UNSPECIFIED' | 'INSERTION_ORDER_AUTOMATION_TYPE_BUDGET' | 'INSERTION_ORDER_AUTOMATION_TYPE_NONE' | 'INSERTION_ORDER_AUTOMATION_TYPE_BID_BUDGET'",
  ).describe(
    'The type of automation used to manage bid and budget for the insertion order. If this field is unspecified in creation, the value defaults to `INSERTION_ORDER_AUTOMATION_TYPE_NONE`.',
  ),
  'budgetSegments?': type(InsertionOrderBudgetSegmentSchema)
    .array()
    .describe(
      'Required. The list of budget segments. Use a budget segment to specify a specific budget for a given period of time an insertion order is running.',
    ),
  'budgetUnit?': type(
    "'BUDGET_UNIT_UNSPECIFIED' | 'BUDGET_UNIT_CURRENCY' | 'BUDGET_UNIT_IMPRESSIONS'",
  ).describe(
    'Required. Immutable. The budget unit specifies whether the budget is currency based or impression based.',
  ),
}).describe('Settings that control how insertion order budget is allocated.')

export type InsertionOrderBudget = typeof InsertionOrderBudgetSchema.infer

export const InsertionOrderSchema = type({
  'advertiserId?': type('string').describe(
    'Output only. The unique ID of the advertiser the insertion order belongs to.',
  ),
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
}).describe('A single insertion order.')

export type InsertionOrder = typeof InsertionOrderSchema.infer

export const MoneySchema = type({
  'currencyCode?': type('string').describe('The three-letter currency code defined in ISO 4217.'),
  'nanos?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
  ),
  'units?': type('string').describe(
    'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
  ),
}).describe('Represents an amount of money with its currency type.')

export type Money = typeof MoneySchema.infer

export const RateDetailsSchema = type({
  'inventorySourceRateType?': type(
    "'INVENTORY_SOURCE_RATE_TYPE_UNSPECIFIED' | 'INVENTORY_SOURCE_RATE_TYPE_CPM_FIXED' | 'INVENTORY_SOURCE_RATE_TYPE_CPM_FLOOR' | 'INVENTORY_SOURCE_RATE_TYPE_CPD' | 'INVENTORY_SOURCE_RATE_TYPE_FLAT'",
  ).describe(
    'The rate type. Acceptable values are `INVENTORY_SOURCE_RATE_TYPE_CPM_FIXED`, `INVENTORY_SOURCE_RATE_TYPE_CPM_FLOOR`, and `INVENTORY_SOURCE_RATE_TYPE_CPD`.',
  ),
  'minimumSpend?': MoneySchema.describe(
    'Output only. The amount that the buyer has committed to spending on the inventory source up front. Only applicable for guaranteed inventory sources.',
  ),
  'rate?': MoneySchema.describe('The rate for the inventory source.'),
  'unitsPurchased?': type('string').describe(
    'Required for guaranteed inventory sources. The number of impressions guaranteed by the seller.',
  ),
}).describe('The rate related settings of the inventory source.')

export type RateDetails = typeof RateDetailsSchema.infer

export const InventorySourceAccessorsAdvertiserAccessorsSchema = type({
  'advertiserIds?': type('string[]').describe('The IDs of the advertisers.'),
}).describe('The advertisers with access to the inventory source.')

export type InventorySourceAccessorsAdvertiserAccessors =
  typeof InventorySourceAccessorsAdvertiserAccessorsSchema.infer

export const InventorySourceAccessorsPartnerAccessorSchema = type({
  'partnerId?': type('string').describe('The ID of the partner.'),
}).describe('The partner with access to the inventory source.')

export type InventorySourceAccessorsPartnerAccessor =
  typeof InventorySourceAccessorsPartnerAccessorSchema.infer

export const InventorySourceAccessorsSchema = type({
  'advertisers?': InventorySourceAccessorsAdvertiserAccessorsSchema.describe(
    'The advertisers with access to the inventory source. All advertisers must belong to the same partner.',
  ),
  'partner?': InventorySourceAccessorsPartnerAccessorSchema.describe(
    'The partner with access to the inventory source.',
  ),
}).describe('The partner or advertisers with access to the inventory source.')

export type InventorySourceAccessors = typeof InventorySourceAccessorsSchema.infer

export const InventorySourceStatusSchema = type({
  'configStatus?': type(
    "'INVENTORY_SOURCE_CONFIG_STATUS_UNSPECIFIED' | 'INVENTORY_SOURCE_CONFIG_STATUS_PENDING' | 'INVENTORY_SOURCE_CONFIG_STATUS_COMPLETED'",
  ).describe(
    'Output only. The configuration status of the inventory source. Only applicable for guaranteed inventory sources. Acceptable values are `INVENTORY_SOURCE_CONFIG_STATUS_PENDING` and `INVENTORY_SOURCE_CONFIG_STATUS_COMPLETED`. An inventory source must be configured (fill in the required fields, choose creatives, and select a default campaign) before it can serve.',
  ),
  'entityPauseReason?': type('string').describe(
    'The user-provided reason for pausing this inventory source. Must not exceed 100 characters. Only applicable when entity_status is set to `ENTITY_STATUS_PAUSED`.',
  ),
  'entityStatus?': type(
    "'ENTITY_STATUS_UNSPECIFIED' | 'ENTITY_STATUS_ACTIVE' | 'ENTITY_STATUS_ARCHIVED' | 'ENTITY_STATUS_DRAFT' | 'ENTITY_STATUS_PAUSED' | 'ENTITY_STATUS_SCHEDULED_FOR_DELETION'",
  ).describe(
    'Whether or not the inventory source is servable. Acceptable values are `ENTITY_STATUS_ACTIVE`, `ENTITY_STATUS_ARCHIVED`, and `ENTITY_STATUS_PAUSED`. Default value is `ENTITY_STATUS_ACTIVE`.',
  ),
  'sellerPauseReason?': type('string').describe(
    'Output only. The seller-provided reason for pausing this inventory source. Only applicable for inventory sources synced directly from the publishers and when seller_status is set to `ENTITY_STATUS_PAUSED`.',
  ),
  'sellerStatus?': type(
    "'ENTITY_STATUS_UNSPECIFIED' | 'ENTITY_STATUS_ACTIVE' | 'ENTITY_STATUS_ARCHIVED' | 'ENTITY_STATUS_DRAFT' | 'ENTITY_STATUS_PAUSED' | 'ENTITY_STATUS_SCHEDULED_FOR_DELETION'",
  ).describe(
    'Output only. The status set by the seller for the inventory source. Only applicable for inventory sources synced directly from the publishers. Acceptable values are `ENTITY_STATUS_ACTIVE` and `ENTITY_STATUS_PAUSED`.',
  ),
}).describe('The status related settings of the inventory source.')

export type InventorySourceStatus = typeof InventorySourceStatusSchema.infer

export const TimeRangeSchema = type({
  'endTime?': type('string').describe('Required. The upper bound of a time range, inclusive.'),
  'startTime?': type('string').describe('Required. The lower bound of a time range, inclusive.'),
}).describe('A time range.')

export type TimeRange = typeof TimeRangeSchema.infer

export const InventorySourceSchema = type({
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
  'publisherName?': type('string').describe('The publisher/seller name of the inventory source.'),
  'rateDetails?': RateDetailsSchema.describe('Required. The rate details of the inventory source.'),
  'readAdvertiserIds?': type('string[]').describe(
    'Output only. The IDs of advertisers with read-only access to the inventory source.',
  ),
  'readPartnerIds?': type('string[]').describe(
    'Output only. The IDs of partners with read-only access to the inventory source. All advertisers of partners in this field inherit read-only access to the inventory source.',
  ),
  'readWriteAccessors?': InventorySourceAccessorsSchema.describe(
    'The partner or advertisers that have read/write access to the inventory source. Output only when commitment is `INVENTORY_SOURCE_COMMITMENT_GUARANTEED`, in which case the read/write accessors are inherited from the parent guaranteed order. Required when commitment is `INVENTORY_SOURCE_COMMITMENT_NON_GUARANTEED`. If commitment is `INVENTORY_SOURCE_COMMITMENT_NON_GUARANTEED` and a partner is set in this field, all advertisers under this partner will automatically have read-only access to the inventory source. These advertisers will not be included in read_advertiser_ids.',
  ),
  'status?': InventorySourceStatusSchema.describe('The status settings of the inventory source.'),
  'subSitePropertyId?': type('string').describe(
    'Immutable. The unique ID of the sub-site property assigned to this inventory source.',
  ),
  'timeRange?': TimeRangeSchema.describe(
    'The time range when this inventory source starts and stops serving.',
  ),
  'updateTime?': type('string').describe(
    'Output only. The timestamp when the inventory source was last updated. Assigned by the system.',
  ),
}).describe('An inventory source.')

export type InventorySource = typeof InventorySourceSchema.infer

export const InventorySourceGroupSchema = type({
  'displayName?': type('string').describe(
    'Required. The display name of the inventory source group. Must be UTF-8 encoded with a maximum size of 240 bytes.',
  ),
  'inventorySourceGroupId?': type('string').describe(
    'Output only. The unique ID of the inventory source group. Assigned by the system.',
  ),
  'name?': type('string').describe('Output only. The resource name of the inventory source group.'),
}).describe('A collection of targetable inventory sources.')

export type InventorySourceGroup = typeof InventorySourceGroupSchema.infer

export const InvoiceSchema = type({
  'budgetInvoiceGroupingId?': type('string').describe(
    'The budget grouping ID for this invoice. This field will only be set if the invoice level of the corresponding billing profile was set to "Budget invoice grouping ID".',
  ),
  'budgetSummaries?': type(BudgetSummarySchema)
    .array()
    .describe(
      'The list of summarized information for each budget associated with this invoice. This field will only be set if the invoice detail level of the corresponding billing profile was set to "Budget level PO".',
    ),
  'correctedInvoiceId?': type('string').describe(
    'The ID of the original invoice being adjusted by this invoice, if applicable. May appear on the invoice PDF as `Reference invoice number`. If replaced_invoice_ids is set, this field will be empty.',
  ),
  'currencyCode?': type('string').describe('The currency used in the invoice in ISO 4217 format.'),
  'displayName?': type('string').describe('The display name of the invoice.'),
  'dueDate?': DateSchema.describe('The date when the invoice is due.'),
  'invoiceId?': type('string').describe('The unique ID of the invoice.'),
  'invoiceType?': type(
    "'INVOICE_TYPE_UNSPECIFIED' | 'INVOICE_TYPE_CREDIT' | 'INVOICE_TYPE_INVOICE'",
  ).describe('The type of invoice document.'),
  'issueDate?': DateSchema.describe('The date when the invoice was issued.'),
  'name?': type('string').describe('The resource name of the invoice.'),
  'nonBudgetMicros?': type('string').describe(
    "The total amount of costs or adjustments not tied to a particular budget, in micros of the invoice's currency. For example, if currency_code is `USD`, then 1000000 represents one US dollar.",
  ),
  'paymentsAccountId?': type('string').describe(
    'The ID of the payments account the invoice belongs to. Appears on the invoice PDF as `Billing Account Number`.',
  ),
  'paymentsProfileId?': type('string').describe(
    'The ID of the payments profile the invoice belongs to. Appears on the invoice PDF as `Billing ID`.',
  ),
  'pdfUrl?': type('string').describe(
    'The URL to download a PDF copy of the invoice. This URL is user specific and requires a valid OAuth 2.0 access token to access. The access token must be provided in an `Authorization: Bearer` HTTP header and be authorized for one of the following scopes: * `https://www.googleapis.com/auth/display-video-mediaplanning` * `https://www.googleapis.com/auth/display-video` The URL will be valid for 7 days after retrieval of this invoice object or until this invoice is retrieved again.',
  ),
  'purchaseOrderNumber?': type('string').describe(
    'Purchase order number associated with the invoice.',
  ),
  'replacedInvoiceIds?': type('string[]').describe(
    'The ID(s) of any originally issued invoice that is being cancelled by this invoice, if applicable. Multiple invoices may be listed if those invoices are being consolidated into a single invoice. May appear on invoice PDF as `Replaced invoice numbers`. If corrected_invoice_id is set, this field will be empty.',
  ),
  'serviceDateRange?': DateRangeSchema.describe(
    'The service start and end dates which are covered by this invoice.',
  ),
  'subtotalAmountMicros?': type('string').describe(
    "The pre-tax subtotal amount, in micros of the invoice's currency. For example, if currency_code is `USD`, then 1000000 represents one US dollar.",
  ),
  'totalAmountMicros?': type('string').describe(
    "The invoice total amount, in micros of the invoice's currency. For example, if currency_code is `USD`, then 1000000 represents one US dollar.",
  ),
  'totalTaxAmountMicros?': type('string').describe(
    "The sum of all taxes in invoice, in micros of the invoice's currency. For example, if currency_code is `USD`, then 1000000 represents one US dollar.",
  ),
}).describe('A single invoice.')

export type Invoice = typeof InvoiceSchema.infer

export const LanguageTargetingOptionDetailsSchema = type({
  'displayName?': type('string').describe(
    'Output only. The display name of the language (e.g., "French").',
  ),
}).describe(
  'Represents a targetable language. This will be populated in the language_details field when targeting_type is `TARGETING_TYPE_LANGUAGE`.',
)

export type LanguageTargetingOptionDetails = typeof LanguageTargetingOptionDetailsSchema.infer

export const ListAdvertiserAssignedTargetingOptionsResponseSchema = type({
  'assignedTargetingOptions?': type(AssignedTargetingOptionSchema)
    .array()
    .describe('The list of assigned targeting options. This list will be absent if empty.'),
  'nextPageToken?': type('string').describe(
    'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent ListAdvertiserAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
  ),
}).describe('Response message for ListAdvertiserAssignedTargetingOptions.')

export type ListAdvertiserAssignedTargetingOptionsResponse =
  typeof ListAdvertiserAssignedTargetingOptionsResponseSchema.infer

export const ListAdvertisersResponseSchema = type({
  'advertisers?': type(AdvertiserSchema)
    .array()
    .describe('The list of advertisers. This list will be absent if empty.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListAdvertisers` method to retrieve the next page of results.',
  ),
})

export type ListAdvertisersResponse = typeof ListAdvertisersResponseSchema.infer

export const ListAssignedInventorySourcesResponseSchema = type({
  'assignedInventorySources?': type(AssignedInventorySourceSchema)
    .array()
    .describe('The list of assigned inventory sources. This list will be absent if empty.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListAssignedInventorySources` method to retrieve the next page of results.',
  ),
}).describe('Response message for AssignedInventorySourceService.ListAssignedInventorySources.')

export type ListAssignedInventorySourcesResponse =
  typeof ListAssignedInventorySourcesResponseSchema.infer

export const ListAssignedLocationsResponseSchema = type({
  'assignedLocations?': type(AssignedLocationSchema)
    .array()
    .describe('The list of assigned locations. This list will be absent if empty.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListAssignedLocations` method to retrieve the next page of results.',
  ),
}).describe('Response message for AssignedLocationService.ListAssignedLocations.')

export type ListAssignedLocationsResponse = typeof ListAssignedLocationsResponseSchema.infer

export const ListCampaignAssignedTargetingOptionsResponseSchema = type({
  'assignedTargetingOptions?': type(AssignedTargetingOptionSchema)
    .array()
    .describe('The list of assigned targeting options. This list will be absent if empty.'),
  'nextPageToken?': type('string').describe(
    'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent ListCampaignAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
  ),
}).describe('Response message for ListCampaignAssignedTargetingOptions.')

export type ListCampaignAssignedTargetingOptionsResponse =
  typeof ListCampaignAssignedTargetingOptionsResponseSchema.infer

export const ListCampaignsResponseSchema = type({
  'campaigns?': type(CampaignSchema)
    .array()
    .describe('The list of campaigns. This list will be absent if empty.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListCampaigns` method to retrieve the next page of results.',
  ),
})

export type ListCampaignsResponse = typeof ListCampaignsResponseSchema.infer

export const ListChannelsResponseSchema = type({
  'channels?': type(ChannelSchema)
    .array()
    .describe('The list of channels. This list will be absent if empty.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListChannels` method to retrieve the next page of results.',
  ),
})

export type ListChannelsResponse = typeof ListChannelsResponseSchema.infer

export const ListCombinedAudiencesResponseSchema = type({
  'combinedAudiences?': type(CombinedAudienceSchema)
    .array()
    .describe('The list of combined audiences. This list will be absent if empty.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListCombinedAudiences` method to retrieve the next page of results.',
  ),
})

export type ListCombinedAudiencesResponse = typeof ListCombinedAudiencesResponseSchema.infer

export const ListCreativesResponseSchema = type({
  'creatives?': type(CreativeSchema)
    .array()
    .describe('The list of creatives. This list will be absent if empty.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListCreativesRequest` method to retrieve the next page of results. If this field is null, it means this is the last page.',
  ),
})

export type ListCreativesResponse = typeof ListCreativesResponseSchema.infer

export const ListCustomBiddingAlgorithmsResponseSchema = type({
  'customBiddingAlgorithms?': type(CustomBiddingAlgorithmSchema)
    .array()
    .describe('The list of custom bidding algorithms. This list will be absent if empty.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListCustomBiddingAlgorithmsRequest` method to retrieve the next page of results. If this field is null, it means this is the last page.',
  ),
})

export type ListCustomBiddingAlgorithmsResponse =
  typeof ListCustomBiddingAlgorithmsResponseSchema.infer

export const ListCustomBiddingScriptsResponseSchema = type({
  'customBiddingScripts?': type(CustomBiddingScriptSchema)
    .array()
    .describe('The list of custom bidding scripts. This list will be absent if empty.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListCustomBiddingScriptsRequest` method to retrieve the next page of results. If this field is null, it means this is the last page.',
  ),
})

export type ListCustomBiddingScriptsResponse = typeof ListCustomBiddingScriptsResponseSchema.infer

export const ListCustomListsResponseSchema = type({
  'customLists?': type(CustomListSchema)
    .array()
    .describe('The list of custom lists. This list will be absent if empty.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListCustomLists` method to retrieve the next page of results.',
  ),
})

export type ListCustomListsResponse = typeof ListCustomListsResponseSchema.infer

export const ListFirstAndThirdPartyAudiencesResponseSchema = type({
  'firstAndThirdPartyAudiences?': type(FirstAndThirdPartyAudienceSchema)
    .array()
    .describe(
      'The list of first and third party audiences. Audience size properties will not be included. This list will be absent if empty.',
    ),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListFirstAndThirdPartyAudiences` method to retrieve the next page of results.',
  ),
})

export type ListFirstAndThirdPartyAudiencesResponse =
  typeof ListFirstAndThirdPartyAudiencesResponseSchema.infer

export const ListGoogleAudiencesResponseSchema = type({
  'googleAudiences?': type(GoogleAudienceSchema)
    .array()
    .describe('The list of Google audiences. This list will be absent if empty.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListGoogleAudiences` method to retrieve the next page of results.',
  ),
})

export type ListGoogleAudiencesResponse = typeof ListGoogleAudiencesResponseSchema.infer

export const ListGuaranteedOrdersResponseSchema = type({
  'guaranteedOrders?': type(GuaranteedOrderSchema)
    .array()
    .describe('The list of guaranteed orders. This list will be absent if empty.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListGuaranteedOrders` method to retrieve the next page of results.',
  ),
})

export type ListGuaranteedOrdersResponse = typeof ListGuaranteedOrdersResponseSchema.infer

export const ListInsertionOrderAssignedTargetingOptionsResponseSchema = type({
  'assignedTargetingOptions?': type(AssignedTargetingOptionSchema)
    .array()
    .describe('The list of assigned targeting options. This list will be absent if empty.'),
  'nextPageToken?': type('string').describe(
    'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent ListInsertionOrderAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
  ),
}).describe('Response message for ListInsertionOrderAssignedTargetingOptions.')

export type ListInsertionOrderAssignedTargetingOptionsResponse =
  typeof ListInsertionOrderAssignedTargetingOptionsResponseSchema.infer

export const ListInsertionOrdersResponseSchema = type({
  'insertionOrders?': type(InsertionOrderSchema)
    .array()
    .describe('The list of insertion orders. This list will be absent if empty.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListInsertionOrders` method to retrieve the next page of results.',
  ),
})

export type ListInsertionOrdersResponse = typeof ListInsertionOrdersResponseSchema.infer

export const ListInventorySourceGroupsResponseSchema = type({
  'inventorySourceGroups?': type(InventorySourceGroupSchema)
    .array()
    .describe('The list of inventory source groups. This list will be absent if empty.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListInventorySourceGroups` method to retrieve the next page of results.',
  ),
}).describe('Response message for InventorySourceGroupService.ListInventorySourceGroups.')

export type ListInventorySourceGroupsResponse = typeof ListInventorySourceGroupsResponseSchema.infer

export const ListInventorySourcesResponseSchema = type({
  'inventorySources?': type(InventorySourceSchema)
    .array()
    .describe('The list of inventory sources. This list will be absent if empty.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListInventorySources` method to retrieve the next page of results.',
  ),
})

export type ListInventorySourcesResponse = typeof ListInventorySourcesResponseSchema.infer

export const ListInvoicesResponseSchema = type({
  'invoices?': type(InvoiceSchema)
    .array()
    .describe('The list of invoices. This list will be absent if empty.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListInvoices` method to retrieve the next page of results. This token will be absent if there are no more invoices to return.',
  ),
})

export type ListInvoicesResponse = typeof ListInvoicesResponseSchema.infer

export const ListLineItemAssignedTargetingOptionsResponseSchema = type({
  'assignedTargetingOptions?': type(AssignedTargetingOptionSchema)
    .array()
    .describe('The list of assigned targeting options. This list will be absent if empty.'),
  'nextPageToken?': type('string').describe(
    'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent ListLineItemAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
  ),
}).describe('Response message for ListLineItemAssignedTargetingOptions.')

export type ListLineItemAssignedTargetingOptionsResponse =
  typeof ListLineItemAssignedTargetingOptionsResponseSchema.infer

export const ListLineItemsResponseSchema = type({
  'lineItems?': type(LineItemSchema)
    .array()
    .describe('The list of line items. This list will be absent if empty.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListLineItems` method to retrieve the next page of results.',
  ),
})

export type ListLineItemsResponse = typeof ListLineItemsResponseSchema.infer

export const LocationListSchema = type({
  'advertiserId?': type('string').describe(
    'Required. Immutable. The unique ID of the advertiser the location list belongs to.',
  ),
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
}).describe('A list of locations used for targeting.')

export type LocationList = typeof LocationListSchema.infer

export const ListLocationListsResponseSchema = type({
  'locationLists?': type(LocationListSchema)
    .array()
    .describe('The list of location lists. This list will be absent if empty.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListLocationLists` method to retrieve the next page of results.',
  ),
})

export type ListLocationListsResponse = typeof ListLocationListsResponseSchema.infer

export const ManualTriggerSchema = type({
  'activationDurationMinutes?': type('string').describe(
    'Required. The maximum duration of each activation in minutes. Must be between 1 and 360 inclusive. After this duration, the trigger will be automatically deactivated.',
  ),
  'advertiserId?': type('string').describe(
    'Required. Immutable. The unique ID of the advertiser that the manual trigger belongs to.',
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
}).describe('A single manual trigger in Display & Video 360.')

export type ManualTrigger = typeof ManualTriggerSchema.infer

export const ListManualTriggersResponseSchema = type({
  'manualTriggers?': type(ManualTriggerSchema)
    .array()
    .describe('The list of manual triggers. This list will be absent if empty.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListManualTriggers` method to retrieve the next page of results.',
  ),
})

export type ListManualTriggersResponse = typeof ListManualTriggersResponseSchema.infer

export const NegativeKeywordListSchema = type({
  'advertiserId?': type('string').describe(
    'Output only. The unique ID of the advertiser the negative keyword list belongs to.',
  ),
  'displayName?': type('string').describe(
    'Required. The display name of the negative keyword list. Must be UTF-8 encoded with a maximum size of 255 bytes.',
  ),
  'name?': type('string').describe('Output only. The resource name of the negative keyword list.'),
  'negativeKeywordListId?': type('string').describe(
    'Output only. The unique ID of the negative keyword list. Assigned by the system.',
  ),
  'targetedLineItemCount?': type('string').describe(
    'Output only. Number of line items that are directly targeting this negative keyword list.',
  ),
}).describe('A list of negative keywords used for targeting.')

export type NegativeKeywordList = typeof NegativeKeywordListSchema.infer

export const ListNegativeKeywordListsResponseSchema = type({
  'negativeKeywordLists?': type(NegativeKeywordListSchema)
    .array()
    .describe('The list of negative keyword lists. This list will be absent if empty.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListNegativeKeywordLists` method to retrieve the next page of results.',
  ),
}).describe('Response message for NegativeKeywordListService.ListNegativeKeywordLists.')

export type ListNegativeKeywordListsResponse = typeof ListNegativeKeywordListsResponseSchema.infer

export const ListNegativeKeywordsResponseSchema = type({
  'negativeKeywords?': type(NegativeKeywordSchema)
    .array()
    .describe('The list of negative keywords. This list will be absent if empty.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListNegativeKeywords` method to retrieve the next page of results.',
  ),
}).describe('Response message for NegativeKeywordService.ListNegativeKeywords.')

export type ListNegativeKeywordsResponse = typeof ListNegativeKeywordsResponseSchema.infer

export const ListPartnerAssignedTargetingOptionsResponseSchema = type({
  'assignedTargetingOptions?': type(AssignedTargetingOptionSchema)
    .array()
    .describe('The list of assigned targeting options. This list will be absent if empty.'),
  'nextPageToken?': type('string').describe(
    'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent ListPartnerAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
  ),
})

export type ListPartnerAssignedTargetingOptionsResponse =
  typeof ListPartnerAssignedTargetingOptionsResponseSchema.infer

export const MeasurementConfigSchema = type({
  'dv360ToCmCostReportingEnabled?': type('boolean').describe(
    'Whether or not to report DV360 cost to CM360.',
  ),
  'dv360ToCmDataSharingEnabled?': type('boolean').describe(
    'Whether or not to include DV360 data in CM360 data transfer reports.',
  ),
}).describe('Measurement settings of a partner.')

export type MeasurementConfig = typeof MeasurementConfigSchema.infer

export const PartnerAdServerConfigSchema = type({
  'measurementConfig?': MeasurementConfigSchema.describe('Measurement settings of a partner.'),
}).describe('Ad server related settings of a partner.')

export type PartnerAdServerConfig = typeof PartnerAdServerConfigSchema.infer

export const PartnerDataAccessConfigSchema = type({
  'sdfConfig?': SdfConfigSchema.describe(
    'Structured Data Files (SDF) settings for the partner. The SDF configuration for the partner.',
  ),
}).describe('Settings that control how partner related data may be accessed.')

export type PartnerDataAccessConfig = typeof PartnerDataAccessConfigSchema.infer

export const PartnerGeneralConfigSchema = type({
  'currencyCode?': type('string').describe("Immutable. Partner's currency in ISO 4217 format."),
  'timeZone?': type('string').describe(
    "Immutable. The standard TZ database name of the partner's time zone. For example, `America/New_York`. See more at: https://en.wikipedia.org/wiki/List_of_tz_database_time_zones",
  ),
}).describe('General settings of a partner.')

export type PartnerGeneralConfig = typeof PartnerGeneralConfigSchema.infer

export const PartnerSchema = type({
  'adServerConfig?': PartnerAdServerConfigSchema.describe(
    'Ad server related settings of the partner.',
  ),
  'dataAccessConfig?': PartnerDataAccessConfigSchema.describe(
    'Settings that control how partner data may be accessed.',
  ),
  'displayName?': type('string').describe(
    'The display name of the partner. Must be UTF-8 encoded with a maximum size of 240 bytes.',
  ),
  'entityStatus?': type(
    "'ENTITY_STATUS_UNSPECIFIED' | 'ENTITY_STATUS_ACTIVE' | 'ENTITY_STATUS_ARCHIVED' | 'ENTITY_STATUS_DRAFT' | 'ENTITY_STATUS_PAUSED' | 'ENTITY_STATUS_SCHEDULED_FOR_DELETION'",
  ).describe('Output only. The status of the partner.'),
  'exchangeConfig?': ExchangeConfigSchema.describe(
    'Settings that control which exchanges are enabled for the partner.',
  ),
  'generalConfig?': PartnerGeneralConfigSchema.describe('General settings of the partner.'),
  'name?': type('string').describe('Output only. The resource name of the partner.'),
  'partnerId?': type('string').describe(
    'Output only. The unique ID of the partner. Assigned by the system.',
  ),
  'updateTime?': type('string').describe(
    'Output only. The timestamp when the partner was last updated. Assigned by the system.',
  ),
}).describe('A single partner in Display & Video 360 (DV360).')

export type Partner = typeof PartnerSchema.infer

export const ListPartnersResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListPartners` method to retrieve the next page of results.',
  ),
  'partners?': type(PartnerSchema)
    .array()
    .describe('The list of partners. This list will be absent if empty.'),
})

export type ListPartnersResponse = typeof ListPartnersResponseSchema.infer

export const ListSitesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListSites` method to retrieve the next page of results.',
  ),
  'sites?': type(SiteSchema)
    .array()
    .describe('The list of sites. This list will be absent if empty.'),
}).describe('Response message for SiteService.ListSites.')

export type ListSitesResponse = typeof ListSitesResponseSchema.infer

export const NativeContentPositionTargetingOptionDetailsSchema = type({
  'contentPosition?': type(
    "'NATIVE_CONTENT_POSITION_UNSPECIFIED' | 'NATIVE_CONTENT_POSITION_UNKNOWN' | 'NATIVE_CONTENT_POSITION_IN_ARTICLE' | 'NATIVE_CONTENT_POSITION_IN_FEED' | 'NATIVE_CONTENT_POSITION_PERIPHERAL' | 'NATIVE_CONTENT_POSITION_RECOMMENDATION'",
  ).describe('Output only. The content position.'),
}).describe(
  'Represents a targetable native content position. This will be populated in the native_content_position_details field when targeting_type is `TARGETING_TYPE_NATIVE_CONTENT_POSITION`.',
)

export type NativeContentPositionTargetingOptionDetails =
  typeof NativeContentPositionTargetingOptionDetailsSchema.infer

export const OmidTargetingOptionDetailsSchema = type({
  'omid?': type("'OMID_UNSPECIFIED' | 'OMID_FOR_MOBILE_DISPLAY_ADS'").describe(
    'Output only. The type of Open Measurement enabled inventory.',
  ),
}).describe(
  'Represents a targetable Open Measurement enabled inventory type. This will be populated in the omid_details field when targeting_type is `TARGETING_TYPE_OMID`.',
)

export type OmidTargetingOptionDetails = typeof OmidTargetingOptionDetailsSchema.infer

export const OnScreenPositionTargetingOptionDetailsSchema = type({
  'onScreenPosition?': type(
    "'ON_SCREEN_POSITION_UNSPECIFIED' | 'ON_SCREEN_POSITION_UNKNOWN' | 'ON_SCREEN_POSITION_ABOVE_THE_FOLD' | 'ON_SCREEN_POSITION_BELOW_THE_FOLD'",
  ).describe('Output only. The on screen position.'),
}).describe(
  'Represents a targetable on screen position, which could be used by display and video ads. This will be populated in the on_screen_position_details field when targeting_type is `TARGETING_TYPE_ON_SCREEN_POSITION`.',
)

export type OnScreenPositionTargetingOptionDetails =
  typeof OnScreenPositionTargetingOptionDetailsSchema.infer

export const OperatingSystemTargetingOptionDetailsSchema = type({
  'displayName?': type('string').describe('Output only. The display name of the operating system.'),
}).describe(
  'Represents a targetable operating system. This will be populated in the operating_system_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_OPERATING_SYSTEM`.',
)

export type OperatingSystemTargetingOptionDetails =
  typeof OperatingSystemTargetingOptionDetailsSchema.infer

export const ParentalStatusTargetingOptionDetailsSchema = type({
  'parentalStatus?': type(
    "'PARENTAL_STATUS_UNSPECIFIED' | 'PARENTAL_STATUS_PARENT' | 'PARENTAL_STATUS_NOT_A_PARENT' | 'PARENTAL_STATUS_UNKNOWN'",
  ).describe('Output only. The parental status of an audience.'),
}).describe(
  'Represents a targetable parental status. This will be populated in the parental_status_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_PARENTAL_STATUS`.',
)

export type ParentalStatusTargetingOptionDetails =
  typeof ParentalStatusTargetingOptionDetailsSchema.infer

export const PoiTargetingOptionDetailsSchema = type({
  'displayName?': type('string').describe(
    'Output only. The display name of a POI(e.g. "Times Square", "Space Needle"), followed by its full address if available.',
  ),
  'latitude?': type('number').describe(
    'Output only. Latitude of the POI rounding to 6th decimal place.',
  ),
  'longitude?': type('number').describe(
    'Output only. Longitude of the POI rounding to 6th decimal place.',
  ),
}).describe(
  'Represents a targetable point of interest(POI). This will be populated in the poi_details field when targeting_type is `TARGETING_TYPE_POI`.',
)

export type PoiTargetingOptionDetails = typeof PoiTargetingOptionDetailsSchema.infer

export const SensitiveCategoryTargetingOptionDetailsSchema = type({
  'sensitiveCategory?': type
    .enumerated(
      'SENSITIVE_CATEGORY_UNSPECIFIED',
      'SENSITIVE_CATEGORY_ADULT',
      'SENSITIVE_CATEGORY_DEROGATORY',
      'SENSITIVE_CATEGORY_DOWNLOADS_SHARING',
      'SENSITIVE_CATEGORY_WEAPONS',
      'SENSITIVE_CATEGORY_GAMBLING',
      'SENSITIVE_CATEGORY_VIOLENCE',
      'SENSITIVE_CATEGORY_SUGGESTIVE',
      'SENSITIVE_CATEGORY_PROFANITY',
      'SENSITIVE_CATEGORY_ALCOHOL',
      'SENSITIVE_CATEGORY_DRUGS',
      'SENSITIVE_CATEGORY_TOBACCO',
      'SENSITIVE_CATEGORY_POLITICS',
      'SENSITIVE_CATEGORY_RELIGION',
      'SENSITIVE_CATEGORY_TRAGEDY',
      'SENSITIVE_CATEGORY_TRANSPORTATION_ACCIDENTS',
      'SENSITIVE_CATEGORY_SENSITIVE_SOCIAL_ISSUES',
      'SENSITIVE_CATEGORY_SHOCKING',
      'SENSITIVE_CATEGORY_EMBEDDED_VIDEO',
      'SENSITIVE_CATEGORY_LIVE_STREAMING_VIDEO',
    )
    .describe('Output only. An enum for the DV360 Sensitive category content classifier.'),
}).describe(
  'Represents a targetable sensitive category. This will be populated in the sensitive_category_details field of the TargetingOption when targeting_type is `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION`.',
)

export type SensitiveCategoryTargetingOptionDetails =
  typeof SensitiveCategoryTargetingOptionDetailsSchema.infer

export const SubExchangeTargetingOptionDetailsSchema = type({
  'displayName?': type('string').describe('Output only. The display name of the sub-exchange.'),
}).describe(
  'Represents a targetable sub-exchange. This will be populated in the sub_exchange_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_SUB_EXCHANGE`.',
)

export type SubExchangeTargetingOptionDetails = typeof SubExchangeTargetingOptionDetailsSchema.infer

export const UserRewardedContentTargetingOptionDetailsSchema = type({
  'userRewardedContent?': type(
    "'USER_REWARDED_CONTENT_UNSPECIFIED' | 'USER_REWARDED_CONTENT_USER_REWARDED' | 'USER_REWARDED_CONTENT_NOT_USER_REWARDED'",
  ).describe('Output only. User rewarded content status for video ads.'),
}).describe(
  'Represents a targetable user rewarded content status for video ads only. This will be populated in the user_rewarded_content_details field when targeting_type is `TARGETING_TYPE_USER_REWARDED_CONTENT`.',
)

export type UserRewardedContentTargetingOptionDetails =
  typeof UserRewardedContentTargetingOptionDetailsSchema.infer

export const VideoPlayerSizeTargetingOptionDetailsSchema = type({
  'videoPlayerSize?': type(
    "'VIDEO_PLAYER_SIZE_UNSPECIFIED' | 'VIDEO_PLAYER_SIZE_SMALL' | 'VIDEO_PLAYER_SIZE_LARGE' | 'VIDEO_PLAYER_SIZE_HD' | 'VIDEO_PLAYER_SIZE_UNKNOWN'",
  ).describe('Output only. The video player size.'),
}).describe(
  'Represents a targetable video player size. This will be populated in the video_player_size_details field when targeting_type is `TARGETING_TYPE_VIDEO_PLAYER_SIZE`.',
)

export type VideoPlayerSizeTargetingOptionDetails =
  typeof VideoPlayerSizeTargetingOptionDetailsSchema.infer

export const ViewabilityTargetingOptionDetailsSchema = type({
  'viewability?': type(
    "'VIEWABILITY_UNSPECIFIED' | 'VIEWABILITY_10_PERCENT_OR_MORE' | 'VIEWABILITY_20_PERCENT_OR_MORE' | 'VIEWABILITY_30_PERCENT_OR_MORE' | 'VIEWABILITY_40_PERCENT_OR_MORE' | 'VIEWABILITY_50_PERCENT_OR_MORE' | 'VIEWABILITY_60_PERCENT_OR_MORE' | 'VIEWABILITY_70_PERCENT_OR_MORE' | 'VIEWABILITY_80_PERCENT_OR_MORE' | 'VIEWABILITY_90_PERCENT_OR_MORE'",
  ).describe('Output only. The predicted viewability percentage.'),
}).describe(
  'Represents a targetable viewability. This will be populated in the viewability_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_VIEWABILITY`.',
)

export type ViewabilityTargetingOptionDetails = typeof ViewabilityTargetingOptionDetailsSchema.infer

export const TargetingOptionSchema = type({
  'ageRangeDetails?': AgeRangeTargetingOptionDetailsSchema.describe('Age range details.'),
  'appCategoryDetails?': AppCategoryTargetingOptionDetailsSchema.describe('App category details.'),
  'audioContentTypeDetails?': AudioContentTypeTargetingOptionDetailsSchema.describe(
    'Audio content type details.',
  ),
  'authorizedSellerStatusDetails?': AuthorizedSellerStatusTargetingOptionDetailsSchema.describe(
    'Authorized seller status resource details.',
  ),
  'browserDetails?': BrowserTargetingOptionDetailsSchema.describe('Browser details.'),
  'businessChainDetails?': BusinessChainTargetingOptionDetailsSchema.describe(
    'Business chain resource details.',
  ),
  'carrierAndIspDetails?': CarrierAndIspTargetingOptionDetailsSchema.describe(
    'Carrier and ISP details.',
  ),
  'categoryDetails?': CategoryTargetingOptionDetailsSchema.describe('Category resource details.'),
  'contentDurationDetails?': ContentDurationTargetingOptionDetailsSchema.describe(
    'Content duration resource details.',
  ),
  'contentGenreDetails?': ContentGenreTargetingOptionDetailsSchema.describe(
    'Content genre resource details.',
  ),
  'contentInstreamPositionDetails?': ContentInstreamPositionTargetingOptionDetailsSchema.describe(
    'Content instream position details.',
  ),
  'contentOutstreamPositionDetails?': ContentOutstreamPositionTargetingOptionDetailsSchema.describe(
    'Content outstream position details.',
  ),
  'contentStreamTypeDetails?': ContentStreamTypeTargetingOptionDetailsSchema.describe(
    'Content stream type resource details.',
  ),
  'deviceMakeModelDetails?': DeviceMakeModelTargetingOptionDetailsSchema.describe(
    'Device make and model resource details.',
  ),
  'deviceTypeDetails?': DeviceTypeTargetingOptionDetailsSchema.describe('Device type details.'),
  'digitalContentLabelDetails?': DigitalContentLabelTargetingOptionDetailsSchema.describe(
    'Digital content label details.',
  ),
  'environmentDetails?': EnvironmentTargetingOptionDetailsSchema.describe('Environment details.'),
  'exchangeDetails?': ExchangeTargetingOptionDetailsSchema.describe('Exchange details.'),
  'genderDetails?': GenderTargetingOptionDetailsSchema.describe('Gender details.'),
  'geoRegionDetails?': GeoRegionTargetingOptionDetailsSchema.describe(
    'Geographic region resource details.',
  ),
  'householdIncomeDetails?': HouseholdIncomeTargetingOptionDetailsSchema.describe(
    'Household income details.',
  ),
  'languageDetails?': LanguageTargetingOptionDetailsSchema.describe('Language resource details.'),
  'name?': type('string').describe('Output only. The resource name for this targeting option.'),
  'nativeContentPositionDetails?': NativeContentPositionTargetingOptionDetailsSchema.describe(
    'Native content position details.',
  ),
  'omidDetails?': OmidTargetingOptionDetailsSchema.describe(
    'Open Measurement enabled inventory details.',
  ),
  'onScreenPositionDetails?': OnScreenPositionTargetingOptionDetailsSchema.describe(
    'On screen position details.',
  ),
  'operatingSystemDetails?': OperatingSystemTargetingOptionDetailsSchema.describe(
    'Operating system resources details.',
  ),
  'parentalStatusDetails?': ParentalStatusTargetingOptionDetailsSchema.describe(
    'Parental status details.',
  ),
  'poiDetails?': PoiTargetingOptionDetailsSchema.describe('POI resource details.'),
  'sensitiveCategoryDetails?': SensitiveCategoryTargetingOptionDetailsSchema.describe(
    'Sensitive Category details.',
  ),
  'subExchangeDetails?': SubExchangeTargetingOptionDetailsSchema.describe('Sub-exchange details.'),
  'targetingOptionId?': type('string').describe(
    'Output only. A unique identifier for this targeting option. The tuple {`targeting_type`, `targeting_option_id`} will be unique.',
  ),
  'targetingType?': type
    .enumerated(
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
    )
    .describe('Output only. The type of this targeting option.'),
  'userRewardedContentDetails?': UserRewardedContentTargetingOptionDetailsSchema.describe(
    'User rewarded content details.',
  ),
  'videoPlayerSizeDetails?': VideoPlayerSizeTargetingOptionDetailsSchema.describe(
    'Video player size details.',
  ),
  'viewabilityDetails?': ViewabilityTargetingOptionDetailsSchema.describe(
    'Viewability resource details.',
  ),
}).describe('Represents a single targeting option, which is a targetable concept in DV360.')

export type TargetingOption = typeof TargetingOptionSchema.infer

export const ListTargetingOptionsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListTargetingOptions` method to retrieve the next page of results.',
  ),
  'targetingOptions?': type(TargetingOptionSchema)
    .array()
    .describe('The list of targeting options. This list will be absent if empty.'),
}).describe('Response message for ListTargetingOptions.')

export type ListTargetingOptionsResponse = typeof ListTargetingOptionsResponseSchema.infer

export const UserSchema = type({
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
}).describe('A single user in Display & Video 360.')

export type User = typeof UserSchema.infer

export const ListUsersResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListUsers` method to retrieve the next page of results. This token will be absent if there are no more results to return.',
  ),
  'users?': type(UserSchema)
    .array()
    .describe('The list of users. This list will be absent if empty.'),
})

export type ListUsersResponse = typeof ListUsersResponseSchema.infer

export const MastheadAdSchema = type({
  'autoplayVideoDuration?': type('string').describe(
    'The duration of time the video will autoplay.',
  ),
  'autoplayVideoStartMillisecond?': type('string').describe(
    'The amount of time in milliseconds after which the video will start to play.',
  ),
  'callToActionButtonLabel?': type('string').describe('The text on the call-to-action button.'),
  'callToActionFinalUrl?': type('string').describe(
    'The destination URL for the call-to-action button.',
  ),
  'callToActionTrackingUrl?': type('string').describe(
    'The tracking URL for the call-to-action button.',
  ),
  'companionYoutubeVideos?': type(YoutubeVideoDetailsSchema)
    .array()
    .describe(
      'The videos that appear next to the Masthead Ad on desktop. Can be no more than two.',
    ),
  'description?': type('string').describe('The description of the ad.'),
  'headline?': type('string').describe('The headline of the ad.'),
  'showChannelArt?': type('boolean').describe(
    'Whether to show a background or banner that appears at the top of a YouTube page.',
  ),
  'video?': YoutubeVideoDetailsSchema.describe('The YouTube video used by the ad.'),
  'videoAspectRatio?': type(
    "'VIDEO_ASPECT_RATIO_UNSPECIFIED' | 'VIDEO_ASPECT_RATIO_WIDESCREEN' | 'VIDEO_ASPECT_RATIO_FIXED_16_9'",
  ).describe('The aspect ratio of the autoplaying YouTube video on the Masthead.'),
}).describe('Details for a Masthead Ad.')

export type MastheadAd = typeof MastheadAdSchema.infer

export const NonSkippableAdSchema = type({
  'commonInStreamAttribute?': CommonInStreamAttributeSchema.describe('Common ad attributes.'),
  'customParameters?': type({ '[string]': 'string' }).describe(
    'The custom parameters to pass custom values to tracking URL template.',
  ),
}).describe('Details for a non-skippable ad.')

export type NonSkippableAd = typeof NonSkippableAdSchema.infer

export const VideoDiscoveryAdSchema = type({
  'description1?': type('string').describe('First text line for the ad.'),
  'description2?': type('string').describe('Second text line for the ad.'),
  'headline?': type('string').describe('The headline of ad.'),
  'thumbnail?': type(
    "'THUMBNAIL_UNSPECIFIED' | 'THUMBNAIL_DEFAULT' | 'THUMBNAIL_1' | 'THUMBNAIL_2' | 'THUMBNAIL_3'",
  ).describe('Thumbnail image used in the ad.'),
  'video?': YoutubeVideoDetailsSchema.describe('The YouTube video the ad promotes.'),
}).describe('Details for a video discovery ad.')

export type VideoDiscoveryAd = typeof VideoDiscoveryAdSchema.infer

export const VideoPerformanceAdSchema = type({
  'actionButtonLabels?': type('string[]').describe(
    'The list of text assets shown on the call-to-action button.',
  ),
  'companionBanners?': type(ImageAssetSchema)
    .array()
    .describe('The list of companion banners used by this ad.'),
  'customParameters?': type({ '[string]': 'string' }).describe(
    'The custom parameters to pass custom values to tracking URL template.',
  ),
  'descriptions?': type('string[]').describe(
    'The list of descriptions shown on the call-to-action banner.',
  ),
  'displayUrlBreadcrumb1?': type('string').describe(
    'The first piece after the domain in the display URL.',
  ),
  'displayUrlBreadcrumb2?': type('string').describe(
    'The second piece after the domain in the display URL.',
  ),
  'domain?': type('string').describe('The domain of the display URL.'),
  'finalUrl?': type('string').describe(
    'The URL address of the webpage that people reach after they click the ad.',
  ),
  'headlines?': type('string[]').describe(
    'The list of headlines shown on the call-to-action banner.',
  ),
  'longHeadlines?': type('string[]').describe(
    'The list of lone headlines shown on the call-to-action banner.',
  ),
  'trackingUrl?': type('string').describe(
    'The URL address loaded in the background for tracking purposes.',
  ),
  'videos?': type(YoutubeVideoDetailsSchema)
    .array()
    .describe('The list of YouTube video assets used by this ad.'),
}).describe('Details for a video performance ad.')

export type VideoPerformanceAd = typeof VideoPerformanceAdSchema.infer

export const YoutubeAdGroupAdSchema = type({
  'adGroupAdId?': type('string').describe('The unique ID of the ad. Assigned by the system.'),
  'adGroupId?': type('string').describe('The unique ID of the ad group that the ad belongs to.'),
  'adUrls?': type(AdUrlSchema).array().describe('List of URLs used by the ad.'),
  'advertiserId?': type('string').describe('The unique ID of the advertiser the ad belongs to.'),
  'audioAd?': AudioAdSchema.describe(
    'Details of an [audio ad](//support.google.com/displayvideo/answer/6274216) used for reach marketing objectives.',
  ),
  'bumperAd?': BumperAdSchema.describe(
    'Details of a [non-skippable short video ad](//support.google.com/displayvideo/answer/6274216), equal to or less than 6 seconds, used for reach.',
  ),
  'displayName?': type('string').describe(
    'The display name of the ad. Must be UTF-8 encoded with a maximum size of 255 bytes.',
  ),
  'displayVideoSourceAd?': DisplayVideoSourceAdSchema.describe(
    'Details of an ad sourced from a Display & Video 360 creative.',
  ),
  'entityStatus?': type(
    "'ENTITY_STATUS_UNSPECIFIED' | 'ENTITY_STATUS_ACTIVE' | 'ENTITY_STATUS_ARCHIVED' | 'ENTITY_STATUS_DRAFT' | 'ENTITY_STATUS_PAUSED' | 'ENTITY_STATUS_SCHEDULED_FOR_DELETION'",
  ).describe('The entity status of the ad.'),
  'inStreamAd?': InStreamAdSchema.describe(
    'Details of an [in-stream ad skippable after 5 seconds](//support.google.com/displayvideo/answer/6274216), used for brand awareness or reach marketing objectives.',
  ),
  'mastheadAd?': MastheadAdSchema.describe(
    'Details of an [ad served on the YouTube Home feed](//support.google.com/google-ads/answer/9709826).',
  ),
  'name?': type('string').describe('The resource name of the ad.'),
  'nonSkippableAd?': NonSkippableAdSchema.describe(
    'Details of a [non-skippable short in-stream video ad](//support.google.com/displayvideo/answer/6274216), between 6 and 15 seconds, used for reach marketing objectives.',
  ),
  'videoDiscoverAd?': VideoDiscoveryAdSchema.describe(
    'Details of an [ad promoting a video](//support.google.com/displayvideo/answer/6274216) that shows in places of discovery.',
  ),
  'videoPerformanceAd?': VideoPerformanceAdSchema.describe(
    'Details of an [ad used in a video action campaign](//support.google.com/google-ads/answer/10147229) to drive actions to the business, service or product.',
  ),
}).describe('A single ad associated with a YouTube ad group.')

export type YoutubeAdGroupAd = typeof YoutubeAdGroupAdSchema.infer

export const ListYoutubeAdGroupAdsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListYoutubeAdGroupAds` method to retrieve the next page of results.',
  ),
  'youtubeAdGroupAds?': type(YoutubeAdGroupAdSchema)
    .array()
    .describe('The list of ad group ads. This list will be absent if empty.'),
})

export type ListYoutubeAdGroupAdsResponse = typeof ListYoutubeAdGroupAdsResponseSchema.infer

export const ListYoutubeAdGroupAssignedTargetingOptionsResponseSchema = type({
  'assignedTargetingOptions?': type(AssignedTargetingOptionSchema)
    .array()
    .describe('The list of assigned targeting options. This list will be absent if empty.'),
  'nextPageToken?': type('string').describe(
    'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent ListYoutubeAdGroupAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
  ),
}).describe('Response message for ListYoutubeAdGroupAssignedTargetingOptions.')

export type ListYoutubeAdGroupAssignedTargetingOptionsResponse =
  typeof ListYoutubeAdGroupAssignedTargetingOptionsResponseSchema.infer

export const ProductMatchDimensionSchema = type({
  'customLabel?': CustomLabelSchema.describe(
    'The custom label to match all the products with the label.',
  ),
  'productOfferId?': type('string').describe(
    'The ID of the product offer to match with a product with the same offer ID.',
  ),
}).describe('A dimension used to match products.')

export type ProductMatchDimension = typeof ProductMatchDimensionSchema.infer

export const ProductFeedDataSchema = type({
  'isFeedDisabled?': type('boolean').describe(
    'Whether the product feed has opted-out of showing products.',
  ),
  'productMatchDimensions?': type(ProductMatchDimensionSchema)
    .array()
    .describe('A list of dimensions used to match products.'),
  'productMatchType?': type(
    "'PRODUCT_MATCH_TYPE_UNSPECIFIED' | 'PRODUCT_MATCH_TYPE_ALL_PRODUCTS' | 'PRODUCT_MATCH_TYPE_SPECIFIC_PRODUCTS' | 'PRODUCT_MATCH_TYPE_CUSTOM_LABEL'",
  ).describe('How products are selected by the product feed.'),
}).describe('The details of product feed.')

export type ProductFeedData = typeof ProductFeedDataSchema.infer

export const YoutubeAdGroupSchema = type({
  'adGroupFormat?': type(
    "'YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_UNSPECIFIED' | 'YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_IN_STREAM' | 'YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_VIDEO_DISCOVERY' | 'YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_BUMPER' | 'YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_NON_SKIPPABLE_IN_STREAM' | 'YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_AUDIO' | 'YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_ACTION' | 'YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_REACH' | 'YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_MASTHEAD'",
  ).describe('The format of the ads in the ad group.'),
  'adGroupId?': type('string').describe('The unique ID of the ad group. Assigned by the system.'),
  'advertiserId?': type('string').describe(
    'The unique ID of the advertiser the ad group belongs to.',
  ),
  'biddingStrategy?': YoutubeAndPartnersBiddingStrategySchema.describe(
    'The bidding strategy used by the ad group.',
  ),
  'displayName?': type('string').describe(
    'The display name of the ad group. Must be UTF-8 encoded with a maximum size of 255 bytes.',
  ),
  'entityStatus?': type(
    "'ENTITY_STATUS_UNSPECIFIED' | 'ENTITY_STATUS_ACTIVE' | 'ENTITY_STATUS_ARCHIVED' | 'ENTITY_STATUS_DRAFT' | 'ENTITY_STATUS_PAUSED' | 'ENTITY_STATUS_SCHEDULED_FOR_DELETION'",
  ).describe(
    "Controls whether or not the ad group can spend its budget and bid on inventory. If the ad group's parent line item is not active, the ad group can't spend its budget even if its own status is `ENTITY_STATUS_ACTIVE`.",
  ),
  'lineItemId?': type('string').describe(
    'The unique ID of the line item that the ad group belongs to.',
  ),
  'name?': type('string').describe('The resource name of the ad group.'),
  'productFeedData?': ProductFeedDataSchema.describe(
    'The settings of the product feed in this ad group.',
  ),
  'targetingExpansion?': TargetingExpansionConfigSchema.describe(
    'The [targeting expansion](https://support.google.com/displayvideo/answer/10191558) settings of the ad group. This config is only applicable when eligible audience list targeting is assigned to the ad group.',
  ),
  'youtubeAdIds?': type('string[]').describe(
    'The IDs of the youtube_ad_group_ad resources associated with the ad group.',
  ),
}).describe('A single YouTube ad group associated with a YouTube and Partners line item.')

export type YoutubeAdGroup = typeof YoutubeAdGroupSchema.infer

export const ListYoutubeAdGroupsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListYoutubeAdGroups` method to retrieve the next page of results.',
  ),
  'youtubeAdGroups?': type(YoutubeAdGroupSchema)
    .array()
    .describe('The list of ad groups. This list will be absent if empty.'),
})

export type ListYoutubeAdGroupsResponse = typeof ListYoutubeAdGroupsResponseSchema.infer

export const LookupInvoiceCurrencyResponseSchema = type({
  'currencyCode?': type('string').describe('Currency used by the advertiser in ISO 4217 format.'),
})

export type LookupInvoiceCurrencyResponse = typeof LookupInvoiceCurrencyResponseSchema.infer

export const OperationSchema = type({
  'done?': type('boolean').describe(
    'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
  ),
  'error?': StatusSchema.describe(
    'The error result of the operation in case of failure or cancellation.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
  ),
  'name?': type('string').describe(
    'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
  ),
  'response?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
  ),
}).describe(
  'This resource represents a long-running operation that is the result of a network API call.',
)

export type Operation = typeof OperationSchema.infer

export const PoiSearchTermsSchema = type({
  'poiQuery?': type('string').describe(
    'The search query for the desired POI name, street address, or coordinate of the desired POI. The query can be a prefix, e.g. "Times squar", "40.7505045,-73.99562", "315 W 44th St", etc.',
  ),
}).describe('Search terms for POI targeting options.')

export type PoiSearchTerms = typeof PoiSearchTermsSchema.infer

export const ReplaceNegativeKeywordsRequestSchema = type({
  'newNegativeKeywords?': type(NegativeKeywordSchema)
    .array()
    .describe(
      'The negative keywords that will replace the existing keywords in the negative keyword list, specified as a list of NegativeKeywords.',
    ),
}).describe('Request message for NegativeKeywordService.ReplaceNegativeKeywords.')

export type ReplaceNegativeKeywordsRequest = typeof ReplaceNegativeKeywordsRequestSchema.infer

export const ReplaceNegativeKeywordsResponseSchema = type({
  'negativeKeywords?': type(NegativeKeywordSchema)
    .array()
    .describe('The full list of negative keywords now present in the negative keyword list.'),
}).describe('Response message for NegativeKeywordService.ReplaceNegativeKeywords.')

export type ReplaceNegativeKeywordsResponse = typeof ReplaceNegativeKeywordsResponseSchema.infer

export const ReplaceSitesRequestSchema = type({
  'advertiserId?': type('string').describe(
    'The ID of the advertiser that owns the parent channel.',
  ),
  'newSites?': type(SiteSchema)
    .array()
    .describe(
      'The sites that will replace the existing sites assigned to the channel, specified as a list of Sites.',
    ),
  'partnerId?': type('string').describe('The ID of the partner that owns the parent channel.'),
}).describe('Request message for SiteService.ReplaceSites.')

export type ReplaceSitesRequest = typeof ReplaceSitesRequestSchema.infer

export const ReplaceSitesResponseSchema = type({
  'sites?': type(SiteSchema).array().describe('The list of sites in the channel after replacing.'),
}).describe('Response message for SiteService.ReplaceSites.')

export type ReplaceSitesResponse = typeof ReplaceSitesResponseSchema.infer

export const SdfDownloadTaskSchema = type({
  'resourceName?': type('string').describe(
    'A resource name to be used in media.download to Download the prepared files. Resource names have the format `download/sdfdownloadtasks/media/{media_id}`. `media_id` will be made available by the long running operation service once the task status is done.',
  ),
}).describe('Type for the response returned by [SdfDownloadTaskService.CreateSdfDownloadTask].')

export type SdfDownloadTask = typeof SdfDownloadTaskSchema.infer

export const SdfDownloadTaskMetadataSchema = type({
  'createTime?': type('string').describe('The time when the operation was created.'),
  'endTime?': type('string').describe('The time when execution was completed.'),
  'version?': type(
    "'SDF_VERSION_UNSPECIFIED' | 'SDF_VERSION_3_1' | 'SDF_VERSION_4' | 'SDF_VERSION_4_1' | 'SDF_VERSION_4_2' | 'SDF_VERSION_5' | 'SDF_VERSION_5_1' | 'SDF_VERSION_5_2' | 'SDF_VERSION_5_3' | 'SDF_VERSION_5_4' | 'SDF_VERSION_5_5'",
  ).describe('The SDF version used to execute this download task.'),
}).describe('Type for the metadata returned by [SdfDownloadTaskService.CreateSdfDownloadTask].')

export type SdfDownloadTaskMetadata = typeof SdfDownloadTaskMetadataSchema.infer

export const SearchTargetingOptionsRequestSchema = type({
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
}).describe('Request message for SearchTargetingOptions.')

export type SearchTargetingOptionsRequest = typeof SearchTargetingOptionsRequestSchema.infer

export const SearchTargetingOptionsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `SearchTargetingOptions` method to retrieve the next page of results.',
  ),
  'targetingOptions?': type(TargetingOptionSchema)
    .array()
    .describe(
      'The list of targeting options that match the search criteria. This list will be absent if empty.',
    ),
}).describe('Response message for SearchTargetingOptions.')

export type SearchTargetingOptionsResponse = typeof SearchTargetingOptionsResponseSchema.infer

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
        'https://www.googleapis.com/auth/display-video':
          'Create, see, edit, and permanently delete your Display & Video 360 entities and reports',
        'https://www.googleapis.com/auth/display-video-mediaplanning':
          'Create, see, and edit Display & Video 360 Campaign entities and see billing invoices',
        'https://www.googleapis.com/auth/display-video-user-management':
          'Private Service: https://www.googleapis.com/auth/display-video-user-management',
        'https://www.googleapis.com/auth/doubleclickbidmanager':
          'View and manage your reports in DoubleClick Bid Manager',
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
        'https://www.googleapis.com/auth/display-video':
          'Create, see, edit, and permanently delete your Display & Video 360 entities and reports',
        'https://www.googleapis.com/auth/display-video-mediaplanning':
          'Create, see, and edit Display & Video 360 Campaign entities and see billing invoices',
        'https://www.googleapis.com/auth/display-video-user-management':
          'Private Service: https://www.googleapis.com/auth/display-video-user-management',
        'https://www.googleapis.com/auth/doubleclickbidmanager':
          'View and manage your reports in DoubleClick Bid Manager',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getDownloadResourceNameHandler = defineHandler({
  param: { '~standard': type({ resourceName: 'string' })['~standard'] },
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
  response: { '~standard': GoogleBytestreamMediaSchema['~standard'] },
})

export const postMediaResourceNameHandler = defineHandler({
  param: { '~standard': type({ resourceName: 'string' })['~standard'] },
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
  response: { '~standard': GoogleBytestreamMediaSchema['~standard'] },
})

export const getV2AdvertisersHandler = defineHandler({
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
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'partnerId?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAdvertisersResponseSchema['~standard'] },
})

export const postV2AdvertisersHandler = defineHandler({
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

export const getV2AdvertisersAdvertiserIdHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string' })['~standard'] },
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

export const deleteV2AdvertisersAdvertiserIdHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string' })['~standard'] },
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
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchV2AdvertisersAdvertiserIdHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string' })['~standard'] },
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
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': AdvertiserSchema['~standard'] },
  response: { '~standard': AdvertiserSchema['~standard'] },
})

export const postV2AdvertisersAdvertiserIdAssetsHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string' })['~standard'] },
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
  response: { '~standard': CreateAssetResponseSchema['~standard'] },
})

export const getV2AdvertisersAdvertiserIdCampaignsHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string' })['~standard'] },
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
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListCampaignsResponseSchema['~standard'] },
})

export const postV2AdvertisersAdvertiserIdCampaignsHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string' })['~standard'] },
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

export const getV2AdvertisersAdvertiserIdCampaignsCampaignIdHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string', campaignId: 'string' })['~standard'] },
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

export const deleteV2AdvertisersAdvertiserIdCampaignsCampaignIdHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string', campaignId: 'string' })['~standard'] },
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
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchV2AdvertisersAdvertiserIdCampaignsCampaignIdHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string', campaignId: 'string' })['~standard'] },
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
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': CampaignSchema['~standard'] },
  response: { '~standard': CampaignSchema['~standard'] },
})

export const getV2AdvertisersAdvertiserIdCampaignsCampaignIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler =
  defineHandler({
    param: {
      '~standard': type({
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
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      })['~standard'],
    },
    response: { '~standard': ListCampaignAssignedTargetingOptionsResponseSchema['~standard'] },
  })

export const getV2AdvertisersAdvertiserIdCampaignsCampaignIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler =
  defineHandler({
    param: {
      '~standard': type({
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
    response: { '~standard': AssignedTargetingOptionSchema['~standard'] },
  })

export const getV2AdvertisersAdvertiserIdCampaignsCampaignIdListAssignedTargetingOptionsHandler =
  defineHandler({
    param: { '~standard': type({ advertiserId: 'string', campaignId: 'string' })['~standard'] },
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
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      })['~standard'],
    },
    response: { '~standard': BulkListCampaignAssignedTargetingOptionsResponseSchema['~standard'] },
  })

export const getV2AdvertisersAdvertiserIdChannelsHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string' })['~standard'] },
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
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'partnerId?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListChannelsResponseSchema['~standard'] },
})

export const postV2AdvertisersAdvertiserIdChannelsHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string' })['~standard'] },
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
      'partnerId?': 'string',
    })['~standard'],
  },
  json: { '~standard': ChannelSchema['~standard'] },
  response: { '~standard': ChannelSchema['~standard'] },
})

export const patchV2AdvertisersAdvertiserIdChannelsChannelIdHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string', channelId: 'string' })['~standard'] },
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
      'partnerId?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': ChannelSchema['~standard'] },
  response: { '~standard': ChannelSchema['~standard'] },
})

export const getV2AdvertisersAdvertiserIdChannelsChannelIdSitesHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string', channelId: 'string' })['~standard'] },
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
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'partnerId?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListSitesResponseSchema['~standard'] },
})

export const deleteV2AdvertisersAdvertiserIdChannelsChannelIdSitesUrlOrAppIdHandler = defineHandler(
  {
    param: {
      '~standard': type({ advertiserId: 'string', channelId: 'string', urlOrAppId: 'string' })[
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
        'partnerId?': 'string',
      })['~standard'],
    },
    response: { '~standard': EmptySchema['~standard'] },
  },
)

export const postV2AdvertisersAdvertiserIdChannelsChannelIdSitesBulkEditHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string', channelId: 'string' })['~standard'] },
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
  json: { '~standard': BulkEditSitesRequestSchema['~standard'] },
  response: { '~standard': BulkEditSitesResponseSchema['~standard'] },
})

export const postV2AdvertisersAdvertiserIdChannelsChannelIdSitesReplaceHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string', channelId: 'string' })['~standard'] },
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
  json: { '~standard': ReplaceSitesRequestSchema['~standard'] },
  response: { '~standard': ReplaceSitesResponseSchema['~standard'] },
})

export const getV2AdvertisersAdvertiserIdCreativesHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string' })['~standard'] },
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
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListCreativesResponseSchema['~standard'] },
})

export const postV2AdvertisersAdvertiserIdCreativesHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string' })['~standard'] },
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

export const getV2AdvertisersAdvertiserIdCreativesCreativeIdHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string', creativeId: 'string' })['~standard'] },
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

export const deleteV2AdvertisersAdvertiserIdCreativesCreativeIdHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string', creativeId: 'string' })['~standard'] },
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
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchV2AdvertisersAdvertiserIdCreativesCreativeIdHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string', creativeId: 'string' })['~standard'] },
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
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': CreativeSchema['~standard'] },
  response: { '~standard': CreativeSchema['~standard'] },
})

export const getV2AdvertisersAdvertiserIdInsertionOrdersHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string' })['~standard'] },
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
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListInsertionOrdersResponseSchema['~standard'] },
})

export const postV2AdvertisersAdvertiserIdInsertionOrdersHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string' })['~standard'] },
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
  json: { '~standard': InsertionOrderSchema['~standard'] },
  response: { '~standard': InsertionOrderSchema['~standard'] },
})

export const getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string', insertionOrderId: 'string' })['~standard'] },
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
  response: { '~standard': InsertionOrderSchema['~standard'] },
})

export const deleteV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string', insertionOrderId: 'string' })['~standard'] },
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
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string', insertionOrderId: 'string' })['~standard'] },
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
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': InsertionOrderSchema['~standard'] },
  response: { '~standard': InsertionOrderSchema['~standard'] },
})

export const getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler =
  defineHandler({
    param: {
      '~standard': type({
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
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      })['~standard'],
    },
    response: {
      '~standard': ListInsertionOrderAssignedTargetingOptionsResponseSchema['~standard'],
    },
  })

export const postV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler =
  defineHandler({
    param: {
      '~standard': type({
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
    json: { '~standard': AssignedTargetingOptionSchema['~standard'] },
    response: { '~standard': AssignedTargetingOptionSchema['~standard'] },
  })

export const getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler =
  defineHandler({
    param: {
      '~standard': type({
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
    response: { '~standard': AssignedTargetingOptionSchema['~standard'] },
  })

export const deleteV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler =
  defineHandler({
    param: {
      '~standard': type({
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
    response: { '~standard': EmptySchema['~standard'] },
  })

export const getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdListAssignedTargetingOptionsHandler =
  defineHandler({
    param: {
      '~standard': type({ advertiserId: 'string', insertionOrderId: 'string' })['~standard'],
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
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      })['~standard'],
    },
    response: {
      '~standard': BulkListInsertionOrderAssignedTargetingOptionsResponseSchema['~standard'],
    },
  })

export const getV2AdvertisersAdvertiserIdInvoicesHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string' })['~standard'] },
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
      'issueMonth?': 'string',
      'loiSapinInvoiceType?':
        "'LOI_SAPIN_INVOICE_TYPE_UNSPECIFIED' | 'LOI_SAPIN_INVOICE_TYPE_MEDIA' | 'LOI_SAPIN_INVOICE_TYPE_PLATFORM'",
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListInvoicesResponseSchema['~standard'] },
})

export const getV2AdvertisersAdvertiserIdInvoicesLookupInvoiceCurrencyHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string' })['~standard'] },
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
      'invoiceMonth?': 'string',
    })['~standard'],
  },
  response: { '~standard': LookupInvoiceCurrencyResponseSchema['~standard'] },
})

export const getV2AdvertisersAdvertiserIdLineItemsHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string' })['~standard'] },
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
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListLineItemsResponseSchema['~standard'] },
})

export const postV2AdvertisersAdvertiserIdLineItemsHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string' })['~standard'] },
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
  json: { '~standard': LineItemSchema['~standard'] },
  response: { '~standard': LineItemSchema['~standard'] },
})

export const getV2AdvertisersAdvertiserIdLineItemsLineItemIdHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string', lineItemId: 'string' })['~standard'] },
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
  response: { '~standard': LineItemSchema['~standard'] },
})

export const deleteV2AdvertisersAdvertiserIdLineItemsLineItemIdHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string', lineItemId: 'string' })['~standard'] },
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
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchV2AdvertisersAdvertiserIdLineItemsLineItemIdHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string', lineItemId: 'string' })['~standard'] },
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
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': LineItemSchema['~standard'] },
  response: { '~standard': LineItemSchema['~standard'] },
})

export const getV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler =
  defineHandler({
    param: {
      '~standard': type({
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
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      })['~standard'],
    },
    response: { '~standard': ListLineItemAssignedTargetingOptionsResponseSchema['~standard'] },
  })

export const postV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler =
  defineHandler({
    param: {
      '~standard': type({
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
    json: { '~standard': AssignedTargetingOptionSchema['~standard'] },
    response: { '~standard': AssignedTargetingOptionSchema['~standard'] },
  })

export const getV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler =
  defineHandler({
    param: {
      '~standard': type({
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
    response: { '~standard': AssignedTargetingOptionSchema['~standard'] },
  })

export const deleteV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler =
  defineHandler({
    param: {
      '~standard': type({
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
    response: { '~standard': EmptySchema['~standard'] },
  })

export const postV2AdvertisersAdvertiserIdLineItemsLineItemIdDuplicateHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string', lineItemId: 'string' })['~standard'] },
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
  json: { '~standard': DuplicateLineItemRequestSchema['~standard'] },
  response: { '~standard': DuplicateLineItemResponseSchema['~standard'] },
})

export const postV2AdvertisersAdvertiserIdLineItemsBulkEditAssignedTargetingOptionsHandler =
  defineHandler({
    param: { '~standard': type({ advertiserId: 'string' })['~standard'] },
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
    json: { '~standard': BulkEditAssignedTargetingOptionsRequestSchema['~standard'] },
    response: { '~standard': BulkEditAssignedTargetingOptionsResponseSchema['~standard'] },
  })

export const getV2AdvertisersAdvertiserIdLineItemsBulkListAssignedTargetingOptionsHandler =
  defineHandler({
    param: { '~standard': type({ advertiserId: 'string' })['~standard'] },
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
        'filter?': 'string',
        'lineItemIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'orderBy?': 'string',
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      })['~standard'],
    },
    response: { '~standard': BulkListAssignedTargetingOptionsResponseSchema['~standard'] },
  })

export const postV2AdvertisersAdvertiserIdLineItemsBulkUpdateHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string' })['~standard'] },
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
  json: { '~standard': BulkUpdateLineItemsRequestSchema['~standard'] },
  response: { '~standard': BulkUpdateLineItemsResponseSchema['~standard'] },
})

export const postV2AdvertisersAdvertiserIdLineItemsGenerateDefaultHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string' })['~standard'] },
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
  json: { '~standard': GenerateDefaultLineItemRequestSchema['~standard'] },
  response: { '~standard': LineItemSchema['~standard'] },
})

export const getV2AdvertisersAdvertiserIdLocationListsHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string' })['~standard'] },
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
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListLocationListsResponseSchema['~standard'] },
})

export const postV2AdvertisersAdvertiserIdLocationListsHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string' })['~standard'] },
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
  json: { '~standard': LocationListSchema['~standard'] },
  response: { '~standard': LocationListSchema['~standard'] },
})

export const patchV2AdvertisersAdvertiserIdLocationListsLocationListIdHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string', locationListId: 'string' })['~standard'] },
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
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': LocationListSchema['~standard'] },
  response: { '~standard': LocationListSchema['~standard'] },
})

export const getV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsHandler =
  defineHandler({
    param: { '~standard': type({ advertiserId: 'string', locationListId: 'string' })['~standard'] },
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
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      })['~standard'],
    },
    response: { '~standard': ListAssignedLocationsResponseSchema['~standard'] },
  })

export const postV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsHandler =
  defineHandler({
    param: { '~standard': type({ advertiserId: 'string', locationListId: 'string' })['~standard'] },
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
    json: { '~standard': AssignedLocationSchema['~standard'] },
    response: { '~standard': AssignedLocationSchema['~standard'] },
  })

export const deleteV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsAssignedLocationIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        advertiserId: 'string',
        locationListId: 'string',
        assignedLocationId: 'string',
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
    response: { '~standard': EmptySchema['~standard'] },
  })

export const postV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsBulkEditHandler =
  defineHandler({
    param: { '~standard': type({ advertiserId: 'string', locationListId: 'string' })['~standard'] },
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
    json: { '~standard': BulkEditAssignedLocationsRequestSchema['~standard'] },
    response: { '~standard': BulkEditAssignedLocationsResponseSchema['~standard'] },
  })

export const getV2AdvertisersAdvertiserIdManualTriggersHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string' })['~standard'] },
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
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListManualTriggersResponseSchema['~standard'] },
})

export const postV2AdvertisersAdvertiserIdManualTriggersHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string' })['~standard'] },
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
  json: { '~standard': ManualTriggerSchema['~standard'] },
  response: { '~standard': ManualTriggerSchema['~standard'] },
})

export const getV2AdvertisersAdvertiserIdManualTriggersTriggerIdHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string', triggerId: 'string' })['~standard'] },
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
  response: { '~standard': ManualTriggerSchema['~standard'] },
})

export const patchV2AdvertisersAdvertiserIdManualTriggersTriggerIdHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string', triggerId: 'string' })['~standard'] },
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
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': ManualTriggerSchema['~standard'] },
  response: { '~standard': ManualTriggerSchema['~standard'] },
})

export const postV2AdvertisersAdvertiserIdManualTriggersTriggerIdActivateHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string', triggerId: 'string' })['~standard'] },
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
  json: { '~standard': ActivateManualTriggerRequestSchema['~standard'] },
  response: { '~standard': ManualTriggerSchema['~standard'] },
})

export const postV2AdvertisersAdvertiserIdManualTriggersTriggerIdDeactivateHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string', triggerId: 'string' })['~standard'] },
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
  json: { '~standard': DeactivateManualTriggerRequestSchema['~standard'] },
  response: { '~standard': ManualTriggerSchema['~standard'] },
})

export const getV2AdvertisersAdvertiserIdNegativeKeywordListsHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string' })['~standard'] },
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListNegativeKeywordListsResponseSchema['~standard'] },
})

export const postV2AdvertisersAdvertiserIdNegativeKeywordListsHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string' })['~standard'] },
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
  json: { '~standard': NegativeKeywordListSchema['~standard'] },
  response: { '~standard': NegativeKeywordListSchema['~standard'] },
})

export const patchV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdHandler =
  defineHandler({
    param: {
      '~standard': type({ advertiserId: 'string', negativeKeywordListId: 'string' })['~standard'],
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
        'updateMask?': 'string',
      })['~standard'],
    },
    json: { '~standard': NegativeKeywordListSchema['~standard'] },
    response: { '~standard': NegativeKeywordListSchema['~standard'] },
  })

export const getV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsHandler =
  defineHandler({
    param: {
      '~standard': type({ advertiserId: 'string', negativeKeywordListId: 'string' })['~standard'],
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
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      })['~standard'],
    },
    response: { '~standard': ListNegativeKeywordsResponseSchema['~standard'] },
  })

export const deleteV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsKeywordValueHandler =
  defineHandler({
    param: {
      '~standard': type({
        advertiserId: 'string',
        negativeKeywordListId: 'string',
        keywordValue: 'string',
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
    response: { '~standard': EmptySchema['~standard'] },
  })

export const postV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsBulkEditHandler =
  defineHandler({
    param: {
      '~standard': type({ advertiserId: 'string', negativeKeywordListId: 'string' })['~standard'],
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
    json: { '~standard': BulkEditNegativeKeywordsRequestSchema['~standard'] },
    response: { '~standard': BulkEditNegativeKeywordsResponseSchema['~standard'] },
  })

export const postV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsReplaceHandler =
  defineHandler({
    param: {
      '~standard': type({ advertiserId: 'string', negativeKeywordListId: 'string' })['~standard'],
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
    json: { '~standard': ReplaceNegativeKeywordsRequestSchema['~standard'] },
    response: { '~standard': ReplaceNegativeKeywordsResponseSchema['~standard'] },
  })

export const getV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler =
  defineHandler({
    param: {
      '~standard': type({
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
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      })['~standard'],
    },
    response: { '~standard': ListAdvertiserAssignedTargetingOptionsResponseSchema['~standard'] },
  })

export const postV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler =
  defineHandler({
    param: {
      '~standard': type({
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
    json: { '~standard': AssignedTargetingOptionSchema['~standard'] },
    response: { '~standard': AssignedTargetingOptionSchema['~standard'] },
  })

export const getV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler =
  defineHandler({
    param: {
      '~standard': type({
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
    response: { '~standard': AssignedTargetingOptionSchema['~standard'] },
  })

export const deleteV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler =
  defineHandler({
    param: {
      '~standard': type({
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
    response: { '~standard': EmptySchema['~standard'] },
  })

export const getV2AdvertisersAdvertiserIdYoutubeAdGroupAdsHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string' })['~standard'] },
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
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListYoutubeAdGroupAdsResponseSchema['~standard'] },
})

export const getV2AdvertisersAdvertiserIdYoutubeAdGroupAdsYoutubeAdGroupAdIdHandler = defineHandler(
  {
    param: {
      '~standard': type({ advertiserId: 'string', youtubeAdGroupAdId: 'string' })['~standard'],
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
    response: { '~standard': YoutubeAdGroupAdSchema['~standard'] },
  },
)

export const getV2AdvertisersAdvertiserIdYoutubeAdGroupsHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string' })['~standard'] },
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
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListYoutubeAdGroupsResponseSchema['~standard'] },
})

export const getV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string', youtubeAdGroupId: 'string' })['~standard'] },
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
  response: { '~standard': YoutubeAdGroupSchema['~standard'] },
})

export const getV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler =
  defineHandler({
    param: {
      '~standard': type({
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
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      })['~standard'],
    },
    response: {
      '~standard': ListYoutubeAdGroupAssignedTargetingOptionsResponseSchema['~standard'],
    },
  })

export const getV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler =
  defineHandler({
    param: {
      '~standard': type({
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
    response: { '~standard': AssignedTargetingOptionSchema['~standard'] },
  })

export const getV2AdvertisersAdvertiserIdYoutubeAdGroupsBulkListAdGroupAssignedTargetingOptionsHandler =
  defineHandler({
    param: { '~standard': type({ advertiserId: 'string' })['~standard'] },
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
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
        'youtubeAdGroupIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      })['~standard'],
    },
    response: { '~standard': BulkListAdGroupAssignedTargetingOptionsResponseSchema['~standard'] },
  })

export const getV2AdvertisersAdvertiserIdAuditHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string' })['~standard'] },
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
      'readMask?': 'string',
    })['~standard'],
  },
  response: { '~standard': AuditAdvertiserResponseSchema['~standard'] },
})

export const postV2AdvertisersAdvertiserIdEditAssignedTargetingOptionsHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string' })['~standard'] },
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
  json: { '~standard': BulkEditAdvertiserAssignedTargetingOptionsRequestSchema['~standard'] },
  response: { '~standard': BulkEditAdvertiserAssignedTargetingOptionsResponseSchema['~standard'] },
})

export const getV2AdvertisersAdvertiserIdListAssignedTargetingOptionsHandler = defineHandler({
  param: { '~standard': type({ advertiserId: 'string' })['~standard'] },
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
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': BulkListAdvertiserAssignedTargetingOptionsResponseSchema['~standard'] },
})

export const getV2CombinedAudiencesHandler = defineHandler({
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
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'partnerId?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListCombinedAudiencesResponseSchema['~standard'] },
})

export const getV2CombinedAudiencesCombinedAudienceIdHandler = defineHandler({
  param: { '~standard': type({ combinedAudienceId: 'string' })['~standard'] },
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
      'partnerId?': 'string',
    })['~standard'],
  },
  response: { '~standard': CombinedAudienceSchema['~standard'] },
})

export const getV2CustomBiddingAlgorithmsHandler = defineHandler({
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
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'partnerId?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListCustomBiddingAlgorithmsResponseSchema['~standard'] },
})

export const postV2CustomBiddingAlgorithmsHandler = defineHandler({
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
  json: { '~standard': CustomBiddingAlgorithmSchema['~standard'] },
  response: { '~standard': CustomBiddingAlgorithmSchema['~standard'] },
})

export const getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdHandler = defineHandler({
  param: { '~standard': type({ customBiddingAlgorithmId: 'string' })['~standard'] },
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
      'partnerId?': 'string',
    })['~standard'],
  },
  response: { '~standard': CustomBiddingAlgorithmSchema['~standard'] },
})

export const patchV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdHandler = defineHandler({
  param: { '~standard': type({ customBiddingAlgorithmId: 'string' })['~standard'] },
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
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': CustomBiddingAlgorithmSchema['~standard'] },
  response: { '~standard': CustomBiddingAlgorithmSchema['~standard'] },
})

export const getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScriptsHandler = defineHandler({
  param: { '~standard': type({ customBiddingAlgorithmId: 'string' })['~standard'] },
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
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'partnerId?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListCustomBiddingScriptsResponseSchema['~standard'] },
})

export const postV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScriptsHandler = defineHandler({
  param: { '~standard': type({ customBiddingAlgorithmId: 'string' })['~standard'] },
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
      'partnerId?': 'string',
    })['~standard'],
  },
  json: { '~standard': CustomBiddingScriptSchema['~standard'] },
  response: { '~standard': CustomBiddingScriptSchema['~standard'] },
})

export const getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScriptsCustomBiddingScriptIdHandler =
  defineHandler({
    param: {
      '~standard': type({ customBiddingAlgorithmId: 'string', customBiddingScriptId: 'string' })[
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
        'advertiserId?': 'string',
        'partnerId?': 'string',
      })['~standard'],
    },
    response: { '~standard': CustomBiddingScriptSchema['~standard'] },
  })

export const getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdUploadScriptHandler =
  defineHandler({
    param: { '~standard': type({ customBiddingAlgorithmId: 'string' })['~standard'] },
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
        'partnerId?': 'string',
      })['~standard'],
    },
    response: { '~standard': CustomBiddingScriptRefSchema['~standard'] },
  })

export const getV2CustomListsHandler = defineHandler({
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
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListCustomListsResponseSchema['~standard'] },
})

export const getV2CustomListsCustomListIdHandler = defineHandler({
  param: { '~standard': type({ customListId: 'string' })['~standard'] },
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
    })['~standard'],
  },
  response: { '~standard': CustomListSchema['~standard'] },
})

export const getV2FirstAndThirdPartyAudiencesHandler = defineHandler({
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
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'partnerId?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListFirstAndThirdPartyAudiencesResponseSchema['~standard'] },
})

export const postV2FirstAndThirdPartyAudiencesHandler = defineHandler({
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
    })['~standard'],
  },
  json: { '~standard': FirstAndThirdPartyAudienceSchema['~standard'] },
  response: { '~standard': FirstAndThirdPartyAudienceSchema['~standard'] },
})

export const getV2FirstAndThirdPartyAudiencesFirstAndThirdPartyAudienceIdHandler = defineHandler({
  param: { '~standard': type({ firstAndThirdPartyAudienceId: 'string' })['~standard'] },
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
      'partnerId?': 'string',
    })['~standard'],
  },
  response: { '~standard': FirstAndThirdPartyAudienceSchema['~standard'] },
})

export const patchV2FirstAndThirdPartyAudiencesFirstAndThirdPartyAudienceIdHandler = defineHandler({
  param: { '~standard': type({ firstAndThirdPartyAudienceId: 'string' })['~standard'] },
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
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': FirstAndThirdPartyAudienceSchema['~standard'] },
  response: { '~standard': FirstAndThirdPartyAudienceSchema['~standard'] },
})

export const postV2FirstAndThirdPartyAudiencesFirstAndThirdPartyAudienceIdEditCustomerMatchMembersHandler =
  defineHandler({
    param: { '~standard': type({ firstAndThirdPartyAudienceId: 'string' })['~standard'] },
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
    json: { '~standard': EditCustomerMatchMembersRequestSchema['~standard'] },
    response: { '~standard': EditCustomerMatchMembersResponseSchema['~standard'] },
  })

export const getV2FloodlightGroupsFloodlightGroupIdHandler = defineHandler({
  param: { '~standard': type({ floodlightGroupId: 'string' })['~standard'] },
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
      'partnerId?': 'string',
    })['~standard'],
  },
  response: { '~standard': FloodlightGroupSchema['~standard'] },
})

export const getV2GoogleAudiencesHandler = defineHandler({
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
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'partnerId?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListGoogleAudiencesResponseSchema['~standard'] },
})

export const getV2GoogleAudiencesGoogleAudienceIdHandler = defineHandler({
  param: { '~standard': type({ googleAudienceId: 'string' })['~standard'] },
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
      'partnerId?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleAudienceSchema['~standard'] },
})

export const getV2GuaranteedOrdersHandler = defineHandler({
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
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'partnerId?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListGuaranteedOrdersResponseSchema['~standard'] },
})

export const postV2GuaranteedOrdersHandler = defineHandler({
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
      'partnerId?': 'string',
    })['~standard'],
  },
  json: { '~standard': GuaranteedOrderSchema['~standard'] },
  response: { '~standard': GuaranteedOrderSchema['~standard'] },
})

export const getV2GuaranteedOrdersGuaranteedOrderIdHandler = defineHandler({
  param: { '~standard': type({ guaranteedOrderId: 'string' })['~standard'] },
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
      'partnerId?': 'string',
    })['~standard'],
  },
  response: { '~standard': GuaranteedOrderSchema['~standard'] },
})

export const patchV2GuaranteedOrdersGuaranteedOrderIdHandler = defineHandler({
  param: { '~standard': type({ guaranteedOrderId: 'string' })['~standard'] },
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
      'partnerId?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': GuaranteedOrderSchema['~standard'] },
  response: { '~standard': GuaranteedOrderSchema['~standard'] },
})

export const postV2GuaranteedOrdersGuaranteedOrderIdEditGuaranteedOrderReadAccessorsHandler =
  defineHandler({
    param: { '~standard': type({ guaranteedOrderId: 'string' })['~standard'] },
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
    json: { '~standard': EditGuaranteedOrderReadAccessorsRequestSchema['~standard'] },
    response: { '~standard': EditGuaranteedOrderReadAccessorsResponseSchema['~standard'] },
  })

export const getV2InventorySourceGroupsHandler = defineHandler({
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
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'partnerId?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListInventorySourceGroupsResponseSchema['~standard'] },
})

export const postV2InventorySourceGroupsHandler = defineHandler({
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
      'partnerId?': 'string',
    })['~standard'],
  },
  json: { '~standard': InventorySourceGroupSchema['~standard'] },
  response: { '~standard': InventorySourceGroupSchema['~standard'] },
})

export const getV2InventorySourceGroupsInventorySourceGroupIdHandler = defineHandler({
  param: { '~standard': type({ inventorySourceGroupId: 'string' })['~standard'] },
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
      'partnerId?': 'string',
    })['~standard'],
  },
  response: { '~standard': InventorySourceGroupSchema['~standard'] },
})

export const deleteV2InventorySourceGroupsInventorySourceGroupIdHandler = defineHandler({
  param: { '~standard': type({ inventorySourceGroupId: 'string' })['~standard'] },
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
      'partnerId?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesHandler =
  defineHandler({
    param: { '~standard': type({ inventorySourceGroupId: 'string' })['~standard'] },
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
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
        'partnerId?': 'string',
      })['~standard'],
    },
    response: { '~standard': ListAssignedInventorySourcesResponseSchema['~standard'] },
  })

export const postV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesHandler =
  defineHandler({
    param: { '~standard': type({ inventorySourceGroupId: 'string' })['~standard'] },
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
        'partnerId?': 'string',
      })['~standard'],
    },
    json: { '~standard': AssignedInventorySourceSchema['~standard'] },
    response: { '~standard': AssignedInventorySourceSchema['~standard'] },
  })

export const deleteV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesAssignedInventorySourceIdHandler =
  defineHandler({
    param: {
      '~standard': type({ inventorySourceGroupId: 'string', assignedInventorySourceId: 'string' })[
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
        'advertiserId?': 'string',
        'partnerId?': 'string',
      })['~standard'],
    },
    response: { '~standard': EmptySchema['~standard'] },
  })

export const postV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesBulkEditHandler =
  defineHandler({
    param: { '~standard': type({ inventorySourceGroupId: 'string' })['~standard'] },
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
    json: { '~standard': BulkEditAssignedInventorySourcesRequestSchema['~standard'] },
    response: { '~standard': BulkEditAssignedInventorySourcesResponseSchema['~standard'] },
  })

export const getV2InventorySourcesHandler = defineHandler({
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
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'partnerId?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListInventorySourcesResponseSchema['~standard'] },
})

export const postV2InventorySourcesHandler = defineHandler({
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
      'partnerId?': 'string',
    })['~standard'],
  },
  json: { '~standard': InventorySourceSchema['~standard'] },
  response: { '~standard': InventorySourceSchema['~standard'] },
})

export const getV2InventorySourcesInventorySourceIdHandler = defineHandler({
  param: { '~standard': type({ inventorySourceId: 'string' })['~standard'] },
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
      'partnerId?': 'string',
    })['~standard'],
  },
  response: { '~standard': InventorySourceSchema['~standard'] },
})

export const patchV2InventorySourcesInventorySourceIdHandler = defineHandler({
  param: { '~standard': type({ inventorySourceId: 'string' })['~standard'] },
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
      'partnerId?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': InventorySourceSchema['~standard'] },
  response: { '~standard': InventorySourceSchema['~standard'] },
})

export const postV2InventorySourcesInventorySourceIdEditInventorySourceReadWriteAccessorsHandler =
  defineHandler({
    param: { '~standard': type({ inventorySourceId: 'string' })['~standard'] },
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
    json: { '~standard': EditInventorySourceReadWriteAccessorsRequestSchema['~standard'] },
    response: { '~standard': InventorySourceAccessorsSchema['~standard'] },
  })

export const getV2PartnersHandler = defineHandler({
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
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListPartnersResponseSchema['~standard'] },
})

export const getV2PartnersPartnerIdHandler = defineHandler({
  param: { '~standard': type({ partnerId: 'string' })['~standard'] },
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
  response: { '~standard': PartnerSchema['~standard'] },
})

export const getV2PartnersPartnerIdChannelsHandler = defineHandler({
  param: { '~standard': type({ partnerId: 'string' })['~standard'] },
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
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListChannelsResponseSchema['~standard'] },
})

export const postV2PartnersPartnerIdChannelsHandler = defineHandler({
  param: { '~standard': type({ partnerId: 'string' })['~standard'] },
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
    })['~standard'],
  },
  json: { '~standard': ChannelSchema['~standard'] },
  response: { '~standard': ChannelSchema['~standard'] },
})

export const patchV2PartnersPartnerIdChannelsChannelIdHandler = defineHandler({
  param: { '~standard': type({ partnerId: 'string', channelId: 'string' })['~standard'] },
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
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': ChannelSchema['~standard'] },
  response: { '~standard': ChannelSchema['~standard'] },
})

export const getV2PartnersPartnerIdChannelsChannelIdSitesHandler = defineHandler({
  param: { '~standard': type({ partnerId: 'string', channelId: 'string' })['~standard'] },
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
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListSitesResponseSchema['~standard'] },
})

export const deleteV2PartnersPartnerIdChannelsChannelIdSitesUrlOrAppIdHandler = defineHandler({
  param: {
    '~standard': type({ partnerId: 'string', channelId: 'string', urlOrAppId: 'string' })[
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
      'advertiserId?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postV2PartnersPartnerIdChannelsChannelIdSitesBulkEditHandler = defineHandler({
  param: { '~standard': type({ partnerId: 'string', channelId: 'string' })['~standard'] },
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
  json: { '~standard': BulkEditSitesRequestSchema['~standard'] },
  response: { '~standard': BulkEditSitesResponseSchema['~standard'] },
})

export const postV2PartnersPartnerIdChannelsChannelIdSitesReplaceHandler = defineHandler({
  param: { '~standard': type({ partnerId: 'string', channelId: 'string' })['~standard'] },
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
  json: { '~standard': ReplaceSitesRequestSchema['~standard'] },
  response: { '~standard': ReplaceSitesResponseSchema['~standard'] },
})

export const getV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler =
  defineHandler({
    param: {
      '~standard': type({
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
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      })['~standard'],
    },
    response: { '~standard': ListPartnerAssignedTargetingOptionsResponseSchema['~standard'] },
  })

export const postV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler =
  defineHandler({
    param: {
      '~standard': type({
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
    json: { '~standard': AssignedTargetingOptionSchema['~standard'] },
    response: { '~standard': AssignedTargetingOptionSchema['~standard'] },
  })

export const getV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler =
  defineHandler({
    param: {
      '~standard': type({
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
    response: { '~standard': AssignedTargetingOptionSchema['~standard'] },
  })

export const deleteV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler =
  defineHandler({
    param: {
      '~standard': type({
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
    response: { '~standard': EmptySchema['~standard'] },
  })

export const postV2PartnersPartnerIdEditAssignedTargetingOptionsHandler = defineHandler({
  param: { '~standard': type({ partnerId: 'string' })['~standard'] },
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
  json: { '~standard': BulkEditPartnerAssignedTargetingOptionsRequestSchema['~standard'] },
  response: { '~standard': BulkEditPartnerAssignedTargetingOptionsResponseSchema['~standard'] },
})

export const postV2SdfdownloadtasksHandler = defineHandler({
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
  json: { '~standard': CreateSdfDownloadTaskRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV2TargetingTypesTargetingTypeTargetingOptionsHandler = defineHandler({
  param: {
    '~standard': type({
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
      'advertiserId?': 'string',
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTargetingOptionsResponseSchema['~standard'] },
})

export const getV2TargetingTypesTargetingTypeTargetingOptionsTargetingOptionIdHandler =
  defineHandler({
    param: {
      '~standard': type({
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
        'advertiserId?': 'string',
      })['~standard'],
    },
    response: { '~standard': TargetingOptionSchema['~standard'] },
  })

export const postV2TargetingTypesTargetingTypeTargetingOptionsSearchHandler = defineHandler({
  param: {
    '~standard': type({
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
  json: { '~standard': SearchTargetingOptionsRequestSchema['~standard'] },
  response: { '~standard': SearchTargetingOptionsResponseSchema['~standard'] },
})

export const getV2UsersHandler = defineHandler({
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
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListUsersResponseSchema['~standard'] },
})

export const postV2UsersHandler = defineHandler({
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
  json: { '~standard': UserSchema['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const getV2UsersUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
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
  response: { '~standard': UserSchema['~standard'] },
})

export const deleteV2UsersUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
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
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchV2UsersUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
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
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': UserSchema['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const postV2UsersUserIdBulkEditAssignedUserRolesHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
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
  json: { '~standard': BulkEditAssignedUserRolesRequestSchema['~standard'] },
  response: { '~standard': BulkEditAssignedUserRolesResponseSchema['~standard'] },
})

export const getV2NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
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
  response: { '~standard': OperationSchema['~standard'] },
})
