import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ActivateManualTriggerRequestSchema = z
  .object({})
  .meta({ description: 'Request message for ManualTriggerService.ActivateManualTrigger.' })

export type ActivateManualTriggerRequest = z.infer<typeof ActivateManualTriggerRequestSchema>

export const ActiveViewVideoViewabilityMetricConfigSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'Required. The display name of the custom metric.' })
      .exactOptional(),
    minimumDuration: z
      .enum([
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
      ])
      .meta({
        description:
          'The minimum visible video duration required (in seconds) in order for an impression to be recorded. You must specify minimum_duration, minimum_quartile or both. If both are specified, an impression meets the metric criteria if either requirement is met (whichever happens first).',
      })
      .exactOptional(),
    minimumQuartile: z
      .enum([
        'VIDEO_DURATION_QUARTILE_UNSPECIFIED',
        'VIDEO_DURATION_QUARTILE_NONE',
        'VIDEO_DURATION_QUARTILE_FIRST',
        'VIDEO_DURATION_QUARTILE_SECOND',
        'VIDEO_DURATION_QUARTILE_THIRD',
        'VIDEO_DURATION_QUARTILE_FOURTH',
      ])
      .meta({
        description:
          'The minimum visible video duration required, based on the video quartiles, in order for an impression to be recorded. You must specify minimum_duration, minimum_quartile or both. If both are specified, an impression meets the metric criteria if either requirement is met (whichever happens first).',
      })
      .exactOptional(),
    minimumViewability: z
      .enum([
        'VIEWABILITY_PERCENT_UNSPECIFIED',
        'VIEWABILITY_PERCENT_0',
        'VIEWABILITY_PERCENT_25',
        'VIEWABILITY_PERCENT_50',
        'VIEWABILITY_PERCENT_75',
        'VIEWABILITY_PERCENT_100',
      ])
      .meta({
        description:
          "Required. The minimum percentage of the video ad's pixels visible on the screen in order for an impression to be recorded.",
      })
      .exactOptional(),
    minimumVolume: z
      .enum([
        'VIDEO_VOLUME_PERCENT_UNSPECIFIED',
        'VIDEO_VOLUME_PERCENT_0',
        'VIDEO_VOLUME_PERCENT_10',
      ])
      .meta({
        description:
          "Required. The minimum percentage of the video ad's volume required in order for an impression to be recorded.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for custom Active View video viewability metrics.' })

export type ActiveViewVideoViewabilityMetricConfig = z.infer<
  typeof ActiveViewVideoViewabilityMetricConfigSchema
>

export const AdUrlSchema = z
  .object({
    type: z
      .enum([
        'AD_URL_TYPE_UNSPECIFIED',
        'AD_URL_TYPE_BEACON_IMPRESSION',
        'AD_URL_TYPE_BEACON_EXPANDABLE_DCM_IMPRESSION',
        'AD_URL_TYPE_BEACON_CLICK',
        'AD_URL_TYPE_BEACON_SKIP',
      ])
      .meta({ description: 'The type of the Ad URL.' })
      .exactOptional(),
    url: z.string().meta({ description: 'The URL string value.' }).exactOptional(),
  })
  .meta({ description: 'Additional URLs related to the ad, including beacons.' })

export type AdUrl = z.infer<typeof AdUrlSchema>

export const AdlooxSchema = z
  .object({
    excludedAdlooxCategories: z
      .array(
        z.enum([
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
      )
      .meta({ description: "Adloox's brand safety settings." })
      .exactOptional(),
  })
  .meta({ description: 'Details of Adloox settings.' })

export type Adloox = z.infer<typeof AdlooxSchema>

export const CmHybridConfigSchema = z
  .object({
    cmAccountId: z
      .string()
      .meta({
        description:
          'Required. Immutable. Account ID of the CM360 Floodlight configuration linked with the DV360 advertiser.',
      })
      .exactOptional(),
    cmFloodlightConfigId: z
      .string()
      .meta({
        description:
          'Required. Immutable. ID of the CM360 Floodlight configuration linked with the DV360 advertiser.',
      })
      .exactOptional(),
    cmFloodlightLinkingAuthorized: z
      .boolean()
      .meta({
        description:
          'Required. Immutable. By setting this field to `true`, you, on behalf of your company, authorize the sharing of information from the given Floodlight configuration to this Display & Video 360 advertiser.',
      })
      .exactOptional(),
    cmSyncableSiteIds: z
      .array(z.string())
      .meta({
        description:
          'A list of CM360 sites whose placements will be synced to DV360 as creatives. If absent or empty in CreateAdvertiser method, the system will automatically create a CM360 site. Removing sites from this list may cause DV360 creatives synced from CM360 to be deleted. At least one site must be specified.',
      })
      .exactOptional(),
    dv360ToCmCostReportingEnabled: z
      .boolean()
      .meta({ description: 'Whether or not to report DV360 cost to CM360.' })
      .exactOptional(),
    dv360ToCmDataSharingEnabled: z
      .boolean()
      .meta({ description: 'Whether or not to include DV360 data in CM360 data transfer reports.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Settings for advertisers that use both Campaign Manager 360 (CM360) and third-party ad servers.',
  })

export type CmHybridConfig = z.infer<typeof CmHybridConfigSchema>

export const ThirdPartyOnlyConfigSchema = z
  .object({
    pixelOrderIdReportingEnabled: z
      .boolean()
      .meta({
        description:
          'Whether or not order ID reporting for pixels is enabled. This value cannot be changed once set to `true`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Settings for advertisers that use third-party ad servers only.' })

export type ThirdPartyOnlyConfig = z.infer<typeof ThirdPartyOnlyConfigSchema>

export const AdvertiserAdServerConfigSchema = z
  .object({
    cmHybridConfig: CmHybridConfigSchema.meta({
      description:
        'The configuration for advertisers that use both Campaign Manager 360 (CM360) and third-party ad servers.',
    }).exactOptional(),
    thirdPartyOnlyConfig: ThirdPartyOnlyConfigSchema.meta({
      description: 'The configuration for advertisers that use third-party ad servers only.',
    }).exactOptional(),
  })
  .meta({ description: 'Ad server related settings of an advertiser.' })

export type AdvertiserAdServerConfig = z.infer<typeof AdvertiserAdServerConfigSchema>

export const AdvertiserBillingConfigSchema = z
  .object({
    billingProfileId: z
      .string()
      .meta({
        description:
          "The ID of a billing profile assigned to the advertiser. This field will default to the default billing profile ID of the advertiser's parent partner if a value is not provided.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Billing related settings of an advertiser.' })

export type AdvertiserBillingConfig = z.infer<typeof AdvertiserBillingConfigSchema>

export const AdvertiserCreativeConfigSchema = z
  .object({
    dynamicCreativeEnabled: z
      .boolean()
      .meta({ description: 'Whether or not the advertiser is enabled for dynamic creatives.' })
      .exactOptional(),
    iasClientId: z
      .string()
      .meta({
        description:
          'An ID for configuring campaign monitoring provided by Integral Ad Service (IAS). The DV360 system will append an IAS "Campaign Monitor" tag containing this ID to the creative tag.',
      })
      .exactOptional(),
    obaComplianceDisabled: z
      .boolean()
      .meta({
        description:
          "Whether or not to use DV360's Online Behavioral Advertising (OBA) compliance. Warning: Changing OBA settings may cause the audit status of your creatives to be reset by some ad exchanges, making them ineligible to serve until they are re-approved.",
      })
      .exactOptional(),
    videoCreativeDataSharingAuthorized: z
      .boolean()
      .meta({
        description:
          "By setting this field to `true`, you, on behalf of your company, authorize Google to use video creatives associated with this Display & Video 360 advertiser to provide reporting and features related to the advertiser's television campaigns. Applicable only when the advertiser has a CM360 hybrid ad server configuration.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Creatives related settings of an advertiser.' })

export type AdvertiserCreativeConfig = z.infer<typeof AdvertiserCreativeConfigSchema>

export const SdfConfigSchema = z
  .object({
    adminEmail: z
      .string()
      .meta({
        description:
          'An administrator email address to which the SDF processing status reports will be sent.',
      })
      .exactOptional(),
    version: z
      .enum([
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
      ])
      .meta({ description: 'Required. The version of SDF being used.' })
      .exactOptional(),
  })
  .meta({ description: 'Structured Data File (SDF) related settings.' })

export type SdfConfig = z.infer<typeof SdfConfigSchema>

export const AdvertiserSdfConfigSchema = z
  .object({
    overridePartnerSdfConfig: z
      .boolean()
      .meta({
        description:
          'Whether or not this advertiser overrides the SDF configuration of its parent partner. By default, an advertiser inherits the SDF configuration from the parent partner. To override the partner configuration, set this field to `true` and provide the new configuration in sdfConfig.',
      })
      .exactOptional(),
    sdfConfig: SdfConfigSchema.meta({
      description:
        'The SDF configuration for the advertiser. * Required when overridePartnerSdfConfig is `true`. * Output only when overridePartnerSdfConfig is `false`.',
    }).exactOptional(),
  })
  .meta({ description: 'Structured Data Files (SDF) settings of an advertiser.' })

export type AdvertiserSdfConfig = z.infer<typeof AdvertiserSdfConfigSchema>

export const AdvertiserDataAccessConfigSchema = z
  .object({
    sdfConfig: AdvertiserSdfConfigSchema.meta({
      description:
        'Structured Data Files (SDF) settings for the advertiser. If not specified, the SDF settings of the parent partner are used.',
    }).exactOptional(),
  })
  .meta({ description: 'Settings that control how advertiser related data may be accessed.' })

export type AdvertiserDataAccessConfig = z.infer<typeof AdvertiserDataAccessConfigSchema>

export const AdvertiserGeneralConfigSchema = z
  .object({
    currencyCode: z
      .string()
      .meta({
        description:
          "Required. Immutable. Advertiser's currency in ISO 4217 format. Accepted codes and the currencies they represent are: Currency Code : Currency Name * `ARS` : Argentine Peso * `AUD` : Australian Dollar * `BRL` : Brazilian Real * `CAD` : Canadian Dollar * `CHF` : Swiss Franc * `CLP` : Chilean Peso * `CNY` : Chinese Yuan * `COP` : Colombian Peso * `CZK` : Czech Koruna * `DKK` : Danish Krone * `EGP` : Egyption Pound * `EUR` : Euro * `GBP` : British Pound * `HKD` : Hong Kong Dollar * `HUF` : Hungarian Forint * `IDR` : Indonesian Rupiah * `ILS` : Israeli Shekel * `INR` : Indian Rupee * `JPY` : Japanese Yen * `KRW` : South Korean Won * `MXN` : Mexican Pesos * `MYR` : Malaysian Ringgit * `NGN` : Nigerian Naira * `NOK` : Norwegian Krone * `NZD` : New Zealand Dollar * `PEN` : Peruvian Nuevo Sol * `PLN` : Polish Zloty * `RON` : New Romanian Leu * `RUB` : Russian Ruble * `SEK` : Swedish Krona * `TRY` : Turkish Lira * `TWD` : New Taiwan Dollar * `USD` : US Dollar * `ZAR` : South African Rand",
      })
      .exactOptional(),
    domainUrl: z
      .string()
      .meta({
        description:
          "Required. The domain URL of the advertiser's primary website. The system will send this information to publishers that require website URL to associate a campaign with an advertiser. Provide a URL with no path or query string, beginning with `http:` or `https:`. For example, http://www.example.com",
      })
      .exactOptional(),
    timeZone: z
      .string()
      .meta({
        description:
          "Output only. The standard TZ database name of the advertiser's time zone. For example, `America/New_York`. See more at: https://en.wikipedia.org/wiki/List_of_tz_database_time_zones For CM360 hybrid advertisers, the time zone is the same as that of the associated CM360 account; for third-party only advertisers, the time zone is the same as that of the parent partner.",
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'General settings of an advertiser.' })

export type AdvertiserGeneralConfig = z.infer<typeof AdvertiserGeneralConfigSchema>

export const IntegrationDetailsSchema = z
  .object({
    details: z
      .string()
      .meta({
        description:
          'Additional details of the entry in string format. Must be UTF-8 encoded with a length of no more than 1000 characters.',
      })
      .exactOptional(),
    integrationCode: z
      .string()
      .meta({
        description:
          'An external identifier to be associated with the entry. The integration code will show up together with the entry in many places in the system, for example, reporting. Must be UTF-8 encoded with a length of no more than 500 characters.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Integration details of an entry.' })

export type IntegrationDetails = z.infer<typeof IntegrationDetailsSchema>

export const AdvertiserTargetingConfigSchema = z
  .object({
    exemptTvFromViewabilityTargeting: z
      .boolean()
      .meta({
        description:
          'Whether or not connected TV devices are exempt from viewability targeting for all video line items under the advertiser.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Targeting settings related to ad serving of an advertiser.' })

export type AdvertiserTargetingConfig = z.infer<typeof AdvertiserTargetingConfigSchema>

export const AdvertiserSchema = z
  .object({
    adServerConfig: AdvertiserAdServerConfigSchema.meta({
      description: 'Required. Immutable. Ad server related settings of the advertiser.',
    }).exactOptional(),
    advertiserId: z
      .string()
      .meta({
        description: 'Output only. The unique ID of the advertiser. Assigned by the system.',
        readOnly: true,
      })
      .exactOptional(),
    billingConfig: AdvertiserBillingConfigSchema.meta({
      description: 'Billing related settings of the advertiser.',
    }).exactOptional(),
    creativeConfig: AdvertiserCreativeConfigSchema.meta({
      description: 'Required. Creative related settings of the advertiser.',
    }).exactOptional(),
    dataAccessConfig: AdvertiserDataAccessConfigSchema.meta({
      description: 'Settings that control how advertiser data may be accessed.',
    }).exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Required. The display name of the advertiser. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      })
      .exactOptional(),
    entityStatus: z
      .enum([
        'ENTITY_STATUS_UNSPECIFIED',
        'ENTITY_STATUS_ACTIVE',
        'ENTITY_STATUS_ARCHIVED',
        'ENTITY_STATUS_DRAFT',
        'ENTITY_STATUS_PAUSED',
        'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
      ])
      .meta({
        description:
          'Required. Controls whether or not insertion orders and line items of the advertiser can spend their budgets and bid on inventory. * Accepted values are `ENTITY_STATUS_ACTIVE`, `ENTITY_STATUS_PAUSED` and `ENTITY_STATUS_SCHEDULED_FOR_DELETION`. * If set to `ENTITY_STATUS_SCHEDULED_FOR_DELETION`, the advertiser will be deleted 30 days from when it was first scheduled for deletion.',
      })
      .exactOptional(),
    generalConfig: AdvertiserGeneralConfigSchema.meta({
      description: 'Required. General settings of the advertiser.',
    }).exactOptional(),
    integrationDetails: IntegrationDetailsSchema.meta({
      description:
        'Integration details of the advertiser. Only integrationCode is currently applicable to advertiser. Other fields of IntegrationDetails are not supported and will be ignored if provided.',
    }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. The resource name of the advertiser.', readOnly: true })
      .exactOptional(),
    partnerId: z
      .string()
      .meta({
        description:
          'Required. Immutable. The unique ID of the partner that the advertiser belongs to.',
      })
      .exactOptional(),
    prismaEnabled: z
      .boolean()
      .meta({
        description:
          'Whether integration with Mediaocean (Prisma) is enabled. By enabling this, you agree to the following: On behalf of my company, I authorize Mediaocean (Prisma) to send budget segment plans to Google, and I authorize Google to send corresponding reporting and invoices from DV360 to Mediaocean for the purposes of budget planning, billing, and reconciliation for this advertiser.',
      })
      .exactOptional(),
    servingConfig: AdvertiserTargetingConfigSchema.meta({
      description: 'Targeting settings related to ad serving of the advertiser.',
    }).exactOptional(),
    updateTime: z
      .string()
      .meta({
        description:
          'Output only. The timestamp when the advertiser was last updated. Assigned by the system.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A single advertiser in Display & Video 360 (DV360).' })

export type Advertiser = z.infer<typeof AdvertiserSchema>

export const AgeRangeAssignedTargetingOptionDetailsSchema = z
  .object({
    ageRange: z
      .enum([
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
      ])
      .meta({
        description:
          'The age range of an audience. We only support targeting a continuous age range of an audience. Thus, the age range represented in this field can be 1) targeted solely, or, 2) part of a larger continuous age range. The reach of a continuous age range targeting can be expanded by also targeting an audience of an unknown age. Output only in v1. Required in v2.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a targetable age range. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_AGE_RANGE`.',
  })

export type AgeRangeAssignedTargetingOptionDetails = z.infer<
  typeof AgeRangeAssignedTargetingOptionDetailsSchema
>

export const AgeRangeTargetingOptionDetailsSchema = z
  .object({
    ageRange: z
      .enum([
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
      ])
      .meta({ description: 'Output only. The age range of an audience.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a targetable age range. This will be populated in the age_range_details field when targeting_type is `TARGETING_TYPE_AGE_RANGE`.',
  })

export type AgeRangeTargetingOptionDetails = z.infer<typeof AgeRangeTargetingOptionDetailsSchema>

export const AppAssignedTargetingOptionDetailsSchema = z
  .object({
    appId: z
      .string()
      .meta({
        description:
          "Required. The ID of the app. Android's Play store app uses bundle ID, for example `com.google.android.gm`. Apple's App store app ID uses 9 digit string, for example `422689480`.",
      })
      .exactOptional(),
    appPlatform: z
      .enum([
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
      ])
      .meta({
        description:
          'Indicates the platform of the targeted app. If this field is not specified, the app platform will be assumed to be mobile (i.e., Android or iOS), and we will derive the appropriate mobile platform from the app ID.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Output only. The display name of the app.', readOnly: true })
      .exactOptional(),
    negative: z
      .boolean()
      .meta({ description: 'Indicates if this option is being negatively targeted.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Details for assigned app targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_APP`.',
  })

export type AppAssignedTargetingOptionDetails = z.infer<
  typeof AppAssignedTargetingOptionDetailsSchema
>

export const AppCategoryAssignedTargetingOptionDetailsSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'Output only. The display name of the app category.', readOnly: true })
      .exactOptional(),
    negative: z
      .boolean()
      .meta({ description: 'Indicates if this option is being negatively targeted.' })
      .exactOptional(),
    targetingOptionId: z
      .string()
      .meta({
        description:
          'Required. The targeting_option_id field when targeting_type is `TARGETING_TYPE_APP_CATEGORY`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Details for assigned app category targeting option. This will be populated in the app_category_details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_APP_CATEGORY`.',
  })

export type AppCategoryAssignedTargetingOptionDetails = z.infer<
  typeof AppCategoryAssignedTargetingOptionDetailsSchema
>

export const AppCategoryTargetingOptionDetailsSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'Output only. The name of the app collection.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a targetable collection of apps. A collection lets you target dynamic groups of related apps that are maintained by the platform, for example `All Apps/Google Play/Games`. This will be populated in the app_category_details field when targeting_type is `TARGETING_TYPE_APP_CATEGORY`.',
  })

export type AppCategoryTargetingOptionDetails = z.infer<
  typeof AppCategoryTargetingOptionDetailsSchema
>

export const AssetSchema = z
  .object({
    content: z
      .string()
      .meta({
        description: 'The asset content. For uploaded assets, the content is the serving path.',
      })
      .exactOptional(),
    mediaId: z
      .string()
      .meta({
        description:
          'Media ID of the uploaded asset. This is a unique identifier for the asset. This ID can be passed to other API calls, e.g. CreateCreative to associate the asset with a creative. The Media ID space updated on **April 5, 2023**. Update media IDs cached before **April 5, 2023** by retrieving the new media ID from associated creative resources or re-uploading the asset.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A single asset.' })

export type Asset = z.infer<typeof AssetSchema>

export const AssetAssociationSchema = z
  .object({
    asset: AssetSchema.meta({ description: 'The associated asset.' }).exactOptional(),
    role: z
      .enum([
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
      ])
      .meta({ description: 'The role of this asset for the creative.' })
      .exactOptional(),
  })
  .meta({ description: 'Asset association for the creative.' })

export type AssetAssociation = z.infer<typeof AssetAssociationSchema>

export const AssignedInventorySourceSchema = z
  .object({
    assignedInventorySourceId: z
      .string()
      .meta({
        description:
          'Output only. The unique ID of the assigned inventory source. The ID is only unique within a given inventory source group. It may be reused in other contexts.',
        readOnly: true,
      })
      .exactOptional(),
    inventorySourceId: z
      .string()
      .meta({ description: 'Required. The ID of the inventory source entity being targeted.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Output only. The resource name of the assigned inventory source.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An assignment between a targetable inventory source and an inventory source group.',
  })

export type AssignedInventorySource = z.infer<typeof AssignedInventorySourceSchema>

export const AssignedLocationSchema = z
  .object({
    assignedLocationId: z
      .string()
      .meta({
        description:
          'Output only. The unique ID of the assigned location. The ID is only unique within a location list. It may be reused in other contexts.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Output only. The resource name of the assigned location.',
        readOnly: true,
      })
      .exactOptional(),
    targetingOptionId: z
      .string()
      .meta({
        description:
          'Required. The ID of the targeting option assigned to the location list. Must be of type TARGETING_TYPE_GEO_REGION.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An assignment between a location list and a relevant targeting option. Currently, geo region targeting options are the only supported option for assignment.',
  })

export type AssignedLocation = z.infer<typeof AssignedLocationSchema>

export const FirstAndThirdPartyAudienceTargetingSettingSchema = z
  .object({
    firstAndThirdPartyAudienceId: z
      .string()
      .meta({
        description:
          'Required. First and third party audience id of the first and third party audience targeting setting. This id is first_and_third_party_audience_id.',
      })
      .exactOptional(),
    recency: z
      .enum([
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
      ])
      .meta({
        description:
          'The recency of the first and third party audience targeting setting. Only applicable to first party audiences, otherwise will be ignored. For more info, refer to https://support.google.com/displayvideo/answer/2949947#recency When unspecified, no recency limit will be used.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Details of first and third party audience targeting setting.' })

export type FirstAndThirdPartyAudienceTargetingSetting = z.infer<
  typeof FirstAndThirdPartyAudienceTargetingSettingSchema
>

export const FirstAndThirdPartyAudienceGroupSchema = z
  .object({
    settings: z
      .array(FirstAndThirdPartyAudienceTargetingSettingSchema)
      .meta({
        description:
          'Required. All first and third party audience targeting settings in first and third party audience group. Repeated settings with same id are not allowed.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Details of first and third party audience group. All first and third party audience targeting settings are logically ‘OR’ of each other.',
  })

export type FirstAndThirdPartyAudienceGroup = z.infer<typeof FirstAndThirdPartyAudienceGroupSchema>

export const GoogleAudienceTargetingSettingSchema = z
  .object({
    googleAudienceId: z
      .string()
      .meta({
        description:
          'Required. Google audience id of the Google audience targeting setting. This id is google_audience_id.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Details of Google audience targeting setting.' })

export type GoogleAudienceTargetingSetting = z.infer<typeof GoogleAudienceTargetingSettingSchema>

export const GoogleAudienceGroupSchema = z
  .object({
    settings: z
      .array(GoogleAudienceTargetingSettingSchema)
      .meta({
        description:
          'Required. All Google audience targeting settings in Google audience group. Repeated settings with same id will be ignored.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Details of Google audience group. All Google audience targeting settings are logically ‘OR’ of each other.',
  })

export type GoogleAudienceGroup = z.infer<typeof GoogleAudienceGroupSchema>

export const CombinedAudienceTargetingSettingSchema = z
  .object({
    combinedAudienceId: z
      .string()
      .meta({
        description:
          'Required. Combined audience id of combined audience targeting setting. This id is combined_audience_id.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Details of combined audience targeting setting.' })

export type CombinedAudienceTargetingSetting = z.infer<
  typeof CombinedAudienceTargetingSettingSchema
>

export const CombinedAudienceGroupSchema = z
  .object({
    settings: z
      .array(CombinedAudienceTargetingSettingSchema)
      .meta({
        description:
          'Required. All combined audience targeting settings in combined audience group. Repeated settings with same id will be ignored. The number of combined audience settings should be no more than five, error will be thrown otherwise.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Details of combined audience group. All combined audience targeting settings are logically ‘OR’ of each other.',
  })

export type CombinedAudienceGroup = z.infer<typeof CombinedAudienceGroupSchema>

export const CustomListTargetingSettingSchema = z
  .object({
    customListId: z
      .string()
      .meta({
        description:
          'Required. Custom id of custom list targeting setting. This id is custom_list_id.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Details of custom list targeting setting.' })

export type CustomListTargetingSetting = z.infer<typeof CustomListTargetingSettingSchema>

export const CustomListGroupSchema = z
  .object({
    settings: z
      .array(CustomListTargetingSettingSchema)
      .meta({
        description:
          'Required. All custom list targeting settings in custom list group. Repeated settings with same id will be ignored.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Details of custom list group. All custom list targeting settings are logically ‘OR’ of each other.',
  })

export type CustomListGroup = z.infer<typeof CustomListGroupSchema>

export const AudienceGroupAssignedTargetingOptionDetailsSchema = z
  .object({
    excludedFirstAndThirdPartyAudienceGroup: FirstAndThirdPartyAudienceGroupSchema.meta({
      description:
        'The first and third party audience ids and recencies of the excluded first and third party audience group. Used for negative targeting. The COMPLEMENT of the UNION of this group and other excluded audience groups is used as an INTERSECTION to any positive audience targeting. All items are logically ‘OR’ of each other.',
    }).exactOptional(),
    excludedGoogleAudienceGroup: GoogleAudienceGroupSchema.meta({
      description:
        'The Google audience ids of the excluded Google audience group. Used for negative targeting. The COMPLEMENT of the UNION of this group and other excluded audience groups is used as an INTERSECTION to any positive audience targeting. Only contains Affinity, In-market and Installed-apps type Google audiences. All items are logically ‘OR’ of each other.',
    }).exactOptional(),
    includedCombinedAudienceGroup: CombinedAudienceGroupSchema.meta({
      description:
        'The combined audience ids of the included combined audience group. Contains combined audience ids only.',
    }).exactOptional(),
    includedCustomListGroup: CustomListGroupSchema.meta({
      description:
        'The custom list ids of the included custom list group. Contains custom list ids only.',
    }).exactOptional(),
    includedFirstAndThirdPartyAudienceGroups: z
      .array(FirstAndThirdPartyAudienceGroupSchema)
      .meta({
        description:
          "The first and third party audience ids and recencies of included first and third party audience groups. Each first and third party audience group contains first and third party audience ids only. The relation between each first and third party audience group is INTERSECTION, and the result is UNION'ed with other audience groups. Repeated groups with same settings will be ignored.",
      })
      .exactOptional(),
    includedGoogleAudienceGroup: GoogleAudienceGroupSchema.meta({
      description:
        'The Google audience ids of the included Google audience group. Contains Google audience ids only.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Assigned audience group targeting option details. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_AUDIENCE_GROUP`. The relation between each group is UNION, except for excluded_first_and_third_party_audience_group and excluded_google_audience_group, of which COMPLEMENT is used as an INTERSECTION with other groups.',
  })

export type AudienceGroupAssignedTargetingOptionDetails = z.infer<
  typeof AudienceGroupAssignedTargetingOptionDetailsSchema
>

export const AudioContentTypeAssignedTargetingOptionDetailsSchema = z
  .object({
    audioContentType: z
      .enum([
        'AUDIO_CONTENT_TYPE_UNSPECIFIED',
        'AUDIO_CONTENT_TYPE_UNKNOWN',
        'AUDIO_CONTENT_TYPE_MUSIC',
        'AUDIO_CONTENT_TYPE_BROADCAST',
        'AUDIO_CONTENT_TYPE_PODCAST',
      ])
      .meta({ description: 'The audio content type. Output only in v1. Required in v2.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Details for audio content type assigned targeting option. This will be populated in the audio_content_type_details field when targeting_type is `TARGETING_TYPE_AUDIO_CONTENT_TYPE`. Explicitly targeting all options is not supported. Remove all audio content type targeting options to achieve this effect.',
  })

export type AudioContentTypeAssignedTargetingOptionDetails = z.infer<
  typeof AudioContentTypeAssignedTargetingOptionDetailsSchema
>

export const AuthorizedSellerStatusAssignedTargetingOptionDetailsSchema = z
  .object({
    authorizedSellerStatus: z
      .enum([
        'AUTHORIZED_SELLER_STATUS_UNSPECIFIED',
        'AUTHORIZED_SELLER_STATUS_AUTHORIZED_DIRECT_SELLERS_ONLY',
        'AUTHORIZED_SELLER_STATUS_AUTHORIZED_AND_NON_PARTICIPATING_PUBLISHERS',
      ])
      .meta({ description: 'Output only. The authorized seller status to target.', readOnly: true })
      .exactOptional(),
    targetingOptionId: z
      .string()
      .meta({
        description:
          'Required. The targeting_option_id of a TargetingOption of type `TARGETING_TYPE_AUTHORIZED_SELLER_STATUS`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents an assigned authorized seller status. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_AUTHORIZED_SELLER_STATUS`.',
  })

export type AuthorizedSellerStatusAssignedTargetingOptionDetails = z.infer<
  typeof AuthorizedSellerStatusAssignedTargetingOptionDetailsSchema
>

export const BrowserAssignedTargetingOptionDetailsSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'Output only. The display name of the browser.', readOnly: true })
      .exactOptional(),
    negative: z
      .boolean()
      .meta({
        description:
          'Indicates if this option is being negatively targeted. All assigned browser targeting options on the same resource must have the same value for this field.',
      })
      .exactOptional(),
    targetingOptionId: z
      .string()
      .meta({
        description:
          'Required. The targeting_option_id of a TargetingOption of type `TARGETING_TYPE_BROWSER`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Details for assigned browser targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_BROWSER`.',
  })

export type BrowserAssignedTargetingOptionDetails = z.infer<
  typeof BrowserAssignedTargetingOptionDetailsSchema
>

export const BusinessChainAssignedTargetingOptionDetailsSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description: 'Output only. The display name of a business chain, e.g. "KFC", "Chase Bank".',
        readOnly: true,
      })
      .exactOptional(),
    proximityRadiusAmount: z
      .number()
      .meta({
        description:
          'Required. The radius of the area around the business chain that will be targeted. The units of the radius are specified by proximity_radius_unit. Must be 1 to 800 if unit is `DISTANCE_UNIT_KILOMETERS` and 1 to 500 if unit is `DISTANCE_UNIT_MILES`. The minimum increment for both cases is 0.1. Inputs will be rounded to the nearest acceptable value if it is too granular, e.g. 15.57 will become 15.6.',
      })
      .exactOptional(),
    proximityRadiusUnit: z
      .enum(['DISTANCE_UNIT_UNSPECIFIED', 'DISTANCE_UNIT_MILES', 'DISTANCE_UNIT_KILOMETERS'])
      .meta({
        description: 'Required. The unit of distance by which the targeting radius is measured.',
      })
      .exactOptional(),
    targetingOptionId: z
      .string()
      .meta({
        description:
          'Required. The targeting_option_id of a TargetingOption of type `TARGETING_TYPE_BUSINESS_CHAIN`. Accepted business chain targeting option IDs can be retrieved using SearchTargetingOptions.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Details for assigned Business chain targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_BUSINESS_CHAIN`.',
  })

export type BusinessChainAssignedTargetingOptionDetails = z.infer<
  typeof BusinessChainAssignedTargetingOptionDetailsSchema
>

export const CarrierAndIspAssignedTargetingOptionDetailsSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'Output only. The display name of the carrier or ISP.', readOnly: true })
      .exactOptional(),
    negative: z
      .boolean()
      .meta({
        description:
          'Indicates if this option is being negatively targeted. All assigned carrier and ISP targeting options on the same resource must have the same value for this field.',
      })
      .exactOptional(),
    targetingOptionId: z
      .string()
      .meta({
        description:
          'Required. The targeting_option_id of a TargetingOption of type `TARGETING_TYPE_CARRIER_AND_ISP`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Details for assigned carrier and ISP targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_CARRIER_AND_ISP`.',
  })

export type CarrierAndIspAssignedTargetingOptionDetails = z.infer<
  typeof CarrierAndIspAssignedTargetingOptionDetailsSchema
>

export const CategoryAssignedTargetingOptionDetailsSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'Output only. The display name of the category.', readOnly: true })
      .exactOptional(),
    negative: z
      .boolean()
      .meta({ description: 'Indicates if this option is being negatively targeted.' })
      .exactOptional(),
    targetingOptionId: z
      .string()
      .meta({
        description:
          'Required. The targeting_option_id field when targeting_type is `TARGETING_TYPE_CATEGORY`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Assigned category targeting option details. This will be populated in the category_details field when targeting_type is `TARGETING_TYPE_CATEGORY`.',
  })

export type CategoryAssignedTargetingOptionDetails = z.infer<
  typeof CategoryAssignedTargetingOptionDetailsSchema
>

export const ChannelAssignedTargetingOptionDetailsSchema = z
  .object({
    channelId: z
      .string()
      .meta({
        description:
          'Required. ID of the channel. Should refer to the channel ID field on a [Partner-owned channel](partners.channels#Channel.FIELDS.channel_id) or [advertiser-owned channel](advertisers.channels#Channel.FIELDS.channel_id) resource.',
      })
      .exactOptional(),
    negative: z
      .boolean()
      .meta({
        description:
          'Indicates if this option is being negatively targeted. For advertiser level assigned targeting option, this field must be true.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Details for assigned channel targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_CHANNEL`.',
  })

export type ChannelAssignedTargetingOptionDetails = z.infer<
  typeof ChannelAssignedTargetingOptionDetailsSchema
>

export const ContentDurationAssignedTargetingOptionDetailsSchema = z
  .object({
    contentDuration: z
      .enum([
        'CONTENT_DURATION_UNSPECIFIED',
        'CONTENT_DURATION_UNKNOWN',
        'CONTENT_DURATION_0_TO_1_MIN',
        'CONTENT_DURATION_1_TO_5_MIN',
        'CONTENT_DURATION_5_TO_15_MIN',
        'CONTENT_DURATION_15_TO_30_MIN',
        'CONTENT_DURATION_30_TO_60_MIN',
        'CONTENT_DURATION_OVER_60_MIN',
      ])
      .meta({ description: 'Output only. The content duration.', readOnly: true })
      .exactOptional(),
    targetingOptionId: z
      .string()
      .meta({
        description:
          'Required. The targeting_option_id field when targeting_type is `TARGETING_TYPE_CONTENT_DURATION`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Details for content duration assigned targeting option. This will be populated in the content_duration_details field when targeting_type is `TARGETING_TYPE_CONTENT_DURATION`. Explicitly targeting all options is not supported. Remove all content duration targeting options to achieve this effect.',
  })

export type ContentDurationAssignedTargetingOptionDetails = z.infer<
  typeof ContentDurationAssignedTargetingOptionDetailsSchema
>

export const ContentGenreAssignedTargetingOptionDetailsSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'Output only. The display name of the content genre.', readOnly: true })
      .exactOptional(),
    negative: z
      .boolean()
      .meta({ description: 'Indicates if this option is being negatively targeted.' })
      .exactOptional(),
    targetingOptionId: z
      .string()
      .meta({
        description:
          'Required. The targeting_option_id field when targeting_type is `TARGETING_TYPE_CONTENT_GENRE`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Details for content genre assigned targeting option. This will be populated in the content_genre_details field when targeting_type is `TARGETING_TYPE_CONTENT_GENRE`. Explicitly targeting all options is not supported. Remove all content genre targeting options to achieve this effect.',
  })

export type ContentGenreAssignedTargetingOptionDetails = z.infer<
  typeof ContentGenreAssignedTargetingOptionDetailsSchema
>

export const ContentInstreamPositionAssignedTargetingOptionDetailsSchema = z
  .object({
    adType: z
      .enum(['AD_TYPE_UNSPECIFIED', 'AD_TYPE_DISPLAY', 'AD_TYPE_VIDEO', 'AD_TYPE_AUDIO'])
      .meta({
        description:
          'Output only. The ad type to target. Only applicable to insertion order targeting and new line items supporting the specified ad type will inherit this targeting option by default. Possible values are: * `AD_TYPE_VIDEO`, the setting will be inherited by new line item when line_item_type is `LINE_ITEM_TYPE_VIDEO_DEFAULT`. * `AD_TYPE_AUDIO`, the setting will be inherited by new line item when line_item_type is `LINE_ITEM_TYPE_AUDIO_DEFAULT`.',
        readOnly: true,
      })
      .exactOptional(),
    contentInstreamPosition: z
      .enum([
        'CONTENT_INSTREAM_POSITION_UNSPECIFIED',
        'CONTENT_INSTREAM_POSITION_PRE_ROLL',
        'CONTENT_INSTREAM_POSITION_MID_ROLL',
        'CONTENT_INSTREAM_POSITION_POST_ROLL',
        'CONTENT_INSTREAM_POSITION_UNKNOWN',
      ])
      .meta({
        description:
          'The content instream position for video or audio ads. Output only in v1. Required in v2.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Assigned content instream position targeting option details. This will be populated in the content_instream_position_details field when targeting_type is `TARGETING_TYPE_CONTENT_INSTREAM_POSITION`.',
  })

export type ContentInstreamPositionAssignedTargetingOptionDetails = z.infer<
  typeof ContentInstreamPositionAssignedTargetingOptionDetailsSchema
>

export const ContentOutstreamPositionAssignedTargetingOptionDetailsSchema = z
  .object({
    adType: z
      .enum(['AD_TYPE_UNSPECIFIED', 'AD_TYPE_DISPLAY', 'AD_TYPE_VIDEO', 'AD_TYPE_AUDIO'])
      .meta({
        description:
          'Output only. The ad type to target. Only applicable to insertion order targeting and new line items supporting the specified ad type will inherit this targeting option by default. Possible values are: * `AD_TYPE_DISPLAY`, the setting will be inherited by new line item when line_item_type is `LINE_ITEM_TYPE_DISPLAY_DEFAULT`. * `AD_TYPE_VIDEO`, the setting will be inherited by new line item when line_item_type is `LINE_ITEM_TYPE_VIDEO_DEFAULT`.',
        readOnly: true,
      })
      .exactOptional(),
    contentOutstreamPosition: z
      .enum([
        'CONTENT_OUTSTREAM_POSITION_UNSPECIFIED',
        'CONTENT_OUTSTREAM_POSITION_UNKNOWN',
        'CONTENT_OUTSTREAM_POSITION_IN_ARTICLE',
        'CONTENT_OUTSTREAM_POSITION_IN_BANNER',
        'CONTENT_OUTSTREAM_POSITION_IN_FEED',
        'CONTENT_OUTSTREAM_POSITION_INTERSTITIAL',
      ])
      .meta({ description: 'The content outstream position. Output only in v1. Required in v2.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Assigned content outstream position targeting option details. This will be populated in the content_outstream_position_details field when targeting_type is `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION`.',
  })

export type ContentOutstreamPositionAssignedTargetingOptionDetails = z.infer<
  typeof ContentOutstreamPositionAssignedTargetingOptionDetailsSchema
>

export const ContentStreamTypeAssignedTargetingOptionDetailsSchema = z
  .object({
    contentStreamType: z
      .enum(['CONTENT_STREAM_TYPE_UNSPECIFIED', 'CONTENT_LIVE_STREAM', 'CONTENT_ON_DEMAND'])
      .meta({ description: 'Output only. The content stream type.', readOnly: true })
      .exactOptional(),
    targetingOptionId: z
      .string()
      .meta({
        description:
          'Required. The targeting_option_id field when targeting_type is `TARGETING_TYPE_CONTENT_STREAM_TYPE`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Details for content stream type assigned targeting option. This will be populated in the content_stream_type_details field when targeting_type is `TARGETING_TYPE_CONTENT_STREAM_TYPE`. Explicitly targeting all options is not supported. Remove all content stream type targeting options to achieve this effect.',
  })

export type ContentStreamTypeAssignedTargetingOptionDetails = z.infer<
  typeof ContentStreamTypeAssignedTargetingOptionDetailsSchema
>

export const DayAndTimeAssignedTargetingOptionDetailsSchema = z
  .object({
    dayOfWeek: z
      .enum([
        'DAY_OF_WEEK_UNSPECIFIED',
        'MONDAY',
        'TUESDAY',
        'WEDNESDAY',
        'THURSDAY',
        'FRIDAY',
        'SATURDAY',
        'SUNDAY',
      ])
      .meta({
        description: 'Required. The day of the week for this day and time targeting setting.',
      })
      .exactOptional(),
    endHour: z
      .int32()
      .meta({
        description:
          'Required. The end hour for day and time targeting. Must be between 1 (1 hour after start of day) and 24 (end of day).',
      })
      .exactOptional(),
    startHour: z
      .int32()
      .meta({
        description:
          'Required. The start hour for day and time targeting. Must be between 0 (start of day) and 23 (1 hour before end of day).',
      })
      .exactOptional(),
    timeZoneResolution: z
      .enum([
        'TIME_ZONE_RESOLUTION_UNSPECIFIED',
        'TIME_ZONE_RESOLUTION_END_USER',
        'TIME_ZONE_RESOLUTION_ADVERTISER',
      ])
      .meta({
        description:
          'Required. The mechanism used to determine which timezone to use for this day and time targeting setting.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Representation of a segment of time defined on a specific day of the week and with a start and end time. The time represented by `start_hour` must be before the time represented by `end_hour`.',
  })

export type DayAndTimeAssignedTargetingOptionDetails = z.infer<
  typeof DayAndTimeAssignedTargetingOptionDetailsSchema
>

export const DeviceMakeModelAssignedTargetingOptionDetailsSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description: 'Output only. The display name of the device make and model.',
        readOnly: true,
      })
      .exactOptional(),
    negative: z
      .boolean()
      .meta({ description: 'Indicates if this option is being negatively targeted.' })
      .exactOptional(),
    targetingOptionId: z
      .string()
      .meta({
        description:
          'Required. The targeting_option_id field when targeting_type is `TARGETING_TYPE_DEVICE_MAKE_MODEL`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Assigned device make and model targeting option details. This will be populated in the device_make_model_details field when targeting_type is `TARGETING_TYPE_DEVICE_MAKE_MODEL`.',
  })

export type DeviceMakeModelAssignedTargetingOptionDetails = z.infer<
  typeof DeviceMakeModelAssignedTargetingOptionDetailsSchema
>

export const DeviceTypeAssignedTargetingOptionDetailsSchema = z
  .object({
    deviceType: z
      .enum([
        'DEVICE_TYPE_UNSPECIFIED',
        'DEVICE_TYPE_COMPUTER',
        'DEVICE_TYPE_CONNECTED_TV',
        'DEVICE_TYPE_SMART_PHONE',
        'DEVICE_TYPE_TABLET',
      ])
      .meta({
        description: 'The display name of the device type. Output only in v1. Required in v2.',
      })
      .exactOptional(),
    youtubeAndPartnersBidMultiplier: z
      .number()
      .meta({
        description:
          'Output only. Bid multiplier allows you to show your ads more or less frequently based on the device type. It will apply a multiplier on the original bid price. When this field is 0, it indicates this field is not applicable instead of multiplying 0 on the original bid price. For example, if the bid price without multiplier is $10.0 and the multiplier is 1.5 for Tablet, the resulting bid price for Tablet will be $15.0. Only applicable to YouTube and Partners line items.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Targeting details for device type. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_DEVICE_TYPE`.',
  })

export type DeviceTypeAssignedTargetingOptionDetails = z.infer<
  typeof DeviceTypeAssignedTargetingOptionDetailsSchema
>

export const DigitalContentLabelAssignedTargetingOptionDetailsSchema = z
  .object({
    excludedContentRatingTier: z
      .enum([
        'CONTENT_RATING_TIER_UNSPECIFIED',
        'CONTENT_RATING_TIER_UNRATED',
        'CONTENT_RATING_TIER_GENERAL',
        'CONTENT_RATING_TIER_PARENTAL_GUIDANCE',
        'CONTENT_RATING_TIER_TEENS',
        'CONTENT_RATING_TIER_MATURE',
        'CONTENT_RATING_TIER_FAMILIES',
      ])
      .meta({
        description:
          'Required. The display name of the digital content label rating tier to be EXCLUDED.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Targeting details for digital content label. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION`.',
  })

export type DigitalContentLabelAssignedTargetingOptionDetails = z.infer<
  typeof DigitalContentLabelAssignedTargetingOptionDetailsSchema
>

export const EnvironmentAssignedTargetingOptionDetailsSchema = z
  .object({
    environment: z
      .enum([
        'ENVIRONMENT_UNSPECIFIED',
        'ENVIRONMENT_WEB_OPTIMIZED',
        'ENVIRONMENT_WEB_NOT_OPTIMIZED',
        'ENVIRONMENT_APP',
      ])
      .meta({ description: 'The serving environment. Output only in v1. Required in v2.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Assigned environment targeting option details. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_ENVIRONMENT`.',
  })

export type EnvironmentAssignedTargetingOptionDetails = z.infer<
  typeof EnvironmentAssignedTargetingOptionDetailsSchema
>

export const ExchangeAssignedTargetingOptionDetailsSchema = z
  .object({
    exchange: z
      .enum([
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
      ])
      .meta({ description: 'Required. The enum value for the exchange.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Details for assigned exchange targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_EXCHANGE`.',
  })

export type ExchangeAssignedTargetingOptionDetails = z.infer<
  typeof ExchangeAssignedTargetingOptionDetailsSchema
>

export const GenderAssignedTargetingOptionDetailsSchema = z
  .object({
    gender: z
      .enum(['GENDER_UNSPECIFIED', 'GENDER_MALE', 'GENDER_FEMALE', 'GENDER_UNKNOWN'])
      .meta({ description: 'The gender of the audience. Output only in v1. Required in v2.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Details for assigned gender targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_GENDER`.',
  })

export type GenderAssignedTargetingOptionDetails = z.infer<
  typeof GenderAssignedTargetingOptionDetailsSchema
>

export const GeoRegionAssignedTargetingOptionDetailsSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          'Output only. The display name of the geographic region (e.g., "Ontario, Canada").',
        readOnly: true,
      })
      .exactOptional(),
    geoRegionType: z
      .enum([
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
      ])
      .meta({
        description: 'Output only. The type of geographic region targeting.',
        readOnly: true,
      })
      .exactOptional(),
    negative: z
      .boolean()
      .meta({ description: 'Indicates if this option is being negatively targeted.' })
      .exactOptional(),
    targetingOptionId: z
      .string()
      .meta({
        description:
          'Required. The targeting_option_id of a TargetingOption of type `TARGETING_TYPE_GEO_REGION`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Details for assigned geographic region targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_GEO_REGION`.',
  })

export type GeoRegionAssignedTargetingOptionDetails = z.infer<
  typeof GeoRegionAssignedTargetingOptionDetailsSchema
>

export const HouseholdIncomeAssignedTargetingOptionDetailsSchema = z
  .object({
    householdIncome: z
      .enum([
        'HOUSEHOLD_INCOME_UNSPECIFIED',
        'HOUSEHOLD_INCOME_UNKNOWN',
        'HOUSEHOLD_INCOME_LOWER_50_PERCENT',
        'HOUSEHOLD_INCOME_TOP_41_TO_50_PERCENT',
        'HOUSEHOLD_INCOME_TOP_31_TO_40_PERCENT',
        'HOUSEHOLD_INCOME_TOP_21_TO_30_PERCENT',
        'HOUSEHOLD_INCOME_TOP_11_TO_20_PERCENT',
        'HOUSEHOLD_INCOME_TOP_10_PERCENT',
      ])
      .meta({
        description: 'The household income of the audience. Output only in v1. Required in v2.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Details for assigned household income targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_HOUSEHOLD_INCOME`.',
  })

export type HouseholdIncomeAssignedTargetingOptionDetails = z.infer<
  typeof HouseholdIncomeAssignedTargetingOptionDetailsSchema
>

export const InventorySourceAssignedTargetingOptionDetailsSchema = z
  .object({
    inventorySourceId: z
      .string()
      .meta({
        description:
          'Required. ID of the inventory source. Should refer to the inventory_source_id field of an InventorySource resource.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Targeting details for inventory source. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_INVENTORY_SOURCE`.',
  })

export type InventorySourceAssignedTargetingOptionDetails = z.infer<
  typeof InventorySourceAssignedTargetingOptionDetailsSchema
>

export const InventorySourceGroupAssignedTargetingOptionDetailsSchema = z
  .object({
    inventorySourceGroupId: z
      .string()
      .meta({
        description:
          'Required. ID of the inventory source group. Should refer to the inventory_source_group_id field of an InventorySourceGroup resource.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Targeting details for inventory source group. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_INVENTORY_SOURCE_GROUP`.',
  })

export type InventorySourceGroupAssignedTargetingOptionDetails = z.infer<
  typeof InventorySourceGroupAssignedTargetingOptionDetailsSchema
>

export const KeywordAssignedTargetingOptionDetailsSchema = z
  .object({
    keyword: z
      .string()
      .meta({
        description:
          'Required. The keyword, for example `car insurance`. Positive keyword cannot be offensive word. Must be UTF-8 encoded with a maximum size of 255 bytes. Maximum number of characters is 80. Maximum number of words is 10.',
      })
      .exactOptional(),
    negative: z
      .boolean()
      .meta({ description: 'Indicates if this option is being negatively targeted.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Details for assigned keyword targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_KEYWORD`.',
  })

export type KeywordAssignedTargetingOptionDetails = z.infer<
  typeof KeywordAssignedTargetingOptionDetailsSchema
>

export const LanguageAssignedTargetingOptionDetailsSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description: 'Output only. The display name of the language (e.g., "French").',
        readOnly: true,
      })
      .exactOptional(),
    negative: z
      .boolean()
      .meta({
        description:
          'Indicates if this option is being negatively targeted. All assigned language targeting options on the same resource must have the same value for this field.',
      })
      .exactOptional(),
    targetingOptionId: z
      .string()
      .meta({
        description:
          'Required. The targeting_option_id of a TargetingOption of type `TARGETING_TYPE_LANGUAGE`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Details for assigned language targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_LANGUAGE`.',
  })

export type LanguageAssignedTargetingOptionDetails = z.infer<
  typeof LanguageAssignedTargetingOptionDetailsSchema
>

export const NativeContentPositionAssignedTargetingOptionDetailsSchema = z
  .object({
    contentPosition: z
      .enum([
        'NATIVE_CONTENT_POSITION_UNSPECIFIED',
        'NATIVE_CONTENT_POSITION_UNKNOWN',
        'NATIVE_CONTENT_POSITION_IN_ARTICLE',
        'NATIVE_CONTENT_POSITION_IN_FEED',
        'NATIVE_CONTENT_POSITION_PERIPHERAL',
        'NATIVE_CONTENT_POSITION_RECOMMENDATION',
      ])
      .meta({ description: 'The content position. Output only in v1. Required in v2.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Details for native content position assigned targeting option. This will be populated in the native_content_position_details field when targeting_type is `TARGETING_TYPE_NATIVE_CONTENT_POSITION`. Explicitly targeting all options is not supported. Remove all native content position targeting options to achieve this effect.',
  })

export type NativeContentPositionAssignedTargetingOptionDetails = z.infer<
  typeof NativeContentPositionAssignedTargetingOptionDetailsSchema
>

export const NegativeKeywordListAssignedTargetingOptionDetailsSchema = z
  .object({
    negativeKeywordListId: z
      .string()
      .meta({
        description:
          'Required. ID of the negative keyword list. Should refer to the negative_keyword_list_id field of a NegativeKeywordList resource.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Targeting details for negative keyword list. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_NEGATIVE_KEYWORD_LIST`.',
  })

export type NegativeKeywordListAssignedTargetingOptionDetails = z.infer<
  typeof NegativeKeywordListAssignedTargetingOptionDetailsSchema
>

export const OmidAssignedTargetingOptionDetailsSchema = z
  .object({
    omid: z
      .enum(['OMID_UNSPECIFIED', 'OMID_FOR_MOBILE_DISPLAY_ADS'])
      .meta({
        description:
          'The type of Open Measurement enabled inventory. Output only in v1. Required in v2.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a targetable Open Measurement enabled inventory type. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_OMID`.',
  })

export type OmidAssignedTargetingOptionDetails = z.infer<
  typeof OmidAssignedTargetingOptionDetailsSchema
>

export const OnScreenPositionAssignedTargetingOptionDetailsSchema = z
  .object({
    adType: z
      .enum(['AD_TYPE_UNSPECIFIED', 'AD_TYPE_DISPLAY', 'AD_TYPE_VIDEO', 'AD_TYPE_AUDIO'])
      .meta({
        description:
          'Output only. The ad type to target. Only applicable to insertion order targeting and new line items supporting the specified ad type will inherit this targeting option by default. Possible values are: * `AD_TYPE_DISPLAY`, the setting will be inherited by new line item when line_item_type is `LINE_ITEM_TYPE_DISPLAY_DEFAULT`. * `AD_TYPE_VIDEO`, the setting will be inherited by new line item when line_item_type is `LINE_ITEM_TYPE_VIDEO_DEFAULT`.',
        readOnly: true,
      })
      .exactOptional(),
    onScreenPosition: z
      .enum([
        'ON_SCREEN_POSITION_UNSPECIFIED',
        'ON_SCREEN_POSITION_UNKNOWN',
        'ON_SCREEN_POSITION_ABOVE_THE_FOLD',
        'ON_SCREEN_POSITION_BELOW_THE_FOLD',
      ])
      .meta({ description: 'Output only. The on screen position.', readOnly: true })
      .exactOptional(),
    targetingOptionId: z
      .string()
      .meta({
        description:
          'Required. The targeting_option_id field when targeting_type is `TARGETING_TYPE_ON_SCREEN_POSITION`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'On screen position targeting option details. This will be populated in the on_screen_position_details field when targeting_type is `TARGETING_TYPE_ON_SCREEN_POSITION`.',
  })

export type OnScreenPositionAssignedTargetingOptionDetails = z.infer<
  typeof OnScreenPositionAssignedTargetingOptionDetailsSchema
>

export const OperatingSystemAssignedTargetingOptionDetailsSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description: 'Output only. The display name of the operating system.',
        readOnly: true,
      })
      .exactOptional(),
    negative: z
      .boolean()
      .meta({ description: 'Indicates if this option is being negatively targeted.' })
      .exactOptional(),
    targetingOptionId: z
      .string()
      .meta({
        description:
          'Required. The targeting option ID populated in targeting_option_id field when targeting_type is `TARGETING_TYPE_OPERATING_SYSTEM`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Assigned operating system targeting option details. This will be populated in the operating_system_details field when targeting_type is `TARGETING_TYPE_OPERATING_SYSTEM`.',
  })

export type OperatingSystemAssignedTargetingOptionDetails = z.infer<
  typeof OperatingSystemAssignedTargetingOptionDetailsSchema
>

export const ParentalStatusAssignedTargetingOptionDetailsSchema = z
  .object({
    parentalStatus: z
      .enum([
        'PARENTAL_STATUS_UNSPECIFIED',
        'PARENTAL_STATUS_PARENT',
        'PARENTAL_STATUS_NOT_A_PARENT',
        'PARENTAL_STATUS_UNKNOWN',
      ])
      .meta({
        description: 'The parental status of the audience. Output only in v1. Required in v2.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Details for assigned parental status targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_PARENTAL_STATUS`.',
  })

export type ParentalStatusAssignedTargetingOptionDetails = z.infer<
  typeof ParentalStatusAssignedTargetingOptionDetailsSchema
>

export const PoiAssignedTargetingOptionDetailsSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          'Output only. The display name of a POI, e.g. "Times Square", "Space Needle", followed by its full address if available.',
        readOnly: true,
      })
      .exactOptional(),
    latitude: z
      .number()
      .meta({
        description: 'Output only. Latitude of the POI rounding to 6th decimal place.',
        readOnly: true,
      })
      .exactOptional(),
    longitude: z
      .number()
      .meta({
        description: 'Output only. Longitude of the POI rounding to 6th decimal place.',
        readOnly: true,
      })
      .exactOptional(),
    proximityRadiusAmount: z
      .number()
      .meta({
        description:
          'Required. The radius of the area around the POI that will be targeted. The units of the radius are specified by proximity_radius_unit. Must be 1 to 800 if unit is `DISTANCE_UNIT_KILOMETERS` and 1 to 500 if unit is `DISTANCE_UNIT_MILES`.',
      })
      .exactOptional(),
    proximityRadiusUnit: z
      .enum(['DISTANCE_UNIT_UNSPECIFIED', 'DISTANCE_UNIT_MILES', 'DISTANCE_UNIT_KILOMETERS'])
      .meta({
        description: 'Required. The unit of distance by which the targeting radius is measured.',
      })
      .exactOptional(),
    targetingOptionId: z
      .string()
      .meta({
        description:
          'Required. The targeting_option_id of a TargetingOption of type `TARGETING_TYPE_POI`. Accepted POI targeting option IDs can be retrieved using SearchTargetingOptions. If targeting a specific latitude/longitude coordinate removed from an address or POI name, you can generate the necessary targeting option ID by rounding the desired coordinate values to the 6th decimal place, removing the decimals, and concatenating the string values separated by a semicolon. For example, you can target the latitude/longitude pair of 40.7414691, -74.003387 using the targeting option ID "40741469;-74003387".',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Details for assigned POI targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_POI`.',
  })

export type PoiAssignedTargetingOptionDetails = z.infer<
  typeof PoiAssignedTargetingOptionDetailsSchema
>

export const ProximityLocationListAssignedTargetingOptionDetailsSchema = z
  .object({
    proximityLocationListId: z
      .string()
      .meta({
        description:
          'Required. ID of the proximity location list. Should refer to the location_list_id field of a LocationList resource whose type is `TARGETING_LOCATION_TYPE_PROXIMITY`.',
      })
      .exactOptional(),
    proximityRadius: z
      .number()
      .meta({
        description:
          'Required. Radius expressed in the distance units set in proximity_radius_unit. This represents the size of the area around a chosen location that will be targeted. Radius should be between 1 and 500 miles or 800 kilometers.',
      })
      .exactOptional(),
    proximityRadiusUnit: z
      .enum([
        'PROXIMITY_RADIUS_UNIT_UNSPECIFIED',
        'PROXIMITY_RADIUS_UNIT_MILES',
        'PROXIMITY_RADIUS_UNIT_KILOMETERS',
      ])
      .meta({ description: 'Required. Radius distance units.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Targeting details for proximity location list. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_PROXIMITY_LOCATION_LIST`.',
  })

export type ProximityLocationListAssignedTargetingOptionDetails = z.infer<
  typeof ProximityLocationListAssignedTargetingOptionDetailsSchema
>

export const RegionalLocationListAssignedTargetingOptionDetailsSchema = z
  .object({
    negative: z
      .boolean()
      .meta({ description: 'Indicates if this option is being negatively targeted.' })
      .exactOptional(),
    regionalLocationListId: z
      .string()
      .meta({
        description:
          'Required. ID of the regional location list. Should refer to the location_list_id field of a LocationList resource whose type is `TARGETING_LOCATION_TYPE_REGIONAL`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Targeting details for regional location list. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_REGIONAL_LOCATION_LIST`.',
  })

export type RegionalLocationListAssignedTargetingOptionDetails = z.infer<
  typeof RegionalLocationListAssignedTargetingOptionDetailsSchema
>

export const SensitiveCategoryAssignedTargetingOptionDetailsSchema = z
  .object({
    excludedSensitiveCategory: z
      .enum([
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
      ])
      .meta({
        description:
          'Required. An enum for the DV360 Sensitive category content classified to be EXCLUDED.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Targeting details for sensitive category. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION`.',
  })

export type SensitiveCategoryAssignedTargetingOptionDetails = z.infer<
  typeof SensitiveCategoryAssignedTargetingOptionDetailsSchema
>

export const SessionPositionAssignedTargetingOptionDetailsSchema = z
  .object({
    sessionPosition: z
      .enum(['SESSION_POSITION_UNSPECIFIED', 'SESSION_POSITION_FIRST_IMPRESSION'])
      .meta({ description: 'The position where the ad will show in a session.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Details for session position assigned targeting option. This will be populated in the session_position_details field when targeting_type is `TARGETING_TYPE_SESSION_POSITION`.',
  })

export type SessionPositionAssignedTargetingOptionDetails = z.infer<
  typeof SessionPositionAssignedTargetingOptionDetailsSchema
>

export const SubExchangeAssignedTargetingOptionDetailsSchema = z
  .object({
    targetingOptionId: z
      .string()
      .meta({
        description:
          'Required. The targeting_option_id of a TargetingOption of type `TARGETING_TYPE_SUB_EXCHANGE`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Details for assigned sub-exchange targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_SUB_EXCHANGE`.',
  })

export type SubExchangeAssignedTargetingOptionDetails = z.infer<
  typeof SubExchangeAssignedTargetingOptionDetailsSchema
>

export const DoubleVerifyAppStarRatingSchema = z
  .object({
    avoidInsufficientStarRating: z
      .boolean()
      .meta({ description: 'Avoid bidding on apps with insufficient star ratings.' })
      .exactOptional(),
    avoidedStarRating: z
      .enum([
        'APP_STAR_RATE_UNSPECIFIED',
        'APP_STAR_RATE_1_POINT_5_LESS',
        'APP_STAR_RATE_2_LESS',
        'APP_STAR_RATE_2_POINT_5_LESS',
        'APP_STAR_RATE_3_LESS',
        'APP_STAR_RATE_3_POINT_5_LESS',
        'APP_STAR_RATE_4_LESS',
        'APP_STAR_RATE_4_POINT_5_LESS',
      ])
      .meta({ description: 'Avoid bidding on apps with the star ratings.' })
      .exactOptional(),
  })
  .meta({ description: 'Details of DoubleVerify star ratings settings.' })

export type DoubleVerifyAppStarRating = z.infer<typeof DoubleVerifyAppStarRatingSchema>

export const DoubleVerifyBrandSafetyCategoriesSchema = z
  .object({
    avoidUnknownBrandSafetyCategory: z
      .boolean()
      .meta({ description: 'Unknown or unrateable.' })
      .exactOptional(),
    avoidedHighSeverityCategories: z
      .array(
        z.enum([
          'HIGHER_SEVERITY_UNSPECIFIED',
          'ADULT_CONTENT_PORNOGRAPHY',
          'COPYRIGHT_INFRINGEMENT',
          'SUBSTANCE_ABUSE',
          'GRAPHIC_VIOLENCE_WEAPONS',
          'HATE_PROFANITY',
          'CRIMINAL_SKILLS',
          'NUISANCE_INCENTIVIZED_MALWARE_CLUTTER',
        ]),
      )
      .meta({ description: 'Brand safety high severity avoidance categories.' })
      .exactOptional(),
    avoidedMediumSeverityCategories: z
      .array(
        z.enum([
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
      )
      .meta({ description: 'Brand safety medium severity avoidance categories.' })
      .exactOptional(),
  })
  .meta({ description: 'Settings for brand safety controls.' })

export type DoubleVerifyBrandSafetyCategories = z.infer<
  typeof DoubleVerifyBrandSafetyCategoriesSchema
>

export const DoubleVerifyDisplayViewabilitySchema = z
  .object({
    iab: z
      .enum([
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
      ])
      .meta({ description: 'Target web and app inventory to maximize IAB viewable rate.' })
      .exactOptional(),
    viewableDuring: z
      .enum([
        'AVERAGE_VIEW_DURATION_UNSPECIFIED',
        'AVERAGE_VIEW_DURATION_5_SEC',
        'AVERAGE_VIEW_DURATION_10_SEC',
        'AVERAGE_VIEW_DURATION_15_SEC',
      ])
      .meta({ description: 'Target web and app inventory to maximize 100% viewable duration.' })
      .exactOptional(),
  })
  .meta({ description: 'Details of DoubleVerify display viewability settings.' })

export type DoubleVerifyDisplayViewability = z.infer<typeof DoubleVerifyDisplayViewabilitySchema>

export const DoubleVerifyFraudInvalidTrafficSchema = z
  .object({
    avoidInsufficientOption: z
      .boolean()
      .meta({ description: 'Insufficient Historical Fraud & IVT Stats.' })
      .exactOptional(),
    avoidedFraudOption: z
      .enum([
        'FRAUD_UNSPECIFIED',
        'AD_IMPRESSION_FRAUD_100',
        'AD_IMPRESSION_FRAUD_50',
        'AD_IMPRESSION_FRAUD_25',
        'AD_IMPRESSION_FRAUD_10',
        'AD_IMPRESSION_FRAUD_8',
        'AD_IMPRESSION_FRAUD_6',
        'AD_IMPRESSION_FRAUD_4',
        'AD_IMPRESSION_FRAUD_2',
      ])
      .meta({ description: 'Avoid Sites and Apps with historical Fraud & IVT.' })
      .exactOptional(),
  })
  .meta({ description: 'DoubleVerify Fraud & Invalid Traffic settings.' })

export type DoubleVerifyFraudInvalidTraffic = z.infer<typeof DoubleVerifyFraudInvalidTrafficSchema>

export const DoubleVerifyVideoViewabilitySchema = z
  .object({
    playerImpressionRate: z
      .enum([
        'PLAYER_SIZE_400X300_UNSPECIFIED',
        'PLAYER_SIZE_400X300_95',
        'PLAYER_SIZE_400X300_70',
        'PLAYER_SIZE_400X300_25',
        'PLAYER_SIZE_400X300_5',
      ])
      .meta({
        description:
          'Target inventory to maximize impressions with 400x300 or greater player size.',
      })
      .exactOptional(),
    videoIab: z
      .enum([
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
      ])
      .meta({ description: 'Target web inventory to maximize IAB viewable rate.' })
      .exactOptional(),
    videoViewableRate: z
      .enum([
        'VIDEO_VIEWABLE_RATE_UNSPECIFIED',
        'VIEWED_PERFORMANCE_40_PERCENT_HIGHER',
        'VIEWED_PERFORMANCE_35_PERCENT_HIGHER',
        'VIEWED_PERFORMANCE_30_PERCENT_HIGHER',
        'VIEWED_PERFORMANCE_25_PERCENT_HIGHER',
        'VIEWED_PERFORMANCE_20_PERCENT_HIGHER',
        'VIEWED_PERFORMANCE_10_PERCENT_HIGHER',
      ])
      .meta({ description: 'Target web inventory to maximize fully viewable rate.' })
      .exactOptional(),
  })
  .meta({ description: 'Details of DoubleVerify video viewability settings.' })

export type DoubleVerifyVideoViewability = z.infer<typeof DoubleVerifyVideoViewabilitySchema>

export const DoubleVerifySchema = z
  .object({
    appStarRating: DoubleVerifyAppStarRatingSchema.meta({
      description: 'Avoid bidding on apps with the star ratings.',
    }).exactOptional(),
    avoidedAgeRatings: z
      .array(
        z.enum([
          'AGE_RATING_UNSPECIFIED',
          'APP_AGE_RATE_UNKNOWN',
          'APP_AGE_RATE_4_PLUS',
          'APP_AGE_RATE_9_PLUS',
          'APP_AGE_RATE_12_PLUS',
          'APP_AGE_RATE_17_PLUS',
          'APP_AGE_RATE_18_PLUS',
        ]),
      )
      .meta({ description: 'Avoid bidding on apps with the age rating.' })
      .exactOptional(),
    brandSafetyCategories: DoubleVerifyBrandSafetyCategoriesSchema.meta({
      description: 'DV Brand Safety Controls.',
    }).exactOptional(),
    customSegmentId: z
      .string()
      .meta({
        description:
          'The custom segment ID provided by DoubleVerify. The ID must start with "51" and consist of eight digits. Custom segment ID cannot be specified along with any of the following fields: * brand_safety_categories * avoided_age_ratings * app_star_rating * fraud_invalid_traffic',
      })
      .exactOptional(),
    displayViewability: DoubleVerifyDisplayViewabilitySchema.meta({
      description: 'Display viewability settings (applicable to display line items only).',
    }).exactOptional(),
    fraudInvalidTraffic: DoubleVerifyFraudInvalidTrafficSchema.meta({
      description: 'Avoid Sites and Apps with historical Fraud & IVT Rates.',
    }).exactOptional(),
    videoViewability: DoubleVerifyVideoViewabilitySchema.meta({
      description: 'Video viewability settings (applicable to video line items only).',
    }).exactOptional(),
  })
  .meta({ description: 'Details of DoubleVerify settings.' })

export type DoubleVerify = z.infer<typeof DoubleVerifySchema>

export const IntegralAdScienceSchema = z
  .object({
    customSegmentId: z
      .array(z.string())
      .meta({
        description:
          'The custom segment ID provided by Integral Ad Science. The ID must be between `1000001` and `1999999`, inclusive.',
      })
      .exactOptional(),
    displayViewability: z
      .enum([
        'PERFORMANCE_VIEWABILITY_UNSPECIFIED',
        'PERFORMANCE_VIEWABILITY_40',
        'PERFORMANCE_VIEWABILITY_50',
        'PERFORMANCE_VIEWABILITY_60',
        'PERFORMANCE_VIEWABILITY_70',
      ])
      .meta({ description: 'Display Viewability section (applicable to display line items only).' })
      .exactOptional(),
    excludeUnrateable: z
      .boolean()
      .meta({ description: 'Brand Safety - **Unrateable**.' })
      .exactOptional(),
    excludedAdFraudRisk: z
      .enum([
        'SUSPICIOUS_ACTIVITY_UNSPECIFIED',
        'SUSPICIOUS_ACTIVITY_HR',
        'SUSPICIOUS_ACTIVITY_HMR',
      ])
      .meta({ description: 'Ad Fraud settings.' })
      .exactOptional(),
    excludedAdultRisk: z
      .enum(['ADULT_UNSPECIFIED', 'ADULT_HR', 'ADULT_HMR'])
      .meta({ description: 'Brand Safety - **Adult content**.' })
      .exactOptional(),
    excludedAlcoholRisk: z
      .enum(['ALCOHOL_UNSPECIFIED', 'ALCOHOL_HR', 'ALCOHOL_HMR'])
      .meta({ description: 'Brand Safety - **Alcohol**.' })
      .exactOptional(),
    excludedDrugsRisk: z
      .enum(['DRUGS_UNSPECIFIED', 'DRUGS_HR', 'DRUGS_HMR'])
      .meta({ description: 'Brand Safety - **Drugs**.' })
      .exactOptional(),
    excludedGamblingRisk: z
      .enum(['GAMBLING_UNSPECIFIED', 'GAMBLING_HR', 'GAMBLING_HMR'])
      .meta({ description: 'Brand Safety - **Gambling**.' })
      .exactOptional(),
    excludedHateSpeechRisk: z
      .enum(['HATE_SPEECH_UNSPECIFIED', 'HATE_SPEECH_HR', 'HATE_SPEECH_HMR'])
      .meta({ description: 'Brand Safety - **Hate speech**.' })
      .exactOptional(),
    excludedIllegalDownloadsRisk: z
      .enum(['ILLEGAL_DOWNLOADS_UNSPECIFIED', 'ILLEGAL_DOWNLOADS_HR', 'ILLEGAL_DOWNLOADS_HMR'])
      .meta({ description: 'Brand Safety - **Illegal downloads**.' })
      .exactOptional(),
    excludedOffensiveLanguageRisk: z
      .enum(['OFFENSIVE_LANGUAGE_UNSPECIFIED', 'OFFENSIVE_LANGUAGE_HR', 'OFFENSIVE_LANGUAGE_HMR'])
      .meta({ description: 'Brand Safety - **Offensive language**.' })
      .exactOptional(),
    excludedViolenceRisk: z
      .enum(['VIOLENCE_UNSPECIFIED', 'VIOLENCE_HR', 'VIOLENCE_HMR'])
      .meta({ description: 'Brand Safety - **Violence**.' })
      .exactOptional(),
    traqScoreOption: z
      .enum([
        'TRAQ_UNSPECIFIED',
        'TRAQ_250',
        'TRAQ_500',
        'TRAQ_600',
        'TRAQ_700',
        'TRAQ_750',
        'TRAQ_875',
        'TRAQ_1000',
      ])
      .meta({ description: 'True advertising quality (applicable to Display line items only).' })
      .exactOptional(),
    videoViewability: z
      .enum([
        'VIDEO_VIEWABILITY_UNSPECIFIED',
        'VIDEO_VIEWABILITY_40',
        'VIDEO_VIEWABILITY_50',
        'VIDEO_VIEWABILITY_60',
        'VIDEO_VIEWABILITY_70',
      ])
      .meta({ description: 'Video Viewability Section (applicable to video line items only).' })
      .exactOptional(),
  })
  .meta({ description: 'Details of Integral Ad Science settings.' })

export type IntegralAdScience = z.infer<typeof IntegralAdScienceSchema>

export const ThirdPartyVerifierAssignedTargetingOptionDetailsSchema = z
  .object({
    adloox: AdlooxSchema.meta({
      description: 'Third party brand verifier -- Adloox.',
    }).exactOptional(),
    doubleVerify: DoubleVerifySchema.meta({
      description: 'Third party brand verifier -- DoubleVerify.',
    }).exactOptional(),
    integralAdScience: IntegralAdScienceSchema.meta({
      description: 'Third party brand verifier -- Integral Ad Science.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Assigned third party verifier targeting option details. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_THIRD_PARTY_VERIFIER`.',
  })

export type ThirdPartyVerifierAssignedTargetingOptionDetails = z.infer<
  typeof ThirdPartyVerifierAssignedTargetingOptionDetailsSchema
>

export const UrlAssignedTargetingOptionDetailsSchema = z
  .object({
    negative: z
      .boolean()
      .meta({ description: 'Indicates if this option is being negatively targeted.' })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'Required. The URL, for example `example.com`. DV360 supports two levels of subdirectory targeting, for example `www.example.com/one-subdirectory-level/second-level`, and five levels of subdomain targeting, for example `five.four.three.two.one.example.com`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Details for assigned URL targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_URL`.',
  })

export type UrlAssignedTargetingOptionDetails = z.infer<
  typeof UrlAssignedTargetingOptionDetailsSchema
>

export const UserRewardedContentAssignedTargetingOptionDetailsSchema = z
  .object({
    targetingOptionId: z
      .string()
      .meta({
        description:
          'Required. The targeting_option_id field when targeting_type is `TARGETING_TYPE_USER_REWARDED_CONTENT`.',
      })
      .exactOptional(),
    userRewardedContent: z
      .enum([
        'USER_REWARDED_CONTENT_UNSPECIFIED',
        'USER_REWARDED_CONTENT_USER_REWARDED',
        'USER_REWARDED_CONTENT_NOT_USER_REWARDED',
      ])
      .meta({
        description: 'Output only. User rewarded content status for video ads.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'User rewarded content targeting option details. This will be populated in the user_rewarded_content_details field when targeting_type is `TARGETING_TYPE_USER_REWARDED_CONTENT`.',
  })

export type UserRewardedContentAssignedTargetingOptionDetails = z.infer<
  typeof UserRewardedContentAssignedTargetingOptionDetailsSchema
>

export const VideoPlayerSizeAssignedTargetingOptionDetailsSchema = z
  .object({
    videoPlayerSize: z
      .enum([
        'VIDEO_PLAYER_SIZE_UNSPECIFIED',
        'VIDEO_PLAYER_SIZE_SMALL',
        'VIDEO_PLAYER_SIZE_LARGE',
        'VIDEO_PLAYER_SIZE_HD',
        'VIDEO_PLAYER_SIZE_UNKNOWN',
      ])
      .meta({ description: 'The video player size. Output only in v1. Required in v2.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Video player size targeting option details. This will be populated in the video_player_size_details field when targeting_type is `TARGETING_TYPE_VIDEO_PLAYER_SIZE`. Explicitly targeting all options is not supported. Remove all video player size targeting options to achieve this effect.',
  })

export type VideoPlayerSizeAssignedTargetingOptionDetails = z.infer<
  typeof VideoPlayerSizeAssignedTargetingOptionDetailsSchema
>

export const ViewabilityAssignedTargetingOptionDetailsSchema = z
  .object({
    viewability: z
      .enum([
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
      ])
      .meta({
        description: 'The predicted viewability percentage. Output only in v1. Required in v2.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Assigned viewability targeting option details. This will be populated in the viewability_details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_VIEWABILITY`.',
  })

export type ViewabilityAssignedTargetingOptionDetails = z.infer<
  typeof ViewabilityAssignedTargetingOptionDetailsSchema
>

export const YoutubeChannelAssignedTargetingOptionDetailsSchema = z
  .object({
    channelId: z
      .string()
      .meta({
        description: 'The YouTube uploader channel id or the channel code of a YouTube channel.',
      })
      .exactOptional(),
    negative: z
      .boolean()
      .meta({ description: 'Indicates if this option is being negatively targeted.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Details for YouTube channel assigned targeting option. This will be populated in the youtube_channel_details field when targeting_type is `TARGETING_TYPE_YOUTUBE_CHANNEL`.',
  })

export type YoutubeChannelAssignedTargetingOptionDetails = z.infer<
  typeof YoutubeChannelAssignedTargetingOptionDetailsSchema
>

export const YoutubeVideoAssignedTargetingOptionDetailsSchema = z
  .object({
    negative: z
      .boolean()
      .meta({ description: 'Indicates if this option is being negatively targeted.' })
      .exactOptional(),
    videoId: z
      .string()
      .meta({ description: 'YouTube video id as it appears on the YouTube watch page.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Details for YouTube video assigned targeting option. This will be populated in the youtube_video_details field when targeting_type is `TARGETING_TYPE_YOUTUBE_VIDEO`.',
  })

export type YoutubeVideoAssignedTargetingOptionDetails = z.infer<
  typeof YoutubeVideoAssignedTargetingOptionDetailsSchema
>

export const AssignedTargetingOptionSchema = z
  .object({
    ageRangeDetails: AgeRangeAssignedTargetingOptionDetailsSchema.meta({
      description:
        'Age range details. This field will be populated when the targeting_type is `TARGETING_TYPE_AGE_RANGE`.',
    }).exactOptional(),
    appCategoryDetails: AppCategoryAssignedTargetingOptionDetailsSchema.meta({
      description:
        'App category details. This field will be populated when the targeting_type is `TARGETING_TYPE_APP_CATEGORY`.',
    }).exactOptional(),
    appDetails: AppAssignedTargetingOptionDetailsSchema.meta({
      description:
        'App details. This field will be populated when the targeting_type is `TARGETING_TYPE_APP`.',
    }).exactOptional(),
    assignedTargetingOptionId: z
      .string()
      .meta({
        description:
          'Output only. The unique ID of the assigned targeting option. The ID is only unique within a given resource and targeting type. It may be reused in other contexts.',
        readOnly: true,
      })
      .exactOptional(),
    assignedTargetingOptionIdAlias: z
      .string()
      .meta({
        description:
          'Output only. An alias for the assigned_targeting_option_id. This value can be used in place of `assignedTargetingOptionId` when retrieving or deleting existing targeting. This field will only be supported for all assigned targeting options of the following targeting types: * `TARGETING_TYPE_AGE_RANGE` * `TARGETING_TYPE_DEVICE_TYPE` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_ENVIRONMENT` * `TARGETING_TYPE_EXCHANGE` * `TARGETING_TYPE_GENDER` * `TARGETING_TYPE_HOUSEHOLD_INCOME` * `TARGETING_TYPE_NATIVE_CONTENT_POSITION` * `TARGETING_TYPE_OMID` * `TARGETING_TYPE_PARENTAL_STATUS` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION` * `TARGETING_TYPE_VIDEO_PLAYER_SIZE` * `TARGETING_TYPE_VIEWABILITY` This field is also supported for line item assigned targeting options of the following targeting types: * `TARGETING_TYPE_CONTENT_INSTREAM_POSITION` * `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION`',
        readOnly: true,
      })
      .exactOptional(),
    audienceGroupDetails: AudienceGroupAssignedTargetingOptionDetailsSchema.meta({
      description:
        'Audience targeting details. This field will be populated when the targeting_type is `TARGETING_TYPE_AUDIENCE_GROUP`. You can only target one audience group option per resource.',
    }).exactOptional(),
    audioContentTypeDetails: AudioContentTypeAssignedTargetingOptionDetailsSchema.meta({
      description:
        'Audio content type details. This field will be populated when the targeting_type is `TARGETING_TYPE_AUDIO_CONTENT_TYPE`.',
    }).exactOptional(),
    authorizedSellerStatusDetails: AuthorizedSellerStatusAssignedTargetingOptionDetailsSchema.meta({
      description:
        "Authorized seller status details. This field will be populated when the targeting_type is `TARGETING_TYPE_AUTHORIZED_SELLER_STATUS`. You can only target one authorized seller status option per resource. If a resource doesn't have an authorized seller status option, all authorized sellers indicated as DIRECT or RESELLER in the ads.txt file are targeted by default.",
    }).exactOptional(),
    browserDetails: BrowserAssignedTargetingOptionDetailsSchema.meta({
      description:
        'Browser details. This field will be populated when the targeting_type is `TARGETING_TYPE_BROWSER`.',
    }).exactOptional(),
    businessChainDetails: BusinessChainAssignedTargetingOptionDetailsSchema.meta({
      description:
        'Business chain details. This field will be populated when the targeting_type is `TARGETING_TYPE_BUSINESS_CHAIN`.',
    }).exactOptional(),
    carrierAndIspDetails: CarrierAndIspAssignedTargetingOptionDetailsSchema.meta({
      description:
        'Carrier and ISP details. This field will be populated when the targeting_type is `TARGETING_TYPE_CARRIER_AND_ISP`.',
    }).exactOptional(),
    categoryDetails: CategoryAssignedTargetingOptionDetailsSchema.meta({
      description:
        'Category details. This field will be populated when the targeting_type is `TARGETING_TYPE_CATEGORY`. Targeting a category will also target its subcategories. If a category is excluded from targeting and a subcategory is included, the exclusion will take precedence.',
    }).exactOptional(),
    channelDetails: ChannelAssignedTargetingOptionDetailsSchema.meta({
      description:
        'Channel details. This field will be populated when the targeting_type is `TARGETING_TYPE_CHANNEL`.',
    }).exactOptional(),
    contentDurationDetails: ContentDurationAssignedTargetingOptionDetailsSchema.meta({
      description:
        'Content duration details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_DURATION`.',
    }).exactOptional(),
    contentGenreDetails: ContentGenreAssignedTargetingOptionDetailsSchema.meta({
      description:
        'Content genre details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_GENRE`.',
    }).exactOptional(),
    contentInstreamPositionDetails:
      ContentInstreamPositionAssignedTargetingOptionDetailsSchema.meta({
        description:
          'Content instream position details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_INSTREAM_POSITION`.',
      }).exactOptional(),
    contentOutstreamPositionDetails:
      ContentOutstreamPositionAssignedTargetingOptionDetailsSchema.meta({
        description:
          'Content outstream position details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION`.',
      }).exactOptional(),
    contentStreamTypeDetails: ContentStreamTypeAssignedTargetingOptionDetailsSchema.meta({
      description:
        'Content duration details. This field will be populated when the TargetingType is `TARGETING_TYPE_CONTENT_STREAM_TYPE`.',
    }).exactOptional(),
    dayAndTimeDetails: DayAndTimeAssignedTargetingOptionDetailsSchema.meta({
      description:
        'Day and time details. This field will be populated when the targeting_type is `TARGETING_TYPE_DAY_AND_TIME`.',
    }).exactOptional(),
    deviceMakeModelDetails: DeviceMakeModelAssignedTargetingOptionDetailsSchema.meta({
      description:
        'Device make and model details. This field will be populated when the targeting_type is `TARGETING_TYPE_DEVICE_MAKE_MODEL`.',
    }).exactOptional(),
    deviceTypeDetails: DeviceTypeAssignedTargetingOptionDetailsSchema.meta({
      description:
        'Device Type details. This field will be populated when the targeting_type is `TARGETING_TYPE_DEVICE_TYPE`.',
    }).exactOptional(),
    digitalContentLabelExclusionDetails:
      DigitalContentLabelAssignedTargetingOptionDetailsSchema.meta({
        description:
          "Digital content label details. This field will be populated when the targeting_type is `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION`. Digital content labels are targeting exclusions. Advertiser level digital content label exclusions, if set, are always applied in serving (even though they aren't visible in resource settings). Resource settings can exclude content labels in addition to advertiser exclusions, but can't override them. A line item won't serve if all the digital content labels are excluded.",
      }).exactOptional(),
    environmentDetails: EnvironmentAssignedTargetingOptionDetailsSchema.meta({
      description:
        'Environment details. This field will be populated when the targeting_type is `TARGETING_TYPE_ENVIRONMENT`.',
    }).exactOptional(),
    exchangeDetails: ExchangeAssignedTargetingOptionDetailsSchema.meta({
      description:
        'Exchange details. This field will be populated when the targeting_type is `TARGETING_TYPE_EXCHANGE`.',
    }).exactOptional(),
    genderDetails: GenderAssignedTargetingOptionDetailsSchema.meta({
      description:
        'Gender details. This field will be populated when the targeting_type is `TARGETING_TYPE_GENDER`.',
    }).exactOptional(),
    geoRegionDetails: GeoRegionAssignedTargetingOptionDetailsSchema.meta({
      description:
        'Geographic region details. This field will be populated when the targeting_type is `TARGETING_TYPE_GEO_REGION`.',
    }).exactOptional(),
    householdIncomeDetails: HouseholdIncomeAssignedTargetingOptionDetailsSchema.meta({
      description:
        'Household income details. This field will be populated when the targeting_type is `TARGETING_TYPE_HOUSEHOLD_INCOME`.',
    }).exactOptional(),
    inheritance: z
      .enum([
        'INHERITANCE_UNSPECIFIED',
        'NOT_INHERITED',
        'INHERITED_FROM_PARTNER',
        'INHERITED_FROM_ADVERTISER',
      ])
      .meta({
        description: 'Output only. The inheritance status of the assigned targeting option.',
        readOnly: true,
      })
      .exactOptional(),
    inventorySourceDetails: InventorySourceAssignedTargetingOptionDetailsSchema.meta({
      description:
        'Inventory source details. This field will be populated when the targeting_type is `TARGETING_TYPE_INVENTORY_SOURCE`.',
    }).exactOptional(),
    inventorySourceGroupDetails: InventorySourceGroupAssignedTargetingOptionDetailsSchema.meta({
      description:
        'Inventory source group details. This field will be populated when the targeting_type is `TARGETING_TYPE_INVENTORY_SOURCE_GROUP`.',
    }).exactOptional(),
    keywordDetails: KeywordAssignedTargetingOptionDetailsSchema.meta({
      description:
        'Keyword details. This field will be populated when the targeting_type is `TARGETING_TYPE_KEYWORD`. A maximum of 5000 direct negative keywords can be assigned to a resource. No limit on number of positive keywords that can be assigned.',
    }).exactOptional(),
    languageDetails: LanguageAssignedTargetingOptionDetailsSchema.meta({
      description:
        'Language details. This field will be populated when the targeting_type is `TARGETING_TYPE_LANGUAGE`.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Output only. The resource name for this assigned targeting option.',
        readOnly: true,
      })
      .exactOptional(),
    nativeContentPositionDetails: NativeContentPositionAssignedTargetingOptionDetailsSchema.meta({
      description:
        'Native content position details. This field will be populated when the targeting_type is `TARGETING_TYPE_NATIVE_CONTENT_POSITION`.',
    }).exactOptional(),
    negativeKeywordListDetails: NegativeKeywordListAssignedTargetingOptionDetailsSchema.meta({
      description:
        'Keyword details. This field will be populated when the targeting_type is `TARGETING_TYPE_NEGATIVE_KEYWORD_LIST`. A maximum of 4 negative keyword lists can be assigned to a resource.',
    }).exactOptional(),
    omidDetails: OmidAssignedTargetingOptionDetailsSchema.meta({
      description:
        'Open Measurement enabled inventory details. This field will be populated when the targeting_type is `TARGETING_TYPE_OMID`.',
    }).exactOptional(),
    onScreenPositionDetails: OnScreenPositionAssignedTargetingOptionDetailsSchema.meta({
      description:
        'On screen position details. This field will be populated when the targeting_type is `TARGETING_TYPE_ON_SCREEN_POSITION`.',
    }).exactOptional(),
    operatingSystemDetails: OperatingSystemAssignedTargetingOptionDetailsSchema.meta({
      description:
        'Operating system details. This field will be populated when the targeting_type is `TARGETING_TYPE_OPERATING_SYSTEM`.',
    }).exactOptional(),
    parentalStatusDetails: ParentalStatusAssignedTargetingOptionDetailsSchema.meta({
      description:
        'Parental status details. This field will be populated when the targeting_type is `TARGETING_TYPE_PARENTAL_STATUS`.',
    }).exactOptional(),
    poiDetails: PoiAssignedTargetingOptionDetailsSchema.meta({
      description:
        'POI details. This field will be populated when the targeting_type is `TARGETING_TYPE_POI`.',
    }).exactOptional(),
    proximityLocationListDetails: ProximityLocationListAssignedTargetingOptionDetailsSchema.meta({
      description:
        'Proximity location list details. This field will be populated when the targeting_type is `TARGETING_TYPE_PROXIMITY_LOCATION_LIST`.',
    }).exactOptional(),
    regionalLocationListDetails: RegionalLocationListAssignedTargetingOptionDetailsSchema.meta({
      description:
        'Regional location list details. This field will be populated when the targeting_type is `TARGETING_TYPE_REGIONAL_LOCATION_LIST`.',
    }).exactOptional(),
    sensitiveCategoryExclusionDetails: SensitiveCategoryAssignedTargetingOptionDetailsSchema.meta({
      description:
        "Sensitive category details. This field will be populated when the targeting_type is `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION`. Sensitive categories are targeting exclusions. Advertiser level sensitive category exclusions, if set, are always applied in serving (even though they aren't visible in resource settings). Resource settings can exclude sensitive categories in addition to advertiser exclusions, but can't override them.",
    }).exactOptional(),
    sessionPositionDetails: SessionPositionAssignedTargetingOptionDetailsSchema.meta({
      description:
        'Session position details. This field will be populated when the targeting_type is `TARGETING_TYPE_SESSION_POSITION`.',
    }).exactOptional(),
    subExchangeDetails: SubExchangeAssignedTargetingOptionDetailsSchema.meta({
      description:
        'Sub-exchange details. This field will be populated when the targeting_type is `TARGETING_TYPE_SUB_EXCHANGE`.',
    }).exactOptional(),
    targetingType: z
      .enum([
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
      ])
      .meta({
        description: 'Output only. Identifies the type of this assigned targeting option.',
        readOnly: true,
      })
      .exactOptional(),
    thirdPartyVerifierDetails: ThirdPartyVerifierAssignedTargetingOptionDetailsSchema.meta({
      description:
        'Third party verification details. This field will be populated when the targeting_type is `TARGETING_TYPE_THIRD_PARTY_VERIFIER`.',
    }).exactOptional(),
    urlDetails: UrlAssignedTargetingOptionDetailsSchema.meta({
      description:
        'URL details. This field will be populated when the targeting_type is `TARGETING_TYPE_URL`.',
    }).exactOptional(),
    userRewardedContentDetails: UserRewardedContentAssignedTargetingOptionDetailsSchema.meta({
      description:
        'User rewarded content details. This field will be populated when the targeting_type is `TARGETING_TYPE_USER_REWARDED_CONTENT`.',
    }).exactOptional(),
    videoPlayerSizeDetails: VideoPlayerSizeAssignedTargetingOptionDetailsSchema.meta({
      description:
        'Video player size details. This field will be populated when the targeting_type is `TARGETING_TYPE_VIDEO_PLAYER_SIZE`.',
    }).exactOptional(),
    viewabilityDetails: ViewabilityAssignedTargetingOptionDetailsSchema.meta({
      description:
        'Viewability details. This field will be populated when the targeting_type is `TARGETING_TYPE_VIEWABILITY`. You can only target one viewability option per resource.',
    }).exactOptional(),
    youtubeChannelDetails: YoutubeChannelAssignedTargetingOptionDetailsSchema.meta({
      description:
        'YouTube channel details. This field will be populated when the targeting_type is `TARGETING_TYPE_YOUTUBE_CHANNEL`.',
    }).exactOptional(),
    youtubeVideoDetails: YoutubeVideoAssignedTargetingOptionDetailsSchema.meta({
      description:
        'YouTube video details. This field will be populated when the targeting_type is `TARGETING_TYPE_YOUTUBE_VIDEO`.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A single assigned targeting option, which defines the state of a targeting option for an entity with targeting settings.',
  })

export type AssignedTargetingOption = z.infer<typeof AssignedTargetingOptionSchema>

export const AssignedUserRoleSchema = z
  .object({
    advertiserId: z
      .string()
      .meta({ description: 'The ID of the advertiser that the assigend user role applies to.' })
      .exactOptional(),
    assignedUserRoleId: z
      .string()
      .meta({ description: 'Output only. The ID of the assigned user role.', readOnly: true })
      .exactOptional(),
    partnerId: z
      .string()
      .meta({ description: 'The ID of the partner that the assigned user role applies to.' })
      .exactOptional(),
    userRole: z
      .enum([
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
      ])
      .meta({ description: 'Required. The user role to assign to a user for the entity.' })
      .exactOptional(),
  })
  .meta({
    description:
      "A single assigned user role, which defines a user's authorized interaction with a specified partner or advertiser.",
  })

export type AssignedUserRole = z.infer<typeof AssignedUserRoleSchema>

export const YoutubeVideoDetailsSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The YouTube video ID which can be searched on YouTube webpage.' })
      .exactOptional(),
    unavailableReason: z
      .enum([
        'VIDEO_UNAVAILABLE_REASON_UNSPECIFIED',
        'VIDEO_UNAVAILABLE_REASON_PRIVATE',
        'VIDEO_UNAVAILABLE_REASON_DELETED',
      ])
      .meta({ description: 'The reason why the video data is not available.' })
      .exactOptional(),
  })
  .meta({ description: 'Details of a YouTube video.' })

export type YoutubeVideoDetails = z.infer<typeof YoutubeVideoDetailsSchema>

export const AudioAdSchema = z
  .object({
    displayUrl: z
      .string()
      .meta({ description: 'The webpage address that appears with the ad.' })
      .exactOptional(),
    finalUrl: z
      .string()
      .meta({
        description: 'The URL address of the webpage that people reach after they click the ad.',
      })
      .exactOptional(),
    trackingUrl: z
      .string()
      .meta({ description: 'The URL address loaded in the background for tracking purposes.' })
      .exactOptional(),
    video: YoutubeVideoDetailsSchema.meta({
      description: 'The YouTube video of the ad.',
    }).exactOptional(),
  })
  .meta({ description: 'Details for an audio ad.' })

export type AudioAd = z.infer<typeof AudioAdSchema>

export const AudioContentTypeTargetingOptionDetailsSchema = z
  .object({
    audioContentType: z
      .enum([
        'AUDIO_CONTENT_TYPE_UNSPECIFIED',
        'AUDIO_CONTENT_TYPE_UNKNOWN',
        'AUDIO_CONTENT_TYPE_MUSIC',
        'AUDIO_CONTENT_TYPE_BROADCAST',
        'AUDIO_CONTENT_TYPE_PODCAST',
      ])
      .meta({ description: 'Output only. The audio content type.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a targetable audio content type. This will be populated in the audio_content_type_details field when targeting_type is `TARGETING_TYPE_AUDIO_CONTENT_TYPE`.',
  })

export type AudioContentTypeTargetingOptionDetails = z.infer<
  typeof AudioContentTypeTargetingOptionDetailsSchema
>

export const AudioVideoOffsetSchema = z
  .object({
    percentage: z
      .string()
      .meta({ description: 'The offset in percentage of the audio or video duration.' })
      .exactOptional(),
    seconds: z
      .string()
      .meta({ description: 'The offset in seconds from the start of the audio or video.' })
      .exactOptional(),
  })
  .meta({ description: 'The length an audio or a video has been played.' })

export type AudioVideoOffset = z.infer<typeof AudioVideoOffsetSchema>

export const AuditAdvertiserResponseSchema = z
  .object({
    adGroupCriteriaCount: z
      .string()
      .meta({
        description:
          'The number of individual targeting options from the following targeting types that are assigned to a line item under this advertiser. These individual targeting options count towards the limit of 4500000 ad group targeting options per advertiser. Qualifying Targeting types: * Channels, URLs, apps, and collections * Demographic * Google Audiences, including Affinity, Custom Affinity, and In-market audiences * Inventory source * Keyword * Mobile app category * User lists * Video targeting * Viewability',
      })
      .exactOptional(),
    campaignCriteriaCount: z
      .string()
      .meta({
        description:
          'The number of individual targeting options from the following targeting types that are assigned to a line item under this advertiser. These individual targeting options count towards the limit of 900000 campaign targeting options per advertiser. Qualifying Targeting types: * Position * Browser * Connection speed * Day and time * Device and operating system * Digital content label * Sensitive categories * Environment * Geography, including business chains and proximity * ISP * Language * Third-party verification',
      })
      .exactOptional(),
    channelsCount: z
      .string()
      .meta({
        description:
          'The number of channels created under this advertiser. These channels count towards the limit of 1000 channels per advertiser.',
      })
      .exactOptional(),
    negativeKeywordListsCount: z
      .string()
      .meta({
        description:
          'The number of negative keyword lists created under this advertiser. These negative keyword lists count towards the limit of 20 negative keyword lists per advertiser.',
      })
      .exactOptional(),
    negativelyTargetedChannelsCount: z
      .string()
      .meta({
        description:
          'The number of negatively targeted channels created under this advertiser. These negatively targeted channels count towards the limit of 5 negatively targeted channels per advertiser.',
      })
      .exactOptional(),
    usedCampaignsCount: z
      .string()
      .meta({
        description:
          'The number of ACTIVE and PAUSED campaigns under this advertiser. These campaigns count towards the limit of 9999 campaigns per advertiser.',
      })
      .exactOptional(),
    usedInsertionOrdersCount: z
      .string()
      .meta({
        description:
          'The number of ACTIVE, PAUSED and DRAFT insertion orders under this advertiser. These insertion orders count towards the limit of 9999 insertion orders per advertiser.',
      })
      .exactOptional(),
    usedLineItemsCount: z
      .string()
      .meta({
        description:
          'The number of ACTIVE, PAUSED, and DRAFT line items under this advertiser. These line items count towards the limit of 9999 line items per advertiser.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for AdvertiserService.AuditAdvertiser.' })

export type AuditAdvertiserResponse = z.infer<typeof AuditAdvertiserResponseSchema>

export const AuthorizedSellerStatusTargetingOptionDetailsSchema = z
  .object({
    authorizedSellerStatus: z
      .enum([
        'AUTHORIZED_SELLER_STATUS_UNSPECIFIED',
        'AUTHORIZED_SELLER_STATUS_AUTHORIZED_DIRECT_SELLERS_ONLY',
        'AUTHORIZED_SELLER_STATUS_AUTHORIZED_AND_NON_PARTICIPATING_PUBLISHERS',
      ])
      .meta({ description: 'Output only. The authorized seller status.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a targetable authorized seller status. This will be populated in the authorized_seller_status_details field when targeting_type is `TARGETING_TYPE_AUTHORIZED_SELLER_STATUS`.',
  })

export type AuthorizedSellerStatusTargetingOptionDetails = z.infer<
  typeof AuthorizedSellerStatusTargetingOptionDetailsSchema
>

export const FixedBidStrategySchema = z
  .object({
    bidAmountMicros: z
      .string()
      .meta({
        description:
          "The fixed bid amount, in micros of the advertiser's currency. For insertion order entity, bid_amount_micros should be set as 0. For line item entity, bid_amount_micros must be greater than or equal to billable unit of the given currency and smaller than or equal to the upper limit 1000000000. For example, 1500000 represents 1.5 standard units of the currency.",
      })
      .exactOptional(),
  })
  .meta({ description: 'A strategy that uses a fixed bidding price.' })

export type FixedBidStrategy = z.infer<typeof FixedBidStrategySchema>

export const MaximizeSpendBidStrategySchema = z
  .object({
    customBiddingAlgorithmId: z
      .string()
      .meta({
        description:
          'The ID of the Custom Bidding Algorithm used by this strategy. Only applicable when performance_goal_type is set to `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CUSTOM_ALGO`.',
      })
      .exactOptional(),
    maxAverageCpmBidAmountMicros: z
      .string()
      .meta({
        description:
          "The maximum average CPM that may be bid, in micros of the advertiser's currency. Must be greater than or equal to a billable unit of the given currency. For example, 1500000 represents 1.5 standard units of the currency.",
      })
      .exactOptional(),
    performanceGoalType: z
      .enum([
        'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_UNSPECIFIED',
        'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPA',
        'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPC',
        'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_VIEWABLE_CPM',
        'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CUSTOM_ALGO',
        'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CIVA',
        'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_IVO_TEN',
        'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_AV_VIEWED',
      ])
      .meta({
        description:
          'Required. The type of the performance goal that the bidding strategy tries to minimize while spending the full budget. `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_VIEWABLE_CPM` is not supported for this strategy.',
      })
      .exactOptional(),
    raiseBidForDeals: z
      .boolean()
      .meta({ description: 'Whether the strategy takes deal floor prices into account.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A strategy that automatically adjusts the bid to optimize a specified performance goal while spending the full budget.',
  })

export type MaximizeSpendBidStrategy = z.infer<typeof MaximizeSpendBidStrategySchema>

export const PerformanceGoalBidStrategySchema = z
  .object({
    customBiddingAlgorithmId: z
      .string()
      .meta({
        description:
          'The ID of the Custom Bidding Algorithm used by this strategy. Only applicable when performance_goal_type is set to `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CUSTOM_ALGO`.',
      })
      .exactOptional(),
    maxAverageCpmBidAmountMicros: z
      .string()
      .meta({
        description:
          "The maximum average CPM that may be bid, in micros of the advertiser's currency. Must be greater than or equal to a billable unit of the given currency. Not applicable when performance_goal_type is set to `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_VIEWABLE_CPM`. For example, 1500000 represents 1.5 standard units of the currency.",
      })
      .exactOptional(),
    performanceGoalAmountMicros: z
      .string()
      .meta({
        description:
          "Required. The performance goal the bidding strategy will attempt to meet or beat, in micros of the advertiser's currency or in micro of the ROAS (Return On Advertising Spend) value which is also based on advertiser's currency. Must be greater than or equal to a billable unit of the given currency and smaller or equal to upper bounds. Each performance_goal_type has its upper bound: * when performance_goal_type is `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPA`, upper bound is 10000.00 USD. * when performance_goal_type is `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPC`, upper bound is 1000.00 USD. * when performance_goal_type is `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_VIEWABLE_CPM`, upper bound is 1000.00 USD. * when performance_goal_type is `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CUSTOM_ALGO`, upper bound is 1000.00 and lower bound is 0.01. Example: If set to `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_VIEWABLE_CPM`, the bid price will be based on the probability that each available impression will be viewable. For example, if viewable CPM target is $2 and an impression is 40% likely to be viewable, the bid price will be $0.80 CPM (40% of $2). For example, 1500000 represents 1.5 standard units of the currency or ROAS value.",
      })
      .exactOptional(),
    performanceGoalType: z
      .enum([
        'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_UNSPECIFIED',
        'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPA',
        'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPC',
        'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_VIEWABLE_CPM',
        'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CUSTOM_ALGO',
        'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CIVA',
        'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_IVO_TEN',
        'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_AV_VIEWED',
      ])
      .meta({
        description:
          'Required. The type of the performance goal that the bidding strategy will try to meet or beat. For line item level usage, the value must be one of: * `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPA` * `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPC` * `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_VIEWABLE_CPM` * `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CUSTOM_ALGO`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A strategy that automatically adjusts the bid to meet or beat a specified performance goal.',
  })

export type PerformanceGoalBidStrategy = z.infer<typeof PerformanceGoalBidStrategySchema>

export const BiddingStrategySchema = z
  .object({
    fixedBid: FixedBidStrategySchema.meta({
      description: 'A strategy that uses a fixed bid price.',
    }).exactOptional(),
    maximizeSpendAutoBid: MaximizeSpendBidStrategySchema.meta({
      description:
        'A strategy that automatically adjusts the bid to optimize to your performance goal while spending the full budget. At insertion order level, the markup_type of line items cannot be set to `PARTNER_REVENUE_MODEL_MARKUP_TYPE_CPM`. In addition, when performance_goal_type is one of: * `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPA` * `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPC` * `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_AV_VIEWED` , the line_item_type of the insertion order line items must be either: * `LINE_ITEM_TYPE_DISPLAY_DEFAULT` * `LINE_ITEM_TYPE_VIDEO_DEFAULT` , and when performance_goal_type is either: * `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CIVA` * `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_IVO_TEN` the line_item_type of the insertion order line items must be `LINE_ITEM_TYPE_VIDEO_DEFAULT`.',
    }).exactOptional(),
    performanceGoalAutoBid: PerformanceGoalBidStrategySchema.meta({
      description:
        'A strategy that automatically adjusts the bid to meet or beat a specified performance goal. It is to be used only for a line item entity.',
    }).exactOptional(),
  })
  .meta({
    description: 'Settings that control the bid strategy. Bid strategy determines the bid price.',
  })

export type BiddingStrategy = z.infer<typeof BiddingStrategySchema>

export const BrowserTargetingOptionDetailsSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'Output only. The display name of the browser.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a targetable browser. This will be populated in the browser_details field when targeting_type is `TARGETING_TYPE_BROWSER`.',
  })

export type BrowserTargetingOptionDetails = z.infer<typeof BrowserTargetingOptionDetailsSchema>

export const PrismaCpeCodeSchema = z
  .object({
    prismaClientCode: z.string().meta({ description: 'The Prisma client code.' }).exactOptional(),
    prismaEstimateCode: z
      .string()
      .meta({ description: 'The Prisma estimate code.' })
      .exactOptional(),
    prismaProductCode: z.string().meta({ description: 'The Prisma product code.' }).exactOptional(),
  })
  .meta({
    description:
      'Google Payments Center supports searching and filtering on the component fields of this code.',
  })

export type PrismaCpeCode = z.infer<typeof PrismaCpeCodeSchema>

export const BudgetSummarySchema = z
  .object({
    externalBudgetId: z
      .string()
      .meta({
        description:
          'Corresponds to the external_budget_id of a campaign budget. If the value is not set in the campaign budget, this field will be empty.',
      })
      .exactOptional(),
    preTaxAmountMicros: z
      .string()
      .meta({
        description:
          "The sum of charges made under this budget before taxes, in micros of the invoice's currency. For example, if currency_code is `USD`, then 1000000 represents one US dollar.",
      })
      .exactOptional(),
    prismaCpeCode: PrismaCpeCodeSchema.meta({
      description:
        'Relevant client, product, and estimate codes from the Mediaocean Prisma tool. Only applicable for campaign budgets with an external_budget_source of EXTERNAL_BUDGET_SOURCE_MEDIA_OCEAN.',
    }).exactOptional(),
    taxAmountMicros: z
      .string()
      .meta({
        description:
          "The amount of tax applied to charges under this budget, in micros of the invoice's currency. For example, if currency_code is `USD`, then 1000000 represents one US dollar.",
      })
      .exactOptional(),
    totalAmountMicros: z
      .string()
      .meta({
        description:
          "The total sum of charges made under this budget, including tax, in micros of the invoice's currency. For example, if currency_code is `USD`, then 1000000 represents one US dollar.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Summarized information of an individual campaign budget.' })

export type BudgetSummary = z.infer<typeof BudgetSummarySchema>

export const CreateAssignedTargetingOptionsRequestSchema = z
  .object({
    assignedTargetingOptions: z
      .array(AssignedTargetingOptionSchema)
      .meta({ description: 'Required. The assigned targeting options to create and add.' })
      .exactOptional(),
    targetingType: z
      .enum([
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
      ])
      .meta({ description: 'Required. Identifies the type of this assigned targeting option.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A request listing which assigned targeting options of a given targeting type should be created and added.',
  })

export type CreateAssignedTargetingOptionsRequest = z.infer<
  typeof CreateAssignedTargetingOptionsRequestSchema
>

export const DeleteAssignedTargetingOptionsRequestSchema = z
  .object({
    assignedTargetingOptionIds: z
      .array(z.string())
      .meta({ description: 'Required. The assigned targeting option IDs to delete.' })
      .exactOptional(),
    targetingType: z
      .enum([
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
      ])
      .meta({ description: 'Required. Identifies the type of this assigned targeting option.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A request listing which assigned targeting options of a given targeting type should be deleted.',
  })

export type DeleteAssignedTargetingOptionsRequest = z.infer<
  typeof DeleteAssignedTargetingOptionsRequestSchema
>

export const BulkEditAdvertiserAssignedTargetingOptionsRequestSchema = z
  .object({
    createRequests: z
      .array(CreateAssignedTargetingOptionsRequestSchema)
      .meta({
        description:
          'The assigned targeting options to create in batch, specified as a list of `CreateAssignedTargetingOptionsRequest`. Supported targeting types: * `TARGETING_TYPE_CHANNEL` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_OMID` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION`',
      })
      .exactOptional(),
    deleteRequests: z
      .array(DeleteAssignedTargetingOptionsRequestSchema)
      .meta({
        description:
          'The assigned targeting options to delete in batch, specified as a list of `DeleteAssignedTargetingOptionsRequest`. Supported targeting types: * `TARGETING_TYPE_CHANNEL` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_OMID` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION`',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for BulkEditAdvertiserAssignedTargetingOptions.' })

export type BulkEditAdvertiserAssignedTargetingOptionsRequest = z.infer<
  typeof BulkEditAdvertiserAssignedTargetingOptionsRequestSchema
>

export const BulkEditAdvertiserAssignedTargetingOptionsResponseSchema = z.object({
  createdAssignedTargetingOptions: z
    .array(AssignedTargetingOptionSchema)
    .meta({
      description:
        'The list of assigned targeting options that have been successfully created. This list will be absent if empty.',
    })
    .exactOptional(),
})

export type BulkEditAdvertiserAssignedTargetingOptionsResponse = z.infer<
  typeof BulkEditAdvertiserAssignedTargetingOptionsResponseSchema
>

export const BulkEditAssignedInventorySourcesRequestSchema = z
  .object({
    advertiserId: z
      .string()
      .meta({
        description:
          'The ID of the advertiser that owns the parent inventory source group. The parent partner does not have access to these assigned inventory sources.',
      })
      .exactOptional(),
    createdAssignedInventorySources: z
      .array(AssignedInventorySourceSchema)
      .meta({
        description:
          'The assigned inventory sources to create in bulk, specified as a list of AssignedInventorySources.',
      })
      .exactOptional(),
    deletedAssignedInventorySources: z
      .array(z.string())
      .meta({
        description:
          'The IDs of the assigned inventory sources to delete in bulk, specified as a list of assigned_inventory_source_ids.',
      })
      .exactOptional(),
    partnerId: z
      .string()
      .meta({
        description:
          'The ID of the partner that owns the inventory source group. Only this partner has write access to these assigned inventory sources.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for AssignedInventorySourceService.BulkEdit.' })

export type BulkEditAssignedInventorySourcesRequest = z.infer<
  typeof BulkEditAssignedInventorySourcesRequestSchema
>

export const BulkEditAssignedInventorySourcesResponseSchema = z
  .object({
    assignedInventorySources: z
      .array(AssignedInventorySourceSchema)
      .meta({
        description:
          'The list of assigned inventory sources that have been successfully created. This list will be absent if empty.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for AssignedInventorySourceService.BulkEdit.' })

export type BulkEditAssignedInventorySourcesResponse = z.infer<
  typeof BulkEditAssignedInventorySourcesResponseSchema
>

export const BulkEditAssignedLocationsRequestSchema = z
  .object({
    createdAssignedLocations: z
      .array(AssignedLocationSchema)
      .meta({
        description:
          'The assigned locations to create in bulk, specified as a list of AssignedLocations.',
      })
      .exactOptional(),
    deletedAssignedLocations: z
      .array(z.string())
      .meta({
        description:
          'The IDs of the assigned locations to delete in bulk, specified as a list of assigned_location_ids.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for AssignedLocationService.BulkEditAssignedLocations.' })

export type BulkEditAssignedLocationsRequest = z.infer<
  typeof BulkEditAssignedLocationsRequestSchema
>

export const BulkEditAssignedLocationsResponseSchema = z
  .object({
    assignedLocations: z
      .array(AssignedLocationSchema)
      .meta({
        description:
          'The list of assigned locations that have been successfully created. This list will be absent if empty.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for AssignedLocationService.BulkEditAssignedLocations.' })

export type BulkEditAssignedLocationsResponse = z.infer<
  typeof BulkEditAssignedLocationsResponseSchema
>

export const BulkEditAssignedTargetingOptionsRequestSchema = z
  .object({
    createRequests: z
      .array(CreateAssignedTargetingOptionsRequestSchema)
      .meta({
        description:
          'The assigned targeting options to create in batch, specified as a list of CreateAssignedTargetingOptionsRequest. Supported targeting types include: * `TARGETING_TYPE_AGE_RANGE` * `TARGETING_TYPE_APP` * `TARGETING_TYPE_APP_CATEGORY` * `TARGETING_TYPE_AUDIENCE_GROUP` * `TARGETING_TYPE_AUDIO_CONTENT_TYPE` * `TARGETING_TYPE_AUTHORIZED_SELLER_STATUS` * `TARGETING_TYPE_BROWSER` * `TARGETING_TYPE_BUSINESS_CHAIN` * `TARGETING_TYPE_CARRIER_AND_ISP` * `TARGETING_TYPE_CATEGORY` * `TARGETING_TYPE_CHANNEL` * `TARGETING_TYPE_CONTENT_DURATION` * `TARGETING_TYPE_CONTENT_GENRE` * `TARGETING_TYPE_CONTENT_INSTREAM_POSITION` * `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION` * `TARGETING_TYPE_CONTENT_STREAM_TYPE` * `TARGETING_TYPE_DAY_AND_TIME` * `TARGETING_TYPE_DEVICE_MAKE_MODEL` * `TARGETING_TYPE_DEVICE_TYPE` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_ENVIRONMENT` * `TARGETING_TYPE_EXCHANGE` * `TARGETING_TYPE_GENDER` * `TARGETING_TYPE_GEO_REGION` * `TARGETING_TYPE_HOUSEHOLD_INCOME` * `TARGETING_TYPE_INVENTORY_SOURCE` * `TARGETING_TYPE_INVENTORY_SOURCE_GROUP` * `TARGETING_TYPE_KEYWORD` * `TARGETING_TYPE_LANGUAGE` * `TARGETING_TYPE_NATIVE_CONTENT_POSITION` * `TARGETING_TYPE_NEGATIVE_KEYWORD_LIST` * `TARGETING_TYPE_OMID` * `TARGETING_TYPE_ON_SCREEN_POSITION` * `TARGETING_TYPE_OPERATING_SYSTEM` * `TARGETING_TYPE_PARENTAL_STATUS` * `TARGETING_TYPE_POI` * `TARGETING_TYPE_PROXIMITY_LOCATION_LIST` * `TARGETING_TYPE_REGIONAL_LOCATION_LIST` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION` * `TARGETING_TYPE_SUB_EXCHANGE` * `TARGETING_TYPE_THIRD_PARTY_VERIFIER` * `TARGETING_TYPE_URL` * `TARGETING_TYPE_USER_REWARDED_CONTENT` * `TARGETING_TYPE_VIDEO_PLAYER_SIZE` * `TARGETING_TYPE_VIEWABILITY`',
      })
      .exactOptional(),
    deleteRequests: z
      .array(DeleteAssignedTargetingOptionsRequestSchema)
      .meta({
        description:
          'The assigned targeting options to delete in batch, specified as a list of DeleteAssignedTargetingOptionsRequest. Supported targeting types include: * `TARGETING_TYPE_AGE_RANGE` * `TARGETING_TYPE_APP` * `TARGETING_TYPE_APP_CATEGORY` * `TARGETING_TYPE_AUDIENCE_GROUP` * `TARGETING_TYPE_AUDIO_CONTENT_TYPE` * `TARGETING_TYPE_AUTHORIZED_SELLER_STATUS` * `TARGETING_TYPE_BROWSER` * `TARGETING_TYPE_BUSINESS_CHAIN` * `TARGETING_TYPE_CARRIER_AND_ISP` * `TARGETING_TYPE_CATEGORY` * `TARGETING_TYPE_CHANNEL` * `TARGETING_TYPE_CONTENT_DURATION` * `TARGETING_TYPE_CONTENT_GENRE` * `TARGETING_TYPE_CONTENT_INSTREAM_POSITION` * `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION` * `TARGETING_TYPE_CONTENT_STREAM_TYPE` * `TARGETING_TYPE_DAY_AND_TIME` * `TARGETING_TYPE_DEVICE_MAKE_MODEL` * `TARGETING_TYPE_DEVICE_TYPE` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_ENVIRONMENT` * `TARGETING_TYPE_EXCHANGE` * `TARGETING_TYPE_GENDER` * `TARGETING_TYPE_GEO_REGION` * `TARGETING_TYPE_HOUSEHOLD_INCOME` * `TARGETING_TYPE_INVENTORY_SOURCE` * `TARGETING_TYPE_INVENTORY_SOURCE_GROUP` * `TARGETING_TYPE_KEYWORD` * `TARGETING_TYPE_LANGUAGE` * `TARGETING_TYPE_NATIVE_CONTENT_POSITION` * `TARGETING_TYPE_NEGATIVE_KEYWORD_LIST` * `TARGETING_TYPE_OMID` * `TARGETING_TYPE_ON_SCREEN_POSITION` * `TARGETING_TYPE_OPERATING_SYSTEM` * `TARGETING_TYPE_PARENTAL_STATUS` * `TARGETING_TYPE_POI` * `TARGETING_TYPE_PROXIMITY_LOCATION_LIST` * `TARGETING_TYPE_REGIONAL_LOCATION_LIST` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION` * `TARGETING_TYPE_SUB_EXCHANGE` * `TARGETING_TYPE_THIRD_PARTY_VERIFIER` * `TARGETING_TYPE_URL` * `TARGETING_TYPE_USER_REWARDED_CONTENT` * `TARGETING_TYPE_VIDEO_PLAYER_SIZE` * `TARGETING_TYPE_VIEWABILITY`',
      })
      .exactOptional(),
    lineItemIds: z
      .array(z.string())
      .meta({ description: 'Required. The ID of the line items whose targeting is being updated.' })
      .exactOptional(),
  })
  .meta({ description: 'Request message for BulkEditLineItemsAssignedTargetingOptions.' })

export type BulkEditAssignedTargetingOptionsRequest = z.infer<
  typeof BulkEditAssignedTargetingOptionsRequestSchema
>

export const StatusSchema = z
  .object({
    code: z
      .int32()
      .meta({ description: 'The status code, which should be an enum value of google.rpc.Code.' })
      .exactOptional(),
    details: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })

export type Status = z.infer<typeof StatusSchema>

export const BulkEditAssignedTargetingOptionsResponseSchema = z.object({
  errors: z
    .array(StatusSchema)
    .meta({ description: 'The error information for each line item that failed to update.' })
    .exactOptional(),
  failedLineItemIds: z
    .array(z.string())
    .meta({ description: 'Output only. The IDs of the line items which failed.', readOnly: true })
    .exactOptional(),
  updatedLineItemIds: z
    .array(z.string())
    .meta({
      description: 'Output only. The IDs of the line items which successfully updated.',
      readOnly: true,
    })
    .exactOptional(),
})

export type BulkEditAssignedTargetingOptionsResponse = z.infer<
  typeof BulkEditAssignedTargetingOptionsResponseSchema
>

export const BulkEditAssignedUserRolesRequestSchema = z
  .object({
    createdAssignedUserRoles: z
      .array(AssignedUserRoleSchema)
      .meta({
        description:
          'The assigned user roles to create in batch, specified as a list of AssignedUserRoles.',
      })
      .exactOptional(),
    deletedAssignedUserRoles: z
      .array(z.string())
      .meta({
        description:
          'The assigned user roles to delete in batch, specified as a list of assigned_user_role_ids. The format of assigned_user_role_id is `entityType-entityid`, for example `partner-123`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for BulkEditAssignedUserRoles.' })

export type BulkEditAssignedUserRolesRequest = z.infer<
  typeof BulkEditAssignedUserRolesRequestSchema
>

export const BulkEditAssignedUserRolesResponseSchema = z.object({
  createdAssignedUserRoles: z
    .array(AssignedUserRoleSchema)
    .meta({
      description:
        'The list of assigned user roles that have been successfully created. This list will be absent if empty.',
    })
    .exactOptional(),
})

export type BulkEditAssignedUserRolesResponse = z.infer<
  typeof BulkEditAssignedUserRolesResponseSchema
>

export const NegativeKeywordSchema = z
  .object({
    keywordValue: z
      .string()
      .meta({
        description:
          'Required. Immutable. The negatively targeted keyword, for example `car insurance`. Must be UTF-8 encoded with a maximum size of 255 bytes. Maximum number of characters is 80. Maximum number of words is 10. Valid characters are restricted to ASCII characters only. The only URL-escaping permitted is for representing whitespace between words. Leading or trailing whitespace is ignored.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Output only. The resource name of the negative keyword.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A negatively targeted keyword that belongs to a negative keyword list.' })

export type NegativeKeyword = z.infer<typeof NegativeKeywordSchema>

export const BulkEditNegativeKeywordsRequestSchema = z
  .object({
    createdNegativeKeywords: z
      .array(NegativeKeywordSchema)
      .meta({
        description:
          'The negative keywords to create in batch, specified as a list of NegativeKeywords.',
      })
      .exactOptional(),
    deletedNegativeKeywords: z
      .array(z.string())
      .meta({
        description:
          'The negative keywords to delete in batch, specified as a list of keyword_values.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for NegativeKeywordService.BulkEditNegativeKeywords.' })

export type BulkEditNegativeKeywordsRequest = z.infer<typeof BulkEditNegativeKeywordsRequestSchema>

export const BulkEditNegativeKeywordsResponseSchema = z
  .object({
    negativeKeywords: z
      .array(NegativeKeywordSchema)
      .meta({
        description:
          'The list of negative keywords that have been successfully created. This list will be absent if empty.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for NegativeKeywordService.BulkEditNegativeKeywords.' })

export type BulkEditNegativeKeywordsResponse = z.infer<
  typeof BulkEditNegativeKeywordsResponseSchema
>

export const BulkEditPartnerAssignedTargetingOptionsRequestSchema = z
  .object({
    createRequests: z
      .array(CreateAssignedTargetingOptionsRequestSchema)
      .meta({
        description:
          'The assigned targeting options to create in batch, specified as a list of `CreateAssignedTargetingOptionsRequest`. Supported targeting types: * `TARGETING_TYPE_CHANNEL`',
      })
      .exactOptional(),
    deleteRequests: z
      .array(DeleteAssignedTargetingOptionsRequestSchema)
      .meta({
        description:
          'The assigned targeting options to delete in batch, specified as a list of `DeleteAssignedTargetingOptionsRequest`. Supported targeting types: * `TARGETING_TYPE_CHANNEL`',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for BulkEditPartnerAssignedTargetingOptions.' })

export type BulkEditPartnerAssignedTargetingOptionsRequest = z.infer<
  typeof BulkEditPartnerAssignedTargetingOptionsRequestSchema
>

export const BulkEditPartnerAssignedTargetingOptionsResponseSchema = z.object({
  createdAssignedTargetingOptions: z
    .array(AssignedTargetingOptionSchema)
    .meta({
      description:
        'The list of assigned targeting options that have been successfully created. This list will be absent if empty.',
    })
    .exactOptional(),
})

export type BulkEditPartnerAssignedTargetingOptionsResponse = z.infer<
  typeof BulkEditPartnerAssignedTargetingOptionsResponseSchema
>

export const SiteSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Output only. The resource name of the site.', readOnly: true })
      .exactOptional(),
    urlOrAppId: z
      .string()
      .meta({
        description:
          'Required. The app ID or URL of the site. Must be UTF-8 encoded with a maximum length of 240 bytes.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A single site. Sites are apps or websites belonging to a channel.' })

export type Site = z.infer<typeof SiteSchema>

export const BulkEditSitesRequestSchema = z
  .object({
    advertiserId: z
      .string()
      .meta({ description: 'The ID of the advertiser that owns the parent channel.' })
      .exactOptional(),
    createdSites: z
      .array(SiteSchema)
      .meta({ description: 'The sites to create in batch, specified as a list of Sites.' })
      .exactOptional(),
    deletedSites: z
      .array(z.string())
      .meta({
        description: 'The sites to delete in batch, specified as a list of site url_or_app_ids.',
      })
      .exactOptional(),
    partnerId: z
      .string()
      .meta({ description: 'The ID of the partner that owns the parent channel.' })
      .exactOptional(),
  })
  .meta({ description: 'Request message for SiteService.BulkEditSites.' })

export type BulkEditSitesRequest = z.infer<typeof BulkEditSitesRequestSchema>

export const BulkEditSitesResponseSchema = z
  .object({
    sites: z
      .array(SiteSchema)
      .meta({
        description:
          'The list of sites that have been successfully created. This list will be absent if empty.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for SiteService.BulkEditSites.' })

export type BulkEditSitesResponse = z.infer<typeof BulkEditSitesResponseSchema>

export const YoutubeAdGroupAssignedTargetingOptionSchema = z
  .object({
    assignedTargetingOption: AssignedTargetingOptionSchema.meta({
      description: 'The assigned targeting option resource.',
    }).exactOptional(),
    youtubeAdGroupId: z
      .string()
      .meta({
        description: 'The ID of the youtube ad group the assigned targeting option is assigned to.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Wrapper object associating an assigned_targeting_option resource and the youtube ad group it is assigned to.',
  })

export type YoutubeAdGroupAssignedTargetingOption = z.infer<
  typeof YoutubeAdGroupAssignedTargetingOptionSchema
>

export const BulkListAdGroupAssignedTargetingOptionsResponseSchema = z.object({
  nextPageToken: z
    .string()
    .meta({
      description:
        'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent call to `BulkListAdGroupAssignedTargetingOptions` to fetch the next page of results. This token will be absent if there are no more youtube_ad_group_assigned_targeting_options to return.',
    })
    .exactOptional(),
  youtubeAdGroupAssignedTargetingOptions: z
    .array(YoutubeAdGroupAssignedTargetingOptionSchema)
    .meta({
      description:
        'The list of wrapper objects, each providing an assigned targeting option and the youtube ad group it is assigned to. This list will be absent if empty.',
    })
    .exactOptional(),
})

export type BulkListAdGroupAssignedTargetingOptionsResponse = z.infer<
  typeof BulkListAdGroupAssignedTargetingOptionsResponseSchema
>

export const BulkListAdvertiserAssignedTargetingOptionsResponseSchema = z.object({
  assignedTargetingOptions: z
    .array(AssignedTargetingOptionSchema)
    .meta({
      description: 'The list of assigned targeting options. This list will be absent if empty.',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent BulkListAdvertiserAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
    })
    .exactOptional(),
})

export type BulkListAdvertiserAssignedTargetingOptionsResponse = z.infer<
  typeof BulkListAdvertiserAssignedTargetingOptionsResponseSchema
>

export const LineItemAssignedTargetingOptionSchema = z
  .object({
    assignedTargetingOption: AssignedTargetingOptionSchema.meta({
      description: 'The assigned targeting option resource.',
    }).exactOptional(),
    lineItemId: z
      .string()
      .meta({
        description: 'The ID of the line item the assigned targeting option is assigned to.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Wrapper object associating an assigned_targeting_option resource and the line item it is assigned to.',
  })

export type LineItemAssignedTargetingOption = z.infer<typeof LineItemAssignedTargetingOptionSchema>

export const BulkListAssignedTargetingOptionsResponseSchema = z.object({
  lineItemAssignedTargetingOptions: z
    .array(LineItemAssignedTargetingOptionSchema)
    .meta({
      description:
        'The list of wrapper objects, each providing an assigned targeting option and the line item it is assigned to. This list will be absent if empty.',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent call to `BulkListAssignedTargetingOptions` to fetch the next page of results. This token will be absent if there are no more line_item_assigned_targeting_options to return.',
    })
    .exactOptional(),
})

export type BulkListAssignedTargetingOptionsResponse = z.infer<
  typeof BulkListAssignedTargetingOptionsResponseSchema
>

export const BulkListCampaignAssignedTargetingOptionsResponseSchema = z
  .object({
    assignedTargetingOptions: z
      .array(AssignedTargetingOptionSchema)
      .meta({
        description: 'The list of assigned targeting options. This list will be absent if empty.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent BulkListCampaignAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for BulkListCampaignAssignedTargetingOptions.' })

export type BulkListCampaignAssignedTargetingOptionsResponse = z.infer<
  typeof BulkListCampaignAssignedTargetingOptionsResponseSchema
>

export const BulkListInsertionOrderAssignedTargetingOptionsResponseSchema = z
  .object({
    assignedTargetingOptions: z
      .array(AssignedTargetingOptionSchema)
      .meta({
        description: 'The list of assigned targeting options. This list will be absent if empty.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent BulkListInsertionOrderAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for BulkListInsertionOrderAssignedTargetingOptions.' })

export type BulkListInsertionOrderAssignedTargetingOptionsResponse = z.infer<
  typeof BulkListInsertionOrderAssignedTargetingOptionsResponseSchema
>

export const LineItemBudgetSchema = z
  .object({
    budgetAllocationType: z
      .enum([
        'LINE_ITEM_BUDGET_ALLOCATION_TYPE_UNSPECIFIED',
        'LINE_ITEM_BUDGET_ALLOCATION_TYPE_AUTOMATIC',
        'LINE_ITEM_BUDGET_ALLOCATION_TYPE_FIXED',
        'LINE_ITEM_BUDGET_ALLOCATION_TYPE_UNLIMITED',
      ])
      .meta({
        description:
          'Required. The type of the budget allocation. `LINE_ITEM_BUDGET_ALLOCATION_TYPE_AUTOMATIC` is only applicable when automatic budget allocation is enabled for the parent insertion order.',
      })
      .exactOptional(),
    budgetUnit: z
      .enum(['BUDGET_UNIT_UNSPECIFIED', 'BUDGET_UNIT_CURRENCY', 'BUDGET_UNIT_IMPRESSIONS'])
      .meta({
        description:
          'Output only. The budget unit specifies whether the budget is currency based or impression based. This value is inherited from the parent insertion order.',
        readOnly: true,
      })
      .exactOptional(),
    maxAmount: z
      .string()
      .meta({
        description:
          "The maximum budget amount the line item will spend. Must be greater than 0. When budget_allocation_type is: * `LINE_ITEM_BUDGET_ALLOCATION_TYPE_AUTOMATIC`, this field is immutable and is set by the system. * `LINE_ITEM_BUDGET_ALLOCATION_TYPE_FIXED`, if budget_unit is: - `BUDGET_UNIT_CURRENCY`, this field represents maximum budget amount to spend, in micros of the advertiser's currency. For example, 1500000 represents 1.5 standard units of the currency. - `BUDGET_UNIT_IMPRESSIONS`, this field represents the maximum number of impressions to serve. * `LINE_ITEM_BUDGET_ALLOCATION_TYPE_UNLIMITED`, this field is not applicable and will be ignored by the system.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Settings that control how budget is allocated.' })

export type LineItemBudget = z.infer<typeof LineItemBudgetSchema>

export const TrackingFloodlightActivityConfigSchema = z
  .object({
    floodlightActivityId: z
      .string()
      .meta({ description: 'Required. The ID of the Floodlight activity.' })
      .exactOptional(),
    postClickLookbackWindowDays: z
      .int32()
      .meta({
        description:
          'Required. The number of days after an ad has been clicked in which a conversion may be counted. Must be between 0 and 90 inclusive.',
      })
      .exactOptional(),
    postViewLookbackWindowDays: z
      .int32()
      .meta({
        description:
          'Required. The number of days after an ad has been viewed in which a conversion may be counted. Must be between 0 and 90 inclusive.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Settings that control the behavior of a single Floodlight activity config.',
  })

export type TrackingFloodlightActivityConfig = z.infer<
  typeof TrackingFloodlightActivityConfigSchema
>

export const ConversionCountingConfigSchema = z
  .object({
    floodlightActivityConfigs: z
      .array(TrackingFloodlightActivityConfigSchema)
      .meta({
        description:
          'The Floodlight activity configs used to track conversions. The number of conversions counted is the sum of all of the conversions counted by all of the Floodlight activity IDs specified in this field.',
      })
      .exactOptional(),
    postViewCountPercentageMillis: z
      .string()
      .meta({
        description:
          'The percentage of post-view conversions to count, in millis (1/1000 of a percent). Must be between 0 and 100000 inclusive. For example, to track 50% of the post-click conversions, set a value of 50000.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Settings that control how conversions are counted. All post-click conversions will be counted. A percentage value can be set for post-view conversions counting.',
  })

export type ConversionCountingConfig = z.infer<typeof ConversionCountingConfigSchema>

export const DateSchema = z
  .object({
    day: z
      .int32()
      .meta({
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      })
      .exactOptional(),
    month: z
      .int32()
      .meta({
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      })
      .exactOptional(),
    year: z
      .int32()
      .meta({
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  })

export type Date = z.infer<typeof DateSchema>

export const DateRangeSchema = z
  .object({
    endDate: DateSchema.meta({
      description:
        'The upper bound of the date range, inclusive. Must specify a positive value for `year`, `month`, and `day`.',
    }).exactOptional(),
    startDate: DateSchema.meta({
      description:
        'The lower bound of the date range, inclusive. Must specify a positive value for `year`, `month`, and `day`.',
    }).exactOptional(),
  })
  .meta({ description: 'A date range.' })

export type DateRange = z.infer<typeof DateRangeSchema>

export const LineItemFlightSchema = z
  .object({
    dateRange: DateRangeSchema.meta({
      description:
        "The flight start and end dates of the line item. They are resolved relative to the parent advertiser's time zone. * Required when flight_date_type is `LINE_ITEM_FLIGHT_DATE_TYPE_CUSTOM`. Output only otherwise. * When creating a new flight, both `start_date` and `end_date` must be in the future. * An existing flight with a `start_date` in the past has a mutable `end_date` but an immutable `start_date`. * `end_date` must be the `start_date` or later, both before the year 2037.",
    }).exactOptional(),
    flightDateType: z
      .enum([
        'LINE_ITEM_FLIGHT_DATE_TYPE_UNSPECIFIED',
        'LINE_ITEM_FLIGHT_DATE_TYPE_INHERITED',
        'LINE_ITEM_FLIGHT_DATE_TYPE_CUSTOM',
      ])
      .meta({ description: "Required. The type of the line item's flight dates." })
      .exactOptional(),
  })
  .meta({ description: 'Settings that control the active duration of a line item.' })

export type LineItemFlight = z.infer<typeof LineItemFlightSchema>

export const FrequencyCapSchema = z
  .object({
    maxImpressions: z
      .int32()
      .meta({
        description:
          'The maximum number of times a user may be shown the same ad during this period. Must be greater than 0. Required when unlimited is `false` and max_views is not set.',
      })
      .exactOptional(),
    maxViews: z
      .int32()
      .meta({
        description:
          'The maximum number of times a user may click-through or fully view an ad during this period until it is no longer served to them. Must be greater than 0. Only applicable to YouTube and Partners resources. Required when unlimited is `false` and max_impressions is not set.',
      })
      .exactOptional(),
    timeUnit: z
      .enum([
        'TIME_UNIT_UNSPECIFIED',
        'TIME_UNIT_LIFETIME',
        'TIME_UNIT_MONTHS',
        'TIME_UNIT_WEEKS',
        'TIME_UNIT_DAYS',
        'TIME_UNIT_HOURS',
        'TIME_UNIT_MINUTES',
      ])
      .meta({
        description:
          'The time unit in which the frequency cap will be applied. Required when unlimited is `false`.',
      })
      .exactOptional(),
    timeUnitCount: z
      .int32()
      .meta({
        description:
          'The number of time_unit the frequency cap will last. Required when unlimited is `false`. The following restrictions apply based on the value of time_unit: * `TIME_UNIT_LIFETIME` - this field is output only and will default to 1 * `TIME_UNIT_MONTHS` - must be between 1 and 2 * `TIME_UNIT_WEEKS` - must be between 1 and 4 * `TIME_UNIT_DAYS` - must be between 1 and 6 * `TIME_UNIT_HOURS` - must be between 1 and 23 * `TIME_UNIT_MINUTES` - must be between 1 and 59',
      })
      .exactOptional(),
    unlimited: z
      .boolean()
      .meta({
        description:
          'Whether unlimited frequency capping is applied. When this field is set to `true`, the remaining frequency cap fields are not applicable.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Settings that control the number of times a user may be shown with the same ad during a given time period.',
  })

export type FrequencyCap = z.infer<typeof FrequencyCapSchema>

export const MobileAppSchema = z
  .object({
    appId: z
      .string()
      .meta({
        description:
          "Required. The ID of the app provided by the platform store. Android apps are identified by the bundle ID used by Android's Play store, such as `com.google.android.gm`. iOS apps are identified by a nine-digit app ID used by Apple's App store, such as `422689480`.",
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Output only. The app name.', readOnly: true })
      .exactOptional(),
    platform: z
      .enum(['PLATFORM_UNSPECIFIED', 'IOS', 'ANDROID'])
      .meta({ description: 'Output only. The app platform.', readOnly: true })
      .exactOptional(),
    publisher: z
      .string()
      .meta({ description: 'Output only. The app publisher.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A mobile app promoted by a mobile app install line item.' })

export type MobileApp = z.infer<typeof MobileAppSchema>

export const PacingSchema = z
  .object({
    dailyMaxImpressions: z
      .string()
      .meta({
        description:
          'Maximum number of impressions to serve every day. Applicable when the budget is impression based. Must be greater than 0.',
      })
      .exactOptional(),
    dailyMaxMicros: z
      .string()
      .meta({
        description:
          "Maximum currency amount to spend every day in micros of advertiser's currency. Applicable when the budget is currency based. Must be greater than 0. For example, for 1.5 standard unit of the currency, set this field to 1500000. The value assigned will be rounded to whole billable units for the relevant currency by the following rules: any positive value less than a single billable unit will be rounded up to one billable unit and any value larger than a single billable unit will be rounded down to the nearest billable value. For example, if the currency's billable unit is 0.01, and this field is set to 10257770, it will round down to 10250000, a value of 10.25. If set to 505, it will round up to 10000, a value of 0.01.",
      })
      .exactOptional(),
    pacingPeriod: z
      .enum(['PACING_PERIOD_UNSPECIFIED', 'PACING_PERIOD_DAILY', 'PACING_PERIOD_FLIGHT'])
      .meta({
        description:
          'Required. The time period in which the pacing budget will be spent. When automatic budget allocation is enabled at the insertion order via auto_budget_allocation, this field is output only and defaults to `PACING_PERIOD_FLIGHT`.',
      })
      .exactOptional(),
    pacingType: z
      .enum([
        'PACING_TYPE_UNSPECIFIED',
        'PACING_TYPE_AHEAD',
        'PACING_TYPE_ASAP',
        'PACING_TYPE_EVEN',
      ])
      .meta({
        description:
          'Required. The type of pacing that defines how the budget amount will be spent across the pacing_period.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Settings that control the rate at which a budget is spent.' })

export type Pacing = z.infer<typeof PacingSchema>

export const PartnerCostSchema = z
  .object({
    costType: z
      .enum([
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
      ])
      .meta({ description: 'Required. The type of the partner cost.' })
      .exactOptional(),
    feeAmount: z
      .string()
      .meta({
        description:
          "The CPM fee amount in micros of advertiser's currency. Applicable when the fee_type is `PARTNER_FEE_TYPE_CPM_FEE`. Must be greater than or equal to 0. For example, for 1.5 standard unit of the advertiser's currency, set this field to 1500000.",
      })
      .exactOptional(),
    feePercentageMillis: z
      .string()
      .meta({
        description:
          'The media fee percentage in millis (1/1000 of a percent). Applicable when the fee_type is `PARTNER_FEE_TYPE_MEDIA_FEE`. Must be greater than or equal to 0. For example: 100 represents 0.1%.',
      })
      .exactOptional(),
    feeType: z
      .enum([
        'PARTNER_COST_FEE_TYPE_UNSPECIFIED',
        'PARTNER_COST_FEE_TYPE_CPM_FEE',
        'PARTNER_COST_FEE_TYPE_MEDIA_FEE',
      ])
      .meta({ description: 'Required. The fee type for this partner cost.' })
      .exactOptional(),
    invoiceType: z
      .enum([
        'PARTNER_COST_INVOICE_TYPE_UNSPECIFIED',
        'PARTNER_COST_INVOICE_TYPE_DV360',
        'PARTNER_COST_INVOICE_TYPE_PARTNER',
      ])
      .meta({
        description:
          'The invoice type for this partner cost. * Required when cost_type is one of: - `PARTNER_COST_TYPE_ADLOOX` - `PARTNER_COST_TYPE_DOUBLE_VERIFY` - `PARTNER_COST_TYPE_INTEGRAL_AD_SCIENCE`. * Output only for other types.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Settings that control a partner cost. A partner cost is any type of expense involved in running a campaign, other than the costs of purchasing impressions (which is called the media cost) and using third-party audience segment data (data fee). Some examples of partner costs include the fees for using DV360, a third-party ad server, or a third-party ad serving verification service.',
  })

export type PartnerCost = z.infer<typeof PartnerCostSchema>

export const PartnerRevenueModelSchema = z
  .object({
    markupAmount: z
      .string()
      .meta({
        description:
          "Required. The markup amount of the partner revenue model. Must be greater than or equal to 0. * When the markup_type is set to be `PARTNER_REVENUE_MODEL_MARKUP_TYPE_CPM`, this field represents the CPM markup in micros of advertiser's currency. For example, 1500000 represents 1.5 standard units of the currency. * When the markup_type is set to be `PARTNER_REVENUE_MODEL_MARKUP_TYPE_MEDIA_COST_MARKUP`, this field represents the media cost percent markup in millis. For example, 100 represents 0.1% (decimal 0.001). * When the markup_type is set to be `PARTNER_REVENUE_MODEL_MARKUP_TYPE_TOTAL_MEDIA_COST_MARKUP`, this field represents the total media cost percent markup in millis. For example, 100 represents 0.1% (decimal 0.001).",
      })
      .exactOptional(),
    markupType: z
      .enum([
        'PARTNER_REVENUE_MODEL_MARKUP_TYPE_UNSPECIFIED',
        'PARTNER_REVENUE_MODEL_MARKUP_TYPE_CPM',
        'PARTNER_REVENUE_MODEL_MARKUP_TYPE_MEDIA_COST_MARKUP',
        'PARTNER_REVENUE_MODEL_MARKUP_TYPE_TOTAL_MEDIA_COST_MARKUP',
      ])
      .meta({ description: 'Required. The markup type of the partner revenue model.' })
      .exactOptional(),
  })
  .meta({ description: 'Settings that control how partner revenue is calculated.' })

export type PartnerRevenueModel = z.infer<typeof PartnerRevenueModelSchema>

export const TargetingExpansionConfigSchema = z
  .object({
    excludeFirstPartyAudience: z
      .boolean()
      .meta({
        description:
          'Required. Whether to exclude first-party audiences from use in targeting expansion or optimized targeting. Similar audiences of the excluded first-party lists will not be excluded. Only applicable when a first-party audience is positively targeted (directly or included in a combined audience), otherwise this selection will be ignored. Beginning **March 25, 2023**, this field may be deprecated with the replacement of targeting expansion with [optimized targeting](//support.google.com/displayvideo/answer/12060859). Upon deprecation, this field will be set to `false`. If this field is set to `true` when deprecated, all positive first-party audience targeting assigned to this line item will be replaced with negative targeting of the same first-party audiences to ensure the continued exclusion of those audiences. This field will be deprecated for all partners by early May 2023.',
      })
      .exactOptional(),
    targetingExpansionLevel: z
      .enum([
        'TARGETING_EXPANSION_LEVEL_UNSPECIFIED',
        'NO_EXPANSION',
        'LEAST_EXPANSION',
        'SOME_EXPANSION',
        'BALANCED_EXPANSION',
        'MORE_EXPANSION',
        'MOST_EXPANSION',
      ])
      .meta({
        description:
          'Required. Magnitude of expansion for applicable targeting under this line item. Beginning **March 25, 2023**, the behavior of this field may change in the following ways with the replacement of targeting expansion with [optimized targeting](//support.google.com/displayvideo/answer/12060859): * This field will represent the optimized targeting checkbox, with a `NO_EXPANSION` value representing optimized targeting turned off and a `LEAST_EXPANSION` value representing optimized targeting turned on. * `NO_EXPANSION` will be the default value for the field and will be automatically assigned if you do not set the field. * If you set the field to any value other than `NO_EXPANSION`, it will automatically be set to `LEAST_EXPANSION`. This behavior will be rolled out to all partners by early May 2023.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Settings that control the targeting expansion of the line item. Targeting expansion allows the line item to reach a larger audience based on the original audience list and the targeting expansion level. Beginning **March 25, 2023**, these settings may represent the [optimized targeting feature](//support.google.com/displayvideo/answer/12060859) in place of targeting expansion. This feature will be rolled out to all partners by early May 2023.',
  })

export type TargetingExpansionConfig = z.infer<typeof TargetingExpansionConfigSchema>

export const YoutubeAndPartnersBiddingStrategySchema = z
  .object({
    adGroupEffectiveTargetCpaSource: z
      .enum(['BIDDING_SOURCE_UNSPECIFIED', 'BIDDING_SOURCE_LINE_ITEM', 'BIDDING_SOURCE_AD_GROUP'])
      .meta({
        description: 'Output only. Source of the effective targetCpa value for AdGroup.',
        readOnly: true,
      })
      .exactOptional(),
    adGroupEffectiveTargetCpaValue: z
      .string()
      .meta({
        description:
          "Output only. The effective targetCpa for AdGroup, in micros of advertiser's currency.",
        readOnly: true,
      })
      .exactOptional(),
    type: z
      .enum([
        'YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_UNSPECIFIED',
        'YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_MANUAL_CPV',
        'YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_MANUAL_CPM',
        'YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_TARGET_CPA',
        'YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_TARGET_CPM',
        'YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_MAXIMIZE_LIFT',
        'YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_MAXIMIZE_CONVERSIONS',
      ])
      .meta({ description: 'The type of the bidding strategy.' })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'The value used by the bidding strategy. When the bidding strategy is assigned at the line item level, this field is only applicable for the following strategy types: * `YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_TARGET_CPA` When the bidding strategy is assigned at the ad group level, this field is only applicable for the following strategy types: * `YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_MANUAL_CPM` * `YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_MANUAL_CPV` * `YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_TARGET_CPA` * `YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_TARGET_CPM` If not using an applicable strategy, the value of this field will be 0.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Settings that control the bid strategy for YouTube and Partners resources.',
  })

export type YoutubeAndPartnersBiddingStrategy = z.infer<
  typeof YoutubeAndPartnersBiddingStrategySchema
>

export const YoutubeAndPartnersInventorySourceConfigSchema = z
  .object({
    includeYoutubeSearch: z
      .boolean()
      .meta({ description: 'Whether to target inventory on the YouTube search results page.' })
      .exactOptional(),
    includeYoutubeVideoPartners: z
      .boolean()
      .meta({
        description:
          'Whether to target inventory on a collection of partner sites and apps that follow the same brand safety standards as YouTube.',
      })
      .exactOptional(),
    includeYoutubeVideos: z
      .boolean()
      .meta({
        description:
          'Whether to target inventory of channels and videos on YouTube and YouTube videos embedded on other sites.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Settings that control what YouTube related inventories the YouTube and Partners line item will target.',
  })

export type YoutubeAndPartnersInventorySourceConfig = z.infer<
  typeof YoutubeAndPartnersInventorySourceConfigSchema
>

export const TargetFrequencySchema = z
  .object({
    targetCount: z
      .string()
      .meta({
        description:
          'The target number of times, on average, the ads will be shown to the same person in the timespan dictated by time_unit and time_unit_count.',
      })
      .exactOptional(),
    timeUnit: z
      .enum([
        'TIME_UNIT_UNSPECIFIED',
        'TIME_UNIT_LIFETIME',
        'TIME_UNIT_MONTHS',
        'TIME_UNIT_WEEKS',
        'TIME_UNIT_DAYS',
        'TIME_UNIT_HOURS',
        'TIME_UNIT_MINUTES',
      ])
      .meta({
        description:
          'The unit of time in which the target frequency will be applied. The following time unit is applicable: * `TIME_UNIT_WEEKS`',
      })
      .exactOptional(),
    timeUnitCount: z
      .int32()
      .meta({
        description:
          'The number of time_unit the target frequency will last. The following restrictions apply based on the value of time_unit: * `TIME_UNIT_WEEKS` - must be 1',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Setting that controls the average number of times the ads will show to the same person over a certain period of time.',
  })

export type TargetFrequency = z.infer<typeof TargetFrequencySchema>

export const ThirdPartyVendorConfigSchema = z
  .object({
    placementId: z
      .string()
      .meta({
        description:
          'The ID used by the platform of the third-party vendor to identify the line item.',
      })
      .exactOptional(),
    vendor: z
      .enum([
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
      ])
      .meta({ description: 'The third-party measurement vendor.' })
      .exactOptional(),
  })
  .meta({
    description: 'Settings that control how third-party measurement vendors are configured.',
  })

export type ThirdPartyVendorConfig = z.infer<typeof ThirdPartyVendorConfigSchema>

export const YoutubeAndPartnersThirdPartyMeasurementSettingsSchema = z
  .object({
    brandLiftVendorConfigs: z
      .array(ThirdPartyVendorConfigSchema)
      .meta({
        description:
          'The third-party vendors measuring brand lift. The following third-party vendors are applicable: * `THIRD_PARTY_VENDOR_DYNATA` * `THIRD_PARTY_VENDOR_KANTAR`',
      })
      .exactOptional(),
    brandSafetyVendorConfigs: z
      .array(ThirdPartyVendorConfigSchema)
      .meta({
        description:
          'The third-party vendors measuring brand safety. The following third-party vendors are applicable: * `THIRD_PARTY_VENDOR_ZERF` * `THIRD_PARTY_VENDOR_DOUBLE_VERIFY` * `THIRD_PARTY_VENDOR_INTEGRAL_AD_SCIENCE`',
      })
      .exactOptional(),
    reachVendorConfigs: z
      .array(ThirdPartyVendorConfigSchema)
      .meta({
        description:
          'The third-party vendors measuring reach. The following third-party vendors are applicable: * `THIRD_PARTY_VENDOR_NIELSEN` * `THIRD_PARTY_VENDOR_COMSCORE` * `THIRD_PARTY_VENDOR_KANTAR`',
      })
      .exactOptional(),
    viewabilityVendorConfigs: z
      .array(ThirdPartyVendorConfigSchema)
      .meta({
        description:
          'The third-party vendors measuring viewability. The following third-party vendors are applicable: * `THIRD_PARTY_VENDOR_MOAT` * `THIRD_PARTY_VENDOR_DOUBLE_VERIFY` * `THIRD_PARTY_VENDOR_INTEGRAL_AD_SCIENCE` * `THIRD_PARTY_VENDOR_COMSCORE` * `THIRD_PARTY_VENDOR_TELEMETRY` * `THIRD_PARTY_VENDOR_MEETRICS`',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Settings that control what third-party vendors are measuring specific line item metrics.',
  })

export type YoutubeAndPartnersThirdPartyMeasurementSettings = z.infer<
  typeof YoutubeAndPartnersThirdPartyMeasurementSettingsSchema
>

export const VideoAdSequenceStepSchema = z
  .object({
    adGroupId: z
      .string()
      .meta({ description: 'The ID of the corresponding ad group of the step.' })
      .exactOptional(),
    interactionType: z
      .enum([
        'INTERACTION_TYPE_UNSPECIFIED',
        'INTERACTION_TYPE_PAID_VIEW',
        'INTERACTION_TYPE_SKIP',
        'INTERACTION_TYPE_IMPRESSION',
        'INTERACTION_TYPE_ENGAGED_IMPRESSION',
      ])
      .meta({
        description:
          'The interaction on the previous step that will lead the viewer to this step. The first step does not have interaction_type.',
      })
      .exactOptional(),
    previousStepId: z
      .string()
      .meta({
        description: 'The ID of the previous step. The first step does not have previous step.',
      })
      .exactOptional(),
    stepId: z.string().meta({ description: 'The ID of the step.' }).exactOptional(),
  })
  .meta({ description: 'The detail of a single step in a VideoAdSequence.' })

export type VideoAdSequenceStep = z.infer<typeof VideoAdSequenceStepSchema>

export const VideoAdSequenceSettingsSchema = z
  .object({
    minimumDuration: z
      .enum([
        'VIDEO_AD_SEQUENCE_MINIMUM_DURATION_UNSPECIFIED',
        'VIDEO_AD_SEQUENCE_MINIMUM_DURATION_WEEK',
        'VIDEO_AD_SEQUENCE_MINIMUM_DURATION_MONTH',
      ])
      .meta({
        description: 'The minimum time interval before the same user sees this sequence again.',
      })
      .exactOptional(),
    steps: z
      .array(VideoAdSequenceStepSchema)
      .meta({ description: 'The steps of which the sequence consists.' })
      .exactOptional(),
  })
  .meta({ description: 'Settings related to VideoAdSequence.' })

export type VideoAdSequenceSettings = z.infer<typeof VideoAdSequenceSettingsSchema>

export const YoutubeAndPartnersSettingsSchema = z
  .object({
    biddingStrategy: YoutubeAndPartnersBiddingStrategySchema.meta({
      description: 'The bidding strategy of the YouTube and Partners line item.',
    }).exactOptional(),
    contentCategory: z
      .enum([
        'YOUTUBE_AND_PARTNERS_CONTENT_CATEGORY_UNSPECIFIED',
        'YOUTUBE_AND_PARTNERS_CONTENT_CATEGORY_STANDARD',
        'YOUTUBE_AND_PARTNERS_CONTENT_CATEGORY_EXPANDED',
        'YOUTUBE_AND_PARTNERS_CONTENT_CATEGORY_LIMITED',
      ])
      .meta({
        description: 'The kind of content on which the YouTube and Partners ads will be shown.',
      })
      .exactOptional(),
    inventorySourceSettings: YoutubeAndPartnersInventorySourceConfigSchema.meta({
      description:
        'Settings that control what YouTube and Partners inventories the line item will target.',
    }).exactOptional(),
    leadFormId: z
      .string()
      .meta({ description: 'The ID of the form to generate leads.' })
      .exactOptional(),
    linkedMerchantId: z
      .string()
      .meta({
        description: 'The ID of the merchant which is linked to the line item for product feed.',
      })
      .exactOptional(),
    relatedVideoIds: z
      .array(z.string())
      .meta({
        description:
          'The IDs of the videos appear below the primary video ad when the ad is playing in the YouTube app on mobile devices.',
      })
      .exactOptional(),
    targetFrequency: TargetFrequencySchema.meta({
      description:
        'The average number of times you want ads from this line item to show to the same person over a certain period of time.',
    }).exactOptional(),
    thirdPartyMeasurementSettings: YoutubeAndPartnersThirdPartyMeasurementSettingsSchema.meta({
      description: 'The third-party measurement settings of the line item.',
    }).exactOptional(),
    videoAdSequenceSettings: VideoAdSequenceSettingsSchema.meta({
      description: 'The settings related to VideoAdSequence.',
    }).exactOptional(),
    viewFrequencyCap: FrequencyCapSchema.meta({
      description:
        'The view frequency cap settings of the line item. The max_views field in this settings object must be used if assigning a limited cap.',
    }).exactOptional(),
  })
  .meta({ description: 'Settings for YouTube and Partners line items.' })

export type YoutubeAndPartnersSettings = z.infer<typeof YoutubeAndPartnersSettingsSchema>

export const LineItemSchema = z
  .object({
    advertiserId: z
      .string()
      .meta({
        description: 'Output only. The unique ID of the advertiser the line item belongs to.',
        readOnly: true,
      })
      .exactOptional(),
    bidStrategy: BiddingStrategySchema.meta({
      description: 'Required. The bidding strategy of the line item.',
    }).exactOptional(),
    budget: LineItemBudgetSchema.meta({
      description: 'Required. The budget allocation setting of the line item.',
    }).exactOptional(),
    campaignId: z
      .string()
      .meta({
        description: 'Output only. The unique ID of the campaign that the line item belongs to.',
        readOnly: true,
      })
      .exactOptional(),
    conversionCounting: ConversionCountingConfigSchema.meta({
      description: 'The conversion tracking setting of the line item.',
    }).exactOptional(),
    creativeIds: z
      .array(z.string())
      .meta({ description: 'The IDs of the creatives associated with the line item.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Required. The display name of the line item. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      })
      .exactOptional(),
    entityStatus: z
      .enum([
        'ENTITY_STATUS_UNSPECIFIED',
        'ENTITY_STATUS_ACTIVE',
        'ENTITY_STATUS_ARCHIVED',
        'ENTITY_STATUS_DRAFT',
        'ENTITY_STATUS_PAUSED',
        'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
      ])
      .meta({
        description:
          "Required. Controls whether or not the line item can spend its budget and bid on inventory. * For CreateLineItem method, only `ENTITY_STATUS_DRAFT` is allowed. To activate a line item, use UpdateLineItem method and update the status to `ENTITY_STATUS_ACTIVE` after creation. * A line item cannot be changed back to `ENTITY_STATUS_DRAFT` status from any other status. * If the line item's parent insertion order is not active, the line item can't spend its budget even if its own status is `ENTITY_STATUS_ACTIVE`.",
      })
      .exactOptional(),
    excludeNewExchanges: z
      .boolean()
      .meta({
        description:
          'Whether to exclude new exchanges from automatically being targeted by the line item. This field is false by default.',
      })
      .exactOptional(),
    flight: LineItemFlightSchema.meta({
      description: "Required. The start and end time of the line item's flight.",
    }).exactOptional(),
    frequencyCap: FrequencyCapSchema.meta({
      description:
        'Required. The impression frequency cap settings of the line item. The max_impressions field in this settings object must be used if assigning a limited cap.',
    }).exactOptional(),
    insertionOrderId: z
      .string()
      .meta({
        description:
          'Required. Immutable. The unique ID of the insertion order that the line item belongs to.',
      })
      .exactOptional(),
    integrationDetails: IntegrationDetailsSchema.meta({
      description: 'Integration details of the line item.',
    }).exactOptional(),
    lineItemId: z
      .string()
      .meta({
        description: 'Output only. The unique ID of the line item. Assigned by the system.',
        readOnly: true,
      })
      .exactOptional(),
    lineItemType: z
      .enum([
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
      ])
      .meta({ description: 'Required. Immutable. The type of the line item.' })
      .exactOptional(),
    mobileApp: MobileAppSchema.meta({
      description:
        'The mobile app promoted by the line item. This is applicable only when line_item_type is either `LINE_ITEM_TYPE_DISPLAY_MOBILE_APP_INSTALL` or `LINE_ITEM_TYPE_VIDEO_MOBILE_APP_INSTALL`.',
    }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. The resource name of the line item.', readOnly: true })
      .exactOptional(),
    pacing: PacingSchema.meta({
      description: 'Required. The budget spending speed setting of the line item.',
    }).exactOptional(),
    partnerCosts: z
      .array(PartnerCostSchema)
      .meta({
        description:
          'The partner costs associated with the line item. If absent or empty in CreateLineItem method, the newly created line item will inherit partner costs from its parent insertion order.',
      })
      .exactOptional(),
    partnerRevenueModel: PartnerRevenueModelSchema.meta({
      description: 'Required. The partner revenue model setting of the line item.',
    }).exactOptional(),
    reservationType: z
      .enum([
        'RESERVATION_TYPE_UNSPECIFIED',
        'RESERVATION_TYPE_NOT_GUARANTEED',
        'RESERVATION_TYPE_PROGRAMMATIC_GUARANTEED',
        'RESERVATION_TYPE_TAG_GUARANTEED',
        'RESERVATION_TYPE_PETRA_VIRAL',
        'RESERVATION_TYPE_INSTANT_RESERVE',
      ])
      .meta({ description: 'Output only. The reservation type of the line item.', readOnly: true })
      .exactOptional(),
    targetingExpansion: TargetingExpansionConfigSchema.meta({
      description:
        'The [targeting expansion](//support.google.com/displayvideo/answer/10191558) settings of the line item. This config is only applicable when eligible audience list targeting is assigned to the line item. Beginning **March 25, 2023**, these settings may represent the [optimized targeting feature](//support.google.com/displayvideo/answer/12060859) in place of targeting expansion. This feature will be rolled out to all partners by early May 2023.',
    }).exactOptional(),
    updateTime: z
      .string()
      .meta({
        description:
          'Output only. The timestamp when the line item was last updated. Assigned by the system.',
        readOnly: true,
      })
      .exactOptional(),
    warningMessages: z
      .array(
        z.enum([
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
      )
      .meta({
        description:
          'Output only. The warning messages generated by the line item. These warnings do not block saving the line item, but some may block the line item from running.',
        readOnly: true,
      })
      .exactOptional(),
    youtubeAndPartnersSettings: YoutubeAndPartnersSettingsSchema.meta({
      description: 'Output only. Settings specific to YouTube and Partners line items.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'A single line item.' })

export type LineItem = z.infer<typeof LineItemSchema>

export const BulkUpdateLineItemsRequestSchema = z
  .object({
    lineItemIds: z
      .array(z.string())
      .meta({ description: 'Required. IDs of line items to update.' })
      .exactOptional(),
    targetLineItem: LineItemSchema.meta({
      description:
        'Required. A line item object containing the fields to be updated and the new values to assign to all line items specified in line_item_ids."',
    }).exactOptional(),
    updateMask: z
      .string()
      .meta({
        description:
          'Required. A field mask identifying which fields to update. Only the following fields are currently supported: * entityStatus',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for LineItemService.BulkUpdateLineItems.' })

export type BulkUpdateLineItemsRequest = z.infer<typeof BulkUpdateLineItemsRequestSchema>

export const BulkUpdateLineItemsResponseSchema = z
  .object({
    errors: z
      .array(StatusSchema)
      .meta({ description: 'Errors returned by line items that failed to update.' })
      .exactOptional(),
    failedLineItemIds: z
      .array(z.string())
      .meta({ description: 'The IDs of line items that failed to update.' })
      .exactOptional(),
    skippedLineItemIds: z
      .array(z.string())
      .meta({
        description:
          'The IDs of line items that are skipped for updates. For example, unnecessary mutates that will result in effectively no changes to line items will be skipped and corresponding line item IDs can be tracked here.',
      })
      .exactOptional(),
    updatedLineItemIds: z
      .array(z.string())
      .meta({ description: 'The IDs of successfully updated line items.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for LineItemService.BulkUpdateLineItems.' })

export type BulkUpdateLineItemsResponse = z.infer<typeof BulkUpdateLineItemsResponseSchema>

export const DimensionsSchema = z
  .object({
    heightPixels: z.int32().meta({ description: 'The height in pixels.' }).exactOptional(),
    widthPixels: z.int32().meta({ description: 'The width in pixels.' }).exactOptional(),
  })
  .meta({ description: 'Dimensions.' })

export type Dimensions = z.infer<typeof DimensionsSchema>

export const ImageAssetSchema = z
  .object({
    fileSize: z
      .string()
      .meta({ description: 'File size of the image asset in bytes.' })
      .exactOptional(),
    fullSize: DimensionsSchema.meta({
      description: 'Metadata for this image at its original size.',
    }).exactOptional(),
    mimeType: z.string().meta({ description: 'MIME type of the image asset.' }).exactOptional(),
  })
  .meta({ description: 'Meta data of an image asset.' })

export type ImageAsset = z.infer<typeof ImageAssetSchema>

export const CommonInStreamAttributeSchema = z
  .object({
    actionButtonLabel: z
      .string()
      .meta({ description: 'The text on the call-to-action button.' })
      .exactOptional(),
    actionHeadline: z
      .string()
      .meta({ description: 'The headline of the call-to-action banner.' })
      .exactOptional(),
    companionBanner: ImageAssetSchema.meta({
      description: 'The image which shows next to the video ad.',
    }).exactOptional(),
    displayUrl: z
      .string()
      .meta({ description: 'The webpage address that appears with the ad.' })
      .exactOptional(),
    finalUrl: z
      .string()
      .meta({
        description: 'The URL address of the webpage that people reach after they click the ad.',
      })
      .exactOptional(),
    trackingUrl: z
      .string()
      .meta({ description: 'The URL address loaded in the background for tracking purposes.' })
      .exactOptional(),
    video: YoutubeVideoDetailsSchema.meta({
      description: 'The YouTube video of the ad.',
    }).exactOptional(),
  })
  .meta({ description: 'Common attributes for in-stream, non-skippable and bumper ads.' })

export type CommonInStreamAttribute = z.infer<typeof CommonInStreamAttributeSchema>

export const BumperAdSchema = z
  .object({
    commonInStreamAttribute: CommonInStreamAttributeSchema.meta({
      description: 'Common ad attributes.',
    }).exactOptional(),
  })
  .meta({ description: 'Details for a bumper ad.' })

export type BumperAd = z.infer<typeof BumperAdSchema>

export const BusinessChainSearchTermsSchema = z
  .object({
    businessChainQuery: z
      .string()
      .meta({
        description:
          'The search query for the desired business chain. The query must be the full name of the business, e.g. "KFC", "mercedes-benz".',
      })
      .exactOptional(),
    regionQuery: z
      .string()
      .meta({
        description: 'The search query for the desired geo region, e.g. "Seattle", "United State".',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Search terms for Business Chain targeting options. At least one of the field should be populated.',
  })

export type BusinessChainSearchTerms = z.infer<typeof BusinessChainSearchTermsSchema>

export const BusinessChainTargetingOptionDetailsSchema = z
  .object({
    businessChain: z
      .string()
      .meta({
        description:
          'Output only. The display name of the business chain, e.g. "KFC", "Chase Bank".',
        readOnly: true,
      })
      .exactOptional(),
    geoRegion: z
      .string()
      .meta({
        description:
          'Output only. The display name of the geographic region, e.g. "Ontario, Canada".',
        readOnly: true,
      })
      .exactOptional(),
    geoRegionType: z
      .enum([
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
      ])
      .meta({ description: 'Output only. The type of the geographic region.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a targetable business chain within a geo region. This will be populated in the business_chain_details field when targeting_type is `TARGETING_TYPE_BUSINESS_CHAIN`.',
  })

export type BusinessChainTargetingOptionDetails = z.infer<
  typeof BusinessChainTargetingOptionDetailsSchema
>

export const PrismaConfigSchema = z
  .object({
    prismaCpeCode: PrismaCpeCodeSchema.meta({
      description:
        'Required. Relevant client, product, and estimate codes from the Mediaocean Prisma tool.',
    }).exactOptional(),
    prismaType: z
      .enum([
        'PRISMA_TYPE_UNSPECIFIED',
        'PRISMA_TYPE_DISPLAY',
        'PRISMA_TYPE_SEARCH',
        'PRISMA_TYPE_VIDEO',
        'PRISMA_TYPE_AUDIO',
        'PRISMA_TYPE_SOCIAL',
        'PRISMA_TYPE_FEE',
      ])
      .meta({ description: 'Required. The Prisma type.' })
      .exactOptional(),
    supplier: z
      .string()
      .meta({ description: 'Required. The entity allocated this budget (DSP, site, etc.).' })
      .exactOptional(),
  })
  .meta({ description: 'Settings specific to the Mediaocean Prisma tool.' })

export type PrismaConfig = z.infer<typeof PrismaConfigSchema>

export const CampaignBudgetSchema = z
  .object({
    budgetAmountMicros: z
      .string()
      .meta({
        description:
          'Required. The total amount the linked insertion order segments can budget. The amount is in micros. Must be greater than 0. For example, 500000000 represents 500 standard units of the currency.',
      })
      .exactOptional(),
    budgetId: z
      .string()
      .meta({
        description:
          'The unique ID of the campaign budget. Assigned by the system. Do not set for new budgets. Must be included when updating or adding budgets to campaign_budgets. Otherwise, a new ID will be generated and assigned.',
      })
      .exactOptional(),
    budgetUnit: z
      .enum(['BUDGET_UNIT_UNSPECIFIED', 'BUDGET_UNIT_CURRENCY', 'BUDGET_UNIT_IMPRESSIONS'])
      .meta({
        description:
          'Required. Immutable. Specifies whether the budget is measured in currency or impressions.',
      })
      .exactOptional(),
    dateRange: DateRangeSchema.meta({
      description:
        "Required. The date range for the campaign budget. Linked budget segments may have a different date range. They are resolved relative to the parent advertiser's time zone. Both `start_date` and `end_date` must be before the year 2037.",
    }).exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Required. The display name of the budget. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      })
      .exactOptional(),
    externalBudgetId: z
      .string()
      .meta({
        description:
          'Immutable. The ID identifying this budget to the external source. If this field is set and the invoice detail level of the corresponding billing profile is set to "Budget level PO", all impressions served against this budget will include this ID on the invoice. Must be unique under the campaign.',
      })
      .exactOptional(),
    externalBudgetSource: z
      .enum([
        'EXTERNAL_BUDGET_SOURCE_UNSPECIFIED',
        'EXTERNAL_BUDGET_SOURCE_NONE',
        'EXTERNAL_BUDGET_SOURCE_MEDIA_OCEAN',
      ])
      .meta({ description: 'Required. The external source of the budget.' })
      .exactOptional(),
    invoiceGroupingId: z
      .string()
      .meta({
        description:
          'Immutable. The ID used to group budgets to be included the same invoice. If this field is set and the invoice level of the corresponding billing profile is set to "Budget invoice grouping ID", all external_budget_id sharing the same invoice_grouping_id will be grouped in the same invoice.',
      })
      .exactOptional(),
    prismaConfig: PrismaConfigSchema.meta({
      description:
        'Additional metadata for use by the Mediaocean Prisma tool. Required for Mediaocean budgets. Only applicable to prisma_enabled advertisers.',
    }).exactOptional(),
  })
  .meta({ description: 'Settings that control how the campaign budget is allocated.' })

export type CampaignBudget = z.infer<typeof CampaignBudgetSchema>

export const CampaignFlightSchema = z
  .object({
    plannedDates: DateRangeSchema.meta({
      description:
        "Required. The dates that the campaign is expected to run. They are resolved relative to the parent advertiser's time zone. * The dates specified here will not affect serving. They are used to generate alerts and warnings. For example, if the flight date of any child insertion order is outside the range of these dates, the user interface will show a warning. * `start_date` is required and must be the current date or later. * `end_date` is optional. If specified, it must be the `start_date` or later. * Any specified date must be before the year 2037.",
    }).exactOptional(),
    plannedSpendAmountMicros: z
      .string()
      .meta({
        description:
          'The amount the campaign is expected to spend for its given planned_dates. This will not limit serving, but will be used for tracking spend in the DV360 UI. The amount is in micros. Must be greater than or equal to 0. For example, 500000000 represents 500 standard units of the currency.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Settings that track the planned spend and duration of a campaign.' })

export type CampaignFlight = z.infer<typeof CampaignFlightSchema>

export const PerformanceGoalSchema = z
  .object({
    performanceGoalAmountMicros: z
      .string()
      .meta({
        description:
          "The goal amount, in micros of the advertiser's currency. Applicable when performance_goal_type is one of: * `PERFORMANCE_GOAL_TYPE_CPM` * `PERFORMANCE_GOAL_TYPE_CPC` * `PERFORMANCE_GOAL_TYPE_CPA` * `PERFORMANCE_GOAL_TYPE_CPIAVC` * `PERFORMANCE_GOAL_TYPE_VCPM` For example 1500000 represents 1.5 standard units of the currency.",
      })
      .exactOptional(),
    performanceGoalPercentageMicros: z
      .string()
      .meta({
        description:
          'The decimal representation of the goal percentage in micros. Applicable when performance_goal_type is one of: * `PERFORMANCE_GOAL_TYPE_CTR` * `PERFORMANCE_GOAL_TYPE_VIEWABILITY` * `PERFORMANCE_GOAL_TYPE_CLICK_CVR` * `PERFORMANCE_GOAL_TYPE_IMPRESSION_CVR` * `PERFORMANCE_GOAL_TYPE_VTR` * `PERFORMANCE_GOAL_TYPE_AUDIO_COMPLETION_RATE` * `PERFORMANCE_GOAL_TYPE_VIDEO_COMPLETION_RATE` For example, 70000 represents 7% (decimal 0.07).',
      })
      .exactOptional(),
    performanceGoalString: z
      .string()
      .meta({
        description:
          'A key performance indicator (KPI) string, which can be empty. Must be UTF-8 encoded with a length of no more than 100 characters. Applicable when performance_goal_type is set to `PERFORMANCE_GOAL_TYPE_OTHER`.',
      })
      .exactOptional(),
    performanceGoalType: z
      .enum([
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
      ])
      .meta({ description: 'Required. The type of the performance goal.' })
      .exactOptional(),
  })
  .meta({
    description: 'Settings that control the performance goal of a campaign or insertion order.',
  })

export type PerformanceGoal = z.infer<typeof PerformanceGoalSchema>

export const CampaignGoalSchema = z
  .object({
    campaignGoalType: z
      .enum([
        'CAMPAIGN_GOAL_TYPE_UNSPECIFIED',
        'CAMPAIGN_GOAL_TYPE_APP_INSTALL',
        'CAMPAIGN_GOAL_TYPE_BRAND_AWARENESS',
        'CAMPAIGN_GOAL_TYPE_OFFLINE_ACTION',
        'CAMPAIGN_GOAL_TYPE_ONLINE_ACTION',
      ])
      .meta({ description: 'Required. The type of the campaign goal.' })
      .exactOptional(),
    performanceGoal: PerformanceGoalSchema.meta({
      description:
        'Required. The performance goal of the campaign. Acceptable values for performance_goal_type are: * `PERFORMANCE_GOAL_TYPE_CPM` * `PERFORMANCE_GOAL_TYPE_CPC` * `PERFORMANCE_GOAL_TYPE_CPA` * `PERFORMANCE_GOAL_TYPE_CPIAVC` * `PERFORMANCE_GOAL_TYPE_CTR` * `PERFORMANCE_GOAL_TYPE_VIEWABILITY` * `PERFORMANCE_GOAL_TYPE_OTHER`',
    }).exactOptional(),
  })
  .meta({ description: 'Settings that control the goal of a campaign.' })

export type CampaignGoal = z.infer<typeof CampaignGoalSchema>

export const CampaignSchema = z
  .object({
    advertiserId: z
      .string()
      .meta({
        description: 'Output only. The unique ID of the advertiser the campaign belongs to.',
        readOnly: true,
      })
      .exactOptional(),
    campaignBudgets: z
      .array(CampaignBudgetSchema)
      .meta({
        description:
          'The list of budgets available to this campaign. If this field is not set, the campaign uses an unlimited budget.',
      })
      .exactOptional(),
    campaignFlight: CampaignFlightSchema.meta({
      description: 'Required. The planned spend and duration of the campaign.',
    }).exactOptional(),
    campaignGoal: CampaignGoalSchema.meta({
      description: 'Required. The goal of the campaign.',
    }).exactOptional(),
    campaignId: z
      .string()
      .meta({
        description: 'Output only. The unique ID of the campaign. Assigned by the system.',
        readOnly: true,
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Required. The display name of the campaign. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      })
      .exactOptional(),
    entityStatus: z
      .enum([
        'ENTITY_STATUS_UNSPECIFIED',
        'ENTITY_STATUS_ACTIVE',
        'ENTITY_STATUS_ARCHIVED',
        'ENTITY_STATUS_DRAFT',
        'ENTITY_STATUS_PAUSED',
        'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
      ])
      .meta({
        description:
          'Required. Controls whether or not the insertion orders under this campaign can spend their budgets and bid on inventory. * Accepted values are `ENTITY_STATUS_ACTIVE`, `ENTITY_STATUS_ARCHIVED`, and `ENTITY_STATUS_PAUSED`. * For CreateCampaign method, `ENTITY_STATUS_ARCHIVED` is not allowed.',
      })
      .exactOptional(),
    frequencyCap: FrequencyCapSchema.meta({
      description: 'Required. The frequency cap setting of the campaign.',
    }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. The resource name of the campaign.', readOnly: true })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description:
          'Output only. The timestamp when the campaign was last updated. Assigned by the system.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A single campaign.' })

export type Campaign = z.infer<typeof CampaignSchema>

export const CarrierAndIspTargetingOptionDetailsSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'Output only. The display name of the carrier or ISP.', readOnly: true })
      .exactOptional(),
    type: z
      .enum([
        'CARRIER_AND_ISP_TYPE_UNSPECIFIED',
        'CARRIER_AND_ISP_TYPE_ISP',
        'CARRIER_AND_ISP_TYPE_CARRIER',
      ])
      .meta({
        description: "Output only. The type indicating if it's carrier or ISP.",
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a targetable carrier or ISP. This will be populated in the carrier_and_isp_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_CARRIER_AND_ISP`.',
  })

export type CarrierAndIspTargetingOptionDetails = z.infer<
  typeof CarrierAndIspTargetingOptionDetailsSchema
>

export const CategoryTargetingOptionDetailsSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'Output only. The display name of the category.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a targetable category. This will be populated in the category_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_CATEGORY`.',
  })

export type CategoryTargetingOptionDetails = z.infer<typeof CategoryTargetingOptionDetailsSchema>

export const ChannelSchema = z
  .object({
    advertiserId: z
      .string()
      .meta({ description: 'The ID of the advertiser that owns the channel.' })
      .exactOptional(),
    channelId: z
      .string()
      .meta({
        description: 'Output only. The unique ID of the channel. Assigned by the system.',
        readOnly: true,
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Required. The display name of the channel. Must be UTF-8 encoded with a maximum length of 240 bytes.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. The resource name of the channel.', readOnly: true })
      .exactOptional(),
    negativelyTargetedLineItemCount: z
      .string()
      .meta({
        description:
          'Output only. Number of line items that are directly targeting this channel negatively.',
        readOnly: true,
      })
      .exactOptional(),
    partnerId: z
      .string()
      .meta({ description: 'The ID of the partner that owns the channel.' })
      .exactOptional(),
    positivelyTargetedLineItemCount: z
      .string()
      .meta({
        description:
          'Output only. Number of line items that are directly targeting this channel positively.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description: 'A single channel. Channels are custom groups of related websites and apps.',
  })

export type Channel = z.infer<typeof ChannelSchema>

export const CmTrackingAdSchema = z
  .object({
    cmAdId: z
      .string()
      .meta({ description: 'The ad ID of the campaign manager 360 tracking Ad.' })
      .exactOptional(),
    cmCreativeId: z
      .string()
      .meta({ description: 'The creative ID of the campaign manager 360 tracking Ad.' })
      .exactOptional(),
    cmPlacementId: z
      .string()
      .meta({ description: 'The placement ID of the campaign manager 360 tracking Ad.' })
      .exactOptional(),
  })
  .meta({ description: 'A Campaign Manager 360 tracking ad.' })

export type CmTrackingAd = z.infer<typeof CmTrackingAdSchema>

export const CombinedAudienceSchema = z
  .object({
    combinedAudienceId: z
      .string()
      .meta({
        description: 'Output only. The unique ID of the combined audience. Assigned by the system.',
        readOnly: true,
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description: 'Output only. The display name of the combined audience. .',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Output only. The resource name of the combined audience.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Describes a combined audience resource.' })

export type CombinedAudience = z.infer<typeof CombinedAudienceSchema>

export const ContactInfoSchema = z
  .object({
    countryCode: z
      .string()
      .meta({
        description:
          'Country code of the member. Must also be set with the following fields: * hashed_first_name * hashed_last_name * zip_codes',
      })
      .exactOptional(),
    hashedEmails: z
      .array(z.string())
      .meta({
        description:
          'A list of SHA256 hashed email of the member. Before hashing, remove all whitespace and make sure the string is all lowercase.',
      })
      .exactOptional(),
    hashedFirstName: z
      .string()
      .meta({
        description:
          'SHA256 hashed first name of the member. Before hashing, remove all whitespace and make sure the string is all lowercase. Must also be set with the following fields: * country_code * hashed_last_name * zip_codes',
      })
      .exactOptional(),
    hashedLastName: z
      .string()
      .meta({
        description:
          'SHA256 hashed last name of the member. Before hashing, remove all whitespace and make sure the string is all lowercase. Must also be set with the following fields: * country_code * hashed_first_name * zip_codes',
      })
      .exactOptional(),
    hashedPhoneNumbers: z
      .array(z.string())
      .meta({
        description:
          'A list of SHA256 hashed phone numbers of the member. Before hashing, all phone numbers must be formatted using the [E.164 format](//en.wikipedia.org/wiki/E.164) and include the country calling code.',
      })
      .exactOptional(),
    zipCodes: z
      .array(z.string())
      .meta({
        description:
          'A list of zip codes of the member. Must also be set with the following fields: * country_code * hashed_first_name * hashed_last_name',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contact information defining a Customer Match audience member.' })

export type ContactInfo = z.infer<typeof ContactInfoSchema>

export const ContactInfoListSchema = z
  .object({
    contactInfos: z
      .array(ContactInfoSchema)
      .meta({
        description:
          "A list of ContactInfo objects defining Customer Match audience members. The size of members after splitting the contact_infos mustn't be greater than 500,000.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Wrapper message for a list of contact information defining Customer Match audience members.',
  })

export type ContactInfoList = z.infer<typeof ContactInfoListSchema>

export const ContentDurationTargetingOptionDetailsSchema = z
  .object({
    contentDuration: z
      .enum([
        'CONTENT_DURATION_UNSPECIFIED',
        'CONTENT_DURATION_UNKNOWN',
        'CONTENT_DURATION_0_TO_1_MIN',
        'CONTENT_DURATION_1_TO_5_MIN',
        'CONTENT_DURATION_5_TO_15_MIN',
        'CONTENT_DURATION_15_TO_30_MIN',
        'CONTENT_DURATION_30_TO_60_MIN',
        'CONTENT_DURATION_OVER_60_MIN',
      ])
      .meta({ description: 'Output only. The content duration.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a targetable content duration. This will be populated in the content_duration_details field when targeting_type is `TARGETING_TYPE_CONTENT_DURATION`.',
  })

export type ContentDurationTargetingOptionDetails = z.infer<
  typeof ContentDurationTargetingOptionDetailsSchema
>

export const ContentGenreTargetingOptionDetailsSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'Output only. The display name of the content genre', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a targetable content genre. This will be populated in the content_genre_details field when targeting_type is `TARGETING_TYPE_CONTENT_GENRE`.',
  })

export type ContentGenreTargetingOptionDetails = z.infer<
  typeof ContentGenreTargetingOptionDetailsSchema
>

export const ContentInstreamPositionTargetingOptionDetailsSchema = z
  .object({
    contentInstreamPosition: z
      .enum([
        'CONTENT_INSTREAM_POSITION_UNSPECIFIED',
        'CONTENT_INSTREAM_POSITION_PRE_ROLL',
        'CONTENT_INSTREAM_POSITION_MID_ROLL',
        'CONTENT_INSTREAM_POSITION_POST_ROLL',
        'CONTENT_INSTREAM_POSITION_UNKNOWN',
      ])
      .meta({ description: 'Output only. The content instream position.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a targetable content instream position, which could be used by video and audio ads. This will be populated in the content_instream_position_details field when targeting_type is `TARGETING_TYPE_CONTENT_INSTREAM_POSITION`.',
  })

export type ContentInstreamPositionTargetingOptionDetails = z.infer<
  typeof ContentInstreamPositionTargetingOptionDetailsSchema
>

export const ContentOutstreamPositionTargetingOptionDetailsSchema = z
  .object({
    contentOutstreamPosition: z
      .enum([
        'CONTENT_OUTSTREAM_POSITION_UNSPECIFIED',
        'CONTENT_OUTSTREAM_POSITION_UNKNOWN',
        'CONTENT_OUTSTREAM_POSITION_IN_ARTICLE',
        'CONTENT_OUTSTREAM_POSITION_IN_BANNER',
        'CONTENT_OUTSTREAM_POSITION_IN_FEED',
        'CONTENT_OUTSTREAM_POSITION_INTERSTITIAL',
      ])
      .meta({ description: 'Output only. The content outstream position.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a targetable content outstream position, which could be used by display and video ads. This will be populated in the content_outstream_position_details field when targeting_type is `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION`.',
  })

export type ContentOutstreamPositionTargetingOptionDetails = z.infer<
  typeof ContentOutstreamPositionTargetingOptionDetailsSchema
>

export const ContentStreamTypeTargetingOptionDetailsSchema = z
  .object({
    contentStreamType: z
      .enum(['CONTENT_STREAM_TYPE_UNSPECIFIED', 'CONTENT_LIVE_STREAM', 'CONTENT_ON_DEMAND'])
      .meta({ description: 'Output only. The content stream type.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a targetable content stream type. This will be populated in the content_stream_type_details field when targeting_type is `TARGETING_TYPE_CONTENT_STREAM_TYPE`.',
  })

export type ContentStreamTypeTargetingOptionDetails = z.infer<
  typeof ContentStreamTypeTargetingOptionDetailsSchema
>

export const CounterEventSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Required. The name of the counter event.' })
      .exactOptional(),
    reportingName: z
      .string()
      .meta({ description: 'Required. The name used to identify this counter event in reports.' })
      .exactOptional(),
  })
  .meta({ description: 'Counter event of the creative.' })

export type CounterEvent = z.infer<typeof CounterEventSchema>

export const CreateAssetRequestSchema = z
  .object({
    filename: z
      .string()
      .meta({
        description:
          'Required. The filename of the asset, including the file extension. The filename must be UTF-8 encoded with a maximum size of 240 bytes.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A request message for CreateAsset.' })

export type CreateAssetRequest = z.infer<typeof CreateAssetRequestSchema>

export const CreateAssetResponseSchema = z
  .object({
    asset: AssetSchema.meta({ description: 'The uploaded asset, if successful.' }).exactOptional(),
  })
  .meta({ description: 'A response message for CreateAsset.' })

export type CreateAssetResponse = z.infer<typeof CreateAssetResponseSchema>

export const IdFilterSchema = z
  .object({
    adGroupAdIds: z
      .array(z.string())
      .meta({
        description:
          'YouTube Ads to download by ID. All IDs must belong to the same Advertiser or Partner specified in CreateSdfDownloadTaskRequest.',
      })
      .exactOptional(),
    adGroupIds: z
      .array(z.string())
      .meta({
        description:
          'YouTube Ad Groups to download by ID. All IDs must belong to the same Advertiser or Partner specified in CreateSdfDownloadTaskRequest.',
      })
      .exactOptional(),
    campaignIds: z
      .array(z.string())
      .meta({
        description:
          'Campaigns to download by ID. All IDs must belong to the same Advertiser or Partner specified in CreateSdfDownloadTaskRequest.',
      })
      .exactOptional(),
    insertionOrderIds: z
      .array(z.string())
      .meta({
        description:
          'Insertion Orders to download by ID. All IDs must belong to the same Advertiser or Partner specified in CreateSdfDownloadTaskRequest.',
      })
      .exactOptional(),
    lineItemIds: z
      .array(z.string())
      .meta({
        description:
          'Line Items to download by ID. All IDs must belong to the same Advertiser or Partner specified in CreateSdfDownloadTaskRequest.',
      })
      .exactOptional(),
    mediaProductIds: z
      .array(z.string())
      .meta({
        description:
          'Media Products to download by ID. All IDs must belong to the same Advertiser or Partner specified in CreateSdfDownloadTaskRequest.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A filtering option that filters entities by their entity IDs.' })

export type IdFilter = z.infer<typeof IdFilterSchema>

export const InventorySourceFilterSchema = z
  .object({
    inventorySourceIds: z
      .array(z.string())
      .meta({
        description:
          'Inventory Sources to download by ID. All IDs must belong to the same Advertiser or Partner specified in CreateSdfDownloadTaskRequest. Leave empty to download all Inventory Sources for the selected Advertiser or Partner.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A filtering option for filtering on Inventory Source entities.' })

export type InventorySourceFilter = z.infer<typeof InventorySourceFilterSchema>

export const ParentEntityFilterSchema = z
  .object({
    fileType: z
      .array(
        z.enum([
          'FILE_TYPE_UNSPECIFIED',
          'FILE_TYPE_CAMPAIGN',
          'FILE_TYPE_MEDIA_PRODUCT',
          'FILE_TYPE_INSERTION_ORDER',
          'FILE_TYPE_LINE_ITEM',
          'FILE_TYPE_AD_GROUP',
          'FILE_TYPE_AD',
        ]),
      )
      .meta({ description: 'Required. File types that will be returned.' })
      .exactOptional(),
    filterIds: z
      .array(z.string())
      .meta({
        description:
          'The IDs of the specified filter type. This is used to filter entities to fetch. If filter type is not `FILTER_TYPE_NONE`, at least one ID must be specified.',
      })
      .exactOptional(),
    filterType: z
      .enum([
        'FILTER_TYPE_UNSPECIFIED',
        'FILTER_TYPE_NONE',
        'FILTER_TYPE_ADVERTISER_ID',
        'FILTER_TYPE_CAMPAIGN_ID',
        'FILTER_TYPE_MEDIA_PRODUCT_ID',
        'FILTER_TYPE_INSERTION_ORDER_ID',
        'FILTER_TYPE_LINE_ITEM_ID',
      ])
      .meta({ description: 'Required. Filter type used to filter fetched entities.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A filtering option that filters on selected file types belonging to a chosen set of filter entities.',
  })

export type ParentEntityFilter = z.infer<typeof ParentEntityFilterSchema>

export const CreateSdfDownloadTaskRequestSchema = z
  .object({
    advertiserId: z
      .string()
      .meta({ description: 'The ID of the advertiser to download SDF for.' })
      .exactOptional(),
    idFilter: IdFilterSchema.meta({
      description: 'Filters on entities by their entity IDs.',
    }).exactOptional(),
    inventorySourceFilter: InventorySourceFilterSchema.meta({
      description: 'Filters on Inventory Sources by their IDs.',
    }).exactOptional(),
    parentEntityFilter: ParentEntityFilterSchema.meta({
      description:
        'Filters on selected file types. The entities in each file are filtered by a chosen set of filter entities. The filter entities must be the same type as, or a parent type of, the selected file types.',
    }).exactOptional(),
    partnerId: z
      .string()
      .meta({ description: 'The ID of the partner to download SDF for.' })
      .exactOptional(),
    version: z
      .enum([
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
      ])
      .meta({
        description:
          'Required. The SDF version of the downloaded file. If set to `SDF_VERSION_UNSPECIFIED`, this will default to the version specified by the advertiser or partner identified by `root_id`. An advertiser inherits its SDF version from its partner unless configured otherwise.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for [SdfDownloadTaskService.CreateSdfDownloadTask].' })

export type CreateSdfDownloadTaskRequest = z.infer<typeof CreateSdfDownloadTaskRequestSchema>

export const ExitEventSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'The name of the click tag of the exit event. The name must be unique within one creative. Leave it empty or unset for creatives containing image assets only.',
      })
      .exactOptional(),
    reportingName: z
      .string()
      .meta({
        description:
          'The name used to identify this event in reports. Leave it empty or unset for creatives containing image assets only.',
      })
      .exactOptional(),
    type: z
      .enum(['EXIT_EVENT_TYPE_UNSPECIFIED', 'EXIT_EVENT_TYPE_DEFAULT', 'EXIT_EVENT_TYPE_BACKUP'])
      .meta({ description: 'Required. The type of the exit event.' })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'Required. The click through URL of the exit event. This is required when type is: * `EXIT_EVENT_TYPE_DEFAULT` * `EXIT_EVENT_TYPE_BACKUP`',
      })
      .exactOptional(),
  })
  .meta({ description: 'Exit event of the creative.' })

export type ExitEvent = z.infer<typeof ExitEventSchema>

export const ObaIconSchema = z
  .object({
    clickTrackingUrl: z
      .string()
      .meta({
        description:
          'Required. The click tracking URL of the OBA icon. Only URLs of the following domains are allowed: * https://info.evidon.com * https://l.betrad.com',
      })
      .exactOptional(),
    dimensions: DimensionsSchema.meta({
      description: 'The dimensions of the OBA icon.',
    }).exactOptional(),
    landingPageUrl: z
      .string()
      .meta({
        description:
          'Required. The landing page URL of the OBA icon. Only URLs of the following domains are allowed: * https://info.evidon.com * https://l.betrad.com',
      })
      .exactOptional(),
    position: z
      .enum([
        'OBA_ICON_POSITION_UNSPECIFIED',
        'OBA_ICON_POSITION_UPPER_RIGHT',
        'OBA_ICON_POSITION_UPPER_LEFT',
        'OBA_ICON_POSITION_LOWER_RIGHT',
        'OBA_ICON_POSITION_LOWER_LEFT',
      ])
      .meta({ description: 'The position of the OBA icon on the creative.' })
      .exactOptional(),
    program: z
      .string()
      .meta({ description: 'The program of the OBA icon. For example: “AdChoices”.' })
      .exactOptional(),
    resourceMimeType: z
      .string()
      .meta({ description: 'The MIME type of the OBA icon resource.' })
      .exactOptional(),
    resourceUrl: z
      .string()
      .meta({ description: 'The URL of the OBA icon resource.' })
      .exactOptional(),
    viewTrackingUrl: z
      .string()
      .meta({
        description:
          'Required. The view tracking URL of the OBA icon. Only URLs of the following domains are allowed: * https://info.evidon.com * https://l.betrad.com',
      })
      .exactOptional(),
  })
  .meta({ description: 'OBA Icon for a Creative' })

export type ObaIcon = z.infer<typeof ObaIconSchema>

export const ExchangeReviewStatusSchema = z
  .object({
    exchange: z
      .enum([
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
      ])
      .meta({ description: 'The exchange reviewing the creative.' })
      .exactOptional(),
    status: z
      .enum([
        'REVIEW_STATUS_UNSPECIFIED',
        'REVIEW_STATUS_APPROVED',
        'REVIEW_STATUS_REJECTED',
        'REVIEW_STATUS_PENDING',
      ])
      .meta({ description: 'Status of the exchange review.' })
      .exactOptional(),
  })
  .meta({ description: 'Exchange review status for the creative.' })

export type ExchangeReviewStatus = z.infer<typeof ExchangeReviewStatusSchema>

export const PublisherReviewStatusSchema = z
  .object({
    publisherName: z
      .string()
      .meta({ description: 'The publisher reviewing the creative.' })
      .exactOptional(),
    status: z
      .enum([
        'REVIEW_STATUS_UNSPECIFIED',
        'REVIEW_STATUS_APPROVED',
        'REVIEW_STATUS_REJECTED',
        'REVIEW_STATUS_PENDING',
      ])
      .meta({ description: 'Status of the publisher review.' })
      .exactOptional(),
  })
  .meta({ description: 'Publisher review status for the creative.' })

export type PublisherReviewStatus = z.infer<typeof PublisherReviewStatusSchema>

export const ReviewStatusInfoSchema = z
  .object({
    approvalStatus: z
      .enum([
        'APPROVAL_STATUS_UNSPECIFIED',
        'APPROVAL_STATUS_PENDING_NOT_SERVABLE',
        'APPROVAL_STATUS_PENDING_SERVABLE',
        'APPROVAL_STATUS_APPROVED_SERVABLE',
        'APPROVAL_STATUS_REJECTED_NOT_SERVABLE',
      ])
      .meta({
        description:
          'Represents the basic approval needed for a creative to begin serving. Summary of creative_and_landing_page_review_status and content_and_policy_review_status.',
      })
      .exactOptional(),
    contentAndPolicyReviewStatus: z
      .enum([
        'REVIEW_STATUS_UNSPECIFIED',
        'REVIEW_STATUS_APPROVED',
        'REVIEW_STATUS_REJECTED',
        'REVIEW_STATUS_PENDING',
      ])
      .meta({ description: 'Content and policy review status for the creative.' })
      .exactOptional(),
    creativeAndLandingPageReviewStatus: z
      .enum([
        'REVIEW_STATUS_UNSPECIFIED',
        'REVIEW_STATUS_APPROVED',
        'REVIEW_STATUS_REJECTED',
        'REVIEW_STATUS_PENDING',
      ])
      .meta({ description: 'Creative and landing page review status for the creative.' })
      .exactOptional(),
    exchangeReviewStatuses: z
      .array(ExchangeReviewStatusSchema)
      .meta({ description: 'Exchange review statuses for the creative.' })
      .exactOptional(),
    publisherReviewStatuses: z
      .array(PublisherReviewStatusSchema)
      .meta({ description: 'Publisher review statuses for the creative.' })
      .exactOptional(),
  })
  .meta({ description: 'Review statuses for the creative.' })

export type ReviewStatusInfo = z.infer<typeof ReviewStatusInfoSchema>

export const ThirdPartyUrlSchema = z
  .object({
    type: z
      .enum([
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
      ])
      .meta({ description: 'The type of interaction needs to be tracked by the tracking URL' })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'Tracking URL used to track the interaction. Provide a URL with optional path or query string, beginning with `https:`. For example, https://www.example.com/path',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Tracking URLs from third parties to track interactions with an audio or a video creative.',
  })

export type ThirdPartyUrl = z.infer<typeof ThirdPartyUrlSchema>

export const TimerEventSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Required. The name of the timer event.' })
      .exactOptional(),
    reportingName: z
      .string()
      .meta({ description: 'Required. The name used to identify this timer event in reports.' })
      .exactOptional(),
  })
  .meta({ description: 'Timer event of the creative.' })

export type TimerEvent = z.infer<typeof TimerEventSchema>

export const TranscodeSchema = z
  .object({
    audioBitRateKbps: z
      .string()
      .meta({
        description:
          'The bit rate for the audio stream of the transcoded video, or the bit rate for the transcoded audio, in kilobits per second.',
      })
      .exactOptional(),
    audioSampleRateHz: z
      .string()
      .meta({
        description:
          'The sample rate for the audio stream of the transcoded video, or the sample rate for the transcoded audio, in hertz.',
      })
      .exactOptional(),
    bitRateKbps: z
      .string()
      .meta({
        description: 'The transcoding bit rate of the transcoded video, in kilobits per second.',
      })
      .exactOptional(),
    dimensions: DimensionsSchema.meta({
      description: 'The dimensions of the transcoded video.',
    }).exactOptional(),
    fileSizeBytes: z
      .string()
      .meta({ description: 'The size of the transcoded file, in bytes.' })
      .exactOptional(),
    frameRate: z
      .float32()
      .meta({ description: 'The frame rate of the transcoded video, in frames per second.' })
      .exactOptional(),
    mimeType: z
      .string()
      .meta({ description: 'The MIME type of the transcoded file.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the transcoded file.' }).exactOptional(),
    transcoded: z
      .boolean()
      .meta({ description: 'Indicates if the transcoding was successful.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents information about the transcoded audio or video file.' })

export type Transcode = z.infer<typeof TranscodeSchema>

export const UniversalAdIdSchema = z
  .object({
    id: z.string().meta({ description: 'The unique creative identifier.' }).exactOptional(),
    registry: z
      .enum([
        'UNIVERSAL_AD_REGISTRY_UNSPECIFIED',
        'UNIVERSAL_AD_REGISTRY_OTHER',
        'UNIVERSAL_AD_REGISTRY_AD_ID',
        'UNIVERSAL_AD_REGISTRY_CLEARCAST',
        'UNIVERSAL_AD_REGISTRY_DV360',
        'UNIVERSAL_AD_REGISTRY_CM',
      ])
      .meta({ description: 'The registry provides unique creative identifiers.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A creative identifier provided by a registry that is unique across all platforms. This is part of the VAST 4.0 standard.',
  })

export type UniversalAdId = z.infer<typeof UniversalAdIdSchema>

export const CreativeSchema = z
  .object({
    additionalDimensions: z
      .array(DimensionsSchema)
      .meta({
        description:
          'Additional dimensions. Applicable when creative_type is one of: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE` * `CREATIVE_TYPE_NATIVE` * `CREATIVE_TYPE_NATIVE_SITE_SQUARE` * `CREATIVE_TYPE_LIGHTBOX` * `CREATIVE_TYPE_PUBLISHER_HOSTED` If this field is specified, width_pixels and height_pixels are both required and must be greater than or equal to 0.',
      })
      .exactOptional(),
    advertiserId: z
      .string()
      .meta({
        description: 'Output only. The unique ID of the advertiser the creative belongs to.',
        readOnly: true,
      })
      .exactOptional(),
    appendedTag: z
      .string()
      .meta({ description: 'Third-party HTML tracking tag to be appended to the creative tag.' })
      .exactOptional(),
    assets: z
      .array(AssetAssociationSchema)
      .meta({ description: 'Required. Assets associated to this creative.' })
      .exactOptional(),
    cmPlacementId: z
      .string()
      .meta({
        description:
          'Output only. The unique ID of the Campaign Manager 360 placement associated with the creative. This field is only applicable for creatives that are synced from Campaign Manager.',
        readOnly: true,
      })
      .exactOptional(),
    cmTrackingAd: CmTrackingAdSchema.meta({
      description:
        'The Campaign Manager 360 tracking ad associated with the creative. Optional for the following creative_type when created by an advertiser that uses both Campaign Manager 360 and third-party ad serving: * `CREATIVE_TYPE_NATIVE` * `CREATIVE_TYPE_NATIVE_SITE_SQUARE` Output only for other cases.',
    }).exactOptional(),
    companionCreativeIds: z
      .array(z.string())
      .meta({
        description:
          "The IDs of companion creatives for a video creative. You can assign existing display creatives (with image or HTML5 assets) to serve surrounding the publisher's video player. Companions display around the video player while the video is playing and remain after the video has completed. Creatives contain additional dimensions can not be companion creatives. This field is only supported for following creative_type: * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_VIDEO`",
      })
      .exactOptional(),
    counterEvents: z
      .array(CounterEventSchema)
      .meta({
        description:
          'Counter events for a rich media creative. Counters track the number of times that a user interacts with any part of a rich media creative in a specified way (mouse-overs, mouse-outs, clicks, taps, data loading, keyboard entries, etc.). Any event that can be captured in the creative can be recorded as a counter. Leave it empty or unset for creatives containing image assets only.',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description:
          'Output only. The timestamp when the creative was created. Assigned by the system.',
        readOnly: true,
      })
      .exactOptional(),
    creativeAttributes: z
      .array(
        z.enum([
          'CREATIVE_ATTRIBUTE_UNSPECIFIED',
          'CREATIVE_ATTRIBUTE_VAST',
          'CREATIVE_ATTRIBUTE_VPAID_LINEAR',
          'CREATIVE_ATTRIBUTE_VPAID_NON_LINEAR',
        ]),
      )
      .meta({
        description:
          'Output only. A list of attributes of the creative that is generated by the system.',
        readOnly: true,
      })
      .exactOptional(),
    creativeId: z
      .string()
      .meta({
        description: 'Output only. The unique ID of the creative. Assigned by the system.',
        readOnly: true,
      })
      .exactOptional(),
    creativeType: z
      .enum([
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
      ])
      .meta({ description: 'Required. Immutable. The type of the creative.' })
      .exactOptional(),
    dimensions: DimensionsSchema.meta({
      description:
        'Required. Primary dimensions of the creative. Applicable to all creative types. The value of width_pixels and height_pixels defaults to `0` when creative_type is one of: * `CREATIVE_TYPE_VIDEO` * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_NATIVE_VIDEO`',
    }).exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Required. The display name of the creative. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      })
      .exactOptional(),
    dynamic: z
      .boolean()
      .meta({
        description: 'Output only. Indicates whether the creative is dynamic.',
        readOnly: true,
      })
      .exactOptional(),
    entityStatus: z
      .enum([
        'ENTITY_STATUS_UNSPECIFIED',
        'ENTITY_STATUS_ACTIVE',
        'ENTITY_STATUS_ARCHIVED',
        'ENTITY_STATUS_DRAFT',
        'ENTITY_STATUS_PAUSED',
        'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
      ])
      .meta({
        description:
          'Required. Controls whether or not the creative can serve. Accepted values are: * `ENTITY_STATUS_ACTIVE` * `ENTITY_STATUS_ARCHIVED` * `ENTITY_STATUS_PAUSED`',
      })
      .exactOptional(),
    exitEvents: z
      .array(ExitEventSchema)
      .meta({
        description:
          'Required. Exit events for this creative. An exit (also known as a click tag) is any area in your creative that someone can click or tap to open an advertiser\'s landing page. Every creative must include at least one exit. You can add an exit to your creative in any of the following ways: * Use Google Web Designer\'s tap area. * Define a JavaScript variable called "clickTag". * Use the Enabler (Enabler.exit()) to track exits in rich media formats.',
      })
      .exactOptional(),
    expandOnHover: z
      .boolean()
      .meta({
        description:
          'Optional. Indicates the creative will automatically expand on hover. Optional and only valid for third-party expandable creatives. Third-party expandable creatives are creatives with following hosting source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_EXPANDABLE`',
      })
      .exactOptional(),
    expandingDirection: z
      .enum([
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
      ])
      .meta({
        description:
          'Optional. Specifies the expanding direction of the creative. Required and only valid for third-party expandable creatives. Third-party expandable creatives are creatives with following hosting source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_EXPANDABLE`',
      })
      .exactOptional(),
    hostingSource: z
      .enum([
        'HOSTING_SOURCE_UNSPECIFIED',
        'HOSTING_SOURCE_CM',
        'HOSTING_SOURCE_THIRD_PARTY',
        'HOSTING_SOURCE_HOSTED',
        'HOSTING_SOURCE_RICH_MEDIA',
      ])
      .meta({ description: 'Required. Indicates where the creative is hosted.' })
      .exactOptional(),
    html5Video: z
      .boolean()
      .meta({
        description:
          'Output only. Indicates the third-party VAST tag creative requires HTML5 Video support. Output only and only valid for third-party VAST tag creatives. Third-party VAST tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_VIDEO`',
        readOnly: true,
      })
      .exactOptional(),
    iasCampaignMonitoring: z
      .boolean()
      .meta({
        description:
          'Indicates whether Integral Ad Science (IAS) campaign monitoring is enabled. To enable this for the creative, make sure the Advertiser.creative_config.ias_client_id has been set to your IAS client ID.',
      })
      .exactOptional(),
    integrationCode: z
      .string()
      .meta({
        description:
          'ID information used to link this creative to an external system. Must be UTF-8 encoded with a length of no more than 10,000 characters.',
      })
      .exactOptional(),
    jsTrackerUrl: z
      .string()
      .meta({
        description:
          'JavaScript measurement URL from supported third-party verification providers (ComScore, DoubleVerify, IAS, Moat). HTML script tags are not supported. This field is only writeable in following creative_type: * `CREATIVE_TYPE_NATIVE` * `CREATIVE_TYPE_NATIVE_SITE_SQUARE` * `CREATIVE_TYPE_NATIVE_VIDEO`',
      })
      .exactOptional(),
    lineItemIds: z
      .array(z.string())
      .meta({
        description:
          'Output only. The IDs of the line items this creative is associated with. To associate a creative to a line item, use LineItem.creative_ids instead.',
        readOnly: true,
      })
      .exactOptional(),
    mediaDuration: z
      .string()
      .meta({
        description:
          'Output only. Media duration of the creative. Applicable when creative_type is one of: * `CREATIVE_TYPE_VIDEO` * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_NATIVE_VIDEO` * `CREATIVE_TYPE_PUBLISHER_HOSTED`',
        readOnly: true,
      })
      .exactOptional(),
    mp3Audio: z
      .boolean()
      .meta({
        description:
          'Output only. Indicates the third-party audio creative supports MP3. Output only and only valid for third-party audio creatives. Third-party audio creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_AUDIO`',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. The resource name of the creative.', readOnly: true })
      .exactOptional(),
    notes: z
      .string()
      .meta({
        description:
          'User notes for this creative. Must be UTF-8 encoded with a length of no more than 20,000 characters.',
      })
      .exactOptional(),
    obaIcon: ObaIconSchema.meta({
      description:
        'Specifies the OBA icon for a video creative. This field is only supported in following creative_type: * `CREATIVE_TYPE_VIDEO`',
    }).exactOptional(),
    oggAudio: z
      .boolean()
      .meta({
        description:
          'Output only. Indicates the third-party audio creative supports OGG. Output only and only valid for third-party audio creatives. Third-party audio creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_AUDIO`',
        readOnly: true,
      })
      .exactOptional(),
    progressOffset: AudioVideoOffsetSchema.meta({
      description:
        'Amount of time to play the video before counting a view. This field is required when skippable is true. This field is only supported for the following creative_type: * `CREATIVE_TYPE_VIDEO`',
    }).exactOptional(),
    requireHtml5: z
      .boolean()
      .meta({
        description:
          'Optional. Indicates that the creative relies on HTML5 to render properly. Optional and only valid for third-party tag creatives. Third-party tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE`',
      })
      .exactOptional(),
    requireMraid: z
      .boolean()
      .meta({
        description:
          'Optional. Indicates that the creative requires MRAID (Mobile Rich Media Ad Interface Definitions system). Set this if the creative relies on mobile gestures for interactivity, such as swiping or tapping. Optional and only valid for third-party tag creatives. Third-party tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE`',
      })
      .exactOptional(),
    requirePingForAttribution: z
      .boolean()
      .meta({
        description:
          'Optional. Indicates that the creative will wait for a return ping for attribution. Only valid when using a Campaign Manager 360 tracking ad with a third-party ad server parameter and the ${DC_DBM_TOKEN} macro. Optional and only valid for third-party tag creatives or third-party VAST tag creatives. Third-party tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE` Third-party VAST tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_VIDEO`',
      })
      .exactOptional(),
    reviewStatus: ReviewStatusInfoSchema.meta({
      description: 'Output only. The current status of the creative review process.',
      readOnly: true,
    }).exactOptional(),
    skipOffset: AudioVideoOffsetSchema.meta({
      description:
        'Amount of time to play the video before the skip button appears. This field is required when skippable is true. This field is only supported for the following creative_type: * `CREATIVE_TYPE_VIDEO`',
    }).exactOptional(),
    skippable: z
      .boolean()
      .meta({
        description:
          'Whether the user can choose to skip a video creative. This field is only supported for the following creative_type: * `CREATIVE_TYPE_VIDEO`',
      })
      .exactOptional(),
    thirdPartyTag: z
      .string()
      .meta({
        description:
          'Optional. The original third-party tag used for the creative. Required and only valid for third-party tag creatives. Third-party tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE`',
      })
      .exactOptional(),
    thirdPartyUrls: z
      .array(ThirdPartyUrlSchema)
      .meta({
        description:
          'Tracking URLs from third parties to track interactions with a video creative. This field is only supported for the following creative_type: * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_VIDEO` * `CREATIVE_TYPE_NATIVE_VIDEO`',
      })
      .exactOptional(),
    timerEvents: z
      .array(TimerEventSchema)
      .meta({
        description:
          'Timer custom events for a rich media creative. Timers track the time during which a user views and interacts with a specified part of a rich media creative. A creative can have multiple timer events, each timed independently. Leave it empty or unset for creatives containing image assets only.',
      })
      .exactOptional(),
    trackerUrls: z
      .array(z.string())
      .meta({
        description:
          "Tracking URLs for analytics providers or third-party ad technology vendors. The URLs must start with https (except on inventory that doesn't require SSL compliance). If using macros in your URL, use only macros supported by Display & Video 360. Standard URLs only, no IMG or SCRIPT tags. This field is only writeable in following creative_type: * `CREATIVE_TYPE_NATIVE` * `CREATIVE_TYPE_NATIVE_SITE_SQUARE` * `CREATIVE_TYPE_NATIVE_VIDEO`",
      })
      .exactOptional(),
    transcodes: z
      .array(TranscodeSchema)
      .meta({
        description:
          "Output only. Audio/Video transcodes. Display & Video 360 transcodes the main asset into a number of alternative versions that use different file formats or have different properties (resolution, audio bit rate, and video bit rate), each designed for specific video players or bandwidths. These transcodes give a publisher's system more options to choose from for each impression on your video and ensures that the appropriate file serves based on the viewer’s connection and screen size. This field is only supported in following creative_type: * `CREATIVE_TYPE_VIDEO` * `CREATIVE_TYPE_NATIVE_VIDEO` * `CREATIVE_TYPE_AUDIO`",
        readOnly: true,
      })
      .exactOptional(),
    universalAdId: UniversalAdIdSchema.meta({
      description:
        'Optional. An optional creative identifier provided by a registry that is unique across all platforms. Universal Ad ID is part of the VAST 4.0 standard. It can be modified after the creative is created. This field is only supported for the following creative_type: * `CREATIVE_TYPE_VIDEO`',
    }).exactOptional(),
    updateTime: z
      .string()
      .meta({
        description:
          'Output only. The timestamp when the creative was last updated, either by the user or system (e.g. creative review). Assigned by the system.',
        readOnly: true,
      })
      .exactOptional(),
    vastTagUrl: z
      .string()
      .meta({
        description:
          'Optional. The URL of the VAST tag for a third-party VAST tag creative. Required and only valid for third-party VAST tag creatives. Third-party VAST tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_VIDEO`',
      })
      .exactOptional(),
    vpaid: z
      .boolean()
      .meta({
        description:
          'Output only. Indicates the third-party VAST tag creative requires VPAID (Digital Video Player-Ad Interface). Output only and only valid for third-party VAST tag creatives. Third-party VAST tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_VIDEO`',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A single Creative.' })

export type Creative = z.infer<typeof CreativeSchema>

export const InventorySourceDisplayCreativeConfigSchema = z
  .object({
    creativeSize: DimensionsSchema.meta({
      description:
        'The size requirements for display creatives that can be assigned to the inventory source.',
    }).exactOptional(),
  })
  .meta({ description: 'The configuration for display creatives.' })

export type InventorySourceDisplayCreativeConfig = z.infer<
  typeof InventorySourceDisplayCreativeConfigSchema
>

export const InventorySourceVideoCreativeConfigSchema = z
  .object({
    duration: z
      .string()
      .meta({
        description:
          'The duration requirements for the video creatives that can be assigned to the inventory source.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The configuration for video creatives.' })

export type InventorySourceVideoCreativeConfig = z.infer<
  typeof InventorySourceVideoCreativeConfigSchema
>

export const CreativeConfigSchema = z
  .object({
    creativeType: z
      .enum([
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
      ])
      .meta({
        description:
          'The type of creative that can be assigned to the inventory source. Only the following types are supported: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_VIDEO`',
      })
      .exactOptional(),
    displayCreativeConfig: InventorySourceDisplayCreativeConfigSchema.meta({
      description:
        'The configuration for display creatives. Applicable when creative_type is `CREATIVE_TYPE_STANDARD`.',
    }).exactOptional(),
    videoCreativeConfig: InventorySourceVideoCreativeConfigSchema.meta({
      description:
        'The configuration for video creatives. Applicable when creative_type is `CREATIVE_TYPE_VIDEO`.',
    }).exactOptional(),
  })
  .meta({ description: 'Creative requirements configuration for the inventory source.' })

export type CreativeConfig = z.infer<typeof CreativeConfigSchema>

export const CustomBiddingModelDetailsSchema = z
  .object({
    advertiserId: z
      .string()
      .meta({ description: 'The unique ID of the relevant advertiser.' })
      .exactOptional(),
    readinessState: z
      .enum([
        'READINESS_STATE_UNSPECIFIED',
        'READINESS_STATE_ACTIVE',
        'READINESS_STATE_INSUFFICIENT_DATA',
        'READINESS_STATE_TRAINING',
        'READINESS_STATE_NO_VALID_SCRIPT',
      ])
      .meta({ description: 'The readiness state of custom bidding model.' })
      .exactOptional(),
    suspensionState: z
      .enum([
        'SUSPENSION_STATE_UNSPECIFIED',
        'SUSPENSION_STATE_ENABLED',
        'SUSPENSION_STATE_DORMANT',
        'SUSPENSION_STATE_SUSPENDED',
      ])
      .meta({
        description: 'Output only. The suspension state of custom bidding model.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description: 'The details of a custom bidding algorithm model for a single shared advertiser.',
  })

export type CustomBiddingModelDetails = z.infer<typeof CustomBiddingModelDetailsSchema>

export const CustomBiddingAlgorithmSchema = z
  .object({
    advertiserId: z
      .string()
      .meta({
        description:
          'Immutable. The unique ID of the advertiser that owns the custom bidding algorithm.',
      })
      .exactOptional(),
    customBiddingAlgorithmId: z
      .string()
      .meta({
        description:
          'Output only. The unique ID of the custom bidding algorithm. Assigned by the system.',
        readOnly: true,
      })
      .exactOptional(),
    customBiddingAlgorithmType: z
      .enum([
        'CUSTOM_BIDDING_ALGORITHM_TYPE_UNSPECIFIED',
        'SCRIPT_BASED',
        'ADS_DATA_HUB_BASED',
        'GOAL_BUILDER_BASED',
      ])
      .meta({ description: 'Required. Immutable. The type of custom bidding algorithm.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Required. The display name of the custom bidding algorithm. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      })
      .exactOptional(),
    entityStatus: z
      .enum([
        'ENTITY_STATUS_UNSPECIFIED',
        'ENTITY_STATUS_ACTIVE',
        'ENTITY_STATUS_ARCHIVED',
        'ENTITY_STATUS_DRAFT',
        'ENTITY_STATUS_PAUSED',
        'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
      ])
      .meta({
        description:
          'Controls whether or not the custom bidding algorithm can be used as a bidding strategy. Accepted values are: * `ENTITY_STATUS_ACTIVE` * `ENTITY_STATUS_ARCHIVED`',
      })
      .exactOptional(),
    modelDetails: z
      .array(CustomBiddingModelDetailsSchema)
      .meta({
        description:
          'Output only. The details of custom bidding models for each advertiser who has access. This field may only include the details of the queried advertiser if the algorithm [`owner`](/display-video/api/reference/rest/v1/customBiddingAlgorithms#CustomBiddingAlgorithm.FIELDS.oneof_owner) is a partner and is being retrieved using an advertiser [`accessor`](/display-video/api/reference/rest/v1/customBiddingAlgorithms/list#body.QUERY_PARAMETERS.oneof_accessor).',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Output only. The resource name of the custom bidding algorithm.',
        readOnly: true,
      })
      .exactOptional(),
    partnerId: z
      .string()
      .meta({
        description:
          'Immutable. The unique ID of the partner that owns the custom bidding algorithm.',
      })
      .exactOptional(),
    sharedAdvertiserIds: z
      .array(z.string())
      .meta({
        description:
          'The IDs of the advertisers who have access to this algorithm. If advertiser_id is set, this field will only consist of that value. This field will not be set if the algorithm [`owner`](/display-video/api/reference/rest/v1/customBiddingAlgorithms#CustomBiddingAlgorithm.FIELDS.oneof_owner) is a partner and is being retrieved using an advertiser [`accessor`](/display-video/api/reference/rest/v1/customBiddingAlgorithms/list#body.QUERY_PARAMETERS.oneof_accessor).',
      })
      .exactOptional(),
  })
  .meta({ description: 'A single custom bidding algorithm.' })

export type CustomBiddingAlgorithm = z.infer<typeof CustomBiddingAlgorithmSchema>

export const ScriptErrorSchema = z
  .object({
    column: z
      .string()
      .meta({ description: 'The column number in the script where the error was thrown.' })
      .exactOptional(),
    errorCode: z
      .enum(['ERROR_CODE_UNSPECIFIED', 'SYNTAX_ERROR', 'DEPRECATED_SYNTAX', 'INTERNAL_ERROR'])
      .meta({ description: 'The type of error.' })
      .exactOptional(),
    errorMessage: z.string().meta({ description: 'The detailed error message.' }).exactOptional(),
    line: z
      .string()
      .meta({ description: 'The line number in the script where the error was thrown.' })
      .exactOptional(),
  })
  .meta({ description: 'An error message for a custom bidding script.' })

export type ScriptError = z.infer<typeof ScriptErrorSchema>

export const CustomBiddingScriptRefSchema = z
  .object({
    resourceName: z
      .string()
      .meta({
        description:
          'A resource name to be used in media.download to Download the script files. Or media.upload to Upload the script files. Resource names have the format `customBiddingAlgorithms/{custom_bidding_algorithm_id}/scriptRef/{ref_id}`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The reference to the uploaded custom bidding script file.' })

export type CustomBiddingScriptRef = z.infer<typeof CustomBiddingScriptRefSchema>

export const CustomBiddingScriptSchema = z
  .object({
    active: z
      .boolean()
      .meta({
        description:
          'Output only. Whether the script is currently being used for scoring by the parent algorithm.',
        readOnly: true,
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The time when the script was created.', readOnly: true })
      .exactOptional(),
    customBiddingAlgorithmId: z
      .string()
      .meta({
        description:
          'Output only. The unique ID of the custom bidding algorithm the script belongs to.',
        readOnly: true,
      })
      .exactOptional(),
    customBiddingScriptId: z
      .string()
      .meta({
        description: 'Output only. The unique ID of the custom bidding script.',
        readOnly: true,
      })
      .exactOptional(),
    errors: z
      .array(ScriptErrorSchema)
      .meta({
        description:
          'Output only. Error details of a rejected custom bidding script. This field will only be populated when Script.state is REJECTED.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Output only. The resource name of the custom bidding script.',
        readOnly: true,
      })
      .exactOptional(),
    script: CustomBiddingScriptRefSchema.meta({
      description: 'The reference to the uploaded script file.',
    }).exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'ACCEPTED', 'REJECTED', 'PENDING'])
      .meta({ description: 'Output only. The state of the custom bidding script.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A single custom bidding script.' })

export type CustomBiddingScript = z.infer<typeof CustomBiddingScriptSchema>

export const CustomLabelSchema = z
  .object({
    key: z
      .enum([
        'CUSTOM_LABEL_KEY_UNSPECIFIED',
        'CUSTOM_LABEL_KEY_0',
        'CUSTOM_LABEL_KEY_1',
        'CUSTOM_LABEL_KEY_2',
        'CUSTOM_LABEL_KEY_3',
        'CUSTOM_LABEL_KEY_4',
      ])
      .meta({ description: 'The key of the label.' })
      .exactOptional(),
    value: z.string().meta({ description: 'The value of the label.' }).exactOptional(),
  })
  .meta({ description: 'The key and value of a custom label.' })

export type CustomLabel = z.infer<typeof CustomLabelSchema>

export const CustomListSchema = z
  .object({
    customListId: z
      .string()
      .meta({
        description: 'Output only. The unique ID of the custom list. Assigned by the system.',
        readOnly: true,
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Output only. The display name of the custom list. .', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. The resource name of the custom list.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a custom list entity, such as a custom affinity or custom intent audience list.',
  })

export type CustomList = z.infer<typeof CustomListSchema>

export const DeactivateManualTriggerRequestSchema = z
  .object({})
  .meta({ description: 'Request message for ManualTriggerService.DeactivateManualTrigger.' })

export type DeactivateManualTriggerRequest = z.infer<typeof DeactivateManualTriggerRequestSchema>

export const DeviceMakeModelTargetingOptionDetailsSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description: 'Output only. The display name of the device make and model.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a targetable device make and model. This will be populated in the device_make_model_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_DEVICE_MAKE_MODEL`.',
  })

export type DeviceMakeModelTargetingOptionDetails = z.infer<
  typeof DeviceMakeModelTargetingOptionDetailsSchema
>

export const DeviceTypeTargetingOptionDetailsSchema = z
  .object({
    deviceType: z
      .enum([
        'DEVICE_TYPE_UNSPECIFIED',
        'DEVICE_TYPE_COMPUTER',
        'DEVICE_TYPE_CONNECTED_TV',
        'DEVICE_TYPE_SMART_PHONE',
        'DEVICE_TYPE_TABLET',
      ])
      .meta({
        description: 'Output only. The device type that is used to be targeted.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a targetable device type. This will be populated in the device_type_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_DEVICE_TYPE`.',
  })

export type DeviceTypeTargetingOptionDetails = z.infer<
  typeof DeviceTypeTargetingOptionDetailsSchema
>

export const DigitalContentLabelTargetingOptionDetailsSchema = z
  .object({
    contentRatingTier: z
      .enum([
        'CONTENT_RATING_TIER_UNSPECIFIED',
        'CONTENT_RATING_TIER_UNRATED',
        'CONTENT_RATING_TIER_GENERAL',
        'CONTENT_RATING_TIER_PARENTAL_GUIDANCE',
        'CONTENT_RATING_TIER_TEENS',
        'CONTENT_RATING_TIER_MATURE',
        'CONTENT_RATING_TIER_FAMILIES',
      ])
      .meta({
        description: 'Output only. An enum for the content label brand safety tiers.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a targetable digital content label rating tier. This will be populated in the digital_content_label_details field of the TargetingOption when targeting_type is `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION`.',
  })

export type DigitalContentLabelTargetingOptionDetails = z.infer<
  typeof DigitalContentLabelTargetingOptionDetailsSchema
>

export const DisplayVideoSourceAdSchema = z
  .object({
    creativeId: z.string().meta({ description: 'The ID of the source creative.' }).exactOptional(),
  })
  .meta({ description: 'The ad sourced from a DV360 creative.' })

export type DisplayVideoSourceAd = z.infer<typeof DisplayVideoSourceAdSchema>

export const DuplicateLineItemRequestSchema = z
  .object({
    targetDisplayName: z
      .string()
      .meta({
        description:
          'The display name of the new line item. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for LineItemService.DuplicateLineItem.' })

export type DuplicateLineItemRequest = z.infer<typeof DuplicateLineItemRequestSchema>

export const DuplicateLineItemResponseSchema = z.object({
  duplicateLineItemId: z
    .string()
    .meta({ description: 'The ID of the created line item.' })
    .exactOptional(),
})

export type DuplicateLineItemResponse = z.infer<typeof DuplicateLineItemResponseSchema>

export const MobileDeviceIdListSchema = z
  .object({
    mobileDeviceIds: z
      .array(z.string())
      .meta({
        description:
          "A list of mobile device IDs defining Customer Match audience members. The size of mobile_device_ids mustn't be greater than 500,000.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Wrapper message for a list of mobile device IDs defining Customer Match audience members.',
  })

export type MobileDeviceIdList = z.infer<typeof MobileDeviceIdListSchema>

export const EditCustomerMatchMembersRequestSchema = z
  .object({
    addedContactInfoList: ContactInfoListSchema.meta({
      description: 'Input only. A list of contact information to define the members to be added.',
    }).exactOptional(),
    addedMobileDeviceIdList: MobileDeviceIdListSchema.meta({
      description: 'Input only. A list of mobile device IDs to define the members to be added.',
    }).exactOptional(),
    advertiserId: z
      .string()
      .meta({
        description:
          'Required. The ID of the owner advertiser of the updated Customer Match FirstAndThirdPartyAudience.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Request message for FirstAndThirdPartyAudienceService.EditCustomerMatchMembers.',
  })

export type EditCustomerMatchMembersRequest = z.infer<typeof EditCustomerMatchMembersRequestSchema>

export const EditCustomerMatchMembersResponseSchema = z
  .object({
    firstAndThirdPartyAudienceId: z
      .string()
      .meta({
        description: 'Required. The ID of the updated Customer Match FirstAndThirdPartyAudience.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'The response of FirstAndThirdPartyAudienceService.EditCustomerMatchMembers.',
  })

export type EditCustomerMatchMembersResponse = z.infer<
  typeof EditCustomerMatchMembersResponseSchema
>

export const EditGuaranteedOrderReadAccessorsRequestSchema = z
  .object({
    addedAdvertisers: z
      .array(z.string())
      .meta({ description: 'The advertisers to add as read accessors to the guaranteed order.' })
      .exactOptional(),
    partnerId: z
      .string()
      .meta({ description: 'Required. The partner context in which the change is being made.' })
      .exactOptional(),
    readAccessInherited: z
      .boolean()
      .meta({
        description:
          'Whether to give all advertisers of the read/write accessor partner read access to the guaranteed order. Only applicable if read_write_partner_id is set in the guaranteed order.',
      })
      .exactOptional(),
    removedAdvertisers: z
      .array(z.string())
      .meta({ description: 'The advertisers to remove as read accessors to the guaranteed order.' })
      .exactOptional(),
  })
  .meta({
    description: 'Request message for GuaranteedOrderService.EditGuaranteedOrderReadAccessors.',
  })

export type EditGuaranteedOrderReadAccessorsRequest = z.infer<
  typeof EditGuaranteedOrderReadAccessorsRequestSchema
>

export const EditGuaranteedOrderReadAccessorsResponseSchema = z.object({
  readAccessInherited: z
    .boolean()
    .meta({
      description:
        'Whether all advertisers of read_write_partner_id have read access to the guaranteed order.',
    })
    .exactOptional(),
  readAdvertiserIds: z
    .array(z.string())
    .meta({ description: 'The IDs of advertisers with read access to the guaranteed order.' })
    .exactOptional(),
})

export type EditGuaranteedOrderReadAccessorsResponse = z.infer<
  typeof EditGuaranteedOrderReadAccessorsResponseSchema
>

export const EditInventorySourceReadWriteAccessorsRequestAdvertisersUpdateSchema = z
  .object({
    addedAdvertisers: z
      .array(z.string())
      .meta({ description: 'The advertisers to add.' })
      .exactOptional(),
    removedAdvertisers: z
      .array(z.string())
      .meta({ description: 'The advertisers to remove.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Update to the list of advertisers with read/write access to the inventory source.',
  })

export type EditInventorySourceReadWriteAccessorsRequestAdvertisersUpdate = z.infer<
  typeof EditInventorySourceReadWriteAccessorsRequestAdvertisersUpdateSchema
>

export const EditInventorySourceReadWriteAccessorsRequestSchema = z
  .object({
    advertisersUpdate: EditInventorySourceReadWriteAccessorsRequestAdvertisersUpdateSchema.meta({
      description:
        'The advertisers to add or remove from the list of advertisers that have read/write access to the inventory source. This change will remove an existing partner read/write accessor.',
    }).exactOptional(),
    assignPartner: z
      .boolean()
      .meta({
        description:
          'Set the partner context as read/write accessor of the inventory source. This will remove all other current read/write advertiser accessors.',
      })
      .exactOptional(),
    partnerId: z
      .string()
      .meta({
        description: 'Required. The partner context by which the accessors change is being made.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Request message for InventorySourceService.EditInventorySourceReadWriteAccessors.',
  })

export type EditInventorySourceReadWriteAccessorsRequest = z.infer<
  typeof EditInventorySourceReadWriteAccessorsRequestSchema
>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const EnvironmentTargetingOptionDetailsSchema = z
  .object({
    environment: z
      .enum([
        'ENVIRONMENT_UNSPECIFIED',
        'ENVIRONMENT_WEB_OPTIMIZED',
        'ENVIRONMENT_WEB_NOT_OPTIMIZED',
        'ENVIRONMENT_APP',
      ])
      .meta({ description: 'Output only. The serving environment.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a targetable environment. This will be populated in the environment_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_ENVIRONMENT`.',
  })

export type EnvironmentTargetingOptionDetails = z.infer<
  typeof EnvironmentTargetingOptionDetailsSchema
>

export const ExchangeConfigEnabledExchangeSchema = z
  .object({
    exchange: z
      .enum([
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
      ])
      .meta({ description: 'The enabled exchange.' })
      .exactOptional(),
    googleAdManagerAgencyId: z
      .string()
      .meta({
        description:
          'Output only. Agency ID of Google Ad Manager. The field is only relevant when Google Ad Manager is the enabled exchange.',
        readOnly: true,
      })
      .exactOptional(),
    googleAdManagerBuyerNetworkId: z
      .string()
      .meta({
        description:
          'Output only. Network ID of Google Ad Manager. The field is only relevant when Google Ad Manager is the enabled exchange.',
        readOnly: true,
      })
      .exactOptional(),
    seatId: z
      .string()
      .meta({ description: 'Output only. Seat ID of the enabled exchange.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'An enabled exchange in the partner.' })

export type ExchangeConfigEnabledExchange = z.infer<typeof ExchangeConfigEnabledExchangeSchema>

export const ExchangeConfigSchema = z
  .object({
    enabledExchanges: z
      .array(ExchangeConfigEnabledExchangeSchema)
      .meta({
        description:
          'All enabled exchanges in the partner. Duplicate enabled exchanges will be ignored.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Settings that control which exchanges are enabled for a partner.' })

export type ExchangeConfig = z.infer<typeof ExchangeConfigSchema>

export const ExchangeTargetingOptionDetailsSchema = z
  .object({
    exchange: z
      .enum([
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
      ])
      .meta({ description: 'Output only. The type of exchange.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a targetable exchange. This will be populated in the exchange_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_EXCHANGE`.',
  })

export type ExchangeTargetingOptionDetails = z.infer<typeof ExchangeTargetingOptionDetailsSchema>

export const FirstAndThirdPartyAudienceSchema = z
  .object({
    activeDisplayAudienceSize: z
      .string()
      .meta({
        description:
          'Output only. The estimated audience size for the Display network in the past month. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only returned in GET request.',
        readOnly: true,
      })
      .exactOptional(),
    appId: z
      .string()
      .meta({
        description:
          'The app_id matches with the type of the mobile_device_ids being uploaded. Only applicable to audience_type `CUSTOMER_MATCH_DEVICE_ID`',
      })
      .exactOptional(),
    audienceSource: z
      .enum([
        'AUDIENCE_SOURCE_UNSPECIFIED',
        'DISPLAY_VIDEO_360',
        'CAMPAIGN_MANAGER',
        'AD_MANAGER',
        'SEARCH_ADS_360',
        'YOUTUBE',
        'ADS_DATA_HUB',
      ])
      .meta({ description: 'Output only. The source of the audience.', readOnly: true })
      .exactOptional(),
    audienceType: z
      .enum([
        'AUDIENCE_TYPE_UNSPECIFIED',
        'CUSTOMER_MATCH_CONTACT_INFO',
        'CUSTOMER_MATCH_DEVICE_ID',
        'CUSTOMER_MATCH_USER_ID',
        'ACTIVITY_BASED',
        'FREQUENCY_CAP',
        'TAG_BASED',
        'YOUTUBE_USERS',
        'LICENSED',
      ])
      .meta({ description: 'The type of the audience.' })
      .exactOptional(),
    contactInfoList: ContactInfoListSchema.meta({
      description:
        'Input only. A list of contact information to define the initial audience members. Only applicable to audience_type `CUSTOMER_MATCH_CONTACT_INFO`',
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'The user-provided description of the audience. Only applicable to first party audiences.',
      })
      .exactOptional(),
    displayAudienceSize: z
      .string()
      .meta({
        description:
          'Output only. The estimated audience size for the Display network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only returned in GET request.',
        readOnly: true,
      })
      .exactOptional(),
    displayDesktopAudienceSize: z
      .string()
      .meta({
        description:
          'Output only. The estimated desktop audience size in Display network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
        readOnly: true,
      })
      .exactOptional(),
    displayMobileAppAudienceSize: z
      .string()
      .meta({
        description:
          'Output only. The estimated mobile app audience size in Display network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
        readOnly: true,
      })
      .exactOptional(),
    displayMobileWebAudienceSize: z
      .string()
      .meta({
        description:
          'Output only. The estimated mobile web audience size in Display network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
        readOnly: true,
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'The display name of the first and third party audience.' })
      .exactOptional(),
    firstAndThirdPartyAudienceId: z
      .string()
      .meta({
        description:
          'Output only. The unique ID of the first and third party audience. Assigned by the system.',
        readOnly: true,
      })
      .exactOptional(),
    firstAndThirdPartyAudienceType: z
      .enum([
        'FIRST_AND_THIRD_PARTY_AUDIENCE_TYPE_UNSPECIFIED',
        'FIRST_AND_THIRD_PARTY_AUDIENCE_TYPE_FIRST_PARTY',
        'FIRST_AND_THIRD_PARTY_AUDIENCE_TYPE_THIRD_PARTY',
      ])
      .meta({ description: 'Whether the audience is a first or third party audience.' })
      .exactOptional(),
    gmailAudienceSize: z
      .string()
      .meta({
        description:
          'Output only. The estimated audience size for Gmail network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
        readOnly: true,
      })
      .exactOptional(),
    membershipDurationDays: z
      .string()
      .meta({
        description:
          'The duration in days that an entry remains in the audience after the qualifying event. If the audience has no expiration, set the value of this field to 10000. Otherwise, the set value must be greater than 0 and less than or equal to 540. Only applicable to first party audiences. This field is required if one of the following audience_type is used: * `CUSTOMER_MATCH_CONTACT_INFO` * `CUSTOMER_MATCH_DEVICE_ID`',
      })
      .exactOptional(),
    mobileDeviceIdList: MobileDeviceIdListSchema.meta({
      description:
        'Input only. A list of mobile device IDs to define the initial audience members. Only applicable to audience_type `CUSTOMER_MATCH_DEVICE_ID`',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Output only. The resource name of the first and third party audience.',
        readOnly: true,
      })
      .exactOptional(),
    youtubeAudienceSize: z
      .string()
      .meta({
        description:
          'Output only. The estimated audience size for YouTube network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a first or third party audience list used for targeting. First party audiences are created via usage of client data. Third party audiences are provided by Third Party data providers and can only be licensed to customers.',
  })

export type FirstAndThirdPartyAudience = z.infer<typeof FirstAndThirdPartyAudienceSchema>

export const LookbackWindowSchema = z
  .object({
    clickDays: z
      .int32()
      .meta({
        description:
          'Lookback window, in days, from the last time a given user clicked on one of your ads.',
      })
      .exactOptional(),
    impressionDays: z
      .int32()
      .meta({
        description:
          'Lookback window, in days, from the last time a given user viewed one of your ads.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies how many days into the past to look when determining whether to record a conversion.',
  })

export type LookbackWindow = z.infer<typeof LookbackWindowSchema>

export const FloodlightGroupSchema = z
  .object({
    activeViewConfig: ActiveViewVideoViewabilityMetricConfigSchema.meta({
      description:
        'The Active View video viewability metric configuration for the Floodlight group.',
    }).exactOptional(),
    customVariables: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'User-defined custom variables owned by the Floodlight group. Use custom Floodlight variables to create reporting data that is tailored to your unique business needs. Custom Floodlight variables use the keys `U1=`, `U2=`, and so on, and can take any values that you choose to pass to them. You can use them to track virtually any type of data that you collect about your customers, such as the genre of movie that a customer purchases, the country to which the item is shipped, and so on. Custom Floodlight variables may not be used to pass any data that could be used or recognized as personally identifiable information (PII). Example: `custom_variables { fields { "U1": value { number_value: 123.4 }, "U2": value { string_value: "MyVariable2" }, "U3": value { string_value: "MyVariable3" } } }` Acceptable values for keys are "U1" through "U100", inclusive. String values must be less than 64 characters long, and cannot contain the following characters: `"<>`.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Required. The display name of the Floodlight group.' })
      .exactOptional(),
    floodlightGroupId: z
      .string()
      .meta({
        description: 'Output only. The unique ID of the Floodlight group. Assigned by the system.',
        readOnly: true,
      })
      .exactOptional(),
    lookbackWindow: LookbackWindowSchema.meta({
      description:
        'Required. The lookback window for the Floodlight group. Both click_days and impression_days are required. Acceptable values for both are `0` to `90`, inclusive.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Output only. The resource name of the Floodlight group.',
        readOnly: true,
      })
      .exactOptional(),
    webTagType: z
      .enum([
        'WEB_TAG_TYPE_UNSPECIFIED',
        'WEB_TAG_TYPE_NONE',
        'WEB_TAG_TYPE_IMAGE',
        'WEB_TAG_TYPE_DYNAMIC',
      ])
      .meta({ description: 'Required. The web tag type enabled for the Floodlight group.' })
      .exactOptional(),
  })
  .meta({ description: 'A single Floodlight group.' })

export type FloodlightGroup = z.infer<typeof FloodlightGroupSchema>

export const GenderTargetingOptionDetailsSchema = z
  .object({
    gender: z
      .enum(['GENDER_UNSPECIFIED', 'GENDER_MALE', 'GENDER_FEMALE', 'GENDER_UNKNOWN'])
      .meta({ description: 'Output only. The gender of an audience.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a targetable gender. This will be populated in the gender_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_GENDER`.',
  })

export type GenderTargetingOptionDetails = z.infer<typeof GenderTargetingOptionDetailsSchema>

export const GenerateDefaultLineItemRequestSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          'Required. The display name of the line item. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      })
      .exactOptional(),
    insertionOrderId: z
      .string()
      .meta({
        description:
          'Required. The unique ID of the insertion order that the line item belongs to.',
      })
      .exactOptional(),
    lineItemType: z
      .enum([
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
      ])
      .meta({ description: 'Required. The type of the line item.' })
      .exactOptional(),
    mobileApp: MobileAppSchema.meta({
      description:
        'The mobile app promoted by the line item. This is applicable only when line_item_type is either `LINE_ITEM_TYPE_DISPLAY_MOBILE_APP_INSTALL` or `LINE_ITEM_TYPE_VIDEO_MOBILE_APP_INSTALL`.',
    }).exactOptional(),
  })
  .meta({ description: 'Request message for LineItemService.GenerateDefaultLineItem.' })

export type GenerateDefaultLineItemRequest = z.infer<typeof GenerateDefaultLineItemRequestSchema>

export const GeoRegionSearchTermsSchema = z
  .object({
    geoRegionQuery: z
      .string()
      .meta({
        description:
          'The search query for the desired geo region. The query can be a prefix, e.g. "New Yor", "Seattle", "USA", etc.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Search terms for geo region targeting options.' })

export type GeoRegionSearchTerms = z.infer<typeof GeoRegionSearchTermsSchema>

export const GeoRegionTargetingOptionDetailsSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          'Output only. The display name of the geographic region (e.g., "Ontario, Canada").',
        readOnly: true,
      })
      .exactOptional(),
    geoRegionType: z
      .enum([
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
      ])
      .meta({
        description: 'Output only. The type of geographic region targeting.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a targetable geographic region. This will be populated in the geo_region_details field when targeting_type is `TARGETING_TYPE_GEO_REGION`.',
  })

export type GeoRegionTargetingOptionDetails = z.infer<typeof GeoRegionTargetingOptionDetailsSchema>

export const GoogleAudienceSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description: 'Output only. The display name of the Google audience. .',
        readOnly: true,
      })
      .exactOptional(),
    googleAudienceId: z
      .string()
      .meta({
        description: 'Output only. The unique ID of the Google audience. Assigned by the system.',
        readOnly: true,
      })
      .exactOptional(),
    googleAudienceType: z
      .enum([
        'GOOGLE_AUDIENCE_TYPE_UNSPECIFIED',
        'GOOGLE_AUDIENCE_TYPE_AFFINITY',
        'GOOGLE_AUDIENCE_TYPE_IN_MARKET',
        'GOOGLE_AUDIENCE_TYPE_INSTALLED_APPS',
        'GOOGLE_AUDIENCE_TYPE_NEW_MOBILE_DEVICES',
        'GOOGLE_AUDIENCE_TYPE_LIFE_EVENT',
        'GOOGLE_AUDIENCE_TYPE_EXTENDED_DEMOGRAPHIC',
      ])
      .meta({ description: 'Output only. The type of Google audience. .', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Output only. The resource name of the google audience.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Describes a Google audience resource. Includes Google audience lists.' })

export type GoogleAudience = z.infer<typeof GoogleAudienceSchema>

export const GoogleBytestreamMediaSchema = z
  .object({
    resourceName: z.string().meta({ description: 'Name of the media resource.' }).exactOptional(),
  })
  .meta({ description: 'Media resource.' })

export type GoogleBytestreamMedia = z.infer<typeof GoogleBytestreamMediaSchema>

export const GuaranteedOrderStatusSchema = z
  .object({
    configStatus: z
      .enum(['GUARANTEED_ORDER_CONFIG_STATUS_UNSPECIFIED', 'PENDING', 'COMPLETED'])
      .meta({
        description:
          'Output only. The configuration status of the guaranteed order. Acceptable values are `PENDING` and `COMPLETED`. A guaranteed order must be configured (fill in the required fields, choose creatives, and select a default campaign) before it can serve. Currently the configuration action can only be performed via UI.',
        readOnly: true,
      })
      .exactOptional(),
    entityPauseReason: z
      .string()
      .meta({
        description:
          'The user-provided reason for pausing this guaranteed order. Must be UTF-8 encoded with a maximum length of 100 bytes. Only applicable when entity_status is set to `ENTITY_STATUS_PAUSED`.',
      })
      .exactOptional(),
    entityStatus: z
      .enum([
        'ENTITY_STATUS_UNSPECIFIED',
        'ENTITY_STATUS_ACTIVE',
        'ENTITY_STATUS_ARCHIVED',
        'ENTITY_STATUS_DRAFT',
        'ENTITY_STATUS_PAUSED',
        'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
      ])
      .meta({
        description:
          'Whether or not the guaranteed order is servable. Acceptable values are `ENTITY_STATUS_ACTIVE`, `ENTITY_STATUS_ARCHIVED`, and `ENTITY_STATUS_PAUSED`. Default value is `ENTITY_STATUS_ACTIVE`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The status settings of the guaranteed order.' })

export type GuaranteedOrderStatus = z.infer<typeof GuaranteedOrderStatusSchema>

export const GuaranteedOrderSchema = z
  .object({
    defaultAdvertiserId: z
      .string()
      .meta({
        description:
          'Output only. The ID of default advertiser of the guaranteed order. The default advertiser is either the read_write_advertiser_id or, if that is not set, the first advertiser listed in read_advertiser_ids. Otherwise, there is no default advertiser.',
        readOnly: true,
      })
      .exactOptional(),
    defaultCampaignId: z
      .string()
      .meta({
        description:
          'The ID of the default campaign that is assigned to the guaranteed order. The default campaign must belong to the default advertiser.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Required. The display name of the guaranteed order. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      })
      .exactOptional(),
    exchange: z
      .enum([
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
      ])
      .meta({
        description: 'Required. Immutable. The exchange where the guaranteed order originated.',
      })
      .exactOptional(),
    guaranteedOrderId: z
      .string()
      .meta({
        description:
          'Output only. The unique identifier of the guaranteed order. The guaranteed order IDs have the format `{exchange}-{legacy_guaranteed_order_id}`.',
        readOnly: true,
      })
      .exactOptional(),
    legacyGuaranteedOrderId: z
      .string()
      .meta({
        description:
          'Output only. The legacy ID of the guaranteed order. Assigned by the original exchange. The legacy ID is unique within one exchange, but is not guaranteed to be unique across all guaranteed orders. This ID is used in SDF and UI.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Output only. The resource name of the guaranteed order.',
        readOnly: true,
      })
      .exactOptional(),
    publisherName: z
      .string()
      .meta({
        description:
          'Required. The publisher name of the guaranteed order. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      })
      .exactOptional(),
    readAccessInherited: z
      .boolean()
      .meta({
        description:
          'Whether all advertisers of read_write_partner_id have read access to the guaranteed order. Only applicable if read_write_partner_id is set. If True, overrides read_advertiser_ids.',
      })
      .exactOptional(),
    readAdvertiserIds: z
      .array(z.string())
      .meta({
        description:
          'The IDs of advertisers with read access to the guaranteed order. This field must not include the advertiser assigned to read_write_advertiser_id if it is set. All advertisers in this field must belong to read_write_partner_id or the same partner as read_write_advertiser_id.',
      })
      .exactOptional(),
    readWriteAdvertiserId: z
      .string()
      .meta({
        description:
          'The advertiser with read/write access to the guaranteed order. This is also the default advertiser of the guaranteed order.',
      })
      .exactOptional(),
    readWritePartnerId: z
      .string()
      .meta({ description: 'The partner with read/write access to the guaranteed order.' })
      .exactOptional(),
    status: GuaranteedOrderStatusSchema.meta({
      description: 'The status settings of the guaranteed order.',
    }).exactOptional(),
    updateTime: z
      .string()
      .meta({
        description:
          'Output only. The timestamp when the guaranteed order was last updated. Assigned by the system.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A guaranteed order. Guaranteed orders are parent entity of guaranteed inventory sources. When creating a guaranteed inventory source, a guaranteed order ID must be assigned to the inventory source.',
  })

export type GuaranteedOrder = z.infer<typeof GuaranteedOrderSchema>

export const HouseholdIncomeTargetingOptionDetailsSchema = z
  .object({
    householdIncome: z
      .enum([
        'HOUSEHOLD_INCOME_UNSPECIFIED',
        'HOUSEHOLD_INCOME_UNKNOWN',
        'HOUSEHOLD_INCOME_LOWER_50_PERCENT',
        'HOUSEHOLD_INCOME_TOP_41_TO_50_PERCENT',
        'HOUSEHOLD_INCOME_TOP_31_TO_40_PERCENT',
        'HOUSEHOLD_INCOME_TOP_21_TO_30_PERCENT',
        'HOUSEHOLD_INCOME_TOP_11_TO_20_PERCENT',
        'HOUSEHOLD_INCOME_TOP_10_PERCENT',
      ])
      .meta({ description: 'Output only. The household income of an audience.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a targetable household income. This will be populated in the household_income_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_HOUSEHOLD_INCOME`.',
  })

export type HouseholdIncomeTargetingOptionDetails = z.infer<
  typeof HouseholdIncomeTargetingOptionDetailsSchema
>

export const InStreamAdSchema = z
  .object({
    commonInStreamAttribute: CommonInStreamAttributeSchema.meta({
      description: 'Common ad attributes.',
    }).exactOptional(),
    customParameters: z
      .record(z.string(), z.string())
      .meta({
        description: 'The custom parameters to pass custom values to tracking URL template.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Details for an in-stream ad.' })

export type InStreamAd = z.infer<typeof InStreamAdSchema>

export const InsertionOrderBudgetSegmentSchema = z
  .object({
    budgetAmountMicros: z
      .string()
      .meta({
        description:
          'Required. The budget amount the insertion order will spend for the given date_range. The amount is in micros. Must be greater than 0. For example, 500000000 represents 500 standard units of the currency.',
      })
      .exactOptional(),
    campaignBudgetId: z
      .string()
      .meta({
        description:
          'The budget_id of the campaign budget that this insertion order budget segment is a part of.',
      })
      .exactOptional(),
    dateRange: DateRangeSchema.meta({
      description:
        "Required. The start and end date settings of the budget segment. They are resolved relative to the parent advertiser's time zone. * When creating a new budget segment, both `start_date` and `end_date` must be in the future. * An existing budget segment with a `start_date` in the past has a mutable `end_date` but an immutable `start_date`. * `end_date` must be the `start_date` or later, both before the year 2037.",
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'The budget segment description. It can be used to enter Purchase Order information for each budget segment and have that information printed on the invoices. Must be UTF-8 encoded.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Settings that control the budget of a single budget segment.' })

export type InsertionOrderBudgetSegment = z.infer<typeof InsertionOrderBudgetSegmentSchema>

export const InsertionOrderBudgetSchema = z
  .object({
    automationType: z
      .enum([
        'INSERTION_ORDER_AUTOMATION_TYPE_UNSPECIFIED',
        'INSERTION_ORDER_AUTOMATION_TYPE_BUDGET',
        'INSERTION_ORDER_AUTOMATION_TYPE_NONE',
        'INSERTION_ORDER_AUTOMATION_TYPE_BID_BUDGET',
      ])
      .meta({
        description:
          'The type of automation used to manage bid and budget for the insertion order. If this field is unspecified in creation, the value defaults to `INSERTION_ORDER_AUTOMATION_TYPE_NONE`.',
      })
      .exactOptional(),
    budgetSegments: z
      .array(InsertionOrderBudgetSegmentSchema)
      .meta({
        description:
          'Required. The list of budget segments. Use a budget segment to specify a specific budget for a given period of time an insertion order is running.',
      })
      .exactOptional(),
    budgetUnit: z
      .enum(['BUDGET_UNIT_UNSPECIFIED', 'BUDGET_UNIT_CURRENCY', 'BUDGET_UNIT_IMPRESSIONS'])
      .meta({
        description:
          'Required. Immutable. The budget unit specifies whether the budget is currency based or impression based.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Settings that control how insertion order budget is allocated.' })

export type InsertionOrderBudget = z.infer<typeof InsertionOrderBudgetSchema>

export const InsertionOrderSchema = z
  .object({
    advertiserId: z
      .string()
      .meta({
        description: 'Output only. The unique ID of the advertiser the insertion order belongs to.',
        readOnly: true,
      })
      .exactOptional(),
    bidStrategy: BiddingStrategySchema.meta({
      description: 'The bidding strategy of the insertion order. By default, fixed_bid is set.',
    }).exactOptional(),
    billableOutcome: z
      .enum([
        'BILLABLE_OUTCOME_UNSPECIFIED',
        'BILLABLE_OUTCOME_PAY_PER_IMPRESSION',
        'BILLABLE_OUTCOME_PAY_PER_CLICK',
        'BILLABLE_OUTCOME_PAY_PER_VIEWABLE_IMPRESSION',
      ])
      .meta({ description: 'Immutable. The billable outcome of the insertion order.' })
      .exactOptional(),
    budget: InsertionOrderBudgetSchema.meta({
      description: 'Required. The budget allocation settings of the insertion order.',
    }).exactOptional(),
    campaignId: z
      .string()
      .meta({
        description:
          'Required. Immutable. The unique ID of the campaign that the insertion order belongs to.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Required. The display name of the insertion order. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      })
      .exactOptional(),
    entityStatus: z
      .enum([
        'ENTITY_STATUS_UNSPECIFIED',
        'ENTITY_STATUS_ACTIVE',
        'ENTITY_STATUS_ARCHIVED',
        'ENTITY_STATUS_DRAFT',
        'ENTITY_STATUS_PAUSED',
        'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
      ])
      .meta({
        description:
          'Required. Controls whether or not the insertion order can spend its budget and bid on inventory. * For CreateInsertionOrder method, only `ENTITY_STATUS_DRAFT` is allowed. To activate an insertion order, use UpdateInsertionOrder method and update the status to `ENTITY_STATUS_ACTIVE` after creation. * An insertion order cannot be changed back to `ENTITY_STATUS_DRAFT` status from any other status. * An insertion order cannot be set to `ENTITY_STATUS_ACTIVE` if its parent campaign is not active.',
      })
      .exactOptional(),
    frequencyCap: FrequencyCapSchema.meta({
      description: 'Required. The frequency capping setting of the insertion order.',
    }).exactOptional(),
    insertionOrderId: z
      .string()
      .meta({
        description: 'Output only. The unique ID of the insertion order. Assigned by the system.',
        readOnly: true,
      })
      .exactOptional(),
    insertionOrderType: z
      .enum(['INSERTION_ORDER_TYPE_UNSPECIFIED', 'RTB', 'OVER_THE_TOP'])
      .meta({
        description:
          'The type of insertion order. If this field is unspecified in creation, the value defaults to `RTB`.',
      })
      .exactOptional(),
    integrationDetails: IntegrationDetailsSchema.meta({
      description: 'Additional integration details of the insertion order.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Output only. The resource name of the insertion order.',
        readOnly: true,
      })
      .exactOptional(),
    pacing: PacingSchema.meta({
      description: 'Required. The budget spending speed setting of the insertion order.',
    }).exactOptional(),
    partnerCosts: z
      .array(PartnerCostSchema)
      .meta({
        description:
          'The partner costs associated with the insertion order. If absent or empty in CreateInsertionOrder method, the newly created insertion order will inherit partner costs from the partner settings.',
      })
      .exactOptional(),
    performanceGoal: PerformanceGoalSchema.meta({
      description: 'Required. Performance goal of the insertion order.',
    }).exactOptional(),
    reservationType: z
      .enum([
        'RESERVATION_TYPE_UNSPECIFIED',
        'RESERVATION_TYPE_NOT_GUARANTEED',
        'RESERVATION_TYPE_PROGRAMMATIC_GUARANTEED',
        'RESERVATION_TYPE_TAG_GUARANTEED',
        'RESERVATION_TYPE_PETRA_VIRAL',
        'RESERVATION_TYPE_INSTANT_RESERVE',
      ])
      .meta({
        description: 'Output only. The reservation type of the insertion order.',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description:
          'Output only. The timestamp when the insertion order was last updated. Assigned by the system.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A single insertion order.' })

export type InsertionOrder = z.infer<typeof InsertionOrderSchema>

export const MoneySchema = z
  .object({
    currencyCode: z
      .string()
      .meta({ description: 'The three-letter currency code defined in ISO 4217.' })
      .exactOptional(),
    nanos: z
      .int32()
      .meta({
        description:
          'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
      })
      .exactOptional(),
    units: z
      .string()
      .meta({
        description:
          'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents an amount of money with its currency type.' })

export type Money = z.infer<typeof MoneySchema>

export const RateDetailsSchema = z
  .object({
    inventorySourceRateType: z
      .enum([
        'INVENTORY_SOURCE_RATE_TYPE_UNSPECIFIED',
        'INVENTORY_SOURCE_RATE_TYPE_CPM_FIXED',
        'INVENTORY_SOURCE_RATE_TYPE_CPM_FLOOR',
        'INVENTORY_SOURCE_RATE_TYPE_CPD',
        'INVENTORY_SOURCE_RATE_TYPE_FLAT',
      ])
      .meta({
        description:
          'The rate type. Acceptable values are `INVENTORY_SOURCE_RATE_TYPE_CPM_FIXED`, `INVENTORY_SOURCE_RATE_TYPE_CPM_FLOOR`, and `INVENTORY_SOURCE_RATE_TYPE_CPD`.',
      })
      .exactOptional(),
    minimumSpend: MoneySchema.meta({
      description:
        'Output only. The amount that the buyer has committed to spending on the inventory source up front. Only applicable for guaranteed inventory sources.',
      readOnly: true,
    }).exactOptional(),
    rate: MoneySchema.meta({ description: 'The rate for the inventory source.' }).exactOptional(),
    unitsPurchased: z
      .string()
      .meta({
        description:
          'Required for guaranteed inventory sources. The number of impressions guaranteed by the seller.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The rate related settings of the inventory source.' })

export type RateDetails = z.infer<typeof RateDetailsSchema>

export const InventorySourceAccessorsAdvertiserAccessorsSchema = z
  .object({
    advertiserIds: z
      .array(z.string())
      .meta({ description: 'The IDs of the advertisers.' })
      .exactOptional(),
  })
  .meta({ description: 'The advertisers with access to the inventory source.' })

export type InventorySourceAccessorsAdvertiserAccessors = z.infer<
  typeof InventorySourceAccessorsAdvertiserAccessorsSchema
>

export const InventorySourceAccessorsPartnerAccessorSchema = z
  .object({ partnerId: z.string().meta({ description: 'The ID of the partner.' }).exactOptional() })
  .meta({ description: 'The partner with access to the inventory source.' })

export type InventorySourceAccessorsPartnerAccessor = z.infer<
  typeof InventorySourceAccessorsPartnerAccessorSchema
>

export const InventorySourceAccessorsSchema = z
  .object({
    advertisers: InventorySourceAccessorsAdvertiserAccessorsSchema.meta({
      description:
        'The advertisers with access to the inventory source. All advertisers must belong to the same partner.',
    }).exactOptional(),
    partner: InventorySourceAccessorsPartnerAccessorSchema.meta({
      description: 'The partner with access to the inventory source.',
    }).exactOptional(),
  })
  .meta({ description: 'The partner or advertisers with access to the inventory source.' })

export type InventorySourceAccessors = z.infer<typeof InventorySourceAccessorsSchema>

export const InventorySourceStatusSchema = z
  .object({
    configStatus: z
      .enum([
        'INVENTORY_SOURCE_CONFIG_STATUS_UNSPECIFIED',
        'INVENTORY_SOURCE_CONFIG_STATUS_PENDING',
        'INVENTORY_SOURCE_CONFIG_STATUS_COMPLETED',
      ])
      .meta({
        description:
          'Output only. The configuration status of the inventory source. Only applicable for guaranteed inventory sources. Acceptable values are `INVENTORY_SOURCE_CONFIG_STATUS_PENDING` and `INVENTORY_SOURCE_CONFIG_STATUS_COMPLETED`. An inventory source must be configured (fill in the required fields, choose creatives, and select a default campaign) before it can serve.',
        readOnly: true,
      })
      .exactOptional(),
    entityPauseReason: z
      .string()
      .meta({
        description:
          'The user-provided reason for pausing this inventory source. Must not exceed 100 characters. Only applicable when entity_status is set to `ENTITY_STATUS_PAUSED`.',
      })
      .exactOptional(),
    entityStatus: z
      .enum([
        'ENTITY_STATUS_UNSPECIFIED',
        'ENTITY_STATUS_ACTIVE',
        'ENTITY_STATUS_ARCHIVED',
        'ENTITY_STATUS_DRAFT',
        'ENTITY_STATUS_PAUSED',
        'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
      ])
      .meta({
        description:
          'Whether or not the inventory source is servable. Acceptable values are `ENTITY_STATUS_ACTIVE`, `ENTITY_STATUS_ARCHIVED`, and `ENTITY_STATUS_PAUSED`. Default value is `ENTITY_STATUS_ACTIVE`.',
      })
      .exactOptional(),
    sellerPauseReason: z
      .string()
      .meta({
        description:
          'Output only. The seller-provided reason for pausing this inventory source. Only applicable for inventory sources synced directly from the publishers and when seller_status is set to `ENTITY_STATUS_PAUSED`.',
        readOnly: true,
      })
      .exactOptional(),
    sellerStatus: z
      .enum([
        'ENTITY_STATUS_UNSPECIFIED',
        'ENTITY_STATUS_ACTIVE',
        'ENTITY_STATUS_ARCHIVED',
        'ENTITY_STATUS_DRAFT',
        'ENTITY_STATUS_PAUSED',
        'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
      ])
      .meta({
        description:
          'Output only. The status set by the seller for the inventory source. Only applicable for inventory sources synced directly from the publishers. Acceptable values are `ENTITY_STATUS_ACTIVE` and `ENTITY_STATUS_PAUSED`.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The status related settings of the inventory source.' })

export type InventorySourceStatus = z.infer<typeof InventorySourceStatusSchema>

export const TimeRangeSchema = z
  .object({
    endTime: z
      .string()
      .meta({ description: 'Required. The upper bound of a time range, inclusive.' })
      .exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'Required. The lower bound of a time range, inclusive.' })
      .exactOptional(),
  })
  .meta({ description: 'A time range.' })

export type TimeRange = z.infer<typeof TimeRangeSchema>

export const InventorySourceSchema = z
  .object({
    commitment: z
      .enum([
        'INVENTORY_SOURCE_COMMITMENT_UNSPECIFIED',
        'INVENTORY_SOURCE_COMMITMENT_GUARANTEED',
        'INVENTORY_SOURCE_COMMITMENT_NON_GUARANTEED',
      ])
      .meta({
        description: 'Whether the inventory source has a guaranteed or non-guaranteed delivery.',
      })
      .exactOptional(),
    creativeConfigs: z
      .array(CreativeConfigSchema)
      .meta({
        description:
          'The creative requirements of the inventory source. Not applicable for auction packages.',
      })
      .exactOptional(),
    dealId: z
      .string()
      .meta({
        description:
          'The ID in the exchange space that uniquely identifies the inventory source. Must be unique across buyers within each exchange but not necessarily unique across exchanges.',
      })
      .exactOptional(),
    deliveryMethod: z
      .enum([
        'INVENTORY_SOURCE_DELIVERY_METHOD_UNSPECIFIED',
        'INVENTORY_SOURCE_DELIVERY_METHOD_PROGRAMMATIC',
        'INVENTORY_SOURCE_DELIVERY_METHOD_TAG',
      ])
      .meta({
        description:
          'The delivery method of the inventory source. * For non-guaranteed inventory sources, the only acceptable value is `INVENTORY_SOURCE_DELIVERY_METHOD_PROGRAMMATIC`. * For guaranteed inventory sources, acceptable values are `INVENTORY_SOURCE_DELIVERY_METHOD_TAG` and `INVENTORY_SOURCE_DELIVERY_METHOD_PROGRAMMATIC`.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'The display name of the inventory source. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      })
      .exactOptional(),
    exchange: z
      .enum([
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
      ])
      .meta({ description: 'The exchange to which the inventory source belongs.' })
      .exactOptional(),
    guaranteedOrderId: z
      .string()
      .meta({
        description:
          'Immutable. The ID of the guaranteed order that this inventory source belongs to. Only applicable when commitment is `INVENTORY_SOURCE_COMMITMENT_GUARANTEED`.',
      })
      .exactOptional(),
    inventorySourceId: z
      .string()
      .meta({
        description: 'Output only. The unique ID of the inventory source. Assigned by the system.',
        readOnly: true,
      })
      .exactOptional(),
    inventorySourceProductType: z
      .enum([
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
      ])
      .meta({
        description:
          'Output only. The product type of the inventory source, denoting the way through which it sells inventory.',
        readOnly: true,
      })
      .exactOptional(),
    inventorySourceType: z
      .enum([
        'INVENTORY_SOURCE_TYPE_UNSPECIFIED',
        'INVENTORY_SOURCE_TYPE_PRIVATE',
        'INVENTORY_SOURCE_TYPE_AUCTION_PACKAGE',
      ])
      .meta({ description: 'Denotes the type of the inventory source.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Output only. The resource name of the inventory source.',
        readOnly: true,
      })
      .exactOptional(),
    publisherName: z
      .string()
      .meta({ description: 'The publisher/seller name of the inventory source.' })
      .exactOptional(),
    rateDetails: RateDetailsSchema.meta({
      description: 'Required. The rate details of the inventory source.',
    }).exactOptional(),
    readAdvertiserIds: z
      .array(z.string())
      .meta({
        description:
          'Output only. The IDs of advertisers with read-only access to the inventory source.',
        readOnly: true,
      })
      .exactOptional(),
    readPartnerIds: z
      .array(z.string())
      .meta({
        description:
          'Output only. The IDs of partners with read-only access to the inventory source. All advertisers of partners in this field inherit read-only access to the inventory source.',
        readOnly: true,
      })
      .exactOptional(),
    readWriteAccessors: InventorySourceAccessorsSchema.meta({
      description:
        'The partner or advertisers that have read/write access to the inventory source. Output only when commitment is `INVENTORY_SOURCE_COMMITMENT_GUARANTEED`, in which case the read/write accessors are inherited from the parent guaranteed order. Required when commitment is `INVENTORY_SOURCE_COMMITMENT_NON_GUARANTEED`. If commitment is `INVENTORY_SOURCE_COMMITMENT_NON_GUARANTEED` and a partner is set in this field, all advertisers under this partner will automatically have read-only access to the inventory source. These advertisers will not be included in read_advertiser_ids.',
    }).exactOptional(),
    status: InventorySourceStatusSchema.meta({
      description: 'The status settings of the inventory source.',
    }).exactOptional(),
    subSitePropertyId: z
      .string()
      .meta({
        description:
          'Immutable. The unique ID of the sub-site property assigned to this inventory source.',
      })
      .exactOptional(),
    timeRange: TimeRangeSchema.meta({
      description: 'The time range when this inventory source starts and stops serving.',
    }).exactOptional(),
    updateTime: z
      .string()
      .meta({
        description:
          'Output only. The timestamp when the inventory source was last updated. Assigned by the system.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'An inventory source.' })

export type InventorySource = z.infer<typeof InventorySourceSchema>

export const InventorySourceGroupSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          'Required. The display name of the inventory source group. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      })
      .exactOptional(),
    inventorySourceGroupId: z
      .string()
      .meta({
        description:
          'Output only. The unique ID of the inventory source group. Assigned by the system.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Output only. The resource name of the inventory source group.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A collection of targetable inventory sources.' })

export type InventorySourceGroup = z.infer<typeof InventorySourceGroupSchema>

export const InvoiceSchema = z
  .object({
    budgetInvoiceGroupingId: z
      .string()
      .meta({
        description:
          'The budget grouping ID for this invoice. This field will only be set if the invoice level of the corresponding billing profile was set to "Budget invoice grouping ID".',
      })
      .exactOptional(),
    budgetSummaries: z
      .array(BudgetSummarySchema)
      .meta({
        description:
          'The list of summarized information for each budget associated with this invoice. This field will only be set if the invoice detail level of the corresponding billing profile was set to "Budget level PO".',
      })
      .exactOptional(),
    correctedInvoiceId: z
      .string()
      .meta({
        description:
          'The ID of the original invoice being adjusted by this invoice, if applicable. May appear on the invoice PDF as `Reference invoice number`. If replaced_invoice_ids is set, this field will be empty.',
      })
      .exactOptional(),
    currencyCode: z
      .string()
      .meta({ description: 'The currency used in the invoice in ISO 4217 format.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'The display name of the invoice.' })
      .exactOptional(),
    dueDate: DateSchema.meta({ description: 'The date when the invoice is due.' }).exactOptional(),
    invoiceId: z.string().meta({ description: 'The unique ID of the invoice.' }).exactOptional(),
    invoiceType: z
      .enum(['INVOICE_TYPE_UNSPECIFIED', 'INVOICE_TYPE_CREDIT', 'INVOICE_TYPE_INVOICE'])
      .meta({ description: 'The type of invoice document.' })
      .exactOptional(),
    issueDate: DateSchema.meta({
      description: 'The date when the invoice was issued.',
    }).exactOptional(),
    name: z.string().meta({ description: 'The resource name of the invoice.' }).exactOptional(),
    nonBudgetMicros: z
      .string()
      .meta({
        description:
          "The total amount of costs or adjustments not tied to a particular budget, in micros of the invoice's currency. For example, if currency_code is `USD`, then 1000000 represents one US dollar.",
      })
      .exactOptional(),
    paymentsAccountId: z
      .string()
      .meta({
        description:
          'The ID of the payments account the invoice belongs to. Appears on the invoice PDF as `Billing Account Number`.',
      })
      .exactOptional(),
    paymentsProfileId: z
      .string()
      .meta({
        description:
          'The ID of the payments profile the invoice belongs to. Appears on the invoice PDF as `Billing ID`.',
      })
      .exactOptional(),
    pdfUrl: z
      .string()
      .meta({
        description:
          'The URL to download a PDF copy of the invoice. This URL is user specific and requires a valid OAuth 2.0 access token to access. The access token must be provided in an `Authorization: Bearer` HTTP header and be authorized for one of the following scopes: * `https://www.googleapis.com/auth/display-video-mediaplanning` * `https://www.googleapis.com/auth/display-video` The URL will be valid for 7 days after retrieval of this invoice object or until this invoice is retrieved again.',
      })
      .exactOptional(),
    purchaseOrderNumber: z
      .string()
      .meta({ description: 'Purchase order number associated with the invoice.' })
      .exactOptional(),
    replacedInvoiceIds: z
      .array(z.string())
      .meta({
        description:
          'The ID(s) of any originally issued invoice that is being cancelled by this invoice, if applicable. Multiple invoices may be listed if those invoices are being consolidated into a single invoice. May appear on invoice PDF as `Replaced invoice numbers`. If corrected_invoice_id is set, this field will be empty.',
      })
      .exactOptional(),
    serviceDateRange: DateRangeSchema.meta({
      description: 'The service start and end dates which are covered by this invoice.',
    }).exactOptional(),
    subtotalAmountMicros: z
      .string()
      .meta({
        description:
          "The pre-tax subtotal amount, in micros of the invoice's currency. For example, if currency_code is `USD`, then 1000000 represents one US dollar.",
      })
      .exactOptional(),
    totalAmountMicros: z
      .string()
      .meta({
        description:
          "The invoice total amount, in micros of the invoice's currency. For example, if currency_code is `USD`, then 1000000 represents one US dollar.",
      })
      .exactOptional(),
    totalTaxAmountMicros: z
      .string()
      .meta({
        description:
          "The sum of all taxes in invoice, in micros of the invoice's currency. For example, if currency_code is `USD`, then 1000000 represents one US dollar.",
      })
      .exactOptional(),
  })
  .meta({ description: 'A single invoice.' })

export type Invoice = z.infer<typeof InvoiceSchema>

export const LanguageTargetingOptionDetailsSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description: 'Output only. The display name of the language (e.g., "French").',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a targetable language. This will be populated in the language_details field when targeting_type is `TARGETING_TYPE_LANGUAGE`.',
  })

export type LanguageTargetingOptionDetails = z.infer<typeof LanguageTargetingOptionDetailsSchema>

export const ListAdvertiserAssignedTargetingOptionsResponseSchema = z
  .object({
    assignedTargetingOptions: z
      .array(AssignedTargetingOptionSchema)
      .meta({
        description: 'The list of assigned targeting options. This list will be absent if empty.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent ListAdvertiserAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListAdvertiserAssignedTargetingOptions.' })

export type ListAdvertiserAssignedTargetingOptionsResponse = z.infer<
  typeof ListAdvertiserAssignedTargetingOptionsResponseSchema
>

export const ListAdvertisersResponseSchema = z.object({
  advertisers: z
    .array(AdvertiserSchema)
    .meta({ description: 'The list of advertisers. This list will be absent if empty.' })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListAdvertisers` method to retrieve the next page of results.',
    })
    .exactOptional(),
})

export type ListAdvertisersResponse = z.infer<typeof ListAdvertisersResponseSchema>

export const ListAssignedInventorySourcesResponseSchema = z
  .object({
    assignedInventorySources: z
      .array(AssignedInventorySourceSchema)
      .meta({
        description: 'The list of assigned inventory sources. This list will be absent if empty.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListAssignedInventorySources` method to retrieve the next page of results.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Response message for AssignedInventorySourceService.ListAssignedInventorySources.',
  })

export type ListAssignedInventorySourcesResponse = z.infer<
  typeof ListAssignedInventorySourcesResponseSchema
>

export const ListAssignedLocationsResponseSchema = z
  .object({
    assignedLocations: z
      .array(AssignedLocationSchema)
      .meta({ description: 'The list of assigned locations. This list will be absent if empty.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListAssignedLocations` method to retrieve the next page of results.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for AssignedLocationService.ListAssignedLocations.' })

export type ListAssignedLocationsResponse = z.infer<typeof ListAssignedLocationsResponseSchema>

export const ListCampaignAssignedTargetingOptionsResponseSchema = z
  .object({
    assignedTargetingOptions: z
      .array(AssignedTargetingOptionSchema)
      .meta({
        description: 'The list of assigned targeting options. This list will be absent if empty.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent ListCampaignAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListCampaignAssignedTargetingOptions.' })

export type ListCampaignAssignedTargetingOptionsResponse = z.infer<
  typeof ListCampaignAssignedTargetingOptionsResponseSchema
>

export const ListCampaignsResponseSchema = z.object({
  campaigns: z
    .array(CampaignSchema)
    .meta({ description: 'The list of campaigns. This list will be absent if empty.' })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListCampaigns` method to retrieve the next page of results.',
    })
    .exactOptional(),
})

export type ListCampaignsResponse = z.infer<typeof ListCampaignsResponseSchema>

export const ListChannelsResponseSchema = z.object({
  channels: z
    .array(ChannelSchema)
    .meta({ description: 'The list of channels. This list will be absent if empty.' })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListChannels` method to retrieve the next page of results.',
    })
    .exactOptional(),
})

export type ListChannelsResponse = z.infer<typeof ListChannelsResponseSchema>

export const ListCombinedAudiencesResponseSchema = z.object({
  combinedAudiences: z
    .array(CombinedAudienceSchema)
    .meta({ description: 'The list of combined audiences. This list will be absent if empty.' })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListCombinedAudiences` method to retrieve the next page of results.',
    })
    .exactOptional(),
})

export type ListCombinedAudiencesResponse = z.infer<typeof ListCombinedAudiencesResponseSchema>

export const ListCreativesResponseSchema = z.object({
  creatives: z
    .array(CreativeSchema)
    .meta({ description: 'The list of creatives. This list will be absent if empty.' })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListCreativesRequest` method to retrieve the next page of results. If this field is null, it means this is the last page.',
    })
    .exactOptional(),
})

export type ListCreativesResponse = z.infer<typeof ListCreativesResponseSchema>

export const ListCustomBiddingAlgorithmsResponseSchema = z.object({
  customBiddingAlgorithms: z
    .array(CustomBiddingAlgorithmSchema)
    .meta({
      description: 'The list of custom bidding algorithms. This list will be absent if empty.',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListCustomBiddingAlgorithmsRequest` method to retrieve the next page of results. If this field is null, it means this is the last page.',
    })
    .exactOptional(),
})

export type ListCustomBiddingAlgorithmsResponse = z.infer<
  typeof ListCustomBiddingAlgorithmsResponseSchema
>

export const ListCustomBiddingScriptsResponseSchema = z.object({
  customBiddingScripts: z
    .array(CustomBiddingScriptSchema)
    .meta({ description: 'The list of custom bidding scripts. This list will be absent if empty.' })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListCustomBiddingScriptsRequest` method to retrieve the next page of results. If this field is null, it means this is the last page.',
    })
    .exactOptional(),
})

export type ListCustomBiddingScriptsResponse = z.infer<
  typeof ListCustomBiddingScriptsResponseSchema
>

export const ListCustomListsResponseSchema = z.object({
  customLists: z
    .array(CustomListSchema)
    .meta({ description: 'The list of custom lists. This list will be absent if empty.' })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListCustomLists` method to retrieve the next page of results.',
    })
    .exactOptional(),
})

export type ListCustomListsResponse = z.infer<typeof ListCustomListsResponseSchema>

export const ListFirstAndThirdPartyAudiencesResponseSchema = z.object({
  firstAndThirdPartyAudiences: z
    .array(FirstAndThirdPartyAudienceSchema)
    .meta({
      description:
        'The list of first and third party audiences. Audience size properties will not be included. This list will be absent if empty.',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListFirstAndThirdPartyAudiences` method to retrieve the next page of results.',
    })
    .exactOptional(),
})

export type ListFirstAndThirdPartyAudiencesResponse = z.infer<
  typeof ListFirstAndThirdPartyAudiencesResponseSchema
>

export const ListGoogleAudiencesResponseSchema = z.object({
  googleAudiences: z
    .array(GoogleAudienceSchema)
    .meta({ description: 'The list of Google audiences. This list will be absent if empty.' })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListGoogleAudiences` method to retrieve the next page of results.',
    })
    .exactOptional(),
})

export type ListGoogleAudiencesResponse = z.infer<typeof ListGoogleAudiencesResponseSchema>

export const ListGuaranteedOrdersResponseSchema = z.object({
  guaranteedOrders: z
    .array(GuaranteedOrderSchema)
    .meta({ description: 'The list of guaranteed orders. This list will be absent if empty.' })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListGuaranteedOrders` method to retrieve the next page of results.',
    })
    .exactOptional(),
})

export type ListGuaranteedOrdersResponse = z.infer<typeof ListGuaranteedOrdersResponseSchema>

export const ListInsertionOrderAssignedTargetingOptionsResponseSchema = z
  .object({
    assignedTargetingOptions: z
      .array(AssignedTargetingOptionSchema)
      .meta({
        description: 'The list of assigned targeting options. This list will be absent if empty.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent ListInsertionOrderAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListInsertionOrderAssignedTargetingOptions.' })

export type ListInsertionOrderAssignedTargetingOptionsResponse = z.infer<
  typeof ListInsertionOrderAssignedTargetingOptionsResponseSchema
>

export const ListInsertionOrdersResponseSchema = z.object({
  insertionOrders: z
    .array(InsertionOrderSchema)
    .meta({ description: 'The list of insertion orders. This list will be absent if empty.' })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListInsertionOrders` method to retrieve the next page of results.',
    })
    .exactOptional(),
})

export type ListInsertionOrdersResponse = z.infer<typeof ListInsertionOrdersResponseSchema>

export const ListInventorySourceGroupsResponseSchema = z
  .object({
    inventorySourceGroups: z
      .array(InventorySourceGroupSchema)
      .meta({
        description: 'The list of inventory source groups. This list will be absent if empty.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListInventorySourceGroups` method to retrieve the next page of results.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Response message for InventorySourceGroupService.ListInventorySourceGroups.',
  })

export type ListInventorySourceGroupsResponse = z.infer<
  typeof ListInventorySourceGroupsResponseSchema
>

export const ListInventorySourcesResponseSchema = z.object({
  inventorySources: z
    .array(InventorySourceSchema)
    .meta({ description: 'The list of inventory sources. This list will be absent if empty.' })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListInventorySources` method to retrieve the next page of results.',
    })
    .exactOptional(),
})

export type ListInventorySourcesResponse = z.infer<typeof ListInventorySourcesResponseSchema>

export const ListInvoicesResponseSchema = z.object({
  invoices: z
    .array(InvoiceSchema)
    .meta({ description: 'The list of invoices. This list will be absent if empty.' })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListInvoices` method to retrieve the next page of results. This token will be absent if there are no more invoices to return.',
    })
    .exactOptional(),
})

export type ListInvoicesResponse = z.infer<typeof ListInvoicesResponseSchema>

export const ListLineItemAssignedTargetingOptionsResponseSchema = z
  .object({
    assignedTargetingOptions: z
      .array(AssignedTargetingOptionSchema)
      .meta({
        description: 'The list of assigned targeting options. This list will be absent if empty.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent ListLineItemAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListLineItemAssignedTargetingOptions.' })

export type ListLineItemAssignedTargetingOptionsResponse = z.infer<
  typeof ListLineItemAssignedTargetingOptionsResponseSchema
>

export const ListLineItemsResponseSchema = z.object({
  lineItems: z
    .array(LineItemSchema)
    .meta({ description: 'The list of line items. This list will be absent if empty.' })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListLineItems` method to retrieve the next page of results.',
    })
    .exactOptional(),
})

export type ListLineItemsResponse = z.infer<typeof ListLineItemsResponseSchema>

export const LocationListSchema = z
  .object({
    advertiserId: z
      .string()
      .meta({
        description:
          'Required. Immutable. The unique ID of the advertiser the location list belongs to.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Required. The display name of the location list. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      })
      .exactOptional(),
    locationListId: z
      .string()
      .meta({
        description: 'Output only. The unique ID of the location list. Assigned by the system.',
        readOnly: true,
      })
      .exactOptional(),
    locationType: z
      .enum([
        'TARGETING_LOCATION_TYPE_UNSPECIFIED',
        'TARGETING_LOCATION_TYPE_PROXIMITY',
        'TARGETING_LOCATION_TYPE_REGIONAL',
      ])
      .meta({
        description:
          'Required. Immutable. The type of location. All locations in the list will share this type.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. The resource name of the location list.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A list of locations used for targeting.' })

export type LocationList = z.infer<typeof LocationListSchema>

export const ListLocationListsResponseSchema = z.object({
  locationLists: z
    .array(LocationListSchema)
    .meta({ description: 'The list of location lists. This list will be absent if empty.' })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListLocationLists` method to retrieve the next page of results.',
    })
    .exactOptional(),
})

export type ListLocationListsResponse = z.infer<typeof ListLocationListsResponseSchema>

export const ManualTriggerSchema = z
  .object({
    activationDurationMinutes: z
      .string()
      .meta({
        description:
          'Required. The maximum duration of each activation in minutes. Must be between 1 and 360 inclusive. After this duration, the trigger will be automatically deactivated.',
      })
      .exactOptional(),
    advertiserId: z
      .string()
      .meta({
        description:
          'Required. Immutable. The unique ID of the advertiser that the manual trigger belongs to.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Required. The display name of the manual trigger. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      })
      .exactOptional(),
    latestActivationTime: z
      .string()
      .meta({
        description: "Output only. The timestamp of the trigger's latest activation.",
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Output only. The resource name of the manual trigger.',
        readOnly: true,
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'INACTIVE', 'ACTIVE'])
      .meta({
        description:
          'Output only. The state of the manual trigger. Will be set to the `INACTIVE` state upon creation.',
        readOnly: true,
      })
      .exactOptional(),
    triggerId: z
      .string()
      .meta({ description: 'Output only. The unique ID of the manual trigger.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A single manual trigger in Display & Video 360.' })

export type ManualTrigger = z.infer<typeof ManualTriggerSchema>

export const ListManualTriggersResponseSchema = z.object({
  manualTriggers: z
    .array(ManualTriggerSchema)
    .meta({ description: 'The list of manual triggers. This list will be absent if empty.' })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListManualTriggers` method to retrieve the next page of results.',
    })
    .exactOptional(),
})

export type ListManualTriggersResponse = z.infer<typeof ListManualTriggersResponseSchema>

export const NegativeKeywordListSchema = z
  .object({
    advertiserId: z
      .string()
      .meta({
        description:
          'Output only. The unique ID of the advertiser the negative keyword list belongs to.',
        readOnly: true,
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Required. The display name of the negative keyword list. Must be UTF-8 encoded with a maximum size of 255 bytes.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Output only. The resource name of the negative keyword list.',
        readOnly: true,
      })
      .exactOptional(),
    negativeKeywordListId: z
      .string()
      .meta({
        description:
          'Output only. The unique ID of the negative keyword list. Assigned by the system.',
        readOnly: true,
      })
      .exactOptional(),
    targetedLineItemCount: z
      .string()
      .meta({
        description:
          'Output only. Number of line items that are directly targeting this negative keyword list.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A list of negative keywords used for targeting.' })

export type NegativeKeywordList = z.infer<typeof NegativeKeywordListSchema>

export const ListNegativeKeywordListsResponseSchema = z
  .object({
    negativeKeywordLists: z
      .array(NegativeKeywordListSchema)
      .meta({
        description: 'The list of negative keyword lists. This list will be absent if empty.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListNegativeKeywordLists` method to retrieve the next page of results.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Response message for NegativeKeywordListService.ListNegativeKeywordLists.',
  })

export type ListNegativeKeywordListsResponse = z.infer<
  typeof ListNegativeKeywordListsResponseSchema
>

export const ListNegativeKeywordsResponseSchema = z
  .object({
    negativeKeywords: z
      .array(NegativeKeywordSchema)
      .meta({ description: 'The list of negative keywords. This list will be absent if empty.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListNegativeKeywords` method to retrieve the next page of results.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for NegativeKeywordService.ListNegativeKeywords.' })

export type ListNegativeKeywordsResponse = z.infer<typeof ListNegativeKeywordsResponseSchema>

export const ListPartnerAssignedTargetingOptionsResponseSchema = z.object({
  assignedTargetingOptions: z
    .array(AssignedTargetingOptionSchema)
    .meta({
      description: 'The list of assigned targeting options. This list will be absent if empty.',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent ListPartnerAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
    })
    .exactOptional(),
})

export type ListPartnerAssignedTargetingOptionsResponse = z.infer<
  typeof ListPartnerAssignedTargetingOptionsResponseSchema
>

export const MeasurementConfigSchema = z
  .object({
    dv360ToCmCostReportingEnabled: z
      .boolean()
      .meta({ description: 'Whether or not to report DV360 cost to CM360.' })
      .exactOptional(),
    dv360ToCmDataSharingEnabled: z
      .boolean()
      .meta({ description: 'Whether or not to include DV360 data in CM360 data transfer reports.' })
      .exactOptional(),
  })
  .meta({ description: 'Measurement settings of a partner.' })

export type MeasurementConfig = z.infer<typeof MeasurementConfigSchema>

export const PartnerAdServerConfigSchema = z
  .object({
    measurementConfig: MeasurementConfigSchema.meta({
      description: 'Measurement settings of a partner.',
    }).exactOptional(),
  })
  .meta({ description: 'Ad server related settings of a partner.' })

export type PartnerAdServerConfig = z.infer<typeof PartnerAdServerConfigSchema>

export const PartnerDataAccessConfigSchema = z
  .object({
    sdfConfig: SdfConfigSchema.meta({
      description:
        'Structured Data Files (SDF) settings for the partner. The SDF configuration for the partner.',
    }).exactOptional(),
  })
  .meta({ description: 'Settings that control how partner related data may be accessed.' })

export type PartnerDataAccessConfig = z.infer<typeof PartnerDataAccessConfigSchema>

export const PartnerGeneralConfigSchema = z
  .object({
    currencyCode: z
      .string()
      .meta({ description: "Immutable. Partner's currency in ISO 4217 format." })
      .exactOptional(),
    timeZone: z
      .string()
      .meta({
        description:
          "Immutable. The standard TZ database name of the partner's time zone. For example, `America/New_York`. See more at: https://en.wikipedia.org/wiki/List_of_tz_database_time_zones",
      })
      .exactOptional(),
  })
  .meta({ description: 'General settings of a partner.' })

export type PartnerGeneralConfig = z.infer<typeof PartnerGeneralConfigSchema>

export const PartnerSchema = z
  .object({
    adServerConfig: PartnerAdServerConfigSchema.meta({
      description: 'Ad server related settings of the partner.',
    }).exactOptional(),
    dataAccessConfig: PartnerDataAccessConfigSchema.meta({
      description: 'Settings that control how partner data may be accessed.',
    }).exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'The display name of the partner. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      })
      .exactOptional(),
    entityStatus: z
      .enum([
        'ENTITY_STATUS_UNSPECIFIED',
        'ENTITY_STATUS_ACTIVE',
        'ENTITY_STATUS_ARCHIVED',
        'ENTITY_STATUS_DRAFT',
        'ENTITY_STATUS_PAUSED',
        'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
      ])
      .meta({ description: 'Output only. The status of the partner.', readOnly: true })
      .exactOptional(),
    exchangeConfig: ExchangeConfigSchema.meta({
      description: 'Settings that control which exchanges are enabled for the partner.',
    }).exactOptional(),
    generalConfig: PartnerGeneralConfigSchema.meta({
      description: 'General settings of the partner.',
    }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. The resource name of the partner.', readOnly: true })
      .exactOptional(),
    partnerId: z
      .string()
      .meta({
        description: 'Output only. The unique ID of the partner. Assigned by the system.',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description:
          'Output only. The timestamp when the partner was last updated. Assigned by the system.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A single partner in Display & Video 360 (DV360).' })

export type Partner = z.infer<typeof PartnerSchema>

export const ListPartnersResponseSchema = z.object({
  nextPageToken: z
    .string()
    .meta({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListPartners` method to retrieve the next page of results.',
    })
    .exactOptional(),
  partners: z
    .array(PartnerSchema)
    .meta({ description: 'The list of partners. This list will be absent if empty.' })
    .exactOptional(),
})

export type ListPartnersResponse = z.infer<typeof ListPartnersResponseSchema>

export const ListSitesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListSites` method to retrieve the next page of results.',
      })
      .exactOptional(),
    sites: z
      .array(SiteSchema)
      .meta({ description: 'The list of sites. This list will be absent if empty.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for SiteService.ListSites.' })

export type ListSitesResponse = z.infer<typeof ListSitesResponseSchema>

export const NativeContentPositionTargetingOptionDetailsSchema = z
  .object({
    contentPosition: z
      .enum([
        'NATIVE_CONTENT_POSITION_UNSPECIFIED',
        'NATIVE_CONTENT_POSITION_UNKNOWN',
        'NATIVE_CONTENT_POSITION_IN_ARTICLE',
        'NATIVE_CONTENT_POSITION_IN_FEED',
        'NATIVE_CONTENT_POSITION_PERIPHERAL',
        'NATIVE_CONTENT_POSITION_RECOMMENDATION',
      ])
      .meta({ description: 'Output only. The content position.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a targetable native content position. This will be populated in the native_content_position_details field when targeting_type is `TARGETING_TYPE_NATIVE_CONTENT_POSITION`.',
  })

export type NativeContentPositionTargetingOptionDetails = z.infer<
  typeof NativeContentPositionTargetingOptionDetailsSchema
>

export const OmidTargetingOptionDetailsSchema = z
  .object({
    omid: z
      .enum(['OMID_UNSPECIFIED', 'OMID_FOR_MOBILE_DISPLAY_ADS'])
      .meta({
        description: 'Output only. The type of Open Measurement enabled inventory.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a targetable Open Measurement enabled inventory type. This will be populated in the omid_details field when targeting_type is `TARGETING_TYPE_OMID`.',
  })

export type OmidTargetingOptionDetails = z.infer<typeof OmidTargetingOptionDetailsSchema>

export const OnScreenPositionTargetingOptionDetailsSchema = z
  .object({
    onScreenPosition: z
      .enum([
        'ON_SCREEN_POSITION_UNSPECIFIED',
        'ON_SCREEN_POSITION_UNKNOWN',
        'ON_SCREEN_POSITION_ABOVE_THE_FOLD',
        'ON_SCREEN_POSITION_BELOW_THE_FOLD',
      ])
      .meta({ description: 'Output only. The on screen position.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a targetable on screen position, which could be used by display and video ads. This will be populated in the on_screen_position_details field when targeting_type is `TARGETING_TYPE_ON_SCREEN_POSITION`.',
  })

export type OnScreenPositionTargetingOptionDetails = z.infer<
  typeof OnScreenPositionTargetingOptionDetailsSchema
>

export const OperatingSystemTargetingOptionDetailsSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description: 'Output only. The display name of the operating system.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a targetable operating system. This will be populated in the operating_system_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_OPERATING_SYSTEM`.',
  })

export type OperatingSystemTargetingOptionDetails = z.infer<
  typeof OperatingSystemTargetingOptionDetailsSchema
>

export const ParentalStatusTargetingOptionDetailsSchema = z
  .object({
    parentalStatus: z
      .enum([
        'PARENTAL_STATUS_UNSPECIFIED',
        'PARENTAL_STATUS_PARENT',
        'PARENTAL_STATUS_NOT_A_PARENT',
        'PARENTAL_STATUS_UNKNOWN',
      ])
      .meta({ description: 'Output only. The parental status of an audience.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a targetable parental status. This will be populated in the parental_status_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_PARENTAL_STATUS`.',
  })

export type ParentalStatusTargetingOptionDetails = z.infer<
  typeof ParentalStatusTargetingOptionDetailsSchema
>

export const PoiTargetingOptionDetailsSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          'Output only. The display name of a POI(e.g. "Times Square", "Space Needle"), followed by its full address if available.',
        readOnly: true,
      })
      .exactOptional(),
    latitude: z
      .number()
      .meta({
        description: 'Output only. Latitude of the POI rounding to 6th decimal place.',
        readOnly: true,
      })
      .exactOptional(),
    longitude: z
      .number()
      .meta({
        description: 'Output only. Longitude of the POI rounding to 6th decimal place.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a targetable point of interest(POI). This will be populated in the poi_details field when targeting_type is `TARGETING_TYPE_POI`.',
  })

export type PoiTargetingOptionDetails = z.infer<typeof PoiTargetingOptionDetailsSchema>

export const SensitiveCategoryTargetingOptionDetailsSchema = z
  .object({
    sensitiveCategory: z
      .enum([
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
      ])
      .meta({
        description: 'Output only. An enum for the DV360 Sensitive category content classifier.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a targetable sensitive category. This will be populated in the sensitive_category_details field of the TargetingOption when targeting_type is `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION`.',
  })

export type SensitiveCategoryTargetingOptionDetails = z.infer<
  typeof SensitiveCategoryTargetingOptionDetailsSchema
>

export const SubExchangeTargetingOptionDetailsSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'Output only. The display name of the sub-exchange.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a targetable sub-exchange. This will be populated in the sub_exchange_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_SUB_EXCHANGE`.',
  })

export type SubExchangeTargetingOptionDetails = z.infer<
  typeof SubExchangeTargetingOptionDetailsSchema
>

export const UserRewardedContentTargetingOptionDetailsSchema = z
  .object({
    userRewardedContent: z
      .enum([
        'USER_REWARDED_CONTENT_UNSPECIFIED',
        'USER_REWARDED_CONTENT_USER_REWARDED',
        'USER_REWARDED_CONTENT_NOT_USER_REWARDED',
      ])
      .meta({
        description: 'Output only. User rewarded content status for video ads.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a targetable user rewarded content status for video ads only. This will be populated in the user_rewarded_content_details field when targeting_type is `TARGETING_TYPE_USER_REWARDED_CONTENT`.',
  })

export type UserRewardedContentTargetingOptionDetails = z.infer<
  typeof UserRewardedContentTargetingOptionDetailsSchema
>

export const VideoPlayerSizeTargetingOptionDetailsSchema = z
  .object({
    videoPlayerSize: z
      .enum([
        'VIDEO_PLAYER_SIZE_UNSPECIFIED',
        'VIDEO_PLAYER_SIZE_SMALL',
        'VIDEO_PLAYER_SIZE_LARGE',
        'VIDEO_PLAYER_SIZE_HD',
        'VIDEO_PLAYER_SIZE_UNKNOWN',
      ])
      .meta({ description: 'Output only. The video player size.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a targetable video player size. This will be populated in the video_player_size_details field when targeting_type is `TARGETING_TYPE_VIDEO_PLAYER_SIZE`.',
  })

export type VideoPlayerSizeTargetingOptionDetails = z.infer<
  typeof VideoPlayerSizeTargetingOptionDetailsSchema
>

export const ViewabilityTargetingOptionDetailsSchema = z
  .object({
    viewability: z
      .enum([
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
      ])
      .meta({ description: 'Output only. The predicted viewability percentage.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a targetable viewability. This will be populated in the viewability_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_VIEWABILITY`.',
  })

export type ViewabilityTargetingOptionDetails = z.infer<
  typeof ViewabilityTargetingOptionDetailsSchema
>

export const TargetingOptionSchema = z
  .object({
    ageRangeDetails: AgeRangeTargetingOptionDetailsSchema.meta({
      description: 'Age range details.',
    }).exactOptional(),
    appCategoryDetails: AppCategoryTargetingOptionDetailsSchema.meta({
      description: 'App category details.',
    }).exactOptional(),
    audioContentTypeDetails: AudioContentTypeTargetingOptionDetailsSchema.meta({
      description: 'Audio content type details.',
    }).exactOptional(),
    authorizedSellerStatusDetails: AuthorizedSellerStatusTargetingOptionDetailsSchema.meta({
      description: 'Authorized seller status resource details.',
    }).exactOptional(),
    browserDetails: BrowserTargetingOptionDetailsSchema.meta({
      description: 'Browser details.',
    }).exactOptional(),
    businessChainDetails: BusinessChainTargetingOptionDetailsSchema.meta({
      description: 'Business chain resource details.',
    }).exactOptional(),
    carrierAndIspDetails: CarrierAndIspTargetingOptionDetailsSchema.meta({
      description: 'Carrier and ISP details.',
    }).exactOptional(),
    categoryDetails: CategoryTargetingOptionDetailsSchema.meta({
      description: 'Category resource details.',
    }).exactOptional(),
    contentDurationDetails: ContentDurationTargetingOptionDetailsSchema.meta({
      description: 'Content duration resource details.',
    }).exactOptional(),
    contentGenreDetails: ContentGenreTargetingOptionDetailsSchema.meta({
      description: 'Content genre resource details.',
    }).exactOptional(),
    contentInstreamPositionDetails: ContentInstreamPositionTargetingOptionDetailsSchema.meta({
      description: 'Content instream position details.',
    }).exactOptional(),
    contentOutstreamPositionDetails: ContentOutstreamPositionTargetingOptionDetailsSchema.meta({
      description: 'Content outstream position details.',
    }).exactOptional(),
    contentStreamTypeDetails: ContentStreamTypeTargetingOptionDetailsSchema.meta({
      description: 'Content stream type resource details.',
    }).exactOptional(),
    deviceMakeModelDetails: DeviceMakeModelTargetingOptionDetailsSchema.meta({
      description: 'Device make and model resource details.',
    }).exactOptional(),
    deviceTypeDetails: DeviceTypeTargetingOptionDetailsSchema.meta({
      description: 'Device type details.',
    }).exactOptional(),
    digitalContentLabelDetails: DigitalContentLabelTargetingOptionDetailsSchema.meta({
      description: 'Digital content label details.',
    }).exactOptional(),
    environmentDetails: EnvironmentTargetingOptionDetailsSchema.meta({
      description: 'Environment details.',
    }).exactOptional(),
    exchangeDetails: ExchangeTargetingOptionDetailsSchema.meta({
      description: 'Exchange details.',
    }).exactOptional(),
    genderDetails: GenderTargetingOptionDetailsSchema.meta({
      description: 'Gender details.',
    }).exactOptional(),
    geoRegionDetails: GeoRegionTargetingOptionDetailsSchema.meta({
      description: 'Geographic region resource details.',
    }).exactOptional(),
    householdIncomeDetails: HouseholdIncomeTargetingOptionDetailsSchema.meta({
      description: 'Household income details.',
    }).exactOptional(),
    languageDetails: LanguageTargetingOptionDetailsSchema.meta({
      description: 'Language resource details.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Output only. The resource name for this targeting option.',
        readOnly: true,
      })
      .exactOptional(),
    nativeContentPositionDetails: NativeContentPositionTargetingOptionDetailsSchema.meta({
      description: 'Native content position details.',
    }).exactOptional(),
    omidDetails: OmidTargetingOptionDetailsSchema.meta({
      description: 'Open Measurement enabled inventory details.',
    }).exactOptional(),
    onScreenPositionDetails: OnScreenPositionTargetingOptionDetailsSchema.meta({
      description: 'On screen position details.',
    }).exactOptional(),
    operatingSystemDetails: OperatingSystemTargetingOptionDetailsSchema.meta({
      description: 'Operating system resources details.',
    }).exactOptional(),
    parentalStatusDetails: ParentalStatusTargetingOptionDetailsSchema.meta({
      description: 'Parental status details.',
    }).exactOptional(),
    poiDetails: PoiTargetingOptionDetailsSchema.meta({
      description: 'POI resource details.',
    }).exactOptional(),
    sensitiveCategoryDetails: SensitiveCategoryTargetingOptionDetailsSchema.meta({
      description: 'Sensitive Category details.',
    }).exactOptional(),
    subExchangeDetails: SubExchangeTargetingOptionDetailsSchema.meta({
      description: 'Sub-exchange details.',
    }).exactOptional(),
    targetingOptionId: z
      .string()
      .meta({
        description:
          'Output only. A unique identifier for this targeting option. The tuple {`targeting_type`, `targeting_option_id`} will be unique.',
        readOnly: true,
      })
      .exactOptional(),
    targetingType: z
      .enum([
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
      ])
      .meta({ description: 'Output only. The type of this targeting option.', readOnly: true })
      .exactOptional(),
    userRewardedContentDetails: UserRewardedContentTargetingOptionDetailsSchema.meta({
      description: 'User rewarded content details.',
    }).exactOptional(),
    videoPlayerSizeDetails: VideoPlayerSizeTargetingOptionDetailsSchema.meta({
      description: 'Video player size details.',
    }).exactOptional(),
    viewabilityDetails: ViewabilityTargetingOptionDetailsSchema.meta({
      description: 'Viewability resource details.',
    }).exactOptional(),
  })
  .meta({
    description: 'Represents a single targeting option, which is a targetable concept in DV360.',
  })

export type TargetingOption = z.infer<typeof TargetingOptionSchema>

export const ListTargetingOptionsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListTargetingOptions` method to retrieve the next page of results.',
      })
      .exactOptional(),
    targetingOptions: z
      .array(TargetingOptionSchema)
      .meta({ description: 'The list of targeting options. This list will be absent if empty.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListTargetingOptions.' })

export type ListTargetingOptionsResponse = z.infer<typeof ListTargetingOptionsResponseSchema>

export const UserSchema = z
  .object({
    assignedUserRoles: z
      .array(AssignedUserRoleSchema)
      .meta({
        description:
          'The assigned user roles. Required in CreateUser. Output only in UpdateUser. Can only be updated through BulkEditAssignedUserRoles.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Required. The display name of the user. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      })
      .exactOptional(),
    email: z
      .string()
      .meta({ description: 'Required. Immutable. The email address used to identify the user.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. The resource name of the user.', readOnly: true })
      .exactOptional(),
    userId: z
      .string()
      .meta({
        description: 'Output only. The unique ID of the user. Assigned by the system.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A single user in Display & Video 360.' })

export type User = z.infer<typeof UserSchema>

export const ListUsersResponseSchema = z.object({
  nextPageToken: z
    .string()
    .meta({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListUsers` method to retrieve the next page of results. This token will be absent if there are no more results to return.',
    })
    .exactOptional(),
  users: z
    .array(UserSchema)
    .meta({ description: 'The list of users. This list will be absent if empty.' })
    .exactOptional(),
})

export type ListUsersResponse = z.infer<typeof ListUsersResponseSchema>

export const MastheadAdSchema = z
  .object({
    autoplayVideoDuration: z
      .string()
      .meta({ description: 'The duration of time the video will autoplay.' })
      .exactOptional(),
    autoplayVideoStartMillisecond: z
      .string()
      .meta({
        description: 'The amount of time in milliseconds after which the video will start to play.',
      })
      .exactOptional(),
    callToActionButtonLabel: z
      .string()
      .meta({ description: 'The text on the call-to-action button.' })
      .exactOptional(),
    callToActionFinalUrl: z
      .string()
      .meta({ description: 'The destination URL for the call-to-action button.' })
      .exactOptional(),
    callToActionTrackingUrl: z
      .string()
      .meta({ description: 'The tracking URL for the call-to-action button.' })
      .exactOptional(),
    companionYoutubeVideos: z
      .array(YoutubeVideoDetailsSchema)
      .meta({
        description:
          'The videos that appear next to the Masthead Ad on desktop. Can be no more than two.',
      })
      .exactOptional(),
    description: z.string().meta({ description: 'The description of the ad.' }).exactOptional(),
    headline: z.string().meta({ description: 'The headline of the ad.' }).exactOptional(),
    showChannelArt: z
      .boolean()
      .meta({
        description:
          'Whether to show a background or banner that appears at the top of a YouTube page.',
      })
      .exactOptional(),
    video: YoutubeVideoDetailsSchema.meta({
      description: 'The YouTube video used by the ad.',
    }).exactOptional(),
    videoAspectRatio: z
      .enum([
        'VIDEO_ASPECT_RATIO_UNSPECIFIED',
        'VIDEO_ASPECT_RATIO_WIDESCREEN',
        'VIDEO_ASPECT_RATIO_FIXED_16_9',
      ])
      .meta({ description: 'The aspect ratio of the autoplaying YouTube video on the Masthead.' })
      .exactOptional(),
  })
  .meta({ description: 'Details for a Masthead Ad.' })

export type MastheadAd = z.infer<typeof MastheadAdSchema>

export const NonSkippableAdSchema = z
  .object({
    commonInStreamAttribute: CommonInStreamAttributeSchema.meta({
      description: 'Common ad attributes.',
    }).exactOptional(),
    customParameters: z
      .record(z.string(), z.string())
      .meta({
        description: 'The custom parameters to pass custom values to tracking URL template.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Details for a non-skippable ad.' })

export type NonSkippableAd = z.infer<typeof NonSkippableAdSchema>

export const VideoDiscoveryAdSchema = z
  .object({
    description1: z.string().meta({ description: 'First text line for the ad.' }).exactOptional(),
    description2: z.string().meta({ description: 'Second text line for the ad.' }).exactOptional(),
    headline: z.string().meta({ description: 'The headline of ad.' }).exactOptional(),
    thumbnail: z
      .enum([
        'THUMBNAIL_UNSPECIFIED',
        'THUMBNAIL_DEFAULT',
        'THUMBNAIL_1',
        'THUMBNAIL_2',
        'THUMBNAIL_3',
      ])
      .meta({ description: 'Thumbnail image used in the ad.' })
      .exactOptional(),
    video: YoutubeVideoDetailsSchema.meta({
      description: 'The YouTube video the ad promotes.',
    }).exactOptional(),
  })
  .meta({ description: 'Details for a video discovery ad.' })

export type VideoDiscoveryAd = z.infer<typeof VideoDiscoveryAdSchema>

export const VideoPerformanceAdSchema = z
  .object({
    actionButtonLabels: z
      .array(z.string())
      .meta({ description: 'The list of text assets shown on the call-to-action button.' })
      .exactOptional(),
    companionBanners: z
      .array(ImageAssetSchema)
      .meta({ description: 'The list of companion banners used by this ad.' })
      .exactOptional(),
    customParameters: z
      .record(z.string(), z.string())
      .meta({
        description: 'The custom parameters to pass custom values to tracking URL template.',
      })
      .exactOptional(),
    descriptions: z
      .array(z.string())
      .meta({ description: 'The list of descriptions shown on the call-to-action banner.' })
      .exactOptional(),
    displayUrlBreadcrumb1: z
      .string()
      .meta({ description: 'The first piece after the domain in the display URL.' })
      .exactOptional(),
    displayUrlBreadcrumb2: z
      .string()
      .meta({ description: 'The second piece after the domain in the display URL.' })
      .exactOptional(),
    domain: z.string().meta({ description: 'The domain of the display URL.' }).exactOptional(),
    finalUrl: z
      .string()
      .meta({
        description: 'The URL address of the webpage that people reach after they click the ad.',
      })
      .exactOptional(),
    headlines: z
      .array(z.string())
      .meta({ description: 'The list of headlines shown on the call-to-action banner.' })
      .exactOptional(),
    longHeadlines: z
      .array(z.string())
      .meta({ description: 'The list of lone headlines shown on the call-to-action banner.' })
      .exactOptional(),
    trackingUrl: z
      .string()
      .meta({ description: 'The URL address loaded in the background for tracking purposes.' })
      .exactOptional(),
    videos: z
      .array(YoutubeVideoDetailsSchema)
      .meta({ description: 'The list of YouTube video assets used by this ad.' })
      .exactOptional(),
  })
  .meta({ description: 'Details for a video performance ad.' })

export type VideoPerformanceAd = z.infer<typeof VideoPerformanceAdSchema>

export const YoutubeAdGroupAdSchema = z
  .object({
    adGroupAdId: z
      .string()
      .meta({ description: 'The unique ID of the ad. Assigned by the system.' })
      .exactOptional(),
    adGroupId: z
      .string()
      .meta({ description: 'The unique ID of the ad group that the ad belongs to.' })
      .exactOptional(),
    adUrls: z
      .array(AdUrlSchema)
      .meta({ description: 'List of URLs used by the ad.' })
      .exactOptional(),
    advertiserId: z
      .string()
      .meta({ description: 'The unique ID of the advertiser the ad belongs to.' })
      .exactOptional(),
    audioAd: AudioAdSchema.meta({
      description:
        'Details of an [audio ad](//support.google.com/displayvideo/answer/6274216) used for reach marketing objectives.',
    }).exactOptional(),
    bumperAd: BumperAdSchema.meta({
      description:
        'Details of a [non-skippable short video ad](//support.google.com/displayvideo/answer/6274216), equal to or less than 6 seconds, used for reach.',
    }).exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'The display name of the ad. Must be UTF-8 encoded with a maximum size of 255 bytes.',
      })
      .exactOptional(),
    displayVideoSourceAd: DisplayVideoSourceAdSchema.meta({
      description: 'Details of an ad sourced from a Display & Video 360 creative.',
    }).exactOptional(),
    entityStatus: z
      .enum([
        'ENTITY_STATUS_UNSPECIFIED',
        'ENTITY_STATUS_ACTIVE',
        'ENTITY_STATUS_ARCHIVED',
        'ENTITY_STATUS_DRAFT',
        'ENTITY_STATUS_PAUSED',
        'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
      ])
      .meta({ description: 'The entity status of the ad.' })
      .exactOptional(),
    inStreamAd: InStreamAdSchema.meta({
      description:
        'Details of an [in-stream ad skippable after 5 seconds](//support.google.com/displayvideo/answer/6274216), used for brand awareness or reach marketing objectives.',
    }).exactOptional(),
    mastheadAd: MastheadAdSchema.meta({
      description:
        'Details of an [ad served on the YouTube Home feed](//support.google.com/google-ads/answer/9709826).',
    }).exactOptional(),
    name: z.string().meta({ description: 'The resource name of the ad.' }).exactOptional(),
    nonSkippableAd: NonSkippableAdSchema.meta({
      description:
        'Details of a [non-skippable short in-stream video ad](//support.google.com/displayvideo/answer/6274216), between 6 and 15 seconds, used for reach marketing objectives.',
    }).exactOptional(),
    videoDiscoverAd: VideoDiscoveryAdSchema.meta({
      description:
        'Details of an [ad promoting a video](//support.google.com/displayvideo/answer/6274216) that shows in places of discovery.',
    }).exactOptional(),
    videoPerformanceAd: VideoPerformanceAdSchema.meta({
      description:
        'Details of an [ad used in a video action campaign](//support.google.com/google-ads/answer/10147229) to drive actions to the business, service or product.',
    }).exactOptional(),
  })
  .meta({ description: 'A single ad associated with a YouTube ad group.' })

export type YoutubeAdGroupAd = z.infer<typeof YoutubeAdGroupAdSchema>

export const ListYoutubeAdGroupAdsResponseSchema = z.object({
  nextPageToken: z
    .string()
    .meta({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListYoutubeAdGroupAds` method to retrieve the next page of results.',
    })
    .exactOptional(),
  youtubeAdGroupAds: z
    .array(YoutubeAdGroupAdSchema)
    .meta({ description: 'The list of ad group ads. This list will be absent if empty.' })
    .exactOptional(),
})

export type ListYoutubeAdGroupAdsResponse = z.infer<typeof ListYoutubeAdGroupAdsResponseSchema>

export const ListYoutubeAdGroupAssignedTargetingOptionsResponseSchema = z
  .object({
    assignedTargetingOptions: z
      .array(AssignedTargetingOptionSchema)
      .meta({
        description: 'The list of assigned targeting options. This list will be absent if empty.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent ListYoutubeAdGroupAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListYoutubeAdGroupAssignedTargetingOptions.' })

export type ListYoutubeAdGroupAssignedTargetingOptionsResponse = z.infer<
  typeof ListYoutubeAdGroupAssignedTargetingOptionsResponseSchema
>

export const ProductMatchDimensionSchema = z
  .object({
    customLabel: CustomLabelSchema.meta({
      description: 'The custom label to match all the products with the label.',
    }).exactOptional(),
    productOfferId: z
      .string()
      .meta({
        description: 'The ID of the product offer to match with a product with the same offer ID.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A dimension used to match products.' })

export type ProductMatchDimension = z.infer<typeof ProductMatchDimensionSchema>

export const ProductFeedDataSchema = z
  .object({
    isFeedDisabled: z
      .boolean()
      .meta({ description: 'Whether the product feed has opted-out of showing products.' })
      .exactOptional(),
    productMatchDimensions: z
      .array(ProductMatchDimensionSchema)
      .meta({ description: 'A list of dimensions used to match products.' })
      .exactOptional(),
    productMatchType: z
      .enum([
        'PRODUCT_MATCH_TYPE_UNSPECIFIED',
        'PRODUCT_MATCH_TYPE_ALL_PRODUCTS',
        'PRODUCT_MATCH_TYPE_SPECIFIC_PRODUCTS',
        'PRODUCT_MATCH_TYPE_CUSTOM_LABEL',
      ])
      .meta({ description: 'How products are selected by the product feed.' })
      .exactOptional(),
  })
  .meta({ description: 'The details of product feed.' })

export type ProductFeedData = z.infer<typeof ProductFeedDataSchema>

export const YoutubeAdGroupSchema = z
  .object({
    adGroupFormat: z
      .enum([
        'YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_UNSPECIFIED',
        'YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_IN_STREAM',
        'YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_VIDEO_DISCOVERY',
        'YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_BUMPER',
        'YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_NON_SKIPPABLE_IN_STREAM',
        'YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_AUDIO',
        'YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_ACTION',
        'YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_REACH',
        'YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_MASTHEAD',
      ])
      .meta({ description: 'The format of the ads in the ad group.' })
      .exactOptional(),
    adGroupId: z
      .string()
      .meta({ description: 'The unique ID of the ad group. Assigned by the system.' })
      .exactOptional(),
    advertiserId: z
      .string()
      .meta({ description: 'The unique ID of the advertiser the ad group belongs to.' })
      .exactOptional(),
    biddingStrategy: YoutubeAndPartnersBiddingStrategySchema.meta({
      description: 'The bidding strategy used by the ad group.',
    }).exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'The display name of the ad group. Must be UTF-8 encoded with a maximum size of 255 bytes.',
      })
      .exactOptional(),
    entityStatus: z
      .enum([
        'ENTITY_STATUS_UNSPECIFIED',
        'ENTITY_STATUS_ACTIVE',
        'ENTITY_STATUS_ARCHIVED',
        'ENTITY_STATUS_DRAFT',
        'ENTITY_STATUS_PAUSED',
        'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
      ])
      .meta({
        description:
          "Controls whether or not the ad group can spend its budget and bid on inventory. If the ad group's parent line item is not active, the ad group can't spend its budget even if its own status is `ENTITY_STATUS_ACTIVE`.",
      })
      .exactOptional(),
    lineItemId: z
      .string()
      .meta({ description: 'The unique ID of the line item that the ad group belongs to.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The resource name of the ad group.' }).exactOptional(),
    productFeedData: ProductFeedDataSchema.meta({
      description: 'The settings of the product feed in this ad group.',
    }).exactOptional(),
    targetingExpansion: TargetingExpansionConfigSchema.meta({
      description:
        'The [targeting expansion](https://support.google.com/displayvideo/answer/10191558) settings of the ad group. This config is only applicable when eligible audience list targeting is assigned to the ad group.',
    }).exactOptional(),
    youtubeAdIds: z
      .array(z.string())
      .meta({
        description: 'The IDs of the youtube_ad_group_ad resources associated with the ad group.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'A single YouTube ad group associated with a YouTube and Partners line item.',
  })

export type YoutubeAdGroup = z.infer<typeof YoutubeAdGroupSchema>

export const ListYoutubeAdGroupsResponseSchema = z.object({
  nextPageToken: z
    .string()
    .meta({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListYoutubeAdGroups` method to retrieve the next page of results.',
    })
    .exactOptional(),
  youtubeAdGroups: z
    .array(YoutubeAdGroupSchema)
    .meta({ description: 'The list of ad groups. This list will be absent if empty.' })
    .exactOptional(),
})

export type ListYoutubeAdGroupsResponse = z.infer<typeof ListYoutubeAdGroupsResponseSchema>

export const LookupInvoiceCurrencyResponseSchema = z.object({
  currencyCode: z
    .string()
    .meta({ description: 'Currency used by the advertiser in ISO 4217 format.' })
    .exactOptional(),
})

export type LookupInvoiceCurrencyResponse = z.infer<typeof LookupInvoiceCurrencyResponseSchema>

export const OperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      })
      .exactOptional(),
    error: StatusSchema.meta({
      description: 'The error result of the operation in case of failure or cancellation.',
    }).exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      })
      .exactOptional(),
    response: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })

export type Operation = z.infer<typeof OperationSchema>

export const PoiSearchTermsSchema = z
  .object({
    poiQuery: z
      .string()
      .meta({
        description:
          'The search query for the desired POI name, street address, or coordinate of the desired POI. The query can be a prefix, e.g. "Times squar", "40.7505045,-73.99562", "315 W 44th St", etc.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Search terms for POI targeting options.' })

export type PoiSearchTerms = z.infer<typeof PoiSearchTermsSchema>

export const ReplaceNegativeKeywordsRequestSchema = z
  .object({
    newNegativeKeywords: z
      .array(NegativeKeywordSchema)
      .meta({
        description:
          'The negative keywords that will replace the existing keywords in the negative keyword list, specified as a list of NegativeKeywords.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for NegativeKeywordService.ReplaceNegativeKeywords.' })

export type ReplaceNegativeKeywordsRequest = z.infer<typeof ReplaceNegativeKeywordsRequestSchema>

export const ReplaceNegativeKeywordsResponseSchema = z
  .object({
    negativeKeywords: z
      .array(NegativeKeywordSchema)
      .meta({
        description: 'The full list of negative keywords now present in the negative keyword list.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for NegativeKeywordService.ReplaceNegativeKeywords.' })

export type ReplaceNegativeKeywordsResponse = z.infer<typeof ReplaceNegativeKeywordsResponseSchema>

export const ReplaceSitesRequestSchema = z
  .object({
    advertiserId: z
      .string()
      .meta({ description: 'The ID of the advertiser that owns the parent channel.' })
      .exactOptional(),
    newSites: z
      .array(SiteSchema)
      .meta({
        description:
          'The sites that will replace the existing sites assigned to the channel, specified as a list of Sites.',
      })
      .exactOptional(),
    partnerId: z
      .string()
      .meta({ description: 'The ID of the partner that owns the parent channel.' })
      .exactOptional(),
  })
  .meta({ description: 'Request message for SiteService.ReplaceSites.' })

export type ReplaceSitesRequest = z.infer<typeof ReplaceSitesRequestSchema>

export const ReplaceSitesResponseSchema = z
  .object({
    sites: z
      .array(SiteSchema)
      .meta({ description: 'The list of sites in the channel after replacing.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for SiteService.ReplaceSites.' })

export type ReplaceSitesResponse = z.infer<typeof ReplaceSitesResponseSchema>

export const SdfDownloadTaskSchema = z
  .object({
    resourceName: z
      .string()
      .meta({
        description:
          'A resource name to be used in media.download to Download the prepared files. Resource names have the format `download/sdfdownloadtasks/media/{media_id}`. `media_id` will be made available by the long running operation service once the task status is done.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Type for the response returned by [SdfDownloadTaskService.CreateSdfDownloadTask].',
  })

export type SdfDownloadTask = z.infer<typeof SdfDownloadTaskSchema>

export const SdfDownloadTaskMetadataSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'The time when the operation was created.' })
      .exactOptional(),
    endTime: z
      .string()
      .meta({ description: 'The time when execution was completed.' })
      .exactOptional(),
    version: z
      .enum([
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
      ])
      .meta({ description: 'The SDF version used to execute this download task.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Type for the metadata returned by [SdfDownloadTaskService.CreateSdfDownloadTask].',
  })

export type SdfDownloadTaskMetadata = z.infer<typeof SdfDownloadTaskMetadataSchema>

export const SearchTargetingOptionsRequestSchema = z
  .object({
    advertiserId: z
      .string()
      .meta({
        description: 'Required. The Advertiser this request is being made in the context of.',
      })
      .exactOptional(),
    businessChainSearchTerms: BusinessChainSearchTermsSchema.meta({
      description:
        'Search terms for Business Chain targeting options. Can only be used when targeting_type is `TARGETING_TYPE_BUSINESS_CHAIN`.',
    }).exactOptional(),
    geoRegionSearchTerms: GeoRegionSearchTermsSchema.meta({
      description:
        'Search terms for geo region targeting options. Can only be used when targeting_type is `TARGETING_TYPE_GEO_REGION`.',
    }).exactOptional(),
    pageSize: z
      .int32()
      .meta({
        description:
          'Requested page size. Must be between `1` and `200`. If unspecified will default to `100`. Returns error code `INVALID_ARGUMENT` if an invalid value is specified.',
      })
      .exactOptional(),
    pageToken: z
      .string()
      .meta({
        description:
          'A token identifying a page of results the server should return. Typically, this is the value of next_page_token returned from the previous call to `SearchTargetingOptions` method. If not specified, the first page of results will be returned.',
      })
      .exactOptional(),
    poiSearchTerms: PoiSearchTermsSchema.meta({
      description:
        'Search terms for POI targeting options. Can only be used when targeting_type is `TARGETING_TYPE_POI`.',
    }).exactOptional(),
  })
  .meta({ description: 'Request message for SearchTargetingOptions.' })

export type SearchTargetingOptionsRequest = z.infer<typeof SearchTargetingOptionsRequestSchema>

export const SearchTargetingOptionsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `SearchTargetingOptions` method to retrieve the next page of results.',
      })
      .exactOptional(),
    targetingOptions: z
      .array(TargetingOptionSchema)
      .meta({
        description:
          'The list of targeting options that match the search criteria. This list will be absent if empty.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for SearchTargetingOptions.' })

export type SearchTargetingOptionsResponse = z.infer<typeof SearchTargetingOptionsResponseSchema>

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
  param: z.object({ resourceName: z.string() }),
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
  response: GoogleBytestreamMediaSchema,
})

export const postMediaResourceNameHandler = defineHandler({
  param: z.object({ resourceName: z.string() }),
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
  response: GoogleBytestreamMediaSchema,
})

export const getV2AdvertisersHandler = defineHandler({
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
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    partnerId: z.string().exactOptional(),
  }),
  response: ListAdvertisersResponseSchema,
})

export const postV2AdvertisersHandler = defineHandler({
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

export const getV2AdvertisersAdvertiserIdHandler = defineHandler({
  param: z.object({ advertiserId: z.string() }),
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

export const deleteV2AdvertisersAdvertiserIdHandler = defineHandler({
  param: z.object({ advertiserId: z.string() }),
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
  response: EmptySchema,
})

export const patchV2AdvertisersAdvertiserIdHandler = defineHandler({
  param: z.object({ advertiserId: z.string() }),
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
    updateMask: z.string().exactOptional(),
  }),
  json: AdvertiserSchema,
  response: AdvertiserSchema,
})

export const postV2AdvertisersAdvertiserIdAssetsHandler = defineHandler({
  param: z.object({ advertiserId: z.string() }),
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
  response: CreateAssetResponseSchema,
})

export const getV2AdvertisersAdvertiserIdCampaignsHandler = defineHandler({
  param: z.object({ advertiserId: z.string() }),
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
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListCampaignsResponseSchema,
})

export const postV2AdvertisersAdvertiserIdCampaignsHandler = defineHandler({
  param: z.object({ advertiserId: z.string() }),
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

export const getV2AdvertisersAdvertiserIdCampaignsCampaignIdHandler = defineHandler({
  param: z.object({ advertiserId: z.string(), campaignId: z.string() }),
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

export const deleteV2AdvertisersAdvertiserIdCampaignsCampaignIdHandler = defineHandler({
  param: z.object({ advertiserId: z.string(), campaignId: z.string() }),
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
  response: EmptySchema,
})

export const patchV2AdvertisersAdvertiserIdCampaignsCampaignIdHandler = defineHandler({
  param: z.object({ advertiserId: z.string(), campaignId: z.string() }),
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
    updateMask: z.string().exactOptional(),
  }),
  json: CampaignSchema,
  response: CampaignSchema,
})

export const getV2AdvertisersAdvertiserIdCampaignsCampaignIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler =
  defineHandler({
    param: z.object({
      advertiserId: z.string(),
      campaignId: z.string(),
      targetingType: z.enum([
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
      filter: z.string().exactOptional(),
      orderBy: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
    response: ListCampaignAssignedTargetingOptionsResponseSchema,
  })

export const getV2AdvertisersAdvertiserIdCampaignsCampaignIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler =
  defineHandler({
    param: z.object({
      advertiserId: z.string(),
      campaignId: z.string(),
      targetingType: z.enum([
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
      assignedTargetingOptionId: z.string(),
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
    response: AssignedTargetingOptionSchema,
  })

export const getV2AdvertisersAdvertiserIdCampaignsCampaignIdListAssignedTargetingOptionsHandler =
  defineHandler({
    param: z.object({ advertiserId: z.string(), campaignId: z.string() }),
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
      filter: z.string().exactOptional(),
      orderBy: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
    response: BulkListCampaignAssignedTargetingOptionsResponseSchema,
  })

export const getV2AdvertisersAdvertiserIdChannelsHandler = defineHandler({
  param: z.object({ advertiserId: z.string() }),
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
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    partnerId: z.string().exactOptional(),
  }),
  response: ListChannelsResponseSchema,
})

export const postV2AdvertisersAdvertiserIdChannelsHandler = defineHandler({
  param: z.object({ advertiserId: z.string() }),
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
    partnerId: z.string().exactOptional(),
  }),
  json: ChannelSchema,
  response: ChannelSchema,
})

export const patchV2AdvertisersAdvertiserIdChannelsChannelIdHandler = defineHandler({
  param: z.object({ advertiserId: z.string(), channelId: z.string() }),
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
    partnerId: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: ChannelSchema,
  response: ChannelSchema,
})

export const getV2AdvertisersAdvertiserIdChannelsChannelIdSitesHandler = defineHandler({
  param: z.object({ advertiserId: z.string(), channelId: z.string() }),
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
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    partnerId: z.string().exactOptional(),
  }),
  response: ListSitesResponseSchema,
})

export const deleteV2AdvertisersAdvertiserIdChannelsChannelIdSitesUrlOrAppIdHandler = defineHandler(
  {
    param: z.object({ advertiserId: z.string(), channelId: z.string(), urlOrAppId: z.string() }),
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
      partnerId: z.string().exactOptional(),
    }),
    response: EmptySchema,
  },
)

export const postV2AdvertisersAdvertiserIdChannelsChannelIdSitesBulkEditHandler = defineHandler({
  param: z.object({ advertiserId: z.string(), channelId: z.string() }),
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
  json: BulkEditSitesRequestSchema,
  response: BulkEditSitesResponseSchema,
})

export const postV2AdvertisersAdvertiserIdChannelsChannelIdSitesReplaceHandler = defineHandler({
  param: z.object({ advertiserId: z.string(), channelId: z.string() }),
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
  json: ReplaceSitesRequestSchema,
  response: ReplaceSitesResponseSchema,
})

export const getV2AdvertisersAdvertiserIdCreativesHandler = defineHandler({
  param: z.object({ advertiserId: z.string() }),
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
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListCreativesResponseSchema,
})

export const postV2AdvertisersAdvertiserIdCreativesHandler = defineHandler({
  param: z.object({ advertiserId: z.string() }),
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

export const getV2AdvertisersAdvertiserIdCreativesCreativeIdHandler = defineHandler({
  param: z.object({ advertiserId: z.string(), creativeId: z.string() }),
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

export const deleteV2AdvertisersAdvertiserIdCreativesCreativeIdHandler = defineHandler({
  param: z.object({ advertiserId: z.string(), creativeId: z.string() }),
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
  response: EmptySchema,
})

export const patchV2AdvertisersAdvertiserIdCreativesCreativeIdHandler = defineHandler({
  param: z.object({ advertiserId: z.string(), creativeId: z.string() }),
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
    updateMask: z.string().exactOptional(),
  }),
  json: CreativeSchema,
  response: CreativeSchema,
})

export const getV2AdvertisersAdvertiserIdInsertionOrdersHandler = defineHandler({
  param: z.object({ advertiserId: z.string() }),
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
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListInsertionOrdersResponseSchema,
})

export const postV2AdvertisersAdvertiserIdInsertionOrdersHandler = defineHandler({
  param: z.object({ advertiserId: z.string() }),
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
  json: InsertionOrderSchema,
  response: InsertionOrderSchema,
})

export const getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdHandler = defineHandler({
  param: z.object({ advertiserId: z.string(), insertionOrderId: z.string() }),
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
  response: InsertionOrderSchema,
})

export const deleteV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdHandler = defineHandler({
  param: z.object({ advertiserId: z.string(), insertionOrderId: z.string() }),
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
  response: EmptySchema,
})

export const patchV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdHandler = defineHandler({
  param: z.object({ advertiserId: z.string(), insertionOrderId: z.string() }),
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
    updateMask: z.string().exactOptional(),
  }),
  json: InsertionOrderSchema,
  response: InsertionOrderSchema,
})

export const getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler =
  defineHandler({
    param: z.object({
      advertiserId: z.string(),
      insertionOrderId: z.string(),
      targetingType: z.enum([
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
      filter: z.string().exactOptional(),
      orderBy: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
    response: ListInsertionOrderAssignedTargetingOptionsResponseSchema,
  })

export const postV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler =
  defineHandler({
    param: z.object({
      advertiserId: z.string(),
      insertionOrderId: z.string(),
      targetingType: z.enum([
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
    json: AssignedTargetingOptionSchema,
    response: AssignedTargetingOptionSchema,
  })

export const getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler =
  defineHandler({
    param: z.object({
      advertiserId: z.string(),
      insertionOrderId: z.string(),
      targetingType: z.enum([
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
      assignedTargetingOptionId: z.string(),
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
    response: AssignedTargetingOptionSchema,
  })

export const deleteV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler =
  defineHandler({
    param: z.object({
      advertiserId: z.string(),
      insertionOrderId: z.string(),
      targetingType: z.enum([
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
      assignedTargetingOptionId: z.string(),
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
    response: EmptySchema,
  })

export const getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdListAssignedTargetingOptionsHandler =
  defineHandler({
    param: z.object({ advertiserId: z.string(), insertionOrderId: z.string() }),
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
      filter: z.string().exactOptional(),
      orderBy: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
    response: BulkListInsertionOrderAssignedTargetingOptionsResponseSchema,
  })

export const getV2AdvertisersAdvertiserIdInvoicesHandler = defineHandler({
  param: z.object({ advertiserId: z.string() }),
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
    issueMonth: z.string().exactOptional(),
    loiSapinInvoiceType: z
      .enum([
        'LOI_SAPIN_INVOICE_TYPE_UNSPECIFIED',
        'LOI_SAPIN_INVOICE_TYPE_MEDIA',
        'LOI_SAPIN_INVOICE_TYPE_PLATFORM',
      ])
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListInvoicesResponseSchema,
})

export const getV2AdvertisersAdvertiserIdInvoicesLookupInvoiceCurrencyHandler = defineHandler({
  param: z.object({ advertiserId: z.string() }),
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
    invoiceMonth: z.string().exactOptional(),
  }),
  response: LookupInvoiceCurrencyResponseSchema,
})

export const getV2AdvertisersAdvertiserIdLineItemsHandler = defineHandler({
  param: z.object({ advertiserId: z.string() }),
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
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListLineItemsResponseSchema,
})

export const postV2AdvertisersAdvertiserIdLineItemsHandler = defineHandler({
  param: z.object({ advertiserId: z.string() }),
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
  json: LineItemSchema,
  response: LineItemSchema,
})

export const getV2AdvertisersAdvertiserIdLineItemsLineItemIdHandler = defineHandler({
  param: z.object({ advertiserId: z.string(), lineItemId: z.string() }),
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
  response: LineItemSchema,
})

export const deleteV2AdvertisersAdvertiserIdLineItemsLineItemIdHandler = defineHandler({
  param: z.object({ advertiserId: z.string(), lineItemId: z.string() }),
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
  response: EmptySchema,
})

export const patchV2AdvertisersAdvertiserIdLineItemsLineItemIdHandler = defineHandler({
  param: z.object({ advertiserId: z.string(), lineItemId: z.string() }),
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
    updateMask: z.string().exactOptional(),
  }),
  json: LineItemSchema,
  response: LineItemSchema,
})

export const getV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler =
  defineHandler({
    param: z.object({
      advertiserId: z.string(),
      lineItemId: z.string(),
      targetingType: z.enum([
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
      filter: z.string().exactOptional(),
      orderBy: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
    response: ListLineItemAssignedTargetingOptionsResponseSchema,
  })

export const postV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler =
  defineHandler({
    param: z.object({
      advertiserId: z.string(),
      lineItemId: z.string(),
      targetingType: z.enum([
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
    json: AssignedTargetingOptionSchema,
    response: AssignedTargetingOptionSchema,
  })

export const getV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler =
  defineHandler({
    param: z.object({
      advertiserId: z.string(),
      lineItemId: z.string(),
      targetingType: z.enum([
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
      assignedTargetingOptionId: z.string(),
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
    response: AssignedTargetingOptionSchema,
  })

export const deleteV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler =
  defineHandler({
    param: z.object({
      advertiserId: z.string(),
      lineItemId: z.string(),
      targetingType: z.enum([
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
      assignedTargetingOptionId: z.string(),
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
    response: EmptySchema,
  })

export const postV2AdvertisersAdvertiserIdLineItemsLineItemIdDuplicateHandler = defineHandler({
  param: z.object({ advertiserId: z.string(), lineItemId: z.string() }),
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
  json: DuplicateLineItemRequestSchema,
  response: DuplicateLineItemResponseSchema,
})

export const postV2AdvertisersAdvertiserIdLineItemsBulkEditAssignedTargetingOptionsHandler =
  defineHandler({
    param: z.object({ advertiserId: z.string() }),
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
    json: BulkEditAssignedTargetingOptionsRequestSchema,
    response: BulkEditAssignedTargetingOptionsResponseSchema,
  })

export const getV2AdvertisersAdvertiserIdLineItemsBulkListAssignedTargetingOptionsHandler =
  defineHandler({
    param: z.object({ advertiserId: z.string() }),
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
      filter: z.string().exactOptional(),
      lineItemIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      orderBy: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
    response: BulkListAssignedTargetingOptionsResponseSchema,
  })

export const postV2AdvertisersAdvertiserIdLineItemsBulkUpdateHandler = defineHandler({
  param: z.object({ advertiserId: z.string() }),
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
  json: BulkUpdateLineItemsRequestSchema,
  response: BulkUpdateLineItemsResponseSchema,
})

export const postV2AdvertisersAdvertiserIdLineItemsGenerateDefaultHandler = defineHandler({
  param: z.object({ advertiserId: z.string() }),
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
  json: GenerateDefaultLineItemRequestSchema,
  response: LineItemSchema,
})

export const getV2AdvertisersAdvertiserIdLocationListsHandler = defineHandler({
  param: z.object({ advertiserId: z.string() }),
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
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListLocationListsResponseSchema,
})

export const postV2AdvertisersAdvertiserIdLocationListsHandler = defineHandler({
  param: z.object({ advertiserId: z.string() }),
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
  json: LocationListSchema,
  response: LocationListSchema,
})

export const patchV2AdvertisersAdvertiserIdLocationListsLocationListIdHandler = defineHandler({
  param: z.object({ advertiserId: z.string(), locationListId: z.string() }),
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
    updateMask: z.string().exactOptional(),
  }),
  json: LocationListSchema,
  response: LocationListSchema,
})

export const getV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsHandler =
  defineHandler({
    param: z.object({ advertiserId: z.string(), locationListId: z.string() }),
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
      filter: z.string().exactOptional(),
      orderBy: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
    response: ListAssignedLocationsResponseSchema,
  })

export const postV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsHandler =
  defineHandler({
    param: z.object({ advertiserId: z.string(), locationListId: z.string() }),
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
    json: AssignedLocationSchema,
    response: AssignedLocationSchema,
  })

export const deleteV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsAssignedLocationIdHandler =
  defineHandler({
    param: z.object({
      advertiserId: z.string(),
      locationListId: z.string(),
      assignedLocationId: z.string(),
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
    response: EmptySchema,
  })

export const postV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsBulkEditHandler =
  defineHandler({
    param: z.object({ advertiserId: z.string(), locationListId: z.string() }),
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
    json: BulkEditAssignedLocationsRequestSchema,
    response: BulkEditAssignedLocationsResponseSchema,
  })

export const getV2AdvertisersAdvertiserIdManualTriggersHandler = defineHandler({
  param: z.object({ advertiserId: z.string() }),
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
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListManualTriggersResponseSchema,
})

export const postV2AdvertisersAdvertiserIdManualTriggersHandler = defineHandler({
  param: z.object({ advertiserId: z.string() }),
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
  json: ManualTriggerSchema,
  response: ManualTriggerSchema,
})

export const getV2AdvertisersAdvertiserIdManualTriggersTriggerIdHandler = defineHandler({
  param: z.object({ advertiserId: z.string(), triggerId: z.string() }),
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
  response: ManualTriggerSchema,
})

export const patchV2AdvertisersAdvertiserIdManualTriggersTriggerIdHandler = defineHandler({
  param: z.object({ advertiserId: z.string(), triggerId: z.string() }),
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
    updateMask: z.string().exactOptional(),
  }),
  json: ManualTriggerSchema,
  response: ManualTriggerSchema,
})

export const postV2AdvertisersAdvertiserIdManualTriggersTriggerIdActivateHandler = defineHandler({
  param: z.object({ advertiserId: z.string(), triggerId: z.string() }),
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
  json: ActivateManualTriggerRequestSchema,
  response: ManualTriggerSchema,
})

export const postV2AdvertisersAdvertiserIdManualTriggersTriggerIdDeactivateHandler = defineHandler({
  param: z.object({ advertiserId: z.string(), triggerId: z.string() }),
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
  json: DeactivateManualTriggerRequestSchema,
  response: ManualTriggerSchema,
})

export const getV2AdvertisersAdvertiserIdNegativeKeywordListsHandler = defineHandler({
  param: z.object({ advertiserId: z.string() }),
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListNegativeKeywordListsResponseSchema,
})

export const postV2AdvertisersAdvertiserIdNegativeKeywordListsHandler = defineHandler({
  param: z.object({ advertiserId: z.string() }),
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
  json: NegativeKeywordListSchema,
  response: NegativeKeywordListSchema,
})

export const patchV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdHandler =
  defineHandler({
    param: z.object({ advertiserId: z.string(), negativeKeywordListId: z.string() }),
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
      updateMask: z.string().exactOptional(),
    }),
    json: NegativeKeywordListSchema,
    response: NegativeKeywordListSchema,
  })

export const getV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsHandler =
  defineHandler({
    param: z.object({ advertiserId: z.string(), negativeKeywordListId: z.string() }),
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
      filter: z.string().exactOptional(),
      orderBy: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
    response: ListNegativeKeywordsResponseSchema,
  })

export const deleteV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsKeywordValueHandler =
  defineHandler({
    param: z.object({
      advertiserId: z.string(),
      negativeKeywordListId: z.string(),
      keywordValue: z.string(),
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
    response: EmptySchema,
  })

export const postV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsBulkEditHandler =
  defineHandler({
    param: z.object({ advertiserId: z.string(), negativeKeywordListId: z.string() }),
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
    json: BulkEditNegativeKeywordsRequestSchema,
    response: BulkEditNegativeKeywordsResponseSchema,
  })

export const postV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsReplaceHandler =
  defineHandler({
    param: z.object({ advertiserId: z.string(), negativeKeywordListId: z.string() }),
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
    json: ReplaceNegativeKeywordsRequestSchema,
    response: ReplaceNegativeKeywordsResponseSchema,
  })

export const getV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler =
  defineHandler({
    param: z.object({
      advertiserId: z.string(),
      targetingType: z.enum([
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
      filter: z.string().exactOptional(),
      orderBy: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
    response: ListAdvertiserAssignedTargetingOptionsResponseSchema,
  })

export const postV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler =
  defineHandler({
    param: z.object({
      advertiserId: z.string(),
      targetingType: z.enum([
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
    json: AssignedTargetingOptionSchema,
    response: AssignedTargetingOptionSchema,
  })

export const getV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler =
  defineHandler({
    param: z.object({
      advertiserId: z.string(),
      targetingType: z.enum([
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
      assignedTargetingOptionId: z.string(),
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
    response: AssignedTargetingOptionSchema,
  })

export const deleteV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler =
  defineHandler({
    param: z.object({
      advertiserId: z.string(),
      targetingType: z.enum([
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
      assignedTargetingOptionId: z.string(),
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
    response: EmptySchema,
  })

export const getV2AdvertisersAdvertiserIdYoutubeAdGroupAdsHandler = defineHandler({
  param: z.object({ advertiserId: z.string() }),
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
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListYoutubeAdGroupAdsResponseSchema,
})

export const getV2AdvertisersAdvertiserIdYoutubeAdGroupAdsYoutubeAdGroupAdIdHandler = defineHandler(
  {
    param: z.object({ advertiserId: z.string(), youtubeAdGroupAdId: z.string() }),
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
    response: YoutubeAdGroupAdSchema,
  },
)

export const getV2AdvertisersAdvertiserIdYoutubeAdGroupsHandler = defineHandler({
  param: z.object({ advertiserId: z.string() }),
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
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListYoutubeAdGroupsResponseSchema,
})

export const getV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdHandler = defineHandler({
  param: z.object({ advertiserId: z.string(), youtubeAdGroupId: z.string() }),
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
  response: YoutubeAdGroupSchema,
})

export const getV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler =
  defineHandler({
    param: z.object({
      advertiserId: z.string(),
      youtubeAdGroupId: z.string(),
      targetingType: z.enum([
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
      filter: z.string().exactOptional(),
      orderBy: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
    response: ListYoutubeAdGroupAssignedTargetingOptionsResponseSchema,
  })

export const getV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler =
  defineHandler({
    param: z.object({
      advertiserId: z.string(),
      youtubeAdGroupId: z.string(),
      targetingType: z.enum([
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
      assignedTargetingOptionId: z.string(),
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
    response: AssignedTargetingOptionSchema,
  })

export const getV2AdvertisersAdvertiserIdYoutubeAdGroupsBulkListAdGroupAssignedTargetingOptionsHandler =
  defineHandler({
    param: z.object({ advertiserId: z.string() }),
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
      filter: z.string().exactOptional(),
      orderBy: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
      youtubeAdGroupIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
    response: BulkListAdGroupAssignedTargetingOptionsResponseSchema,
  })

export const getV2AdvertisersAdvertiserIdAuditHandler = defineHandler({
  param: z.object({ advertiserId: z.string() }),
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
    readMask: z.string().exactOptional(),
  }),
  response: AuditAdvertiserResponseSchema,
})

export const postV2AdvertisersAdvertiserIdEditAssignedTargetingOptionsHandler = defineHandler({
  param: z.object({ advertiserId: z.string() }),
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
  json: BulkEditAdvertiserAssignedTargetingOptionsRequestSchema,
  response: BulkEditAdvertiserAssignedTargetingOptionsResponseSchema,
})

export const getV2AdvertisersAdvertiserIdListAssignedTargetingOptionsHandler = defineHandler({
  param: z.object({ advertiserId: z.string() }),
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
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: BulkListAdvertiserAssignedTargetingOptionsResponseSchema,
})

export const getV2CombinedAudiencesHandler = defineHandler({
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
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    partnerId: z.string().exactOptional(),
  }),
  response: ListCombinedAudiencesResponseSchema,
})

export const getV2CombinedAudiencesCombinedAudienceIdHandler = defineHandler({
  param: z.object({ combinedAudienceId: z.string() }),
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
    partnerId: z.string().exactOptional(),
  }),
  response: CombinedAudienceSchema,
})

export const getV2CustomBiddingAlgorithmsHandler = defineHandler({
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
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    partnerId: z.string().exactOptional(),
  }),
  response: ListCustomBiddingAlgorithmsResponseSchema,
})

export const postV2CustomBiddingAlgorithmsHandler = defineHandler({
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
  json: CustomBiddingAlgorithmSchema,
  response: CustomBiddingAlgorithmSchema,
})

export const getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdHandler = defineHandler({
  param: z.object({ customBiddingAlgorithmId: z.string() }),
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
    partnerId: z.string().exactOptional(),
  }),
  response: CustomBiddingAlgorithmSchema,
})

export const patchV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdHandler = defineHandler({
  param: z.object({ customBiddingAlgorithmId: z.string() }),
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
    updateMask: z.string().exactOptional(),
  }),
  json: CustomBiddingAlgorithmSchema,
  response: CustomBiddingAlgorithmSchema,
})

export const getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScriptsHandler = defineHandler({
  param: z.object({ customBiddingAlgorithmId: z.string() }),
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
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    partnerId: z.string().exactOptional(),
  }),
  response: ListCustomBiddingScriptsResponseSchema,
})

export const postV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScriptsHandler = defineHandler({
  param: z.object({ customBiddingAlgorithmId: z.string() }),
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
    partnerId: z.string().exactOptional(),
  }),
  json: CustomBiddingScriptSchema,
  response: CustomBiddingScriptSchema,
})

export const getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScriptsCustomBiddingScriptIdHandler =
  defineHandler({
    param: z.object({ customBiddingAlgorithmId: z.string(), customBiddingScriptId: z.string() }),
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
      partnerId: z.string().exactOptional(),
    }),
    response: CustomBiddingScriptSchema,
  })

export const getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdUploadScriptHandler =
  defineHandler({
    param: z.object({ customBiddingAlgorithmId: z.string() }),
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
      partnerId: z.string().exactOptional(),
    }),
    response: CustomBiddingScriptRefSchema,
  })

export const getV2CustomListsHandler = defineHandler({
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
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListCustomListsResponseSchema,
})

export const getV2CustomListsCustomListIdHandler = defineHandler({
  param: z.object({ customListId: z.string() }),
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
  }),
  response: CustomListSchema,
})

export const getV2FirstAndThirdPartyAudiencesHandler = defineHandler({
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
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    partnerId: z.string().exactOptional(),
  }),
  response: ListFirstAndThirdPartyAudiencesResponseSchema,
})

export const postV2FirstAndThirdPartyAudiencesHandler = defineHandler({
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
  }),
  json: FirstAndThirdPartyAudienceSchema,
  response: FirstAndThirdPartyAudienceSchema,
})

export const getV2FirstAndThirdPartyAudiencesFirstAndThirdPartyAudienceIdHandler = defineHandler({
  param: z.object({ firstAndThirdPartyAudienceId: z.string() }),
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
    partnerId: z.string().exactOptional(),
  }),
  response: FirstAndThirdPartyAudienceSchema,
})

export const patchV2FirstAndThirdPartyAudiencesFirstAndThirdPartyAudienceIdHandler = defineHandler({
  param: z.object({ firstAndThirdPartyAudienceId: z.string() }),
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
    updateMask: z.string().exactOptional(),
  }),
  json: FirstAndThirdPartyAudienceSchema,
  response: FirstAndThirdPartyAudienceSchema,
})

export const postV2FirstAndThirdPartyAudiencesFirstAndThirdPartyAudienceIdEditCustomerMatchMembersHandler =
  defineHandler({
    param: z.object({ firstAndThirdPartyAudienceId: z.string() }),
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
    json: EditCustomerMatchMembersRequestSchema,
    response: EditCustomerMatchMembersResponseSchema,
  })

export const getV2FloodlightGroupsFloodlightGroupIdHandler = defineHandler({
  param: z.object({ floodlightGroupId: z.string() }),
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
    partnerId: z.string().exactOptional(),
  }),
  response: FloodlightGroupSchema,
})

export const getV2GoogleAudiencesHandler = defineHandler({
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
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    partnerId: z.string().exactOptional(),
  }),
  response: ListGoogleAudiencesResponseSchema,
})

export const getV2GoogleAudiencesGoogleAudienceIdHandler = defineHandler({
  param: z.object({ googleAudienceId: z.string() }),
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
    partnerId: z.string().exactOptional(),
  }),
  response: GoogleAudienceSchema,
})

export const getV2GuaranteedOrdersHandler = defineHandler({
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
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    partnerId: z.string().exactOptional(),
  }),
  response: ListGuaranteedOrdersResponseSchema,
})

export const postV2GuaranteedOrdersHandler = defineHandler({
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
    partnerId: z.string().exactOptional(),
  }),
  json: GuaranteedOrderSchema,
  response: GuaranteedOrderSchema,
})

export const getV2GuaranteedOrdersGuaranteedOrderIdHandler = defineHandler({
  param: z.object({ guaranteedOrderId: z.string() }),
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
    partnerId: z.string().exactOptional(),
  }),
  response: GuaranteedOrderSchema,
})

export const patchV2GuaranteedOrdersGuaranteedOrderIdHandler = defineHandler({
  param: z.object({ guaranteedOrderId: z.string() }),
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
    partnerId: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: GuaranteedOrderSchema,
  response: GuaranteedOrderSchema,
})

export const postV2GuaranteedOrdersGuaranteedOrderIdEditGuaranteedOrderReadAccessorsHandler =
  defineHandler({
    param: z.object({ guaranteedOrderId: z.string() }),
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
    json: EditGuaranteedOrderReadAccessorsRequestSchema,
    response: EditGuaranteedOrderReadAccessorsResponseSchema,
  })

export const getV2InventorySourceGroupsHandler = defineHandler({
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
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    partnerId: z.string().exactOptional(),
  }),
  response: ListInventorySourceGroupsResponseSchema,
})

export const postV2InventorySourceGroupsHandler = defineHandler({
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
    partnerId: z.string().exactOptional(),
  }),
  json: InventorySourceGroupSchema,
  response: InventorySourceGroupSchema,
})

export const getV2InventorySourceGroupsInventorySourceGroupIdHandler = defineHandler({
  param: z.object({ inventorySourceGroupId: z.string() }),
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
    partnerId: z.string().exactOptional(),
  }),
  response: InventorySourceGroupSchema,
})

export const deleteV2InventorySourceGroupsInventorySourceGroupIdHandler = defineHandler({
  param: z.object({ inventorySourceGroupId: z.string() }),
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
    partnerId: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const getV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesHandler =
  defineHandler({
    param: z.object({ inventorySourceGroupId: z.string() }),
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
      filter: z.string().exactOptional(),
      orderBy: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
      partnerId: z.string().exactOptional(),
    }),
    response: ListAssignedInventorySourcesResponseSchema,
  })

export const postV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesHandler =
  defineHandler({
    param: z.object({ inventorySourceGroupId: z.string() }),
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
      partnerId: z.string().exactOptional(),
    }),
    json: AssignedInventorySourceSchema,
    response: AssignedInventorySourceSchema,
  })

export const deleteV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesAssignedInventorySourceIdHandler =
  defineHandler({
    param: z.object({ inventorySourceGroupId: z.string(), assignedInventorySourceId: z.string() }),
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
      partnerId: z.string().exactOptional(),
    }),
    response: EmptySchema,
  })

export const postV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesBulkEditHandler =
  defineHandler({
    param: z.object({ inventorySourceGroupId: z.string() }),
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
    json: BulkEditAssignedInventorySourcesRequestSchema,
    response: BulkEditAssignedInventorySourcesResponseSchema,
  })

export const getV2InventorySourcesHandler = defineHandler({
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
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    partnerId: z.string().exactOptional(),
  }),
  response: ListInventorySourcesResponseSchema,
})

export const postV2InventorySourcesHandler = defineHandler({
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
    partnerId: z.string().exactOptional(),
  }),
  json: InventorySourceSchema,
  response: InventorySourceSchema,
})

export const getV2InventorySourcesInventorySourceIdHandler = defineHandler({
  param: z.object({ inventorySourceId: z.string() }),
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
    partnerId: z.string().exactOptional(),
  }),
  response: InventorySourceSchema,
})

export const patchV2InventorySourcesInventorySourceIdHandler = defineHandler({
  param: z.object({ inventorySourceId: z.string() }),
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
    partnerId: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: InventorySourceSchema,
  response: InventorySourceSchema,
})

export const postV2InventorySourcesInventorySourceIdEditInventorySourceReadWriteAccessorsHandler =
  defineHandler({
    param: z.object({ inventorySourceId: z.string() }),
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
    json: EditInventorySourceReadWriteAccessorsRequestSchema,
    response: InventorySourceAccessorsSchema,
  })

export const getV2PartnersHandler = defineHandler({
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
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListPartnersResponseSchema,
})

export const getV2PartnersPartnerIdHandler = defineHandler({
  param: z.object({ partnerId: z.string() }),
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
  response: PartnerSchema,
})

export const getV2PartnersPartnerIdChannelsHandler = defineHandler({
  param: z.object({ partnerId: z.string() }),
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
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListChannelsResponseSchema,
})

export const postV2PartnersPartnerIdChannelsHandler = defineHandler({
  param: z.object({ partnerId: z.string() }),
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
  }),
  json: ChannelSchema,
  response: ChannelSchema,
})

export const patchV2PartnersPartnerIdChannelsChannelIdHandler = defineHandler({
  param: z.object({ partnerId: z.string(), channelId: z.string() }),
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
    updateMask: z.string().exactOptional(),
  }),
  json: ChannelSchema,
  response: ChannelSchema,
})

export const getV2PartnersPartnerIdChannelsChannelIdSitesHandler = defineHandler({
  param: z.object({ partnerId: z.string(), channelId: z.string() }),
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
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListSitesResponseSchema,
})

export const deleteV2PartnersPartnerIdChannelsChannelIdSitesUrlOrAppIdHandler = defineHandler({
  param: z.object({ partnerId: z.string(), channelId: z.string(), urlOrAppId: z.string() }),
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
  }),
  response: EmptySchema,
})

export const postV2PartnersPartnerIdChannelsChannelIdSitesBulkEditHandler = defineHandler({
  param: z.object({ partnerId: z.string(), channelId: z.string() }),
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
  json: BulkEditSitesRequestSchema,
  response: BulkEditSitesResponseSchema,
})

export const postV2PartnersPartnerIdChannelsChannelIdSitesReplaceHandler = defineHandler({
  param: z.object({ partnerId: z.string(), channelId: z.string() }),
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
  json: ReplaceSitesRequestSchema,
  response: ReplaceSitesResponseSchema,
})

export const getV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler =
  defineHandler({
    param: z.object({
      partnerId: z.string(),
      targetingType: z.enum([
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
      filter: z.string().exactOptional(),
      orderBy: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
    response: ListPartnerAssignedTargetingOptionsResponseSchema,
  })

export const postV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler =
  defineHandler({
    param: z.object({
      partnerId: z.string(),
      targetingType: z.enum([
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
    json: AssignedTargetingOptionSchema,
    response: AssignedTargetingOptionSchema,
  })

export const getV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler =
  defineHandler({
    param: z.object({
      partnerId: z.string(),
      targetingType: z.enum([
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
      assignedTargetingOptionId: z.string(),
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
    response: AssignedTargetingOptionSchema,
  })

export const deleteV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler =
  defineHandler({
    param: z.object({
      partnerId: z.string(),
      targetingType: z.enum([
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
      assignedTargetingOptionId: z.string(),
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
    response: EmptySchema,
  })

export const postV2PartnersPartnerIdEditAssignedTargetingOptionsHandler = defineHandler({
  param: z.object({ partnerId: z.string() }),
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
  json: BulkEditPartnerAssignedTargetingOptionsRequestSchema,
  response: BulkEditPartnerAssignedTargetingOptionsResponseSchema,
})

export const postV2SdfdownloadtasksHandler = defineHandler({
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
  json: CreateSdfDownloadTaskRequestSchema,
  response: OperationSchema,
})

export const getV2TargetingTypesTargetingTypeTargetingOptionsHandler = defineHandler({
  param: z.object({
    targetingType: z.enum([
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
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListTargetingOptionsResponseSchema,
})

export const getV2TargetingTypesTargetingTypeTargetingOptionsTargetingOptionIdHandler =
  defineHandler({
    param: z.object({
      targetingType: z.enum([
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
      targetingOptionId: z.string(),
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
      advertiserId: z.string().exactOptional(),
    }),
    response: TargetingOptionSchema,
  })

export const postV2TargetingTypesTargetingTypeTargetingOptionsSearchHandler = defineHandler({
  param: z.object({
    targetingType: z.enum([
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
  json: SearchTargetingOptionsRequestSchema,
  response: SearchTargetingOptionsResponseSchema,
})

export const getV2UsersHandler = defineHandler({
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
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListUsersResponseSchema,
})

export const postV2UsersHandler = defineHandler({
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
  json: UserSchema,
  response: UserSchema,
})

export const getV2UsersUserIdHandler = defineHandler({
  param: z.object({ userId: z.string() }),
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
  response: UserSchema,
})

export const deleteV2UsersUserIdHandler = defineHandler({
  param: z.object({ userId: z.string() }),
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
  response: EmptySchema,
})

export const patchV2UsersUserIdHandler = defineHandler({
  param: z.object({ userId: z.string() }),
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
    updateMask: z.string().exactOptional(),
  }),
  json: UserSchema,
  response: UserSchema,
})

export const postV2UsersUserIdBulkEditAssignedUserRolesHandler = defineHandler({
  param: z.object({ userId: z.string() }),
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
  json: BulkEditAssignedUserRolesRequestSchema,
  response: BulkEditAssignedUserRolesResponseSchema,
})

export const getV2NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
  response: OperationSchema,
})
