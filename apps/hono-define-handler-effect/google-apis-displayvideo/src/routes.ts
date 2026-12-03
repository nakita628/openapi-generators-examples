import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const ActivateManualTriggerRequestSchema = Schema.Struct({}).annotate({
  description: 'Request message for ManualTriggerService.ActivateManualTrigger.',
})

export type ActivateManualTriggerRequest = Schema.Schema.Type<
  typeof ActivateManualTriggerRequestSchema
>

export const ActiveViewVideoViewabilityMetricConfigSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The display name of the custom metric.' }),
  ),
  minimumDuration: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'The minimum visible video duration required (in seconds) in order for an impression to be recorded. You must specify minimum_duration, minimum_quartile or both. If both are specified, an impression meets the metric criteria if either requirement is met (whichever happens first).',
    }),
  ),
  minimumQuartile: Schema.optionalKey(
    Schema.Literals([
      'VIDEO_DURATION_QUARTILE_UNSPECIFIED',
      'VIDEO_DURATION_QUARTILE_NONE',
      'VIDEO_DURATION_QUARTILE_FIRST',
      'VIDEO_DURATION_QUARTILE_SECOND',
      'VIDEO_DURATION_QUARTILE_THIRD',
      'VIDEO_DURATION_QUARTILE_FOURTH',
    ]).annotate({
      description:
        'The minimum visible video duration required, based on the video quartiles, in order for an impression to be recorded. You must specify minimum_duration, minimum_quartile or both. If both are specified, an impression meets the metric criteria if either requirement is met (whichever happens first).',
    }),
  ),
  minimumViewability: Schema.optionalKey(
    Schema.Literals([
      'VIEWABILITY_PERCENT_UNSPECIFIED',
      'VIEWABILITY_PERCENT_0',
      'VIEWABILITY_PERCENT_25',
      'VIEWABILITY_PERCENT_50',
      'VIEWABILITY_PERCENT_75',
      'VIEWABILITY_PERCENT_100',
    ]).annotate({
      description:
        "Required. The minimum percentage of the video ad's pixels visible on the screen in order for an impression to be recorded.",
    }),
  ),
  minimumVolume: Schema.optionalKey(
    Schema.Literals([
      'VIDEO_VOLUME_PERCENT_UNSPECIFIED',
      'VIDEO_VOLUME_PERCENT_0',
      'VIDEO_VOLUME_PERCENT_10',
    ]).annotate({
      description:
        "Required. The minimum percentage of the video ad's volume required in order for an impression to be recorded.",
    }),
  ),
}).annotate({ description: 'Configuration for custom Active View video viewability metrics.' })

export type ActiveViewVideoViewabilityMetricConfig = Schema.Schema.Type<
  typeof ActiveViewVideoViewabilityMetricConfigSchema
>

export const AdUrlSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals([
      'AD_URL_TYPE_UNSPECIFIED',
      'AD_URL_TYPE_BEACON_IMPRESSION',
      'AD_URL_TYPE_BEACON_EXPANDABLE_DCM_IMPRESSION',
      'AD_URL_TYPE_BEACON_CLICK',
      'AD_URL_TYPE_BEACON_SKIP',
    ]).annotate({ description: 'The type of the Ad URL.' }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'The URL string value.' })),
}).annotate({ description: 'Additional URLs related to the ad, including beacons.' })

export type AdUrl = Schema.Schema.Type<typeof AdUrlSchema>

export const AdlooxSchema = Schema.Struct({
  excludedAdlooxCategories: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'ADLOOX_UNSPECIFIED',
        'ADULT_CONTENT_HARD',
        'ADULT_CONTENT_SOFT',
        'ILLEGAL_CONTENT',
        'BORDERLINE_CONTENT',
        'DISCRIMINATORY_CONTENT',
        'VIOLENT_CONTENT_WEAPONS',
        'LOW_VIEWABILITY_DOMAINS',
        'FRAUD',
      ]),
    ).annotate({ description: "Adloox's brand safety settings." }),
  ),
}).annotate({ description: 'Details of Adloox settings.' })

export type Adloox = Schema.Schema.Type<typeof AdlooxSchema>

export const CmHybridConfigSchema = Schema.Struct({
  cmAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Immutable. Account ID of the CM360 Floodlight configuration linked with the DV360 advertiser.',
    }),
  ),
  cmFloodlightConfigId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Immutable. ID of the CM360 Floodlight configuration linked with the DV360 advertiser.',
    }),
  ),
  cmFloodlightLinkingAuthorized: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Required. Immutable. By setting this field to `true`, you, on behalf of your company, authorize the sharing of information from the given Floodlight configuration to this Display & Video 360 advertiser.',
    }),
  ),
  cmSyncableSiteIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of CM360 sites whose placements will be synced to DV360 as creatives. If absent or empty in CreateAdvertiser method, the system will automatically create a CM360 site. Removing sites from this list may cause DV360 creatives synced from CM360 to be deleted. At least one site must be specified.',
    }),
  ),
  dv360ToCmCostReportingEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether or not to report DV360 cost to CM360.' }),
  ),
  dv360ToCmDataSharingEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not to include DV360 data in CM360 data transfer reports.',
    }),
  ),
}).annotate({
  description:
    'Settings for advertisers that use both Campaign Manager 360 (CM360) and third-party ad servers.',
})

export type CmHybridConfig = Schema.Schema.Type<typeof CmHybridConfigSchema>

export const ThirdPartyOnlyConfigSchema = Schema.Struct({
  pixelOrderIdReportingEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether or not order ID reporting for pixels is enabled. This value cannot be changed once set to `true`.',
    }),
  ),
}).annotate({ description: 'Settings for advertisers that use third-party ad servers only.' })

export type ThirdPartyOnlyConfig = Schema.Schema.Type<typeof ThirdPartyOnlyConfigSchema>

export const AdvertiserAdServerConfigSchema = Schema.Struct({
  cmHybridConfig: Schema.optionalKey(
    CmHybridConfigSchema.annotate({
      description:
        'The configuration for advertisers that use both Campaign Manager 360 (CM360) and third-party ad servers.',
    }),
  ),
  thirdPartyOnlyConfig: Schema.optionalKey(
    ThirdPartyOnlyConfigSchema.annotate({
      description: 'The configuration for advertisers that use third-party ad servers only.',
    }),
  ),
}).annotate({ description: 'Ad server related settings of an advertiser.' })

export type AdvertiserAdServerConfig = Schema.Schema.Type<typeof AdvertiserAdServerConfigSchema>

export const AdvertiserBillingConfigSchema = Schema.Struct({
  billingProfileId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of a billing profile assigned to the advertiser. This field will default to the default billing profile ID of the advertiser's parent partner if a value is not provided.",
    }),
  ),
}).annotate({ description: 'Billing related settings of an advertiser.' })

export type AdvertiserBillingConfig = Schema.Schema.Type<typeof AdvertiserBillingConfigSchema>

export const AdvertiserCreativeConfigSchema = Schema.Struct({
  dynamicCreativeEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not the advertiser is enabled for dynamic creatives.',
    }),
  ),
  iasClientId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An ID for configuring campaign monitoring provided by Integral Ad Service (IAS). The DV360 system will append an IAS "Campaign Monitor" tag containing this ID to the creative tag.',
    }),
  ),
  obaComplianceDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether or not to use DV360's Online Behavioral Advertising (OBA) compliance. Warning: Changing OBA settings may cause the audit status of your creatives to be reset by some ad exchanges, making them ineligible to serve until they are re-approved.",
    }),
  ),
  videoCreativeDataSharingAuthorized: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "By setting this field to `true`, you, on behalf of your company, authorize Google to use video creatives associated with this Display & Video 360 advertiser to provide reporting and features related to the advertiser's television campaigns. Applicable only when the advertiser has a CM360 hybrid ad server configuration.",
    }),
  ),
}).annotate({ description: 'Creatives related settings of an advertiser.' })

export type AdvertiserCreativeConfig = Schema.Schema.Type<typeof AdvertiserCreativeConfigSchema>

export const SdfConfigSchema = Schema.Struct({
  adminEmail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An administrator email address to which the SDF processing status reports will be sent.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.Literals([
      'SDF_VERSION_UNSPECIFIED',
      'SDF_VERSION_3_1',
      'SDF_VERSION_4',
      'SDF_VERSION_4_1',
      'SDF_VERSION_4_2',
      'SDF_VERSION_5',
      'SDF_VERSION_5_1',
      'SDF_VERSION_5_2',
      'SDF_VERSION_5_3',
      'SDF_VERSION_5_4',
      'SDF_VERSION_5_5',
    ]).annotate({ description: 'Required. The version of SDF being used.' }),
  ),
}).annotate({ description: 'Structured Data File (SDF) related settings.' })

export type SdfConfig = Schema.Schema.Type<typeof SdfConfigSchema>

export const AdvertiserSdfConfigSchema = Schema.Struct({
  overridePartnerSdfConfig: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether or not this advertiser overrides the SDF configuration of its parent partner. By default, an advertiser inherits the SDF configuration from the parent partner. To override the partner configuration, set this field to `true` and provide the new configuration in sdfConfig.',
    }),
  ),
  sdfConfig: Schema.optionalKey(
    SdfConfigSchema.annotate({
      description:
        'The SDF configuration for the advertiser. * Required when overridePartnerSdfConfig is `true`. * Output only when overridePartnerSdfConfig is `false`.',
    }),
  ),
}).annotate({ description: 'Structured Data Files (SDF) settings of an advertiser.' })

export type AdvertiserSdfConfig = Schema.Schema.Type<typeof AdvertiserSdfConfigSchema>

export const AdvertiserDataAccessConfigSchema = Schema.Struct({
  sdfConfig: Schema.optionalKey(
    AdvertiserSdfConfigSchema.annotate({
      description:
        'Structured Data Files (SDF) settings for the advertiser. If not specified, the SDF settings of the parent partner are used.',
    }),
  ),
}).annotate({ description: 'Settings that control how advertiser related data may be accessed.' })

export type AdvertiserDataAccessConfig = Schema.Schema.Type<typeof AdvertiserDataAccessConfigSchema>

export const AdvertiserGeneralConfigSchema = Schema.Struct({
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. Immutable. Advertiser's currency in ISO 4217 format. Accepted codes and the currencies they represent are: Currency Code : Currency Name * `ARS` : Argentine Peso * `AUD` : Australian Dollar * `BRL` : Brazilian Real * `CAD` : Canadian Dollar * `CHF` : Swiss Franc * `CLP` : Chilean Peso * `CNY` : Chinese Yuan * `COP` : Colombian Peso * `CZK` : Czech Koruna * `DKK` : Danish Krone * `EGP` : Egyption Pound * `EUR` : Euro * `GBP` : British Pound * `HKD` : Hong Kong Dollar * `HUF` : Hungarian Forint * `IDR` : Indonesian Rupiah * `ILS` : Israeli Shekel * `INR` : Indian Rupee * `JPY` : Japanese Yen * `KRW` : South Korean Won * `MXN` : Mexican Pesos * `MYR` : Malaysian Ringgit * `NGN` : Nigerian Naira * `NOK` : Norwegian Krone * `NZD` : New Zealand Dollar * `PEN` : Peruvian Nuevo Sol * `PLN` : Polish Zloty * `RON` : New Romanian Leu * `RUB` : Russian Ruble * `SEK` : Swedish Krona * `TRY` : Turkish Lira * `TWD` : New Taiwan Dollar * `USD` : US Dollar * `ZAR` : South African Rand",
    }),
  ),
  domainUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The domain URL of the advertiser's primary website. The system will send this information to publishers that require website URL to associate a campaign with an advertiser. Provide a URL with no path or query string, beginning with `http:` or `https:`. For example, http://www.example.com",
    }),
  ),
  timeZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The standard TZ database name of the advertiser's time zone. For example, `America/New_York`. See more at: https://en.wikipedia.org/wiki/List_of_tz_database_time_zones For CM360 hybrid advertisers, the time zone is the same as that of the associated CM360 account; for third-party only advertisers, the time zone is the same as that of the parent partner.",
      readOnly: true,
    }),
  ),
}).annotate({ description: 'General settings of an advertiser.' })

export type AdvertiserGeneralConfig = Schema.Schema.Type<typeof AdvertiserGeneralConfigSchema>

export const IntegrationDetailsSchema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Additional details of the entry in string format. Must be UTF-8 encoded with a length of no more than 1000 characters.',
    }),
  ),
  integrationCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An external identifier to be associated with the entry. The integration code will show up together with the entry in many places in the system, for example, reporting. Must be UTF-8 encoded with a length of no more than 500 characters.',
    }),
  ),
}).annotate({ description: 'Integration details of an entry.' })

export type IntegrationDetails = Schema.Schema.Type<typeof IntegrationDetailsSchema>

export const AdvertiserTargetingConfigSchema = Schema.Struct({
  exemptTvFromViewabilityTargeting: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether or not connected TV devices are exempt from viewability targeting for all video line items under the advertiser.',
    }),
  ),
}).annotate({ description: 'Targeting settings related to ad serving of an advertiser.' })

export type AdvertiserTargetingConfig = Schema.Schema.Type<typeof AdvertiserTargetingConfigSchema>

export const AdvertiserSchema = Schema.Struct({
  adServerConfig: Schema.optionalKey(
    AdvertiserAdServerConfigSchema.annotate({
      description: 'Required. Immutable. Ad server related settings of the advertiser.',
    }),
  ),
  advertiserId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The unique ID of the advertiser. Assigned by the system.',
      readOnly: true,
    }),
  ),
  billingConfig: Schema.optionalKey(
    AdvertiserBillingConfigSchema.annotate({
      description: 'Billing related settings of the advertiser.',
    }),
  ),
  creativeConfig: Schema.optionalKey(
    AdvertiserCreativeConfigSchema.annotate({
      description: 'Required. Creative related settings of the advertiser.',
    }),
  ),
  dataAccessConfig: Schema.optionalKey(
    AdvertiserDataAccessConfigSchema.annotate({
      description: 'Settings that control how advertiser data may be accessed.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The display name of the advertiser. Must be UTF-8 encoded with a maximum size of 240 bytes.',
    }),
  ),
  entityStatus: Schema.optionalKey(
    Schema.Literals([
      'ENTITY_STATUS_UNSPECIFIED',
      'ENTITY_STATUS_ACTIVE',
      'ENTITY_STATUS_ARCHIVED',
      'ENTITY_STATUS_DRAFT',
      'ENTITY_STATUS_PAUSED',
      'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
    ]).annotate({
      description:
        'Required. Controls whether or not insertion orders and line items of the advertiser can spend their budgets and bid on inventory. * Accepted values are `ENTITY_STATUS_ACTIVE`, `ENTITY_STATUS_PAUSED` and `ENTITY_STATUS_SCHEDULED_FOR_DELETION`. * If set to `ENTITY_STATUS_SCHEDULED_FOR_DELETION`, the advertiser will be deleted 30 days from when it was first scheduled for deletion.',
    }),
  ),
  generalConfig: Schema.optionalKey(
    AdvertiserGeneralConfigSchema.annotate({
      description: 'Required. General settings of the advertiser.',
    }),
  ),
  integrationDetails: Schema.optionalKey(
    IntegrationDetailsSchema.annotate({
      description:
        'Integration details of the advertiser. Only integrationCode is currently applicable to advertiser. Other fields of IntegrationDetails are not supported and will be ignored if provided.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The resource name of the advertiser.',
      readOnly: true,
    }),
  ),
  partnerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Immutable. The unique ID of the partner that the advertiser belongs to.',
    }),
  ),
  prismaEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether integration with Mediaocean (Prisma) is enabled. By enabling this, you agree to the following: On behalf of my company, I authorize Mediaocean (Prisma) to send budget segment plans to Google, and I authorize Google to send corresponding reporting and invoices from DV360 to Mediaocean for the purposes of budget planning, billing, and reconciliation for this advertiser.',
    }),
  ),
  servingConfig: Schema.optionalKey(
    AdvertiserTargetingConfigSchema.annotate({
      description: 'Targeting settings related to ad serving of the advertiser.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The timestamp when the advertiser was last updated. Assigned by the system.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A single advertiser in Display & Video 360 (DV360).' })

export type Advertiser = Schema.Schema.Type<typeof AdvertiserSchema>

export const AgeRangeAssignedTargetingOptionDetailsSchema = Schema.Struct({
  ageRange: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'The age range of an audience. We only support targeting a continuous age range of an audience. Thus, the age range represented in this field can be 1) targeted solely, or, 2) part of a larger continuous age range. The reach of a continuous age range targeting can be expanded by also targeting an audience of an unknown age. Output only in v1. Required in v2.',
    }),
  ),
}).annotate({
  description:
    'Represents a targetable age range. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_AGE_RANGE`.',
})

export type AgeRangeAssignedTargetingOptionDetails = Schema.Schema.Type<
  typeof AgeRangeAssignedTargetingOptionDetailsSchema
>

export const AgeRangeTargetingOptionDetailsSchema = Schema.Struct({
  ageRange: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Output only. The age range of an audience.', readOnly: true }),
  ),
}).annotate({
  description:
    'Represents a targetable age range. This will be populated in the age_range_details field when targeting_type is `TARGETING_TYPE_AGE_RANGE`.',
})

export type AgeRangeTargetingOptionDetails = Schema.Schema.Type<
  typeof AgeRangeTargetingOptionDetailsSchema
>

export const AppAssignedTargetingOptionDetailsSchema = Schema.Struct({
  appId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The ID of the app. Android's Play store app uses bundle ID, for example `com.google.android.gm`. Apple's App store app ID uses 9 digit string, for example `422689480`.",
    }),
  ),
  appPlatform: Schema.optionalKey(
    Schema.Literals([
      'APP_PLATFORM_UNSPECIFIED',
      'APP_PLATFORM_IOS',
      'APP_PLATFORM_ANDROID',
      'APP_PLATFORM_ROKU',
      'APP_PLATFORM_AMAZON_FIRETV',
      'APP_PLATFORM_PLAYSTATION',
      'APP_PLATFORM_APPLE_TV',
      'APP_PLATFORM_XBOX',
      'APP_PLATFORM_SAMSUNG_TV',
      'APP_PLATFORM_ANDROID_TV',
      'APP_PLATFORM_GENERIC_CTV',
    ]).annotate({
      description:
        'Indicates the platform of the targeted app. If this field is not specified, the app platform will be assumed to be mobile (i.e., Android or iOS), and we will derive the appropriate mobile platform from the app ID.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The display name of the app.',
      readOnly: true,
    }),
  ),
  negative: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if this option is being negatively targeted.',
    }),
  ),
}).annotate({
  description:
    'Details for assigned app targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_APP`.',
})

export type AppAssignedTargetingOptionDetails = Schema.Schema.Type<
  typeof AppAssignedTargetingOptionDetailsSchema
>

export const AppCategoryAssignedTargetingOptionDetailsSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The display name of the app category.',
      readOnly: true,
    }),
  ),
  negative: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if this option is being negatively targeted.',
    }),
  ),
  targetingOptionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The targeting_option_id field when targeting_type is `TARGETING_TYPE_APP_CATEGORY`.',
    }),
  ),
}).annotate({
  description:
    'Details for assigned app category targeting option. This will be populated in the app_category_details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_APP_CATEGORY`.',
})

export type AppCategoryAssignedTargetingOptionDetails = Schema.Schema.Type<
  typeof AppCategoryAssignedTargetingOptionDetailsSchema
>

export const AppCategoryTargetingOptionDetailsSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The name of the app collection.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Represents a targetable collection of apps. A collection lets you target dynamic groups of related apps that are maintained by the platform, for example `All Apps/Google Play/Games`. This will be populated in the app_category_details field when targeting_type is `TARGETING_TYPE_APP_CATEGORY`.',
})

export type AppCategoryTargetingOptionDetails = Schema.Schema.Type<
  typeof AppCategoryTargetingOptionDetailsSchema
>

export const AssetSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The asset content. For uploaded assets, the content is the serving path.',
    }),
  ),
  mediaId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Media ID of the uploaded asset. This is a unique identifier for the asset. This ID can be passed to other API calls, e.g. CreateCreative to associate the asset with a creative. The Media ID space updated on **April 5, 2023**. Update media IDs cached before **April 5, 2023** by retrieving the new media ID from associated creative resources or re-uploading the asset.',
    }),
  ),
}).annotate({ description: 'A single asset.' })

export type Asset = Schema.Schema.Type<typeof AssetSchema>

export const AssetAssociationSchema = Schema.Struct({
  asset: Schema.optionalKey(AssetSchema.annotate({ description: 'The associated asset.' })),
  role: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The role of this asset for the creative.' }),
  ),
}).annotate({ description: 'Asset association for the creative.' })

export type AssetAssociation = Schema.Schema.Type<typeof AssetAssociationSchema>

export const AssignedInventorySourceSchema = Schema.Struct({
  assignedInventorySourceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The unique ID of the assigned inventory source. The ID is only unique within a given inventory source group. It may be reused in other contexts.',
      readOnly: true,
    }),
  ),
  inventorySourceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The ID of the inventory source entity being targeted.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The resource name of the assigned inventory source.',
      readOnly: true,
    }),
  ),
}).annotate({
  description: 'An assignment between a targetable inventory source and an inventory source group.',
})

export type AssignedInventorySource = Schema.Schema.Type<typeof AssignedInventorySourceSchema>

export const AssignedLocationSchema = Schema.Struct({
  assignedLocationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The unique ID of the assigned location. The ID is only unique within a location list. It may be reused in other contexts.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The resource name of the assigned location.',
      readOnly: true,
    }),
  ),
  targetingOptionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The ID of the targeting option assigned to the location list. Must be of type TARGETING_TYPE_GEO_REGION.',
    }),
  ),
}).annotate({
  description:
    'An assignment between a location list and a relevant targeting option. Currently, geo region targeting options are the only supported option for assignment.',
})

export type AssignedLocation = Schema.Schema.Type<typeof AssignedLocationSchema>

export const FirstAndThirdPartyAudienceTargetingSettingSchema = Schema.Struct({
  firstAndThirdPartyAudienceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. First and third party audience id of the first and third party audience targeting setting. This id is first_and_third_party_audience_id.',
    }),
  ),
  recency: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'The recency of the first and third party audience targeting setting. Only applicable to first party audiences, otherwise will be ignored. For more info, refer to https://support.google.com/displayvideo/answer/2949947#recency When unspecified, no recency limit will be used.',
    }),
  ),
}).annotate({ description: 'Details of first and third party audience targeting setting.' })

export type FirstAndThirdPartyAudienceTargetingSetting = Schema.Schema.Type<
  typeof FirstAndThirdPartyAudienceTargetingSettingSchema
>

export const FirstAndThirdPartyAudienceGroupSchema = Schema.Struct({
  settings: Schema.optionalKey(
    Schema.Array(FirstAndThirdPartyAudienceTargetingSettingSchema).annotate({
      description:
        'Required. All first and third party audience targeting settings in first and third party audience group. Repeated settings with same id are not allowed.',
    }),
  ),
}).annotate({
  description:
    'Details of first and third party audience group. All first and third party audience targeting settings are logically ‘OR’ of each other.',
})

export type FirstAndThirdPartyAudienceGroup = Schema.Schema.Type<
  typeof FirstAndThirdPartyAudienceGroupSchema
>

export const GoogleAudienceTargetingSettingSchema = Schema.Struct({
  googleAudienceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Google audience id of the Google audience targeting setting. This id is google_audience_id.',
    }),
  ),
}).annotate({ description: 'Details of Google audience targeting setting.' })

export type GoogleAudienceTargetingSetting = Schema.Schema.Type<
  typeof GoogleAudienceTargetingSettingSchema
>

export const GoogleAudienceGroupSchema = Schema.Struct({
  settings: Schema.optionalKey(
    Schema.Array(GoogleAudienceTargetingSettingSchema).annotate({
      description:
        'Required. All Google audience targeting settings in Google audience group. Repeated settings with same id will be ignored.',
    }),
  ),
}).annotate({
  description:
    'Details of Google audience group. All Google audience targeting settings are logically ‘OR’ of each other.',
})

export type GoogleAudienceGroup = Schema.Schema.Type<typeof GoogleAudienceGroupSchema>

export const CombinedAudienceTargetingSettingSchema = Schema.Struct({
  combinedAudienceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Combined audience id of combined audience targeting setting. This id is combined_audience_id.',
    }),
  ),
}).annotate({ description: 'Details of combined audience targeting setting.' })

export type CombinedAudienceTargetingSetting = Schema.Schema.Type<
  typeof CombinedAudienceTargetingSettingSchema
>

export const CombinedAudienceGroupSchema = Schema.Struct({
  settings: Schema.optionalKey(
    Schema.Array(CombinedAudienceTargetingSettingSchema).annotate({
      description:
        'Required. All combined audience targeting settings in combined audience group. Repeated settings with same id will be ignored. The number of combined audience settings should be no more than five, error will be thrown otherwise.',
    }),
  ),
}).annotate({
  description:
    'Details of combined audience group. All combined audience targeting settings are logically ‘OR’ of each other.',
})

export type CombinedAudienceGroup = Schema.Schema.Type<typeof CombinedAudienceGroupSchema>

export const CustomListTargetingSettingSchema = Schema.Struct({
  customListId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Custom id of custom list targeting setting. This id is custom_list_id.',
    }),
  ),
}).annotate({ description: 'Details of custom list targeting setting.' })

export type CustomListTargetingSetting = Schema.Schema.Type<typeof CustomListTargetingSettingSchema>

export const CustomListGroupSchema = Schema.Struct({
  settings: Schema.optionalKey(
    Schema.Array(CustomListTargetingSettingSchema).annotate({
      description:
        'Required. All custom list targeting settings in custom list group. Repeated settings with same id will be ignored.',
    }),
  ),
}).annotate({
  description:
    'Details of custom list group. All custom list targeting settings are logically ‘OR’ of each other.',
})

export type CustomListGroup = Schema.Schema.Type<typeof CustomListGroupSchema>

export const AudienceGroupAssignedTargetingOptionDetailsSchema = Schema.Struct({
  excludedFirstAndThirdPartyAudienceGroup: Schema.optionalKey(
    FirstAndThirdPartyAudienceGroupSchema.annotate({
      description:
        'The first and third party audience ids and recencies of the excluded first and third party audience group. Used for negative targeting. The COMPLEMENT of the UNION of this group and other excluded audience groups is used as an INTERSECTION to any positive audience targeting. All items are logically ‘OR’ of each other.',
    }),
  ),
  excludedGoogleAudienceGroup: Schema.optionalKey(
    GoogleAudienceGroupSchema.annotate({
      description:
        'The Google audience ids of the excluded Google audience group. Used for negative targeting. The COMPLEMENT of the UNION of this group and other excluded audience groups is used as an INTERSECTION to any positive audience targeting. Only contains Affinity, In-market and Installed-apps type Google audiences. All items are logically ‘OR’ of each other.',
    }),
  ),
  includedCombinedAudienceGroup: Schema.optionalKey(
    CombinedAudienceGroupSchema.annotate({
      description:
        'The combined audience ids of the included combined audience group. Contains combined audience ids only.',
    }),
  ),
  includedCustomListGroup: Schema.optionalKey(
    CustomListGroupSchema.annotate({
      description:
        'The custom list ids of the included custom list group. Contains custom list ids only.',
    }),
  ),
  includedFirstAndThirdPartyAudienceGroups: Schema.optionalKey(
    Schema.Array(FirstAndThirdPartyAudienceGroupSchema).annotate({
      description:
        "The first and third party audience ids and recencies of included first and third party audience groups. Each first and third party audience group contains first and third party audience ids only. The relation between each first and third party audience group is INTERSECTION, and the result is UNION'ed with other audience groups. Repeated groups with same settings will be ignored.",
    }),
  ),
  includedGoogleAudienceGroup: Schema.optionalKey(
    GoogleAudienceGroupSchema.annotate({
      description:
        'The Google audience ids of the included Google audience group. Contains Google audience ids only.',
    }),
  ),
}).annotate({
  description:
    'Assigned audience group targeting option details. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_AUDIENCE_GROUP`. The relation between each group is UNION, except for excluded_first_and_third_party_audience_group and excluded_google_audience_group, of which COMPLEMENT is used as an INTERSECTION with other groups.',
})

export type AudienceGroupAssignedTargetingOptionDetails = Schema.Schema.Type<
  typeof AudienceGroupAssignedTargetingOptionDetailsSchema
>

export const AudioContentTypeAssignedTargetingOptionDetailsSchema = Schema.Struct({
  audioContentType: Schema.optionalKey(
    Schema.Literals([
      'AUDIO_CONTENT_TYPE_UNSPECIFIED',
      'AUDIO_CONTENT_TYPE_UNKNOWN',
      'AUDIO_CONTENT_TYPE_MUSIC',
      'AUDIO_CONTENT_TYPE_BROADCAST',
      'AUDIO_CONTENT_TYPE_PODCAST',
    ]).annotate({ description: 'The audio content type. Output only in v1. Required in v2.' }),
  ),
}).annotate({
  description:
    'Details for audio content type assigned targeting option. This will be populated in the audio_content_type_details field when targeting_type is `TARGETING_TYPE_AUDIO_CONTENT_TYPE`. Explicitly targeting all options is not supported. Remove all audio content type targeting options to achieve this effect.',
})

export type AudioContentTypeAssignedTargetingOptionDetails = Schema.Schema.Type<
  typeof AudioContentTypeAssignedTargetingOptionDetailsSchema
>

export const AuthorizedSellerStatusAssignedTargetingOptionDetailsSchema = Schema.Struct({
  authorizedSellerStatus: Schema.optionalKey(
    Schema.Literals([
      'AUTHORIZED_SELLER_STATUS_UNSPECIFIED',
      'AUTHORIZED_SELLER_STATUS_AUTHORIZED_DIRECT_SELLERS_ONLY',
      'AUTHORIZED_SELLER_STATUS_AUTHORIZED_AND_NON_PARTICIPATING_PUBLISHERS',
    ]).annotate({
      description: 'Output only. The authorized seller status to target.',
      readOnly: true,
    }),
  ),
  targetingOptionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The targeting_option_id of a TargetingOption of type `TARGETING_TYPE_AUTHORIZED_SELLER_STATUS`.',
    }),
  ),
}).annotate({
  description:
    'Represents an assigned authorized seller status. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_AUTHORIZED_SELLER_STATUS`.',
})

export type AuthorizedSellerStatusAssignedTargetingOptionDetails = Schema.Schema.Type<
  typeof AuthorizedSellerStatusAssignedTargetingOptionDetailsSchema
>

export const BrowserAssignedTargetingOptionDetailsSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The display name of the browser.',
      readOnly: true,
    }),
  ),
  negative: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if this option is being negatively targeted. All assigned browser targeting options on the same resource must have the same value for this field.',
    }),
  ),
  targetingOptionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The targeting_option_id of a TargetingOption of type `TARGETING_TYPE_BROWSER`.',
    }),
  ),
}).annotate({
  description:
    'Details for assigned browser targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_BROWSER`.',
})

export type BrowserAssignedTargetingOptionDetails = Schema.Schema.Type<
  typeof BrowserAssignedTargetingOptionDetailsSchema
>

export const BusinessChainAssignedTargetingOptionDetailsSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The display name of a business chain, e.g. "KFC", "Chase Bank".',
      readOnly: true,
    }),
  ),
  proximityRadiusAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Required. The radius of the area around the business chain that will be targeted. The units of the radius are specified by proximity_radius_unit. Must be 1 to 800 if unit is `DISTANCE_UNIT_KILOMETERS` and 1 to 500 if unit is `DISTANCE_UNIT_MILES`. The minimum increment for both cases is 0.1. Inputs will be rounded to the nearest acceptable value if it is too granular, e.g. 15.57 will become 15.6.',
    }),
  ),
  proximityRadiusUnit: Schema.optionalKey(
    Schema.Literals([
      'DISTANCE_UNIT_UNSPECIFIED',
      'DISTANCE_UNIT_MILES',
      'DISTANCE_UNIT_KILOMETERS',
    ]).annotate({
      description: 'Required. The unit of distance by which the targeting radius is measured.',
    }),
  ),
  targetingOptionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The targeting_option_id of a TargetingOption of type `TARGETING_TYPE_BUSINESS_CHAIN`. Accepted business chain targeting option IDs can be retrieved using SearchTargetingOptions.',
    }),
  ),
}).annotate({
  description:
    'Details for assigned Business chain targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_BUSINESS_CHAIN`.',
})

export type BusinessChainAssignedTargetingOptionDetails = Schema.Schema.Type<
  typeof BusinessChainAssignedTargetingOptionDetailsSchema
>

export const CarrierAndIspAssignedTargetingOptionDetailsSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The display name of the carrier or ISP.',
      readOnly: true,
    }),
  ),
  negative: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if this option is being negatively targeted. All assigned carrier and ISP targeting options on the same resource must have the same value for this field.',
    }),
  ),
  targetingOptionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The targeting_option_id of a TargetingOption of type `TARGETING_TYPE_CARRIER_AND_ISP`.',
    }),
  ),
}).annotate({
  description:
    'Details for assigned carrier and ISP targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_CARRIER_AND_ISP`.',
})

export type CarrierAndIspAssignedTargetingOptionDetails = Schema.Schema.Type<
  typeof CarrierAndIspAssignedTargetingOptionDetailsSchema
>

export const CategoryAssignedTargetingOptionDetailsSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The display name of the category.',
      readOnly: true,
    }),
  ),
  negative: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if this option is being negatively targeted.',
    }),
  ),
  targetingOptionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The targeting_option_id field when targeting_type is `TARGETING_TYPE_CATEGORY`.',
    }),
  ),
}).annotate({
  description:
    'Assigned category targeting option details. This will be populated in the category_details field when targeting_type is `TARGETING_TYPE_CATEGORY`.',
})

export type CategoryAssignedTargetingOptionDetails = Schema.Schema.Type<
  typeof CategoryAssignedTargetingOptionDetailsSchema
>

export const ChannelAssignedTargetingOptionDetailsSchema = Schema.Struct({
  channelId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. ID of the channel. Should refer to the channel ID field on a [Partner-owned channel](partners.channels#Channel.FIELDS.channel_id) or [advertiser-owned channel](advertisers.channels#Channel.FIELDS.channel_id) resource.',
    }),
  ),
  negative: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if this option is being negatively targeted. For advertiser level assigned targeting option, this field must be true.',
    }),
  ),
}).annotate({
  description:
    'Details for assigned channel targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_CHANNEL`.',
})

export type ChannelAssignedTargetingOptionDetails = Schema.Schema.Type<
  typeof ChannelAssignedTargetingOptionDetailsSchema
>

export const ContentDurationAssignedTargetingOptionDetailsSchema = Schema.Struct({
  contentDuration: Schema.optionalKey(
    Schema.Literals([
      'CONTENT_DURATION_UNSPECIFIED',
      'CONTENT_DURATION_UNKNOWN',
      'CONTENT_DURATION_0_TO_1_MIN',
      'CONTENT_DURATION_1_TO_5_MIN',
      'CONTENT_DURATION_5_TO_15_MIN',
      'CONTENT_DURATION_15_TO_30_MIN',
      'CONTENT_DURATION_30_TO_60_MIN',
      'CONTENT_DURATION_OVER_60_MIN',
    ]).annotate({ description: 'Output only. The content duration.', readOnly: true }),
  ),
  targetingOptionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The targeting_option_id field when targeting_type is `TARGETING_TYPE_CONTENT_DURATION`.',
    }),
  ),
}).annotate({
  description:
    'Details for content duration assigned targeting option. This will be populated in the content_duration_details field when targeting_type is `TARGETING_TYPE_CONTENT_DURATION`. Explicitly targeting all options is not supported. Remove all content duration targeting options to achieve this effect.',
})

export type ContentDurationAssignedTargetingOptionDetails = Schema.Schema.Type<
  typeof ContentDurationAssignedTargetingOptionDetailsSchema
>

export const ContentGenreAssignedTargetingOptionDetailsSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The display name of the content genre.',
      readOnly: true,
    }),
  ),
  negative: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if this option is being negatively targeted.',
    }),
  ),
  targetingOptionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The targeting_option_id field when targeting_type is `TARGETING_TYPE_CONTENT_GENRE`.',
    }),
  ),
}).annotate({
  description:
    'Details for content genre assigned targeting option. This will be populated in the content_genre_details field when targeting_type is `TARGETING_TYPE_CONTENT_GENRE`. Explicitly targeting all options is not supported. Remove all content genre targeting options to achieve this effect.',
})

export type ContentGenreAssignedTargetingOptionDetails = Schema.Schema.Type<
  typeof ContentGenreAssignedTargetingOptionDetailsSchema
>

export const ContentInstreamPositionAssignedTargetingOptionDetailsSchema = Schema.Struct({
  adType: Schema.optionalKey(
    Schema.Literals([
      'AD_TYPE_UNSPECIFIED',
      'AD_TYPE_DISPLAY',
      'AD_TYPE_VIDEO',
      'AD_TYPE_AUDIO',
    ]).annotate({
      description:
        'Output only. The ad type to target. Only applicable to insertion order targeting and new line items supporting the specified ad type will inherit this targeting option by default. Possible values are: * `AD_TYPE_VIDEO`, the setting will be inherited by new line item when line_item_type is `LINE_ITEM_TYPE_VIDEO_DEFAULT`. * `AD_TYPE_AUDIO`, the setting will be inherited by new line item when line_item_type is `LINE_ITEM_TYPE_AUDIO_DEFAULT`.',
      readOnly: true,
    }),
  ),
  contentInstreamPosition: Schema.optionalKey(
    Schema.Literals([
      'CONTENT_INSTREAM_POSITION_UNSPECIFIED',
      'CONTENT_INSTREAM_POSITION_PRE_ROLL',
      'CONTENT_INSTREAM_POSITION_MID_ROLL',
      'CONTENT_INSTREAM_POSITION_POST_ROLL',
      'CONTENT_INSTREAM_POSITION_UNKNOWN',
    ]).annotate({
      description:
        'The content instream position for video or audio ads. Output only in v1. Required in v2.',
    }),
  ),
}).annotate({
  description:
    'Assigned content instream position targeting option details. This will be populated in the content_instream_position_details field when targeting_type is `TARGETING_TYPE_CONTENT_INSTREAM_POSITION`.',
})

export type ContentInstreamPositionAssignedTargetingOptionDetails = Schema.Schema.Type<
  typeof ContentInstreamPositionAssignedTargetingOptionDetailsSchema
>

export const ContentOutstreamPositionAssignedTargetingOptionDetailsSchema = Schema.Struct({
  adType: Schema.optionalKey(
    Schema.Literals([
      'AD_TYPE_UNSPECIFIED',
      'AD_TYPE_DISPLAY',
      'AD_TYPE_VIDEO',
      'AD_TYPE_AUDIO',
    ]).annotate({
      description:
        'Output only. The ad type to target. Only applicable to insertion order targeting and new line items supporting the specified ad type will inherit this targeting option by default. Possible values are: * `AD_TYPE_DISPLAY`, the setting will be inherited by new line item when line_item_type is `LINE_ITEM_TYPE_DISPLAY_DEFAULT`. * `AD_TYPE_VIDEO`, the setting will be inherited by new line item when line_item_type is `LINE_ITEM_TYPE_VIDEO_DEFAULT`.',
      readOnly: true,
    }),
  ),
  contentOutstreamPosition: Schema.optionalKey(
    Schema.Literals([
      'CONTENT_OUTSTREAM_POSITION_UNSPECIFIED',
      'CONTENT_OUTSTREAM_POSITION_UNKNOWN',
      'CONTENT_OUTSTREAM_POSITION_IN_ARTICLE',
      'CONTENT_OUTSTREAM_POSITION_IN_BANNER',
      'CONTENT_OUTSTREAM_POSITION_IN_FEED',
      'CONTENT_OUTSTREAM_POSITION_INTERSTITIAL',
    ]).annotate({
      description: 'The content outstream position. Output only in v1. Required in v2.',
    }),
  ),
}).annotate({
  description:
    'Assigned content outstream position targeting option details. This will be populated in the content_outstream_position_details field when targeting_type is `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION`.',
})

export type ContentOutstreamPositionAssignedTargetingOptionDetails = Schema.Schema.Type<
  typeof ContentOutstreamPositionAssignedTargetingOptionDetailsSchema
>

export const ContentStreamTypeAssignedTargetingOptionDetailsSchema = Schema.Struct({
  contentStreamType: Schema.optionalKey(
    Schema.Literals([
      'CONTENT_STREAM_TYPE_UNSPECIFIED',
      'CONTENT_LIVE_STREAM',
      'CONTENT_ON_DEMAND',
    ]).annotate({ description: 'Output only. The content stream type.', readOnly: true }),
  ),
  targetingOptionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The targeting_option_id field when targeting_type is `TARGETING_TYPE_CONTENT_STREAM_TYPE`.',
    }),
  ),
}).annotate({
  description:
    'Details for content stream type assigned targeting option. This will be populated in the content_stream_type_details field when targeting_type is `TARGETING_TYPE_CONTENT_STREAM_TYPE`. Explicitly targeting all options is not supported. Remove all content stream type targeting options to achieve this effect.',
})

export type ContentStreamTypeAssignedTargetingOptionDetails = Schema.Schema.Type<
  typeof ContentStreamTypeAssignedTargetingOptionDetailsSchema
>

export const DayAndTimeAssignedTargetingOptionDetailsSchema = Schema.Struct({
  dayOfWeek: Schema.optionalKey(
    Schema.Literals([
      'DAY_OF_WEEK_UNSPECIFIED',
      'MONDAY',
      'TUESDAY',
      'WEDNESDAY',
      'THURSDAY',
      'FRIDAY',
      'SATURDAY',
      'SUNDAY',
    ]).annotate({
      description: 'Required. The day of the week for this day and time targeting setting.',
    }),
  ),
  endHour: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Required. The end hour for day and time targeting. Must be between 1 (1 hour after start of day) and 24 (end of day).',
    }),
  ),
  startHour: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Required. The start hour for day and time targeting. Must be between 0 (start of day) and 23 (1 hour before end of day).',
    }),
  ),
  timeZoneResolution: Schema.optionalKey(
    Schema.Literals([
      'TIME_ZONE_RESOLUTION_UNSPECIFIED',
      'TIME_ZONE_RESOLUTION_END_USER',
      'TIME_ZONE_RESOLUTION_ADVERTISER',
    ]).annotate({
      description:
        'Required. The mechanism used to determine which timezone to use for this day and time targeting setting.',
    }),
  ),
}).annotate({
  description:
    'Representation of a segment of time defined on a specific day of the week and with a start and end time. The time represented by `start_hour` must be before the time represented by `end_hour`.',
})

export type DayAndTimeAssignedTargetingOptionDetails = Schema.Schema.Type<
  typeof DayAndTimeAssignedTargetingOptionDetailsSchema
>

export const DeviceMakeModelAssignedTargetingOptionDetailsSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The display name of the device make and model.',
      readOnly: true,
    }),
  ),
  negative: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if this option is being negatively targeted.',
    }),
  ),
  targetingOptionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The targeting_option_id field when targeting_type is `TARGETING_TYPE_DEVICE_MAKE_MODEL`.',
    }),
  ),
}).annotate({
  description:
    'Assigned device make and model targeting option details. This will be populated in the device_make_model_details field when targeting_type is `TARGETING_TYPE_DEVICE_MAKE_MODEL`.',
})

export type DeviceMakeModelAssignedTargetingOptionDetails = Schema.Schema.Type<
  typeof DeviceMakeModelAssignedTargetingOptionDetailsSchema
>

export const DeviceTypeAssignedTargetingOptionDetailsSchema = Schema.Struct({
  deviceType: Schema.optionalKey(
    Schema.Literals([
      'DEVICE_TYPE_UNSPECIFIED',
      'DEVICE_TYPE_COMPUTER',
      'DEVICE_TYPE_CONNECTED_TV',
      'DEVICE_TYPE_SMART_PHONE',
      'DEVICE_TYPE_TABLET',
    ]).annotate({
      description: 'The display name of the device type. Output only in v1. Required in v2.',
    }),
  ),
  youtubeAndPartnersBidMultiplier: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Output only. Bid multiplier allows you to show your ads more or less frequently based on the device type. It will apply a multiplier on the original bid price. When this field is 0, it indicates this field is not applicable instead of multiplying 0 on the original bid price. For example, if the bid price without multiplier is $10.0 and the multiplier is 1.5 for Tablet, the resulting bid price for Tablet will be $15.0. Only applicable to YouTube and Partners line items.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Targeting details for device type. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_DEVICE_TYPE`.',
})

export type DeviceTypeAssignedTargetingOptionDetails = Schema.Schema.Type<
  typeof DeviceTypeAssignedTargetingOptionDetailsSchema
>

export const DigitalContentLabelAssignedTargetingOptionDetailsSchema = Schema.Struct({
  excludedContentRatingTier: Schema.optionalKey(
    Schema.Literals([
      'CONTENT_RATING_TIER_UNSPECIFIED',
      'CONTENT_RATING_TIER_UNRATED',
      'CONTENT_RATING_TIER_GENERAL',
      'CONTENT_RATING_TIER_PARENTAL_GUIDANCE',
      'CONTENT_RATING_TIER_TEENS',
      'CONTENT_RATING_TIER_MATURE',
      'CONTENT_RATING_TIER_FAMILIES',
    ]).annotate({
      description:
        'Required. The display name of the digital content label rating tier to be EXCLUDED.',
    }),
  ),
}).annotate({
  description:
    'Targeting details for digital content label. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION`.',
})

export type DigitalContentLabelAssignedTargetingOptionDetails = Schema.Schema.Type<
  typeof DigitalContentLabelAssignedTargetingOptionDetailsSchema
>

export const EnvironmentAssignedTargetingOptionDetailsSchema = Schema.Struct({
  environment: Schema.optionalKey(
    Schema.Literals([
      'ENVIRONMENT_UNSPECIFIED',
      'ENVIRONMENT_WEB_OPTIMIZED',
      'ENVIRONMENT_WEB_NOT_OPTIMIZED',
      'ENVIRONMENT_APP',
    ]).annotate({ description: 'The serving environment. Output only in v1. Required in v2.' }),
  ),
}).annotate({
  description:
    'Assigned environment targeting option details. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_ENVIRONMENT`.',
})

export type EnvironmentAssignedTargetingOptionDetails = Schema.Schema.Type<
  typeof EnvironmentAssignedTargetingOptionDetailsSchema
>

export const ExchangeAssignedTargetingOptionDetailsSchema = Schema.Struct({
  exchange: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Required. The enum value for the exchange.' }),
  ),
}).annotate({
  description:
    'Details for assigned exchange targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_EXCHANGE`.',
})

export type ExchangeAssignedTargetingOptionDetails = Schema.Schema.Type<
  typeof ExchangeAssignedTargetingOptionDetailsSchema
>

export const GenderAssignedTargetingOptionDetailsSchema = Schema.Struct({
  gender: Schema.optionalKey(
    Schema.Literals([
      'GENDER_UNSPECIFIED',
      'GENDER_MALE',
      'GENDER_FEMALE',
      'GENDER_UNKNOWN',
    ]).annotate({ description: 'The gender of the audience. Output only in v1. Required in v2.' }),
  ),
}).annotate({
  description:
    'Details for assigned gender targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_GENDER`.',
})

export type GenderAssignedTargetingOptionDetails = Schema.Schema.Type<
  typeof GenderAssignedTargetingOptionDetailsSchema
>

export const GeoRegionAssignedTargetingOptionDetailsSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The display name of the geographic region (e.g., "Ontario, Canada").',
      readOnly: true,
    }),
  ),
  geoRegionType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description: 'Output only. The type of geographic region targeting.',
      readOnly: true,
    }),
  ),
  negative: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if this option is being negatively targeted.',
    }),
  ),
  targetingOptionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The targeting_option_id of a TargetingOption of type `TARGETING_TYPE_GEO_REGION`.',
    }),
  ),
}).annotate({
  description:
    'Details for assigned geographic region targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_GEO_REGION`.',
})

export type GeoRegionAssignedTargetingOptionDetails = Schema.Schema.Type<
  typeof GeoRegionAssignedTargetingOptionDetailsSchema
>

export const HouseholdIncomeAssignedTargetingOptionDetailsSchema = Schema.Struct({
  householdIncome: Schema.optionalKey(
    Schema.Literals([
      'HOUSEHOLD_INCOME_UNSPECIFIED',
      'HOUSEHOLD_INCOME_UNKNOWN',
      'HOUSEHOLD_INCOME_LOWER_50_PERCENT',
      'HOUSEHOLD_INCOME_TOP_41_TO_50_PERCENT',
      'HOUSEHOLD_INCOME_TOP_31_TO_40_PERCENT',
      'HOUSEHOLD_INCOME_TOP_21_TO_30_PERCENT',
      'HOUSEHOLD_INCOME_TOP_11_TO_20_PERCENT',
      'HOUSEHOLD_INCOME_TOP_10_PERCENT',
    ]).annotate({
      description: 'The household income of the audience. Output only in v1. Required in v2.',
    }),
  ),
}).annotate({
  description:
    'Details for assigned household income targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_HOUSEHOLD_INCOME`.',
})

export type HouseholdIncomeAssignedTargetingOptionDetails = Schema.Schema.Type<
  typeof HouseholdIncomeAssignedTargetingOptionDetailsSchema
>

export const InventorySourceAssignedTargetingOptionDetailsSchema = Schema.Struct({
  inventorySourceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. ID of the inventory source. Should refer to the inventory_source_id field of an InventorySource resource.',
    }),
  ),
}).annotate({
  description:
    'Targeting details for inventory source. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_INVENTORY_SOURCE`.',
})

export type InventorySourceAssignedTargetingOptionDetails = Schema.Schema.Type<
  typeof InventorySourceAssignedTargetingOptionDetailsSchema
>

export const InventorySourceGroupAssignedTargetingOptionDetailsSchema = Schema.Struct({
  inventorySourceGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. ID of the inventory source group. Should refer to the inventory_source_group_id field of an InventorySourceGroup resource.',
    }),
  ),
}).annotate({
  description:
    'Targeting details for inventory source group. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_INVENTORY_SOURCE_GROUP`.',
})

export type InventorySourceGroupAssignedTargetingOptionDetails = Schema.Schema.Type<
  typeof InventorySourceGroupAssignedTargetingOptionDetailsSchema
>

export const KeywordAssignedTargetingOptionDetailsSchema = Schema.Struct({
  keyword: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The keyword, for example `car insurance`. Positive keyword cannot be offensive word. Must be UTF-8 encoded with a maximum size of 255 bytes. Maximum number of characters is 80. Maximum number of words is 10.',
    }),
  ),
  negative: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if this option is being negatively targeted.',
    }),
  ),
}).annotate({
  description:
    'Details for assigned keyword targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_KEYWORD`.',
})

export type KeywordAssignedTargetingOptionDetails = Schema.Schema.Type<
  typeof KeywordAssignedTargetingOptionDetailsSchema
>

export const LanguageAssignedTargetingOptionDetailsSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The display name of the language (e.g., "French").',
      readOnly: true,
    }),
  ),
  negative: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if this option is being negatively targeted. All assigned language targeting options on the same resource must have the same value for this field.',
    }),
  ),
  targetingOptionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The targeting_option_id of a TargetingOption of type `TARGETING_TYPE_LANGUAGE`.',
    }),
  ),
}).annotate({
  description:
    'Details for assigned language targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_LANGUAGE`.',
})

export type LanguageAssignedTargetingOptionDetails = Schema.Schema.Type<
  typeof LanguageAssignedTargetingOptionDetailsSchema
>

export const NativeContentPositionAssignedTargetingOptionDetailsSchema = Schema.Struct({
  contentPosition: Schema.optionalKey(
    Schema.Literals([
      'NATIVE_CONTENT_POSITION_UNSPECIFIED',
      'NATIVE_CONTENT_POSITION_UNKNOWN',
      'NATIVE_CONTENT_POSITION_IN_ARTICLE',
      'NATIVE_CONTENT_POSITION_IN_FEED',
      'NATIVE_CONTENT_POSITION_PERIPHERAL',
      'NATIVE_CONTENT_POSITION_RECOMMENDATION',
    ]).annotate({ description: 'The content position. Output only in v1. Required in v2.' }),
  ),
}).annotate({
  description:
    'Details for native content position assigned targeting option. This will be populated in the native_content_position_details field when targeting_type is `TARGETING_TYPE_NATIVE_CONTENT_POSITION`. Explicitly targeting all options is not supported. Remove all native content position targeting options to achieve this effect.',
})

export type NativeContentPositionAssignedTargetingOptionDetails = Schema.Schema.Type<
  typeof NativeContentPositionAssignedTargetingOptionDetailsSchema
>

export const NegativeKeywordListAssignedTargetingOptionDetailsSchema = Schema.Struct({
  negativeKeywordListId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. ID of the negative keyword list. Should refer to the negative_keyword_list_id field of a NegativeKeywordList resource.',
    }),
  ),
}).annotate({
  description:
    'Targeting details for negative keyword list. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_NEGATIVE_KEYWORD_LIST`.',
})

export type NegativeKeywordListAssignedTargetingOptionDetails = Schema.Schema.Type<
  typeof NegativeKeywordListAssignedTargetingOptionDetailsSchema
>

export const OmidAssignedTargetingOptionDetailsSchema = Schema.Struct({
  omid: Schema.optionalKey(
    Schema.Literals(['OMID_UNSPECIFIED', 'OMID_FOR_MOBILE_DISPLAY_ADS']).annotate({
      description:
        'The type of Open Measurement enabled inventory. Output only in v1. Required in v2.',
    }),
  ),
}).annotate({
  description:
    'Represents a targetable Open Measurement enabled inventory type. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_OMID`.',
})

export type OmidAssignedTargetingOptionDetails = Schema.Schema.Type<
  typeof OmidAssignedTargetingOptionDetailsSchema
>

export const OnScreenPositionAssignedTargetingOptionDetailsSchema = Schema.Struct({
  adType: Schema.optionalKey(
    Schema.Literals([
      'AD_TYPE_UNSPECIFIED',
      'AD_TYPE_DISPLAY',
      'AD_TYPE_VIDEO',
      'AD_TYPE_AUDIO',
    ]).annotate({
      description:
        'Output only. The ad type to target. Only applicable to insertion order targeting and new line items supporting the specified ad type will inherit this targeting option by default. Possible values are: * `AD_TYPE_DISPLAY`, the setting will be inherited by new line item when line_item_type is `LINE_ITEM_TYPE_DISPLAY_DEFAULT`. * `AD_TYPE_VIDEO`, the setting will be inherited by new line item when line_item_type is `LINE_ITEM_TYPE_VIDEO_DEFAULT`.',
      readOnly: true,
    }),
  ),
  onScreenPosition: Schema.optionalKey(
    Schema.Literals([
      'ON_SCREEN_POSITION_UNSPECIFIED',
      'ON_SCREEN_POSITION_UNKNOWN',
      'ON_SCREEN_POSITION_ABOVE_THE_FOLD',
      'ON_SCREEN_POSITION_BELOW_THE_FOLD',
    ]).annotate({ description: 'Output only. The on screen position.', readOnly: true }),
  ),
  targetingOptionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The targeting_option_id field when targeting_type is `TARGETING_TYPE_ON_SCREEN_POSITION`.',
    }),
  ),
}).annotate({
  description:
    'On screen position targeting option details. This will be populated in the on_screen_position_details field when targeting_type is `TARGETING_TYPE_ON_SCREEN_POSITION`.',
})

export type OnScreenPositionAssignedTargetingOptionDetails = Schema.Schema.Type<
  typeof OnScreenPositionAssignedTargetingOptionDetailsSchema
>

export const OperatingSystemAssignedTargetingOptionDetailsSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The display name of the operating system.',
      readOnly: true,
    }),
  ),
  negative: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if this option is being negatively targeted.',
    }),
  ),
  targetingOptionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The targeting option ID populated in targeting_option_id field when targeting_type is `TARGETING_TYPE_OPERATING_SYSTEM`.',
    }),
  ),
}).annotate({
  description:
    'Assigned operating system targeting option details. This will be populated in the operating_system_details field when targeting_type is `TARGETING_TYPE_OPERATING_SYSTEM`.',
})

export type OperatingSystemAssignedTargetingOptionDetails = Schema.Schema.Type<
  typeof OperatingSystemAssignedTargetingOptionDetailsSchema
>

export const ParentalStatusAssignedTargetingOptionDetailsSchema = Schema.Struct({
  parentalStatus: Schema.optionalKey(
    Schema.Literals([
      'PARENTAL_STATUS_UNSPECIFIED',
      'PARENTAL_STATUS_PARENT',
      'PARENTAL_STATUS_NOT_A_PARENT',
      'PARENTAL_STATUS_UNKNOWN',
    ]).annotate({
      description: 'The parental status of the audience. Output only in v1. Required in v2.',
    }),
  ),
}).annotate({
  description:
    'Details for assigned parental status targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_PARENTAL_STATUS`.',
})

export type ParentalStatusAssignedTargetingOptionDetails = Schema.Schema.Type<
  typeof ParentalStatusAssignedTargetingOptionDetailsSchema
>

export const PoiAssignedTargetingOptionDetailsSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The display name of a POI, e.g. "Times Square", "Space Needle", followed by its full address if available.',
      readOnly: true,
    }),
  ),
  latitude: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Output only. Latitude of the POI rounding to 6th decimal place.',
      readOnly: true,
    }),
  ),
  longitude: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Output only. Longitude of the POI rounding to 6th decimal place.',
      readOnly: true,
    }),
  ),
  proximityRadiusAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Required. The radius of the area around the POI that will be targeted. The units of the radius are specified by proximity_radius_unit. Must be 1 to 800 if unit is `DISTANCE_UNIT_KILOMETERS` and 1 to 500 if unit is `DISTANCE_UNIT_MILES`.',
    }),
  ),
  proximityRadiusUnit: Schema.optionalKey(
    Schema.Literals([
      'DISTANCE_UNIT_UNSPECIFIED',
      'DISTANCE_UNIT_MILES',
      'DISTANCE_UNIT_KILOMETERS',
    ]).annotate({
      description: 'Required. The unit of distance by which the targeting radius is measured.',
    }),
  ),
  targetingOptionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The targeting_option_id of a TargetingOption of type `TARGETING_TYPE_POI`. Accepted POI targeting option IDs can be retrieved using SearchTargetingOptions. If targeting a specific latitude/longitude coordinate removed from an address or POI name, you can generate the necessary targeting option ID by rounding the desired coordinate values to the 6th decimal place, removing the decimals, and concatenating the string values separated by a semicolon. For example, you can target the latitude/longitude pair of 40.7414691, -74.003387 using the targeting option ID "40741469;-74003387".',
    }),
  ),
}).annotate({
  description:
    'Details for assigned POI targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_POI`.',
})

export type PoiAssignedTargetingOptionDetails = Schema.Schema.Type<
  typeof PoiAssignedTargetingOptionDetailsSchema
>

export const ProximityLocationListAssignedTargetingOptionDetailsSchema = Schema.Struct({
  proximityLocationListId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. ID of the proximity location list. Should refer to the location_list_id field of a LocationList resource whose type is `TARGETING_LOCATION_TYPE_PROXIMITY`.',
    }),
  ),
  proximityRadius: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Required. Radius expressed in the distance units set in proximity_radius_unit. This represents the size of the area around a chosen location that will be targeted. Radius should be between 1 and 500 miles or 800 kilometers.',
    }),
  ),
  proximityRadiusUnit: Schema.optionalKey(
    Schema.Literals([
      'PROXIMITY_RADIUS_UNIT_UNSPECIFIED',
      'PROXIMITY_RADIUS_UNIT_MILES',
      'PROXIMITY_RADIUS_UNIT_KILOMETERS',
    ]).annotate({ description: 'Required. Radius distance units.' }),
  ),
}).annotate({
  description:
    'Targeting details for proximity location list. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_PROXIMITY_LOCATION_LIST`.',
})

export type ProximityLocationListAssignedTargetingOptionDetails = Schema.Schema.Type<
  typeof ProximityLocationListAssignedTargetingOptionDetailsSchema
>

export const RegionalLocationListAssignedTargetingOptionDetailsSchema = Schema.Struct({
  negative: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if this option is being negatively targeted.',
    }),
  ),
  regionalLocationListId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. ID of the regional location list. Should refer to the location_list_id field of a LocationList resource whose type is `TARGETING_LOCATION_TYPE_REGIONAL`.',
    }),
  ),
}).annotate({
  description:
    'Targeting details for regional location list. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_REGIONAL_LOCATION_LIST`.',
})

export type RegionalLocationListAssignedTargetingOptionDetails = Schema.Schema.Type<
  typeof RegionalLocationListAssignedTargetingOptionDetailsSchema
>

export const SensitiveCategoryAssignedTargetingOptionDetailsSchema = Schema.Struct({
  excludedSensitiveCategory: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'Required. An enum for the DV360 Sensitive category content classified to be EXCLUDED.',
    }),
  ),
}).annotate({
  description:
    'Targeting details for sensitive category. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION`.',
})

export type SensitiveCategoryAssignedTargetingOptionDetails = Schema.Schema.Type<
  typeof SensitiveCategoryAssignedTargetingOptionDetailsSchema
>

export const SessionPositionAssignedTargetingOptionDetailsSchema = Schema.Struct({
  sessionPosition: Schema.optionalKey(
    Schema.Literals(['SESSION_POSITION_UNSPECIFIED', 'SESSION_POSITION_FIRST_IMPRESSION']).annotate(
      { description: 'The position where the ad will show in a session.' },
    ),
  ),
}).annotate({
  description:
    'Details for session position assigned targeting option. This will be populated in the session_position_details field when targeting_type is `TARGETING_TYPE_SESSION_POSITION`.',
})

export type SessionPositionAssignedTargetingOptionDetails = Schema.Schema.Type<
  typeof SessionPositionAssignedTargetingOptionDetailsSchema
>

export const SubExchangeAssignedTargetingOptionDetailsSchema = Schema.Struct({
  targetingOptionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The targeting_option_id of a TargetingOption of type `TARGETING_TYPE_SUB_EXCHANGE`.',
    }),
  ),
}).annotate({
  description:
    'Details for assigned sub-exchange targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_SUB_EXCHANGE`.',
})

export type SubExchangeAssignedTargetingOptionDetails = Schema.Schema.Type<
  typeof SubExchangeAssignedTargetingOptionDetailsSchema
>

export const DoubleVerifyAppStarRatingSchema = Schema.Struct({
  avoidInsufficientStarRating: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Avoid bidding on apps with insufficient star ratings.',
    }),
  ),
  avoidedStarRating: Schema.optionalKey(
    Schema.Literals([
      'APP_STAR_RATE_UNSPECIFIED',
      'APP_STAR_RATE_1_POINT_5_LESS',
      'APP_STAR_RATE_2_LESS',
      'APP_STAR_RATE_2_POINT_5_LESS',
      'APP_STAR_RATE_3_LESS',
      'APP_STAR_RATE_3_POINT_5_LESS',
      'APP_STAR_RATE_4_LESS',
      'APP_STAR_RATE_4_POINT_5_LESS',
    ]).annotate({ description: 'Avoid bidding on apps with the star ratings.' }),
  ),
}).annotate({ description: 'Details of DoubleVerify star ratings settings.' })

export type DoubleVerifyAppStarRating = Schema.Schema.Type<typeof DoubleVerifyAppStarRatingSchema>

export const DoubleVerifyBrandSafetyCategoriesSchema = Schema.Struct({
  avoidUnknownBrandSafetyCategory: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Unknown or unrateable.' }),
  ),
  avoidedHighSeverityCategories: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'HIGHER_SEVERITY_UNSPECIFIED',
        'ADULT_CONTENT_PORNOGRAPHY',
        'COPYRIGHT_INFRINGEMENT',
        'SUBSTANCE_ABUSE',
        'GRAPHIC_VIOLENCE_WEAPONS',
        'HATE_PROFANITY',
        'CRIMINAL_SKILLS',
        'NUISANCE_INCENTIVIZED_MALWARE_CLUTTER',
      ]),
    ).annotate({ description: 'Brand safety high severity avoidance categories.' }),
  ),
  avoidedMediumSeverityCategories: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
      ]),
    ).annotate({ description: 'Brand safety medium severity avoidance categories.' }),
  ),
}).annotate({ description: 'Settings for brand safety controls.' })

export type DoubleVerifyBrandSafetyCategories = Schema.Schema.Type<
  typeof DoubleVerifyBrandSafetyCategoriesSchema
>

export const DoubleVerifyDisplayViewabilitySchema = Schema.Struct({
  iab: Schema.optionalKey(
    Schema.Literals([
      'IAB_VIEWED_RATE_UNSPECIFIED',
      'IAB_VIEWED_RATE_80_PERCENT_HIGHER',
      'IAB_VIEWED_RATE_75_PERCENT_HIGHER',
      'IAB_VIEWED_RATE_70_PERCENT_HIGHER',
      'IAB_VIEWED_RATE_65_PERCENT_HIGHER',
      'IAB_VIEWED_RATE_60_PERCENT_HIGHER',
      'IAB_VIEWED_RATE_55_PERCENT_HIGHER',
      'IAB_VIEWED_RATE_50_PERCENT_HIGHER',
      'IAB_VIEWED_RATE_40_PERCENT_HIGHER',
      'IAB_VIEWED_RATE_30_PERCENT_HIGHER',
    ]).annotate({ description: 'Target web and app inventory to maximize IAB viewable rate.' }),
  ),
  viewableDuring: Schema.optionalKey(
    Schema.Literals([
      'AVERAGE_VIEW_DURATION_UNSPECIFIED',
      'AVERAGE_VIEW_DURATION_5_SEC',
      'AVERAGE_VIEW_DURATION_10_SEC',
      'AVERAGE_VIEW_DURATION_15_SEC',
    ]).annotate({
      description: 'Target web and app inventory to maximize 100% viewable duration.',
    }),
  ),
}).annotate({ description: 'Details of DoubleVerify display viewability settings.' })

export type DoubleVerifyDisplayViewability = Schema.Schema.Type<
  typeof DoubleVerifyDisplayViewabilitySchema
>

export const DoubleVerifyFraudInvalidTrafficSchema = Schema.Struct({
  avoidInsufficientOption: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Insufficient Historical Fraud & IVT Stats.' }),
  ),
  avoidedFraudOption: Schema.optionalKey(
    Schema.Literals([
      'FRAUD_UNSPECIFIED',
      'AD_IMPRESSION_FRAUD_100',
      'AD_IMPRESSION_FRAUD_50',
      'AD_IMPRESSION_FRAUD_25',
      'AD_IMPRESSION_FRAUD_10',
      'AD_IMPRESSION_FRAUD_8',
      'AD_IMPRESSION_FRAUD_6',
      'AD_IMPRESSION_FRAUD_4',
      'AD_IMPRESSION_FRAUD_2',
    ]).annotate({ description: 'Avoid Sites and Apps with historical Fraud & IVT.' }),
  ),
}).annotate({ description: 'DoubleVerify Fraud & Invalid Traffic settings.' })

export type DoubleVerifyFraudInvalidTraffic = Schema.Schema.Type<
  typeof DoubleVerifyFraudInvalidTrafficSchema
>

export const DoubleVerifyVideoViewabilitySchema = Schema.Struct({
  playerImpressionRate: Schema.optionalKey(
    Schema.Literals([
      'PLAYER_SIZE_400X300_UNSPECIFIED',
      'PLAYER_SIZE_400X300_95',
      'PLAYER_SIZE_400X300_70',
      'PLAYER_SIZE_400X300_25',
      'PLAYER_SIZE_400X300_5',
    ]).annotate({
      description: 'Target inventory to maximize impressions with 400x300 or greater player size.',
    }),
  ),
  videoIab: Schema.optionalKey(
    Schema.Literals([
      'VIDEO_IAB_UNSPECIFIED',
      'IAB_VIEWABILITY_80_PERCENT_HIGHER',
      'IAB_VIEWABILITY_75_PERCENT_HIGHER',
      'IAB_VIEWABILITY_70_PERCENT_HIGHER',
      'IAB_VIEWABILITY_65_PERCENT_HIHGER',
      'IAB_VIEWABILITY_60_PERCENT_HIGHER',
      'IAB_VIEWABILITY_55_PERCENT_HIHGER',
      'IAB_VIEWABILITY_50_PERCENT_HIGHER',
      'IAB_VIEWABILITY_40_PERCENT_HIHGER',
      'IAB_VIEWABILITY_30_PERCENT_HIHGER',
    ]).annotate({ description: 'Target web inventory to maximize IAB viewable rate.' }),
  ),
  videoViewableRate: Schema.optionalKey(
    Schema.Literals([
      'VIDEO_VIEWABLE_RATE_UNSPECIFIED',
      'VIEWED_PERFORMANCE_40_PERCENT_HIGHER',
      'VIEWED_PERFORMANCE_35_PERCENT_HIGHER',
      'VIEWED_PERFORMANCE_30_PERCENT_HIGHER',
      'VIEWED_PERFORMANCE_25_PERCENT_HIGHER',
      'VIEWED_PERFORMANCE_20_PERCENT_HIGHER',
      'VIEWED_PERFORMANCE_10_PERCENT_HIGHER',
    ]).annotate({ description: 'Target web inventory to maximize fully viewable rate.' }),
  ),
}).annotate({ description: 'Details of DoubleVerify video viewability settings.' })

export type DoubleVerifyVideoViewability = Schema.Schema.Type<
  typeof DoubleVerifyVideoViewabilitySchema
>

export const DoubleVerifySchema = Schema.Struct({
  appStarRating: Schema.optionalKey(
    DoubleVerifyAppStarRatingSchema.annotate({
      description: 'Avoid bidding on apps with the star ratings.',
    }),
  ),
  avoidedAgeRatings: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'AGE_RATING_UNSPECIFIED',
        'APP_AGE_RATE_UNKNOWN',
        'APP_AGE_RATE_4_PLUS',
        'APP_AGE_RATE_9_PLUS',
        'APP_AGE_RATE_12_PLUS',
        'APP_AGE_RATE_17_PLUS',
        'APP_AGE_RATE_18_PLUS',
      ]),
    ).annotate({ description: 'Avoid bidding on apps with the age rating.' }),
  ),
  brandSafetyCategories: Schema.optionalKey(
    DoubleVerifyBrandSafetyCategoriesSchema.annotate({ description: 'DV Brand Safety Controls.' }),
  ),
  customSegmentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The custom segment ID provided by DoubleVerify. The ID must start with "51" and consist of eight digits. Custom segment ID cannot be specified along with any of the following fields: * brand_safety_categories * avoided_age_ratings * app_star_rating * fraud_invalid_traffic',
    }),
  ),
  displayViewability: Schema.optionalKey(
    DoubleVerifyDisplayViewabilitySchema.annotate({
      description: 'Display viewability settings (applicable to display line items only).',
    }),
  ),
  fraudInvalidTraffic: Schema.optionalKey(
    DoubleVerifyFraudInvalidTrafficSchema.annotate({
      description: 'Avoid Sites and Apps with historical Fraud & IVT Rates.',
    }),
  ),
  videoViewability: Schema.optionalKey(
    DoubleVerifyVideoViewabilitySchema.annotate({
      description: 'Video viewability settings (applicable to video line items only).',
    }),
  ),
}).annotate({ description: 'Details of DoubleVerify settings.' })

export type DoubleVerify = Schema.Schema.Type<typeof DoubleVerifySchema>

export const IntegralAdScienceSchema = Schema.Struct({
  customSegmentId: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The custom segment ID provided by Integral Ad Science. The ID must be between `1000001` and `1999999`, inclusive.',
    }),
  ),
  displayViewability: Schema.optionalKey(
    Schema.Literals([
      'PERFORMANCE_VIEWABILITY_UNSPECIFIED',
      'PERFORMANCE_VIEWABILITY_40',
      'PERFORMANCE_VIEWABILITY_50',
      'PERFORMANCE_VIEWABILITY_60',
      'PERFORMANCE_VIEWABILITY_70',
    ]).annotate({
      description: 'Display Viewability section (applicable to display line items only).',
    }),
  ),
  excludeUnrateable: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Brand Safety - **Unrateable**.' }),
  ),
  excludedAdFraudRisk: Schema.optionalKey(
    Schema.Literals([
      'SUSPICIOUS_ACTIVITY_UNSPECIFIED',
      'SUSPICIOUS_ACTIVITY_HR',
      'SUSPICIOUS_ACTIVITY_HMR',
    ]).annotate({ description: 'Ad Fraud settings.' }),
  ),
  excludedAdultRisk: Schema.optionalKey(
    Schema.Literals(['ADULT_UNSPECIFIED', 'ADULT_HR', 'ADULT_HMR']).annotate({
      description: 'Brand Safety - **Adult content**.',
    }),
  ),
  excludedAlcoholRisk: Schema.optionalKey(
    Schema.Literals(['ALCOHOL_UNSPECIFIED', 'ALCOHOL_HR', 'ALCOHOL_HMR']).annotate({
      description: 'Brand Safety - **Alcohol**.',
    }),
  ),
  excludedDrugsRisk: Schema.optionalKey(
    Schema.Literals(['DRUGS_UNSPECIFIED', 'DRUGS_HR', 'DRUGS_HMR']).annotate({
      description: 'Brand Safety - **Drugs**.',
    }),
  ),
  excludedGamblingRisk: Schema.optionalKey(
    Schema.Literals(['GAMBLING_UNSPECIFIED', 'GAMBLING_HR', 'GAMBLING_HMR']).annotate({
      description: 'Brand Safety - **Gambling**.',
    }),
  ),
  excludedHateSpeechRisk: Schema.optionalKey(
    Schema.Literals(['HATE_SPEECH_UNSPECIFIED', 'HATE_SPEECH_HR', 'HATE_SPEECH_HMR']).annotate({
      description: 'Brand Safety - **Hate speech**.',
    }),
  ),
  excludedIllegalDownloadsRisk: Schema.optionalKey(
    Schema.Literals([
      'ILLEGAL_DOWNLOADS_UNSPECIFIED',
      'ILLEGAL_DOWNLOADS_HR',
      'ILLEGAL_DOWNLOADS_HMR',
    ]).annotate({ description: 'Brand Safety - **Illegal downloads**.' }),
  ),
  excludedOffensiveLanguageRisk: Schema.optionalKey(
    Schema.Literals([
      'OFFENSIVE_LANGUAGE_UNSPECIFIED',
      'OFFENSIVE_LANGUAGE_HR',
      'OFFENSIVE_LANGUAGE_HMR',
    ]).annotate({ description: 'Brand Safety - **Offensive language**.' }),
  ),
  excludedViolenceRisk: Schema.optionalKey(
    Schema.Literals(['VIOLENCE_UNSPECIFIED', 'VIOLENCE_HR', 'VIOLENCE_HMR']).annotate({
      description: 'Brand Safety - **Violence**.',
    }),
  ),
  traqScoreOption: Schema.optionalKey(
    Schema.Literals([
      'TRAQ_UNSPECIFIED',
      'TRAQ_250',
      'TRAQ_500',
      'TRAQ_600',
      'TRAQ_700',
      'TRAQ_750',
      'TRAQ_875',
      'TRAQ_1000',
    ]).annotate({
      description: 'True advertising quality (applicable to Display line items only).',
    }),
  ),
  videoViewability: Schema.optionalKey(
    Schema.Literals([
      'VIDEO_VIEWABILITY_UNSPECIFIED',
      'VIDEO_VIEWABILITY_40',
      'VIDEO_VIEWABILITY_50',
      'VIDEO_VIEWABILITY_60',
      'VIDEO_VIEWABILITY_70',
    ]).annotate({
      description: 'Video Viewability Section (applicable to video line items only).',
    }),
  ),
}).annotate({ description: 'Details of Integral Ad Science settings.' })

export type IntegralAdScience = Schema.Schema.Type<typeof IntegralAdScienceSchema>

export const ThirdPartyVerifierAssignedTargetingOptionDetailsSchema = Schema.Struct({
  adloox: Schema.optionalKey(
    AdlooxSchema.annotate({ description: 'Third party brand verifier -- Adloox.' }),
  ),
  doubleVerify: Schema.optionalKey(
    DoubleVerifySchema.annotate({ description: 'Third party brand verifier -- DoubleVerify.' }),
  ),
  integralAdScience: Schema.optionalKey(
    IntegralAdScienceSchema.annotate({
      description: 'Third party brand verifier -- Integral Ad Science.',
    }),
  ),
}).annotate({
  description:
    'Assigned third party verifier targeting option details. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_THIRD_PARTY_VERIFIER`.',
})

export type ThirdPartyVerifierAssignedTargetingOptionDetails = Schema.Schema.Type<
  typeof ThirdPartyVerifierAssignedTargetingOptionDetailsSchema
>

export const UrlAssignedTargetingOptionDetailsSchema = Schema.Struct({
  negative: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if this option is being negatively targeted.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The URL, for example `example.com`. DV360 supports two levels of subdirectory targeting, for example `www.example.com/one-subdirectory-level/second-level`, and five levels of subdomain targeting, for example `five.four.three.two.one.example.com`.',
    }),
  ),
}).annotate({
  description:
    'Details for assigned URL targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_URL`.',
})

export type UrlAssignedTargetingOptionDetails = Schema.Schema.Type<
  typeof UrlAssignedTargetingOptionDetailsSchema
>

export const UserRewardedContentAssignedTargetingOptionDetailsSchema = Schema.Struct({
  targetingOptionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The targeting_option_id field when targeting_type is `TARGETING_TYPE_USER_REWARDED_CONTENT`.',
    }),
  ),
  userRewardedContent: Schema.optionalKey(
    Schema.Literals([
      'USER_REWARDED_CONTENT_UNSPECIFIED',
      'USER_REWARDED_CONTENT_USER_REWARDED',
      'USER_REWARDED_CONTENT_NOT_USER_REWARDED',
    ]).annotate({
      description: 'Output only. User rewarded content status for video ads.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'User rewarded content targeting option details. This will be populated in the user_rewarded_content_details field when targeting_type is `TARGETING_TYPE_USER_REWARDED_CONTENT`.',
})

export type UserRewardedContentAssignedTargetingOptionDetails = Schema.Schema.Type<
  typeof UserRewardedContentAssignedTargetingOptionDetailsSchema
>

export const VideoPlayerSizeAssignedTargetingOptionDetailsSchema = Schema.Struct({
  videoPlayerSize: Schema.optionalKey(
    Schema.Literals([
      'VIDEO_PLAYER_SIZE_UNSPECIFIED',
      'VIDEO_PLAYER_SIZE_SMALL',
      'VIDEO_PLAYER_SIZE_LARGE',
      'VIDEO_PLAYER_SIZE_HD',
      'VIDEO_PLAYER_SIZE_UNKNOWN',
    ]).annotate({ description: 'The video player size. Output only in v1. Required in v2.' }),
  ),
}).annotate({
  description:
    'Video player size targeting option details. This will be populated in the video_player_size_details field when targeting_type is `TARGETING_TYPE_VIDEO_PLAYER_SIZE`. Explicitly targeting all options is not supported. Remove all video player size targeting options to achieve this effect.',
})

export type VideoPlayerSizeAssignedTargetingOptionDetails = Schema.Schema.Type<
  typeof VideoPlayerSizeAssignedTargetingOptionDetailsSchema
>

export const ViewabilityAssignedTargetingOptionDetailsSchema = Schema.Struct({
  viewability: Schema.optionalKey(
    Schema.Literals([
      'VIEWABILITY_UNSPECIFIED',
      'VIEWABILITY_10_PERCENT_OR_MORE',
      'VIEWABILITY_20_PERCENT_OR_MORE',
      'VIEWABILITY_30_PERCENT_OR_MORE',
      'VIEWABILITY_40_PERCENT_OR_MORE',
      'VIEWABILITY_50_PERCENT_OR_MORE',
      'VIEWABILITY_60_PERCENT_OR_MORE',
      'VIEWABILITY_70_PERCENT_OR_MORE',
      'VIEWABILITY_80_PERCENT_OR_MORE',
      'VIEWABILITY_90_PERCENT_OR_MORE',
    ]).annotate({
      description: 'The predicted viewability percentage. Output only in v1. Required in v2.',
    }),
  ),
}).annotate({
  description:
    'Assigned viewability targeting option details. This will be populated in the viewability_details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_VIEWABILITY`.',
})

export type ViewabilityAssignedTargetingOptionDetails = Schema.Schema.Type<
  typeof ViewabilityAssignedTargetingOptionDetailsSchema
>

export const YoutubeChannelAssignedTargetingOptionDetailsSchema = Schema.Struct({
  channelId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The YouTube uploader channel id or the channel code of a YouTube channel.',
    }),
  ),
  negative: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if this option is being negatively targeted.',
    }),
  ),
}).annotate({
  description:
    'Details for YouTube channel assigned targeting option. This will be populated in the youtube_channel_details field when targeting_type is `TARGETING_TYPE_YOUTUBE_CHANNEL`.',
})

export type YoutubeChannelAssignedTargetingOptionDetails = Schema.Schema.Type<
  typeof YoutubeChannelAssignedTargetingOptionDetailsSchema
>

export const YoutubeVideoAssignedTargetingOptionDetailsSchema = Schema.Struct({
  negative: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if this option is being negatively targeted.',
    }),
  ),
  videoId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'YouTube video id as it appears on the YouTube watch page.',
    }),
  ),
}).annotate({
  description:
    'Details for YouTube video assigned targeting option. This will be populated in the youtube_video_details field when targeting_type is `TARGETING_TYPE_YOUTUBE_VIDEO`.',
})

export type YoutubeVideoAssignedTargetingOptionDetails = Schema.Schema.Type<
  typeof YoutubeVideoAssignedTargetingOptionDetailsSchema
>

export const AssignedTargetingOptionSchema = Schema.Struct({
  ageRangeDetails: Schema.optionalKey(
    AgeRangeAssignedTargetingOptionDetailsSchema.annotate({
      description:
        'Age range details. This field will be populated when the targeting_type is `TARGETING_TYPE_AGE_RANGE`.',
    }),
  ),
  appCategoryDetails: Schema.optionalKey(
    AppCategoryAssignedTargetingOptionDetailsSchema.annotate({
      description:
        'App category details. This field will be populated when the targeting_type is `TARGETING_TYPE_APP_CATEGORY`.',
    }),
  ),
  appDetails: Schema.optionalKey(
    AppAssignedTargetingOptionDetailsSchema.annotate({
      description:
        'App details. This field will be populated when the targeting_type is `TARGETING_TYPE_APP`.',
    }),
  ),
  assignedTargetingOptionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The unique ID of the assigned targeting option. The ID is only unique within a given resource and targeting type. It may be reused in other contexts.',
      readOnly: true,
    }),
  ),
  assignedTargetingOptionIdAlias: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. An alias for the assigned_targeting_option_id. This value can be used in place of `assignedTargetingOptionId` when retrieving or deleting existing targeting. This field will only be supported for all assigned targeting options of the following targeting types: * `TARGETING_TYPE_AGE_RANGE` * `TARGETING_TYPE_DEVICE_TYPE` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_ENVIRONMENT` * `TARGETING_TYPE_EXCHANGE` * `TARGETING_TYPE_GENDER` * `TARGETING_TYPE_HOUSEHOLD_INCOME` * `TARGETING_TYPE_NATIVE_CONTENT_POSITION` * `TARGETING_TYPE_OMID` * `TARGETING_TYPE_PARENTAL_STATUS` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION` * `TARGETING_TYPE_VIDEO_PLAYER_SIZE` * `TARGETING_TYPE_VIEWABILITY` This field is also supported for line item assigned targeting options of the following targeting types: * `TARGETING_TYPE_CONTENT_INSTREAM_POSITION` * `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION`',
      readOnly: true,
    }),
  ),
  audienceGroupDetails: Schema.optionalKey(
    AudienceGroupAssignedTargetingOptionDetailsSchema.annotate({
      description:
        'Audience targeting details. This field will be populated when the targeting_type is `TARGETING_TYPE_AUDIENCE_GROUP`. You can only target one audience group option per resource.',
    }),
  ),
  audioContentTypeDetails: Schema.optionalKey(
    AudioContentTypeAssignedTargetingOptionDetailsSchema.annotate({
      description:
        'Audio content type details. This field will be populated when the targeting_type is `TARGETING_TYPE_AUDIO_CONTENT_TYPE`.',
    }),
  ),
  authorizedSellerStatusDetails: Schema.optionalKey(
    AuthorizedSellerStatusAssignedTargetingOptionDetailsSchema.annotate({
      description:
        "Authorized seller status details. This field will be populated when the targeting_type is `TARGETING_TYPE_AUTHORIZED_SELLER_STATUS`. You can only target one authorized seller status option per resource. If a resource doesn't have an authorized seller status option, all authorized sellers indicated as DIRECT or RESELLER in the ads.txt file are targeted by default.",
    }),
  ),
  browserDetails: Schema.optionalKey(
    BrowserAssignedTargetingOptionDetailsSchema.annotate({
      description:
        'Browser details. This field will be populated when the targeting_type is `TARGETING_TYPE_BROWSER`.',
    }),
  ),
  businessChainDetails: Schema.optionalKey(
    BusinessChainAssignedTargetingOptionDetailsSchema.annotate({
      description:
        'Business chain details. This field will be populated when the targeting_type is `TARGETING_TYPE_BUSINESS_CHAIN`.',
    }),
  ),
  carrierAndIspDetails: Schema.optionalKey(
    CarrierAndIspAssignedTargetingOptionDetailsSchema.annotate({
      description:
        'Carrier and ISP details. This field will be populated when the targeting_type is `TARGETING_TYPE_CARRIER_AND_ISP`.',
    }),
  ),
  categoryDetails: Schema.optionalKey(
    CategoryAssignedTargetingOptionDetailsSchema.annotate({
      description:
        'Category details. This field will be populated when the targeting_type is `TARGETING_TYPE_CATEGORY`. Targeting a category will also target its subcategories. If a category is excluded from targeting and a subcategory is included, the exclusion will take precedence.',
    }),
  ),
  channelDetails: Schema.optionalKey(
    ChannelAssignedTargetingOptionDetailsSchema.annotate({
      description:
        'Channel details. This field will be populated when the targeting_type is `TARGETING_TYPE_CHANNEL`.',
    }),
  ),
  contentDurationDetails: Schema.optionalKey(
    ContentDurationAssignedTargetingOptionDetailsSchema.annotate({
      description:
        'Content duration details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_DURATION`.',
    }),
  ),
  contentGenreDetails: Schema.optionalKey(
    ContentGenreAssignedTargetingOptionDetailsSchema.annotate({
      description:
        'Content genre details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_GENRE`.',
    }),
  ),
  contentInstreamPositionDetails: Schema.optionalKey(
    ContentInstreamPositionAssignedTargetingOptionDetailsSchema.annotate({
      description:
        'Content instream position details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_INSTREAM_POSITION`.',
    }),
  ),
  contentOutstreamPositionDetails: Schema.optionalKey(
    ContentOutstreamPositionAssignedTargetingOptionDetailsSchema.annotate({
      description:
        'Content outstream position details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION`.',
    }),
  ),
  contentStreamTypeDetails: Schema.optionalKey(
    ContentStreamTypeAssignedTargetingOptionDetailsSchema.annotate({
      description:
        'Content duration details. This field will be populated when the TargetingType is `TARGETING_TYPE_CONTENT_STREAM_TYPE`.',
    }),
  ),
  dayAndTimeDetails: Schema.optionalKey(
    DayAndTimeAssignedTargetingOptionDetailsSchema.annotate({
      description:
        'Day and time details. This field will be populated when the targeting_type is `TARGETING_TYPE_DAY_AND_TIME`.',
    }),
  ),
  deviceMakeModelDetails: Schema.optionalKey(
    DeviceMakeModelAssignedTargetingOptionDetailsSchema.annotate({
      description:
        'Device make and model details. This field will be populated when the targeting_type is `TARGETING_TYPE_DEVICE_MAKE_MODEL`.',
    }),
  ),
  deviceTypeDetails: Schema.optionalKey(
    DeviceTypeAssignedTargetingOptionDetailsSchema.annotate({
      description:
        'Device Type details. This field will be populated when the targeting_type is `TARGETING_TYPE_DEVICE_TYPE`.',
    }),
  ),
  digitalContentLabelExclusionDetails: Schema.optionalKey(
    DigitalContentLabelAssignedTargetingOptionDetailsSchema.annotate({
      description:
        "Digital content label details. This field will be populated when the targeting_type is `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION`. Digital content labels are targeting exclusions. Advertiser level digital content label exclusions, if set, are always applied in serving (even though they aren't visible in resource settings). Resource settings can exclude content labels in addition to advertiser exclusions, but can't override them. A line item won't serve if all the digital content labels are excluded.",
    }),
  ),
  environmentDetails: Schema.optionalKey(
    EnvironmentAssignedTargetingOptionDetailsSchema.annotate({
      description:
        'Environment details. This field will be populated when the targeting_type is `TARGETING_TYPE_ENVIRONMENT`.',
    }),
  ),
  exchangeDetails: Schema.optionalKey(
    ExchangeAssignedTargetingOptionDetailsSchema.annotate({
      description:
        'Exchange details. This field will be populated when the targeting_type is `TARGETING_TYPE_EXCHANGE`.',
    }),
  ),
  genderDetails: Schema.optionalKey(
    GenderAssignedTargetingOptionDetailsSchema.annotate({
      description:
        'Gender details. This field will be populated when the targeting_type is `TARGETING_TYPE_GENDER`.',
    }),
  ),
  geoRegionDetails: Schema.optionalKey(
    GeoRegionAssignedTargetingOptionDetailsSchema.annotate({
      description:
        'Geographic region details. This field will be populated when the targeting_type is `TARGETING_TYPE_GEO_REGION`.',
    }),
  ),
  householdIncomeDetails: Schema.optionalKey(
    HouseholdIncomeAssignedTargetingOptionDetailsSchema.annotate({
      description:
        'Household income details. This field will be populated when the targeting_type is `TARGETING_TYPE_HOUSEHOLD_INCOME`.',
    }),
  ),
  inheritance: Schema.optionalKey(
    Schema.Literals([
      'INHERITANCE_UNSPECIFIED',
      'NOT_INHERITED',
      'INHERITED_FROM_PARTNER',
      'INHERITED_FROM_ADVERTISER',
    ]).annotate({
      description: 'Output only. The inheritance status of the assigned targeting option.',
      readOnly: true,
    }),
  ),
  inventorySourceDetails: Schema.optionalKey(
    InventorySourceAssignedTargetingOptionDetailsSchema.annotate({
      description:
        'Inventory source details. This field will be populated when the targeting_type is `TARGETING_TYPE_INVENTORY_SOURCE`.',
    }),
  ),
  inventorySourceGroupDetails: Schema.optionalKey(
    InventorySourceGroupAssignedTargetingOptionDetailsSchema.annotate({
      description:
        'Inventory source group details. This field will be populated when the targeting_type is `TARGETING_TYPE_INVENTORY_SOURCE_GROUP`.',
    }),
  ),
  keywordDetails: Schema.optionalKey(
    KeywordAssignedTargetingOptionDetailsSchema.annotate({
      description:
        'Keyword details. This field will be populated when the targeting_type is `TARGETING_TYPE_KEYWORD`. A maximum of 5000 direct negative keywords can be assigned to a resource. No limit on number of positive keywords that can be assigned.',
    }),
  ),
  languageDetails: Schema.optionalKey(
    LanguageAssignedTargetingOptionDetailsSchema.annotate({
      description:
        'Language details. This field will be populated when the targeting_type is `TARGETING_TYPE_LANGUAGE`.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The resource name for this assigned targeting option.',
      readOnly: true,
    }),
  ),
  nativeContentPositionDetails: Schema.optionalKey(
    NativeContentPositionAssignedTargetingOptionDetailsSchema.annotate({
      description:
        'Native content position details. This field will be populated when the targeting_type is `TARGETING_TYPE_NATIVE_CONTENT_POSITION`.',
    }),
  ),
  negativeKeywordListDetails: Schema.optionalKey(
    NegativeKeywordListAssignedTargetingOptionDetailsSchema.annotate({
      description:
        'Keyword details. This field will be populated when the targeting_type is `TARGETING_TYPE_NEGATIVE_KEYWORD_LIST`. A maximum of 4 negative keyword lists can be assigned to a resource.',
    }),
  ),
  omidDetails: Schema.optionalKey(
    OmidAssignedTargetingOptionDetailsSchema.annotate({
      description:
        'Open Measurement enabled inventory details. This field will be populated when the targeting_type is `TARGETING_TYPE_OMID`.',
    }),
  ),
  onScreenPositionDetails: Schema.optionalKey(
    OnScreenPositionAssignedTargetingOptionDetailsSchema.annotate({
      description:
        'On screen position details. This field will be populated when the targeting_type is `TARGETING_TYPE_ON_SCREEN_POSITION`.',
    }),
  ),
  operatingSystemDetails: Schema.optionalKey(
    OperatingSystemAssignedTargetingOptionDetailsSchema.annotate({
      description:
        'Operating system details. This field will be populated when the targeting_type is `TARGETING_TYPE_OPERATING_SYSTEM`.',
    }),
  ),
  parentalStatusDetails: Schema.optionalKey(
    ParentalStatusAssignedTargetingOptionDetailsSchema.annotate({
      description:
        'Parental status details. This field will be populated when the targeting_type is `TARGETING_TYPE_PARENTAL_STATUS`.',
    }),
  ),
  poiDetails: Schema.optionalKey(
    PoiAssignedTargetingOptionDetailsSchema.annotate({
      description:
        'POI details. This field will be populated when the targeting_type is `TARGETING_TYPE_POI`.',
    }),
  ),
  proximityLocationListDetails: Schema.optionalKey(
    ProximityLocationListAssignedTargetingOptionDetailsSchema.annotate({
      description:
        'Proximity location list details. This field will be populated when the targeting_type is `TARGETING_TYPE_PROXIMITY_LOCATION_LIST`.',
    }),
  ),
  regionalLocationListDetails: Schema.optionalKey(
    RegionalLocationListAssignedTargetingOptionDetailsSchema.annotate({
      description:
        'Regional location list details. This field will be populated when the targeting_type is `TARGETING_TYPE_REGIONAL_LOCATION_LIST`.',
    }),
  ),
  sensitiveCategoryExclusionDetails: Schema.optionalKey(
    SensitiveCategoryAssignedTargetingOptionDetailsSchema.annotate({
      description:
        "Sensitive category details. This field will be populated when the targeting_type is `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION`. Sensitive categories are targeting exclusions. Advertiser level sensitive category exclusions, if set, are always applied in serving (even though they aren't visible in resource settings). Resource settings can exclude sensitive categories in addition to advertiser exclusions, but can't override them.",
    }),
  ),
  sessionPositionDetails: Schema.optionalKey(
    SessionPositionAssignedTargetingOptionDetailsSchema.annotate({
      description:
        'Session position details. This field will be populated when the targeting_type is `TARGETING_TYPE_SESSION_POSITION`.',
    }),
  ),
  subExchangeDetails: Schema.optionalKey(
    SubExchangeAssignedTargetingOptionDetailsSchema.annotate({
      description:
        'Sub-exchange details. This field will be populated when the targeting_type is `TARGETING_TYPE_SUB_EXCHANGE`.',
    }),
  ),
  targetingType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description: 'Output only. Identifies the type of this assigned targeting option.',
      readOnly: true,
    }),
  ),
  thirdPartyVerifierDetails: Schema.optionalKey(
    ThirdPartyVerifierAssignedTargetingOptionDetailsSchema.annotate({
      description:
        'Third party verification details. This field will be populated when the targeting_type is `TARGETING_TYPE_THIRD_PARTY_VERIFIER`.',
    }),
  ),
  urlDetails: Schema.optionalKey(
    UrlAssignedTargetingOptionDetailsSchema.annotate({
      description:
        'URL details. This field will be populated when the targeting_type is `TARGETING_TYPE_URL`.',
    }),
  ),
  userRewardedContentDetails: Schema.optionalKey(
    UserRewardedContentAssignedTargetingOptionDetailsSchema.annotate({
      description:
        'User rewarded content details. This field will be populated when the targeting_type is `TARGETING_TYPE_USER_REWARDED_CONTENT`.',
    }),
  ),
  videoPlayerSizeDetails: Schema.optionalKey(
    VideoPlayerSizeAssignedTargetingOptionDetailsSchema.annotate({
      description:
        'Video player size details. This field will be populated when the targeting_type is `TARGETING_TYPE_VIDEO_PLAYER_SIZE`.',
    }),
  ),
  viewabilityDetails: Schema.optionalKey(
    ViewabilityAssignedTargetingOptionDetailsSchema.annotate({
      description:
        'Viewability details. This field will be populated when the targeting_type is `TARGETING_TYPE_VIEWABILITY`. You can only target one viewability option per resource.',
    }),
  ),
  youtubeChannelDetails: Schema.optionalKey(
    YoutubeChannelAssignedTargetingOptionDetailsSchema.annotate({
      description:
        'YouTube channel details. This field will be populated when the targeting_type is `TARGETING_TYPE_YOUTUBE_CHANNEL`.',
    }),
  ),
  youtubeVideoDetails: Schema.optionalKey(
    YoutubeVideoAssignedTargetingOptionDetailsSchema.annotate({
      description:
        'YouTube video details. This field will be populated when the targeting_type is `TARGETING_TYPE_YOUTUBE_VIDEO`.',
    }),
  ),
}).annotate({
  description:
    'A single assigned targeting option, which defines the state of a targeting option for an entity with targeting settings.',
})

export type AssignedTargetingOption = Schema.Schema.Type<typeof AssignedTargetingOptionSchema>

export const AssignedUserRoleSchema = Schema.Struct({
  advertiserId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the advertiser that the assigend user role applies to.',
    }),
  ),
  assignedUserRoleId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The ID of the assigned user role.',
      readOnly: true,
    }),
  ),
  partnerId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the partner that the assigned user role applies to.',
    }),
  ),
  userRole: Schema.optionalKey(
    Schema.Literals([
      'USER_ROLE_UNSPECIFIED',
      'ADMIN',
      'ADMIN_PARTNER_CLIENT',
      'STANDARD',
      'STANDARD_PLANNER',
      'STANDARD_PLANNER_LIMITED',
      'STANDARD_PARTNER_CLIENT',
      'READ_ONLY',
      'REPORTING_ONLY',
      'LIMITED_REPORTING_ONLY',
      'CREATIVE',
      'CREATIVE_ADMIN',
    ]).annotate({ description: 'Required. The user role to assign to a user for the entity.' }),
  ),
}).annotate({
  description:
    "A single assigned user role, which defines a user's authorized interaction with a specified partner or advertiser.",
})

export type AssignedUserRole = Schema.Schema.Type<typeof AssignedUserRoleSchema>

export const YoutubeVideoDetailsSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The YouTube video ID which can be searched on YouTube webpage.',
    }),
  ),
  unavailableReason: Schema.optionalKey(
    Schema.Literals([
      'VIDEO_UNAVAILABLE_REASON_UNSPECIFIED',
      'VIDEO_UNAVAILABLE_REASON_PRIVATE',
      'VIDEO_UNAVAILABLE_REASON_DELETED',
    ]).annotate({ description: 'The reason why the video data is not available.' }),
  ),
}).annotate({ description: 'Details of a YouTube video.' })

export type YoutubeVideoDetails = Schema.Schema.Type<typeof YoutubeVideoDetailsSchema>

export const AudioAdSchema = Schema.Struct({
  displayUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The webpage address that appears with the ad.' }),
  ),
  finalUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL address of the webpage that people reach after they click the ad.',
    }),
  ),
  trackingUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL address loaded in the background for tracking purposes.',
    }),
  ),
  video: Schema.optionalKey(
    YoutubeVideoDetailsSchema.annotate({ description: 'The YouTube video of the ad.' }),
  ),
}).annotate({ description: 'Details for an audio ad.' })

export type AudioAd = Schema.Schema.Type<typeof AudioAdSchema>

export const AudioContentTypeTargetingOptionDetailsSchema = Schema.Struct({
  audioContentType: Schema.optionalKey(
    Schema.Literals([
      'AUDIO_CONTENT_TYPE_UNSPECIFIED',
      'AUDIO_CONTENT_TYPE_UNKNOWN',
      'AUDIO_CONTENT_TYPE_MUSIC',
      'AUDIO_CONTENT_TYPE_BROADCAST',
      'AUDIO_CONTENT_TYPE_PODCAST',
    ]).annotate({ description: 'Output only. The audio content type.', readOnly: true }),
  ),
}).annotate({
  description:
    'Represents a targetable audio content type. This will be populated in the audio_content_type_details field when targeting_type is `TARGETING_TYPE_AUDIO_CONTENT_TYPE`.',
})

export type AudioContentTypeTargetingOptionDetails = Schema.Schema.Type<
  typeof AudioContentTypeTargetingOptionDetailsSchema
>

export const AudioVideoOffsetSchema = Schema.Struct({
  percentage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The offset in percentage of the audio or video duration.',
    }),
  ),
  seconds: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The offset in seconds from the start of the audio or video.',
    }),
  ),
}).annotate({ description: 'The length an audio or a video has been played.' })

export type AudioVideoOffset = Schema.Schema.Type<typeof AudioVideoOffsetSchema>

export const AuditAdvertiserResponseSchema = Schema.Struct({
  adGroupCriteriaCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The number of individual targeting options from the following targeting types that are assigned to a line item under this advertiser. These individual targeting options count towards the limit of 4500000 ad group targeting options per advertiser. Qualifying Targeting types: * Channels, URLs, apps, and collections * Demographic * Google Audiences, including Affinity, Custom Affinity, and In-market audiences * Inventory source * Keyword * Mobile app category * User lists * Video targeting * Viewability',
    }),
  ),
  campaignCriteriaCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The number of individual targeting options from the following targeting types that are assigned to a line item under this advertiser. These individual targeting options count towards the limit of 900000 campaign targeting options per advertiser. Qualifying Targeting types: * Position * Browser * Connection speed * Day and time * Device and operating system * Digital content label * Sensitive categories * Environment * Geography, including business chains and proximity * ISP * Language * Third-party verification',
    }),
  ),
  channelsCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The number of channels created under this advertiser. These channels count towards the limit of 1000 channels per advertiser.',
    }),
  ),
  negativeKeywordListsCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The number of negative keyword lists created under this advertiser. These negative keyword lists count towards the limit of 20 negative keyword lists per advertiser.',
    }),
  ),
  negativelyTargetedChannelsCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The number of negatively targeted channels created under this advertiser. These negatively targeted channels count towards the limit of 5 negatively targeted channels per advertiser.',
    }),
  ),
  usedCampaignsCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The number of ACTIVE and PAUSED campaigns under this advertiser. These campaigns count towards the limit of 9999 campaigns per advertiser.',
    }),
  ),
  usedInsertionOrdersCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The number of ACTIVE, PAUSED and DRAFT insertion orders under this advertiser. These insertion orders count towards the limit of 9999 insertion orders per advertiser.',
    }),
  ),
  usedLineItemsCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The number of ACTIVE, PAUSED, and DRAFT line items under this advertiser. These line items count towards the limit of 9999 line items per advertiser.',
    }),
  ),
}).annotate({ description: 'Response message for AdvertiserService.AuditAdvertiser.' })

export type AuditAdvertiserResponse = Schema.Schema.Type<typeof AuditAdvertiserResponseSchema>

export const AuthorizedSellerStatusTargetingOptionDetailsSchema = Schema.Struct({
  authorizedSellerStatus: Schema.optionalKey(
    Schema.Literals([
      'AUTHORIZED_SELLER_STATUS_UNSPECIFIED',
      'AUTHORIZED_SELLER_STATUS_AUTHORIZED_DIRECT_SELLERS_ONLY',
      'AUTHORIZED_SELLER_STATUS_AUTHORIZED_AND_NON_PARTICIPATING_PUBLISHERS',
    ]).annotate({ description: 'Output only. The authorized seller status.', readOnly: true }),
  ),
}).annotate({
  description:
    'Represents a targetable authorized seller status. This will be populated in the authorized_seller_status_details field when targeting_type is `TARGETING_TYPE_AUTHORIZED_SELLER_STATUS`.',
})

export type AuthorizedSellerStatusTargetingOptionDetails = Schema.Schema.Type<
  typeof AuthorizedSellerStatusTargetingOptionDetailsSchema
>

export const FixedBidStrategySchema = Schema.Struct({
  bidAmountMicros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The fixed bid amount, in micros of the advertiser's currency. For insertion order entity, bid_amount_micros should be set as 0. For line item entity, bid_amount_micros must be greater than or equal to billable unit of the given currency and smaller than or equal to the upper limit 1000000000. For example, 1500000 represents 1.5 standard units of the currency.",
    }),
  ),
}).annotate({ description: 'A strategy that uses a fixed bidding price.' })

export type FixedBidStrategy = Schema.Schema.Type<typeof FixedBidStrategySchema>

export const MaximizeSpendBidStrategySchema = Schema.Struct({
  customBiddingAlgorithmId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the Custom Bidding Algorithm used by this strategy. Only applicable when performance_goal_type is set to `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CUSTOM_ALGO`.',
    }),
  ),
  maxAverageCpmBidAmountMicros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The maximum average CPM that may be bid, in micros of the advertiser's currency. Must be greater than or equal to a billable unit of the given currency. For example, 1500000 represents 1.5 standard units of the currency.",
    }),
  ),
  performanceGoalType: Schema.optionalKey(
    Schema.Literals([
      'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_UNSPECIFIED',
      'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPA',
      'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPC',
      'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_VIEWABLE_CPM',
      'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CUSTOM_ALGO',
      'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CIVA',
      'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_IVO_TEN',
      'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_AV_VIEWED',
    ]).annotate({
      description:
        'Required. The type of the performance goal that the bidding strategy tries to minimize while spending the full budget. `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_VIEWABLE_CPM` is not supported for this strategy.',
    }),
  ),
  raiseBidForDeals: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the strategy takes deal floor prices into account.',
    }),
  ),
}).annotate({
  description:
    'A strategy that automatically adjusts the bid to optimize a specified performance goal while spending the full budget.',
})

export type MaximizeSpendBidStrategy = Schema.Schema.Type<typeof MaximizeSpendBidStrategySchema>

export const PerformanceGoalBidStrategySchema = Schema.Struct({
  customBiddingAlgorithmId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the Custom Bidding Algorithm used by this strategy. Only applicable when performance_goal_type is set to `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CUSTOM_ALGO`.',
    }),
  ),
  maxAverageCpmBidAmountMicros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The maximum average CPM that may be bid, in micros of the advertiser's currency. Must be greater than or equal to a billable unit of the given currency. Not applicable when performance_goal_type is set to `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_VIEWABLE_CPM`. For example, 1500000 represents 1.5 standard units of the currency.",
    }),
  ),
  performanceGoalAmountMicros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The performance goal the bidding strategy will attempt to meet or beat, in micros of the advertiser's currency or in micro of the ROAS (Return On Advertising Spend) value which is also based on advertiser's currency. Must be greater than or equal to a billable unit of the given currency and smaller or equal to upper bounds. Each performance_goal_type has its upper bound: * when performance_goal_type is `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPA`, upper bound is 10000.00 USD. * when performance_goal_type is `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPC`, upper bound is 1000.00 USD. * when performance_goal_type is `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_VIEWABLE_CPM`, upper bound is 1000.00 USD. * when performance_goal_type is `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CUSTOM_ALGO`, upper bound is 1000.00 and lower bound is 0.01. Example: If set to `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_VIEWABLE_CPM`, the bid price will be based on the probability that each available impression will be viewable. For example, if viewable CPM target is $2 and an impression is 40% likely to be viewable, the bid price will be $0.80 CPM (40% of $2). For example, 1500000 represents 1.5 standard units of the currency or ROAS value.",
    }),
  ),
  performanceGoalType: Schema.optionalKey(
    Schema.Literals([
      'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_UNSPECIFIED',
      'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPA',
      'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPC',
      'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_VIEWABLE_CPM',
      'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CUSTOM_ALGO',
      'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CIVA',
      'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_IVO_TEN',
      'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_AV_VIEWED',
    ]).annotate({
      description:
        'Required. The type of the performance goal that the bidding strategy will try to meet or beat. For line item level usage, the value must be one of: * `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPA` * `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPC` * `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_VIEWABLE_CPM` * `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CUSTOM_ALGO`.',
    }),
  ),
}).annotate({
  description:
    'A strategy that automatically adjusts the bid to meet or beat a specified performance goal.',
})

export type PerformanceGoalBidStrategy = Schema.Schema.Type<typeof PerformanceGoalBidStrategySchema>

export const BiddingStrategySchema = Schema.Struct({
  fixedBid: Schema.optionalKey(
    FixedBidStrategySchema.annotate({ description: 'A strategy that uses a fixed bid price.' }),
  ),
  maximizeSpendAutoBid: Schema.optionalKey(
    MaximizeSpendBidStrategySchema.annotate({
      description:
        'A strategy that automatically adjusts the bid to optimize to your performance goal while spending the full budget. At insertion order level, the markup_type of line items cannot be set to `PARTNER_REVENUE_MODEL_MARKUP_TYPE_CPM`. In addition, when performance_goal_type is one of: * `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPA` * `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPC` * `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_AV_VIEWED` , the line_item_type of the insertion order line items must be either: * `LINE_ITEM_TYPE_DISPLAY_DEFAULT` * `LINE_ITEM_TYPE_VIDEO_DEFAULT` , and when performance_goal_type is either: * `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CIVA` * `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_IVO_TEN` the line_item_type of the insertion order line items must be `LINE_ITEM_TYPE_VIDEO_DEFAULT`.',
    }),
  ),
  performanceGoalAutoBid: Schema.optionalKey(
    PerformanceGoalBidStrategySchema.annotate({
      description:
        'A strategy that automatically adjusts the bid to meet or beat a specified performance goal. It is to be used only for a line item entity.',
    }),
  ),
}).annotate({
  description: 'Settings that control the bid strategy. Bid strategy determines the bid price.',
})

export type BiddingStrategy = Schema.Schema.Type<typeof BiddingStrategySchema>

export const BrowserTargetingOptionDetailsSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The display name of the browser.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Represents a targetable browser. This will be populated in the browser_details field when targeting_type is `TARGETING_TYPE_BROWSER`.',
})

export type BrowserTargetingOptionDetails = Schema.Schema.Type<
  typeof BrowserTargetingOptionDetailsSchema
>

export const PrismaCpeCodeSchema = Schema.Struct({
  prismaClientCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Prisma client code.' }),
  ),
  prismaEstimateCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Prisma estimate code.' }),
  ),
  prismaProductCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Prisma product code.' }),
  ),
}).annotate({
  description:
    'Google Payments Center supports searching and filtering on the component fields of this code.',
})

export type PrismaCpeCode = Schema.Schema.Type<typeof PrismaCpeCodeSchema>

export const BudgetSummarySchema = Schema.Struct({
  externalBudgetId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Corresponds to the external_budget_id of a campaign budget. If the value is not set in the campaign budget, this field will be empty.',
    }),
  ),
  preTaxAmountMicros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The sum of charges made under this budget before taxes, in micros of the invoice's currency. For example, if currency_code is `USD`, then 1000000 represents one US dollar.",
    }),
  ),
  prismaCpeCode: Schema.optionalKey(
    PrismaCpeCodeSchema.annotate({
      description:
        'Relevant client, product, and estimate codes from the Mediaocean Prisma tool. Only applicable for campaign budgets with an external_budget_source of EXTERNAL_BUDGET_SOURCE_MEDIA_OCEAN.',
    }),
  ),
  taxAmountMicros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The amount of tax applied to charges under this budget, in micros of the invoice's currency. For example, if currency_code is `USD`, then 1000000 represents one US dollar.",
    }),
  ),
  totalAmountMicros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The total sum of charges made under this budget, including tax, in micros of the invoice's currency. For example, if currency_code is `USD`, then 1000000 represents one US dollar.",
    }),
  ),
}).annotate({ description: 'Summarized information of an individual campaign budget.' })

export type BudgetSummary = Schema.Schema.Type<typeof BudgetSummarySchema>

export const CreateAssignedTargetingOptionsRequestSchema = Schema.Struct({
  assignedTargetingOptions: Schema.optionalKey(
    Schema.Array(AssignedTargetingOptionSchema).annotate({
      description: 'Required. The assigned targeting options to create and add.',
    }),
  ),
  targetingType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description: 'Required. Identifies the type of this assigned targeting option.',
    }),
  ),
}).annotate({
  description:
    'A request listing which assigned targeting options of a given targeting type should be created and added.',
})

export type CreateAssignedTargetingOptionsRequest = Schema.Schema.Type<
  typeof CreateAssignedTargetingOptionsRequestSchema
>

export const DeleteAssignedTargetingOptionsRequestSchema = Schema.Struct({
  assignedTargetingOptionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Required. The assigned targeting option IDs to delete.',
    }),
  ),
  targetingType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description: 'Required. Identifies the type of this assigned targeting option.',
    }),
  ),
}).annotate({
  description:
    'A request listing which assigned targeting options of a given targeting type should be deleted.',
})

export type DeleteAssignedTargetingOptionsRequest = Schema.Schema.Type<
  typeof DeleteAssignedTargetingOptionsRequestSchema
>

export const BulkEditAdvertiserAssignedTargetingOptionsRequestSchema = Schema.Struct({
  createRequests: Schema.optionalKey(
    Schema.Array(CreateAssignedTargetingOptionsRequestSchema).annotate({
      description:
        'The assigned targeting options to create in batch, specified as a list of `CreateAssignedTargetingOptionsRequest`. Supported targeting types: * `TARGETING_TYPE_CHANNEL` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_OMID` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION`',
    }),
  ),
  deleteRequests: Schema.optionalKey(
    Schema.Array(DeleteAssignedTargetingOptionsRequestSchema).annotate({
      description:
        'The assigned targeting options to delete in batch, specified as a list of `DeleteAssignedTargetingOptionsRequest`. Supported targeting types: * `TARGETING_TYPE_CHANNEL` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_OMID` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION`',
    }),
  ),
}).annotate({ description: 'Request message for BulkEditAdvertiserAssignedTargetingOptions.' })

export type BulkEditAdvertiserAssignedTargetingOptionsRequest = Schema.Schema.Type<
  typeof BulkEditAdvertiserAssignedTargetingOptionsRequestSchema
>

export const BulkEditAdvertiserAssignedTargetingOptionsResponseSchema = Schema.Struct({
  createdAssignedTargetingOptions: Schema.optionalKey(
    Schema.Array(AssignedTargetingOptionSchema).annotate({
      description:
        'The list of assigned targeting options that have been successfully created. This list will be absent if empty.',
    }),
  ),
})

export type BulkEditAdvertiserAssignedTargetingOptionsResponse = Schema.Schema.Type<
  typeof BulkEditAdvertiserAssignedTargetingOptionsResponseSchema
>

export const BulkEditAssignedInventorySourcesRequestSchema = Schema.Struct({
  advertiserId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the advertiser that owns the parent inventory source group. The parent partner does not have access to these assigned inventory sources.',
    }),
  ),
  createdAssignedInventorySources: Schema.optionalKey(
    Schema.Array(AssignedInventorySourceSchema).annotate({
      description:
        'The assigned inventory sources to create in bulk, specified as a list of AssignedInventorySources.',
    }),
  ),
  deletedAssignedInventorySources: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The IDs of the assigned inventory sources to delete in bulk, specified as a list of assigned_inventory_source_ids.',
    }),
  ),
  partnerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the partner that owns the inventory source group. Only this partner has write access to these assigned inventory sources.',
    }),
  ),
}).annotate({ description: 'Request message for AssignedInventorySourceService.BulkEdit.' })

export type BulkEditAssignedInventorySourcesRequest = Schema.Schema.Type<
  typeof BulkEditAssignedInventorySourcesRequestSchema
>

export const BulkEditAssignedInventorySourcesResponseSchema = Schema.Struct({
  assignedInventorySources: Schema.optionalKey(
    Schema.Array(AssignedInventorySourceSchema).annotate({
      description:
        'The list of assigned inventory sources that have been successfully created. This list will be absent if empty.',
    }),
  ),
}).annotate({ description: 'Response message for AssignedInventorySourceService.BulkEdit.' })

export type BulkEditAssignedInventorySourcesResponse = Schema.Schema.Type<
  typeof BulkEditAssignedInventorySourcesResponseSchema
>

export const BulkEditAssignedLocationsRequestSchema = Schema.Struct({
  createdAssignedLocations: Schema.optionalKey(
    Schema.Array(AssignedLocationSchema).annotate({
      description:
        'The assigned locations to create in bulk, specified as a list of AssignedLocations.',
    }),
  ),
  deletedAssignedLocations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The IDs of the assigned locations to delete in bulk, specified as a list of assigned_location_ids.',
    }),
  ),
}).annotate({
  description: 'Request message for AssignedLocationService.BulkEditAssignedLocations.',
})

export type BulkEditAssignedLocationsRequest = Schema.Schema.Type<
  typeof BulkEditAssignedLocationsRequestSchema
>

export const BulkEditAssignedLocationsResponseSchema = Schema.Struct({
  assignedLocations: Schema.optionalKey(
    Schema.Array(AssignedLocationSchema).annotate({
      description:
        'The list of assigned locations that have been successfully created. This list will be absent if empty.',
    }),
  ),
}).annotate({
  description: 'Response message for AssignedLocationService.BulkEditAssignedLocations.',
})

export type BulkEditAssignedLocationsResponse = Schema.Schema.Type<
  typeof BulkEditAssignedLocationsResponseSchema
>

export const BulkEditAssignedTargetingOptionsRequestSchema = Schema.Struct({
  createRequests: Schema.optionalKey(
    Schema.Array(CreateAssignedTargetingOptionsRequestSchema).annotate({
      description:
        'The assigned targeting options to create in batch, specified as a list of CreateAssignedTargetingOptionsRequest. Supported targeting types include: * `TARGETING_TYPE_AGE_RANGE` * `TARGETING_TYPE_APP` * `TARGETING_TYPE_APP_CATEGORY` * `TARGETING_TYPE_AUDIENCE_GROUP` * `TARGETING_TYPE_AUDIO_CONTENT_TYPE` * `TARGETING_TYPE_AUTHORIZED_SELLER_STATUS` * `TARGETING_TYPE_BROWSER` * `TARGETING_TYPE_BUSINESS_CHAIN` * `TARGETING_TYPE_CARRIER_AND_ISP` * `TARGETING_TYPE_CATEGORY` * `TARGETING_TYPE_CHANNEL` * `TARGETING_TYPE_CONTENT_DURATION` * `TARGETING_TYPE_CONTENT_GENRE` * `TARGETING_TYPE_CONTENT_INSTREAM_POSITION` * `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION` * `TARGETING_TYPE_CONTENT_STREAM_TYPE` * `TARGETING_TYPE_DAY_AND_TIME` * `TARGETING_TYPE_DEVICE_MAKE_MODEL` * `TARGETING_TYPE_DEVICE_TYPE` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_ENVIRONMENT` * `TARGETING_TYPE_EXCHANGE` * `TARGETING_TYPE_GENDER` * `TARGETING_TYPE_GEO_REGION` * `TARGETING_TYPE_HOUSEHOLD_INCOME` * `TARGETING_TYPE_INVENTORY_SOURCE` * `TARGETING_TYPE_INVENTORY_SOURCE_GROUP` * `TARGETING_TYPE_KEYWORD` * `TARGETING_TYPE_LANGUAGE` * `TARGETING_TYPE_NATIVE_CONTENT_POSITION` * `TARGETING_TYPE_NEGATIVE_KEYWORD_LIST` * `TARGETING_TYPE_OMID` * `TARGETING_TYPE_ON_SCREEN_POSITION` * `TARGETING_TYPE_OPERATING_SYSTEM` * `TARGETING_TYPE_PARENTAL_STATUS` * `TARGETING_TYPE_POI` * `TARGETING_TYPE_PROXIMITY_LOCATION_LIST` * `TARGETING_TYPE_REGIONAL_LOCATION_LIST` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION` * `TARGETING_TYPE_SUB_EXCHANGE` * `TARGETING_TYPE_THIRD_PARTY_VERIFIER` * `TARGETING_TYPE_URL` * `TARGETING_TYPE_USER_REWARDED_CONTENT` * `TARGETING_TYPE_VIDEO_PLAYER_SIZE` * `TARGETING_TYPE_VIEWABILITY`',
    }),
  ),
  deleteRequests: Schema.optionalKey(
    Schema.Array(DeleteAssignedTargetingOptionsRequestSchema).annotate({
      description:
        'The assigned targeting options to delete in batch, specified as a list of DeleteAssignedTargetingOptionsRequest. Supported targeting types include: * `TARGETING_TYPE_AGE_RANGE` * `TARGETING_TYPE_APP` * `TARGETING_TYPE_APP_CATEGORY` * `TARGETING_TYPE_AUDIENCE_GROUP` * `TARGETING_TYPE_AUDIO_CONTENT_TYPE` * `TARGETING_TYPE_AUTHORIZED_SELLER_STATUS` * `TARGETING_TYPE_BROWSER` * `TARGETING_TYPE_BUSINESS_CHAIN` * `TARGETING_TYPE_CARRIER_AND_ISP` * `TARGETING_TYPE_CATEGORY` * `TARGETING_TYPE_CHANNEL` * `TARGETING_TYPE_CONTENT_DURATION` * `TARGETING_TYPE_CONTENT_GENRE` * `TARGETING_TYPE_CONTENT_INSTREAM_POSITION` * `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION` * `TARGETING_TYPE_CONTENT_STREAM_TYPE` * `TARGETING_TYPE_DAY_AND_TIME` * `TARGETING_TYPE_DEVICE_MAKE_MODEL` * `TARGETING_TYPE_DEVICE_TYPE` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_ENVIRONMENT` * `TARGETING_TYPE_EXCHANGE` * `TARGETING_TYPE_GENDER` * `TARGETING_TYPE_GEO_REGION` * `TARGETING_TYPE_HOUSEHOLD_INCOME` * `TARGETING_TYPE_INVENTORY_SOURCE` * `TARGETING_TYPE_INVENTORY_SOURCE_GROUP` * `TARGETING_TYPE_KEYWORD` * `TARGETING_TYPE_LANGUAGE` * `TARGETING_TYPE_NATIVE_CONTENT_POSITION` * `TARGETING_TYPE_NEGATIVE_KEYWORD_LIST` * `TARGETING_TYPE_OMID` * `TARGETING_TYPE_ON_SCREEN_POSITION` * `TARGETING_TYPE_OPERATING_SYSTEM` * `TARGETING_TYPE_PARENTAL_STATUS` * `TARGETING_TYPE_POI` * `TARGETING_TYPE_PROXIMITY_LOCATION_LIST` * `TARGETING_TYPE_REGIONAL_LOCATION_LIST` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION` * `TARGETING_TYPE_SUB_EXCHANGE` * `TARGETING_TYPE_THIRD_PARTY_VERIFIER` * `TARGETING_TYPE_URL` * `TARGETING_TYPE_USER_REWARDED_CONTENT` * `TARGETING_TYPE_VIDEO_PLAYER_SIZE` * `TARGETING_TYPE_VIEWABILITY`',
    }),
  ),
  lineItemIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Required. The ID of the line items whose targeting is being updated.',
    }),
  ),
}).annotate({ description: 'Request message for BulkEditLineItemsAssignedTargetingOptions.' })

export type BulkEditAssignedTargetingOptionsRequest = Schema.Schema.Type<
  typeof BulkEditAssignedTargetingOptionsRequestSchema
>

export const StatusSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The status code, which should be an enum value of google.rpc.Code.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
    }),
  ),
}).annotate({
  description:
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
})

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const BulkEditAssignedTargetingOptionsResponseSchema = Schema.Struct({
  errors: Schema.optionalKey(
    Schema.Array(StatusSchema).annotate({
      description: 'The error information for each line item that failed to update.',
    }),
  ),
  failedLineItemIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Output only. The IDs of the line items which failed.',
      readOnly: true,
    }),
  ),
  updatedLineItemIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Output only. The IDs of the line items which successfully updated.',
      readOnly: true,
    }),
  ),
})

export type BulkEditAssignedTargetingOptionsResponse = Schema.Schema.Type<
  typeof BulkEditAssignedTargetingOptionsResponseSchema
>

export const BulkEditAssignedUserRolesRequestSchema = Schema.Struct({
  createdAssignedUserRoles: Schema.optionalKey(
    Schema.Array(AssignedUserRoleSchema).annotate({
      description:
        'The assigned user roles to create in batch, specified as a list of AssignedUserRoles.',
    }),
  ),
  deletedAssignedUserRoles: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The assigned user roles to delete in batch, specified as a list of assigned_user_role_ids. The format of assigned_user_role_id is `entityType-entityid`, for example `partner-123`.',
    }),
  ),
}).annotate({ description: 'Request message for BulkEditAssignedUserRoles.' })

export type BulkEditAssignedUserRolesRequest = Schema.Schema.Type<
  typeof BulkEditAssignedUserRolesRequestSchema
>

export const BulkEditAssignedUserRolesResponseSchema = Schema.Struct({
  createdAssignedUserRoles: Schema.optionalKey(
    Schema.Array(AssignedUserRoleSchema).annotate({
      description:
        'The list of assigned user roles that have been successfully created. This list will be absent if empty.',
    }),
  ),
})

export type BulkEditAssignedUserRolesResponse = Schema.Schema.Type<
  typeof BulkEditAssignedUserRolesResponseSchema
>

export const NegativeKeywordSchema = Schema.Struct({
  keywordValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Immutable. The negatively targeted keyword, for example `car insurance`. Must be UTF-8 encoded with a maximum size of 255 bytes. Maximum number of characters is 80. Maximum number of words is 10. Valid characters are restricted to ASCII characters only. The only URL-escaping permitted is for representing whitespace between words. Leading or trailing whitespace is ignored.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The resource name of the negative keyword.',
      readOnly: true,
    }),
  ),
}).annotate({
  description: 'A negatively targeted keyword that belongs to a negative keyword list.',
})

export type NegativeKeyword = Schema.Schema.Type<typeof NegativeKeywordSchema>

export const BulkEditNegativeKeywordsRequestSchema = Schema.Struct({
  createdNegativeKeywords: Schema.optionalKey(
    Schema.Array(NegativeKeywordSchema).annotate({
      description:
        'The negative keywords to create in batch, specified as a list of NegativeKeywords.',
    }),
  ),
  deletedNegativeKeywords: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The negative keywords to delete in batch, specified as a list of keyword_values.',
    }),
  ),
}).annotate({ description: 'Request message for NegativeKeywordService.BulkEditNegativeKeywords.' })

export type BulkEditNegativeKeywordsRequest = Schema.Schema.Type<
  typeof BulkEditNegativeKeywordsRequestSchema
>

export const BulkEditNegativeKeywordsResponseSchema = Schema.Struct({
  negativeKeywords: Schema.optionalKey(
    Schema.Array(NegativeKeywordSchema).annotate({
      description:
        'The list of negative keywords that have been successfully created. This list will be absent if empty.',
    }),
  ),
}).annotate({
  description: 'Response message for NegativeKeywordService.BulkEditNegativeKeywords.',
})

export type BulkEditNegativeKeywordsResponse = Schema.Schema.Type<
  typeof BulkEditNegativeKeywordsResponseSchema
>

export const BulkEditPartnerAssignedTargetingOptionsRequestSchema = Schema.Struct({
  createRequests: Schema.optionalKey(
    Schema.Array(CreateAssignedTargetingOptionsRequestSchema).annotate({
      description:
        'The assigned targeting options to create in batch, specified as a list of `CreateAssignedTargetingOptionsRequest`. Supported targeting types: * `TARGETING_TYPE_CHANNEL`',
    }),
  ),
  deleteRequests: Schema.optionalKey(
    Schema.Array(DeleteAssignedTargetingOptionsRequestSchema).annotate({
      description:
        'The assigned targeting options to delete in batch, specified as a list of `DeleteAssignedTargetingOptionsRequest`. Supported targeting types: * `TARGETING_TYPE_CHANNEL`',
    }),
  ),
}).annotate({ description: 'Request message for BulkEditPartnerAssignedTargetingOptions.' })

export type BulkEditPartnerAssignedTargetingOptionsRequest = Schema.Schema.Type<
  typeof BulkEditPartnerAssignedTargetingOptionsRequestSchema
>

export const BulkEditPartnerAssignedTargetingOptionsResponseSchema = Schema.Struct({
  createdAssignedTargetingOptions: Schema.optionalKey(
    Schema.Array(AssignedTargetingOptionSchema).annotate({
      description:
        'The list of assigned targeting options that have been successfully created. This list will be absent if empty.',
    }),
  ),
})

export type BulkEditPartnerAssignedTargetingOptionsResponse = Schema.Schema.Type<
  typeof BulkEditPartnerAssignedTargetingOptionsResponseSchema
>

export const SiteSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The resource name of the site.',
      readOnly: true,
    }),
  ),
  urlOrAppId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The app ID or URL of the site. Must be UTF-8 encoded with a maximum length of 240 bytes.',
    }),
  ),
}).annotate({ description: 'A single site. Sites are apps or websites belonging to a channel.' })

export type Site = Schema.Schema.Type<typeof SiteSchema>

export const BulkEditSitesRequestSchema = Schema.Struct({
  advertiserId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the advertiser that owns the parent channel.',
    }),
  ),
  createdSites: Schema.optionalKey(
    Schema.Array(SiteSchema).annotate({
      description: 'The sites to create in batch, specified as a list of Sites.',
    }),
  ),
  deletedSites: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The sites to delete in batch, specified as a list of site url_or_app_ids.',
    }),
  ),
  partnerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the partner that owns the parent channel.' }),
  ),
}).annotate({ description: 'Request message for SiteService.BulkEditSites.' })

export type BulkEditSitesRequest = Schema.Schema.Type<typeof BulkEditSitesRequestSchema>

export const BulkEditSitesResponseSchema = Schema.Struct({
  sites: Schema.optionalKey(
    Schema.Array(SiteSchema).annotate({
      description:
        'The list of sites that have been successfully created. This list will be absent if empty.',
    }),
  ),
}).annotate({ description: 'Response message for SiteService.BulkEditSites.' })

export type BulkEditSitesResponse = Schema.Schema.Type<typeof BulkEditSitesResponseSchema>

export const YoutubeAdGroupAssignedTargetingOptionSchema = Schema.Struct({
  assignedTargetingOption: Schema.optionalKey(
    AssignedTargetingOptionSchema.annotate({
      description: 'The assigned targeting option resource.',
    }),
  ),
  youtubeAdGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the youtube ad group the assigned targeting option is assigned to.',
    }),
  ),
}).annotate({
  description:
    'Wrapper object associating an assigned_targeting_option resource and the youtube ad group it is assigned to.',
})

export type YoutubeAdGroupAssignedTargetingOption = Schema.Schema.Type<
  typeof YoutubeAdGroupAssignedTargetingOptionSchema
>

export const BulkListAdGroupAssignedTargetingOptionsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent call to `BulkListAdGroupAssignedTargetingOptions` to fetch the next page of results. This token will be absent if there are no more youtube_ad_group_assigned_targeting_options to return.',
    }),
  ),
  youtubeAdGroupAssignedTargetingOptions: Schema.optionalKey(
    Schema.Array(YoutubeAdGroupAssignedTargetingOptionSchema).annotate({
      description:
        'The list of wrapper objects, each providing an assigned targeting option and the youtube ad group it is assigned to. This list will be absent if empty.',
    }),
  ),
})

export type BulkListAdGroupAssignedTargetingOptionsResponse = Schema.Schema.Type<
  typeof BulkListAdGroupAssignedTargetingOptionsResponseSchema
>

export const BulkListAdvertiserAssignedTargetingOptionsResponseSchema = Schema.Struct({
  assignedTargetingOptions: Schema.optionalKey(
    Schema.Array(AssignedTargetingOptionSchema).annotate({
      description: 'The list of assigned targeting options. This list will be absent if empty.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent BulkListAdvertiserAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
    }),
  ),
})

export type BulkListAdvertiserAssignedTargetingOptionsResponse = Schema.Schema.Type<
  typeof BulkListAdvertiserAssignedTargetingOptionsResponseSchema
>

export const LineItemAssignedTargetingOptionSchema = Schema.Struct({
  assignedTargetingOption: Schema.optionalKey(
    AssignedTargetingOptionSchema.annotate({
      description: 'The assigned targeting option resource.',
    }),
  ),
  lineItemId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the line item the assigned targeting option is assigned to.',
    }),
  ),
}).annotate({
  description:
    'Wrapper object associating an assigned_targeting_option resource and the line item it is assigned to.',
})

export type LineItemAssignedTargetingOption = Schema.Schema.Type<
  typeof LineItemAssignedTargetingOptionSchema
>

export const BulkListAssignedTargetingOptionsResponseSchema = Schema.Struct({
  lineItemAssignedTargetingOptions: Schema.optionalKey(
    Schema.Array(LineItemAssignedTargetingOptionSchema).annotate({
      description:
        'The list of wrapper objects, each providing an assigned targeting option and the line item it is assigned to. This list will be absent if empty.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent call to `BulkListAssignedTargetingOptions` to fetch the next page of results. This token will be absent if there are no more line_item_assigned_targeting_options to return.',
    }),
  ),
})

export type BulkListAssignedTargetingOptionsResponse = Schema.Schema.Type<
  typeof BulkListAssignedTargetingOptionsResponseSchema
>

export const BulkListCampaignAssignedTargetingOptionsResponseSchema = Schema.Struct({
  assignedTargetingOptions: Schema.optionalKey(
    Schema.Array(AssignedTargetingOptionSchema).annotate({
      description: 'The list of assigned targeting options. This list will be absent if empty.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent BulkListCampaignAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
    }),
  ),
}).annotate({ description: 'Response message for BulkListCampaignAssignedTargetingOptions.' })

export type BulkListCampaignAssignedTargetingOptionsResponse = Schema.Schema.Type<
  typeof BulkListCampaignAssignedTargetingOptionsResponseSchema
>

export const BulkListInsertionOrderAssignedTargetingOptionsResponseSchema = Schema.Struct({
  assignedTargetingOptions: Schema.optionalKey(
    Schema.Array(AssignedTargetingOptionSchema).annotate({
      description: 'The list of assigned targeting options. This list will be absent if empty.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent BulkListInsertionOrderAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
    }),
  ),
}).annotate({ description: 'Response message for BulkListInsertionOrderAssignedTargetingOptions.' })

export type BulkListInsertionOrderAssignedTargetingOptionsResponse = Schema.Schema.Type<
  typeof BulkListInsertionOrderAssignedTargetingOptionsResponseSchema
>

export const LineItemBudgetSchema = Schema.Struct({
  budgetAllocationType: Schema.optionalKey(
    Schema.Literals([
      'LINE_ITEM_BUDGET_ALLOCATION_TYPE_UNSPECIFIED',
      'LINE_ITEM_BUDGET_ALLOCATION_TYPE_AUTOMATIC',
      'LINE_ITEM_BUDGET_ALLOCATION_TYPE_FIXED',
      'LINE_ITEM_BUDGET_ALLOCATION_TYPE_UNLIMITED',
    ]).annotate({
      description:
        'Required. The type of the budget allocation. `LINE_ITEM_BUDGET_ALLOCATION_TYPE_AUTOMATIC` is only applicable when automatic budget allocation is enabled for the parent insertion order.',
    }),
  ),
  budgetUnit: Schema.optionalKey(
    Schema.Literals([
      'BUDGET_UNIT_UNSPECIFIED',
      'BUDGET_UNIT_CURRENCY',
      'BUDGET_UNIT_IMPRESSIONS',
    ]).annotate({
      description:
        'Output only. The budget unit specifies whether the budget is currency based or impression based. This value is inherited from the parent insertion order.',
      readOnly: true,
    }),
  ),
  maxAmount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The maximum budget amount the line item will spend. Must be greater than 0. When budget_allocation_type is: * `LINE_ITEM_BUDGET_ALLOCATION_TYPE_AUTOMATIC`, this field is immutable and is set by the system. * `LINE_ITEM_BUDGET_ALLOCATION_TYPE_FIXED`, if budget_unit is: - `BUDGET_UNIT_CURRENCY`, this field represents maximum budget amount to spend, in micros of the advertiser's currency. For example, 1500000 represents 1.5 standard units of the currency. - `BUDGET_UNIT_IMPRESSIONS`, this field represents the maximum number of impressions to serve. * `LINE_ITEM_BUDGET_ALLOCATION_TYPE_UNLIMITED`, this field is not applicable and will be ignored by the system.",
    }),
  ),
}).annotate({ description: 'Settings that control how budget is allocated.' })

export type LineItemBudget = Schema.Schema.Type<typeof LineItemBudgetSchema>

export const TrackingFloodlightActivityConfigSchema = Schema.Struct({
  floodlightActivityId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The ID of the Floodlight activity.' }),
  ),
  postClickLookbackWindowDays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Required. The number of days after an ad has been clicked in which a conversion may be counted. Must be between 0 and 90 inclusive.',
    }),
  ),
  postViewLookbackWindowDays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Required. The number of days after an ad has been viewed in which a conversion may be counted. Must be between 0 and 90 inclusive.',
    }),
  ),
}).annotate({
  description: 'Settings that control the behavior of a single Floodlight activity config.',
})

export type TrackingFloodlightActivityConfig = Schema.Schema.Type<
  typeof TrackingFloodlightActivityConfigSchema
>

export const ConversionCountingConfigSchema = Schema.Struct({
  floodlightActivityConfigs: Schema.optionalKey(
    Schema.Array(TrackingFloodlightActivityConfigSchema).annotate({
      description:
        'The Floodlight activity configs used to track conversions. The number of conversions counted is the sum of all of the conversions counted by all of the Floodlight activity IDs specified in this field.',
    }),
  ),
  postViewCountPercentageMillis: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The percentage of post-view conversions to count, in millis (1/1000 of a percent). Must be between 0 and 100000 inclusive. For example, to track 50% of the post-click conversions, set a value of 50000.',
    }),
  ),
}).annotate({
  description:
    'Settings that control how conversions are counted. All post-click conversions will be counted. A percentage value can be set for post-view conversions counting.',
})

export type ConversionCountingConfig = Schema.Schema.Type<typeof ConversionCountingConfigSchema>

export const DateSchema = Schema.Struct({
  day: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
    }),
  ),
  month: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
    }),
  ),
  year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
    }),
  ),
}).annotate({
  description:
    'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
})

export type Date = Schema.Schema.Type<typeof DateSchema>

export const DateRangeSchema = Schema.Struct({
  endDate: Schema.optionalKey(
    DateSchema.annotate({
      description:
        'The upper bound of the date range, inclusive. Must specify a positive value for `year`, `month`, and `day`.',
    }),
  ),
  startDate: Schema.optionalKey(
    DateSchema.annotate({
      description:
        'The lower bound of the date range, inclusive. Must specify a positive value for `year`, `month`, and `day`.',
    }),
  ),
}).annotate({ description: 'A date range.' })

export type DateRange = Schema.Schema.Type<typeof DateRangeSchema>

export const LineItemFlightSchema = Schema.Struct({
  dateRange: Schema.optionalKey(
    DateRangeSchema.annotate({
      description:
        "The flight start and end dates of the line item. They are resolved relative to the parent advertiser's time zone. * Required when flight_date_type is `LINE_ITEM_FLIGHT_DATE_TYPE_CUSTOM`. Output only otherwise. * When creating a new flight, both `start_date` and `end_date` must be in the future. * An existing flight with a `start_date` in the past has a mutable `end_date` but an immutable `start_date`. * `end_date` must be the `start_date` or later, both before the year 2037.",
    }),
  ),
  flightDateType: Schema.optionalKey(
    Schema.Literals([
      'LINE_ITEM_FLIGHT_DATE_TYPE_UNSPECIFIED',
      'LINE_ITEM_FLIGHT_DATE_TYPE_INHERITED',
      'LINE_ITEM_FLIGHT_DATE_TYPE_CUSTOM',
    ]).annotate({ description: "Required. The type of the line item's flight dates." }),
  ),
}).annotate({ description: 'Settings that control the active duration of a line item.' })

export type LineItemFlight = Schema.Schema.Type<typeof LineItemFlightSchema>

export const FrequencyCapSchema = Schema.Struct({
  maxImpressions: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of times a user may be shown the same ad during this period. Must be greater than 0. Required when unlimited is `false` and max_views is not set.',
    }),
  ),
  maxViews: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of times a user may click-through or fully view an ad during this period until it is no longer served to them. Must be greater than 0. Only applicable to YouTube and Partners resources. Required when unlimited is `false` and max_impressions is not set.',
    }),
  ),
  timeUnit: Schema.optionalKey(
    Schema.Literals([
      'TIME_UNIT_UNSPECIFIED',
      'TIME_UNIT_LIFETIME',
      'TIME_UNIT_MONTHS',
      'TIME_UNIT_WEEKS',
      'TIME_UNIT_DAYS',
      'TIME_UNIT_HOURS',
      'TIME_UNIT_MINUTES',
    ]).annotate({
      description:
        'The time unit in which the frequency cap will be applied. Required when unlimited is `false`.',
    }),
  ),
  timeUnitCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of time_unit the frequency cap will last. Required when unlimited is `false`. The following restrictions apply based on the value of time_unit: * `TIME_UNIT_LIFETIME` - this field is output only and will default to 1 * `TIME_UNIT_MONTHS` - must be between 1 and 2 * `TIME_UNIT_WEEKS` - must be between 1 and 4 * `TIME_UNIT_DAYS` - must be between 1 and 6 * `TIME_UNIT_HOURS` - must be between 1 and 23 * `TIME_UNIT_MINUTES` - must be between 1 and 59',
    }),
  ),
  unlimited: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether unlimited frequency capping is applied. When this field is set to `true`, the remaining frequency cap fields are not applicable.',
    }),
  ),
}).annotate({
  description:
    'Settings that control the number of times a user may be shown with the same ad during a given time period.',
})

export type FrequencyCap = Schema.Schema.Type<typeof FrequencyCapSchema>

export const MobileAppSchema = Schema.Struct({
  appId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The ID of the app provided by the platform store. Android apps are identified by the bundle ID used by Android's Play store, such as `com.google.android.gm`. iOS apps are identified by a nine-digit app ID used by Apple's App store, such as `422689480`.",
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The app name.', readOnly: true }),
  ),
  platform: Schema.optionalKey(
    Schema.Literals(['PLATFORM_UNSPECIFIED', 'IOS', 'ANDROID']).annotate({
      description: 'Output only. The app platform.',
      readOnly: true,
    }),
  ),
  publisher: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The app publisher.', readOnly: true }),
  ),
}).annotate({ description: 'A mobile app promoted by a mobile app install line item.' })

export type MobileApp = Schema.Schema.Type<typeof MobileAppSchema>

export const PacingSchema = Schema.Struct({
  dailyMaxImpressions: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Maximum number of impressions to serve every day. Applicable when the budget is impression based. Must be greater than 0.',
    }),
  ),
  dailyMaxMicros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Maximum currency amount to spend every day in micros of advertiser's currency. Applicable when the budget is currency based. Must be greater than 0. For example, for 1.5 standard unit of the currency, set this field to 1500000. The value assigned will be rounded to whole billable units for the relevant currency by the following rules: any positive value less than a single billable unit will be rounded up to one billable unit and any value larger than a single billable unit will be rounded down to the nearest billable value. For example, if the currency's billable unit is 0.01, and this field is set to 10257770, it will round down to 10250000, a value of 10.25. If set to 505, it will round up to 10000, a value of 0.01.",
    }),
  ),
  pacingPeriod: Schema.optionalKey(
    Schema.Literals([
      'PACING_PERIOD_UNSPECIFIED',
      'PACING_PERIOD_DAILY',
      'PACING_PERIOD_FLIGHT',
    ]).annotate({
      description:
        'Required. The time period in which the pacing budget will be spent. When automatic budget allocation is enabled at the insertion order via auto_budget_allocation, this field is output only and defaults to `PACING_PERIOD_FLIGHT`.',
    }),
  ),
  pacingType: Schema.optionalKey(
    Schema.Literals([
      'PACING_TYPE_UNSPECIFIED',
      'PACING_TYPE_AHEAD',
      'PACING_TYPE_ASAP',
      'PACING_TYPE_EVEN',
    ]).annotate({
      description:
        'Required. The type of pacing that defines how the budget amount will be spent across the pacing_period.',
    }),
  ),
}).annotate({ description: 'Settings that control the rate at which a budget is spent.' })

export type Pacing = Schema.Schema.Type<typeof PacingSchema>

export const PartnerCostSchema = Schema.Struct({
  costType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Required. The type of the partner cost.' }),
  ),
  feeAmount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The CPM fee amount in micros of advertiser's currency. Applicable when the fee_type is `PARTNER_FEE_TYPE_CPM_FEE`. Must be greater than or equal to 0. For example, for 1.5 standard unit of the advertiser's currency, set this field to 1500000.",
    }),
  ),
  feePercentageMillis: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The media fee percentage in millis (1/1000 of a percent). Applicable when the fee_type is `PARTNER_FEE_TYPE_MEDIA_FEE`. Must be greater than or equal to 0. For example: 100 represents 0.1%.',
    }),
  ),
  feeType: Schema.optionalKey(
    Schema.Literals([
      'PARTNER_COST_FEE_TYPE_UNSPECIFIED',
      'PARTNER_COST_FEE_TYPE_CPM_FEE',
      'PARTNER_COST_FEE_TYPE_MEDIA_FEE',
    ]).annotate({ description: 'Required. The fee type for this partner cost.' }),
  ),
  invoiceType: Schema.optionalKey(
    Schema.Literals([
      'PARTNER_COST_INVOICE_TYPE_UNSPECIFIED',
      'PARTNER_COST_INVOICE_TYPE_DV360',
      'PARTNER_COST_INVOICE_TYPE_PARTNER',
    ]).annotate({
      description:
        'The invoice type for this partner cost. * Required when cost_type is one of: - `PARTNER_COST_TYPE_ADLOOX` - `PARTNER_COST_TYPE_DOUBLE_VERIFY` - `PARTNER_COST_TYPE_INTEGRAL_AD_SCIENCE`. * Output only for other types.',
    }),
  ),
}).annotate({
  description:
    'Settings that control a partner cost. A partner cost is any type of expense involved in running a campaign, other than the costs of purchasing impressions (which is called the media cost) and using third-party audience segment data (data fee). Some examples of partner costs include the fees for using DV360, a third-party ad server, or a third-party ad serving verification service.',
})

export type PartnerCost = Schema.Schema.Type<typeof PartnerCostSchema>

export const PartnerRevenueModelSchema = Schema.Struct({
  markupAmount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The markup amount of the partner revenue model. Must be greater than or equal to 0. * When the markup_type is set to be `PARTNER_REVENUE_MODEL_MARKUP_TYPE_CPM`, this field represents the CPM markup in micros of advertiser's currency. For example, 1500000 represents 1.5 standard units of the currency. * When the markup_type is set to be `PARTNER_REVENUE_MODEL_MARKUP_TYPE_MEDIA_COST_MARKUP`, this field represents the media cost percent markup in millis. For example, 100 represents 0.1% (decimal 0.001). * When the markup_type is set to be `PARTNER_REVENUE_MODEL_MARKUP_TYPE_TOTAL_MEDIA_COST_MARKUP`, this field represents the total media cost percent markup in millis. For example, 100 represents 0.1% (decimal 0.001).",
    }),
  ),
  markupType: Schema.optionalKey(
    Schema.Literals([
      'PARTNER_REVENUE_MODEL_MARKUP_TYPE_UNSPECIFIED',
      'PARTNER_REVENUE_MODEL_MARKUP_TYPE_CPM',
      'PARTNER_REVENUE_MODEL_MARKUP_TYPE_MEDIA_COST_MARKUP',
      'PARTNER_REVENUE_MODEL_MARKUP_TYPE_TOTAL_MEDIA_COST_MARKUP',
    ]).annotate({ description: 'Required. The markup type of the partner revenue model.' }),
  ),
}).annotate({ description: 'Settings that control how partner revenue is calculated.' })

export type PartnerRevenueModel = Schema.Schema.Type<typeof PartnerRevenueModelSchema>

export const TargetingExpansionConfigSchema = Schema.Struct({
  excludeFirstPartyAudience: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Required. Whether to exclude first-party audiences from use in targeting expansion or optimized targeting. Similar audiences of the excluded first-party lists will not be excluded. Only applicable when a first-party audience is positively targeted (directly or included in a combined audience), otherwise this selection will be ignored. Beginning **March 25, 2023**, this field may be deprecated with the replacement of targeting expansion with [optimized targeting](//support.google.com/displayvideo/answer/12060859). Upon deprecation, this field will be set to `false`. If this field is set to `true` when deprecated, all positive first-party audience targeting assigned to this line item will be replaced with negative targeting of the same first-party audiences to ensure the continued exclusion of those audiences. This field will be deprecated for all partners by early May 2023.',
    }),
  ),
  targetingExpansionLevel: Schema.optionalKey(
    Schema.Literals([
      'TARGETING_EXPANSION_LEVEL_UNSPECIFIED',
      'NO_EXPANSION',
      'LEAST_EXPANSION',
      'SOME_EXPANSION',
      'BALANCED_EXPANSION',
      'MORE_EXPANSION',
      'MOST_EXPANSION',
    ]).annotate({
      description:
        'Required. Magnitude of expansion for applicable targeting under this line item. Beginning **March 25, 2023**, the behavior of this field may change in the following ways with the replacement of targeting expansion with [optimized targeting](//support.google.com/displayvideo/answer/12060859): * This field will represent the optimized targeting checkbox, with a `NO_EXPANSION` value representing optimized targeting turned off and a `LEAST_EXPANSION` value representing optimized targeting turned on. * `NO_EXPANSION` will be the default value for the field and will be automatically assigned if you do not set the field. * If you set the field to any value other than `NO_EXPANSION`, it will automatically be set to `LEAST_EXPANSION`. This behavior will be rolled out to all partners by early May 2023.',
    }),
  ),
}).annotate({
  description:
    'Settings that control the targeting expansion of the line item. Targeting expansion allows the line item to reach a larger audience based on the original audience list and the targeting expansion level. Beginning **March 25, 2023**, these settings may represent the [optimized targeting feature](//support.google.com/displayvideo/answer/12060859) in place of targeting expansion. This feature will be rolled out to all partners by early May 2023.',
})

export type TargetingExpansionConfig = Schema.Schema.Type<typeof TargetingExpansionConfigSchema>

export const YoutubeAndPartnersBiddingStrategySchema = Schema.Struct({
  adGroupEffectiveTargetCpaSource: Schema.optionalKey(
    Schema.Literals([
      'BIDDING_SOURCE_UNSPECIFIED',
      'BIDDING_SOURCE_LINE_ITEM',
      'BIDDING_SOURCE_AD_GROUP',
    ]).annotate({
      description: 'Output only. Source of the effective targetCpa value for AdGroup.',
      readOnly: true,
    }),
  ),
  adGroupEffectiveTargetCpaValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The effective targetCpa for AdGroup, in micros of advertiser's currency.",
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_UNSPECIFIED',
      'YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_MANUAL_CPV',
      'YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_MANUAL_CPM',
      'YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_TARGET_CPA',
      'YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_TARGET_CPM',
      'YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_MAXIMIZE_LIFT',
      'YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_MAXIMIZE_CONVERSIONS',
    ]).annotate({ description: 'The type of the bidding strategy.' }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value used by the bidding strategy. When the bidding strategy is assigned at the line item level, this field is only applicable for the following strategy types: * `YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_TARGET_CPA` When the bidding strategy is assigned at the ad group level, this field is only applicable for the following strategy types: * `YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_MANUAL_CPM` * `YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_MANUAL_CPV` * `YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_TARGET_CPA` * `YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_TARGET_CPM` If not using an applicable strategy, the value of this field will be 0.',
    }),
  ),
}).annotate({
  description: 'Settings that control the bid strategy for YouTube and Partners resources.',
})

export type YoutubeAndPartnersBiddingStrategy = Schema.Schema.Type<
  typeof YoutubeAndPartnersBiddingStrategySchema
>

export const YoutubeAndPartnersInventorySourceConfigSchema = Schema.Struct({
  includeYoutubeSearch: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to target inventory on the YouTube search results page.',
    }),
  ),
  includeYoutubeVideoPartners: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to target inventory on a collection of partner sites and apps that follow the same brand safety standards as YouTube.',
    }),
  ),
  includeYoutubeVideos: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to target inventory of channels and videos on YouTube and YouTube videos embedded on other sites.',
    }),
  ),
}).annotate({
  description:
    'Settings that control what YouTube related inventories the YouTube and Partners line item will target.',
})

export type YoutubeAndPartnersInventorySourceConfig = Schema.Schema.Type<
  typeof YoutubeAndPartnersInventorySourceConfigSchema
>

export const TargetFrequencySchema = Schema.Struct({
  targetCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The target number of times, on average, the ads will be shown to the same person in the timespan dictated by time_unit and time_unit_count.',
    }),
  ),
  timeUnit: Schema.optionalKey(
    Schema.Literals([
      'TIME_UNIT_UNSPECIFIED',
      'TIME_UNIT_LIFETIME',
      'TIME_UNIT_MONTHS',
      'TIME_UNIT_WEEKS',
      'TIME_UNIT_DAYS',
      'TIME_UNIT_HOURS',
      'TIME_UNIT_MINUTES',
    ]).annotate({
      description:
        'The unit of time in which the target frequency will be applied. The following time unit is applicable: * `TIME_UNIT_WEEKS`',
    }),
  ),
  timeUnitCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of time_unit the target frequency will last. The following restrictions apply based on the value of time_unit: * `TIME_UNIT_WEEKS` - must be 1',
    }),
  ),
}).annotate({
  description:
    'Setting that controls the average number of times the ads will show to the same person over a certain period of time.',
})

export type TargetFrequency = Schema.Schema.Type<typeof TargetFrequencySchema>

export const ThirdPartyVendorConfigSchema = Schema.Struct({
  placementId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID used by the platform of the third-party vendor to identify the line item.',
    }),
  ),
  vendor: Schema.optionalKey(
    Schema.Literals([
      'THIRD_PARTY_VENDOR_UNSPECIFIED',
      'THIRD_PARTY_VENDOR_MOAT',
      'THIRD_PARTY_VENDOR_DOUBLE_VERIFY',
      'THIRD_PARTY_VENDOR_INTEGRAL_AD_SCIENCE',
      'THIRD_PARTY_VENDOR_COMSCORE',
      'THIRD_PARTY_VENDOR_TELEMETRY',
      'THIRD_PARTY_VENDOR_MEETRICS',
      'THIRD_PARTY_VENDOR_ZEFR',
      'THIRD_PARTY_VENDOR_NIELSEN',
      'THIRD_PARTY_VENDOR_KANTAR',
      'THIRD_PARTY_VENDOR_DYNATA',
    ]).annotate({ description: 'The third-party measurement vendor.' }),
  ),
}).annotate({
  description: 'Settings that control how third-party measurement vendors are configured.',
})

export type ThirdPartyVendorConfig = Schema.Schema.Type<typeof ThirdPartyVendorConfigSchema>

export const YoutubeAndPartnersThirdPartyMeasurementSettingsSchema = Schema.Struct({
  brandLiftVendorConfigs: Schema.optionalKey(
    Schema.Array(ThirdPartyVendorConfigSchema).annotate({
      description:
        'The third-party vendors measuring brand lift. The following third-party vendors are applicable: * `THIRD_PARTY_VENDOR_DYNATA` * `THIRD_PARTY_VENDOR_KANTAR`',
    }),
  ),
  brandSafetyVendorConfigs: Schema.optionalKey(
    Schema.Array(ThirdPartyVendorConfigSchema).annotate({
      description:
        'The third-party vendors measuring brand safety. The following third-party vendors are applicable: * `THIRD_PARTY_VENDOR_ZERF` * `THIRD_PARTY_VENDOR_DOUBLE_VERIFY` * `THIRD_PARTY_VENDOR_INTEGRAL_AD_SCIENCE`',
    }),
  ),
  reachVendorConfigs: Schema.optionalKey(
    Schema.Array(ThirdPartyVendorConfigSchema).annotate({
      description:
        'The third-party vendors measuring reach. The following third-party vendors are applicable: * `THIRD_PARTY_VENDOR_NIELSEN` * `THIRD_PARTY_VENDOR_COMSCORE` * `THIRD_PARTY_VENDOR_KANTAR`',
    }),
  ),
  viewabilityVendorConfigs: Schema.optionalKey(
    Schema.Array(ThirdPartyVendorConfigSchema).annotate({
      description:
        'The third-party vendors measuring viewability. The following third-party vendors are applicable: * `THIRD_PARTY_VENDOR_MOAT` * `THIRD_PARTY_VENDOR_DOUBLE_VERIFY` * `THIRD_PARTY_VENDOR_INTEGRAL_AD_SCIENCE` * `THIRD_PARTY_VENDOR_COMSCORE` * `THIRD_PARTY_VENDOR_TELEMETRY` * `THIRD_PARTY_VENDOR_MEETRICS`',
    }),
  ),
}).annotate({
  description:
    'Settings that control what third-party vendors are measuring specific line item metrics.',
})

export type YoutubeAndPartnersThirdPartyMeasurementSettings = Schema.Schema.Type<
  typeof YoutubeAndPartnersThirdPartyMeasurementSettingsSchema
>

export const VideoAdSequenceStepSchema = Schema.Struct({
  adGroupId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the corresponding ad group of the step.' }),
  ),
  interactionType: Schema.optionalKey(
    Schema.Literals([
      'INTERACTION_TYPE_UNSPECIFIED',
      'INTERACTION_TYPE_PAID_VIEW',
      'INTERACTION_TYPE_SKIP',
      'INTERACTION_TYPE_IMPRESSION',
      'INTERACTION_TYPE_ENGAGED_IMPRESSION',
    ]).annotate({
      description:
        'The interaction on the previous step that will lead the viewer to this step. The first step does not have interaction_type.',
    }),
  ),
  previousStepId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the previous step. The first step does not have previous step.',
    }),
  ),
  stepId: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the step.' })),
}).annotate({ description: 'The detail of a single step in a VideoAdSequence.' })

export type VideoAdSequenceStep = Schema.Schema.Type<typeof VideoAdSequenceStepSchema>

export const VideoAdSequenceSettingsSchema = Schema.Struct({
  minimumDuration: Schema.optionalKey(
    Schema.Literals([
      'VIDEO_AD_SEQUENCE_MINIMUM_DURATION_UNSPECIFIED',
      'VIDEO_AD_SEQUENCE_MINIMUM_DURATION_WEEK',
      'VIDEO_AD_SEQUENCE_MINIMUM_DURATION_MONTH',
    ]).annotate({
      description: 'The minimum time interval before the same user sees this sequence again.',
    }),
  ),
  steps: Schema.optionalKey(
    Schema.Array(VideoAdSequenceStepSchema).annotate({
      description: 'The steps of which the sequence consists.',
    }),
  ),
}).annotate({ description: 'Settings related to VideoAdSequence.' })

export type VideoAdSequenceSettings = Schema.Schema.Type<typeof VideoAdSequenceSettingsSchema>

export const YoutubeAndPartnersSettingsSchema = Schema.Struct({
  biddingStrategy: Schema.optionalKey(
    YoutubeAndPartnersBiddingStrategySchema.annotate({
      description: 'The bidding strategy of the YouTube and Partners line item.',
    }),
  ),
  contentCategory: Schema.optionalKey(
    Schema.Literals([
      'YOUTUBE_AND_PARTNERS_CONTENT_CATEGORY_UNSPECIFIED',
      'YOUTUBE_AND_PARTNERS_CONTENT_CATEGORY_STANDARD',
      'YOUTUBE_AND_PARTNERS_CONTENT_CATEGORY_EXPANDED',
      'YOUTUBE_AND_PARTNERS_CONTENT_CATEGORY_LIMITED',
    ]).annotate({
      description: 'The kind of content on which the YouTube and Partners ads will be shown.',
    }),
  ),
  inventorySourceSettings: Schema.optionalKey(
    YoutubeAndPartnersInventorySourceConfigSchema.annotate({
      description:
        'Settings that control what YouTube and Partners inventories the line item will target.',
    }),
  ),
  leadFormId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the form to generate leads.' }),
  ),
  linkedMerchantId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the merchant which is linked to the line item for product feed.',
    }),
  ),
  relatedVideoIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The IDs of the videos appear below the primary video ad when the ad is playing in the YouTube app on mobile devices.',
    }),
  ),
  targetFrequency: Schema.optionalKey(
    TargetFrequencySchema.annotate({
      description:
        'The average number of times you want ads from this line item to show to the same person over a certain period of time.',
    }),
  ),
  thirdPartyMeasurementSettings: Schema.optionalKey(
    YoutubeAndPartnersThirdPartyMeasurementSettingsSchema.annotate({
      description: 'The third-party measurement settings of the line item.',
    }),
  ),
  videoAdSequenceSettings: Schema.optionalKey(
    VideoAdSequenceSettingsSchema.annotate({
      description: 'The settings related to VideoAdSequence.',
    }),
  ),
  viewFrequencyCap: Schema.optionalKey(
    FrequencyCapSchema.annotate({
      description:
        'The view frequency cap settings of the line item. The max_views field in this settings object must be used if assigning a limited cap.',
    }),
  ),
}).annotate({ description: 'Settings for YouTube and Partners line items.' })

export type YoutubeAndPartnersSettings = Schema.Schema.Type<typeof YoutubeAndPartnersSettingsSchema>

export const LineItemSchema = Schema.Struct({
  advertiserId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The unique ID of the advertiser the line item belongs to.',
      readOnly: true,
    }),
  ),
  bidStrategy: Schema.optionalKey(
    BiddingStrategySchema.annotate({
      description: 'Required. The bidding strategy of the line item.',
    }),
  ),
  budget: Schema.optionalKey(
    LineItemBudgetSchema.annotate({
      description: 'Required. The budget allocation setting of the line item.',
    }),
  ),
  campaignId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The unique ID of the campaign that the line item belongs to.',
      readOnly: true,
    }),
  ),
  conversionCounting: Schema.optionalKey(
    ConversionCountingConfigSchema.annotate({
      description: 'The conversion tracking setting of the line item.',
    }),
  ),
  creativeIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The IDs of the creatives associated with the line item.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The display name of the line item. Must be UTF-8 encoded with a maximum size of 240 bytes.',
    }),
  ),
  entityStatus: Schema.optionalKey(
    Schema.Literals([
      'ENTITY_STATUS_UNSPECIFIED',
      'ENTITY_STATUS_ACTIVE',
      'ENTITY_STATUS_ARCHIVED',
      'ENTITY_STATUS_DRAFT',
      'ENTITY_STATUS_PAUSED',
      'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
    ]).annotate({
      description:
        "Required. Controls whether or not the line item can spend its budget and bid on inventory. * For CreateLineItem method, only `ENTITY_STATUS_DRAFT` is allowed. To activate a line item, use UpdateLineItem method and update the status to `ENTITY_STATUS_ACTIVE` after creation. * A line item cannot be changed back to `ENTITY_STATUS_DRAFT` status from any other status. * If the line item's parent insertion order is not active, the line item can't spend its budget even if its own status is `ENTITY_STATUS_ACTIVE`.",
    }),
  ),
  excludeNewExchanges: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to exclude new exchanges from automatically being targeted by the line item. This field is false by default.',
    }),
  ),
  flight: Schema.optionalKey(
    LineItemFlightSchema.annotate({
      description: "Required. The start and end time of the line item's flight.",
    }),
  ),
  frequencyCap: Schema.optionalKey(
    FrequencyCapSchema.annotate({
      description:
        'Required. The impression frequency cap settings of the line item. The max_impressions field in this settings object must be used if assigning a limited cap.',
    }),
  ),
  insertionOrderId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Immutable. The unique ID of the insertion order that the line item belongs to.',
    }),
  ),
  integrationDetails: Schema.optionalKey(
    IntegrationDetailsSchema.annotate({ description: 'Integration details of the line item.' }),
  ),
  lineItemId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The unique ID of the line item. Assigned by the system.',
      readOnly: true,
    }),
  ),
  lineItemType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Required. Immutable. The type of the line item.' }),
  ),
  mobileApp: Schema.optionalKey(
    MobileAppSchema.annotate({
      description:
        'The mobile app promoted by the line item. This is applicable only when line_item_type is either `LINE_ITEM_TYPE_DISPLAY_MOBILE_APP_INSTALL` or `LINE_ITEM_TYPE_VIDEO_MOBILE_APP_INSTALL`.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The resource name of the line item.',
      readOnly: true,
    }),
  ),
  pacing: Schema.optionalKey(
    PacingSchema.annotate({
      description: 'Required. The budget spending speed setting of the line item.',
    }),
  ),
  partnerCosts: Schema.optionalKey(
    Schema.Array(PartnerCostSchema).annotate({
      description:
        'The partner costs associated with the line item. If absent or empty in CreateLineItem method, the newly created line item will inherit partner costs from its parent insertion order.',
    }),
  ),
  partnerRevenueModel: Schema.optionalKey(
    PartnerRevenueModelSchema.annotate({
      description: 'Required. The partner revenue model setting of the line item.',
    }),
  ),
  reservationType: Schema.optionalKey(
    Schema.Literals([
      'RESERVATION_TYPE_UNSPECIFIED',
      'RESERVATION_TYPE_NOT_GUARANTEED',
      'RESERVATION_TYPE_PROGRAMMATIC_GUARANTEED',
      'RESERVATION_TYPE_TAG_GUARANTEED',
      'RESERVATION_TYPE_PETRA_VIRAL',
      'RESERVATION_TYPE_INSTANT_RESERVE',
    ]).annotate({
      description: 'Output only. The reservation type of the line item.',
      readOnly: true,
    }),
  ),
  targetingExpansion: Schema.optionalKey(
    TargetingExpansionConfigSchema.annotate({
      description:
        'The [targeting expansion](//support.google.com/displayvideo/answer/10191558) settings of the line item. This config is only applicable when eligible audience list targeting is assigned to the line item. Beginning **March 25, 2023**, these settings may represent the [optimized targeting feature](//support.google.com/displayvideo/answer/12060859) in place of targeting expansion. This feature will be rolled out to all partners by early May 2023.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The timestamp when the line item was last updated. Assigned by the system.',
      readOnly: true,
    }),
  ),
  warningMessages: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'LINE_ITEM_WARNING_MESSAGE_UNSPECIFIED',
        'INVALID_FLIGHT_DATES',
        'EXPIRED',
        'PENDING_FLIGHT',
        'ALL_PARTNER_ENABLED_EXCHANGES_NEGATIVELY_TARGETED',
        'INVALID_INVENTORY_SOURCE',
        'APP_INVENTORY_INVALID_SITE_TARGETING',
        'APP_INVENTORY_INVALID_AUDIENCE_LISTS',
        'NO_VALID_CREATIVE',
        'PARENT_INSERTION_ORDER_PAUSED',
        'PARENT_INSERTION_ORDER_EXPIRED',
        'DEPRECATED_FIRST_PARTY_AUDIENCE_EXCLUSION',
      ]),
    ).annotate({
      description:
        'Output only. The warning messages generated by the line item. These warnings do not block saving the line item, but some may block the line item from running.',
      readOnly: true,
    }),
  ),
  youtubeAndPartnersSettings: Schema.optionalKey(
    YoutubeAndPartnersSettingsSchema.annotate({
      description: 'Output only. Settings specific to YouTube and Partners line items.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A single line item.' })

export type LineItem = Schema.Schema.Type<typeof LineItemSchema>

export const BulkUpdateLineItemsRequestSchema = Schema.Struct({
  lineItemIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Required. IDs of line items to update.' }),
  ),
  targetLineItem: Schema.optionalKey(
    LineItemSchema.annotate({
      description:
        'Required. A line item object containing the fields to be updated and the new values to assign to all line items specified in line_item_ids."',
    }),
  ),
  updateMask: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. A field mask identifying which fields to update. Only the following fields are currently supported: * entityStatus',
    }),
  ),
}).annotate({ description: 'Request message for LineItemService.BulkUpdateLineItems.' })

export type BulkUpdateLineItemsRequest = Schema.Schema.Type<typeof BulkUpdateLineItemsRequestSchema>

export const BulkUpdateLineItemsResponseSchema = Schema.Struct({
  errors: Schema.optionalKey(
    Schema.Array(StatusSchema).annotate({
      description: 'Errors returned by line items that failed to update.',
    }),
  ),
  failedLineItemIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The IDs of line items that failed to update.',
    }),
  ),
  skippedLineItemIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The IDs of line items that are skipped for updates. For example, unnecessary mutates that will result in effectively no changes to line items will be skipped and corresponding line item IDs can be tracked here.',
    }),
  ),
  updatedLineItemIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The IDs of successfully updated line items.',
    }),
  ),
}).annotate({ description: 'Response message for LineItemService.BulkUpdateLineItems.' })

export type BulkUpdateLineItemsResponse = Schema.Schema.Type<
  typeof BulkUpdateLineItemsResponseSchema
>

export const DimensionsSchema = Schema.Struct({
  heightPixels: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The height in pixels.' }),
  ),
  widthPixels: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The width in pixels.' }),
  ),
}).annotate({ description: 'Dimensions.' })

export type Dimensions = Schema.Schema.Type<typeof DimensionsSchema>

export const ImageAssetSchema = Schema.Struct({
  fileSize: Schema.optionalKey(
    Schema.String.annotate({ description: 'File size of the image asset in bytes.' }),
  ),
  fullSize: Schema.optionalKey(
    DimensionsSchema.annotate({ description: 'Metadata for this image at its original size.' }),
  ),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({ description: 'MIME type of the image asset.' }),
  ),
}).annotate({ description: 'Meta data of an image asset.' })

export type ImageAsset = Schema.Schema.Type<typeof ImageAssetSchema>

export const CommonInStreamAttributeSchema = Schema.Struct({
  actionButtonLabel: Schema.optionalKey(
    Schema.String.annotate({ description: 'The text on the call-to-action button.' }),
  ),
  actionHeadline: Schema.optionalKey(
    Schema.String.annotate({ description: 'The headline of the call-to-action banner.' }),
  ),
  companionBanner: Schema.optionalKey(
    ImageAssetSchema.annotate({ description: 'The image which shows next to the video ad.' }),
  ),
  displayUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The webpage address that appears with the ad.' }),
  ),
  finalUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL address of the webpage that people reach after they click the ad.',
    }),
  ),
  trackingUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL address loaded in the background for tracking purposes.',
    }),
  ),
  video: Schema.optionalKey(
    YoutubeVideoDetailsSchema.annotate({ description: 'The YouTube video of the ad.' }),
  ),
}).annotate({ description: 'Common attributes for in-stream, non-skippable and bumper ads.' })

export type CommonInStreamAttribute = Schema.Schema.Type<typeof CommonInStreamAttributeSchema>

export const BumperAdSchema = Schema.Struct({
  commonInStreamAttribute: Schema.optionalKey(
    CommonInStreamAttributeSchema.annotate({ description: 'Common ad attributes.' }),
  ),
}).annotate({ description: 'Details for a bumper ad.' })

export type BumperAd = Schema.Schema.Type<typeof BumperAdSchema>

export const BusinessChainSearchTermsSchema = Schema.Struct({
  businessChainQuery: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The search query for the desired business chain. The query must be the full name of the business, e.g. "KFC", "mercedes-benz".',
    }),
  ),
  regionQuery: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The search query for the desired geo region, e.g. "Seattle", "United State".',
    }),
  ),
}).annotate({
  description:
    'Search terms for Business Chain targeting options. At least one of the field should be populated.',
})

export type BusinessChainSearchTerms = Schema.Schema.Type<typeof BusinessChainSearchTermsSchema>

export const BusinessChainTargetingOptionDetailsSchema = Schema.Struct({
  businessChain: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The display name of the business chain, e.g. "KFC", "Chase Bank".',
      readOnly: true,
    }),
  ),
  geoRegion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The display name of the geographic region, e.g. "Ontario, Canada".',
      readOnly: true,
    }),
  ),
  geoRegionType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Output only. The type of the geographic region.', readOnly: true }),
  ),
}).annotate({
  description:
    'Represents a targetable business chain within a geo region. This will be populated in the business_chain_details field when targeting_type is `TARGETING_TYPE_BUSINESS_CHAIN`.',
})

export type BusinessChainTargetingOptionDetails = Schema.Schema.Type<
  typeof BusinessChainTargetingOptionDetailsSchema
>

export const PrismaConfigSchema = Schema.Struct({
  prismaCpeCode: Schema.optionalKey(
    PrismaCpeCodeSchema.annotate({
      description:
        'Required. Relevant client, product, and estimate codes from the Mediaocean Prisma tool.',
    }),
  ),
  prismaType: Schema.optionalKey(
    Schema.Literals([
      'PRISMA_TYPE_UNSPECIFIED',
      'PRISMA_TYPE_DISPLAY',
      'PRISMA_TYPE_SEARCH',
      'PRISMA_TYPE_VIDEO',
      'PRISMA_TYPE_AUDIO',
      'PRISMA_TYPE_SOCIAL',
      'PRISMA_TYPE_FEE',
    ]).annotate({ description: 'Required. The Prisma type.' }),
  ),
  supplier: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The entity allocated this budget (DSP, site, etc.).',
    }),
  ),
}).annotate({ description: 'Settings specific to the Mediaocean Prisma tool.' })

export type PrismaConfig = Schema.Schema.Type<typeof PrismaConfigSchema>

export const CampaignBudgetSchema = Schema.Struct({
  budgetAmountMicros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The total amount the linked insertion order segments can budget. The amount is in micros. Must be greater than 0. For example, 500000000 represents 500 standard units of the currency.',
    }),
  ),
  budgetId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique ID of the campaign budget. Assigned by the system. Do not set for new budgets. Must be included when updating or adding budgets to campaign_budgets. Otherwise, a new ID will be generated and assigned.',
    }),
  ),
  budgetUnit: Schema.optionalKey(
    Schema.Literals([
      'BUDGET_UNIT_UNSPECIFIED',
      'BUDGET_UNIT_CURRENCY',
      'BUDGET_UNIT_IMPRESSIONS',
    ]).annotate({
      description:
        'Required. Immutable. Specifies whether the budget is measured in currency or impressions.',
    }),
  ),
  dateRange: Schema.optionalKey(
    DateRangeSchema.annotate({
      description:
        "Required. The date range for the campaign budget. Linked budget segments may have a different date range. They are resolved relative to the parent advertiser's time zone. Both `start_date` and `end_date` must be before the year 2037.",
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The display name of the budget. Must be UTF-8 encoded with a maximum size of 240 bytes.',
    }),
  ),
  externalBudgetId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The ID identifying this budget to the external source. If this field is set and the invoice detail level of the corresponding billing profile is set to "Budget level PO", all impressions served against this budget will include this ID on the invoice. Must be unique under the campaign.',
    }),
  ),
  externalBudgetSource: Schema.optionalKey(
    Schema.Literals([
      'EXTERNAL_BUDGET_SOURCE_UNSPECIFIED',
      'EXTERNAL_BUDGET_SOURCE_NONE',
      'EXTERNAL_BUDGET_SOURCE_MEDIA_OCEAN',
    ]).annotate({ description: 'Required. The external source of the budget.' }),
  ),
  invoiceGroupingId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The ID used to group budgets to be included the same invoice. If this field is set and the invoice level of the corresponding billing profile is set to "Budget invoice grouping ID", all external_budget_id sharing the same invoice_grouping_id will be grouped in the same invoice.',
    }),
  ),
  prismaConfig: Schema.optionalKey(
    PrismaConfigSchema.annotate({
      description:
        'Additional metadata for use by the Mediaocean Prisma tool. Required for Mediaocean budgets. Only applicable to prisma_enabled advertisers.',
    }),
  ),
}).annotate({ description: 'Settings that control how the campaign budget is allocated.' })

export type CampaignBudget = Schema.Schema.Type<typeof CampaignBudgetSchema>

export const CampaignFlightSchema = Schema.Struct({
  plannedDates: Schema.optionalKey(
    DateRangeSchema.annotate({
      description:
        "Required. The dates that the campaign is expected to run. They are resolved relative to the parent advertiser's time zone. * The dates specified here will not affect serving. They are used to generate alerts and warnings. For example, if the flight date of any child insertion order is outside the range of these dates, the user interface will show a warning. * `start_date` is required and must be the current date or later. * `end_date` is optional. If specified, it must be the `start_date` or later. * Any specified date must be before the year 2037.",
    }),
  ),
  plannedSpendAmountMicros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The amount the campaign is expected to spend for its given planned_dates. This will not limit serving, but will be used for tracking spend in the DV360 UI. The amount is in micros. Must be greater than or equal to 0. For example, 500000000 represents 500 standard units of the currency.',
    }),
  ),
}).annotate({ description: 'Settings that track the planned spend and duration of a campaign.' })

export type CampaignFlight = Schema.Schema.Type<typeof CampaignFlightSchema>

export const PerformanceGoalSchema = Schema.Struct({
  performanceGoalAmountMicros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The goal amount, in micros of the advertiser's currency. Applicable when performance_goal_type is one of: * `PERFORMANCE_GOAL_TYPE_CPM` * `PERFORMANCE_GOAL_TYPE_CPC` * `PERFORMANCE_GOAL_TYPE_CPA` * `PERFORMANCE_GOAL_TYPE_CPIAVC` * `PERFORMANCE_GOAL_TYPE_VCPM` For example 1500000 represents 1.5 standard units of the currency.",
    }),
  ),
  performanceGoalPercentageMicros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The decimal representation of the goal percentage in micros. Applicable when performance_goal_type is one of: * `PERFORMANCE_GOAL_TYPE_CTR` * `PERFORMANCE_GOAL_TYPE_VIEWABILITY` * `PERFORMANCE_GOAL_TYPE_CLICK_CVR` * `PERFORMANCE_GOAL_TYPE_IMPRESSION_CVR` * `PERFORMANCE_GOAL_TYPE_VTR` * `PERFORMANCE_GOAL_TYPE_AUDIO_COMPLETION_RATE` * `PERFORMANCE_GOAL_TYPE_VIDEO_COMPLETION_RATE` For example, 70000 represents 7% (decimal 0.07).',
    }),
  ),
  performanceGoalString: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A key performance indicator (KPI) string, which can be empty. Must be UTF-8 encoded with a length of no more than 100 characters. Applicable when performance_goal_type is set to `PERFORMANCE_GOAL_TYPE_OTHER`.',
    }),
  ),
  performanceGoalType: Schema.optionalKey(
    Schema.Literals([
      'PERFORMANCE_GOAL_TYPE_UNSPECIFIED',
      'PERFORMANCE_GOAL_TYPE_CPM',
      'PERFORMANCE_GOAL_TYPE_CPC',
      'PERFORMANCE_GOAL_TYPE_CPA',
      'PERFORMANCE_GOAL_TYPE_CTR',
      'PERFORMANCE_GOAL_TYPE_VIEWABILITY',
      'PERFORMANCE_GOAL_TYPE_CPIAVC',
      'PERFORMANCE_GOAL_TYPE_CPE',
      'PERFORMANCE_GOAL_TYPE_CLICK_CVR',
      'PERFORMANCE_GOAL_TYPE_IMPRESSION_CVR',
      'PERFORMANCE_GOAL_TYPE_VCPM',
      'PERFORMANCE_GOAL_TYPE_VTR',
      'PERFORMANCE_GOAL_TYPE_AUDIO_COMPLETION_RATE',
      'PERFORMANCE_GOAL_TYPE_VIDEO_COMPLETION_RATE',
      'PERFORMANCE_GOAL_TYPE_OTHER',
    ]).annotate({ description: 'Required. The type of the performance goal.' }),
  ),
}).annotate({
  description: 'Settings that control the performance goal of a campaign or insertion order.',
})

export type PerformanceGoal = Schema.Schema.Type<typeof PerformanceGoalSchema>

export const CampaignGoalSchema = Schema.Struct({
  campaignGoalType: Schema.optionalKey(
    Schema.Literals([
      'CAMPAIGN_GOAL_TYPE_UNSPECIFIED',
      'CAMPAIGN_GOAL_TYPE_APP_INSTALL',
      'CAMPAIGN_GOAL_TYPE_BRAND_AWARENESS',
      'CAMPAIGN_GOAL_TYPE_OFFLINE_ACTION',
      'CAMPAIGN_GOAL_TYPE_ONLINE_ACTION',
    ]).annotate({ description: 'Required. The type of the campaign goal.' }),
  ),
  performanceGoal: Schema.optionalKey(
    PerformanceGoalSchema.annotate({
      description:
        'Required. The performance goal of the campaign. Acceptable values for performance_goal_type are: * `PERFORMANCE_GOAL_TYPE_CPM` * `PERFORMANCE_GOAL_TYPE_CPC` * `PERFORMANCE_GOAL_TYPE_CPA` * `PERFORMANCE_GOAL_TYPE_CPIAVC` * `PERFORMANCE_GOAL_TYPE_CTR` * `PERFORMANCE_GOAL_TYPE_VIEWABILITY` * `PERFORMANCE_GOAL_TYPE_OTHER`',
    }),
  ),
}).annotate({ description: 'Settings that control the goal of a campaign.' })

export type CampaignGoal = Schema.Schema.Type<typeof CampaignGoalSchema>

export const CampaignSchema = Schema.Struct({
  advertiserId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The unique ID of the advertiser the campaign belongs to.',
      readOnly: true,
    }),
  ),
  campaignBudgets: Schema.optionalKey(
    Schema.Array(CampaignBudgetSchema).annotate({
      description:
        'The list of budgets available to this campaign. If this field is not set, the campaign uses an unlimited budget.',
    }),
  ),
  campaignFlight: Schema.optionalKey(
    CampaignFlightSchema.annotate({
      description: 'Required. The planned spend and duration of the campaign.',
    }),
  ),
  campaignGoal: Schema.optionalKey(
    CampaignGoalSchema.annotate({ description: 'Required. The goal of the campaign.' }),
  ),
  campaignId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The unique ID of the campaign. Assigned by the system.',
      readOnly: true,
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The display name of the campaign. Must be UTF-8 encoded with a maximum size of 240 bytes.',
    }),
  ),
  entityStatus: Schema.optionalKey(
    Schema.Literals([
      'ENTITY_STATUS_UNSPECIFIED',
      'ENTITY_STATUS_ACTIVE',
      'ENTITY_STATUS_ARCHIVED',
      'ENTITY_STATUS_DRAFT',
      'ENTITY_STATUS_PAUSED',
      'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
    ]).annotate({
      description:
        'Required. Controls whether or not the insertion orders under this campaign can spend their budgets and bid on inventory. * Accepted values are `ENTITY_STATUS_ACTIVE`, `ENTITY_STATUS_ARCHIVED`, and `ENTITY_STATUS_PAUSED`. * For CreateCampaign method, `ENTITY_STATUS_ARCHIVED` is not allowed.',
    }),
  ),
  frequencyCap: Schema.optionalKey(
    FrequencyCapSchema.annotate({
      description: 'Required. The frequency cap setting of the campaign.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The resource name of the campaign.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The timestamp when the campaign was last updated. Assigned by the system.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A single campaign.' })

export type Campaign = Schema.Schema.Type<typeof CampaignSchema>

export const CarrierAndIspTargetingOptionDetailsSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The display name of the carrier or ISP.',
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'CARRIER_AND_ISP_TYPE_UNSPECIFIED',
      'CARRIER_AND_ISP_TYPE_ISP',
      'CARRIER_AND_ISP_TYPE_CARRIER',
    ]).annotate({
      description: "Output only. The type indicating if it's carrier or ISP.",
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Represents a targetable carrier or ISP. This will be populated in the carrier_and_isp_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_CARRIER_AND_ISP`.',
})

export type CarrierAndIspTargetingOptionDetails = Schema.Schema.Type<
  typeof CarrierAndIspTargetingOptionDetailsSchema
>

export const CategoryTargetingOptionDetailsSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The display name of the category.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Represents a targetable category. This will be populated in the category_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_CATEGORY`.',
})

export type CategoryTargetingOptionDetails = Schema.Schema.Type<
  typeof CategoryTargetingOptionDetailsSchema
>

export const ChannelSchema = Schema.Struct({
  advertiserId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the advertiser that owns the channel.' }),
  ),
  channelId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The unique ID of the channel. Assigned by the system.',
      readOnly: true,
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The display name of the channel. Must be UTF-8 encoded with a maximum length of 240 bytes.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The resource name of the channel.',
      readOnly: true,
    }),
  ),
  negativelyTargetedLineItemCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Number of line items that are directly targeting this channel negatively.',
      readOnly: true,
    }),
  ),
  partnerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the partner that owns the channel.' }),
  ),
  positivelyTargetedLineItemCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Number of line items that are directly targeting this channel positively.',
      readOnly: true,
    }),
  ),
}).annotate({
  description: 'A single channel. Channels are custom groups of related websites and apps.',
})

export type Channel = Schema.Schema.Type<typeof ChannelSchema>

export const CmTrackingAdSchema = Schema.Struct({
  cmAdId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ad ID of the campaign manager 360 tracking Ad.' }),
  ),
  cmCreativeId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The creative ID of the campaign manager 360 tracking Ad.',
    }),
  ),
  cmPlacementId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The placement ID of the campaign manager 360 tracking Ad.',
    }),
  ),
}).annotate({ description: 'A Campaign Manager 360 tracking ad.' })

export type CmTrackingAd = Schema.Schema.Type<typeof CmTrackingAdSchema>

export const CombinedAudienceSchema = Schema.Struct({
  combinedAudienceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The unique ID of the combined audience. Assigned by the system.',
      readOnly: true,
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The display name of the combined audience. .',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The resource name of the combined audience.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Describes a combined audience resource.' })

export type CombinedAudience = Schema.Schema.Type<typeof CombinedAudienceSchema>

export const ContactInfoSchema = Schema.Struct({
  countryCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Country code of the member. Must also be set with the following fields: * hashed_first_name * hashed_last_name * zip_codes',
    }),
  ),
  hashedEmails: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of SHA256 hashed email of the member. Before hashing, remove all whitespace and make sure the string is all lowercase.',
    }),
  ),
  hashedFirstName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'SHA256 hashed first name of the member. Before hashing, remove all whitespace and make sure the string is all lowercase. Must also be set with the following fields: * country_code * hashed_last_name * zip_codes',
    }),
  ),
  hashedLastName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'SHA256 hashed last name of the member. Before hashing, remove all whitespace and make sure the string is all lowercase. Must also be set with the following fields: * country_code * hashed_first_name * zip_codes',
    }),
  ),
  hashedPhoneNumbers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of SHA256 hashed phone numbers of the member. Before hashing, all phone numbers must be formatted using the [E.164 format](//en.wikipedia.org/wiki/E.164) and include the country calling code.',
    }),
  ),
  zipCodes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of zip codes of the member. Must also be set with the following fields: * country_code * hashed_first_name * hashed_last_name',
    }),
  ),
}).annotate({ description: 'Contact information defining a Customer Match audience member.' })

export type ContactInfo = Schema.Schema.Type<typeof ContactInfoSchema>

export const ContactInfoListSchema = Schema.Struct({
  contactInfos: Schema.optionalKey(
    Schema.Array(ContactInfoSchema).annotate({
      description:
        "A list of ContactInfo objects defining Customer Match audience members. The size of members after splitting the contact_infos mustn't be greater than 500,000.",
    }),
  ),
}).annotate({
  description:
    'Wrapper message for a list of contact information defining Customer Match audience members.',
})

export type ContactInfoList = Schema.Schema.Type<typeof ContactInfoListSchema>

export const ContentDurationTargetingOptionDetailsSchema = Schema.Struct({
  contentDuration: Schema.optionalKey(
    Schema.Literals([
      'CONTENT_DURATION_UNSPECIFIED',
      'CONTENT_DURATION_UNKNOWN',
      'CONTENT_DURATION_0_TO_1_MIN',
      'CONTENT_DURATION_1_TO_5_MIN',
      'CONTENT_DURATION_5_TO_15_MIN',
      'CONTENT_DURATION_15_TO_30_MIN',
      'CONTENT_DURATION_30_TO_60_MIN',
      'CONTENT_DURATION_OVER_60_MIN',
    ]).annotate({ description: 'Output only. The content duration.', readOnly: true }),
  ),
}).annotate({
  description:
    'Represents a targetable content duration. This will be populated in the content_duration_details field when targeting_type is `TARGETING_TYPE_CONTENT_DURATION`.',
})

export type ContentDurationTargetingOptionDetails = Schema.Schema.Type<
  typeof ContentDurationTargetingOptionDetailsSchema
>

export const ContentGenreTargetingOptionDetailsSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The display name of the content genre',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Represents a targetable content genre. This will be populated in the content_genre_details field when targeting_type is `TARGETING_TYPE_CONTENT_GENRE`.',
})

export type ContentGenreTargetingOptionDetails = Schema.Schema.Type<
  typeof ContentGenreTargetingOptionDetailsSchema
>

export const ContentInstreamPositionTargetingOptionDetailsSchema = Schema.Struct({
  contentInstreamPosition: Schema.optionalKey(
    Schema.Literals([
      'CONTENT_INSTREAM_POSITION_UNSPECIFIED',
      'CONTENT_INSTREAM_POSITION_PRE_ROLL',
      'CONTENT_INSTREAM_POSITION_MID_ROLL',
      'CONTENT_INSTREAM_POSITION_POST_ROLL',
      'CONTENT_INSTREAM_POSITION_UNKNOWN',
    ]).annotate({ description: 'Output only. The content instream position.', readOnly: true }),
  ),
}).annotate({
  description:
    'Represents a targetable content instream position, which could be used by video and audio ads. This will be populated in the content_instream_position_details field when targeting_type is `TARGETING_TYPE_CONTENT_INSTREAM_POSITION`.',
})

export type ContentInstreamPositionTargetingOptionDetails = Schema.Schema.Type<
  typeof ContentInstreamPositionTargetingOptionDetailsSchema
>

export const ContentOutstreamPositionTargetingOptionDetailsSchema = Schema.Struct({
  contentOutstreamPosition: Schema.optionalKey(
    Schema.Literals([
      'CONTENT_OUTSTREAM_POSITION_UNSPECIFIED',
      'CONTENT_OUTSTREAM_POSITION_UNKNOWN',
      'CONTENT_OUTSTREAM_POSITION_IN_ARTICLE',
      'CONTENT_OUTSTREAM_POSITION_IN_BANNER',
      'CONTENT_OUTSTREAM_POSITION_IN_FEED',
      'CONTENT_OUTSTREAM_POSITION_INTERSTITIAL',
    ]).annotate({ description: 'Output only. The content outstream position.', readOnly: true }),
  ),
}).annotate({
  description:
    'Represents a targetable content outstream position, which could be used by display and video ads. This will be populated in the content_outstream_position_details field when targeting_type is `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION`.',
})

export type ContentOutstreamPositionTargetingOptionDetails = Schema.Schema.Type<
  typeof ContentOutstreamPositionTargetingOptionDetailsSchema
>

export const ContentStreamTypeTargetingOptionDetailsSchema = Schema.Struct({
  contentStreamType: Schema.optionalKey(
    Schema.Literals([
      'CONTENT_STREAM_TYPE_UNSPECIFIED',
      'CONTENT_LIVE_STREAM',
      'CONTENT_ON_DEMAND',
    ]).annotate({ description: 'Output only. The content stream type.', readOnly: true }),
  ),
}).annotate({
  description:
    'Represents a targetable content stream type. This will be populated in the content_stream_type_details field when targeting_type is `TARGETING_TYPE_CONTENT_STREAM_TYPE`.',
})

export type ContentStreamTypeTargetingOptionDetails = Schema.Schema.Type<
  typeof ContentStreamTypeTargetingOptionDetailsSchema
>

export const CounterEventSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The name of the counter event.' }),
  ),
  reportingName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The name used to identify this counter event in reports.',
    }),
  ),
}).annotate({ description: 'Counter event of the creative.' })

export type CounterEvent = Schema.Schema.Type<typeof CounterEventSchema>

export const CreateAssetRequestSchema = Schema.Struct({
  filename: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The filename of the asset, including the file extension. The filename must be UTF-8 encoded with a maximum size of 240 bytes.',
    }),
  ),
}).annotate({ description: 'A request message for CreateAsset.' })

export type CreateAssetRequest = Schema.Schema.Type<typeof CreateAssetRequestSchema>

export const CreateAssetResponseSchema = Schema.Struct({
  asset: Schema.optionalKey(
    AssetSchema.annotate({ description: 'The uploaded asset, if successful.' }),
  ),
}).annotate({ description: 'A response message for CreateAsset.' })

export type CreateAssetResponse = Schema.Schema.Type<typeof CreateAssetResponseSchema>

export const IdFilterSchema = Schema.Struct({
  adGroupAdIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'YouTube Ads to download by ID. All IDs must belong to the same Advertiser or Partner specified in CreateSdfDownloadTaskRequest.',
    }),
  ),
  adGroupIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'YouTube Ad Groups to download by ID. All IDs must belong to the same Advertiser or Partner specified in CreateSdfDownloadTaskRequest.',
    }),
  ),
  campaignIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Campaigns to download by ID. All IDs must belong to the same Advertiser or Partner specified in CreateSdfDownloadTaskRequest.',
    }),
  ),
  insertionOrderIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Insertion Orders to download by ID. All IDs must belong to the same Advertiser or Partner specified in CreateSdfDownloadTaskRequest.',
    }),
  ),
  lineItemIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Line Items to download by ID. All IDs must belong to the same Advertiser or Partner specified in CreateSdfDownloadTaskRequest.',
    }),
  ),
  mediaProductIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Media Products to download by ID. All IDs must belong to the same Advertiser or Partner specified in CreateSdfDownloadTaskRequest.',
    }),
  ),
}).annotate({ description: 'A filtering option that filters entities by their entity IDs.' })

export type IdFilter = Schema.Schema.Type<typeof IdFilterSchema>

export const InventorySourceFilterSchema = Schema.Struct({
  inventorySourceIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Inventory Sources to download by ID. All IDs must belong to the same Advertiser or Partner specified in CreateSdfDownloadTaskRequest. Leave empty to download all Inventory Sources for the selected Advertiser or Partner.',
    }),
  ),
}).annotate({ description: 'A filtering option for filtering on Inventory Source entities.' })

export type InventorySourceFilter = Schema.Schema.Type<typeof InventorySourceFilterSchema>

export const ParentEntityFilterSchema = Schema.Struct({
  fileType: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'FILE_TYPE_UNSPECIFIED',
        'FILE_TYPE_CAMPAIGN',
        'FILE_TYPE_MEDIA_PRODUCT',
        'FILE_TYPE_INSERTION_ORDER',
        'FILE_TYPE_LINE_ITEM',
        'FILE_TYPE_AD_GROUP',
        'FILE_TYPE_AD',
      ]),
    ).annotate({ description: 'Required. File types that will be returned.' }),
  ),
  filterIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The IDs of the specified filter type. This is used to filter entities to fetch. If filter type is not `FILTER_TYPE_NONE`, at least one ID must be specified.',
    }),
  ),
  filterType: Schema.optionalKey(
    Schema.Literals([
      'FILTER_TYPE_UNSPECIFIED',
      'FILTER_TYPE_NONE',
      'FILTER_TYPE_ADVERTISER_ID',
      'FILTER_TYPE_CAMPAIGN_ID',
      'FILTER_TYPE_MEDIA_PRODUCT_ID',
      'FILTER_TYPE_INSERTION_ORDER_ID',
      'FILTER_TYPE_LINE_ITEM_ID',
    ]).annotate({ description: 'Required. Filter type used to filter fetched entities.' }),
  ),
}).annotate({
  description:
    'A filtering option that filters on selected file types belonging to a chosen set of filter entities.',
})

export type ParentEntityFilter = Schema.Schema.Type<typeof ParentEntityFilterSchema>

export const CreateSdfDownloadTaskRequestSchema = Schema.Struct({
  advertiserId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the advertiser to download SDF for.' }),
  ),
  idFilter: Schema.optionalKey(
    IdFilterSchema.annotate({ description: 'Filters on entities by their entity IDs.' }),
  ),
  inventorySourceFilter: Schema.optionalKey(
    InventorySourceFilterSchema.annotate({
      description: 'Filters on Inventory Sources by their IDs.',
    }),
  ),
  parentEntityFilter: Schema.optionalKey(
    ParentEntityFilterSchema.annotate({
      description:
        'Filters on selected file types. The entities in each file are filtered by a chosen set of filter entities. The filter entities must be the same type as, or a parent type of, the selected file types.',
    }),
  ),
  partnerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the partner to download SDF for.' }),
  ),
  version: Schema.optionalKey(
    Schema.Literals([
      'SDF_VERSION_UNSPECIFIED',
      'SDF_VERSION_3_1',
      'SDF_VERSION_4',
      'SDF_VERSION_4_1',
      'SDF_VERSION_4_2',
      'SDF_VERSION_5',
      'SDF_VERSION_5_1',
      'SDF_VERSION_5_2',
      'SDF_VERSION_5_3',
      'SDF_VERSION_5_4',
      'SDF_VERSION_5_5',
    ]).annotate({
      description:
        'Required. The SDF version of the downloaded file. If set to `SDF_VERSION_UNSPECIFIED`, this will default to the version specified by the advertiser or partner identified by `root_id`. An advertiser inherits its SDF version from its partner unless configured otherwise.',
    }),
  ),
}).annotate({ description: 'Request message for [SdfDownloadTaskService.CreateSdfDownloadTask].' })

export type CreateSdfDownloadTaskRequest = Schema.Schema.Type<
  typeof CreateSdfDownloadTaskRequestSchema
>

export const ExitEventSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the click tag of the exit event. The name must be unique within one creative. Leave it empty or unset for creatives containing image assets only.',
    }),
  ),
  reportingName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name used to identify this event in reports. Leave it empty or unset for creatives containing image assets only.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'EXIT_EVENT_TYPE_UNSPECIFIED',
      'EXIT_EVENT_TYPE_DEFAULT',
      'EXIT_EVENT_TYPE_BACKUP',
    ]).annotate({ description: 'Required. The type of the exit event.' }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The click through URL of the exit event. This is required when type is: * `EXIT_EVENT_TYPE_DEFAULT` * `EXIT_EVENT_TYPE_BACKUP`',
    }),
  ),
}).annotate({ description: 'Exit event of the creative.' })

export type ExitEvent = Schema.Schema.Type<typeof ExitEventSchema>

export const ObaIconSchema = Schema.Struct({
  clickTrackingUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The click tracking URL of the OBA icon. Only URLs of the following domains are allowed: * https://info.evidon.com * https://l.betrad.com',
    }),
  ),
  dimensions: Schema.optionalKey(
    DimensionsSchema.annotate({ description: 'The dimensions of the OBA icon.' }),
  ),
  landingPageUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The landing page URL of the OBA icon. Only URLs of the following domains are allowed: * https://info.evidon.com * https://l.betrad.com',
    }),
  ),
  position: Schema.optionalKey(
    Schema.Literals([
      'OBA_ICON_POSITION_UNSPECIFIED',
      'OBA_ICON_POSITION_UPPER_RIGHT',
      'OBA_ICON_POSITION_UPPER_LEFT',
      'OBA_ICON_POSITION_LOWER_RIGHT',
      'OBA_ICON_POSITION_LOWER_LEFT',
    ]).annotate({ description: 'The position of the OBA icon on the creative.' }),
  ),
  program: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The program of the OBA icon. For example: “AdChoices”.',
    }),
  ),
  resourceMimeType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The MIME type of the OBA icon resource.' }),
  ),
  resourceUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL of the OBA icon resource.' }),
  ),
  viewTrackingUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The view tracking URL of the OBA icon. Only URLs of the following domains are allowed: * https://info.evidon.com * https://l.betrad.com',
    }),
  ),
}).annotate({ description: 'OBA Icon for a Creative' })

export type ObaIcon = Schema.Schema.Type<typeof ObaIconSchema>

export const ExchangeReviewStatusSchema = Schema.Struct({
  exchange: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The exchange reviewing the creative.' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'REVIEW_STATUS_UNSPECIFIED',
      'REVIEW_STATUS_APPROVED',
      'REVIEW_STATUS_REJECTED',
      'REVIEW_STATUS_PENDING',
    ]).annotate({ description: 'Status of the exchange review.' }),
  ),
}).annotate({ description: 'Exchange review status for the creative.' })

export type ExchangeReviewStatus = Schema.Schema.Type<typeof ExchangeReviewStatusSchema>

export const PublisherReviewStatusSchema = Schema.Struct({
  publisherName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The publisher reviewing the creative.' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'REVIEW_STATUS_UNSPECIFIED',
      'REVIEW_STATUS_APPROVED',
      'REVIEW_STATUS_REJECTED',
      'REVIEW_STATUS_PENDING',
    ]).annotate({ description: 'Status of the publisher review.' }),
  ),
}).annotate({ description: 'Publisher review status for the creative.' })

export type PublisherReviewStatus = Schema.Schema.Type<typeof PublisherReviewStatusSchema>

export const ReviewStatusInfoSchema = Schema.Struct({
  approvalStatus: Schema.optionalKey(
    Schema.Literals([
      'APPROVAL_STATUS_UNSPECIFIED',
      'APPROVAL_STATUS_PENDING_NOT_SERVABLE',
      'APPROVAL_STATUS_PENDING_SERVABLE',
      'APPROVAL_STATUS_APPROVED_SERVABLE',
      'APPROVAL_STATUS_REJECTED_NOT_SERVABLE',
    ]).annotate({
      description:
        'Represents the basic approval needed for a creative to begin serving. Summary of creative_and_landing_page_review_status and content_and_policy_review_status.',
    }),
  ),
  contentAndPolicyReviewStatus: Schema.optionalKey(
    Schema.Literals([
      'REVIEW_STATUS_UNSPECIFIED',
      'REVIEW_STATUS_APPROVED',
      'REVIEW_STATUS_REJECTED',
      'REVIEW_STATUS_PENDING',
    ]).annotate({ description: 'Content and policy review status for the creative.' }),
  ),
  creativeAndLandingPageReviewStatus: Schema.optionalKey(
    Schema.Literals([
      'REVIEW_STATUS_UNSPECIFIED',
      'REVIEW_STATUS_APPROVED',
      'REVIEW_STATUS_REJECTED',
      'REVIEW_STATUS_PENDING',
    ]).annotate({ description: 'Creative and landing page review status for the creative.' }),
  ),
  exchangeReviewStatuses: Schema.optionalKey(
    Schema.Array(ExchangeReviewStatusSchema).annotate({
      description: 'Exchange review statuses for the creative.',
    }),
  ),
  publisherReviewStatuses: Schema.optionalKey(
    Schema.Array(PublisherReviewStatusSchema).annotate({
      description: 'Publisher review statuses for the creative.',
    }),
  ),
}).annotate({ description: 'Review statuses for the creative.' })

export type ReviewStatusInfo = Schema.Schema.Type<typeof ReviewStatusInfoSchema>

export const ThirdPartyUrlSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals([
      'THIRD_PARTY_URL_TYPE_UNSPECIFIED',
      'THIRD_PARTY_URL_TYPE_IMPRESSION',
      'THIRD_PARTY_URL_TYPE_CLICK_TRACKING',
      'THIRD_PARTY_URL_TYPE_AUDIO_VIDEO_START',
      'THIRD_PARTY_URL_TYPE_AUDIO_VIDEO_FIRST_QUARTILE',
      'THIRD_PARTY_URL_TYPE_AUDIO_VIDEO_MIDPOINT',
      'THIRD_PARTY_URL_TYPE_AUDIO_VIDEO_THIRD_QUARTILE',
      'THIRD_PARTY_URL_TYPE_AUDIO_VIDEO_COMPLETE',
      'THIRD_PARTY_URL_TYPE_AUDIO_VIDEO_MUTE',
      'THIRD_PARTY_URL_TYPE_AUDIO_VIDEO_PAUSE',
      'THIRD_PARTY_URL_TYPE_AUDIO_VIDEO_REWIND',
      'THIRD_PARTY_URL_TYPE_AUDIO_VIDEO_FULLSCREEN',
      'THIRD_PARTY_URL_TYPE_AUDIO_VIDEO_STOP',
      'THIRD_PARTY_URL_TYPE_AUDIO_VIDEO_CUSTOM',
      'THIRD_PARTY_URL_TYPE_AUDIO_VIDEO_SKIP',
      'THIRD_PARTY_URL_TYPE_AUDIO_VIDEO_PROGRESS',
    ]).annotate({ description: 'The type of interaction needs to be tracked by the tracking URL' }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Tracking URL used to track the interaction. Provide a URL with optional path or query string, beginning with `https:`. For example, https://www.example.com/path',
    }),
  ),
}).annotate({
  description:
    'Tracking URLs from third parties to track interactions with an audio or a video creative.',
})

export type ThirdPartyUrl = Schema.Schema.Type<typeof ThirdPartyUrlSchema>

export const TimerEventSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The name of the timer event.' }),
  ),
  reportingName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The name used to identify this timer event in reports.',
    }),
  ),
}).annotate({ description: 'Timer event of the creative.' })

export type TimerEvent = Schema.Schema.Type<typeof TimerEventSchema>

export const TranscodeSchema = Schema.Struct({
  audioBitRateKbps: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The bit rate for the audio stream of the transcoded video, or the bit rate for the transcoded audio, in kilobits per second.',
    }),
  ),
  audioSampleRateHz: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The sample rate for the audio stream of the transcoded video, or the sample rate for the transcoded audio, in hertz.',
    }),
  ),
  bitRateKbps: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The transcoding bit rate of the transcoded video, in kilobits per second.',
    }),
  ),
  dimensions: Schema.optionalKey(
    DimensionsSchema.annotate({ description: 'The dimensions of the transcoded video.' }),
  ),
  fileSizeBytes: Schema.optionalKey(
    Schema.String.annotate({ description: 'The size of the transcoded file, in bytes.' }),
  ),
  frameRate: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The frame rate of the transcoded video, in frames per second.' }),
  ),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The MIME type of the transcoded file.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the transcoded file.' }),
  ),
  transcoded: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates if the transcoding was successful.' }),
  ),
}).annotate({ description: 'Represents information about the transcoded audio or video file.' })

export type Transcode = Schema.Schema.Type<typeof TranscodeSchema>

export const UniversalAdIdSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique creative identifier.' }),
  ),
  registry: Schema.optionalKey(
    Schema.Literals([
      'UNIVERSAL_AD_REGISTRY_UNSPECIFIED',
      'UNIVERSAL_AD_REGISTRY_OTHER',
      'UNIVERSAL_AD_REGISTRY_AD_ID',
      'UNIVERSAL_AD_REGISTRY_CLEARCAST',
      'UNIVERSAL_AD_REGISTRY_DV360',
      'UNIVERSAL_AD_REGISTRY_CM',
    ]).annotate({ description: 'The registry provides unique creative identifiers.' }),
  ),
}).annotate({
  description:
    'A creative identifier provided by a registry that is unique across all platforms. This is part of the VAST 4.0 standard.',
})

export type UniversalAdId = Schema.Schema.Type<typeof UniversalAdIdSchema>

export const CreativeSchema = Schema.Struct({
  additionalDimensions: Schema.optionalKey(
    Schema.Array(DimensionsSchema).annotate({
      description:
        'Additional dimensions. Applicable when creative_type is one of: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE` * `CREATIVE_TYPE_NATIVE` * `CREATIVE_TYPE_NATIVE_SITE_SQUARE` * `CREATIVE_TYPE_LIGHTBOX` * `CREATIVE_TYPE_PUBLISHER_HOSTED` If this field is specified, width_pixels and height_pixels are both required and must be greater than or equal to 0.',
    }),
  ),
  advertiserId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The unique ID of the advertiser the creative belongs to.',
      readOnly: true,
    }),
  ),
  appendedTag: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Third-party HTML tracking tag to be appended to the creative tag.',
    }),
  ),
  assets: Schema.optionalKey(
    Schema.Array(AssetAssociationSchema).annotate({
      description: 'Required. Assets associated to this creative.',
    }),
  ),
  cmPlacementId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The unique ID of the Campaign Manager 360 placement associated with the creative. This field is only applicable for creatives that are synced from Campaign Manager.',
      readOnly: true,
    }),
  ),
  cmTrackingAd: Schema.optionalKey(
    CmTrackingAdSchema.annotate({
      description:
        'The Campaign Manager 360 tracking ad associated with the creative. Optional for the following creative_type when created by an advertiser that uses both Campaign Manager 360 and third-party ad serving: * `CREATIVE_TYPE_NATIVE` * `CREATIVE_TYPE_NATIVE_SITE_SQUARE` Output only for other cases.',
    }),
  ),
  companionCreativeIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The IDs of companion creatives for a video creative. You can assign existing display creatives (with image or HTML5 assets) to serve surrounding the publisher's video player. Companions display around the video player while the video is playing and remain after the video has completed. Creatives contain additional dimensions can not be companion creatives. This field is only supported for following creative_type: * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_VIDEO`",
    }),
  ),
  counterEvents: Schema.optionalKey(
    Schema.Array(CounterEventSchema).annotate({
      description:
        'Counter events for a rich media creative. Counters track the number of times that a user interacts with any part of a rich media creative in a specified way (mouse-overs, mouse-outs, clicks, taps, data loading, keyboard entries, etc.). Any event that can be captured in the creative can be recorded as a counter. Leave it empty or unset for creatives containing image assets only.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The timestamp when the creative was created. Assigned by the system.',
      readOnly: true,
    }),
  ),
  creativeAttributes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'CREATIVE_ATTRIBUTE_UNSPECIFIED',
        'CREATIVE_ATTRIBUTE_VAST',
        'CREATIVE_ATTRIBUTE_VPAID_LINEAR',
        'CREATIVE_ATTRIBUTE_VPAID_NON_LINEAR',
      ]),
    ).annotate({
      description:
        'Output only. A list of attributes of the creative that is generated by the system.',
      readOnly: true,
    }),
  ),
  creativeId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The unique ID of the creative. Assigned by the system.',
      readOnly: true,
    }),
  ),
  creativeType: Schema.optionalKey(
    Schema.Literals([
      'CREATIVE_TYPE_UNSPECIFIED',
      'CREATIVE_TYPE_STANDARD',
      'CREATIVE_TYPE_EXPANDABLE',
      'CREATIVE_TYPE_VIDEO',
      'CREATIVE_TYPE_NATIVE',
      'CREATIVE_TYPE_TEMPLATED_APP_INSTALL',
      'CREATIVE_TYPE_NATIVE_SITE_SQUARE',
      'CREATIVE_TYPE_TEMPLATED_APP_INSTALL_INTERSTITIAL',
      'CREATIVE_TYPE_LIGHTBOX',
      'CREATIVE_TYPE_NATIVE_APP_INSTALL',
      'CREATIVE_TYPE_NATIVE_APP_INSTALL_SQUARE',
      'CREATIVE_TYPE_AUDIO',
      'CREATIVE_TYPE_PUBLISHER_HOSTED',
      'CREATIVE_TYPE_NATIVE_VIDEO',
      'CREATIVE_TYPE_TEMPLATED_APP_INSTALL_VIDEO',
    ]).annotate({ description: 'Required. Immutable. The type of the creative.' }),
  ),
  dimensions: Schema.optionalKey(
    DimensionsSchema.annotate({
      description:
        'Required. Primary dimensions of the creative. Applicable to all creative types. The value of width_pixels and height_pixels defaults to `0` when creative_type is one of: * `CREATIVE_TYPE_VIDEO` * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_NATIVE_VIDEO`',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The display name of the creative. Must be UTF-8 encoded with a maximum size of 240 bytes.',
    }),
  ),
  dynamic: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Indicates whether the creative is dynamic.',
      readOnly: true,
    }),
  ),
  entityStatus: Schema.optionalKey(
    Schema.Literals([
      'ENTITY_STATUS_UNSPECIFIED',
      'ENTITY_STATUS_ACTIVE',
      'ENTITY_STATUS_ARCHIVED',
      'ENTITY_STATUS_DRAFT',
      'ENTITY_STATUS_PAUSED',
      'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
    ]).annotate({
      description:
        'Required. Controls whether or not the creative can serve. Accepted values are: * `ENTITY_STATUS_ACTIVE` * `ENTITY_STATUS_ARCHIVED` * `ENTITY_STATUS_PAUSED`',
    }),
  ),
  exitEvents: Schema.optionalKey(
    Schema.Array(ExitEventSchema).annotate({
      description:
        'Required. Exit events for this creative. An exit (also known as a click tag) is any area in your creative that someone can click or tap to open an advertiser\'s landing page. Every creative must include at least one exit. You can add an exit to your creative in any of the following ways: * Use Google Web Designer\'s tap area. * Define a JavaScript variable called "clickTag". * Use the Enabler (Enabler.exit()) to track exits in rich media formats.',
    }),
  ),
  expandOnHover: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Indicates the creative will automatically expand on hover. Optional and only valid for third-party expandable creatives. Third-party expandable creatives are creatives with following hosting source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_EXPANDABLE`',
    }),
  ),
  expandingDirection: Schema.optionalKey(
    Schema.Literals([
      'EXPANDING_DIRECTION_UNSPECIFIED',
      'EXPANDING_DIRECTION_NONE',
      'EXPANDING_DIRECTION_UP',
      'EXPANDING_DIRECTION_DOWN',
      'EXPANDING_DIRECTION_LEFT',
      'EXPANDING_DIRECTION_RIGHT',
      'EXPANDING_DIRECTION_UP_AND_LEFT',
      'EXPANDING_DIRECTION_UP_AND_RIGHT',
      'EXPANDING_DIRECTION_DOWN_AND_LEFT',
      'EXPANDING_DIRECTION_DOWN_AND_RIGHT',
      'EXPANDING_DIRECTION_UP_OR_DOWN',
      'EXPANDING_DIRECTION_LEFT_OR_RIGHT',
      'EXPANDING_DIRECTION_ANY_DIAGONAL',
    ]).annotate({
      description:
        'Optional. Specifies the expanding direction of the creative. Required and only valid for third-party expandable creatives. Third-party expandable creatives are creatives with following hosting source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_EXPANDABLE`',
    }),
  ),
  hostingSource: Schema.optionalKey(
    Schema.Literals([
      'HOSTING_SOURCE_UNSPECIFIED',
      'HOSTING_SOURCE_CM',
      'HOSTING_SOURCE_THIRD_PARTY',
      'HOSTING_SOURCE_HOSTED',
      'HOSTING_SOURCE_RICH_MEDIA',
    ]).annotate({ description: 'Required. Indicates where the creative is hosted.' }),
  ),
  html5Video: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Indicates the third-party VAST tag creative requires HTML5 Video support. Output only and only valid for third-party VAST tag creatives. Third-party VAST tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_VIDEO`',
      readOnly: true,
    }),
  ),
  iasCampaignMonitoring: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether Integral Ad Science (IAS) campaign monitoring is enabled. To enable this for the creative, make sure the Advertiser.creative_config.ias_client_id has been set to your IAS client ID.',
    }),
  ),
  integrationCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID information used to link this creative to an external system. Must be UTF-8 encoded with a length of no more than 10,000 characters.',
    }),
  ),
  jsTrackerUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'JavaScript measurement URL from supported third-party verification providers (ComScore, DoubleVerify, IAS, Moat). HTML script tags are not supported. This field is only writeable in following creative_type: * `CREATIVE_TYPE_NATIVE` * `CREATIVE_TYPE_NATIVE_SITE_SQUARE` * `CREATIVE_TYPE_NATIVE_VIDEO`',
    }),
  ),
  lineItemIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Output only. The IDs of the line items this creative is associated with. To associate a creative to a line item, use LineItem.creative_ids instead.',
      readOnly: true,
    }),
  ),
  mediaDuration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Media duration of the creative. Applicable when creative_type is one of: * `CREATIVE_TYPE_VIDEO` * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_NATIVE_VIDEO` * `CREATIVE_TYPE_PUBLISHER_HOSTED`',
      readOnly: true,
    }),
  ),
  mp3Audio: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Indicates the third-party audio creative supports MP3. Output only and only valid for third-party audio creatives. Third-party audio creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_AUDIO`',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The resource name of the creative.',
      readOnly: true,
    }),
  ),
  notes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'User notes for this creative. Must be UTF-8 encoded with a length of no more than 20,000 characters.',
    }),
  ),
  obaIcon: Schema.optionalKey(
    ObaIconSchema.annotate({
      description:
        'Specifies the OBA icon for a video creative. This field is only supported in following creative_type: * `CREATIVE_TYPE_VIDEO`',
    }),
  ),
  oggAudio: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Indicates the third-party audio creative supports OGG. Output only and only valid for third-party audio creatives. Third-party audio creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_AUDIO`',
      readOnly: true,
    }),
  ),
  progressOffset: Schema.optionalKey(
    AudioVideoOffsetSchema.annotate({
      description:
        'Amount of time to play the video before counting a view. This field is required when skippable is true. This field is only supported for the following creative_type: * `CREATIVE_TYPE_VIDEO`',
    }),
  ),
  requireHtml5: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Indicates that the creative relies on HTML5 to render properly. Optional and only valid for third-party tag creatives. Third-party tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE`',
    }),
  ),
  requireMraid: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Indicates that the creative requires MRAID (Mobile Rich Media Ad Interface Definitions system). Set this if the creative relies on mobile gestures for interactivity, such as swiping or tapping. Optional and only valid for third-party tag creatives. Third-party tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE`',
    }),
  ),
  requirePingForAttribution: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Indicates that the creative will wait for a return ping for attribution. Only valid when using a Campaign Manager 360 tracking ad with a third-party ad server parameter and the ${DC_DBM_TOKEN} macro. Optional and only valid for third-party tag creatives or third-party VAST tag creatives. Third-party tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE` Third-party VAST tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_VIDEO`',
    }),
  ),
  reviewStatus: Schema.optionalKey(
    ReviewStatusInfoSchema.annotate({
      description: 'Output only. The current status of the creative review process.',
      readOnly: true,
    }),
  ),
  skipOffset: Schema.optionalKey(
    AudioVideoOffsetSchema.annotate({
      description:
        'Amount of time to play the video before the skip button appears. This field is required when skippable is true. This field is only supported for the following creative_type: * `CREATIVE_TYPE_VIDEO`',
    }),
  ),
  skippable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the user can choose to skip a video creative. This field is only supported for the following creative_type: * `CREATIVE_TYPE_VIDEO`',
    }),
  ),
  thirdPartyTag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The original third-party tag used for the creative. Required and only valid for third-party tag creatives. Third-party tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE`',
    }),
  ),
  thirdPartyUrls: Schema.optionalKey(
    Schema.Array(ThirdPartyUrlSchema).annotate({
      description:
        'Tracking URLs from third parties to track interactions with a video creative. This field is only supported for the following creative_type: * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_VIDEO` * `CREATIVE_TYPE_NATIVE_VIDEO`',
    }),
  ),
  timerEvents: Schema.optionalKey(
    Schema.Array(TimerEventSchema).annotate({
      description:
        'Timer custom events for a rich media creative. Timers track the time during which a user views and interacts with a specified part of a rich media creative. A creative can have multiple timer events, each timed independently. Leave it empty or unset for creatives containing image assets only.',
    }),
  ),
  trackerUrls: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Tracking URLs for analytics providers or third-party ad technology vendors. The URLs must start with https (except on inventory that doesn't require SSL compliance). If using macros in your URL, use only macros supported by Display & Video 360. Standard URLs only, no IMG or SCRIPT tags. This field is only writeable in following creative_type: * `CREATIVE_TYPE_NATIVE` * `CREATIVE_TYPE_NATIVE_SITE_SQUARE` * `CREATIVE_TYPE_NATIVE_VIDEO`",
    }),
  ),
  transcodes: Schema.optionalKey(
    Schema.Array(TranscodeSchema).annotate({
      description:
        "Output only. Audio/Video transcodes. Display & Video 360 transcodes the main asset into a number of alternative versions that use different file formats or have different properties (resolution, audio bit rate, and video bit rate), each designed for specific video players or bandwidths. These transcodes give a publisher's system more options to choose from for each impression on your video and ensures that the appropriate file serves based on the viewer’s connection and screen size. This field is only supported in following creative_type: * `CREATIVE_TYPE_VIDEO` * `CREATIVE_TYPE_NATIVE_VIDEO` * `CREATIVE_TYPE_AUDIO`",
      readOnly: true,
    }),
  ),
  universalAdId: Schema.optionalKey(
    UniversalAdIdSchema.annotate({
      description:
        'Optional. An optional creative identifier provided by a registry that is unique across all platforms. Universal Ad ID is part of the VAST 4.0 standard. It can be modified after the creative is created. This field is only supported for the following creative_type: * `CREATIVE_TYPE_VIDEO`',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The timestamp when the creative was last updated, either by the user or system (e.g. creative review). Assigned by the system.',
      readOnly: true,
    }),
  ),
  vastTagUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The URL of the VAST tag for a third-party VAST tag creative. Required and only valid for third-party VAST tag creatives. Third-party VAST tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_VIDEO`',
    }),
  ),
  vpaid: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Indicates the third-party VAST tag creative requires VPAID (Digital Video Player-Ad Interface). Output only and only valid for third-party VAST tag creatives. Third-party VAST tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_VIDEO`',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A single Creative.' })

export type Creative = Schema.Schema.Type<typeof CreativeSchema>

export const InventorySourceDisplayCreativeConfigSchema = Schema.Struct({
  creativeSize: Schema.optionalKey(
    DimensionsSchema.annotate({
      description:
        'The size requirements for display creatives that can be assigned to the inventory source.',
    }),
  ),
}).annotate({ description: 'The configuration for display creatives.' })

export type InventorySourceDisplayCreativeConfig = Schema.Schema.Type<
  typeof InventorySourceDisplayCreativeConfigSchema
>

export const InventorySourceVideoCreativeConfigSchema = Schema.Struct({
  duration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The duration requirements for the video creatives that can be assigned to the inventory source.',
    }),
  ),
}).annotate({ description: 'The configuration for video creatives.' })

export type InventorySourceVideoCreativeConfig = Schema.Schema.Type<
  typeof InventorySourceVideoCreativeConfigSchema
>

export const CreativeConfigSchema = Schema.Struct({
  creativeType: Schema.optionalKey(
    Schema.Literals([
      'CREATIVE_TYPE_UNSPECIFIED',
      'CREATIVE_TYPE_STANDARD',
      'CREATIVE_TYPE_EXPANDABLE',
      'CREATIVE_TYPE_VIDEO',
      'CREATIVE_TYPE_NATIVE',
      'CREATIVE_TYPE_TEMPLATED_APP_INSTALL',
      'CREATIVE_TYPE_NATIVE_SITE_SQUARE',
      'CREATIVE_TYPE_TEMPLATED_APP_INSTALL_INTERSTITIAL',
      'CREATIVE_TYPE_LIGHTBOX',
      'CREATIVE_TYPE_NATIVE_APP_INSTALL',
      'CREATIVE_TYPE_NATIVE_APP_INSTALL_SQUARE',
      'CREATIVE_TYPE_AUDIO',
      'CREATIVE_TYPE_PUBLISHER_HOSTED',
      'CREATIVE_TYPE_NATIVE_VIDEO',
      'CREATIVE_TYPE_TEMPLATED_APP_INSTALL_VIDEO',
    ]).annotate({
      description:
        'The type of creative that can be assigned to the inventory source. Only the following types are supported: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_VIDEO`',
    }),
  ),
  displayCreativeConfig: Schema.optionalKey(
    InventorySourceDisplayCreativeConfigSchema.annotate({
      description:
        'The configuration for display creatives. Applicable when creative_type is `CREATIVE_TYPE_STANDARD`.',
    }),
  ),
  videoCreativeConfig: Schema.optionalKey(
    InventorySourceVideoCreativeConfigSchema.annotate({
      description:
        'The configuration for video creatives. Applicable when creative_type is `CREATIVE_TYPE_VIDEO`.',
    }),
  ),
}).annotate({ description: 'Creative requirements configuration for the inventory source.' })

export type CreativeConfig = Schema.Schema.Type<typeof CreativeConfigSchema>

export const CustomBiddingModelDetailsSchema = Schema.Struct({
  advertiserId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique ID of the relevant advertiser.' }),
  ),
  readinessState: Schema.optionalKey(
    Schema.Literals([
      'READINESS_STATE_UNSPECIFIED',
      'READINESS_STATE_ACTIVE',
      'READINESS_STATE_INSUFFICIENT_DATA',
      'READINESS_STATE_TRAINING',
      'READINESS_STATE_NO_VALID_SCRIPT',
    ]).annotate({ description: 'The readiness state of custom bidding model.' }),
  ),
  suspensionState: Schema.optionalKey(
    Schema.Literals([
      'SUSPENSION_STATE_UNSPECIFIED',
      'SUSPENSION_STATE_ENABLED',
      'SUSPENSION_STATE_DORMANT',
      'SUSPENSION_STATE_SUSPENDED',
    ]).annotate({
      description: 'Output only. The suspension state of custom bidding model.',
      readOnly: true,
    }),
  ),
}).annotate({
  description: 'The details of a custom bidding algorithm model for a single shared advertiser.',
})

export type CustomBiddingModelDetails = Schema.Schema.Type<typeof CustomBiddingModelDetailsSchema>

export const CustomBiddingAlgorithmSchema = Schema.Struct({
  advertiserId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The unique ID of the advertiser that owns the custom bidding algorithm.',
    }),
  ),
  customBiddingAlgorithmId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The unique ID of the custom bidding algorithm. Assigned by the system.',
      readOnly: true,
    }),
  ),
  customBiddingAlgorithmType: Schema.optionalKey(
    Schema.Literals([
      'CUSTOM_BIDDING_ALGORITHM_TYPE_UNSPECIFIED',
      'SCRIPT_BASED',
      'ADS_DATA_HUB_BASED',
      'GOAL_BUILDER_BASED',
    ]).annotate({ description: 'Required. Immutable. The type of custom bidding algorithm.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The display name of the custom bidding algorithm. Must be UTF-8 encoded with a maximum size of 240 bytes.',
    }),
  ),
  entityStatus: Schema.optionalKey(
    Schema.Literals([
      'ENTITY_STATUS_UNSPECIFIED',
      'ENTITY_STATUS_ACTIVE',
      'ENTITY_STATUS_ARCHIVED',
      'ENTITY_STATUS_DRAFT',
      'ENTITY_STATUS_PAUSED',
      'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
    ]).annotate({
      description:
        'Controls whether or not the custom bidding algorithm can be used as a bidding strategy. Accepted values are: * `ENTITY_STATUS_ACTIVE` * `ENTITY_STATUS_ARCHIVED`',
    }),
  ),
  modelDetails: Schema.optionalKey(
    Schema.Array(CustomBiddingModelDetailsSchema).annotate({
      description:
        'Output only. The details of custom bidding models for each advertiser who has access. This field may only include the details of the queried advertiser if the algorithm [`owner`](/display-video/api/reference/rest/v1/customBiddingAlgorithms#CustomBiddingAlgorithm.FIELDS.oneof_owner) is a partner and is being retrieved using an advertiser [`accessor`](/display-video/api/reference/rest/v1/customBiddingAlgorithms/list#body.QUERY_PARAMETERS.oneof_accessor).',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The resource name of the custom bidding algorithm.',
      readOnly: true,
    }),
  ),
  partnerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The unique ID of the partner that owns the custom bidding algorithm.',
    }),
  ),
  sharedAdvertiserIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The IDs of the advertisers who have access to this algorithm. If advertiser_id is set, this field will only consist of that value. This field will not be set if the algorithm [`owner`](/display-video/api/reference/rest/v1/customBiddingAlgorithms#CustomBiddingAlgorithm.FIELDS.oneof_owner) is a partner and is being retrieved using an advertiser [`accessor`](/display-video/api/reference/rest/v1/customBiddingAlgorithms/list#body.QUERY_PARAMETERS.oneof_accessor).',
    }),
  ),
}).annotate({ description: 'A single custom bidding algorithm.' })

export type CustomBiddingAlgorithm = Schema.Schema.Type<typeof CustomBiddingAlgorithmSchema>

export const ScriptErrorSchema = Schema.Struct({
  column: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The column number in the script where the error was thrown.',
    }),
  ),
  errorCode: Schema.optionalKey(
    Schema.Literals([
      'ERROR_CODE_UNSPECIFIED',
      'SYNTAX_ERROR',
      'DEPRECATED_SYNTAX',
      'INTERNAL_ERROR',
    ]).annotate({ description: 'The type of error.' }),
  ),
  errorMessage: Schema.optionalKey(
    Schema.String.annotate({ description: 'The detailed error message.' }),
  ),
  line: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The line number in the script where the error was thrown.',
    }),
  ),
}).annotate({ description: 'An error message for a custom bidding script.' })

export type ScriptError = Schema.Schema.Type<typeof ScriptErrorSchema>

export const CustomBiddingScriptRefSchema = Schema.Struct({
  resourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A resource name to be used in media.download to Download the script files. Or media.upload to Upload the script files. Resource names have the format `customBiddingAlgorithms/{custom_bidding_algorithm_id}/scriptRef/{ref_id}`.',
    }),
  ),
}).annotate({ description: 'The reference to the uploaded custom bidding script file.' })

export type CustomBiddingScriptRef = Schema.Schema.Type<typeof CustomBiddingScriptRefSchema>

export const CustomBiddingScriptSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Whether the script is currently being used for scoring by the parent algorithm.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the script was created.',
      readOnly: true,
    }),
  ),
  customBiddingAlgorithmId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The unique ID of the custom bidding algorithm the script belongs to.',
      readOnly: true,
    }),
  ),
  customBiddingScriptId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The unique ID of the custom bidding script.',
      readOnly: true,
    }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(ScriptErrorSchema).annotate({
      description:
        'Output only. Error details of a rejected custom bidding script. This field will only be populated when Script.state is REJECTED.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The resource name of the custom bidding script.',
      readOnly: true,
    }),
  ),
  script: Schema.optionalKey(
    CustomBiddingScriptRefSchema.annotate({
      description: 'The reference to the uploaded script file.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'ACCEPTED', 'REJECTED', 'PENDING']).annotate({
      description: 'Output only. The state of the custom bidding script.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A single custom bidding script.' })

export type CustomBiddingScript = Schema.Schema.Type<typeof CustomBiddingScriptSchema>

export const CustomLabelSchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.Literals([
      'CUSTOM_LABEL_KEY_UNSPECIFIED',
      'CUSTOM_LABEL_KEY_0',
      'CUSTOM_LABEL_KEY_1',
      'CUSTOM_LABEL_KEY_2',
      'CUSTOM_LABEL_KEY_3',
      'CUSTOM_LABEL_KEY_4',
    ]).annotate({ description: 'The key of the label.' }),
  ),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'The value of the label.' })),
}).annotate({ description: 'The key and value of a custom label.' })

export type CustomLabel = Schema.Schema.Type<typeof CustomLabelSchema>

export const CustomListSchema = Schema.Struct({
  customListId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The unique ID of the custom list. Assigned by the system.',
      readOnly: true,
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The display name of the custom list. .',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The resource name of the custom list.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Describes a custom list entity, such as a custom affinity or custom intent audience list.',
})

export type CustomList = Schema.Schema.Type<typeof CustomListSchema>

export const DeactivateManualTriggerRequestSchema = Schema.Struct({}).annotate({
  description: 'Request message for ManualTriggerService.DeactivateManualTrigger.',
})

export type DeactivateManualTriggerRequest = Schema.Schema.Type<
  typeof DeactivateManualTriggerRequestSchema
>

export const DeviceMakeModelTargetingOptionDetailsSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The display name of the device make and model.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Represents a targetable device make and model. This will be populated in the device_make_model_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_DEVICE_MAKE_MODEL`.',
})

export type DeviceMakeModelTargetingOptionDetails = Schema.Schema.Type<
  typeof DeviceMakeModelTargetingOptionDetailsSchema
>

export const DeviceTypeTargetingOptionDetailsSchema = Schema.Struct({
  deviceType: Schema.optionalKey(
    Schema.Literals([
      'DEVICE_TYPE_UNSPECIFIED',
      'DEVICE_TYPE_COMPUTER',
      'DEVICE_TYPE_CONNECTED_TV',
      'DEVICE_TYPE_SMART_PHONE',
      'DEVICE_TYPE_TABLET',
    ]).annotate({
      description: 'Output only. The device type that is used to be targeted.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Represents a targetable device type. This will be populated in the device_type_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_DEVICE_TYPE`.',
})

export type DeviceTypeTargetingOptionDetails = Schema.Schema.Type<
  typeof DeviceTypeTargetingOptionDetailsSchema
>

export const DigitalContentLabelTargetingOptionDetailsSchema = Schema.Struct({
  contentRatingTier: Schema.optionalKey(
    Schema.Literals([
      'CONTENT_RATING_TIER_UNSPECIFIED',
      'CONTENT_RATING_TIER_UNRATED',
      'CONTENT_RATING_TIER_GENERAL',
      'CONTENT_RATING_TIER_PARENTAL_GUIDANCE',
      'CONTENT_RATING_TIER_TEENS',
      'CONTENT_RATING_TIER_MATURE',
      'CONTENT_RATING_TIER_FAMILIES',
    ]).annotate({
      description: 'Output only. An enum for the content label brand safety tiers.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Represents a targetable digital content label rating tier. This will be populated in the digital_content_label_details field of the TargetingOption when targeting_type is `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION`.',
})

export type DigitalContentLabelTargetingOptionDetails = Schema.Schema.Type<
  typeof DigitalContentLabelTargetingOptionDetailsSchema
>

export const DisplayVideoSourceAdSchema = Schema.Struct({
  creativeId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the source creative.' }),
  ),
}).annotate({ description: 'The ad sourced from a DV360 creative.' })

export type DisplayVideoSourceAd = Schema.Schema.Type<typeof DisplayVideoSourceAdSchema>

export const DuplicateLineItemRequestSchema = Schema.Struct({
  targetDisplayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The display name of the new line item. Must be UTF-8 encoded with a maximum size of 240 bytes.',
    }),
  ),
}).annotate({ description: 'Request message for LineItemService.DuplicateLineItem.' })

export type DuplicateLineItemRequest = Schema.Schema.Type<typeof DuplicateLineItemRequestSchema>

export const DuplicateLineItemResponseSchema = Schema.Struct({
  duplicateLineItemId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the created line item.' }),
  ),
})

export type DuplicateLineItemResponse = Schema.Schema.Type<typeof DuplicateLineItemResponseSchema>

export const MobileDeviceIdListSchema = Schema.Struct({
  mobileDeviceIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A list of mobile device IDs defining Customer Match audience members. The size of mobile_device_ids mustn't be greater than 500,000.",
    }),
  ),
}).annotate({
  description:
    'Wrapper message for a list of mobile device IDs defining Customer Match audience members.',
})

export type MobileDeviceIdList = Schema.Schema.Type<typeof MobileDeviceIdListSchema>

export const EditCustomerMatchMembersRequestSchema = Schema.Struct({
  addedContactInfoList: Schema.optionalKey(
    ContactInfoListSchema.annotate({
      description: 'Input only. A list of contact information to define the members to be added.',
    }),
  ),
  addedMobileDeviceIdList: Schema.optionalKey(
    MobileDeviceIdListSchema.annotate({
      description: 'Input only. A list of mobile device IDs to define the members to be added.',
    }),
  ),
  advertiserId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The ID of the owner advertiser of the updated Customer Match FirstAndThirdPartyAudience.',
    }),
  ),
}).annotate({
  description: 'Request message for FirstAndThirdPartyAudienceService.EditCustomerMatchMembers.',
})

export type EditCustomerMatchMembersRequest = Schema.Schema.Type<
  typeof EditCustomerMatchMembersRequestSchema
>

export const EditCustomerMatchMembersResponseSchema = Schema.Struct({
  firstAndThirdPartyAudienceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The ID of the updated Customer Match FirstAndThirdPartyAudience.',
    }),
  ),
}).annotate({
  description: 'The response of FirstAndThirdPartyAudienceService.EditCustomerMatchMembers.',
})

export type EditCustomerMatchMembersResponse = Schema.Schema.Type<
  typeof EditCustomerMatchMembersResponseSchema
>

export const EditGuaranteedOrderReadAccessorsRequestSchema = Schema.Struct({
  addedAdvertisers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The advertisers to add as read accessors to the guaranteed order.',
    }),
  ),
  partnerId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The partner context in which the change is being made.',
    }),
  ),
  readAccessInherited: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to give all advertisers of the read/write accessor partner read access to the guaranteed order. Only applicable if read_write_partner_id is set in the guaranteed order.',
    }),
  ),
  removedAdvertisers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The advertisers to remove as read accessors to the guaranteed order.',
    }),
  ),
}).annotate({
  description: 'Request message for GuaranteedOrderService.EditGuaranteedOrderReadAccessors.',
})

export type EditGuaranteedOrderReadAccessorsRequest = Schema.Schema.Type<
  typeof EditGuaranteedOrderReadAccessorsRequestSchema
>

export const EditGuaranteedOrderReadAccessorsResponseSchema = Schema.Struct({
  readAccessInherited: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether all advertisers of read_write_partner_id have read access to the guaranteed order.',
    }),
  ),
  readAdvertiserIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The IDs of advertisers with read access to the guaranteed order.',
    }),
  ),
})

export type EditGuaranteedOrderReadAccessorsResponse = Schema.Schema.Type<
  typeof EditGuaranteedOrderReadAccessorsResponseSchema
>

export const EditInventorySourceReadWriteAccessorsRequestAdvertisersUpdateSchema = Schema.Struct({
  addedAdvertisers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The advertisers to add.' }),
  ),
  removedAdvertisers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The advertisers to remove.' }),
  ),
}).annotate({
  description: 'Update to the list of advertisers with read/write access to the inventory source.',
})

export type EditInventorySourceReadWriteAccessorsRequestAdvertisersUpdate = Schema.Schema.Type<
  typeof EditInventorySourceReadWriteAccessorsRequestAdvertisersUpdateSchema
>

export const EditInventorySourceReadWriteAccessorsRequestSchema = Schema.Struct({
  advertisersUpdate: Schema.optionalKey(
    EditInventorySourceReadWriteAccessorsRequestAdvertisersUpdateSchema.annotate({
      description:
        'The advertisers to add or remove from the list of advertisers that have read/write access to the inventory source. This change will remove an existing partner read/write accessor.',
    }),
  ),
  assignPartner: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Set the partner context as read/write accessor of the inventory source. This will remove all other current read/write advertiser accessors.',
    }),
  ),
  partnerId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The partner context by which the accessors change is being made.',
    }),
  ),
}).annotate({
  description: 'Request message for InventorySourceService.EditInventorySourceReadWriteAccessors.',
})

export type EditInventorySourceReadWriteAccessorsRequest = Schema.Schema.Type<
  typeof EditInventorySourceReadWriteAccessorsRequestSchema
>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const EnvironmentTargetingOptionDetailsSchema = Schema.Struct({
  environment: Schema.optionalKey(
    Schema.Literals([
      'ENVIRONMENT_UNSPECIFIED',
      'ENVIRONMENT_WEB_OPTIMIZED',
      'ENVIRONMENT_WEB_NOT_OPTIMIZED',
      'ENVIRONMENT_APP',
    ]).annotate({ description: 'Output only. The serving environment.', readOnly: true }),
  ),
}).annotate({
  description:
    'Represents a targetable environment. This will be populated in the environment_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_ENVIRONMENT`.',
})

export type EnvironmentTargetingOptionDetails = Schema.Schema.Type<
  typeof EnvironmentTargetingOptionDetailsSchema
>

export const ExchangeConfigEnabledExchangeSchema = Schema.Struct({
  exchange: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The enabled exchange.' }),
  ),
  googleAdManagerAgencyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Agency ID of Google Ad Manager. The field is only relevant when Google Ad Manager is the enabled exchange.',
      readOnly: true,
    }),
  ),
  googleAdManagerBuyerNetworkId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Network ID of Google Ad Manager. The field is only relevant when Google Ad Manager is the enabled exchange.',
      readOnly: true,
    }),
  ),
  seatId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Seat ID of the enabled exchange.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'An enabled exchange in the partner.' })

export type ExchangeConfigEnabledExchange = Schema.Schema.Type<
  typeof ExchangeConfigEnabledExchangeSchema
>

export const ExchangeConfigSchema = Schema.Struct({
  enabledExchanges: Schema.optionalKey(
    Schema.Array(ExchangeConfigEnabledExchangeSchema).annotate({
      description:
        'All enabled exchanges in the partner. Duplicate enabled exchanges will be ignored.',
    }),
  ),
}).annotate({ description: 'Settings that control which exchanges are enabled for a partner.' })

export type ExchangeConfig = Schema.Schema.Type<typeof ExchangeConfigSchema>

export const ExchangeTargetingOptionDetailsSchema = Schema.Struct({
  exchange: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Output only. The type of exchange.', readOnly: true }),
  ),
}).annotate({
  description:
    'Represents a targetable exchange. This will be populated in the exchange_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_EXCHANGE`.',
})

export type ExchangeTargetingOptionDetails = Schema.Schema.Type<
  typeof ExchangeTargetingOptionDetailsSchema
>

export const FirstAndThirdPartyAudienceSchema = Schema.Struct({
  activeDisplayAudienceSize: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The estimated audience size for the Display network in the past month. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only returned in GET request.',
      readOnly: true,
    }),
  ),
  appId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The app_id matches with the type of the mobile_device_ids being uploaded. Only applicable to audience_type `CUSTOMER_MATCH_DEVICE_ID`',
    }),
  ),
  audienceSource: Schema.optionalKey(
    Schema.Literals([
      'AUDIENCE_SOURCE_UNSPECIFIED',
      'DISPLAY_VIDEO_360',
      'CAMPAIGN_MANAGER',
      'AD_MANAGER',
      'SEARCH_ADS_360',
      'YOUTUBE',
      'ADS_DATA_HUB',
    ]).annotate({ description: 'Output only. The source of the audience.', readOnly: true }),
  ),
  audienceType: Schema.optionalKey(
    Schema.Literals([
      'AUDIENCE_TYPE_UNSPECIFIED',
      'CUSTOMER_MATCH_CONTACT_INFO',
      'CUSTOMER_MATCH_DEVICE_ID',
      'CUSTOMER_MATCH_USER_ID',
      'ACTIVITY_BASED',
      'FREQUENCY_CAP',
      'TAG_BASED',
      'YOUTUBE_USERS',
      'LICENSED',
    ]).annotate({ description: 'The type of the audience.' }),
  ),
  contactInfoList: Schema.optionalKey(
    ContactInfoListSchema.annotate({
      description:
        'Input only. A list of contact information to define the initial audience members. Only applicable to audience_type `CUSTOMER_MATCH_CONTACT_INFO`',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user-provided description of the audience. Only applicable to first party audiences.',
    }),
  ),
  displayAudienceSize: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The estimated audience size for the Display network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only returned in GET request.',
      readOnly: true,
    }),
  ),
  displayDesktopAudienceSize: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The estimated desktop audience size in Display network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
      readOnly: true,
    }),
  ),
  displayMobileAppAudienceSize: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The estimated mobile app audience size in Display network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
      readOnly: true,
    }),
  ),
  displayMobileWebAudienceSize: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The estimated mobile web audience size in Display network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
      readOnly: true,
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The display name of the first and third party audience.',
    }),
  ),
  firstAndThirdPartyAudienceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The unique ID of the first and third party audience. Assigned by the system.',
      readOnly: true,
    }),
  ),
  firstAndThirdPartyAudienceType: Schema.optionalKey(
    Schema.Literals([
      'FIRST_AND_THIRD_PARTY_AUDIENCE_TYPE_UNSPECIFIED',
      'FIRST_AND_THIRD_PARTY_AUDIENCE_TYPE_FIRST_PARTY',
      'FIRST_AND_THIRD_PARTY_AUDIENCE_TYPE_THIRD_PARTY',
    ]).annotate({ description: 'Whether the audience is a first or third party audience.' }),
  ),
  gmailAudienceSize: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The estimated audience size for Gmail network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
      readOnly: true,
    }),
  ),
  membershipDurationDays: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The duration in days that an entry remains in the audience after the qualifying event. If the audience has no expiration, set the value of this field to 10000. Otherwise, the set value must be greater than 0 and less than or equal to 540. Only applicable to first party audiences. This field is required if one of the following audience_type is used: * `CUSTOMER_MATCH_CONTACT_INFO` * `CUSTOMER_MATCH_DEVICE_ID`',
    }),
  ),
  mobileDeviceIdList: Schema.optionalKey(
    MobileDeviceIdListSchema.annotate({
      description:
        'Input only. A list of mobile device IDs to define the initial audience members. Only applicable to audience_type `CUSTOMER_MATCH_DEVICE_ID`',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The resource name of the first and third party audience.',
      readOnly: true,
    }),
  ),
  youtubeAudienceSize: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The estimated audience size for YouTube network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Describes a first or third party audience list used for targeting. First party audiences are created via usage of client data. Third party audiences are provided by Third Party data providers and can only be licensed to customers.',
})

export type FirstAndThirdPartyAudience = Schema.Schema.Type<typeof FirstAndThirdPartyAudienceSchema>

export const LookbackWindowSchema = Schema.Struct({
  clickDays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Lookback window, in days, from the last time a given user clicked on one of your ads.',
    }),
  ),
  impressionDays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Lookback window, in days, from the last time a given user viewed one of your ads.',
    }),
  ),
}).annotate({
  description:
    'Specifies how many days into the past to look when determining whether to record a conversion.',
})

export type LookbackWindow = Schema.Schema.Type<typeof LookbackWindowSchema>

export const FloodlightGroupSchema = Schema.Struct({
  activeViewConfig: Schema.optionalKey(
    ActiveViewVideoViewabilityMetricConfigSchema.annotate({
      description:
        'The Active View video viewability metric configuration for the Floodlight group.',
    }),
  ),
  customVariables: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'User-defined custom variables owned by the Floodlight group. Use custom Floodlight variables to create reporting data that is tailored to your unique business needs. Custom Floodlight variables use the keys `U1=`, `U2=`, and so on, and can take any values that you choose to pass to them. You can use them to track virtually any type of data that you collect about your customers, such as the genre of movie that a customer purchases, the country to which the item is shipped, and so on. Custom Floodlight variables may not be used to pass any data that could be used or recognized as personally identifiable information (PII). Example: `custom_variables { fields { "U1": value { number_value: 123.4 }, "U2": value { string_value: "MyVariable2" }, "U3": value { string_value: "MyVariable3" } } }` Acceptable values for keys are "U1" through "U100", inclusive. String values must be less than 64 characters long, and cannot contain the following characters: `"<>`.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The display name of the Floodlight group.' }),
  ),
  floodlightGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The unique ID of the Floodlight group. Assigned by the system.',
      readOnly: true,
    }),
  ),
  lookbackWindow: Schema.optionalKey(
    LookbackWindowSchema.annotate({
      description:
        'Required. The lookback window for the Floodlight group. Both click_days and impression_days are required. Acceptable values for both are `0` to `90`, inclusive.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The resource name of the Floodlight group.',
      readOnly: true,
    }),
  ),
  webTagType: Schema.optionalKey(
    Schema.Literals([
      'WEB_TAG_TYPE_UNSPECIFIED',
      'WEB_TAG_TYPE_NONE',
      'WEB_TAG_TYPE_IMAGE',
      'WEB_TAG_TYPE_DYNAMIC',
    ]).annotate({ description: 'Required. The web tag type enabled for the Floodlight group.' }),
  ),
}).annotate({ description: 'A single Floodlight group.' })

export type FloodlightGroup = Schema.Schema.Type<typeof FloodlightGroupSchema>

export const GenderTargetingOptionDetailsSchema = Schema.Struct({
  gender: Schema.optionalKey(
    Schema.Literals([
      'GENDER_UNSPECIFIED',
      'GENDER_MALE',
      'GENDER_FEMALE',
      'GENDER_UNKNOWN',
    ]).annotate({ description: 'Output only. The gender of an audience.', readOnly: true }),
  ),
}).annotate({
  description:
    'Represents a targetable gender. This will be populated in the gender_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_GENDER`.',
})

export type GenderTargetingOptionDetails = Schema.Schema.Type<
  typeof GenderTargetingOptionDetailsSchema
>

export const GenerateDefaultLineItemRequestSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The display name of the line item. Must be UTF-8 encoded with a maximum size of 240 bytes.',
    }),
  ),
  insertionOrderId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The unique ID of the insertion order that the line item belongs to.',
    }),
  ),
  lineItemType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Required. The type of the line item.' }),
  ),
  mobileApp: Schema.optionalKey(
    MobileAppSchema.annotate({
      description:
        'The mobile app promoted by the line item. This is applicable only when line_item_type is either `LINE_ITEM_TYPE_DISPLAY_MOBILE_APP_INSTALL` or `LINE_ITEM_TYPE_VIDEO_MOBILE_APP_INSTALL`.',
    }),
  ),
}).annotate({ description: 'Request message for LineItemService.GenerateDefaultLineItem.' })

export type GenerateDefaultLineItemRequest = Schema.Schema.Type<
  typeof GenerateDefaultLineItemRequestSchema
>

export const GeoRegionSearchTermsSchema = Schema.Struct({
  geoRegionQuery: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The search query for the desired geo region. The query can be a prefix, e.g. "New Yor", "Seattle", "USA", etc.',
    }),
  ),
}).annotate({ description: 'Search terms for geo region targeting options.' })

export type GeoRegionSearchTerms = Schema.Schema.Type<typeof GeoRegionSearchTermsSchema>

export const GeoRegionTargetingOptionDetailsSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The display name of the geographic region (e.g., "Ontario, Canada").',
      readOnly: true,
    }),
  ),
  geoRegionType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description: 'Output only. The type of geographic region targeting.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Represents a targetable geographic region. This will be populated in the geo_region_details field when targeting_type is `TARGETING_TYPE_GEO_REGION`.',
})

export type GeoRegionTargetingOptionDetails = Schema.Schema.Type<
  typeof GeoRegionTargetingOptionDetailsSchema
>

export const GoogleAudienceSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The display name of the Google audience. .',
      readOnly: true,
    }),
  ),
  googleAudienceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The unique ID of the Google audience. Assigned by the system.',
      readOnly: true,
    }),
  ),
  googleAudienceType: Schema.optionalKey(
    Schema.Literals([
      'GOOGLE_AUDIENCE_TYPE_UNSPECIFIED',
      'GOOGLE_AUDIENCE_TYPE_AFFINITY',
      'GOOGLE_AUDIENCE_TYPE_IN_MARKET',
      'GOOGLE_AUDIENCE_TYPE_INSTALLED_APPS',
      'GOOGLE_AUDIENCE_TYPE_NEW_MOBILE_DEVICES',
      'GOOGLE_AUDIENCE_TYPE_LIFE_EVENT',
      'GOOGLE_AUDIENCE_TYPE_EXTENDED_DEMOGRAPHIC',
    ]).annotate({ description: 'Output only. The type of Google audience. .', readOnly: true }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The resource name of the google audience.',
      readOnly: true,
    }),
  ),
}).annotate({
  description: 'Describes a Google audience resource. Includes Google audience lists.',
})

export type GoogleAudience = Schema.Schema.Type<typeof GoogleAudienceSchema>

export const GoogleBytestreamMediaSchema = Schema.Struct({
  resourceName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the media resource.' }),
  ),
}).annotate({ description: 'Media resource.' })

export type GoogleBytestreamMedia = Schema.Schema.Type<typeof GoogleBytestreamMediaSchema>

export const GuaranteedOrderStatusSchema = Schema.Struct({
  configStatus: Schema.optionalKey(
    Schema.Literals([
      'GUARANTEED_ORDER_CONFIG_STATUS_UNSPECIFIED',
      'PENDING',
      'COMPLETED',
    ]).annotate({
      description:
        'Output only. The configuration status of the guaranteed order. Acceptable values are `PENDING` and `COMPLETED`. A guaranteed order must be configured (fill in the required fields, choose creatives, and select a default campaign) before it can serve. Currently the configuration action can only be performed via UI.',
      readOnly: true,
    }),
  ),
  entityPauseReason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user-provided reason for pausing this guaranteed order. Must be UTF-8 encoded with a maximum length of 100 bytes. Only applicable when entity_status is set to `ENTITY_STATUS_PAUSED`.',
    }),
  ),
  entityStatus: Schema.optionalKey(
    Schema.Literals([
      'ENTITY_STATUS_UNSPECIFIED',
      'ENTITY_STATUS_ACTIVE',
      'ENTITY_STATUS_ARCHIVED',
      'ENTITY_STATUS_DRAFT',
      'ENTITY_STATUS_PAUSED',
      'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
    ]).annotate({
      description:
        'Whether or not the guaranteed order is servable. Acceptable values are `ENTITY_STATUS_ACTIVE`, `ENTITY_STATUS_ARCHIVED`, and `ENTITY_STATUS_PAUSED`. Default value is `ENTITY_STATUS_ACTIVE`.',
    }),
  ),
}).annotate({ description: 'The status settings of the guaranteed order.' })

export type GuaranteedOrderStatus = Schema.Schema.Type<typeof GuaranteedOrderStatusSchema>

export const GuaranteedOrderSchema = Schema.Struct({
  defaultAdvertiserId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The ID of default advertiser of the guaranteed order. The default advertiser is either the read_write_advertiser_id or, if that is not set, the first advertiser listed in read_advertiser_ids. Otherwise, there is no default advertiser.',
      readOnly: true,
    }),
  ),
  defaultCampaignId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the default campaign that is assigned to the guaranteed order. The default campaign must belong to the default advertiser.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The display name of the guaranteed order. Must be UTF-8 encoded with a maximum size of 240 bytes.',
    }),
  ),
  exchange: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description: 'Required. Immutable. The exchange where the guaranteed order originated.',
    }),
  ),
  guaranteedOrderId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The unique identifier of the guaranteed order. The guaranteed order IDs have the format `{exchange}-{legacy_guaranteed_order_id}`.',
      readOnly: true,
    }),
  ),
  legacyGuaranteedOrderId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The legacy ID of the guaranteed order. Assigned by the original exchange. The legacy ID is unique within one exchange, but is not guaranteed to be unique across all guaranteed orders. This ID is used in SDF and UI.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The resource name of the guaranteed order.',
      readOnly: true,
    }),
  ),
  publisherName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The publisher name of the guaranteed order. Must be UTF-8 encoded with a maximum size of 240 bytes.',
    }),
  ),
  readAccessInherited: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether all advertisers of read_write_partner_id have read access to the guaranteed order. Only applicable if read_write_partner_id is set. If True, overrides read_advertiser_ids.',
    }),
  ),
  readAdvertiserIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The IDs of advertisers with read access to the guaranteed order. This field must not include the advertiser assigned to read_write_advertiser_id if it is set. All advertisers in this field must belong to read_write_partner_id or the same partner as read_write_advertiser_id.',
    }),
  ),
  readWriteAdvertiserId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The advertiser with read/write access to the guaranteed order. This is also the default advertiser of the guaranteed order.',
    }),
  ),
  readWritePartnerId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The partner with read/write access to the guaranteed order.',
    }),
  ),
  status: Schema.optionalKey(
    GuaranteedOrderStatusSchema.annotate({
      description: 'The status settings of the guaranteed order.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The timestamp when the guaranteed order was last updated. Assigned by the system.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'A guaranteed order. Guaranteed orders are parent entity of guaranteed inventory sources. When creating a guaranteed inventory source, a guaranteed order ID must be assigned to the inventory source.',
})

export type GuaranteedOrder = Schema.Schema.Type<typeof GuaranteedOrderSchema>

export const HouseholdIncomeTargetingOptionDetailsSchema = Schema.Struct({
  householdIncome: Schema.optionalKey(
    Schema.Literals([
      'HOUSEHOLD_INCOME_UNSPECIFIED',
      'HOUSEHOLD_INCOME_UNKNOWN',
      'HOUSEHOLD_INCOME_LOWER_50_PERCENT',
      'HOUSEHOLD_INCOME_TOP_41_TO_50_PERCENT',
      'HOUSEHOLD_INCOME_TOP_31_TO_40_PERCENT',
      'HOUSEHOLD_INCOME_TOP_21_TO_30_PERCENT',
      'HOUSEHOLD_INCOME_TOP_11_TO_20_PERCENT',
      'HOUSEHOLD_INCOME_TOP_10_PERCENT',
    ]).annotate({
      description: 'Output only. The household income of an audience.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Represents a targetable household income. This will be populated in the household_income_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_HOUSEHOLD_INCOME`.',
})

export type HouseholdIncomeTargetingOptionDetails = Schema.Schema.Type<
  typeof HouseholdIncomeTargetingOptionDetailsSchema
>

export const InStreamAdSchema = Schema.Struct({
  commonInStreamAttribute: Schema.optionalKey(
    CommonInStreamAttributeSchema.annotate({ description: 'Common ad attributes.' }),
  ),
  customParameters: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'The custom parameters to pass custom values to tracking URL template.',
    }),
  ),
}).annotate({ description: 'Details for an in-stream ad.' })

export type InStreamAd = Schema.Schema.Type<typeof InStreamAdSchema>

export const InsertionOrderBudgetSegmentSchema = Schema.Struct({
  budgetAmountMicros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The budget amount the insertion order will spend for the given date_range. The amount is in micros. Must be greater than 0. For example, 500000000 represents 500 standard units of the currency.',
    }),
  ),
  campaignBudgetId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The budget_id of the campaign budget that this insertion order budget segment is a part of.',
    }),
  ),
  dateRange: Schema.optionalKey(
    DateRangeSchema.annotate({
      description:
        "Required. The start and end date settings of the budget segment. They are resolved relative to the parent advertiser's time zone. * When creating a new budget segment, both `start_date` and `end_date` must be in the future. * An existing budget segment with a `start_date` in the past has a mutable `end_date` but an immutable `start_date`. * `end_date` must be the `start_date` or later, both before the year 2037.",
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The budget segment description. It can be used to enter Purchase Order information for each budget segment and have that information printed on the invoices. Must be UTF-8 encoded.',
    }),
  ),
}).annotate({ description: 'Settings that control the budget of a single budget segment.' })

export type InsertionOrderBudgetSegment = Schema.Schema.Type<
  typeof InsertionOrderBudgetSegmentSchema
>

export const InsertionOrderBudgetSchema = Schema.Struct({
  automationType: Schema.optionalKey(
    Schema.Literals([
      'INSERTION_ORDER_AUTOMATION_TYPE_UNSPECIFIED',
      'INSERTION_ORDER_AUTOMATION_TYPE_BUDGET',
      'INSERTION_ORDER_AUTOMATION_TYPE_NONE',
      'INSERTION_ORDER_AUTOMATION_TYPE_BID_BUDGET',
    ]).annotate({
      description:
        'The type of automation used to manage bid and budget for the insertion order. If this field is unspecified in creation, the value defaults to `INSERTION_ORDER_AUTOMATION_TYPE_NONE`.',
    }),
  ),
  budgetSegments: Schema.optionalKey(
    Schema.Array(InsertionOrderBudgetSegmentSchema).annotate({
      description:
        'Required. The list of budget segments. Use a budget segment to specify a specific budget for a given period of time an insertion order is running.',
    }),
  ),
  budgetUnit: Schema.optionalKey(
    Schema.Literals([
      'BUDGET_UNIT_UNSPECIFIED',
      'BUDGET_UNIT_CURRENCY',
      'BUDGET_UNIT_IMPRESSIONS',
    ]).annotate({
      description:
        'Required. Immutable. The budget unit specifies whether the budget is currency based or impression based.',
    }),
  ),
}).annotate({ description: 'Settings that control how insertion order budget is allocated.' })

export type InsertionOrderBudget = Schema.Schema.Type<typeof InsertionOrderBudgetSchema>

export const InsertionOrderSchema = Schema.Struct({
  advertiserId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The unique ID of the advertiser the insertion order belongs to.',
      readOnly: true,
    }),
  ),
  bidStrategy: Schema.optionalKey(
    BiddingStrategySchema.annotate({
      description: 'The bidding strategy of the insertion order. By default, fixed_bid is set.',
    }),
  ),
  billableOutcome: Schema.optionalKey(
    Schema.Literals([
      'BILLABLE_OUTCOME_UNSPECIFIED',
      'BILLABLE_OUTCOME_PAY_PER_IMPRESSION',
      'BILLABLE_OUTCOME_PAY_PER_CLICK',
      'BILLABLE_OUTCOME_PAY_PER_VIEWABLE_IMPRESSION',
    ]).annotate({ description: 'Immutable. The billable outcome of the insertion order.' }),
  ),
  budget: Schema.optionalKey(
    InsertionOrderBudgetSchema.annotate({
      description: 'Required. The budget allocation settings of the insertion order.',
    }),
  ),
  campaignId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Immutable. The unique ID of the campaign that the insertion order belongs to.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The display name of the insertion order. Must be UTF-8 encoded with a maximum size of 240 bytes.',
    }),
  ),
  entityStatus: Schema.optionalKey(
    Schema.Literals([
      'ENTITY_STATUS_UNSPECIFIED',
      'ENTITY_STATUS_ACTIVE',
      'ENTITY_STATUS_ARCHIVED',
      'ENTITY_STATUS_DRAFT',
      'ENTITY_STATUS_PAUSED',
      'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
    ]).annotate({
      description:
        'Required. Controls whether or not the insertion order can spend its budget and bid on inventory. * For CreateInsertionOrder method, only `ENTITY_STATUS_DRAFT` is allowed. To activate an insertion order, use UpdateInsertionOrder method and update the status to `ENTITY_STATUS_ACTIVE` after creation. * An insertion order cannot be changed back to `ENTITY_STATUS_DRAFT` status from any other status. * An insertion order cannot be set to `ENTITY_STATUS_ACTIVE` if its parent campaign is not active.',
    }),
  ),
  frequencyCap: Schema.optionalKey(
    FrequencyCapSchema.annotate({
      description: 'Required. The frequency capping setting of the insertion order.',
    }),
  ),
  insertionOrderId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The unique ID of the insertion order. Assigned by the system.',
      readOnly: true,
    }),
  ),
  insertionOrderType: Schema.optionalKey(
    Schema.Literals(['INSERTION_ORDER_TYPE_UNSPECIFIED', 'RTB', 'OVER_THE_TOP']).annotate({
      description:
        'The type of insertion order. If this field is unspecified in creation, the value defaults to `RTB`.',
    }),
  ),
  integrationDetails: Schema.optionalKey(
    IntegrationDetailsSchema.annotate({
      description: 'Additional integration details of the insertion order.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The resource name of the insertion order.',
      readOnly: true,
    }),
  ),
  pacing: Schema.optionalKey(
    PacingSchema.annotate({
      description: 'Required. The budget spending speed setting of the insertion order.',
    }),
  ),
  partnerCosts: Schema.optionalKey(
    Schema.Array(PartnerCostSchema).annotate({
      description:
        'The partner costs associated with the insertion order. If absent or empty in CreateInsertionOrder method, the newly created insertion order will inherit partner costs from the partner settings.',
    }),
  ),
  performanceGoal: Schema.optionalKey(
    PerformanceGoalSchema.annotate({
      description: 'Required. Performance goal of the insertion order.',
    }),
  ),
  reservationType: Schema.optionalKey(
    Schema.Literals([
      'RESERVATION_TYPE_UNSPECIFIED',
      'RESERVATION_TYPE_NOT_GUARANTEED',
      'RESERVATION_TYPE_PROGRAMMATIC_GUARANTEED',
      'RESERVATION_TYPE_TAG_GUARANTEED',
      'RESERVATION_TYPE_PETRA_VIRAL',
      'RESERVATION_TYPE_INSTANT_RESERVE',
    ]).annotate({
      description: 'Output only. The reservation type of the insertion order.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The timestamp when the insertion order was last updated. Assigned by the system.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A single insertion order.' })

export type InsertionOrder = Schema.Schema.Type<typeof InsertionOrderSchema>

export const MoneySchema = Schema.Struct({
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The three-letter currency code defined in ISO 4217.' }),
  ),
  nanos: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
    }),
  ),
  units: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
    }),
  ),
}).annotate({ description: 'Represents an amount of money with its currency type.' })

export type Money = Schema.Schema.Type<typeof MoneySchema>

export const RateDetailsSchema = Schema.Struct({
  inventorySourceRateType: Schema.optionalKey(
    Schema.Literals([
      'INVENTORY_SOURCE_RATE_TYPE_UNSPECIFIED',
      'INVENTORY_SOURCE_RATE_TYPE_CPM_FIXED',
      'INVENTORY_SOURCE_RATE_TYPE_CPM_FLOOR',
      'INVENTORY_SOURCE_RATE_TYPE_CPD',
      'INVENTORY_SOURCE_RATE_TYPE_FLAT',
    ]).annotate({
      description:
        'The rate type. Acceptable values are `INVENTORY_SOURCE_RATE_TYPE_CPM_FIXED`, `INVENTORY_SOURCE_RATE_TYPE_CPM_FLOOR`, and `INVENTORY_SOURCE_RATE_TYPE_CPD`.',
    }),
  ),
  minimumSpend: Schema.optionalKey(
    MoneySchema.annotate({
      description:
        'Output only. The amount that the buyer has committed to spending on the inventory source up front. Only applicable for guaranteed inventory sources.',
      readOnly: true,
    }),
  ),
  rate: Schema.optionalKey(
    MoneySchema.annotate({ description: 'The rate for the inventory source.' }),
  ),
  unitsPurchased: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required for guaranteed inventory sources. The number of impressions guaranteed by the seller.',
    }),
  ),
}).annotate({ description: 'The rate related settings of the inventory source.' })

export type RateDetails = Schema.Schema.Type<typeof RateDetailsSchema>

export const InventorySourceAccessorsAdvertiserAccessorsSchema = Schema.Struct({
  advertiserIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The IDs of the advertisers.' }),
  ),
}).annotate({ description: 'The advertisers with access to the inventory source.' })

export type InventorySourceAccessorsAdvertiserAccessors = Schema.Schema.Type<
  typeof InventorySourceAccessorsAdvertiserAccessorsSchema
>

export const InventorySourceAccessorsPartnerAccessorSchema = Schema.Struct({
  partnerId: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the partner.' })),
}).annotate({ description: 'The partner with access to the inventory source.' })

export type InventorySourceAccessorsPartnerAccessor = Schema.Schema.Type<
  typeof InventorySourceAccessorsPartnerAccessorSchema
>

export const InventorySourceAccessorsSchema = Schema.Struct({
  advertisers: Schema.optionalKey(
    InventorySourceAccessorsAdvertiserAccessorsSchema.annotate({
      description:
        'The advertisers with access to the inventory source. All advertisers must belong to the same partner.',
    }),
  ),
  partner: Schema.optionalKey(
    InventorySourceAccessorsPartnerAccessorSchema.annotate({
      description: 'The partner with access to the inventory source.',
    }),
  ),
}).annotate({ description: 'The partner or advertisers with access to the inventory source.' })

export type InventorySourceAccessors = Schema.Schema.Type<typeof InventorySourceAccessorsSchema>

export const InventorySourceStatusSchema = Schema.Struct({
  configStatus: Schema.optionalKey(
    Schema.Literals([
      'INVENTORY_SOURCE_CONFIG_STATUS_UNSPECIFIED',
      'INVENTORY_SOURCE_CONFIG_STATUS_PENDING',
      'INVENTORY_SOURCE_CONFIG_STATUS_COMPLETED',
    ]).annotate({
      description:
        'Output only. The configuration status of the inventory source. Only applicable for guaranteed inventory sources. Acceptable values are `INVENTORY_SOURCE_CONFIG_STATUS_PENDING` and `INVENTORY_SOURCE_CONFIG_STATUS_COMPLETED`. An inventory source must be configured (fill in the required fields, choose creatives, and select a default campaign) before it can serve.',
      readOnly: true,
    }),
  ),
  entityPauseReason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user-provided reason for pausing this inventory source. Must not exceed 100 characters. Only applicable when entity_status is set to `ENTITY_STATUS_PAUSED`.',
    }),
  ),
  entityStatus: Schema.optionalKey(
    Schema.Literals([
      'ENTITY_STATUS_UNSPECIFIED',
      'ENTITY_STATUS_ACTIVE',
      'ENTITY_STATUS_ARCHIVED',
      'ENTITY_STATUS_DRAFT',
      'ENTITY_STATUS_PAUSED',
      'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
    ]).annotate({
      description:
        'Whether or not the inventory source is servable. Acceptable values are `ENTITY_STATUS_ACTIVE`, `ENTITY_STATUS_ARCHIVED`, and `ENTITY_STATUS_PAUSED`. Default value is `ENTITY_STATUS_ACTIVE`.',
    }),
  ),
  sellerPauseReason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The seller-provided reason for pausing this inventory source. Only applicable for inventory sources synced directly from the publishers and when seller_status is set to `ENTITY_STATUS_PAUSED`.',
      readOnly: true,
    }),
  ),
  sellerStatus: Schema.optionalKey(
    Schema.Literals([
      'ENTITY_STATUS_UNSPECIFIED',
      'ENTITY_STATUS_ACTIVE',
      'ENTITY_STATUS_ARCHIVED',
      'ENTITY_STATUS_DRAFT',
      'ENTITY_STATUS_PAUSED',
      'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
    ]).annotate({
      description:
        'Output only. The status set by the seller for the inventory source. Only applicable for inventory sources synced directly from the publishers. Acceptable values are `ENTITY_STATUS_ACTIVE` and `ENTITY_STATUS_PAUSED`.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'The status related settings of the inventory source.' })

export type InventorySourceStatus = Schema.Schema.Type<typeof InventorySourceStatusSchema>

export const TimeRangeSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The upper bound of a time range, inclusive.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The lower bound of a time range, inclusive.',
    }),
  ),
}).annotate({ description: 'A time range.' })

export type TimeRange = Schema.Schema.Type<typeof TimeRangeSchema>

export const InventorySourceSchema = Schema.Struct({
  commitment: Schema.optionalKey(
    Schema.Literals([
      'INVENTORY_SOURCE_COMMITMENT_UNSPECIFIED',
      'INVENTORY_SOURCE_COMMITMENT_GUARANTEED',
      'INVENTORY_SOURCE_COMMITMENT_NON_GUARANTEED',
    ]).annotate({
      description: 'Whether the inventory source has a guaranteed or non-guaranteed delivery.',
    }),
  ),
  creativeConfigs: Schema.optionalKey(
    Schema.Array(CreativeConfigSchema).annotate({
      description:
        'The creative requirements of the inventory source. Not applicable for auction packages.',
    }),
  ),
  dealId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID in the exchange space that uniquely identifies the inventory source. Must be unique across buyers within each exchange but not necessarily unique across exchanges.',
    }),
  ),
  deliveryMethod: Schema.optionalKey(
    Schema.Literals([
      'INVENTORY_SOURCE_DELIVERY_METHOD_UNSPECIFIED',
      'INVENTORY_SOURCE_DELIVERY_METHOD_PROGRAMMATIC',
      'INVENTORY_SOURCE_DELIVERY_METHOD_TAG',
    ]).annotate({
      description:
        'The delivery method of the inventory source. * For non-guaranteed inventory sources, the only acceptable value is `INVENTORY_SOURCE_DELIVERY_METHOD_PROGRAMMATIC`. * For guaranteed inventory sources, acceptable values are `INVENTORY_SOURCE_DELIVERY_METHOD_TAG` and `INVENTORY_SOURCE_DELIVERY_METHOD_PROGRAMMATIC`.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The display name of the inventory source. Must be UTF-8 encoded with a maximum size of 240 bytes.',
    }),
  ),
  exchange: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The exchange to which the inventory source belongs.' }),
  ),
  guaranteedOrderId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The ID of the guaranteed order that this inventory source belongs to. Only applicable when commitment is `INVENTORY_SOURCE_COMMITMENT_GUARANTEED`.',
    }),
  ),
  inventorySourceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The unique ID of the inventory source. Assigned by the system.',
      readOnly: true,
    }),
  ),
  inventorySourceProductType: Schema.optionalKey(
    Schema.Literals([
      'INVENTORY_SOURCE_PRODUCT_TYPE_UNSPECIFIED',
      'PREFERRED_DEAL',
      'PRIVATE_AUCTION',
      'PROGRAMMATIC_GUARANTEED',
      'TAG_GUARANTEED',
      'YOUTUBE_RESERVE',
      'INSTANT_RESERVE',
      'GUARANTEED_PACKAGE',
      'PROGRAMMATIC_TV',
      'AUCTION_PACKAGE',
    ]).annotate({
      description:
        'Output only. The product type of the inventory source, denoting the way through which it sells inventory.',
      readOnly: true,
    }),
  ),
  inventorySourceType: Schema.optionalKey(
    Schema.Literals([
      'INVENTORY_SOURCE_TYPE_UNSPECIFIED',
      'INVENTORY_SOURCE_TYPE_PRIVATE',
      'INVENTORY_SOURCE_TYPE_AUCTION_PACKAGE',
    ]).annotate({ description: 'Denotes the type of the inventory source.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The resource name of the inventory source.',
      readOnly: true,
    }),
  ),
  publisherName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The publisher/seller name of the inventory source.' }),
  ),
  rateDetails: Schema.optionalKey(
    RateDetailsSchema.annotate({
      description: 'Required. The rate details of the inventory source.',
    }),
  ),
  readAdvertiserIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Output only. The IDs of advertisers with read-only access to the inventory source.',
      readOnly: true,
    }),
  ),
  readPartnerIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Output only. The IDs of partners with read-only access to the inventory source. All advertisers of partners in this field inherit read-only access to the inventory source.',
      readOnly: true,
    }),
  ),
  readWriteAccessors: Schema.optionalKey(
    InventorySourceAccessorsSchema.annotate({
      description:
        'The partner or advertisers that have read/write access to the inventory source. Output only when commitment is `INVENTORY_SOURCE_COMMITMENT_GUARANTEED`, in which case the read/write accessors are inherited from the parent guaranteed order. Required when commitment is `INVENTORY_SOURCE_COMMITMENT_NON_GUARANTEED`. If commitment is `INVENTORY_SOURCE_COMMITMENT_NON_GUARANTEED` and a partner is set in this field, all advertisers under this partner will automatically have read-only access to the inventory source. These advertisers will not be included in read_advertiser_ids.',
    }),
  ),
  status: Schema.optionalKey(
    InventorySourceStatusSchema.annotate({
      description: 'The status settings of the inventory source.',
    }),
  ),
  subSitePropertyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The unique ID of the sub-site property assigned to this inventory source.',
    }),
  ),
  timeRange: Schema.optionalKey(
    TimeRangeSchema.annotate({
      description: 'The time range when this inventory source starts and stops serving.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The timestamp when the inventory source was last updated. Assigned by the system.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'An inventory source.' })

export type InventorySource = Schema.Schema.Type<typeof InventorySourceSchema>

export const InventorySourceGroupSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The display name of the inventory source group. Must be UTF-8 encoded with a maximum size of 240 bytes.',
    }),
  ),
  inventorySourceGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The unique ID of the inventory source group. Assigned by the system.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The resource name of the inventory source group.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A collection of targetable inventory sources.' })

export type InventorySourceGroup = Schema.Schema.Type<typeof InventorySourceGroupSchema>

export const InvoiceSchema = Schema.Struct({
  budgetInvoiceGroupingId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The budget grouping ID for this invoice. This field will only be set if the invoice level of the corresponding billing profile was set to "Budget invoice grouping ID".',
    }),
  ),
  budgetSummaries: Schema.optionalKey(
    Schema.Array(BudgetSummarySchema).annotate({
      description:
        'The list of summarized information for each budget associated with this invoice. This field will only be set if the invoice detail level of the corresponding billing profile was set to "Budget level PO".',
    }),
  ),
  correctedInvoiceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the original invoice being adjusted by this invoice, if applicable. May appear on the invoice PDF as `Reference invoice number`. If replaced_invoice_ids is set, this field will be empty.',
    }),
  ),
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The currency used in the invoice in ISO 4217 format.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The display name of the invoice.' }),
  ),
  dueDate: Schema.optionalKey(
    DateSchema.annotate({ description: 'The date when the invoice is due.' }),
  ),
  invoiceId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique ID of the invoice.' }),
  ),
  invoiceType: Schema.optionalKey(
    Schema.Literals([
      'INVOICE_TYPE_UNSPECIFIED',
      'INVOICE_TYPE_CREDIT',
      'INVOICE_TYPE_INVOICE',
    ]).annotate({ description: 'The type of invoice document.' }),
  ),
  issueDate: Schema.optionalKey(
    DateSchema.annotate({ description: 'The date when the invoice was issued.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The resource name of the invoice.' }),
  ),
  nonBudgetMicros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The total amount of costs or adjustments not tied to a particular budget, in micros of the invoice's currency. For example, if currency_code is `USD`, then 1000000 represents one US dollar.",
    }),
  ),
  paymentsAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the payments account the invoice belongs to. Appears on the invoice PDF as `Billing Account Number`.',
    }),
  ),
  paymentsProfileId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the payments profile the invoice belongs to. Appears on the invoice PDF as `Billing ID`.',
    }),
  ),
  pdfUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL to download a PDF copy of the invoice. This URL is user specific and requires a valid OAuth 2.0 access token to access. The access token must be provided in an `Authorization: Bearer` HTTP header and be authorized for one of the following scopes: * `https://www.googleapis.com/auth/display-video-mediaplanning` * `https://www.googleapis.com/auth/display-video` The URL will be valid for 7 days after retrieval of this invoice object or until this invoice is retrieved again.',
    }),
  ),
  purchaseOrderNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'Purchase order number associated with the invoice.' }),
  ),
  replacedInvoiceIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The ID(s) of any originally issued invoice that is being cancelled by this invoice, if applicable. Multiple invoices may be listed if those invoices are being consolidated into a single invoice. May appear on invoice PDF as `Replaced invoice numbers`. If corrected_invoice_id is set, this field will be empty.',
    }),
  ),
  serviceDateRange: Schema.optionalKey(
    DateRangeSchema.annotate({
      description: 'The service start and end dates which are covered by this invoice.',
    }),
  ),
  subtotalAmountMicros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The pre-tax subtotal amount, in micros of the invoice's currency. For example, if currency_code is `USD`, then 1000000 represents one US dollar.",
    }),
  ),
  totalAmountMicros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The invoice total amount, in micros of the invoice's currency. For example, if currency_code is `USD`, then 1000000 represents one US dollar.",
    }),
  ),
  totalTaxAmountMicros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The sum of all taxes in invoice, in micros of the invoice's currency. For example, if currency_code is `USD`, then 1000000 represents one US dollar.",
    }),
  ),
}).annotate({ description: 'A single invoice.' })

export type Invoice = Schema.Schema.Type<typeof InvoiceSchema>

export const LanguageTargetingOptionDetailsSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The display name of the language (e.g., "French").',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Represents a targetable language. This will be populated in the language_details field when targeting_type is `TARGETING_TYPE_LANGUAGE`.',
})

export type LanguageTargetingOptionDetails = Schema.Schema.Type<
  typeof LanguageTargetingOptionDetailsSchema
>

export const ListAdvertiserAssignedTargetingOptionsResponseSchema = Schema.Struct({
  assignedTargetingOptions: Schema.optionalKey(
    Schema.Array(AssignedTargetingOptionSchema).annotate({
      description: 'The list of assigned targeting options. This list will be absent if empty.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent ListAdvertiserAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
    }),
  ),
}).annotate({ description: 'Response message for ListAdvertiserAssignedTargetingOptions.' })

export type ListAdvertiserAssignedTargetingOptionsResponse = Schema.Schema.Type<
  typeof ListAdvertiserAssignedTargetingOptionsResponseSchema
>

export const ListAdvertisersResponseSchema = Schema.Struct({
  advertisers: Schema.optionalKey(
    Schema.Array(AdvertiserSchema).annotate({
      description: 'The list of advertisers. This list will be absent if empty.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListAdvertisers` method to retrieve the next page of results.',
    }),
  ),
})

export type ListAdvertisersResponse = Schema.Schema.Type<typeof ListAdvertisersResponseSchema>

export const ListAssignedInventorySourcesResponseSchema = Schema.Struct({
  assignedInventorySources: Schema.optionalKey(
    Schema.Array(AssignedInventorySourceSchema).annotate({
      description: 'The list of assigned inventory sources. This list will be absent if empty.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListAssignedInventorySources` method to retrieve the next page of results.',
    }),
  ),
}).annotate({
  description: 'Response message for AssignedInventorySourceService.ListAssignedInventorySources.',
})

export type ListAssignedInventorySourcesResponse = Schema.Schema.Type<
  typeof ListAssignedInventorySourcesResponseSchema
>

export const ListAssignedLocationsResponseSchema = Schema.Struct({
  assignedLocations: Schema.optionalKey(
    Schema.Array(AssignedLocationSchema).annotate({
      description: 'The list of assigned locations. This list will be absent if empty.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListAssignedLocations` method to retrieve the next page of results.',
    }),
  ),
}).annotate({ description: 'Response message for AssignedLocationService.ListAssignedLocations.' })

export type ListAssignedLocationsResponse = Schema.Schema.Type<
  typeof ListAssignedLocationsResponseSchema
>

export const ListCampaignAssignedTargetingOptionsResponseSchema = Schema.Struct({
  assignedTargetingOptions: Schema.optionalKey(
    Schema.Array(AssignedTargetingOptionSchema).annotate({
      description: 'The list of assigned targeting options. This list will be absent if empty.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent ListCampaignAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
    }),
  ),
}).annotate({ description: 'Response message for ListCampaignAssignedTargetingOptions.' })

export type ListCampaignAssignedTargetingOptionsResponse = Schema.Schema.Type<
  typeof ListCampaignAssignedTargetingOptionsResponseSchema
>

export const ListCampaignsResponseSchema = Schema.Struct({
  campaigns: Schema.optionalKey(
    Schema.Array(CampaignSchema).annotate({
      description: 'The list of campaigns. This list will be absent if empty.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListCampaigns` method to retrieve the next page of results.',
    }),
  ),
})

export type ListCampaignsResponse = Schema.Schema.Type<typeof ListCampaignsResponseSchema>

export const ListChannelsResponseSchema = Schema.Struct({
  channels: Schema.optionalKey(
    Schema.Array(ChannelSchema).annotate({
      description: 'The list of channels. This list will be absent if empty.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListChannels` method to retrieve the next page of results.',
    }),
  ),
})

export type ListChannelsResponse = Schema.Schema.Type<typeof ListChannelsResponseSchema>

export const ListCombinedAudiencesResponseSchema = Schema.Struct({
  combinedAudiences: Schema.optionalKey(
    Schema.Array(CombinedAudienceSchema).annotate({
      description: 'The list of combined audiences. This list will be absent if empty.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListCombinedAudiences` method to retrieve the next page of results.',
    }),
  ),
})

export type ListCombinedAudiencesResponse = Schema.Schema.Type<
  typeof ListCombinedAudiencesResponseSchema
>

export const ListCreativesResponseSchema = Schema.Struct({
  creatives: Schema.optionalKey(
    Schema.Array(CreativeSchema).annotate({
      description: 'The list of creatives. This list will be absent if empty.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListCreativesRequest` method to retrieve the next page of results. If this field is null, it means this is the last page.',
    }),
  ),
})

export type ListCreativesResponse = Schema.Schema.Type<typeof ListCreativesResponseSchema>

export const ListCustomBiddingAlgorithmsResponseSchema = Schema.Struct({
  customBiddingAlgorithms: Schema.optionalKey(
    Schema.Array(CustomBiddingAlgorithmSchema).annotate({
      description: 'The list of custom bidding algorithms. This list will be absent if empty.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListCustomBiddingAlgorithmsRequest` method to retrieve the next page of results. If this field is null, it means this is the last page.',
    }),
  ),
})

export type ListCustomBiddingAlgorithmsResponse = Schema.Schema.Type<
  typeof ListCustomBiddingAlgorithmsResponseSchema
>

export const ListCustomBiddingScriptsResponseSchema = Schema.Struct({
  customBiddingScripts: Schema.optionalKey(
    Schema.Array(CustomBiddingScriptSchema).annotate({
      description: 'The list of custom bidding scripts. This list will be absent if empty.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListCustomBiddingScriptsRequest` method to retrieve the next page of results. If this field is null, it means this is the last page.',
    }),
  ),
})

export type ListCustomBiddingScriptsResponse = Schema.Schema.Type<
  typeof ListCustomBiddingScriptsResponseSchema
>

export const ListCustomListsResponseSchema = Schema.Struct({
  customLists: Schema.optionalKey(
    Schema.Array(CustomListSchema).annotate({
      description: 'The list of custom lists. This list will be absent if empty.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListCustomLists` method to retrieve the next page of results.',
    }),
  ),
})

export type ListCustomListsResponse = Schema.Schema.Type<typeof ListCustomListsResponseSchema>

export const ListFirstAndThirdPartyAudiencesResponseSchema = Schema.Struct({
  firstAndThirdPartyAudiences: Schema.optionalKey(
    Schema.Array(FirstAndThirdPartyAudienceSchema).annotate({
      description:
        'The list of first and third party audiences. Audience size properties will not be included. This list will be absent if empty.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListFirstAndThirdPartyAudiences` method to retrieve the next page of results.',
    }),
  ),
})

export type ListFirstAndThirdPartyAudiencesResponse = Schema.Schema.Type<
  typeof ListFirstAndThirdPartyAudiencesResponseSchema
>

export const ListGoogleAudiencesResponseSchema = Schema.Struct({
  googleAudiences: Schema.optionalKey(
    Schema.Array(GoogleAudienceSchema).annotate({
      description: 'The list of Google audiences. This list will be absent if empty.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListGoogleAudiences` method to retrieve the next page of results.',
    }),
  ),
})

export type ListGoogleAudiencesResponse = Schema.Schema.Type<
  typeof ListGoogleAudiencesResponseSchema
>

export const ListGuaranteedOrdersResponseSchema = Schema.Struct({
  guaranteedOrders: Schema.optionalKey(
    Schema.Array(GuaranteedOrderSchema).annotate({
      description: 'The list of guaranteed orders. This list will be absent if empty.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListGuaranteedOrders` method to retrieve the next page of results.',
    }),
  ),
})

export type ListGuaranteedOrdersResponse = Schema.Schema.Type<
  typeof ListGuaranteedOrdersResponseSchema
>

export const ListInsertionOrderAssignedTargetingOptionsResponseSchema = Schema.Struct({
  assignedTargetingOptions: Schema.optionalKey(
    Schema.Array(AssignedTargetingOptionSchema).annotate({
      description: 'The list of assigned targeting options. This list will be absent if empty.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent ListInsertionOrderAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
    }),
  ),
}).annotate({ description: 'Response message for ListInsertionOrderAssignedTargetingOptions.' })

export type ListInsertionOrderAssignedTargetingOptionsResponse = Schema.Schema.Type<
  typeof ListInsertionOrderAssignedTargetingOptionsResponseSchema
>

export const ListInsertionOrdersResponseSchema = Schema.Struct({
  insertionOrders: Schema.optionalKey(
    Schema.Array(InsertionOrderSchema).annotate({
      description: 'The list of insertion orders. This list will be absent if empty.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListInsertionOrders` method to retrieve the next page of results.',
    }),
  ),
})

export type ListInsertionOrdersResponse = Schema.Schema.Type<
  typeof ListInsertionOrdersResponseSchema
>

export const ListInventorySourceGroupsResponseSchema = Schema.Struct({
  inventorySourceGroups: Schema.optionalKey(
    Schema.Array(InventorySourceGroupSchema).annotate({
      description: 'The list of inventory source groups. This list will be absent if empty.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListInventorySourceGroups` method to retrieve the next page of results.',
    }),
  ),
}).annotate({
  description: 'Response message for InventorySourceGroupService.ListInventorySourceGroups.',
})

export type ListInventorySourceGroupsResponse = Schema.Schema.Type<
  typeof ListInventorySourceGroupsResponseSchema
>

export const ListInventorySourcesResponseSchema = Schema.Struct({
  inventorySources: Schema.optionalKey(
    Schema.Array(InventorySourceSchema).annotate({
      description: 'The list of inventory sources. This list will be absent if empty.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListInventorySources` method to retrieve the next page of results.',
    }),
  ),
})

export type ListInventorySourcesResponse = Schema.Schema.Type<
  typeof ListInventorySourcesResponseSchema
>

export const ListInvoicesResponseSchema = Schema.Struct({
  invoices: Schema.optionalKey(
    Schema.Array(InvoiceSchema).annotate({
      description: 'The list of invoices. This list will be absent if empty.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListInvoices` method to retrieve the next page of results. This token will be absent if there are no more invoices to return.',
    }),
  ),
})

export type ListInvoicesResponse = Schema.Schema.Type<typeof ListInvoicesResponseSchema>

export const ListLineItemAssignedTargetingOptionsResponseSchema = Schema.Struct({
  assignedTargetingOptions: Schema.optionalKey(
    Schema.Array(AssignedTargetingOptionSchema).annotate({
      description: 'The list of assigned targeting options. This list will be absent if empty.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent ListLineItemAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
    }),
  ),
}).annotate({ description: 'Response message for ListLineItemAssignedTargetingOptions.' })

export type ListLineItemAssignedTargetingOptionsResponse = Schema.Schema.Type<
  typeof ListLineItemAssignedTargetingOptionsResponseSchema
>

export const ListLineItemsResponseSchema = Schema.Struct({
  lineItems: Schema.optionalKey(
    Schema.Array(LineItemSchema).annotate({
      description: 'The list of line items. This list will be absent if empty.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListLineItems` method to retrieve the next page of results.',
    }),
  ),
})

export type ListLineItemsResponse = Schema.Schema.Type<typeof ListLineItemsResponseSchema>

export const LocationListSchema = Schema.Struct({
  advertiserId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Immutable. The unique ID of the advertiser the location list belongs to.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The display name of the location list. Must be UTF-8 encoded with a maximum size of 240 bytes.',
    }),
  ),
  locationListId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The unique ID of the location list. Assigned by the system.',
      readOnly: true,
    }),
  ),
  locationType: Schema.optionalKey(
    Schema.Literals([
      'TARGETING_LOCATION_TYPE_UNSPECIFIED',
      'TARGETING_LOCATION_TYPE_PROXIMITY',
      'TARGETING_LOCATION_TYPE_REGIONAL',
    ]).annotate({
      description:
        'Required. Immutable. The type of location. All locations in the list will share this type.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The resource name of the location list.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A list of locations used for targeting.' })

export type LocationList = Schema.Schema.Type<typeof LocationListSchema>

export const ListLocationListsResponseSchema = Schema.Struct({
  locationLists: Schema.optionalKey(
    Schema.Array(LocationListSchema).annotate({
      description: 'The list of location lists. This list will be absent if empty.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListLocationLists` method to retrieve the next page of results.',
    }),
  ),
})

export type ListLocationListsResponse = Schema.Schema.Type<typeof ListLocationListsResponseSchema>

export const ManualTriggerSchema = Schema.Struct({
  activationDurationMinutes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The maximum duration of each activation in minutes. Must be between 1 and 360 inclusive. After this duration, the trigger will be automatically deactivated.',
    }),
  ),
  advertiserId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Immutable. The unique ID of the advertiser that the manual trigger belongs to.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The display name of the manual trigger. Must be UTF-8 encoded with a maximum size of 240 bytes.',
    }),
  ),
  latestActivationTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "Output only. The timestamp of the trigger's latest activation.",
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The resource name of the manual trigger.',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'INACTIVE', 'ACTIVE']).annotate({
      description:
        'Output only. The state of the manual trigger. Will be set to the `INACTIVE` state upon creation.',
      readOnly: true,
    }),
  ),
  triggerId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The unique ID of the manual trigger.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A single manual trigger in Display & Video 360.' })

export type ManualTrigger = Schema.Schema.Type<typeof ManualTriggerSchema>

export const ListManualTriggersResponseSchema = Schema.Struct({
  manualTriggers: Schema.optionalKey(
    Schema.Array(ManualTriggerSchema).annotate({
      description: 'The list of manual triggers. This list will be absent if empty.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListManualTriggers` method to retrieve the next page of results.',
    }),
  ),
})

export type ListManualTriggersResponse = Schema.Schema.Type<typeof ListManualTriggersResponseSchema>

export const NegativeKeywordListSchema = Schema.Struct({
  advertiserId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The unique ID of the advertiser the negative keyword list belongs to.',
      readOnly: true,
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The display name of the negative keyword list. Must be UTF-8 encoded with a maximum size of 255 bytes.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The resource name of the negative keyword list.',
      readOnly: true,
    }),
  ),
  negativeKeywordListId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The unique ID of the negative keyword list. Assigned by the system.',
      readOnly: true,
    }),
  ),
  targetedLineItemCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Number of line items that are directly targeting this negative keyword list.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A list of negative keywords used for targeting.' })

export type NegativeKeywordList = Schema.Schema.Type<typeof NegativeKeywordListSchema>

export const ListNegativeKeywordListsResponseSchema = Schema.Struct({
  negativeKeywordLists: Schema.optionalKey(
    Schema.Array(NegativeKeywordListSchema).annotate({
      description: 'The list of negative keyword lists. This list will be absent if empty.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListNegativeKeywordLists` method to retrieve the next page of results.',
    }),
  ),
}).annotate({
  description: 'Response message for NegativeKeywordListService.ListNegativeKeywordLists.',
})

export type ListNegativeKeywordListsResponse = Schema.Schema.Type<
  typeof ListNegativeKeywordListsResponseSchema
>

export const ListNegativeKeywordsResponseSchema = Schema.Struct({
  negativeKeywords: Schema.optionalKey(
    Schema.Array(NegativeKeywordSchema).annotate({
      description: 'The list of negative keywords. This list will be absent if empty.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListNegativeKeywords` method to retrieve the next page of results.',
    }),
  ),
}).annotate({ description: 'Response message for NegativeKeywordService.ListNegativeKeywords.' })

export type ListNegativeKeywordsResponse = Schema.Schema.Type<
  typeof ListNegativeKeywordsResponseSchema
>

export const ListPartnerAssignedTargetingOptionsResponseSchema = Schema.Struct({
  assignedTargetingOptions: Schema.optionalKey(
    Schema.Array(AssignedTargetingOptionSchema).annotate({
      description: 'The list of assigned targeting options. This list will be absent if empty.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent ListPartnerAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
    }),
  ),
})

export type ListPartnerAssignedTargetingOptionsResponse = Schema.Schema.Type<
  typeof ListPartnerAssignedTargetingOptionsResponseSchema
>

export const MeasurementConfigSchema = Schema.Struct({
  dv360ToCmCostReportingEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether or not to report DV360 cost to CM360.' }),
  ),
  dv360ToCmDataSharingEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not to include DV360 data in CM360 data transfer reports.',
    }),
  ),
}).annotate({ description: 'Measurement settings of a partner.' })

export type MeasurementConfig = Schema.Schema.Type<typeof MeasurementConfigSchema>

export const PartnerAdServerConfigSchema = Schema.Struct({
  measurementConfig: Schema.optionalKey(
    MeasurementConfigSchema.annotate({ description: 'Measurement settings of a partner.' }),
  ),
}).annotate({ description: 'Ad server related settings of a partner.' })

export type PartnerAdServerConfig = Schema.Schema.Type<typeof PartnerAdServerConfigSchema>

export const PartnerDataAccessConfigSchema = Schema.Struct({
  sdfConfig: Schema.optionalKey(
    SdfConfigSchema.annotate({
      description:
        'Structured Data Files (SDF) settings for the partner. The SDF configuration for the partner.',
    }),
  ),
}).annotate({ description: 'Settings that control how partner related data may be accessed.' })

export type PartnerDataAccessConfig = Schema.Schema.Type<typeof PartnerDataAccessConfigSchema>

export const PartnerGeneralConfigSchema = Schema.Struct({
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({ description: "Immutable. Partner's currency in ISO 4217 format." }),
  ),
  timeZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Immutable. The standard TZ database name of the partner's time zone. For example, `America/New_York`. See more at: https://en.wikipedia.org/wiki/List_of_tz_database_time_zones",
    }),
  ),
}).annotate({ description: 'General settings of a partner.' })

export type PartnerGeneralConfig = Schema.Schema.Type<typeof PartnerGeneralConfigSchema>

export const PartnerSchema = Schema.Struct({
  adServerConfig: Schema.optionalKey(
    PartnerAdServerConfigSchema.annotate({
      description: 'Ad server related settings of the partner.',
    }),
  ),
  dataAccessConfig: Schema.optionalKey(
    PartnerDataAccessConfigSchema.annotate({
      description: 'Settings that control how partner data may be accessed.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The display name of the partner. Must be UTF-8 encoded with a maximum size of 240 bytes.',
    }),
  ),
  entityStatus: Schema.optionalKey(
    Schema.Literals([
      'ENTITY_STATUS_UNSPECIFIED',
      'ENTITY_STATUS_ACTIVE',
      'ENTITY_STATUS_ARCHIVED',
      'ENTITY_STATUS_DRAFT',
      'ENTITY_STATUS_PAUSED',
      'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
    ]).annotate({ description: 'Output only. The status of the partner.', readOnly: true }),
  ),
  exchangeConfig: Schema.optionalKey(
    ExchangeConfigSchema.annotate({
      description: 'Settings that control which exchanges are enabled for the partner.',
    }),
  ),
  generalConfig: Schema.optionalKey(
    PartnerGeneralConfigSchema.annotate({ description: 'General settings of the partner.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The resource name of the partner.',
      readOnly: true,
    }),
  ),
  partnerId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The unique ID of the partner. Assigned by the system.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The timestamp when the partner was last updated. Assigned by the system.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A single partner in Display & Video 360 (DV360).' })

export type Partner = Schema.Schema.Type<typeof PartnerSchema>

export const ListPartnersResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListPartners` method to retrieve the next page of results.',
    }),
  ),
  partners: Schema.optionalKey(
    Schema.Array(PartnerSchema).annotate({
      description: 'The list of partners. This list will be absent if empty.',
    }),
  ),
})

export type ListPartnersResponse = Schema.Schema.Type<typeof ListPartnersResponseSchema>

export const ListSitesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListSites` method to retrieve the next page of results.',
    }),
  ),
  sites: Schema.optionalKey(
    Schema.Array(SiteSchema).annotate({
      description: 'The list of sites. This list will be absent if empty.',
    }),
  ),
}).annotate({ description: 'Response message for SiteService.ListSites.' })

export type ListSitesResponse = Schema.Schema.Type<typeof ListSitesResponseSchema>

export const NativeContentPositionTargetingOptionDetailsSchema = Schema.Struct({
  contentPosition: Schema.optionalKey(
    Schema.Literals([
      'NATIVE_CONTENT_POSITION_UNSPECIFIED',
      'NATIVE_CONTENT_POSITION_UNKNOWN',
      'NATIVE_CONTENT_POSITION_IN_ARTICLE',
      'NATIVE_CONTENT_POSITION_IN_FEED',
      'NATIVE_CONTENT_POSITION_PERIPHERAL',
      'NATIVE_CONTENT_POSITION_RECOMMENDATION',
    ]).annotate({ description: 'Output only. The content position.', readOnly: true }),
  ),
}).annotate({
  description:
    'Represents a targetable native content position. This will be populated in the native_content_position_details field when targeting_type is `TARGETING_TYPE_NATIVE_CONTENT_POSITION`.',
})

export type NativeContentPositionTargetingOptionDetails = Schema.Schema.Type<
  typeof NativeContentPositionTargetingOptionDetailsSchema
>

export const OmidTargetingOptionDetailsSchema = Schema.Struct({
  omid: Schema.optionalKey(
    Schema.Literals(['OMID_UNSPECIFIED', 'OMID_FOR_MOBILE_DISPLAY_ADS']).annotate({
      description: 'Output only. The type of Open Measurement enabled inventory.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Represents a targetable Open Measurement enabled inventory type. This will be populated in the omid_details field when targeting_type is `TARGETING_TYPE_OMID`.',
})

export type OmidTargetingOptionDetails = Schema.Schema.Type<typeof OmidTargetingOptionDetailsSchema>

export const OnScreenPositionTargetingOptionDetailsSchema = Schema.Struct({
  onScreenPosition: Schema.optionalKey(
    Schema.Literals([
      'ON_SCREEN_POSITION_UNSPECIFIED',
      'ON_SCREEN_POSITION_UNKNOWN',
      'ON_SCREEN_POSITION_ABOVE_THE_FOLD',
      'ON_SCREEN_POSITION_BELOW_THE_FOLD',
    ]).annotate({ description: 'Output only. The on screen position.', readOnly: true }),
  ),
}).annotate({
  description:
    'Represents a targetable on screen position, which could be used by display and video ads. This will be populated in the on_screen_position_details field when targeting_type is `TARGETING_TYPE_ON_SCREEN_POSITION`.',
})

export type OnScreenPositionTargetingOptionDetails = Schema.Schema.Type<
  typeof OnScreenPositionTargetingOptionDetailsSchema
>

export const OperatingSystemTargetingOptionDetailsSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The display name of the operating system.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Represents a targetable operating system. This will be populated in the operating_system_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_OPERATING_SYSTEM`.',
})

export type OperatingSystemTargetingOptionDetails = Schema.Schema.Type<
  typeof OperatingSystemTargetingOptionDetailsSchema
>

export const ParentalStatusTargetingOptionDetailsSchema = Schema.Struct({
  parentalStatus: Schema.optionalKey(
    Schema.Literals([
      'PARENTAL_STATUS_UNSPECIFIED',
      'PARENTAL_STATUS_PARENT',
      'PARENTAL_STATUS_NOT_A_PARENT',
      'PARENTAL_STATUS_UNKNOWN',
    ]).annotate({
      description: 'Output only. The parental status of an audience.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Represents a targetable parental status. This will be populated in the parental_status_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_PARENTAL_STATUS`.',
})

export type ParentalStatusTargetingOptionDetails = Schema.Schema.Type<
  typeof ParentalStatusTargetingOptionDetailsSchema
>

export const PoiTargetingOptionDetailsSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The display name of a POI(e.g. "Times Square", "Space Needle"), followed by its full address if available.',
      readOnly: true,
    }),
  ),
  latitude: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Output only. Latitude of the POI rounding to 6th decimal place.',
      readOnly: true,
    }),
  ),
  longitude: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Output only. Longitude of the POI rounding to 6th decimal place.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Represents a targetable point of interest(POI). This will be populated in the poi_details field when targeting_type is `TARGETING_TYPE_POI`.',
})

export type PoiTargetingOptionDetails = Schema.Schema.Type<typeof PoiTargetingOptionDetailsSchema>

export const SensitiveCategoryTargetingOptionDetailsSchema = Schema.Struct({
  sensitiveCategory: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description: 'Output only. An enum for the DV360 Sensitive category content classifier.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Represents a targetable sensitive category. This will be populated in the sensitive_category_details field of the TargetingOption when targeting_type is `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION`.',
})

export type SensitiveCategoryTargetingOptionDetails = Schema.Schema.Type<
  typeof SensitiveCategoryTargetingOptionDetailsSchema
>

export const SubExchangeTargetingOptionDetailsSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The display name of the sub-exchange.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Represents a targetable sub-exchange. This will be populated in the sub_exchange_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_SUB_EXCHANGE`.',
})

export type SubExchangeTargetingOptionDetails = Schema.Schema.Type<
  typeof SubExchangeTargetingOptionDetailsSchema
>

export const UserRewardedContentTargetingOptionDetailsSchema = Schema.Struct({
  userRewardedContent: Schema.optionalKey(
    Schema.Literals([
      'USER_REWARDED_CONTENT_UNSPECIFIED',
      'USER_REWARDED_CONTENT_USER_REWARDED',
      'USER_REWARDED_CONTENT_NOT_USER_REWARDED',
    ]).annotate({
      description: 'Output only. User rewarded content status for video ads.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Represents a targetable user rewarded content status for video ads only. This will be populated in the user_rewarded_content_details field when targeting_type is `TARGETING_TYPE_USER_REWARDED_CONTENT`.',
})

export type UserRewardedContentTargetingOptionDetails = Schema.Schema.Type<
  typeof UserRewardedContentTargetingOptionDetailsSchema
>

export const VideoPlayerSizeTargetingOptionDetailsSchema = Schema.Struct({
  videoPlayerSize: Schema.optionalKey(
    Schema.Literals([
      'VIDEO_PLAYER_SIZE_UNSPECIFIED',
      'VIDEO_PLAYER_SIZE_SMALL',
      'VIDEO_PLAYER_SIZE_LARGE',
      'VIDEO_PLAYER_SIZE_HD',
      'VIDEO_PLAYER_SIZE_UNKNOWN',
    ]).annotate({ description: 'Output only. The video player size.', readOnly: true }),
  ),
}).annotate({
  description:
    'Represents a targetable video player size. This will be populated in the video_player_size_details field when targeting_type is `TARGETING_TYPE_VIDEO_PLAYER_SIZE`.',
})

export type VideoPlayerSizeTargetingOptionDetails = Schema.Schema.Type<
  typeof VideoPlayerSizeTargetingOptionDetailsSchema
>

export const ViewabilityTargetingOptionDetailsSchema = Schema.Struct({
  viewability: Schema.optionalKey(
    Schema.Literals([
      'VIEWABILITY_UNSPECIFIED',
      'VIEWABILITY_10_PERCENT_OR_MORE',
      'VIEWABILITY_20_PERCENT_OR_MORE',
      'VIEWABILITY_30_PERCENT_OR_MORE',
      'VIEWABILITY_40_PERCENT_OR_MORE',
      'VIEWABILITY_50_PERCENT_OR_MORE',
      'VIEWABILITY_60_PERCENT_OR_MORE',
      'VIEWABILITY_70_PERCENT_OR_MORE',
      'VIEWABILITY_80_PERCENT_OR_MORE',
      'VIEWABILITY_90_PERCENT_OR_MORE',
    ]).annotate({
      description: 'Output only. The predicted viewability percentage.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Represents a targetable viewability. This will be populated in the viewability_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_VIEWABILITY`.',
})

export type ViewabilityTargetingOptionDetails = Schema.Schema.Type<
  typeof ViewabilityTargetingOptionDetailsSchema
>

export const TargetingOptionSchema = Schema.Struct({
  ageRangeDetails: Schema.optionalKey(
    AgeRangeTargetingOptionDetailsSchema.annotate({ description: 'Age range details.' }),
  ),
  appCategoryDetails: Schema.optionalKey(
    AppCategoryTargetingOptionDetailsSchema.annotate({ description: 'App category details.' }),
  ),
  audioContentTypeDetails: Schema.optionalKey(
    AudioContentTypeTargetingOptionDetailsSchema.annotate({
      description: 'Audio content type details.',
    }),
  ),
  authorizedSellerStatusDetails: Schema.optionalKey(
    AuthorizedSellerStatusTargetingOptionDetailsSchema.annotate({
      description: 'Authorized seller status resource details.',
    }),
  ),
  browserDetails: Schema.optionalKey(
    BrowserTargetingOptionDetailsSchema.annotate({ description: 'Browser details.' }),
  ),
  businessChainDetails: Schema.optionalKey(
    BusinessChainTargetingOptionDetailsSchema.annotate({
      description: 'Business chain resource details.',
    }),
  ),
  carrierAndIspDetails: Schema.optionalKey(
    CarrierAndIspTargetingOptionDetailsSchema.annotate({ description: 'Carrier and ISP details.' }),
  ),
  categoryDetails: Schema.optionalKey(
    CategoryTargetingOptionDetailsSchema.annotate({ description: 'Category resource details.' }),
  ),
  contentDurationDetails: Schema.optionalKey(
    ContentDurationTargetingOptionDetailsSchema.annotate({
      description: 'Content duration resource details.',
    }),
  ),
  contentGenreDetails: Schema.optionalKey(
    ContentGenreTargetingOptionDetailsSchema.annotate({
      description: 'Content genre resource details.',
    }),
  ),
  contentInstreamPositionDetails: Schema.optionalKey(
    ContentInstreamPositionTargetingOptionDetailsSchema.annotate({
      description: 'Content instream position details.',
    }),
  ),
  contentOutstreamPositionDetails: Schema.optionalKey(
    ContentOutstreamPositionTargetingOptionDetailsSchema.annotate({
      description: 'Content outstream position details.',
    }),
  ),
  contentStreamTypeDetails: Schema.optionalKey(
    ContentStreamTypeTargetingOptionDetailsSchema.annotate({
      description: 'Content stream type resource details.',
    }),
  ),
  deviceMakeModelDetails: Schema.optionalKey(
    DeviceMakeModelTargetingOptionDetailsSchema.annotate({
      description: 'Device make and model resource details.',
    }),
  ),
  deviceTypeDetails: Schema.optionalKey(
    DeviceTypeTargetingOptionDetailsSchema.annotate({ description: 'Device type details.' }),
  ),
  digitalContentLabelDetails: Schema.optionalKey(
    DigitalContentLabelTargetingOptionDetailsSchema.annotate({
      description: 'Digital content label details.',
    }),
  ),
  environmentDetails: Schema.optionalKey(
    EnvironmentTargetingOptionDetailsSchema.annotate({ description: 'Environment details.' }),
  ),
  exchangeDetails: Schema.optionalKey(
    ExchangeTargetingOptionDetailsSchema.annotate({ description: 'Exchange details.' }),
  ),
  genderDetails: Schema.optionalKey(
    GenderTargetingOptionDetailsSchema.annotate({ description: 'Gender details.' }),
  ),
  geoRegionDetails: Schema.optionalKey(
    GeoRegionTargetingOptionDetailsSchema.annotate({
      description: 'Geographic region resource details.',
    }),
  ),
  householdIncomeDetails: Schema.optionalKey(
    HouseholdIncomeTargetingOptionDetailsSchema.annotate({
      description: 'Household income details.',
    }),
  ),
  languageDetails: Schema.optionalKey(
    LanguageTargetingOptionDetailsSchema.annotate({ description: 'Language resource details.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The resource name for this targeting option.',
      readOnly: true,
    }),
  ),
  nativeContentPositionDetails: Schema.optionalKey(
    NativeContentPositionTargetingOptionDetailsSchema.annotate({
      description: 'Native content position details.',
    }),
  ),
  omidDetails: Schema.optionalKey(
    OmidTargetingOptionDetailsSchema.annotate({
      description: 'Open Measurement enabled inventory details.',
    }),
  ),
  onScreenPositionDetails: Schema.optionalKey(
    OnScreenPositionTargetingOptionDetailsSchema.annotate({
      description: 'On screen position details.',
    }),
  ),
  operatingSystemDetails: Schema.optionalKey(
    OperatingSystemTargetingOptionDetailsSchema.annotate({
      description: 'Operating system resources details.',
    }),
  ),
  parentalStatusDetails: Schema.optionalKey(
    ParentalStatusTargetingOptionDetailsSchema.annotate({
      description: 'Parental status details.',
    }),
  ),
  poiDetails: Schema.optionalKey(
    PoiTargetingOptionDetailsSchema.annotate({ description: 'POI resource details.' }),
  ),
  sensitiveCategoryDetails: Schema.optionalKey(
    SensitiveCategoryTargetingOptionDetailsSchema.annotate({
      description: 'Sensitive Category details.',
    }),
  ),
  subExchangeDetails: Schema.optionalKey(
    SubExchangeTargetingOptionDetailsSchema.annotate({ description: 'Sub-exchange details.' }),
  ),
  targetingOptionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A unique identifier for this targeting option. The tuple {`targeting_type`, `targeting_option_id`} will be unique.',
      readOnly: true,
    }),
  ),
  targetingType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Output only. The type of this targeting option.', readOnly: true }),
  ),
  userRewardedContentDetails: Schema.optionalKey(
    UserRewardedContentTargetingOptionDetailsSchema.annotate({
      description: 'User rewarded content details.',
    }),
  ),
  videoPlayerSizeDetails: Schema.optionalKey(
    VideoPlayerSizeTargetingOptionDetailsSchema.annotate({
      description: 'Video player size details.',
    }),
  ),
  viewabilityDetails: Schema.optionalKey(
    ViewabilityTargetingOptionDetailsSchema.annotate({
      description: 'Viewability resource details.',
    }),
  ),
}).annotate({
  description: 'Represents a single targeting option, which is a targetable concept in DV360.',
})

export type TargetingOption = Schema.Schema.Type<typeof TargetingOptionSchema>

export const ListTargetingOptionsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListTargetingOptions` method to retrieve the next page of results.',
    }),
  ),
  targetingOptions: Schema.optionalKey(
    Schema.Array(TargetingOptionSchema).annotate({
      description: 'The list of targeting options. This list will be absent if empty.',
    }),
  ),
}).annotate({ description: 'Response message for ListTargetingOptions.' })

export type ListTargetingOptionsResponse = Schema.Schema.Type<
  typeof ListTargetingOptionsResponseSchema
>

export const UserSchema = Schema.Struct({
  assignedUserRoles: Schema.optionalKey(
    Schema.Array(AssignedUserRoleSchema).annotate({
      description:
        'The assigned user roles. Required in CreateUser. Output only in UpdateUser. Can only be updated through BulkEditAssignedUserRoles.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The display name of the user. Must be UTF-8 encoded with a maximum size of 240 bytes.',
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Immutable. The email address used to identify the user.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The resource name of the user.',
      readOnly: true,
    }),
  ),
  userId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The unique ID of the user. Assigned by the system.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A single user in Display & Video 360.' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const ListUsersResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListUsers` method to retrieve the next page of results. This token will be absent if there are no more results to return.',
    }),
  ),
  users: Schema.optionalKey(
    Schema.Array(UserSchema).annotate({
      description: 'The list of users. This list will be absent if empty.',
    }),
  ),
})

export type ListUsersResponse = Schema.Schema.Type<typeof ListUsersResponseSchema>

export const MastheadAdSchema = Schema.Struct({
  autoplayVideoDuration: Schema.optionalKey(
    Schema.String.annotate({ description: 'The duration of time the video will autoplay.' }),
  ),
  autoplayVideoStartMillisecond: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The amount of time in milliseconds after which the video will start to play.',
    }),
  ),
  callToActionButtonLabel: Schema.optionalKey(
    Schema.String.annotate({ description: 'The text on the call-to-action button.' }),
  ),
  callToActionFinalUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The destination URL for the call-to-action button.' }),
  ),
  callToActionTrackingUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tracking URL for the call-to-action button.' }),
  ),
  companionYoutubeVideos: Schema.optionalKey(
    Schema.Array(YoutubeVideoDetailsSchema).annotate({
      description:
        'The videos that appear next to the Masthead Ad on desktop. Can be no more than two.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the ad.' }),
  ),
  headline: Schema.optionalKey(Schema.String.annotate({ description: 'The headline of the ad.' })),
  showChannelArt: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to show a background or banner that appears at the top of a YouTube page.',
    }),
  ),
  video: Schema.optionalKey(
    YoutubeVideoDetailsSchema.annotate({ description: 'The YouTube video used by the ad.' }),
  ),
  videoAspectRatio: Schema.optionalKey(
    Schema.Literals([
      'VIDEO_ASPECT_RATIO_UNSPECIFIED',
      'VIDEO_ASPECT_RATIO_WIDESCREEN',
      'VIDEO_ASPECT_RATIO_FIXED_16_9',
    ]).annotate({
      description: 'The aspect ratio of the autoplaying YouTube video on the Masthead.',
    }),
  ),
}).annotate({ description: 'Details for a Masthead Ad.' })

export type MastheadAd = Schema.Schema.Type<typeof MastheadAdSchema>

export const NonSkippableAdSchema = Schema.Struct({
  commonInStreamAttribute: Schema.optionalKey(
    CommonInStreamAttributeSchema.annotate({ description: 'Common ad attributes.' }),
  ),
  customParameters: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'The custom parameters to pass custom values to tracking URL template.',
    }),
  ),
}).annotate({ description: 'Details for a non-skippable ad.' })

export type NonSkippableAd = Schema.Schema.Type<typeof NonSkippableAdSchema>

export const VideoDiscoveryAdSchema = Schema.Struct({
  description1: Schema.optionalKey(
    Schema.String.annotate({ description: 'First text line for the ad.' }),
  ),
  description2: Schema.optionalKey(
    Schema.String.annotate({ description: 'Second text line for the ad.' }),
  ),
  headline: Schema.optionalKey(Schema.String.annotate({ description: 'The headline of ad.' })),
  thumbnail: Schema.optionalKey(
    Schema.Literals([
      'THUMBNAIL_UNSPECIFIED',
      'THUMBNAIL_DEFAULT',
      'THUMBNAIL_1',
      'THUMBNAIL_2',
      'THUMBNAIL_3',
    ]).annotate({ description: 'Thumbnail image used in the ad.' }),
  ),
  video: Schema.optionalKey(
    YoutubeVideoDetailsSchema.annotate({ description: 'The YouTube video the ad promotes.' }),
  ),
}).annotate({ description: 'Details for a video discovery ad.' })

export type VideoDiscoveryAd = Schema.Schema.Type<typeof VideoDiscoveryAdSchema>

export const VideoPerformanceAdSchema = Schema.Struct({
  actionButtonLabels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The list of text assets shown on the call-to-action button.',
    }),
  ),
  companionBanners: Schema.optionalKey(
    Schema.Array(ImageAssetSchema).annotate({
      description: 'The list of companion banners used by this ad.',
    }),
  ),
  customParameters: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'The custom parameters to pass custom values to tracking URL template.',
    }),
  ),
  descriptions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The list of descriptions shown on the call-to-action banner.',
    }),
  ),
  displayUrlBreadcrumb1: Schema.optionalKey(
    Schema.String.annotate({ description: 'The first piece after the domain in the display URL.' }),
  ),
  displayUrlBreadcrumb2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The second piece after the domain in the display URL.',
    }),
  ),
  domain: Schema.optionalKey(
    Schema.String.annotate({ description: 'The domain of the display URL.' }),
  ),
  finalUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL address of the webpage that people reach after they click the ad.',
    }),
  ),
  headlines: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The list of headlines shown on the call-to-action banner.',
    }),
  ),
  longHeadlines: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The list of lone headlines shown on the call-to-action banner.',
    }),
  ),
  trackingUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL address loaded in the background for tracking purposes.',
    }),
  ),
  videos: Schema.optionalKey(
    Schema.Array(YoutubeVideoDetailsSchema).annotate({
      description: 'The list of YouTube video assets used by this ad.',
    }),
  ),
}).annotate({ description: 'Details for a video performance ad.' })

export type VideoPerformanceAd = Schema.Schema.Type<typeof VideoPerformanceAdSchema>

export const YoutubeAdGroupAdSchema = Schema.Struct({
  adGroupAdId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique ID of the ad. Assigned by the system.' }),
  ),
  adGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique ID of the ad group that the ad belongs to.',
    }),
  ),
  adUrls: Schema.optionalKey(
    Schema.Array(AdUrlSchema).annotate({ description: 'List of URLs used by the ad.' }),
  ),
  advertiserId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique ID of the advertiser the ad belongs to.' }),
  ),
  audioAd: Schema.optionalKey(
    AudioAdSchema.annotate({
      description:
        'Details of an [audio ad](//support.google.com/displayvideo/answer/6274216) used for reach marketing objectives.',
    }),
  ),
  bumperAd: Schema.optionalKey(
    BumperAdSchema.annotate({
      description:
        'Details of a [non-skippable short video ad](//support.google.com/displayvideo/answer/6274216), equal to or less than 6 seconds, used for reach.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The display name of the ad. Must be UTF-8 encoded with a maximum size of 255 bytes.',
    }),
  ),
  displayVideoSourceAd: Schema.optionalKey(
    DisplayVideoSourceAdSchema.annotate({
      description: 'Details of an ad sourced from a Display & Video 360 creative.',
    }),
  ),
  entityStatus: Schema.optionalKey(
    Schema.Literals([
      'ENTITY_STATUS_UNSPECIFIED',
      'ENTITY_STATUS_ACTIVE',
      'ENTITY_STATUS_ARCHIVED',
      'ENTITY_STATUS_DRAFT',
      'ENTITY_STATUS_PAUSED',
      'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
    ]).annotate({ description: 'The entity status of the ad.' }),
  ),
  inStreamAd: Schema.optionalKey(
    InStreamAdSchema.annotate({
      description:
        'Details of an [in-stream ad skippable after 5 seconds](//support.google.com/displayvideo/answer/6274216), used for brand awareness or reach marketing objectives.',
    }),
  ),
  mastheadAd: Schema.optionalKey(
    MastheadAdSchema.annotate({
      description:
        'Details of an [ad served on the YouTube Home feed](//support.google.com/google-ads/answer/9709826).',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The resource name of the ad.' })),
  nonSkippableAd: Schema.optionalKey(
    NonSkippableAdSchema.annotate({
      description:
        'Details of a [non-skippable short in-stream video ad](//support.google.com/displayvideo/answer/6274216), between 6 and 15 seconds, used for reach marketing objectives.',
    }),
  ),
  videoDiscoverAd: Schema.optionalKey(
    VideoDiscoveryAdSchema.annotate({
      description:
        'Details of an [ad promoting a video](//support.google.com/displayvideo/answer/6274216) that shows in places of discovery.',
    }),
  ),
  videoPerformanceAd: Schema.optionalKey(
    VideoPerformanceAdSchema.annotate({
      description:
        'Details of an [ad used in a video action campaign](//support.google.com/google-ads/answer/10147229) to drive actions to the business, service or product.',
    }),
  ),
}).annotate({ description: 'A single ad associated with a YouTube ad group.' })

export type YoutubeAdGroupAd = Schema.Schema.Type<typeof YoutubeAdGroupAdSchema>

export const ListYoutubeAdGroupAdsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListYoutubeAdGroupAds` method to retrieve the next page of results.',
    }),
  ),
  youtubeAdGroupAds: Schema.optionalKey(
    Schema.Array(YoutubeAdGroupAdSchema).annotate({
      description: 'The list of ad group ads. This list will be absent if empty.',
    }),
  ),
})

export type ListYoutubeAdGroupAdsResponse = Schema.Schema.Type<
  typeof ListYoutubeAdGroupAdsResponseSchema
>

export const ListYoutubeAdGroupAssignedTargetingOptionsResponseSchema = Schema.Struct({
  assignedTargetingOptions: Schema.optionalKey(
    Schema.Array(AssignedTargetingOptionSchema).annotate({
      description: 'The list of assigned targeting options. This list will be absent if empty.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent ListYoutubeAdGroupAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
    }),
  ),
}).annotate({ description: 'Response message for ListYoutubeAdGroupAssignedTargetingOptions.' })

export type ListYoutubeAdGroupAssignedTargetingOptionsResponse = Schema.Schema.Type<
  typeof ListYoutubeAdGroupAssignedTargetingOptionsResponseSchema
>

export const ProductMatchDimensionSchema = Schema.Struct({
  customLabel: Schema.optionalKey(
    CustomLabelSchema.annotate({
      description: 'The custom label to match all the products with the label.',
    }),
  ),
  productOfferId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the product offer to match with a product with the same offer ID.',
    }),
  ),
}).annotate({ description: 'A dimension used to match products.' })

export type ProductMatchDimension = Schema.Schema.Type<typeof ProductMatchDimensionSchema>

export const ProductFeedDataSchema = Schema.Struct({
  isFeedDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the product feed has opted-out of showing products.',
    }),
  ),
  productMatchDimensions: Schema.optionalKey(
    Schema.Array(ProductMatchDimensionSchema).annotate({
      description: 'A list of dimensions used to match products.',
    }),
  ),
  productMatchType: Schema.optionalKey(
    Schema.Literals([
      'PRODUCT_MATCH_TYPE_UNSPECIFIED',
      'PRODUCT_MATCH_TYPE_ALL_PRODUCTS',
      'PRODUCT_MATCH_TYPE_SPECIFIC_PRODUCTS',
      'PRODUCT_MATCH_TYPE_CUSTOM_LABEL',
    ]).annotate({ description: 'How products are selected by the product feed.' }),
  ),
}).annotate({ description: 'The details of product feed.' })

export type ProductFeedData = Schema.Schema.Type<typeof ProductFeedDataSchema>

export const YoutubeAdGroupSchema = Schema.Struct({
  adGroupFormat: Schema.optionalKey(
    Schema.Literals([
      'YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_UNSPECIFIED',
      'YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_IN_STREAM',
      'YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_VIDEO_DISCOVERY',
      'YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_BUMPER',
      'YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_NON_SKIPPABLE_IN_STREAM',
      'YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_AUDIO',
      'YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_ACTION',
      'YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_REACH',
      'YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_MASTHEAD',
    ]).annotate({ description: 'The format of the ads in the ad group.' }),
  ),
  adGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique ID of the ad group. Assigned by the system.',
    }),
  ),
  advertiserId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique ID of the advertiser the ad group belongs to.',
    }),
  ),
  biddingStrategy: Schema.optionalKey(
    YoutubeAndPartnersBiddingStrategySchema.annotate({
      description: 'The bidding strategy used by the ad group.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The display name of the ad group. Must be UTF-8 encoded with a maximum size of 255 bytes.',
    }),
  ),
  entityStatus: Schema.optionalKey(
    Schema.Literals([
      'ENTITY_STATUS_UNSPECIFIED',
      'ENTITY_STATUS_ACTIVE',
      'ENTITY_STATUS_ARCHIVED',
      'ENTITY_STATUS_DRAFT',
      'ENTITY_STATUS_PAUSED',
      'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
    ]).annotate({
      description:
        "Controls whether or not the ad group can spend its budget and bid on inventory. If the ad group's parent line item is not active, the ad group can't spend its budget even if its own status is `ENTITY_STATUS_ACTIVE`.",
    }),
  ),
  lineItemId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique ID of the line item that the ad group belongs to.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The resource name of the ad group.' }),
  ),
  productFeedData: Schema.optionalKey(
    ProductFeedDataSchema.annotate({
      description: 'The settings of the product feed in this ad group.',
    }),
  ),
  targetingExpansion: Schema.optionalKey(
    TargetingExpansionConfigSchema.annotate({
      description:
        'The [targeting expansion](https://support.google.com/displayvideo/answer/10191558) settings of the ad group. This config is only applicable when eligible audience list targeting is assigned to the ad group.',
    }),
  ),
  youtubeAdIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The IDs of the youtube_ad_group_ad resources associated with the ad group.',
    }),
  ),
}).annotate({
  description: 'A single YouTube ad group associated with a YouTube and Partners line item.',
})

export type YoutubeAdGroup = Schema.Schema.Type<typeof YoutubeAdGroupSchema>

export const ListYoutubeAdGroupsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListYoutubeAdGroups` method to retrieve the next page of results.',
    }),
  ),
  youtubeAdGroups: Schema.optionalKey(
    Schema.Array(YoutubeAdGroupSchema).annotate({
      description: 'The list of ad groups. This list will be absent if empty.',
    }),
  ),
})

export type ListYoutubeAdGroupsResponse = Schema.Schema.Type<
  typeof ListYoutubeAdGroupsResponseSchema
>

export const LookupInvoiceCurrencyResponseSchema = Schema.Struct({
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Currency used by the advertiser in ISO 4217 format.' }),
  ),
})

export type LookupInvoiceCurrencyResponse = Schema.Schema.Type<
  typeof LookupInvoiceCurrencyResponseSchema
>

export const OperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
    }),
  ),
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description: 'The error result of the operation in case of failure or cancellation.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
    }),
  ),
  response: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
    }),
  ),
}).annotate({
  description:
    'This resource represents a long-running operation that is the result of a network API call.',
})

export type Operation = Schema.Schema.Type<typeof OperationSchema>

export const PoiSearchTermsSchema = Schema.Struct({
  poiQuery: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The search query for the desired POI name, street address, or coordinate of the desired POI. The query can be a prefix, e.g. "Times squar", "40.7505045,-73.99562", "315 W 44th St", etc.',
    }),
  ),
}).annotate({ description: 'Search terms for POI targeting options.' })

export type PoiSearchTerms = Schema.Schema.Type<typeof PoiSearchTermsSchema>

export const ReplaceNegativeKeywordsRequestSchema = Schema.Struct({
  newNegativeKeywords: Schema.optionalKey(
    Schema.Array(NegativeKeywordSchema).annotate({
      description:
        'The negative keywords that will replace the existing keywords in the negative keyword list, specified as a list of NegativeKeywords.',
    }),
  ),
}).annotate({ description: 'Request message for NegativeKeywordService.ReplaceNegativeKeywords.' })

export type ReplaceNegativeKeywordsRequest = Schema.Schema.Type<
  typeof ReplaceNegativeKeywordsRequestSchema
>

export const ReplaceNegativeKeywordsResponseSchema = Schema.Struct({
  negativeKeywords: Schema.optionalKey(
    Schema.Array(NegativeKeywordSchema).annotate({
      description: 'The full list of negative keywords now present in the negative keyword list.',
    }),
  ),
}).annotate({ description: 'Response message for NegativeKeywordService.ReplaceNegativeKeywords.' })

export type ReplaceNegativeKeywordsResponse = Schema.Schema.Type<
  typeof ReplaceNegativeKeywordsResponseSchema
>

export const ReplaceSitesRequestSchema = Schema.Struct({
  advertiserId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the advertiser that owns the parent channel.',
    }),
  ),
  newSites: Schema.optionalKey(
    Schema.Array(SiteSchema).annotate({
      description:
        'The sites that will replace the existing sites assigned to the channel, specified as a list of Sites.',
    }),
  ),
  partnerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the partner that owns the parent channel.' }),
  ),
}).annotate({ description: 'Request message for SiteService.ReplaceSites.' })

export type ReplaceSitesRequest = Schema.Schema.Type<typeof ReplaceSitesRequestSchema>

export const ReplaceSitesResponseSchema = Schema.Struct({
  sites: Schema.optionalKey(
    Schema.Array(SiteSchema).annotate({
      description: 'The list of sites in the channel after replacing.',
    }),
  ),
}).annotate({ description: 'Response message for SiteService.ReplaceSites.' })

export type ReplaceSitesResponse = Schema.Schema.Type<typeof ReplaceSitesResponseSchema>

export const SdfDownloadTaskSchema = Schema.Struct({
  resourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A resource name to be used in media.download to Download the prepared files. Resource names have the format `download/sdfdownloadtasks/media/{media_id}`. `media_id` will be made available by the long running operation service once the task status is done.',
    }),
  ),
}).annotate({
  description: 'Type for the response returned by [SdfDownloadTaskService.CreateSdfDownloadTask].',
})

export type SdfDownloadTask = Schema.Schema.Type<typeof SdfDownloadTaskSchema>

export const SdfDownloadTaskMetadataSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time when the operation was created.' }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time when execution was completed.' }),
  ),
  version: Schema.optionalKey(
    Schema.Literals([
      'SDF_VERSION_UNSPECIFIED',
      'SDF_VERSION_3_1',
      'SDF_VERSION_4',
      'SDF_VERSION_4_1',
      'SDF_VERSION_4_2',
      'SDF_VERSION_5',
      'SDF_VERSION_5_1',
      'SDF_VERSION_5_2',
      'SDF_VERSION_5_3',
      'SDF_VERSION_5_4',
      'SDF_VERSION_5_5',
    ]).annotate({ description: 'The SDF version used to execute this download task.' }),
  ),
}).annotate({
  description: 'Type for the metadata returned by [SdfDownloadTaskService.CreateSdfDownloadTask].',
})

export type SdfDownloadTaskMetadata = Schema.Schema.Type<typeof SdfDownloadTaskMetadataSchema>

export const SearchTargetingOptionsRequestSchema = Schema.Struct({
  advertiserId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The Advertiser this request is being made in the context of.',
    }),
  ),
  businessChainSearchTerms: Schema.optionalKey(
    BusinessChainSearchTermsSchema.annotate({
      description:
        'Search terms for Business Chain targeting options. Can only be used when targeting_type is `TARGETING_TYPE_BUSINESS_CHAIN`.',
    }),
  ),
  geoRegionSearchTerms: Schema.optionalKey(
    GeoRegionSearchTermsSchema.annotate({
      description:
        'Search terms for geo region targeting options. Can only be used when targeting_type is `TARGETING_TYPE_GEO_REGION`.',
    }),
  ),
  pageSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Requested page size. Must be between `1` and `200`. If unspecified will default to `100`. Returns error code `INVALID_ARGUMENT` if an invalid value is specified.',
    }),
  ),
  pageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token identifying a page of results the server should return. Typically, this is the value of next_page_token returned from the previous call to `SearchTargetingOptions` method. If not specified, the first page of results will be returned.',
    }),
  ),
  poiSearchTerms: Schema.optionalKey(
    PoiSearchTermsSchema.annotate({
      description:
        'Search terms for POI targeting options. Can only be used when targeting_type is `TARGETING_TYPE_POI`.',
    }),
  ),
}).annotate({ description: 'Request message for SearchTargetingOptions.' })

export type SearchTargetingOptionsRequest = Schema.Schema.Type<
  typeof SearchTargetingOptionsRequestSchema
>

export const SearchTargetingOptionsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `SearchTargetingOptions` method to retrieve the next page of results.',
    }),
  ),
  targetingOptions: Schema.optionalKey(
    Schema.Array(TargetingOptionSchema).annotate({
      description:
        'The list of targeting options that match the search criteria. This list will be absent if empty.',
    }),
  ),
}).annotate({ description: 'Response message for SearchTargetingOptions.' })

export type SearchTargetingOptionsResponse = Schema.Schema.Type<
  typeof SearchTargetingOptionsResponseSchema
>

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
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceName: Schema.String })),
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
  response: Schema.toStandardSchemaV1(GoogleBytestreamMediaSchema),
})

export const postMediaResourceNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceName: Schema.String })),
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
  response: Schema.toStandardSchemaV1(GoogleBytestreamMediaSchema),
})

export const getV2AdvertisersHandler = defineHandler({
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
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      partnerId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListAdvertisersResponseSchema),
})

export const postV2AdvertisersHandler = defineHandler({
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

export const getV2AdvertisersAdvertiserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ advertiserId: Schema.String })),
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

export const deleteV2AdvertisersAdvertiserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ advertiserId: Schema.String })),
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
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const patchV2AdvertisersAdvertiserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ advertiserId: Schema.String })),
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
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AdvertiserSchema),
  response: Schema.toStandardSchemaV1(AdvertiserSchema),
})

export const postV2AdvertisersAdvertiserIdAssetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ advertiserId: Schema.String })),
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
  response: Schema.toStandardSchemaV1(CreateAssetResponseSchema),
})

export const getV2AdvertisersAdvertiserIdCampaignsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ advertiserId: Schema.String })),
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
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListCampaignsResponseSchema),
})

export const postV2AdvertisersAdvertiserIdCampaignsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ advertiserId: Schema.String })),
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

export const getV2AdvertisersAdvertiserIdCampaignsCampaignIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ advertiserId: Schema.String, campaignId: Schema.String }),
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
  response: Schema.toStandardSchemaV1(CampaignSchema),
})

export const deleteV2AdvertisersAdvertiserIdCampaignsCampaignIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ advertiserId: Schema.String, campaignId: Schema.String }),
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
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const patchV2AdvertisersAdvertiserIdCampaignsCampaignIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ advertiserId: Schema.String, campaignId: Schema.String }),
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
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CampaignSchema),
  response: Schema.toStandardSchemaV1(CampaignSchema),
})

export const getV2AdvertisersAdvertiserIdCampaignsCampaignIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        advertiserId: Schema.String,
        campaignId: Schema.String,
        targetingType: Schema.Literals([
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
        ]),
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
        filter: Schema.optionalKey(Schema.String),
        orderBy: Schema.optionalKey(Schema.String),
        pageSize: Schema.optionalKey(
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
            .check(Schema.isInt()),
        ),
        pageToken: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(ListCampaignAssignedTargetingOptionsResponseSchema),
  })

export const getV2AdvertisersAdvertiserIdCampaignsCampaignIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        advertiserId: Schema.String,
        campaignId: Schema.String,
        targetingType: Schema.Literals([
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
        ]),
        assignedTargetingOptionId: Schema.String,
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
    response: Schema.toStandardSchemaV1(AssignedTargetingOptionSchema),
  })

export const getV2AdvertisersAdvertiserIdCampaignsCampaignIdListAssignedTargetingOptionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ advertiserId: Schema.String, campaignId: Schema.String }),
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
        filter: Schema.optionalKey(Schema.String),
        orderBy: Schema.optionalKey(Schema.String),
        pageSize: Schema.optionalKey(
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
            .check(Schema.isInt()),
        ),
        pageToken: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(BulkListCampaignAssignedTargetingOptionsResponseSchema),
  })

export const getV2AdvertisersAdvertiserIdChannelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ advertiserId: Schema.String })),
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
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      partnerId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListChannelsResponseSchema),
})

export const postV2AdvertisersAdvertiserIdChannelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ advertiserId: Schema.String })),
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
      partnerId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ChannelSchema),
  response: Schema.toStandardSchemaV1(ChannelSchema),
})

export const patchV2AdvertisersAdvertiserIdChannelsChannelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ advertiserId: Schema.String, channelId: Schema.String }),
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
      partnerId: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ChannelSchema),
  response: Schema.toStandardSchemaV1(ChannelSchema),
})

export const getV2AdvertisersAdvertiserIdChannelsChannelIdSitesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ advertiserId: Schema.String, channelId: Schema.String }),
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
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      partnerId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListSitesResponseSchema),
})

export const deleteV2AdvertisersAdvertiserIdChannelsChannelIdSitesUrlOrAppIdHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        advertiserId: Schema.String,
        channelId: Schema.String,
        urlOrAppId: Schema.String,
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
        partnerId: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(EmptySchema),
  },
)

export const postV2AdvertisersAdvertiserIdChannelsChannelIdSitesBulkEditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ advertiserId: Schema.String, channelId: Schema.String }),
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
  json: Schema.toStandardSchemaV1(BulkEditSitesRequestSchema),
  response: Schema.toStandardSchemaV1(BulkEditSitesResponseSchema),
})

export const postV2AdvertisersAdvertiserIdChannelsChannelIdSitesReplaceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ advertiserId: Schema.String, channelId: Schema.String }),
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
  json: Schema.toStandardSchemaV1(ReplaceSitesRequestSchema),
  response: Schema.toStandardSchemaV1(ReplaceSitesResponseSchema),
})

export const getV2AdvertisersAdvertiserIdCreativesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ advertiserId: Schema.String })),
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
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListCreativesResponseSchema),
})

export const postV2AdvertisersAdvertiserIdCreativesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ advertiserId: Schema.String })),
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

export const getV2AdvertisersAdvertiserIdCreativesCreativeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ advertiserId: Schema.String, creativeId: Schema.String }),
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
  response: Schema.toStandardSchemaV1(CreativeSchema),
})

export const deleteV2AdvertisersAdvertiserIdCreativesCreativeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ advertiserId: Schema.String, creativeId: Schema.String }),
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
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const patchV2AdvertisersAdvertiserIdCreativesCreativeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ advertiserId: Schema.String, creativeId: Schema.String }),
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
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreativeSchema),
  response: Schema.toStandardSchemaV1(CreativeSchema),
})

export const getV2AdvertisersAdvertiserIdInsertionOrdersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ advertiserId: Schema.String })),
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
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListInsertionOrdersResponseSchema),
})

export const postV2AdvertisersAdvertiserIdInsertionOrdersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ advertiserId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(InsertionOrderSchema),
  response: Schema.toStandardSchemaV1(InsertionOrderSchema),
})

export const getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ advertiserId: Schema.String, insertionOrderId: Schema.String }),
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
  response: Schema.toStandardSchemaV1(InsertionOrderSchema),
})

export const deleteV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ advertiserId: Schema.String, insertionOrderId: Schema.String }),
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
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const patchV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ advertiserId: Schema.String, insertionOrderId: Schema.String }),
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
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(InsertionOrderSchema),
  response: Schema.toStandardSchemaV1(InsertionOrderSchema),
})

export const getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        advertiserId: Schema.String,
        insertionOrderId: Schema.String,
        targetingType: Schema.Literals([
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
        ]),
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
        filter: Schema.optionalKey(Schema.String),
        orderBy: Schema.optionalKey(Schema.String),
        pageSize: Schema.optionalKey(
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
            .check(Schema.isInt()),
        ),
        pageToken: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(ListInsertionOrderAssignedTargetingOptionsResponseSchema),
  })

export const postV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        advertiserId: Schema.String,
        insertionOrderId: Schema.String,
        targetingType: Schema.Literals([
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
        ]),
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
    json: Schema.toStandardSchemaV1(AssignedTargetingOptionSchema),
    response: Schema.toStandardSchemaV1(AssignedTargetingOptionSchema),
  })

export const getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        advertiserId: Schema.String,
        insertionOrderId: Schema.String,
        targetingType: Schema.Literals([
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
        ]),
        assignedTargetingOptionId: Schema.String,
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
    response: Schema.toStandardSchemaV1(AssignedTargetingOptionSchema),
  })

export const deleteV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        advertiserId: Schema.String,
        insertionOrderId: Schema.String,
        targetingType: Schema.Literals([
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
        ]),
        assignedTargetingOptionId: Schema.String,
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
    response: Schema.toStandardSchemaV1(EmptySchema),
  })

export const getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdListAssignedTargetingOptionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ advertiserId: Schema.String, insertionOrderId: Schema.String }),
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
        filter: Schema.optionalKey(Schema.String),
        orderBy: Schema.optionalKey(Schema.String),
        pageSize: Schema.optionalKey(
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
            .check(Schema.isInt()),
        ),
        pageToken: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      BulkListInsertionOrderAssignedTargetingOptionsResponseSchema,
    ),
  })

export const getV2AdvertisersAdvertiserIdInvoicesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ advertiserId: Schema.String })),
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
      issueMonth: Schema.optionalKey(Schema.String),
      loiSapinInvoiceType: Schema.optionalKey(
        Schema.Literals([
          'LOI_SAPIN_INVOICE_TYPE_UNSPECIFIED',
          'LOI_SAPIN_INVOICE_TYPE_MEDIA',
          'LOI_SAPIN_INVOICE_TYPE_PLATFORM',
        ]),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListInvoicesResponseSchema),
})

export const getV2AdvertisersAdvertiserIdInvoicesLookupInvoiceCurrencyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ advertiserId: Schema.String })),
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
      invoiceMonth: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(LookupInvoiceCurrencyResponseSchema),
})

export const getV2AdvertisersAdvertiserIdLineItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ advertiserId: Schema.String })),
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
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListLineItemsResponseSchema),
})

export const postV2AdvertisersAdvertiserIdLineItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ advertiserId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(LineItemSchema),
  response: Schema.toStandardSchemaV1(LineItemSchema),
})

export const getV2AdvertisersAdvertiserIdLineItemsLineItemIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ advertiserId: Schema.String, lineItemId: Schema.String }),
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
  response: Schema.toStandardSchemaV1(LineItemSchema),
})

export const deleteV2AdvertisersAdvertiserIdLineItemsLineItemIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ advertiserId: Schema.String, lineItemId: Schema.String }),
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
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const patchV2AdvertisersAdvertiserIdLineItemsLineItemIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ advertiserId: Schema.String, lineItemId: Schema.String }),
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
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(LineItemSchema),
  response: Schema.toStandardSchemaV1(LineItemSchema),
})

export const getV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        advertiserId: Schema.String,
        lineItemId: Schema.String,
        targetingType: Schema.Literals([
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
        ]),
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
        filter: Schema.optionalKey(Schema.String),
        orderBy: Schema.optionalKey(Schema.String),
        pageSize: Schema.optionalKey(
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
            .check(Schema.isInt()),
        ),
        pageToken: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(ListLineItemAssignedTargetingOptionsResponseSchema),
  })

export const postV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        advertiserId: Schema.String,
        lineItemId: Schema.String,
        targetingType: Schema.Literals([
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
        ]),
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
    json: Schema.toStandardSchemaV1(AssignedTargetingOptionSchema),
    response: Schema.toStandardSchemaV1(AssignedTargetingOptionSchema),
  })

export const getV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        advertiserId: Schema.String,
        lineItemId: Schema.String,
        targetingType: Schema.Literals([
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
        ]),
        assignedTargetingOptionId: Schema.String,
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
    response: Schema.toStandardSchemaV1(AssignedTargetingOptionSchema),
  })

export const deleteV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        advertiserId: Schema.String,
        lineItemId: Schema.String,
        targetingType: Schema.Literals([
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
        ]),
        assignedTargetingOptionId: Schema.String,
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
    response: Schema.toStandardSchemaV1(EmptySchema),
  })

export const postV2AdvertisersAdvertiserIdLineItemsLineItemIdDuplicateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ advertiserId: Schema.String, lineItemId: Schema.String }),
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
  json: Schema.toStandardSchemaV1(DuplicateLineItemRequestSchema),
  response: Schema.toStandardSchemaV1(DuplicateLineItemResponseSchema),
})

export const postV2AdvertisersAdvertiserIdLineItemsBulkEditAssignedTargetingOptionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ advertiserId: Schema.String })),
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
    json: Schema.toStandardSchemaV1(BulkEditAssignedTargetingOptionsRequestSchema),
    response: Schema.toStandardSchemaV1(BulkEditAssignedTargetingOptionsResponseSchema),
  })

export const getV2AdvertisersAdvertiserIdLineItemsBulkListAssignedTargetingOptionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ advertiserId: Schema.String })),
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
        filter: Schema.optionalKey(Schema.String),
        lineItemIds: Schema.optionalKey(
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
        orderBy: Schema.optionalKey(Schema.String),
        pageSize: Schema.optionalKey(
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
            .check(Schema.isInt()),
        ),
        pageToken: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(BulkListAssignedTargetingOptionsResponseSchema),
  })

export const postV2AdvertisersAdvertiserIdLineItemsBulkUpdateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ advertiserId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(BulkUpdateLineItemsRequestSchema),
  response: Schema.toStandardSchemaV1(BulkUpdateLineItemsResponseSchema),
})

export const postV2AdvertisersAdvertiserIdLineItemsGenerateDefaultHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ advertiserId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(GenerateDefaultLineItemRequestSchema),
  response: Schema.toStandardSchemaV1(LineItemSchema),
})

export const getV2AdvertisersAdvertiserIdLocationListsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ advertiserId: Schema.String })),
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
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListLocationListsResponseSchema),
})

export const postV2AdvertisersAdvertiserIdLocationListsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ advertiserId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(LocationListSchema),
  response: Schema.toStandardSchemaV1(LocationListSchema),
})

export const patchV2AdvertisersAdvertiserIdLocationListsLocationListIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ advertiserId: Schema.String, locationListId: Schema.String }),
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
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(LocationListSchema),
  response: Schema.toStandardSchemaV1(LocationListSchema),
})

export const getV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ advertiserId: Schema.String, locationListId: Schema.String }),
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
        filter: Schema.optionalKey(Schema.String),
        orderBy: Schema.optionalKey(Schema.String),
        pageSize: Schema.optionalKey(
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
            .check(Schema.isInt()),
        ),
        pageToken: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(ListAssignedLocationsResponseSchema),
  })

export const postV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ advertiserId: Schema.String, locationListId: Schema.String }),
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
    json: Schema.toStandardSchemaV1(AssignedLocationSchema),
    response: Schema.toStandardSchemaV1(AssignedLocationSchema),
  })

export const deleteV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsAssignedLocationIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        advertiserId: Schema.String,
        locationListId: Schema.String,
        assignedLocationId: Schema.String,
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
    response: Schema.toStandardSchemaV1(EmptySchema),
  })

export const postV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsBulkEditHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ advertiserId: Schema.String, locationListId: Schema.String }),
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
    json: Schema.toStandardSchemaV1(BulkEditAssignedLocationsRequestSchema),
    response: Schema.toStandardSchemaV1(BulkEditAssignedLocationsResponseSchema),
  })

export const getV2AdvertisersAdvertiserIdManualTriggersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ advertiserId: Schema.String })),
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
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListManualTriggersResponseSchema),
})

export const postV2AdvertisersAdvertiserIdManualTriggersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ advertiserId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(ManualTriggerSchema),
  response: Schema.toStandardSchemaV1(ManualTriggerSchema),
})

export const getV2AdvertisersAdvertiserIdManualTriggersTriggerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ advertiserId: Schema.String, triggerId: Schema.String }),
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
  response: Schema.toStandardSchemaV1(ManualTriggerSchema),
})

export const patchV2AdvertisersAdvertiserIdManualTriggersTriggerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ advertiserId: Schema.String, triggerId: Schema.String }),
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
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ManualTriggerSchema),
  response: Schema.toStandardSchemaV1(ManualTriggerSchema),
})

export const postV2AdvertisersAdvertiserIdManualTriggersTriggerIdActivateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ advertiserId: Schema.String, triggerId: Schema.String }),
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
  json: Schema.toStandardSchemaV1(ActivateManualTriggerRequestSchema),
  response: Schema.toStandardSchemaV1(ManualTriggerSchema),
})

export const postV2AdvertisersAdvertiserIdManualTriggersTriggerIdDeactivateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ advertiserId: Schema.String, triggerId: Schema.String }),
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
  json: Schema.toStandardSchemaV1(DeactivateManualTriggerRequestSchema),
  response: Schema.toStandardSchemaV1(ManualTriggerSchema),
})

export const getV2AdvertisersAdvertiserIdNegativeKeywordListsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ advertiserId: Schema.String })),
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
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListNegativeKeywordListsResponseSchema),
})

export const postV2AdvertisersAdvertiserIdNegativeKeywordListsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ advertiserId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(NegativeKeywordListSchema),
  response: Schema.toStandardSchemaV1(NegativeKeywordListSchema),
})

export const patchV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ advertiserId: Schema.String, negativeKeywordListId: Schema.String }),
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
        updateMask: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(NegativeKeywordListSchema),
    response: Schema.toStandardSchemaV1(NegativeKeywordListSchema),
  })

export const getV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ advertiserId: Schema.String, negativeKeywordListId: Schema.String }),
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
        filter: Schema.optionalKey(Schema.String),
        orderBy: Schema.optionalKey(Schema.String),
        pageSize: Schema.optionalKey(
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
            .check(Schema.isInt()),
        ),
        pageToken: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(ListNegativeKeywordsResponseSchema),
  })

export const deleteV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsKeywordValueHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        advertiserId: Schema.String,
        negativeKeywordListId: Schema.String,
        keywordValue: Schema.String,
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
    response: Schema.toStandardSchemaV1(EmptySchema),
  })

export const postV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsBulkEditHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ advertiserId: Schema.String, negativeKeywordListId: Schema.String }),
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
    json: Schema.toStandardSchemaV1(BulkEditNegativeKeywordsRequestSchema),
    response: Schema.toStandardSchemaV1(BulkEditNegativeKeywordsResponseSchema),
  })

export const postV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsReplaceHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ advertiserId: Schema.String, negativeKeywordListId: Schema.String }),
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
    json: Schema.toStandardSchemaV1(ReplaceNegativeKeywordsRequestSchema),
    response: Schema.toStandardSchemaV1(ReplaceNegativeKeywordsResponseSchema),
  })

export const getV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        advertiserId: Schema.String,
        targetingType: Schema.Literals([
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
        ]),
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
        filter: Schema.optionalKey(Schema.String),
        orderBy: Schema.optionalKey(Schema.String),
        pageSize: Schema.optionalKey(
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
            .check(Schema.isInt()),
        ),
        pageToken: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(ListAdvertiserAssignedTargetingOptionsResponseSchema),
  })

export const postV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        advertiserId: Schema.String,
        targetingType: Schema.Literals([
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
        ]),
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
    json: Schema.toStandardSchemaV1(AssignedTargetingOptionSchema),
    response: Schema.toStandardSchemaV1(AssignedTargetingOptionSchema),
  })

export const getV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        advertiserId: Schema.String,
        targetingType: Schema.Literals([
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
        ]),
        assignedTargetingOptionId: Schema.String,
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
    response: Schema.toStandardSchemaV1(AssignedTargetingOptionSchema),
  })

export const deleteV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        advertiserId: Schema.String,
        targetingType: Schema.Literals([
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
        ]),
        assignedTargetingOptionId: Schema.String,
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
    response: Schema.toStandardSchemaV1(EmptySchema),
  })

export const getV2AdvertisersAdvertiserIdYoutubeAdGroupAdsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ advertiserId: Schema.String })),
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
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListYoutubeAdGroupAdsResponseSchema),
})

export const getV2AdvertisersAdvertiserIdYoutubeAdGroupAdsYoutubeAdGroupAdIdHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ advertiserId: Schema.String, youtubeAdGroupAdId: Schema.String }),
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
    response: Schema.toStandardSchemaV1(YoutubeAdGroupAdSchema),
  },
)

export const getV2AdvertisersAdvertiserIdYoutubeAdGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ advertiserId: Schema.String })),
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
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListYoutubeAdGroupsResponseSchema),
})

export const getV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ advertiserId: Schema.String, youtubeAdGroupId: Schema.String }),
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
  response: Schema.toStandardSchemaV1(YoutubeAdGroupSchema),
})

export const getV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        advertiserId: Schema.String,
        youtubeAdGroupId: Schema.String,
        targetingType: Schema.Literals([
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
        ]),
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
        filter: Schema.optionalKey(Schema.String),
        orderBy: Schema.optionalKey(Schema.String),
        pageSize: Schema.optionalKey(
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
            .check(Schema.isInt()),
        ),
        pageToken: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(ListYoutubeAdGroupAssignedTargetingOptionsResponseSchema),
  })

export const getV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        advertiserId: Schema.String,
        youtubeAdGroupId: Schema.String,
        targetingType: Schema.Literals([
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
        ]),
        assignedTargetingOptionId: Schema.String,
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
    response: Schema.toStandardSchemaV1(AssignedTargetingOptionSchema),
  })

export const getV2AdvertisersAdvertiserIdYoutubeAdGroupsBulkListAdGroupAssignedTargetingOptionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ advertiserId: Schema.String })),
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
        filter: Schema.optionalKey(Schema.String),
        orderBy: Schema.optionalKey(Schema.String),
        pageSize: Schema.optionalKey(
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
            .check(Schema.isInt()),
        ),
        pageToken: Schema.optionalKey(Schema.String),
        youtubeAdGroupIds: Schema.optionalKey(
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
    response: Schema.toStandardSchemaV1(BulkListAdGroupAssignedTargetingOptionsResponseSchema),
  })

export const getV2AdvertisersAdvertiserIdAuditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ advertiserId: Schema.String })),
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
      readMask: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AuditAdvertiserResponseSchema),
})

export const postV2AdvertisersAdvertiserIdEditAssignedTargetingOptionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ advertiserId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(BulkEditAdvertiserAssignedTargetingOptionsRequestSchema),
  response: Schema.toStandardSchemaV1(BulkEditAdvertiserAssignedTargetingOptionsResponseSchema),
})

export const getV2AdvertisersAdvertiserIdListAssignedTargetingOptionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ advertiserId: Schema.String })),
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
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(BulkListAdvertiserAssignedTargetingOptionsResponseSchema),
})

export const getV2CombinedAudiencesHandler = defineHandler({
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
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      partnerId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListCombinedAudiencesResponseSchema),
})

export const getV2CombinedAudiencesCombinedAudienceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ combinedAudienceId: Schema.String })),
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
      partnerId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CombinedAudienceSchema),
})

export const getV2CustomBiddingAlgorithmsHandler = defineHandler({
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
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      partnerId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListCustomBiddingAlgorithmsResponseSchema),
})

export const postV2CustomBiddingAlgorithmsHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(CustomBiddingAlgorithmSchema),
  response: Schema.toStandardSchemaV1(CustomBiddingAlgorithmSchema),
})

export const getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customBiddingAlgorithmId: Schema.String })),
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
      partnerId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CustomBiddingAlgorithmSchema),
})

export const patchV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customBiddingAlgorithmId: Schema.String })),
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
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CustomBiddingAlgorithmSchema),
  response: Schema.toStandardSchemaV1(CustomBiddingAlgorithmSchema),
})

export const getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScriptsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customBiddingAlgorithmId: Schema.String })),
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
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      partnerId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListCustomBiddingScriptsResponseSchema),
})

export const postV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScriptsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customBiddingAlgorithmId: Schema.String })),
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
      partnerId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CustomBiddingScriptSchema),
  response: Schema.toStandardSchemaV1(CustomBiddingScriptSchema),
})

export const getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScriptsCustomBiddingScriptIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        customBiddingAlgorithmId: Schema.String,
        customBiddingScriptId: Schema.String,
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
        advertiserId: Schema.optionalKey(Schema.String),
        partnerId: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(CustomBiddingScriptSchema),
  })

export const getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdUploadScriptHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ customBiddingAlgorithmId: Schema.String })),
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
        partnerId: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(CustomBiddingScriptRefSchema),
  })

export const getV2CustomListsHandler = defineHandler({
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
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListCustomListsResponseSchema),
})

export const getV2CustomListsCustomListIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customListId: Schema.String })),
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
    }),
  ),
  response: Schema.toStandardSchemaV1(CustomListSchema),
})

export const getV2FirstAndThirdPartyAudiencesHandler = defineHandler({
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
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      partnerId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListFirstAndThirdPartyAudiencesResponseSchema),
})

export const postV2FirstAndThirdPartyAudiencesHandler = defineHandler({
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
    }),
  ),
  json: Schema.toStandardSchemaV1(FirstAndThirdPartyAudienceSchema),
  response: Schema.toStandardSchemaV1(FirstAndThirdPartyAudienceSchema),
})

export const getV2FirstAndThirdPartyAudiencesFirstAndThirdPartyAudienceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ firstAndThirdPartyAudienceId: Schema.String })),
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
      partnerId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(FirstAndThirdPartyAudienceSchema),
})

export const patchV2FirstAndThirdPartyAudiencesFirstAndThirdPartyAudienceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ firstAndThirdPartyAudienceId: Schema.String })),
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
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(FirstAndThirdPartyAudienceSchema),
  response: Schema.toStandardSchemaV1(FirstAndThirdPartyAudienceSchema),
})

export const postV2FirstAndThirdPartyAudiencesFirstAndThirdPartyAudienceIdEditCustomerMatchMembersHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ firstAndThirdPartyAudienceId: Schema.String }),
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
    json: Schema.toStandardSchemaV1(EditCustomerMatchMembersRequestSchema),
    response: Schema.toStandardSchemaV1(EditCustomerMatchMembersResponseSchema),
  })

export const getV2FloodlightGroupsFloodlightGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ floodlightGroupId: Schema.String })),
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
      partnerId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(FloodlightGroupSchema),
})

export const getV2GoogleAudiencesHandler = defineHandler({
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
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      partnerId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListGoogleAudiencesResponseSchema),
})

export const getV2GoogleAudiencesGoogleAudienceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ googleAudienceId: Schema.String })),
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
      partnerId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleAudienceSchema),
})

export const getV2GuaranteedOrdersHandler = defineHandler({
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
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      partnerId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListGuaranteedOrdersResponseSchema),
})

export const postV2GuaranteedOrdersHandler = defineHandler({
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
      partnerId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GuaranteedOrderSchema),
  response: Schema.toStandardSchemaV1(GuaranteedOrderSchema),
})

export const getV2GuaranteedOrdersGuaranteedOrderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ guaranteedOrderId: Schema.String })),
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
      partnerId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GuaranteedOrderSchema),
})

export const patchV2GuaranteedOrdersGuaranteedOrderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ guaranteedOrderId: Schema.String })),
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
      partnerId: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GuaranteedOrderSchema),
  response: Schema.toStandardSchemaV1(GuaranteedOrderSchema),
})

export const postV2GuaranteedOrdersGuaranteedOrderIdEditGuaranteedOrderReadAccessorsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ guaranteedOrderId: Schema.String })),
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
    json: Schema.toStandardSchemaV1(EditGuaranteedOrderReadAccessorsRequestSchema),
    response: Schema.toStandardSchemaV1(EditGuaranteedOrderReadAccessorsResponseSchema),
  })

export const getV2InventorySourceGroupsHandler = defineHandler({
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
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      partnerId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListInventorySourceGroupsResponseSchema),
})

export const postV2InventorySourceGroupsHandler = defineHandler({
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
      partnerId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(InventorySourceGroupSchema),
  response: Schema.toStandardSchemaV1(InventorySourceGroupSchema),
})

export const getV2InventorySourceGroupsInventorySourceGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ inventorySourceGroupId: Schema.String })),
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
      partnerId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(InventorySourceGroupSchema),
})

export const deleteV2InventorySourceGroupsInventorySourceGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ inventorySourceGroupId: Schema.String })),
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
      partnerId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const getV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ inventorySourceGroupId: Schema.String })),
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
        filter: Schema.optionalKey(Schema.String),
        orderBy: Schema.optionalKey(Schema.String),
        pageSize: Schema.optionalKey(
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
            .check(Schema.isInt()),
        ),
        pageToken: Schema.optionalKey(Schema.String),
        partnerId: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(ListAssignedInventorySourcesResponseSchema),
  })

export const postV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ inventorySourceGroupId: Schema.String })),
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
        partnerId: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(AssignedInventorySourceSchema),
    response: Schema.toStandardSchemaV1(AssignedInventorySourceSchema),
  })

export const deleteV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesAssignedInventorySourceIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        inventorySourceGroupId: Schema.String,
        assignedInventorySourceId: Schema.String,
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
        advertiserId: Schema.optionalKey(Schema.String),
        partnerId: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(EmptySchema),
  })

export const postV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesBulkEditHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ inventorySourceGroupId: Schema.String })),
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
    json: Schema.toStandardSchemaV1(BulkEditAssignedInventorySourcesRequestSchema),
    response: Schema.toStandardSchemaV1(BulkEditAssignedInventorySourcesResponseSchema),
  })

export const getV2InventorySourcesHandler = defineHandler({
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
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      partnerId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListInventorySourcesResponseSchema),
})

export const postV2InventorySourcesHandler = defineHandler({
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
      partnerId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(InventorySourceSchema),
  response: Schema.toStandardSchemaV1(InventorySourceSchema),
})

export const getV2InventorySourcesInventorySourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ inventorySourceId: Schema.String })),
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
      partnerId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(InventorySourceSchema),
})

export const patchV2InventorySourcesInventorySourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ inventorySourceId: Schema.String })),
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
      partnerId: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(InventorySourceSchema),
  response: Schema.toStandardSchemaV1(InventorySourceSchema),
})

export const postV2InventorySourcesInventorySourceIdEditInventorySourceReadWriteAccessorsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ inventorySourceId: Schema.String })),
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
    json: Schema.toStandardSchemaV1(EditInventorySourceReadWriteAccessorsRequestSchema),
    response: Schema.toStandardSchemaV1(InventorySourceAccessorsSchema),
  })

export const getV2PartnersHandler = defineHandler({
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
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListPartnersResponseSchema),
})

export const getV2PartnersPartnerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ partnerId: Schema.String })),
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
  response: Schema.toStandardSchemaV1(PartnerSchema),
})

export const getV2PartnersPartnerIdChannelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ partnerId: Schema.String })),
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
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListChannelsResponseSchema),
})

export const postV2PartnersPartnerIdChannelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ partnerId: Schema.String })),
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
    }),
  ),
  json: Schema.toStandardSchemaV1(ChannelSchema),
  response: Schema.toStandardSchemaV1(ChannelSchema),
})

export const patchV2PartnersPartnerIdChannelsChannelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ partnerId: Schema.String, channelId: Schema.String }),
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
      advertiserId: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ChannelSchema),
  response: Schema.toStandardSchemaV1(ChannelSchema),
})

export const getV2PartnersPartnerIdChannelsChannelIdSitesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ partnerId: Schema.String, channelId: Schema.String }),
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
      advertiserId: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListSitesResponseSchema),
})

export const deleteV2PartnersPartnerIdChannelsChannelIdSitesUrlOrAppIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      partnerId: Schema.String,
      channelId: Schema.String,
      urlOrAppId: Schema.String,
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
      advertiserId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postV2PartnersPartnerIdChannelsChannelIdSitesBulkEditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ partnerId: Schema.String, channelId: Schema.String }),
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
  json: Schema.toStandardSchemaV1(BulkEditSitesRequestSchema),
  response: Schema.toStandardSchemaV1(BulkEditSitesResponseSchema),
})

export const postV2PartnersPartnerIdChannelsChannelIdSitesReplaceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ partnerId: Schema.String, channelId: Schema.String }),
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
  json: Schema.toStandardSchemaV1(ReplaceSitesRequestSchema),
  response: Schema.toStandardSchemaV1(ReplaceSitesResponseSchema),
})

export const getV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        partnerId: Schema.String,
        targetingType: Schema.Literals([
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
        ]),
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
        filter: Schema.optionalKey(Schema.String),
        orderBy: Schema.optionalKey(Schema.String),
        pageSize: Schema.optionalKey(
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
            .check(Schema.isInt()),
        ),
        pageToken: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(ListPartnerAssignedTargetingOptionsResponseSchema),
  })

export const postV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        partnerId: Schema.String,
        targetingType: Schema.Literals([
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
        ]),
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
    json: Schema.toStandardSchemaV1(AssignedTargetingOptionSchema),
    response: Schema.toStandardSchemaV1(AssignedTargetingOptionSchema),
  })

export const getV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        partnerId: Schema.String,
        targetingType: Schema.Literals([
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
        ]),
        assignedTargetingOptionId: Schema.String,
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
    response: Schema.toStandardSchemaV1(AssignedTargetingOptionSchema),
  })

export const deleteV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        partnerId: Schema.String,
        targetingType: Schema.Literals([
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
        ]),
        assignedTargetingOptionId: Schema.String,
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
    response: Schema.toStandardSchemaV1(EmptySchema),
  })

export const postV2PartnersPartnerIdEditAssignedTargetingOptionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ partnerId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(BulkEditPartnerAssignedTargetingOptionsRequestSchema),
  response: Schema.toStandardSchemaV1(BulkEditPartnerAssignedTargetingOptionsResponseSchema),
})

export const postV2SdfdownloadtasksHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(CreateSdfDownloadTaskRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV2TargetingTypesTargetingTypeTargetingOptionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      targetingType: Schema.Literals([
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
      ]),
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
      advertiserId: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListTargetingOptionsResponseSchema),
})

export const getV2TargetingTypesTargetingTypeTargetingOptionsTargetingOptionIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        targetingType: Schema.Literals([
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
        ]),
        targetingOptionId: Schema.String,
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
        advertiserId: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(TargetingOptionSchema),
  })

export const postV2TargetingTypesTargetingTypeTargetingOptionsSearchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      targetingType: Schema.Literals([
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
      ]),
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
  json: Schema.toStandardSchemaV1(SearchTargetingOptionsRequestSchema),
  response: Schema.toStandardSchemaV1(SearchTargetingOptionsResponseSchema),
})

export const getV2UsersHandler = defineHandler({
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
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListUsersResponseSchema),
})

export const postV2UsersHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(UserSchema),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const getV2UsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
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
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const deleteV2UsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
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
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const patchV2UsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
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
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(UserSchema),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const postV2UsersUserIdBulkEditAssignedUserRolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(BulkEditAssignedUserRolesRequestSchema),
  response: Schema.toStandardSchemaV1(BulkEditAssignedUserRolesResponseSchema),
})

export const getV2NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
  response: Schema.toStandardSchemaV1(OperationSchema),
})
