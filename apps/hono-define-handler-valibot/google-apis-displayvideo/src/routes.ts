import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ActivateManualTriggerRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request message for ManualTriggerService.ActivateManualTrigger.'),
)

export type ActivateManualTriggerRequest = v.InferOutput<typeof ActivateManualTriggerRequestSchema>

export const ActiveViewVideoViewabilityMetricConfigSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description('Required. The display name of the custom metric.'),
      ),
      minimumDuration: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'The minimum visible video duration required (in seconds) in order for an impression to be recorded. You must specify minimum_duration, minimum_quartile or both. If both are specified, an impression meets the metric criteria if either requirement is met (whichever happens first).',
        ),
      ),
      minimumQuartile: v.pipe(
        v.picklist([
          'VIDEO_DURATION_QUARTILE_UNSPECIFIED',
          'VIDEO_DURATION_QUARTILE_NONE',
          'VIDEO_DURATION_QUARTILE_FIRST',
          'VIDEO_DURATION_QUARTILE_SECOND',
          'VIDEO_DURATION_QUARTILE_THIRD',
          'VIDEO_DURATION_QUARTILE_FOURTH',
        ]),
        v.description(
          'The minimum visible video duration required, based on the video quartiles, in order for an impression to be recorded. You must specify minimum_duration, minimum_quartile or both. If both are specified, an impression meets the metric criteria if either requirement is met (whichever happens first).',
        ),
      ),
      minimumViewability: v.pipe(
        v.picklist([
          'VIEWABILITY_PERCENT_UNSPECIFIED',
          'VIEWABILITY_PERCENT_0',
          'VIEWABILITY_PERCENT_25',
          'VIEWABILITY_PERCENT_50',
          'VIEWABILITY_PERCENT_75',
          'VIEWABILITY_PERCENT_100',
        ]),
        v.description(
          "Required. The minimum percentage of the video ad's pixels visible on the screen in order for an impression to be recorded.",
        ),
      ),
      minimumVolume: v.pipe(
        v.picklist([
          'VIDEO_VOLUME_PERCENT_UNSPECIFIED',
          'VIDEO_VOLUME_PERCENT_0',
          'VIDEO_VOLUME_PERCENT_10',
        ]),
        v.description(
          "Required. The minimum percentage of the video ad's volume required in order for an impression to be recorded.",
        ),
      ),
    }),
  ),
  v.description('Configuration for custom Active View video viewability metrics.'),
)

export type ActiveViewVideoViewabilityMetricConfig = v.InferOutput<
  typeof ActiveViewVideoViewabilityMetricConfigSchema
>

export const AdUrlSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.picklist([
          'AD_URL_TYPE_UNSPECIFIED',
          'AD_URL_TYPE_BEACON_IMPRESSION',
          'AD_URL_TYPE_BEACON_EXPANDABLE_DCM_IMPRESSION',
          'AD_URL_TYPE_BEACON_CLICK',
          'AD_URL_TYPE_BEACON_SKIP',
        ]),
        v.description('The type of the Ad URL.'),
      ),
      url: v.pipe(v.string(), v.description('The URL string value.')),
    }),
  ),
  v.description('Additional URLs related to the ad, including beacons.'),
)

export type AdUrl = v.InferOutput<typeof AdUrlSchema>

export const AdlooxSchema = v.pipe(
  v.partial(
    v.object({
      excludedAdlooxCategories: v.pipe(
        v.array(
          v.picklist([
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
        ),
        v.description("Adloox's brand safety settings."),
      ),
    }),
  ),
  v.description('Details of Adloox settings.'),
)

export type Adloox = v.InferOutput<typeof AdlooxSchema>

export const CmHybridConfigSchema = v.pipe(
  v.partial(
    v.object({
      cmAccountId: v.pipe(
        v.string(),
        v.description(
          'Required. Immutable. Account ID of the CM360 Floodlight configuration linked with the DV360 advertiser.',
        ),
      ),
      cmFloodlightConfigId: v.pipe(
        v.string(),
        v.description(
          'Required. Immutable. ID of the CM360 Floodlight configuration linked with the DV360 advertiser.',
        ),
      ),
      cmFloodlightLinkingAuthorized: v.pipe(
        v.boolean(),
        v.description(
          'Required. Immutable. By setting this field to `true`, you, on behalf of your company, authorize the sharing of information from the given Floodlight configuration to this Display & Video 360 advertiser.',
        ),
      ),
      cmSyncableSiteIds: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of CM360 sites whose placements will be synced to DV360 as creatives. If absent or empty in CreateAdvertiser method, the system will automatically create a CM360 site. Removing sites from this list may cause DV360 creatives synced from CM360 to be deleted. At least one site must be specified.',
        ),
      ),
      dv360ToCmCostReportingEnabled: v.pipe(
        v.boolean(),
        v.description('Whether or not to report DV360 cost to CM360.'),
      ),
      dv360ToCmDataSharingEnabled: v.pipe(
        v.boolean(),
        v.description('Whether or not to include DV360 data in CM360 data transfer reports.'),
      ),
    }),
  ),
  v.description(
    'Settings for advertisers that use both Campaign Manager 360 (CM360) and third-party ad servers.',
  ),
)

export type CmHybridConfig = v.InferOutput<typeof CmHybridConfigSchema>

export const ThirdPartyOnlyConfigSchema = v.pipe(
  v.partial(
    v.object({
      pixelOrderIdReportingEnabled: v.pipe(
        v.boolean(),
        v.description(
          'Whether or not order ID reporting for pixels is enabled. This value cannot be changed once set to `true`.',
        ),
      ),
    }),
  ),
  v.description('Settings for advertisers that use third-party ad servers only.'),
)

export type ThirdPartyOnlyConfig = v.InferOutput<typeof ThirdPartyOnlyConfigSchema>

export const AdvertiserAdServerConfigSchema = v.pipe(
  v.partial(
    v.object({
      cmHybridConfig: v.pipe(
        CmHybridConfigSchema,
        v.description(
          'The configuration for advertisers that use both Campaign Manager 360 (CM360) and third-party ad servers.',
        ),
      ),
      thirdPartyOnlyConfig: v.pipe(
        ThirdPartyOnlyConfigSchema,
        v.description('The configuration for advertisers that use third-party ad servers only.'),
      ),
    }),
  ),
  v.description('Ad server related settings of an advertiser.'),
)

export type AdvertiserAdServerConfig = v.InferOutput<typeof AdvertiserAdServerConfigSchema>

export const AdvertiserBillingConfigSchema = v.pipe(
  v.partial(
    v.object({
      billingProfileId: v.pipe(
        v.string(),
        v.description(
          "The ID of a billing profile assigned to the advertiser. This field will default to the default billing profile ID of the advertiser's parent partner if a value is not provided.",
        ),
      ),
    }),
  ),
  v.description('Billing related settings of an advertiser.'),
)

export type AdvertiserBillingConfig = v.InferOutput<typeof AdvertiserBillingConfigSchema>

export const AdvertiserCreativeConfigSchema = v.pipe(
  v.partial(
    v.object({
      dynamicCreativeEnabled: v.pipe(
        v.boolean(),
        v.description('Whether or not the advertiser is enabled for dynamic creatives.'),
      ),
      iasClientId: v.pipe(
        v.string(),
        v.description(
          'An ID for configuring campaign monitoring provided by Integral Ad Service (IAS). The DV360 system will append an IAS "Campaign Monitor" tag containing this ID to the creative tag.',
        ),
      ),
      obaComplianceDisabled: v.pipe(
        v.boolean(),
        v.description(
          "Whether or not to use DV360's Online Behavioral Advertising (OBA) compliance. Warning: Changing OBA settings may cause the audit status of your creatives to be reset by some ad exchanges, making them ineligible to serve until they are re-approved.",
        ),
      ),
      videoCreativeDataSharingAuthorized: v.pipe(
        v.boolean(),
        v.description(
          "By setting this field to `true`, you, on behalf of your company, authorize Google to use video creatives associated with this Display & Video 360 advertiser to provide reporting and features related to the advertiser's television campaigns. Applicable only when the advertiser has a CM360 hybrid ad server configuration.",
        ),
      ),
    }),
  ),
  v.description('Creatives related settings of an advertiser.'),
)

export type AdvertiserCreativeConfig = v.InferOutput<typeof AdvertiserCreativeConfigSchema>

export const SdfConfigSchema = v.pipe(
  v.partial(
    v.object({
      adminEmail: v.pipe(
        v.string(),
        v.description(
          'An administrator email address to which the SDF processing status reports will be sent.',
        ),
      ),
      version: v.pipe(
        v.picklist([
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
        ]),
        v.description('Required. The version of SDF being used.'),
      ),
    }),
  ),
  v.description('Structured Data File (SDF) related settings.'),
)

export type SdfConfig = v.InferOutput<typeof SdfConfigSchema>

export const AdvertiserSdfConfigSchema = v.pipe(
  v.partial(
    v.object({
      overridePartnerSdfConfig: v.pipe(
        v.boolean(),
        v.description(
          'Whether or not this advertiser overrides the SDF configuration of its parent partner. By default, an advertiser inherits the SDF configuration from the parent partner. To override the partner configuration, set this field to `true` and provide the new configuration in sdfConfig.',
        ),
      ),
      sdfConfig: v.pipe(
        SdfConfigSchema,
        v.description(
          'The SDF configuration for the advertiser. * Required when overridePartnerSdfConfig is `true`. * Output only when overridePartnerSdfConfig is `false`.',
        ),
      ),
    }),
  ),
  v.description('Structured Data Files (SDF) settings of an advertiser.'),
)

export type AdvertiserSdfConfig = v.InferOutput<typeof AdvertiserSdfConfigSchema>

export const AdvertiserDataAccessConfigSchema = v.pipe(
  v.partial(
    v.object({
      sdfConfig: v.pipe(
        AdvertiserSdfConfigSchema,
        v.description(
          'Structured Data Files (SDF) settings for the advertiser. If not specified, the SDF settings of the parent partner are used.',
        ),
      ),
    }),
  ),
  v.description('Settings that control how advertiser related data may be accessed.'),
)

export type AdvertiserDataAccessConfig = v.InferOutput<typeof AdvertiserDataAccessConfigSchema>

export const AdvertiserGeneralConfigSchema = v.pipe(
  v.partial(
    v.object({
      currencyCode: v.pipe(
        v.string(),
        v.description(
          "Required. Immutable. Advertiser's currency in ISO 4217 format. Accepted codes and the currencies they represent are: Currency Code : Currency Name * `ARS` : Argentine Peso * `AUD` : Australian Dollar * `BRL` : Brazilian Real * `CAD` : Canadian Dollar * `CHF` : Swiss Franc * `CLP` : Chilean Peso * `CNY` : Chinese Yuan * `COP` : Colombian Peso * `CZK` : Czech Koruna * `DKK` : Danish Krone * `EGP` : Egyption Pound * `EUR` : Euro * `GBP` : British Pound * `HKD` : Hong Kong Dollar * `HUF` : Hungarian Forint * `IDR` : Indonesian Rupiah * `ILS` : Israeli Shekel * `INR` : Indian Rupee * `JPY` : Japanese Yen * `KRW` : South Korean Won * `MXN` : Mexican Pesos * `MYR` : Malaysian Ringgit * `NGN` : Nigerian Naira * `NOK` : Norwegian Krone * `NZD` : New Zealand Dollar * `PEN` : Peruvian Nuevo Sol * `PLN` : Polish Zloty * `RON` : New Romanian Leu * `RUB` : Russian Ruble * `SEK` : Swedish Krona * `TRY` : Turkish Lira * `TWD` : New Taiwan Dollar * `USD` : US Dollar * `ZAR` : South African Rand",
        ),
      ),
      domainUrl: v.pipe(
        v.string(),
        v.description(
          "Required. The domain URL of the advertiser's primary website. The system will send this information to publishers that require website URL to associate a campaign with an advertiser. Provide a URL with no path or query string, beginning with `http:` or `https:`. For example, http://www.example.com",
        ),
      ),
      timeZone: v.pipe(
        v.string(),
        v.description(
          "Output only. The standard TZ database name of the advertiser's time zone. For example, `America/New_York`. See more at: https://en.wikipedia.org/wiki/List_of_tz_database_time_zones For CM360 hybrid advertisers, the time zone is the same as that of the associated CM360 account; for third-party only advertisers, the time zone is the same as that of the parent partner.",
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('General settings of an advertiser.'),
)

export type AdvertiserGeneralConfig = v.InferOutput<typeof AdvertiserGeneralConfigSchema>

export const IntegrationDetailsSchema = v.pipe(
  v.partial(
    v.object({
      details: v.pipe(
        v.string(),
        v.description(
          'Additional details of the entry in string format. Must be UTF-8 encoded with a length of no more than 1000 characters.',
        ),
      ),
      integrationCode: v.pipe(
        v.string(),
        v.description(
          'An external identifier to be associated with the entry. The integration code will show up together with the entry in many places in the system, for example, reporting. Must be UTF-8 encoded with a length of no more than 500 characters.',
        ),
      ),
    }),
  ),
  v.description('Integration details of an entry.'),
)

export type IntegrationDetails = v.InferOutput<typeof IntegrationDetailsSchema>

export const AdvertiserTargetingConfigSchema = v.pipe(
  v.partial(
    v.object({
      exemptTvFromViewabilityTargeting: v.pipe(
        v.boolean(),
        v.description(
          'Whether or not connected TV devices are exempt from viewability targeting for all video line items under the advertiser.',
        ),
      ),
    }),
  ),
  v.description('Targeting settings related to ad serving of an advertiser.'),
)

export type AdvertiserTargetingConfig = v.InferOutput<typeof AdvertiserTargetingConfigSchema>

export const AdvertiserSchema = v.pipe(
  v.partial(
    v.object({
      adServerConfig: v.pipe(
        AdvertiserAdServerConfigSchema,
        v.description('Required. Immutable. Ad server related settings of the advertiser.'),
      ),
      advertiserId: v.pipe(
        v.string(),
        v.description('Output only. The unique ID of the advertiser. Assigned by the system.'),
        v.metadata({ readOnly: true }),
      ),
      billingConfig: v.pipe(
        AdvertiserBillingConfigSchema,
        v.description('Billing related settings of the advertiser.'),
      ),
      creativeConfig: v.pipe(
        AdvertiserCreativeConfigSchema,
        v.description('Required. Creative related settings of the advertiser.'),
      ),
      dataAccessConfig: v.pipe(
        AdvertiserDataAccessConfigSchema,
        v.description('Settings that control how advertiser data may be accessed.'),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'Required. The display name of the advertiser. Must be UTF-8 encoded with a maximum size of 240 bytes.',
        ),
      ),
      entityStatus: v.pipe(
        v.picklist([
          'ENTITY_STATUS_UNSPECIFIED',
          'ENTITY_STATUS_ACTIVE',
          'ENTITY_STATUS_ARCHIVED',
          'ENTITY_STATUS_DRAFT',
          'ENTITY_STATUS_PAUSED',
          'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
        ]),
        v.description(
          'Required. Controls whether or not insertion orders and line items of the advertiser can spend their budgets and bid on inventory. * Accepted values are `ENTITY_STATUS_ACTIVE`, `ENTITY_STATUS_PAUSED` and `ENTITY_STATUS_SCHEDULED_FOR_DELETION`. * If set to `ENTITY_STATUS_SCHEDULED_FOR_DELETION`, the advertiser will be deleted 30 days from when it was first scheduled for deletion.',
        ),
      ),
      generalConfig: v.pipe(
        AdvertiserGeneralConfigSchema,
        v.description('Required. General settings of the advertiser.'),
      ),
      integrationDetails: v.pipe(
        IntegrationDetailsSchema,
        v.description(
          'Integration details of the advertiser. Only integrationCode is currently applicable to advertiser. Other fields of IntegrationDetails are not supported and will be ignored if provided.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. The resource name of the advertiser.'),
        v.metadata({ readOnly: true }),
      ),
      partnerId: v.pipe(
        v.string(),
        v.description(
          'Required. Immutable. The unique ID of the partner that the advertiser belongs to.',
        ),
      ),
      prismaEnabled: v.pipe(
        v.boolean(),
        v.description(
          'Whether integration with Mediaocean (Prisma) is enabled. By enabling this, you agree to the following: On behalf of my company, I authorize Mediaocean (Prisma) to send budget segment plans to Google, and I authorize Google to send corresponding reporting and invoices from DV360 to Mediaocean for the purposes of budget planning, billing, and reconciliation for this advertiser.',
        ),
      ),
      servingConfig: v.pipe(
        AdvertiserTargetingConfigSchema,
        v.description('Targeting settings related to ad serving of the advertiser.'),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The timestamp when the advertiser was last updated. Assigned by the system.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A single advertiser in Display & Video 360 (DV360).'),
)

export type Advertiser = v.InferOutput<typeof AdvertiserSchema>

export const AgeRangeAssignedTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      ageRange: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'The age range of an audience. We only support targeting a continuous age range of an audience. Thus, the age range represented in this field can be 1) targeted solely, or, 2) part of a larger continuous age range. The reach of a continuous age range targeting can be expanded by also targeting an audience of an unknown age. Output only in v1. Required in v2.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a targetable age range. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_AGE_RANGE`.',
  ),
)

export type AgeRangeAssignedTargetingOptionDetails = v.InferOutput<
  typeof AgeRangeAssignedTargetingOptionDetailsSchema
>

export const AgeRangeTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      ageRange: v.pipe(
        v.picklist([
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
        ]),
        v.description('Output only. The age range of an audience.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Represents a targetable age range. This will be populated in the age_range_details field when targeting_type is `TARGETING_TYPE_AGE_RANGE`.',
  ),
)

export type AgeRangeTargetingOptionDetails = v.InferOutput<
  typeof AgeRangeTargetingOptionDetailsSchema
>

export const AppAssignedTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      appId: v.pipe(
        v.string(),
        v.description(
          "Required. The ID of the app. Android's Play store app uses bundle ID, for example `com.google.android.gm`. Apple's App store app ID uses 9 digit string, for example `422689480`.",
        ),
      ),
      appPlatform: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'Indicates the platform of the targeted app. If this field is not specified, the app platform will be assumed to be mobile (i.e., Android or iOS), and we will derive the appropriate mobile platform from the app ID.',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('Output only. The display name of the app.'),
        v.metadata({ readOnly: true }),
      ),
      negative: v.pipe(
        v.boolean(),
        v.description('Indicates if this option is being negatively targeted.'),
      ),
    }),
  ),
  v.description(
    'Details for assigned app targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_APP`.',
  ),
)

export type AppAssignedTargetingOptionDetails = v.InferOutput<
  typeof AppAssignedTargetingOptionDetailsSchema
>

export const AppCategoryAssignedTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description('Output only. The display name of the app category.'),
        v.metadata({ readOnly: true }),
      ),
      negative: v.pipe(
        v.boolean(),
        v.description('Indicates if this option is being negatively targeted.'),
      ),
      targetingOptionId: v.pipe(
        v.string(),
        v.description(
          'Required. The targeting_option_id field when targeting_type is `TARGETING_TYPE_APP_CATEGORY`.',
        ),
      ),
    }),
  ),
  v.description(
    'Details for assigned app category targeting option. This will be populated in the app_category_details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_APP_CATEGORY`.',
  ),
)

export type AppCategoryAssignedTargetingOptionDetails = v.InferOutput<
  typeof AppCategoryAssignedTargetingOptionDetailsSchema
>

export const AppCategoryTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description('Output only. The name of the app collection.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Represents a targetable collection of apps. A collection lets you target dynamic groups of related apps that are maintained by the platform, for example `All Apps/Google Play/Games`. This will be populated in the app_category_details field when targeting_type is `TARGETING_TYPE_APP_CATEGORY`.',
  ),
)

export type AppCategoryTargetingOptionDetails = v.InferOutput<
  typeof AppCategoryTargetingOptionDetailsSchema
>

export const AssetSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('The asset content. For uploaded assets, the content is the serving path.'),
      ),
      mediaId: v.pipe(
        v.string(),
        v.description(
          'Media ID of the uploaded asset. This is a unique identifier for the asset. This ID can be passed to other API calls, e.g. CreateCreative to associate the asset with a creative. The Media ID space updated on **April 5, 2023**. Update media IDs cached before **April 5, 2023** by retrieving the new media ID from associated creative resources or re-uploading the asset.',
        ),
      ),
    }),
  ),
  v.description('A single asset.'),
)

export type Asset = v.InferOutput<typeof AssetSchema>

export const AssetAssociationSchema = v.pipe(
  v.partial(
    v.object({
      asset: v.pipe(AssetSchema, v.description('The associated asset.')),
      role: v.pipe(
        v.picklist([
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
        ]),
        v.description('The role of this asset for the creative.'),
      ),
    }),
  ),
  v.description('Asset association for the creative.'),
)

export type AssetAssociation = v.InferOutput<typeof AssetAssociationSchema>

export const AssignedInventorySourceSchema = v.pipe(
  v.partial(
    v.object({
      assignedInventorySourceId: v.pipe(
        v.string(),
        v.description(
          'Output only. The unique ID of the assigned inventory source. The ID is only unique within a given inventory source group. It may be reused in other contexts.',
        ),
        v.metadata({ readOnly: true }),
      ),
      inventorySourceId: v.pipe(
        v.string(),
        v.description('Required. The ID of the inventory source entity being targeted.'),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. The resource name of the assigned inventory source.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'An assignment between a targetable inventory source and an inventory source group.',
  ),
)

export type AssignedInventorySource = v.InferOutput<typeof AssignedInventorySourceSchema>

export const AssignedLocationSchema = v.pipe(
  v.partial(
    v.object({
      assignedLocationId: v.pipe(
        v.string(),
        v.description(
          'Output only. The unique ID of the assigned location. The ID is only unique within a location list. It may be reused in other contexts.',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. The resource name of the assigned location.'),
        v.metadata({ readOnly: true }),
      ),
      targetingOptionId: v.pipe(
        v.string(),
        v.description(
          'Required. The ID of the targeting option assigned to the location list. Must be of type TARGETING_TYPE_GEO_REGION.',
        ),
      ),
    }),
  ),
  v.description(
    'An assignment between a location list and a relevant targeting option. Currently, geo region targeting options are the only supported option for assignment.',
  ),
)

export type AssignedLocation = v.InferOutput<typeof AssignedLocationSchema>

export const FirstAndThirdPartyAudienceTargetingSettingSchema = v.pipe(
  v.partial(
    v.object({
      firstAndThirdPartyAudienceId: v.pipe(
        v.string(),
        v.description(
          'Required. First and third party audience id of the first and third party audience targeting setting. This id is first_and_third_party_audience_id.',
        ),
      ),
      recency: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'The recency of the first and third party audience targeting setting. Only applicable to first party audiences, otherwise will be ignored. For more info, refer to https://support.google.com/displayvideo/answer/2949947#recency When unspecified, no recency limit will be used.',
        ),
      ),
    }),
  ),
  v.description('Details of first and third party audience targeting setting.'),
)

export type FirstAndThirdPartyAudienceTargetingSetting = v.InferOutput<
  typeof FirstAndThirdPartyAudienceTargetingSettingSchema
>

export const FirstAndThirdPartyAudienceGroupSchema = v.pipe(
  v.partial(
    v.object({
      settings: v.pipe(
        v.array(FirstAndThirdPartyAudienceTargetingSettingSchema),
        v.description(
          'Required. All first and third party audience targeting settings in first and third party audience group. Repeated settings with same id are not allowed.',
        ),
      ),
    }),
  ),
  v.description(
    'Details of first and third party audience group. All first and third party audience targeting settings are logically ‘OR’ of each other.',
  ),
)

export type FirstAndThirdPartyAudienceGroup = v.InferOutput<
  typeof FirstAndThirdPartyAudienceGroupSchema
>

export const GoogleAudienceTargetingSettingSchema = v.pipe(
  v.partial(
    v.object({
      googleAudienceId: v.pipe(
        v.string(),
        v.description(
          'Required. Google audience id of the Google audience targeting setting. This id is google_audience_id.',
        ),
      ),
    }),
  ),
  v.description('Details of Google audience targeting setting.'),
)

export type GoogleAudienceTargetingSetting = v.InferOutput<
  typeof GoogleAudienceTargetingSettingSchema
>

export const GoogleAudienceGroupSchema = v.pipe(
  v.partial(
    v.object({
      settings: v.pipe(
        v.array(GoogleAudienceTargetingSettingSchema),
        v.description(
          'Required. All Google audience targeting settings in Google audience group. Repeated settings with same id will be ignored.',
        ),
      ),
    }),
  ),
  v.description(
    'Details of Google audience group. All Google audience targeting settings are logically ‘OR’ of each other.',
  ),
)

export type GoogleAudienceGroup = v.InferOutput<typeof GoogleAudienceGroupSchema>

export const CombinedAudienceTargetingSettingSchema = v.pipe(
  v.partial(
    v.object({
      combinedAudienceId: v.pipe(
        v.string(),
        v.description(
          'Required. Combined audience id of combined audience targeting setting. This id is combined_audience_id.',
        ),
      ),
    }),
  ),
  v.description('Details of combined audience targeting setting.'),
)

export type CombinedAudienceTargetingSetting = v.InferOutput<
  typeof CombinedAudienceTargetingSettingSchema
>

export const CombinedAudienceGroupSchema = v.pipe(
  v.partial(
    v.object({
      settings: v.pipe(
        v.array(CombinedAudienceTargetingSettingSchema),
        v.description(
          'Required. All combined audience targeting settings in combined audience group. Repeated settings with same id will be ignored. The number of combined audience settings should be no more than five, error will be thrown otherwise.',
        ),
      ),
    }),
  ),
  v.description(
    'Details of combined audience group. All combined audience targeting settings are logically ‘OR’ of each other.',
  ),
)

export type CombinedAudienceGroup = v.InferOutput<typeof CombinedAudienceGroupSchema>

export const CustomListTargetingSettingSchema = v.pipe(
  v.partial(
    v.object({
      customListId: v.pipe(
        v.string(),
        v.description(
          'Required. Custom id of custom list targeting setting. This id is custom_list_id.',
        ),
      ),
    }),
  ),
  v.description('Details of custom list targeting setting.'),
)

export type CustomListTargetingSetting = v.InferOutput<typeof CustomListTargetingSettingSchema>

export const CustomListGroupSchema = v.pipe(
  v.partial(
    v.object({
      settings: v.pipe(
        v.array(CustomListTargetingSettingSchema),
        v.description(
          'Required. All custom list targeting settings in custom list group. Repeated settings with same id will be ignored.',
        ),
      ),
    }),
  ),
  v.description(
    'Details of custom list group. All custom list targeting settings are logically ‘OR’ of each other.',
  ),
)

export type CustomListGroup = v.InferOutput<typeof CustomListGroupSchema>

export const AudienceGroupAssignedTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      excludedFirstAndThirdPartyAudienceGroup: v.pipe(
        FirstAndThirdPartyAudienceGroupSchema,
        v.description(
          'The first and third party audience ids and recencies of the excluded first and third party audience group. Used for negative targeting. The COMPLEMENT of the UNION of this group and other excluded audience groups is used as an INTERSECTION to any positive audience targeting. All items are logically ‘OR’ of each other.',
        ),
      ),
      excludedGoogleAudienceGroup: v.pipe(
        GoogleAudienceGroupSchema,
        v.description(
          'The Google audience ids of the excluded Google audience group. Used for negative targeting. The COMPLEMENT of the UNION of this group and other excluded audience groups is used as an INTERSECTION to any positive audience targeting. Only contains Affinity, In-market and Installed-apps type Google audiences. All items are logically ‘OR’ of each other.',
        ),
      ),
      includedCombinedAudienceGroup: v.pipe(
        CombinedAudienceGroupSchema,
        v.description(
          'The combined audience ids of the included combined audience group. Contains combined audience ids only.',
        ),
      ),
      includedCustomListGroup: v.pipe(
        CustomListGroupSchema,
        v.description(
          'The custom list ids of the included custom list group. Contains custom list ids only.',
        ),
      ),
      includedFirstAndThirdPartyAudienceGroups: v.pipe(
        v.array(FirstAndThirdPartyAudienceGroupSchema),
        v.description(
          "The first and third party audience ids and recencies of included first and third party audience groups. Each first and third party audience group contains first and third party audience ids only. The relation between each first and third party audience group is INTERSECTION, and the result is UNION'ed with other audience groups. Repeated groups with same settings will be ignored.",
        ),
      ),
      includedGoogleAudienceGroup: v.pipe(
        GoogleAudienceGroupSchema,
        v.description(
          'The Google audience ids of the included Google audience group. Contains Google audience ids only.',
        ),
      ),
    }),
  ),
  v.description(
    'Assigned audience group targeting option details. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_AUDIENCE_GROUP`. The relation between each group is UNION, except for excluded_first_and_third_party_audience_group and excluded_google_audience_group, of which COMPLEMENT is used as an INTERSECTION with other groups.',
  ),
)

export type AudienceGroupAssignedTargetingOptionDetails = v.InferOutput<
  typeof AudienceGroupAssignedTargetingOptionDetailsSchema
>

export const AudioContentTypeAssignedTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      audioContentType: v.pipe(
        v.picklist([
          'AUDIO_CONTENT_TYPE_UNSPECIFIED',
          'AUDIO_CONTENT_TYPE_UNKNOWN',
          'AUDIO_CONTENT_TYPE_MUSIC',
          'AUDIO_CONTENT_TYPE_BROADCAST',
          'AUDIO_CONTENT_TYPE_PODCAST',
        ]),
        v.description('The audio content type. Output only in v1. Required in v2.'),
      ),
    }),
  ),
  v.description(
    'Details for audio content type assigned targeting option. This will be populated in the audio_content_type_details field when targeting_type is `TARGETING_TYPE_AUDIO_CONTENT_TYPE`. Explicitly targeting all options is not supported. Remove all audio content type targeting options to achieve this effect.',
  ),
)

export type AudioContentTypeAssignedTargetingOptionDetails = v.InferOutput<
  typeof AudioContentTypeAssignedTargetingOptionDetailsSchema
>

export const AuthorizedSellerStatusAssignedTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      authorizedSellerStatus: v.pipe(
        v.picklist([
          'AUTHORIZED_SELLER_STATUS_UNSPECIFIED',
          'AUTHORIZED_SELLER_STATUS_AUTHORIZED_DIRECT_SELLERS_ONLY',
          'AUTHORIZED_SELLER_STATUS_AUTHORIZED_AND_NON_PARTICIPATING_PUBLISHERS',
        ]),
        v.description('Output only. The authorized seller status to target.'),
        v.metadata({ readOnly: true }),
      ),
      targetingOptionId: v.pipe(
        v.string(),
        v.description(
          'Required. The targeting_option_id of a TargetingOption of type `TARGETING_TYPE_AUTHORIZED_SELLER_STATUS`.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents an assigned authorized seller status. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_AUTHORIZED_SELLER_STATUS`.',
  ),
)

export type AuthorizedSellerStatusAssignedTargetingOptionDetails = v.InferOutput<
  typeof AuthorizedSellerStatusAssignedTargetingOptionDetailsSchema
>

export const BrowserAssignedTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description('Output only. The display name of the browser.'),
        v.metadata({ readOnly: true }),
      ),
      negative: v.pipe(
        v.boolean(),
        v.description(
          'Indicates if this option is being negatively targeted. All assigned browser targeting options on the same resource must have the same value for this field.',
        ),
      ),
      targetingOptionId: v.pipe(
        v.string(),
        v.description(
          'Required. The targeting_option_id of a TargetingOption of type `TARGETING_TYPE_BROWSER`.',
        ),
      ),
    }),
  ),
  v.description(
    'Details for assigned browser targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_BROWSER`.',
  ),
)

export type BrowserAssignedTargetingOptionDetails = v.InferOutput<
  typeof BrowserAssignedTargetingOptionDetailsSchema
>

export const BusinessChainAssignedTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description(
          'Output only. The display name of a business chain, e.g. "KFC", "Chase Bank".',
        ),
        v.metadata({ readOnly: true }),
      ),
      proximityRadiusAmount: v.pipe(
        v.number(),
        v.description(
          'Required. The radius of the area around the business chain that will be targeted. The units of the radius are specified by proximity_radius_unit. Must be 1 to 800 if unit is `DISTANCE_UNIT_KILOMETERS` and 1 to 500 if unit is `DISTANCE_UNIT_MILES`. The minimum increment for both cases is 0.1. Inputs will be rounded to the nearest acceptable value if it is too granular, e.g. 15.57 will become 15.6.',
        ),
      ),
      proximityRadiusUnit: v.pipe(
        v.picklist([
          'DISTANCE_UNIT_UNSPECIFIED',
          'DISTANCE_UNIT_MILES',
          'DISTANCE_UNIT_KILOMETERS',
        ]),
        v.description('Required. The unit of distance by which the targeting radius is measured.'),
      ),
      targetingOptionId: v.pipe(
        v.string(),
        v.description(
          'Required. The targeting_option_id of a TargetingOption of type `TARGETING_TYPE_BUSINESS_CHAIN`. Accepted business chain targeting option IDs can be retrieved using SearchTargetingOptions.',
        ),
      ),
    }),
  ),
  v.description(
    'Details for assigned Business chain targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_BUSINESS_CHAIN`.',
  ),
)

export type BusinessChainAssignedTargetingOptionDetails = v.InferOutput<
  typeof BusinessChainAssignedTargetingOptionDetailsSchema
>

export const CarrierAndIspAssignedTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description('Output only. The display name of the carrier or ISP.'),
        v.metadata({ readOnly: true }),
      ),
      negative: v.pipe(
        v.boolean(),
        v.description(
          'Indicates if this option is being negatively targeted. All assigned carrier and ISP targeting options on the same resource must have the same value for this field.',
        ),
      ),
      targetingOptionId: v.pipe(
        v.string(),
        v.description(
          'Required. The targeting_option_id of a TargetingOption of type `TARGETING_TYPE_CARRIER_AND_ISP`.',
        ),
      ),
    }),
  ),
  v.description(
    'Details for assigned carrier and ISP targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_CARRIER_AND_ISP`.',
  ),
)

export type CarrierAndIspAssignedTargetingOptionDetails = v.InferOutput<
  typeof CarrierAndIspAssignedTargetingOptionDetailsSchema
>

export const CategoryAssignedTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description('Output only. The display name of the category.'),
        v.metadata({ readOnly: true }),
      ),
      negative: v.pipe(
        v.boolean(),
        v.description('Indicates if this option is being negatively targeted.'),
      ),
      targetingOptionId: v.pipe(
        v.string(),
        v.description(
          'Required. The targeting_option_id field when targeting_type is `TARGETING_TYPE_CATEGORY`.',
        ),
      ),
    }),
  ),
  v.description(
    'Assigned category targeting option details. This will be populated in the category_details field when targeting_type is `TARGETING_TYPE_CATEGORY`.',
  ),
)

export type CategoryAssignedTargetingOptionDetails = v.InferOutput<
  typeof CategoryAssignedTargetingOptionDetailsSchema
>

export const ChannelAssignedTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      channelId: v.pipe(
        v.string(),
        v.description(
          'Required. ID of the channel. Should refer to the channel ID field on a [Partner-owned channel](partners.channels#Channel.FIELDS.channel_id) or [advertiser-owned channel](advertisers.channels#Channel.FIELDS.channel_id) resource.',
        ),
      ),
      negative: v.pipe(
        v.boolean(),
        v.description(
          'Indicates if this option is being negatively targeted. For advertiser level assigned targeting option, this field must be true.',
        ),
      ),
    }),
  ),
  v.description(
    'Details for assigned channel targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_CHANNEL`.',
  ),
)

export type ChannelAssignedTargetingOptionDetails = v.InferOutput<
  typeof ChannelAssignedTargetingOptionDetailsSchema
>

export const ContentDurationAssignedTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      contentDuration: v.pipe(
        v.picklist([
          'CONTENT_DURATION_UNSPECIFIED',
          'CONTENT_DURATION_UNKNOWN',
          'CONTENT_DURATION_0_TO_1_MIN',
          'CONTENT_DURATION_1_TO_5_MIN',
          'CONTENT_DURATION_5_TO_15_MIN',
          'CONTENT_DURATION_15_TO_30_MIN',
          'CONTENT_DURATION_30_TO_60_MIN',
          'CONTENT_DURATION_OVER_60_MIN',
        ]),
        v.description('Output only. The content duration.'),
        v.metadata({ readOnly: true }),
      ),
      targetingOptionId: v.pipe(
        v.string(),
        v.description(
          'Required. The targeting_option_id field when targeting_type is `TARGETING_TYPE_CONTENT_DURATION`.',
        ),
      ),
    }),
  ),
  v.description(
    'Details for content duration assigned targeting option. This will be populated in the content_duration_details field when targeting_type is `TARGETING_TYPE_CONTENT_DURATION`. Explicitly targeting all options is not supported. Remove all content duration targeting options to achieve this effect.',
  ),
)

export type ContentDurationAssignedTargetingOptionDetails = v.InferOutput<
  typeof ContentDurationAssignedTargetingOptionDetailsSchema
>

export const ContentGenreAssignedTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description('Output only. The display name of the content genre.'),
        v.metadata({ readOnly: true }),
      ),
      negative: v.pipe(
        v.boolean(),
        v.description('Indicates if this option is being negatively targeted.'),
      ),
      targetingOptionId: v.pipe(
        v.string(),
        v.description(
          'Required. The targeting_option_id field when targeting_type is `TARGETING_TYPE_CONTENT_GENRE`.',
        ),
      ),
    }),
  ),
  v.description(
    'Details for content genre assigned targeting option. This will be populated in the content_genre_details field when targeting_type is `TARGETING_TYPE_CONTENT_GENRE`. Explicitly targeting all options is not supported. Remove all content genre targeting options to achieve this effect.',
  ),
)

export type ContentGenreAssignedTargetingOptionDetails = v.InferOutput<
  typeof ContentGenreAssignedTargetingOptionDetailsSchema
>

export const ContentInstreamPositionAssignedTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      adType: v.pipe(
        v.picklist(['AD_TYPE_UNSPECIFIED', 'AD_TYPE_DISPLAY', 'AD_TYPE_VIDEO', 'AD_TYPE_AUDIO']),
        v.description(
          'Output only. The ad type to target. Only applicable to insertion order targeting and new line items supporting the specified ad type will inherit this targeting option by default. Possible values are: * `AD_TYPE_VIDEO`, the setting will be inherited by new line item when line_item_type is `LINE_ITEM_TYPE_VIDEO_DEFAULT`. * `AD_TYPE_AUDIO`, the setting will be inherited by new line item when line_item_type is `LINE_ITEM_TYPE_AUDIO_DEFAULT`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      contentInstreamPosition: v.pipe(
        v.picklist([
          'CONTENT_INSTREAM_POSITION_UNSPECIFIED',
          'CONTENT_INSTREAM_POSITION_PRE_ROLL',
          'CONTENT_INSTREAM_POSITION_MID_ROLL',
          'CONTENT_INSTREAM_POSITION_POST_ROLL',
          'CONTENT_INSTREAM_POSITION_UNKNOWN',
        ]),
        v.description(
          'The content instream position for video or audio ads. Output only in v1. Required in v2.',
        ),
      ),
    }),
  ),
  v.description(
    'Assigned content instream position targeting option details. This will be populated in the content_instream_position_details field when targeting_type is `TARGETING_TYPE_CONTENT_INSTREAM_POSITION`.',
  ),
)

export type ContentInstreamPositionAssignedTargetingOptionDetails = v.InferOutput<
  typeof ContentInstreamPositionAssignedTargetingOptionDetailsSchema
>

export const ContentOutstreamPositionAssignedTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      adType: v.pipe(
        v.picklist(['AD_TYPE_UNSPECIFIED', 'AD_TYPE_DISPLAY', 'AD_TYPE_VIDEO', 'AD_TYPE_AUDIO']),
        v.description(
          'Output only. The ad type to target. Only applicable to insertion order targeting and new line items supporting the specified ad type will inherit this targeting option by default. Possible values are: * `AD_TYPE_DISPLAY`, the setting will be inherited by new line item when line_item_type is `LINE_ITEM_TYPE_DISPLAY_DEFAULT`. * `AD_TYPE_VIDEO`, the setting will be inherited by new line item when line_item_type is `LINE_ITEM_TYPE_VIDEO_DEFAULT`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      contentOutstreamPosition: v.pipe(
        v.picklist([
          'CONTENT_OUTSTREAM_POSITION_UNSPECIFIED',
          'CONTENT_OUTSTREAM_POSITION_UNKNOWN',
          'CONTENT_OUTSTREAM_POSITION_IN_ARTICLE',
          'CONTENT_OUTSTREAM_POSITION_IN_BANNER',
          'CONTENT_OUTSTREAM_POSITION_IN_FEED',
          'CONTENT_OUTSTREAM_POSITION_INTERSTITIAL',
        ]),
        v.description('The content outstream position. Output only in v1. Required in v2.'),
      ),
    }),
  ),
  v.description(
    'Assigned content outstream position targeting option details. This will be populated in the content_outstream_position_details field when targeting_type is `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION`.',
  ),
)

export type ContentOutstreamPositionAssignedTargetingOptionDetails = v.InferOutput<
  typeof ContentOutstreamPositionAssignedTargetingOptionDetailsSchema
>

export const ContentStreamTypeAssignedTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      contentStreamType: v.pipe(
        v.picklist(['CONTENT_STREAM_TYPE_UNSPECIFIED', 'CONTENT_LIVE_STREAM', 'CONTENT_ON_DEMAND']),
        v.description('Output only. The content stream type.'),
        v.metadata({ readOnly: true }),
      ),
      targetingOptionId: v.pipe(
        v.string(),
        v.description(
          'Required. The targeting_option_id field when targeting_type is `TARGETING_TYPE_CONTENT_STREAM_TYPE`.',
        ),
      ),
    }),
  ),
  v.description(
    'Details for content stream type assigned targeting option. This will be populated in the content_stream_type_details field when targeting_type is `TARGETING_TYPE_CONTENT_STREAM_TYPE`. Explicitly targeting all options is not supported. Remove all content stream type targeting options to achieve this effect.',
  ),
)

export type ContentStreamTypeAssignedTargetingOptionDetails = v.InferOutput<
  typeof ContentStreamTypeAssignedTargetingOptionDetailsSchema
>

export const DayAndTimeAssignedTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      dayOfWeek: v.pipe(
        v.picklist([
          'DAY_OF_WEEK_UNSPECIFIED',
          'MONDAY',
          'TUESDAY',
          'WEDNESDAY',
          'THURSDAY',
          'FRIDAY',
          'SATURDAY',
          'SUNDAY',
        ]),
        v.description('Required. The day of the week for this day and time targeting setting.'),
      ),
      endHour: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Required. The end hour for day and time targeting. Must be between 1 (1 hour after start of day) and 24 (end of day).',
        ),
      ),
      startHour: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Required. The start hour for day and time targeting. Must be between 0 (start of day) and 23 (1 hour before end of day).',
        ),
      ),
      timeZoneResolution: v.pipe(
        v.picklist([
          'TIME_ZONE_RESOLUTION_UNSPECIFIED',
          'TIME_ZONE_RESOLUTION_END_USER',
          'TIME_ZONE_RESOLUTION_ADVERTISER',
        ]),
        v.description(
          'Required. The mechanism used to determine which timezone to use for this day and time targeting setting.',
        ),
      ),
    }),
  ),
  v.description(
    'Representation of a segment of time defined on a specific day of the week and with a start and end time. The time represented by `start_hour` must be before the time represented by `end_hour`.',
  ),
)

export type DayAndTimeAssignedTargetingOptionDetails = v.InferOutput<
  typeof DayAndTimeAssignedTargetingOptionDetailsSchema
>

export const DeviceMakeModelAssignedTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description('Output only. The display name of the device make and model.'),
        v.metadata({ readOnly: true }),
      ),
      negative: v.pipe(
        v.boolean(),
        v.description('Indicates if this option is being negatively targeted.'),
      ),
      targetingOptionId: v.pipe(
        v.string(),
        v.description(
          'Required. The targeting_option_id field when targeting_type is `TARGETING_TYPE_DEVICE_MAKE_MODEL`.',
        ),
      ),
    }),
  ),
  v.description(
    'Assigned device make and model targeting option details. This will be populated in the device_make_model_details field when targeting_type is `TARGETING_TYPE_DEVICE_MAKE_MODEL`.',
  ),
)

export type DeviceMakeModelAssignedTargetingOptionDetails = v.InferOutput<
  typeof DeviceMakeModelAssignedTargetingOptionDetailsSchema
>

export const DeviceTypeAssignedTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      deviceType: v.pipe(
        v.picklist([
          'DEVICE_TYPE_UNSPECIFIED',
          'DEVICE_TYPE_COMPUTER',
          'DEVICE_TYPE_CONNECTED_TV',
          'DEVICE_TYPE_SMART_PHONE',
          'DEVICE_TYPE_TABLET',
        ]),
        v.description('The display name of the device type. Output only in v1. Required in v2.'),
      ),
      youtubeAndPartnersBidMultiplier: v.pipe(
        v.number(),
        v.description(
          'Output only. Bid multiplier allows you to show your ads more or less frequently based on the device type. It will apply a multiplier on the original bid price. When this field is 0, it indicates this field is not applicable instead of multiplying 0 on the original bid price. For example, if the bid price without multiplier is $10.0 and the multiplier is 1.5 for Tablet, the resulting bid price for Tablet will be $15.0. Only applicable to YouTube and Partners line items.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Targeting details for device type. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_DEVICE_TYPE`.',
  ),
)

export type DeviceTypeAssignedTargetingOptionDetails = v.InferOutput<
  typeof DeviceTypeAssignedTargetingOptionDetailsSchema
>

export const DigitalContentLabelAssignedTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      excludedContentRatingTier: v.pipe(
        v.picklist([
          'CONTENT_RATING_TIER_UNSPECIFIED',
          'CONTENT_RATING_TIER_UNRATED',
          'CONTENT_RATING_TIER_GENERAL',
          'CONTENT_RATING_TIER_PARENTAL_GUIDANCE',
          'CONTENT_RATING_TIER_TEENS',
          'CONTENT_RATING_TIER_MATURE',
          'CONTENT_RATING_TIER_FAMILIES',
        ]),
        v.description(
          'Required. The display name of the digital content label rating tier to be EXCLUDED.',
        ),
      ),
    }),
  ),
  v.description(
    'Targeting details for digital content label. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION`.',
  ),
)

export type DigitalContentLabelAssignedTargetingOptionDetails = v.InferOutput<
  typeof DigitalContentLabelAssignedTargetingOptionDetailsSchema
>

export const EnvironmentAssignedTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      environment: v.pipe(
        v.picklist([
          'ENVIRONMENT_UNSPECIFIED',
          'ENVIRONMENT_WEB_OPTIMIZED',
          'ENVIRONMENT_WEB_NOT_OPTIMIZED',
          'ENVIRONMENT_APP',
        ]),
        v.description('The serving environment. Output only in v1. Required in v2.'),
      ),
    }),
  ),
  v.description(
    'Assigned environment targeting option details. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_ENVIRONMENT`.',
  ),
)

export type EnvironmentAssignedTargetingOptionDetails = v.InferOutput<
  typeof EnvironmentAssignedTargetingOptionDetailsSchema
>

export const ExchangeAssignedTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      exchange: v.pipe(
        v.picklist([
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
        ]),
        v.description('Required. The enum value for the exchange.'),
      ),
    }),
  ),
  v.description(
    'Details for assigned exchange targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_EXCHANGE`.',
  ),
)

export type ExchangeAssignedTargetingOptionDetails = v.InferOutput<
  typeof ExchangeAssignedTargetingOptionDetailsSchema
>

export const GenderAssignedTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      gender: v.pipe(
        v.picklist(['GENDER_UNSPECIFIED', 'GENDER_MALE', 'GENDER_FEMALE', 'GENDER_UNKNOWN']),
        v.description('The gender of the audience. Output only in v1. Required in v2.'),
      ),
    }),
  ),
  v.description(
    'Details for assigned gender targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_GENDER`.',
  ),
)

export type GenderAssignedTargetingOptionDetails = v.InferOutput<
  typeof GenderAssignedTargetingOptionDetailsSchema
>

export const GeoRegionAssignedTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description(
          'Output only. The display name of the geographic region (e.g., "Ontario, Canada").',
        ),
        v.metadata({ readOnly: true }),
      ),
      geoRegionType: v.pipe(
        v.picklist([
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
        ]),
        v.description('Output only. The type of geographic region targeting.'),
        v.metadata({ readOnly: true }),
      ),
      negative: v.pipe(
        v.boolean(),
        v.description('Indicates if this option is being negatively targeted.'),
      ),
      targetingOptionId: v.pipe(
        v.string(),
        v.description(
          'Required. The targeting_option_id of a TargetingOption of type `TARGETING_TYPE_GEO_REGION`.',
        ),
      ),
    }),
  ),
  v.description(
    'Details for assigned geographic region targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_GEO_REGION`.',
  ),
)

export type GeoRegionAssignedTargetingOptionDetails = v.InferOutput<
  typeof GeoRegionAssignedTargetingOptionDetailsSchema
>

export const HouseholdIncomeAssignedTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      householdIncome: v.pipe(
        v.picklist([
          'HOUSEHOLD_INCOME_UNSPECIFIED',
          'HOUSEHOLD_INCOME_UNKNOWN',
          'HOUSEHOLD_INCOME_LOWER_50_PERCENT',
          'HOUSEHOLD_INCOME_TOP_41_TO_50_PERCENT',
          'HOUSEHOLD_INCOME_TOP_31_TO_40_PERCENT',
          'HOUSEHOLD_INCOME_TOP_21_TO_30_PERCENT',
          'HOUSEHOLD_INCOME_TOP_11_TO_20_PERCENT',
          'HOUSEHOLD_INCOME_TOP_10_PERCENT',
        ]),
        v.description('The household income of the audience. Output only in v1. Required in v2.'),
      ),
    }),
  ),
  v.description(
    'Details for assigned household income targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_HOUSEHOLD_INCOME`.',
  ),
)

export type HouseholdIncomeAssignedTargetingOptionDetails = v.InferOutput<
  typeof HouseholdIncomeAssignedTargetingOptionDetailsSchema
>

export const InventorySourceAssignedTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      inventorySourceId: v.pipe(
        v.string(),
        v.description(
          'Required. ID of the inventory source. Should refer to the inventory_source_id field of an InventorySource resource.',
        ),
      ),
    }),
  ),
  v.description(
    'Targeting details for inventory source. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_INVENTORY_SOURCE`.',
  ),
)

export type InventorySourceAssignedTargetingOptionDetails = v.InferOutput<
  typeof InventorySourceAssignedTargetingOptionDetailsSchema
>

export const InventorySourceGroupAssignedTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      inventorySourceGroupId: v.pipe(
        v.string(),
        v.description(
          'Required. ID of the inventory source group. Should refer to the inventory_source_group_id field of an InventorySourceGroup resource.',
        ),
      ),
    }),
  ),
  v.description(
    'Targeting details for inventory source group. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_INVENTORY_SOURCE_GROUP`.',
  ),
)

export type InventorySourceGroupAssignedTargetingOptionDetails = v.InferOutput<
  typeof InventorySourceGroupAssignedTargetingOptionDetailsSchema
>

export const KeywordAssignedTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      keyword: v.pipe(
        v.string(),
        v.description(
          'Required. The keyword, for example `car insurance`. Positive keyword cannot be offensive word. Must be UTF-8 encoded with a maximum size of 255 bytes. Maximum number of characters is 80. Maximum number of words is 10.',
        ),
      ),
      negative: v.pipe(
        v.boolean(),
        v.description('Indicates if this option is being negatively targeted.'),
      ),
    }),
  ),
  v.description(
    'Details for assigned keyword targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_KEYWORD`.',
  ),
)

export type KeywordAssignedTargetingOptionDetails = v.InferOutput<
  typeof KeywordAssignedTargetingOptionDetailsSchema
>

export const LanguageAssignedTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description('Output only. The display name of the language (e.g., "French").'),
        v.metadata({ readOnly: true }),
      ),
      negative: v.pipe(
        v.boolean(),
        v.description(
          'Indicates if this option is being negatively targeted. All assigned language targeting options on the same resource must have the same value for this field.',
        ),
      ),
      targetingOptionId: v.pipe(
        v.string(),
        v.description(
          'Required. The targeting_option_id of a TargetingOption of type `TARGETING_TYPE_LANGUAGE`.',
        ),
      ),
    }),
  ),
  v.description(
    'Details for assigned language targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_LANGUAGE`.',
  ),
)

export type LanguageAssignedTargetingOptionDetails = v.InferOutput<
  typeof LanguageAssignedTargetingOptionDetailsSchema
>

export const NativeContentPositionAssignedTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      contentPosition: v.pipe(
        v.picklist([
          'NATIVE_CONTENT_POSITION_UNSPECIFIED',
          'NATIVE_CONTENT_POSITION_UNKNOWN',
          'NATIVE_CONTENT_POSITION_IN_ARTICLE',
          'NATIVE_CONTENT_POSITION_IN_FEED',
          'NATIVE_CONTENT_POSITION_PERIPHERAL',
          'NATIVE_CONTENT_POSITION_RECOMMENDATION',
        ]),
        v.description('The content position. Output only in v1. Required in v2.'),
      ),
    }),
  ),
  v.description(
    'Details for native content position assigned targeting option. This will be populated in the native_content_position_details field when targeting_type is `TARGETING_TYPE_NATIVE_CONTENT_POSITION`. Explicitly targeting all options is not supported. Remove all native content position targeting options to achieve this effect.',
  ),
)

export type NativeContentPositionAssignedTargetingOptionDetails = v.InferOutput<
  typeof NativeContentPositionAssignedTargetingOptionDetailsSchema
>

export const NegativeKeywordListAssignedTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      negativeKeywordListId: v.pipe(
        v.string(),
        v.description(
          'Required. ID of the negative keyword list. Should refer to the negative_keyword_list_id field of a NegativeKeywordList resource.',
        ),
      ),
    }),
  ),
  v.description(
    'Targeting details for negative keyword list. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_NEGATIVE_KEYWORD_LIST`.',
  ),
)

export type NegativeKeywordListAssignedTargetingOptionDetails = v.InferOutput<
  typeof NegativeKeywordListAssignedTargetingOptionDetailsSchema
>

export const OmidAssignedTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      omid: v.pipe(
        v.picklist(['OMID_UNSPECIFIED', 'OMID_FOR_MOBILE_DISPLAY_ADS']),
        v.description(
          'The type of Open Measurement enabled inventory. Output only in v1. Required in v2.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a targetable Open Measurement enabled inventory type. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_OMID`.',
  ),
)

export type OmidAssignedTargetingOptionDetails = v.InferOutput<
  typeof OmidAssignedTargetingOptionDetailsSchema
>

export const OnScreenPositionAssignedTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      adType: v.pipe(
        v.picklist(['AD_TYPE_UNSPECIFIED', 'AD_TYPE_DISPLAY', 'AD_TYPE_VIDEO', 'AD_TYPE_AUDIO']),
        v.description(
          'Output only. The ad type to target. Only applicable to insertion order targeting and new line items supporting the specified ad type will inherit this targeting option by default. Possible values are: * `AD_TYPE_DISPLAY`, the setting will be inherited by new line item when line_item_type is `LINE_ITEM_TYPE_DISPLAY_DEFAULT`. * `AD_TYPE_VIDEO`, the setting will be inherited by new line item when line_item_type is `LINE_ITEM_TYPE_VIDEO_DEFAULT`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      onScreenPosition: v.pipe(
        v.picklist([
          'ON_SCREEN_POSITION_UNSPECIFIED',
          'ON_SCREEN_POSITION_UNKNOWN',
          'ON_SCREEN_POSITION_ABOVE_THE_FOLD',
          'ON_SCREEN_POSITION_BELOW_THE_FOLD',
        ]),
        v.description('Output only. The on screen position.'),
        v.metadata({ readOnly: true }),
      ),
      targetingOptionId: v.pipe(
        v.string(),
        v.description(
          'Required. The targeting_option_id field when targeting_type is `TARGETING_TYPE_ON_SCREEN_POSITION`.',
        ),
      ),
    }),
  ),
  v.description(
    'On screen position targeting option details. This will be populated in the on_screen_position_details field when targeting_type is `TARGETING_TYPE_ON_SCREEN_POSITION`.',
  ),
)

export type OnScreenPositionAssignedTargetingOptionDetails = v.InferOutput<
  typeof OnScreenPositionAssignedTargetingOptionDetailsSchema
>

export const OperatingSystemAssignedTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description('Output only. The display name of the operating system.'),
        v.metadata({ readOnly: true }),
      ),
      negative: v.pipe(
        v.boolean(),
        v.description('Indicates if this option is being negatively targeted.'),
      ),
      targetingOptionId: v.pipe(
        v.string(),
        v.description(
          'Required. The targeting option ID populated in targeting_option_id field when targeting_type is `TARGETING_TYPE_OPERATING_SYSTEM`.',
        ),
      ),
    }),
  ),
  v.description(
    'Assigned operating system targeting option details. This will be populated in the operating_system_details field when targeting_type is `TARGETING_TYPE_OPERATING_SYSTEM`.',
  ),
)

export type OperatingSystemAssignedTargetingOptionDetails = v.InferOutput<
  typeof OperatingSystemAssignedTargetingOptionDetailsSchema
>

export const ParentalStatusAssignedTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      parentalStatus: v.pipe(
        v.picklist([
          'PARENTAL_STATUS_UNSPECIFIED',
          'PARENTAL_STATUS_PARENT',
          'PARENTAL_STATUS_NOT_A_PARENT',
          'PARENTAL_STATUS_UNKNOWN',
        ]),
        v.description('The parental status of the audience. Output only in v1. Required in v2.'),
      ),
    }),
  ),
  v.description(
    'Details for assigned parental status targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_PARENTAL_STATUS`.',
  ),
)

export type ParentalStatusAssignedTargetingOptionDetails = v.InferOutput<
  typeof ParentalStatusAssignedTargetingOptionDetailsSchema
>

export const PoiAssignedTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description(
          'Output only. The display name of a POI, e.g. "Times Square", "Space Needle", followed by its full address if available.',
        ),
        v.metadata({ readOnly: true }),
      ),
      latitude: v.pipe(
        v.number(),
        v.description('Output only. Latitude of the POI rounding to 6th decimal place.'),
        v.metadata({ readOnly: true }),
      ),
      longitude: v.pipe(
        v.number(),
        v.description('Output only. Longitude of the POI rounding to 6th decimal place.'),
        v.metadata({ readOnly: true }),
      ),
      proximityRadiusAmount: v.pipe(
        v.number(),
        v.description(
          'Required. The radius of the area around the POI that will be targeted. The units of the radius are specified by proximity_radius_unit. Must be 1 to 800 if unit is `DISTANCE_UNIT_KILOMETERS` and 1 to 500 if unit is `DISTANCE_UNIT_MILES`.',
        ),
      ),
      proximityRadiusUnit: v.pipe(
        v.picklist([
          'DISTANCE_UNIT_UNSPECIFIED',
          'DISTANCE_UNIT_MILES',
          'DISTANCE_UNIT_KILOMETERS',
        ]),
        v.description('Required. The unit of distance by which the targeting radius is measured.'),
      ),
      targetingOptionId: v.pipe(
        v.string(),
        v.description(
          'Required. The targeting_option_id of a TargetingOption of type `TARGETING_TYPE_POI`. Accepted POI targeting option IDs can be retrieved using SearchTargetingOptions. If targeting a specific latitude/longitude coordinate removed from an address or POI name, you can generate the necessary targeting option ID by rounding the desired coordinate values to the 6th decimal place, removing the decimals, and concatenating the string values separated by a semicolon. For example, you can target the latitude/longitude pair of 40.7414691, -74.003387 using the targeting option ID "40741469;-74003387".',
        ),
      ),
    }),
  ),
  v.description(
    'Details for assigned POI targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_POI`.',
  ),
)

export type PoiAssignedTargetingOptionDetails = v.InferOutput<
  typeof PoiAssignedTargetingOptionDetailsSchema
>

export const ProximityLocationListAssignedTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      proximityLocationListId: v.pipe(
        v.string(),
        v.description(
          'Required. ID of the proximity location list. Should refer to the location_list_id field of a LocationList resource whose type is `TARGETING_LOCATION_TYPE_PROXIMITY`.',
        ),
      ),
      proximityRadius: v.pipe(
        v.number(),
        v.description(
          'Required. Radius expressed in the distance units set in proximity_radius_unit. This represents the size of the area around a chosen location that will be targeted. Radius should be between 1 and 500 miles or 800 kilometers.',
        ),
      ),
      proximityRadiusUnit: v.pipe(
        v.picklist([
          'PROXIMITY_RADIUS_UNIT_UNSPECIFIED',
          'PROXIMITY_RADIUS_UNIT_MILES',
          'PROXIMITY_RADIUS_UNIT_KILOMETERS',
        ]),
        v.description('Required. Radius distance units.'),
      ),
    }),
  ),
  v.description(
    'Targeting details for proximity location list. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_PROXIMITY_LOCATION_LIST`.',
  ),
)

export type ProximityLocationListAssignedTargetingOptionDetails = v.InferOutput<
  typeof ProximityLocationListAssignedTargetingOptionDetailsSchema
>

export const RegionalLocationListAssignedTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      negative: v.pipe(
        v.boolean(),
        v.description('Indicates if this option is being negatively targeted.'),
      ),
      regionalLocationListId: v.pipe(
        v.string(),
        v.description(
          'Required. ID of the regional location list. Should refer to the location_list_id field of a LocationList resource whose type is `TARGETING_LOCATION_TYPE_REGIONAL`.',
        ),
      ),
    }),
  ),
  v.description(
    'Targeting details for regional location list. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_REGIONAL_LOCATION_LIST`.',
  ),
)

export type RegionalLocationListAssignedTargetingOptionDetails = v.InferOutput<
  typeof RegionalLocationListAssignedTargetingOptionDetailsSchema
>

export const SensitiveCategoryAssignedTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      excludedSensitiveCategory: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'Required. An enum for the DV360 Sensitive category content classified to be EXCLUDED.',
        ),
      ),
    }),
  ),
  v.description(
    'Targeting details for sensitive category. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION`.',
  ),
)

export type SensitiveCategoryAssignedTargetingOptionDetails = v.InferOutput<
  typeof SensitiveCategoryAssignedTargetingOptionDetailsSchema
>

export const SessionPositionAssignedTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      sessionPosition: v.pipe(
        v.picklist(['SESSION_POSITION_UNSPECIFIED', 'SESSION_POSITION_FIRST_IMPRESSION']),
        v.description('The position where the ad will show in a session.'),
      ),
    }),
  ),
  v.description(
    'Details for session position assigned targeting option. This will be populated in the session_position_details field when targeting_type is `TARGETING_TYPE_SESSION_POSITION`.',
  ),
)

export type SessionPositionAssignedTargetingOptionDetails = v.InferOutput<
  typeof SessionPositionAssignedTargetingOptionDetailsSchema
>

export const SubExchangeAssignedTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      targetingOptionId: v.pipe(
        v.string(),
        v.description(
          'Required. The targeting_option_id of a TargetingOption of type `TARGETING_TYPE_SUB_EXCHANGE`.',
        ),
      ),
    }),
  ),
  v.description(
    'Details for assigned sub-exchange targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_SUB_EXCHANGE`.',
  ),
)

export type SubExchangeAssignedTargetingOptionDetails = v.InferOutput<
  typeof SubExchangeAssignedTargetingOptionDetailsSchema
>

export const DoubleVerifyAppStarRatingSchema = v.pipe(
  v.partial(
    v.object({
      avoidInsufficientStarRating: v.pipe(
        v.boolean(),
        v.description('Avoid bidding on apps with insufficient star ratings.'),
      ),
      avoidedStarRating: v.pipe(
        v.picklist([
          'APP_STAR_RATE_UNSPECIFIED',
          'APP_STAR_RATE_1_POINT_5_LESS',
          'APP_STAR_RATE_2_LESS',
          'APP_STAR_RATE_2_POINT_5_LESS',
          'APP_STAR_RATE_3_LESS',
          'APP_STAR_RATE_3_POINT_5_LESS',
          'APP_STAR_RATE_4_LESS',
          'APP_STAR_RATE_4_POINT_5_LESS',
        ]),
        v.description('Avoid bidding on apps with the star ratings.'),
      ),
    }),
  ),
  v.description('Details of DoubleVerify star ratings settings.'),
)

export type DoubleVerifyAppStarRating = v.InferOutput<typeof DoubleVerifyAppStarRatingSchema>

export const DoubleVerifyBrandSafetyCategoriesSchema = v.pipe(
  v.partial(
    v.object({
      avoidUnknownBrandSafetyCategory: v.pipe(v.boolean(), v.description('Unknown or unrateable.')),
      avoidedHighSeverityCategories: v.pipe(
        v.array(
          v.picklist([
            'HIGHER_SEVERITY_UNSPECIFIED',
            'ADULT_CONTENT_PORNOGRAPHY',
            'COPYRIGHT_INFRINGEMENT',
            'SUBSTANCE_ABUSE',
            'GRAPHIC_VIOLENCE_WEAPONS',
            'HATE_PROFANITY',
            'CRIMINAL_SKILLS',
            'NUISANCE_INCENTIVIZED_MALWARE_CLUTTER',
          ]),
        ),
        v.description('Brand safety high severity avoidance categories.'),
      ),
      avoidedMediumSeverityCategories: v.pipe(
        v.array(
          v.picklist([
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
        ),
        v.description('Brand safety medium severity avoidance categories.'),
      ),
    }),
  ),
  v.description('Settings for brand safety controls.'),
)

export type DoubleVerifyBrandSafetyCategories = v.InferOutput<
  typeof DoubleVerifyBrandSafetyCategoriesSchema
>

export const DoubleVerifyDisplayViewabilitySchema = v.pipe(
  v.partial(
    v.object({
      iab: v.pipe(
        v.picklist([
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
        ]),
        v.description('Target web and app inventory to maximize IAB viewable rate.'),
      ),
      viewableDuring: v.pipe(
        v.picklist([
          'AVERAGE_VIEW_DURATION_UNSPECIFIED',
          'AVERAGE_VIEW_DURATION_5_SEC',
          'AVERAGE_VIEW_DURATION_10_SEC',
          'AVERAGE_VIEW_DURATION_15_SEC',
        ]),
        v.description('Target web and app inventory to maximize 100% viewable duration.'),
      ),
    }),
  ),
  v.description('Details of DoubleVerify display viewability settings.'),
)

export type DoubleVerifyDisplayViewability = v.InferOutput<
  typeof DoubleVerifyDisplayViewabilitySchema
>

export const DoubleVerifyFraudInvalidTrafficSchema = v.pipe(
  v.partial(
    v.object({
      avoidInsufficientOption: v.pipe(
        v.boolean(),
        v.description('Insufficient Historical Fraud & IVT Stats.'),
      ),
      avoidedFraudOption: v.pipe(
        v.picklist([
          'FRAUD_UNSPECIFIED',
          'AD_IMPRESSION_FRAUD_100',
          'AD_IMPRESSION_FRAUD_50',
          'AD_IMPRESSION_FRAUD_25',
          'AD_IMPRESSION_FRAUD_10',
          'AD_IMPRESSION_FRAUD_8',
          'AD_IMPRESSION_FRAUD_6',
          'AD_IMPRESSION_FRAUD_4',
          'AD_IMPRESSION_FRAUD_2',
        ]),
        v.description('Avoid Sites and Apps with historical Fraud & IVT.'),
      ),
    }),
  ),
  v.description('DoubleVerify Fraud & Invalid Traffic settings.'),
)

export type DoubleVerifyFraudInvalidTraffic = v.InferOutput<
  typeof DoubleVerifyFraudInvalidTrafficSchema
>

export const DoubleVerifyVideoViewabilitySchema = v.pipe(
  v.partial(
    v.object({
      playerImpressionRate: v.pipe(
        v.picklist([
          'PLAYER_SIZE_400X300_UNSPECIFIED',
          'PLAYER_SIZE_400X300_95',
          'PLAYER_SIZE_400X300_70',
          'PLAYER_SIZE_400X300_25',
          'PLAYER_SIZE_400X300_5',
        ]),
        v.description(
          'Target inventory to maximize impressions with 400x300 or greater player size.',
        ),
      ),
      videoIab: v.pipe(
        v.picklist([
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
        ]),
        v.description('Target web inventory to maximize IAB viewable rate.'),
      ),
      videoViewableRate: v.pipe(
        v.picklist([
          'VIDEO_VIEWABLE_RATE_UNSPECIFIED',
          'VIEWED_PERFORMANCE_40_PERCENT_HIGHER',
          'VIEWED_PERFORMANCE_35_PERCENT_HIGHER',
          'VIEWED_PERFORMANCE_30_PERCENT_HIGHER',
          'VIEWED_PERFORMANCE_25_PERCENT_HIGHER',
          'VIEWED_PERFORMANCE_20_PERCENT_HIGHER',
          'VIEWED_PERFORMANCE_10_PERCENT_HIGHER',
        ]),
        v.description('Target web inventory to maximize fully viewable rate.'),
      ),
    }),
  ),
  v.description('Details of DoubleVerify video viewability settings.'),
)

export type DoubleVerifyVideoViewability = v.InferOutput<typeof DoubleVerifyVideoViewabilitySchema>

export const DoubleVerifySchema = v.pipe(
  v.partial(
    v.object({
      appStarRating: v.pipe(
        DoubleVerifyAppStarRatingSchema,
        v.description('Avoid bidding on apps with the star ratings.'),
      ),
      avoidedAgeRatings: v.pipe(
        v.array(
          v.picklist([
            'AGE_RATING_UNSPECIFIED',
            'APP_AGE_RATE_UNKNOWN',
            'APP_AGE_RATE_4_PLUS',
            'APP_AGE_RATE_9_PLUS',
            'APP_AGE_RATE_12_PLUS',
            'APP_AGE_RATE_17_PLUS',
            'APP_AGE_RATE_18_PLUS',
          ]),
        ),
        v.description('Avoid bidding on apps with the age rating.'),
      ),
      brandSafetyCategories: v.pipe(
        DoubleVerifyBrandSafetyCategoriesSchema,
        v.description('DV Brand Safety Controls.'),
      ),
      customSegmentId: v.pipe(
        v.string(),
        v.description(
          'The custom segment ID provided by DoubleVerify. The ID must start with "51" and consist of eight digits. Custom segment ID cannot be specified along with any of the following fields: * brand_safety_categories * avoided_age_ratings * app_star_rating * fraud_invalid_traffic',
        ),
      ),
      displayViewability: v.pipe(
        DoubleVerifyDisplayViewabilitySchema,
        v.description('Display viewability settings (applicable to display line items only).'),
      ),
      fraudInvalidTraffic: v.pipe(
        DoubleVerifyFraudInvalidTrafficSchema,
        v.description('Avoid Sites and Apps with historical Fraud & IVT Rates.'),
      ),
      videoViewability: v.pipe(
        DoubleVerifyVideoViewabilitySchema,
        v.description('Video viewability settings (applicable to video line items only).'),
      ),
    }),
  ),
  v.description('Details of DoubleVerify settings.'),
)

export type DoubleVerify = v.InferOutput<typeof DoubleVerifySchema>

export const IntegralAdScienceSchema = v.pipe(
  v.partial(
    v.object({
      customSegmentId: v.pipe(
        v.array(v.string()),
        v.description(
          'The custom segment ID provided by Integral Ad Science. The ID must be between `1000001` and `1999999`, inclusive.',
        ),
      ),
      displayViewability: v.pipe(
        v.picklist([
          'PERFORMANCE_VIEWABILITY_UNSPECIFIED',
          'PERFORMANCE_VIEWABILITY_40',
          'PERFORMANCE_VIEWABILITY_50',
          'PERFORMANCE_VIEWABILITY_60',
          'PERFORMANCE_VIEWABILITY_70',
        ]),
        v.description('Display Viewability section (applicable to display line items only).'),
      ),
      excludeUnrateable: v.pipe(v.boolean(), v.description('Brand Safety - **Unrateable**.')),
      excludedAdFraudRisk: v.pipe(
        v.picklist([
          'SUSPICIOUS_ACTIVITY_UNSPECIFIED',
          'SUSPICIOUS_ACTIVITY_HR',
          'SUSPICIOUS_ACTIVITY_HMR',
        ]),
        v.description('Ad Fraud settings.'),
      ),
      excludedAdultRisk: v.pipe(
        v.picklist(['ADULT_UNSPECIFIED', 'ADULT_HR', 'ADULT_HMR']),
        v.description('Brand Safety - **Adult content**.'),
      ),
      excludedAlcoholRisk: v.pipe(
        v.picklist(['ALCOHOL_UNSPECIFIED', 'ALCOHOL_HR', 'ALCOHOL_HMR']),
        v.description('Brand Safety - **Alcohol**.'),
      ),
      excludedDrugsRisk: v.pipe(
        v.picklist(['DRUGS_UNSPECIFIED', 'DRUGS_HR', 'DRUGS_HMR']),
        v.description('Brand Safety - **Drugs**.'),
      ),
      excludedGamblingRisk: v.pipe(
        v.picklist(['GAMBLING_UNSPECIFIED', 'GAMBLING_HR', 'GAMBLING_HMR']),
        v.description('Brand Safety - **Gambling**.'),
      ),
      excludedHateSpeechRisk: v.pipe(
        v.picklist(['HATE_SPEECH_UNSPECIFIED', 'HATE_SPEECH_HR', 'HATE_SPEECH_HMR']),
        v.description('Brand Safety - **Hate speech**.'),
      ),
      excludedIllegalDownloadsRisk: v.pipe(
        v.picklist([
          'ILLEGAL_DOWNLOADS_UNSPECIFIED',
          'ILLEGAL_DOWNLOADS_HR',
          'ILLEGAL_DOWNLOADS_HMR',
        ]),
        v.description('Brand Safety - **Illegal downloads**.'),
      ),
      excludedOffensiveLanguageRisk: v.pipe(
        v.picklist([
          'OFFENSIVE_LANGUAGE_UNSPECIFIED',
          'OFFENSIVE_LANGUAGE_HR',
          'OFFENSIVE_LANGUAGE_HMR',
        ]),
        v.description('Brand Safety - **Offensive language**.'),
      ),
      excludedViolenceRisk: v.pipe(
        v.picklist(['VIOLENCE_UNSPECIFIED', 'VIOLENCE_HR', 'VIOLENCE_HMR']),
        v.description('Brand Safety - **Violence**.'),
      ),
      traqScoreOption: v.pipe(
        v.picklist([
          'TRAQ_UNSPECIFIED',
          'TRAQ_250',
          'TRAQ_500',
          'TRAQ_600',
          'TRAQ_700',
          'TRAQ_750',
          'TRAQ_875',
          'TRAQ_1000',
        ]),
        v.description('True advertising quality (applicable to Display line items only).'),
      ),
      videoViewability: v.pipe(
        v.picklist([
          'VIDEO_VIEWABILITY_UNSPECIFIED',
          'VIDEO_VIEWABILITY_40',
          'VIDEO_VIEWABILITY_50',
          'VIDEO_VIEWABILITY_60',
          'VIDEO_VIEWABILITY_70',
        ]),
        v.description('Video Viewability Section (applicable to video line items only).'),
      ),
    }),
  ),
  v.description('Details of Integral Ad Science settings.'),
)

export type IntegralAdScience = v.InferOutput<typeof IntegralAdScienceSchema>

export const ThirdPartyVerifierAssignedTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      adloox: v.pipe(AdlooxSchema, v.description('Third party brand verifier -- Adloox.')),
      doubleVerify: v.pipe(
        DoubleVerifySchema,
        v.description('Third party brand verifier -- DoubleVerify.'),
      ),
      integralAdScience: v.pipe(
        IntegralAdScienceSchema,
        v.description('Third party brand verifier -- Integral Ad Science.'),
      ),
    }),
  ),
  v.description(
    'Assigned third party verifier targeting option details. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_THIRD_PARTY_VERIFIER`.',
  ),
)

export type ThirdPartyVerifierAssignedTargetingOptionDetails = v.InferOutput<
  typeof ThirdPartyVerifierAssignedTargetingOptionDetailsSchema
>

export const UrlAssignedTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      negative: v.pipe(
        v.boolean(),
        v.description('Indicates if this option is being negatively targeted.'),
      ),
      url: v.pipe(
        v.string(),
        v.description(
          'Required. The URL, for example `example.com`. DV360 supports two levels of subdirectory targeting, for example `www.example.com/one-subdirectory-level/second-level`, and five levels of subdomain targeting, for example `five.four.three.two.one.example.com`.',
        ),
      ),
    }),
  ),
  v.description(
    'Details for assigned URL targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_URL`.',
  ),
)

export type UrlAssignedTargetingOptionDetails = v.InferOutput<
  typeof UrlAssignedTargetingOptionDetailsSchema
>

export const UserRewardedContentAssignedTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      targetingOptionId: v.pipe(
        v.string(),
        v.description(
          'Required. The targeting_option_id field when targeting_type is `TARGETING_TYPE_USER_REWARDED_CONTENT`.',
        ),
      ),
      userRewardedContent: v.pipe(
        v.picklist([
          'USER_REWARDED_CONTENT_UNSPECIFIED',
          'USER_REWARDED_CONTENT_USER_REWARDED',
          'USER_REWARDED_CONTENT_NOT_USER_REWARDED',
        ]),
        v.description('Output only. User rewarded content status for video ads.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'User rewarded content targeting option details. This will be populated in the user_rewarded_content_details field when targeting_type is `TARGETING_TYPE_USER_REWARDED_CONTENT`.',
  ),
)

export type UserRewardedContentAssignedTargetingOptionDetails = v.InferOutput<
  typeof UserRewardedContentAssignedTargetingOptionDetailsSchema
>

export const VideoPlayerSizeAssignedTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      videoPlayerSize: v.pipe(
        v.picklist([
          'VIDEO_PLAYER_SIZE_UNSPECIFIED',
          'VIDEO_PLAYER_SIZE_SMALL',
          'VIDEO_PLAYER_SIZE_LARGE',
          'VIDEO_PLAYER_SIZE_HD',
          'VIDEO_PLAYER_SIZE_UNKNOWN',
        ]),
        v.description('The video player size. Output only in v1. Required in v2.'),
      ),
    }),
  ),
  v.description(
    'Video player size targeting option details. This will be populated in the video_player_size_details field when targeting_type is `TARGETING_TYPE_VIDEO_PLAYER_SIZE`. Explicitly targeting all options is not supported. Remove all video player size targeting options to achieve this effect.',
  ),
)

export type VideoPlayerSizeAssignedTargetingOptionDetails = v.InferOutput<
  typeof VideoPlayerSizeAssignedTargetingOptionDetailsSchema
>

export const ViewabilityAssignedTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      viewability: v.pipe(
        v.picklist([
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
        ]),
        v.description('The predicted viewability percentage. Output only in v1. Required in v2.'),
      ),
    }),
  ),
  v.description(
    'Assigned viewability targeting option details. This will be populated in the viewability_details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_VIEWABILITY`.',
  ),
)

export type ViewabilityAssignedTargetingOptionDetails = v.InferOutput<
  typeof ViewabilityAssignedTargetingOptionDetailsSchema
>

export const YoutubeChannelAssignedTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      channelId: v.pipe(
        v.string(),
        v.description('The YouTube uploader channel id or the channel code of a YouTube channel.'),
      ),
      negative: v.pipe(
        v.boolean(),
        v.description('Indicates if this option is being negatively targeted.'),
      ),
    }),
  ),
  v.description(
    'Details for YouTube channel assigned targeting option. This will be populated in the youtube_channel_details field when targeting_type is `TARGETING_TYPE_YOUTUBE_CHANNEL`.',
  ),
)

export type YoutubeChannelAssignedTargetingOptionDetails = v.InferOutput<
  typeof YoutubeChannelAssignedTargetingOptionDetailsSchema
>

export const YoutubeVideoAssignedTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      negative: v.pipe(
        v.boolean(),
        v.description('Indicates if this option is being negatively targeted.'),
      ),
      videoId: v.pipe(
        v.string(),
        v.description('YouTube video id as it appears on the YouTube watch page.'),
      ),
    }),
  ),
  v.description(
    'Details for YouTube video assigned targeting option. This will be populated in the youtube_video_details field when targeting_type is `TARGETING_TYPE_YOUTUBE_VIDEO`.',
  ),
)

export type YoutubeVideoAssignedTargetingOptionDetails = v.InferOutput<
  typeof YoutubeVideoAssignedTargetingOptionDetailsSchema
>

export const AssignedTargetingOptionSchema = v.pipe(
  v.partial(
    v.object({
      ageRangeDetails: v.pipe(
        AgeRangeAssignedTargetingOptionDetailsSchema,
        v.description(
          'Age range details. This field will be populated when the targeting_type is `TARGETING_TYPE_AGE_RANGE`.',
        ),
      ),
      appCategoryDetails: v.pipe(
        AppCategoryAssignedTargetingOptionDetailsSchema,
        v.description(
          'App category details. This field will be populated when the targeting_type is `TARGETING_TYPE_APP_CATEGORY`.',
        ),
      ),
      appDetails: v.pipe(
        AppAssignedTargetingOptionDetailsSchema,
        v.description(
          'App details. This field will be populated when the targeting_type is `TARGETING_TYPE_APP`.',
        ),
      ),
      assignedTargetingOptionId: v.pipe(
        v.string(),
        v.description(
          'Output only. The unique ID of the assigned targeting option. The ID is only unique within a given resource and targeting type. It may be reused in other contexts.',
        ),
        v.metadata({ readOnly: true }),
      ),
      assignedTargetingOptionIdAlias: v.pipe(
        v.string(),
        v.description(
          'Output only. An alias for the assigned_targeting_option_id. This value can be used in place of `assignedTargetingOptionId` when retrieving or deleting existing targeting. This field will only be supported for all assigned targeting options of the following targeting types: * `TARGETING_TYPE_AGE_RANGE` * `TARGETING_TYPE_DEVICE_TYPE` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_ENVIRONMENT` * `TARGETING_TYPE_EXCHANGE` * `TARGETING_TYPE_GENDER` * `TARGETING_TYPE_HOUSEHOLD_INCOME` * `TARGETING_TYPE_NATIVE_CONTENT_POSITION` * `TARGETING_TYPE_OMID` * `TARGETING_TYPE_PARENTAL_STATUS` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION` * `TARGETING_TYPE_VIDEO_PLAYER_SIZE` * `TARGETING_TYPE_VIEWABILITY` This field is also supported for line item assigned targeting options of the following targeting types: * `TARGETING_TYPE_CONTENT_INSTREAM_POSITION` * `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION`',
        ),
        v.metadata({ readOnly: true }),
      ),
      audienceGroupDetails: v.pipe(
        AudienceGroupAssignedTargetingOptionDetailsSchema,
        v.description(
          'Audience targeting details. This field will be populated when the targeting_type is `TARGETING_TYPE_AUDIENCE_GROUP`. You can only target one audience group option per resource.',
        ),
      ),
      audioContentTypeDetails: v.pipe(
        AudioContentTypeAssignedTargetingOptionDetailsSchema,
        v.description(
          'Audio content type details. This field will be populated when the targeting_type is `TARGETING_TYPE_AUDIO_CONTENT_TYPE`.',
        ),
      ),
      authorizedSellerStatusDetails: v.pipe(
        AuthorizedSellerStatusAssignedTargetingOptionDetailsSchema,
        v.description(
          "Authorized seller status details. This field will be populated when the targeting_type is `TARGETING_TYPE_AUTHORIZED_SELLER_STATUS`. You can only target one authorized seller status option per resource. If a resource doesn't have an authorized seller status option, all authorized sellers indicated as DIRECT or RESELLER in the ads.txt file are targeted by default.",
        ),
      ),
      browserDetails: v.pipe(
        BrowserAssignedTargetingOptionDetailsSchema,
        v.description(
          'Browser details. This field will be populated when the targeting_type is `TARGETING_TYPE_BROWSER`.',
        ),
      ),
      businessChainDetails: v.pipe(
        BusinessChainAssignedTargetingOptionDetailsSchema,
        v.description(
          'Business chain details. This field will be populated when the targeting_type is `TARGETING_TYPE_BUSINESS_CHAIN`.',
        ),
      ),
      carrierAndIspDetails: v.pipe(
        CarrierAndIspAssignedTargetingOptionDetailsSchema,
        v.description(
          'Carrier and ISP details. This field will be populated when the targeting_type is `TARGETING_TYPE_CARRIER_AND_ISP`.',
        ),
      ),
      categoryDetails: v.pipe(
        CategoryAssignedTargetingOptionDetailsSchema,
        v.description(
          'Category details. This field will be populated when the targeting_type is `TARGETING_TYPE_CATEGORY`. Targeting a category will also target its subcategories. If a category is excluded from targeting and a subcategory is included, the exclusion will take precedence.',
        ),
      ),
      channelDetails: v.pipe(
        ChannelAssignedTargetingOptionDetailsSchema,
        v.description(
          'Channel details. This field will be populated when the targeting_type is `TARGETING_TYPE_CHANNEL`.',
        ),
      ),
      contentDurationDetails: v.pipe(
        ContentDurationAssignedTargetingOptionDetailsSchema,
        v.description(
          'Content duration details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_DURATION`.',
        ),
      ),
      contentGenreDetails: v.pipe(
        ContentGenreAssignedTargetingOptionDetailsSchema,
        v.description(
          'Content genre details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_GENRE`.',
        ),
      ),
      contentInstreamPositionDetails: v.pipe(
        ContentInstreamPositionAssignedTargetingOptionDetailsSchema,
        v.description(
          'Content instream position details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_INSTREAM_POSITION`.',
        ),
      ),
      contentOutstreamPositionDetails: v.pipe(
        ContentOutstreamPositionAssignedTargetingOptionDetailsSchema,
        v.description(
          'Content outstream position details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION`.',
        ),
      ),
      contentStreamTypeDetails: v.pipe(
        ContentStreamTypeAssignedTargetingOptionDetailsSchema,
        v.description(
          'Content duration details. This field will be populated when the TargetingType is `TARGETING_TYPE_CONTENT_STREAM_TYPE`.',
        ),
      ),
      dayAndTimeDetails: v.pipe(
        DayAndTimeAssignedTargetingOptionDetailsSchema,
        v.description(
          'Day and time details. This field will be populated when the targeting_type is `TARGETING_TYPE_DAY_AND_TIME`.',
        ),
      ),
      deviceMakeModelDetails: v.pipe(
        DeviceMakeModelAssignedTargetingOptionDetailsSchema,
        v.description(
          'Device make and model details. This field will be populated when the targeting_type is `TARGETING_TYPE_DEVICE_MAKE_MODEL`.',
        ),
      ),
      deviceTypeDetails: v.pipe(
        DeviceTypeAssignedTargetingOptionDetailsSchema,
        v.description(
          'Device Type details. This field will be populated when the targeting_type is `TARGETING_TYPE_DEVICE_TYPE`.',
        ),
      ),
      digitalContentLabelExclusionDetails: v.pipe(
        DigitalContentLabelAssignedTargetingOptionDetailsSchema,
        v.description(
          "Digital content label details. This field will be populated when the targeting_type is `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION`. Digital content labels are targeting exclusions. Advertiser level digital content label exclusions, if set, are always applied in serving (even though they aren't visible in resource settings). Resource settings can exclude content labels in addition to advertiser exclusions, but can't override them. A line item won't serve if all the digital content labels are excluded.",
        ),
      ),
      environmentDetails: v.pipe(
        EnvironmentAssignedTargetingOptionDetailsSchema,
        v.description(
          'Environment details. This field will be populated when the targeting_type is `TARGETING_TYPE_ENVIRONMENT`.',
        ),
      ),
      exchangeDetails: v.pipe(
        ExchangeAssignedTargetingOptionDetailsSchema,
        v.description(
          'Exchange details. This field will be populated when the targeting_type is `TARGETING_TYPE_EXCHANGE`.',
        ),
      ),
      genderDetails: v.pipe(
        GenderAssignedTargetingOptionDetailsSchema,
        v.description(
          'Gender details. This field will be populated when the targeting_type is `TARGETING_TYPE_GENDER`.',
        ),
      ),
      geoRegionDetails: v.pipe(
        GeoRegionAssignedTargetingOptionDetailsSchema,
        v.description(
          'Geographic region details. This field will be populated when the targeting_type is `TARGETING_TYPE_GEO_REGION`.',
        ),
      ),
      householdIncomeDetails: v.pipe(
        HouseholdIncomeAssignedTargetingOptionDetailsSchema,
        v.description(
          'Household income details. This field will be populated when the targeting_type is `TARGETING_TYPE_HOUSEHOLD_INCOME`.',
        ),
      ),
      inheritance: v.pipe(
        v.picklist([
          'INHERITANCE_UNSPECIFIED',
          'NOT_INHERITED',
          'INHERITED_FROM_PARTNER',
          'INHERITED_FROM_ADVERTISER',
        ]),
        v.description('Output only. The inheritance status of the assigned targeting option.'),
        v.metadata({ readOnly: true }),
      ),
      inventorySourceDetails: v.pipe(
        InventorySourceAssignedTargetingOptionDetailsSchema,
        v.description(
          'Inventory source details. This field will be populated when the targeting_type is `TARGETING_TYPE_INVENTORY_SOURCE`.',
        ),
      ),
      inventorySourceGroupDetails: v.pipe(
        InventorySourceGroupAssignedTargetingOptionDetailsSchema,
        v.description(
          'Inventory source group details. This field will be populated when the targeting_type is `TARGETING_TYPE_INVENTORY_SOURCE_GROUP`.',
        ),
      ),
      keywordDetails: v.pipe(
        KeywordAssignedTargetingOptionDetailsSchema,
        v.description(
          'Keyword details. This field will be populated when the targeting_type is `TARGETING_TYPE_KEYWORD`. A maximum of 5000 direct negative keywords can be assigned to a resource. No limit on number of positive keywords that can be assigned.',
        ),
      ),
      languageDetails: v.pipe(
        LanguageAssignedTargetingOptionDetailsSchema,
        v.description(
          'Language details. This field will be populated when the targeting_type is `TARGETING_TYPE_LANGUAGE`.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. The resource name for this assigned targeting option.'),
        v.metadata({ readOnly: true }),
      ),
      nativeContentPositionDetails: v.pipe(
        NativeContentPositionAssignedTargetingOptionDetailsSchema,
        v.description(
          'Native content position details. This field will be populated when the targeting_type is `TARGETING_TYPE_NATIVE_CONTENT_POSITION`.',
        ),
      ),
      negativeKeywordListDetails: v.pipe(
        NegativeKeywordListAssignedTargetingOptionDetailsSchema,
        v.description(
          'Keyword details. This field will be populated when the targeting_type is `TARGETING_TYPE_NEGATIVE_KEYWORD_LIST`. A maximum of 4 negative keyword lists can be assigned to a resource.',
        ),
      ),
      omidDetails: v.pipe(
        OmidAssignedTargetingOptionDetailsSchema,
        v.description(
          'Open Measurement enabled inventory details. This field will be populated when the targeting_type is `TARGETING_TYPE_OMID`.',
        ),
      ),
      onScreenPositionDetails: v.pipe(
        OnScreenPositionAssignedTargetingOptionDetailsSchema,
        v.description(
          'On screen position details. This field will be populated when the targeting_type is `TARGETING_TYPE_ON_SCREEN_POSITION`.',
        ),
      ),
      operatingSystemDetails: v.pipe(
        OperatingSystemAssignedTargetingOptionDetailsSchema,
        v.description(
          'Operating system details. This field will be populated when the targeting_type is `TARGETING_TYPE_OPERATING_SYSTEM`.',
        ),
      ),
      parentalStatusDetails: v.pipe(
        ParentalStatusAssignedTargetingOptionDetailsSchema,
        v.description(
          'Parental status details. This field will be populated when the targeting_type is `TARGETING_TYPE_PARENTAL_STATUS`.',
        ),
      ),
      poiDetails: v.pipe(
        PoiAssignedTargetingOptionDetailsSchema,
        v.description(
          'POI details. This field will be populated when the targeting_type is `TARGETING_TYPE_POI`.',
        ),
      ),
      proximityLocationListDetails: v.pipe(
        ProximityLocationListAssignedTargetingOptionDetailsSchema,
        v.description(
          'Proximity location list details. This field will be populated when the targeting_type is `TARGETING_TYPE_PROXIMITY_LOCATION_LIST`.',
        ),
      ),
      regionalLocationListDetails: v.pipe(
        RegionalLocationListAssignedTargetingOptionDetailsSchema,
        v.description(
          'Regional location list details. This field will be populated when the targeting_type is `TARGETING_TYPE_REGIONAL_LOCATION_LIST`.',
        ),
      ),
      sensitiveCategoryExclusionDetails: v.pipe(
        SensitiveCategoryAssignedTargetingOptionDetailsSchema,
        v.description(
          "Sensitive category details. This field will be populated when the targeting_type is `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION`. Sensitive categories are targeting exclusions. Advertiser level sensitive category exclusions, if set, are always applied in serving (even though they aren't visible in resource settings). Resource settings can exclude sensitive categories in addition to advertiser exclusions, but can't override them.",
        ),
      ),
      sessionPositionDetails: v.pipe(
        SessionPositionAssignedTargetingOptionDetailsSchema,
        v.description(
          'Session position details. This field will be populated when the targeting_type is `TARGETING_TYPE_SESSION_POSITION`.',
        ),
      ),
      subExchangeDetails: v.pipe(
        SubExchangeAssignedTargetingOptionDetailsSchema,
        v.description(
          'Sub-exchange details. This field will be populated when the targeting_type is `TARGETING_TYPE_SUB_EXCHANGE`.',
        ),
      ),
      targetingType: v.pipe(
        v.picklist([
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
        v.description('Output only. Identifies the type of this assigned targeting option.'),
        v.metadata({ readOnly: true }),
      ),
      thirdPartyVerifierDetails: v.pipe(
        ThirdPartyVerifierAssignedTargetingOptionDetailsSchema,
        v.description(
          'Third party verification details. This field will be populated when the targeting_type is `TARGETING_TYPE_THIRD_PARTY_VERIFIER`.',
        ),
      ),
      urlDetails: v.pipe(
        UrlAssignedTargetingOptionDetailsSchema,
        v.description(
          'URL details. This field will be populated when the targeting_type is `TARGETING_TYPE_URL`.',
        ),
      ),
      userRewardedContentDetails: v.pipe(
        UserRewardedContentAssignedTargetingOptionDetailsSchema,
        v.description(
          'User rewarded content details. This field will be populated when the targeting_type is `TARGETING_TYPE_USER_REWARDED_CONTENT`.',
        ),
      ),
      videoPlayerSizeDetails: v.pipe(
        VideoPlayerSizeAssignedTargetingOptionDetailsSchema,
        v.description(
          'Video player size details. This field will be populated when the targeting_type is `TARGETING_TYPE_VIDEO_PLAYER_SIZE`.',
        ),
      ),
      viewabilityDetails: v.pipe(
        ViewabilityAssignedTargetingOptionDetailsSchema,
        v.description(
          'Viewability details. This field will be populated when the targeting_type is `TARGETING_TYPE_VIEWABILITY`. You can only target one viewability option per resource.',
        ),
      ),
      youtubeChannelDetails: v.pipe(
        YoutubeChannelAssignedTargetingOptionDetailsSchema,
        v.description(
          'YouTube channel details. This field will be populated when the targeting_type is `TARGETING_TYPE_YOUTUBE_CHANNEL`.',
        ),
      ),
      youtubeVideoDetails: v.pipe(
        YoutubeVideoAssignedTargetingOptionDetailsSchema,
        v.description(
          'YouTube video details. This field will be populated when the targeting_type is `TARGETING_TYPE_YOUTUBE_VIDEO`.',
        ),
      ),
    }),
  ),
  v.description(
    'A single assigned targeting option, which defines the state of a targeting option for an entity with targeting settings.',
  ),
)

export type AssignedTargetingOption = v.InferOutput<typeof AssignedTargetingOptionSchema>

export const AssignedUserRoleSchema = v.pipe(
  v.partial(
    v.object({
      advertiserId: v.pipe(
        v.string(),
        v.description('The ID of the advertiser that the assigend user role applies to.'),
      ),
      assignedUserRoleId: v.pipe(
        v.string(),
        v.description('Output only. The ID of the assigned user role.'),
        v.metadata({ readOnly: true }),
      ),
      partnerId: v.pipe(
        v.string(),
        v.description('The ID of the partner that the assigned user role applies to.'),
      ),
      userRole: v.pipe(
        v.picklist([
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
        ]),
        v.description('Required. The user role to assign to a user for the entity.'),
      ),
    }),
  ),
  v.description(
    "A single assigned user role, which defines a user's authorized interaction with a specified partner or advertiser.",
  ),
)

export type AssignedUserRole = v.InferOutput<typeof AssignedUserRoleSchema>

export const YoutubeVideoDetailsSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The YouTube video ID which can be searched on YouTube webpage.'),
      ),
      unavailableReason: v.pipe(
        v.picklist([
          'VIDEO_UNAVAILABLE_REASON_UNSPECIFIED',
          'VIDEO_UNAVAILABLE_REASON_PRIVATE',
          'VIDEO_UNAVAILABLE_REASON_DELETED',
        ]),
        v.description('The reason why the video data is not available.'),
      ),
    }),
  ),
  v.description('Details of a YouTube video.'),
)

export type YoutubeVideoDetails = v.InferOutput<typeof YoutubeVideoDetailsSchema>

export const AudioAdSchema = v.pipe(
  v.partial(
    v.object({
      displayUrl: v.pipe(
        v.string(),
        v.description('The webpage address that appears with the ad.'),
      ),
      finalUrl: v.pipe(
        v.string(),
        v.description('The URL address of the webpage that people reach after they click the ad.'),
      ),
      trackingUrl: v.pipe(
        v.string(),
        v.description('The URL address loaded in the background for tracking purposes.'),
      ),
      video: v.pipe(YoutubeVideoDetailsSchema, v.description('The YouTube video of the ad.')),
    }),
  ),
  v.description('Details for an audio ad.'),
)

export type AudioAd = v.InferOutput<typeof AudioAdSchema>

export const AudioContentTypeTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      audioContentType: v.pipe(
        v.picklist([
          'AUDIO_CONTENT_TYPE_UNSPECIFIED',
          'AUDIO_CONTENT_TYPE_UNKNOWN',
          'AUDIO_CONTENT_TYPE_MUSIC',
          'AUDIO_CONTENT_TYPE_BROADCAST',
          'AUDIO_CONTENT_TYPE_PODCAST',
        ]),
        v.description('Output only. The audio content type.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Represents a targetable audio content type. This will be populated in the audio_content_type_details field when targeting_type is `TARGETING_TYPE_AUDIO_CONTENT_TYPE`.',
  ),
)

export type AudioContentTypeTargetingOptionDetails = v.InferOutput<
  typeof AudioContentTypeTargetingOptionDetailsSchema
>

export const AudioVideoOffsetSchema = v.pipe(
  v.partial(
    v.object({
      percentage: v.pipe(
        v.string(),
        v.description('The offset in percentage of the audio or video duration.'),
      ),
      seconds: v.pipe(
        v.string(),
        v.description('The offset in seconds from the start of the audio or video.'),
      ),
    }),
  ),
  v.description('The length an audio or a video has been played.'),
)

export type AudioVideoOffset = v.InferOutput<typeof AudioVideoOffsetSchema>

export const AuditAdvertiserResponseSchema = v.pipe(
  v.partial(
    v.object({
      adGroupCriteriaCount: v.pipe(
        v.string(),
        v.description(
          'The number of individual targeting options from the following targeting types that are assigned to a line item under this advertiser. These individual targeting options count towards the limit of 4500000 ad group targeting options per advertiser. Qualifying Targeting types: * Channels, URLs, apps, and collections * Demographic * Google Audiences, including Affinity, Custom Affinity, and In-market audiences * Inventory source * Keyword * Mobile app category * User lists * Video targeting * Viewability',
        ),
      ),
      campaignCriteriaCount: v.pipe(
        v.string(),
        v.description(
          'The number of individual targeting options from the following targeting types that are assigned to a line item under this advertiser. These individual targeting options count towards the limit of 900000 campaign targeting options per advertiser. Qualifying Targeting types: * Position * Browser * Connection speed * Day and time * Device and operating system * Digital content label * Sensitive categories * Environment * Geography, including business chains and proximity * ISP * Language * Third-party verification',
        ),
      ),
      channelsCount: v.pipe(
        v.string(),
        v.description(
          'The number of channels created under this advertiser. These channels count towards the limit of 1000 channels per advertiser.',
        ),
      ),
      negativeKeywordListsCount: v.pipe(
        v.string(),
        v.description(
          'The number of negative keyword lists created under this advertiser. These negative keyword lists count towards the limit of 20 negative keyword lists per advertiser.',
        ),
      ),
      negativelyTargetedChannelsCount: v.pipe(
        v.string(),
        v.description(
          'The number of negatively targeted channels created under this advertiser. These negatively targeted channels count towards the limit of 5 negatively targeted channels per advertiser.',
        ),
      ),
      usedCampaignsCount: v.pipe(
        v.string(),
        v.description(
          'The number of ACTIVE and PAUSED campaigns under this advertiser. These campaigns count towards the limit of 9999 campaigns per advertiser.',
        ),
      ),
      usedInsertionOrdersCount: v.pipe(
        v.string(),
        v.description(
          'The number of ACTIVE, PAUSED and DRAFT insertion orders under this advertiser. These insertion orders count towards the limit of 9999 insertion orders per advertiser.',
        ),
      ),
      usedLineItemsCount: v.pipe(
        v.string(),
        v.description(
          'The number of ACTIVE, PAUSED, and DRAFT line items under this advertiser. These line items count towards the limit of 9999 line items per advertiser.',
        ),
      ),
    }),
  ),
  v.description('Response message for AdvertiserService.AuditAdvertiser.'),
)

export type AuditAdvertiserResponse = v.InferOutput<typeof AuditAdvertiserResponseSchema>

export const AuthorizedSellerStatusTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      authorizedSellerStatus: v.pipe(
        v.picklist([
          'AUTHORIZED_SELLER_STATUS_UNSPECIFIED',
          'AUTHORIZED_SELLER_STATUS_AUTHORIZED_DIRECT_SELLERS_ONLY',
          'AUTHORIZED_SELLER_STATUS_AUTHORIZED_AND_NON_PARTICIPATING_PUBLISHERS',
        ]),
        v.description('Output only. The authorized seller status.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Represents a targetable authorized seller status. This will be populated in the authorized_seller_status_details field when targeting_type is `TARGETING_TYPE_AUTHORIZED_SELLER_STATUS`.',
  ),
)

export type AuthorizedSellerStatusTargetingOptionDetails = v.InferOutput<
  typeof AuthorizedSellerStatusTargetingOptionDetailsSchema
>

export const FixedBidStrategySchema = v.pipe(
  v.partial(
    v.object({
      bidAmountMicros: v.pipe(
        v.string(),
        v.description(
          "The fixed bid amount, in micros of the advertiser's currency. For insertion order entity, bid_amount_micros should be set as 0. For line item entity, bid_amount_micros must be greater than or equal to billable unit of the given currency and smaller than or equal to the upper limit 1000000000. For example, 1500000 represents 1.5 standard units of the currency.",
        ),
      ),
    }),
  ),
  v.description('A strategy that uses a fixed bidding price.'),
)

export type FixedBidStrategy = v.InferOutput<typeof FixedBidStrategySchema>

export const MaximizeSpendBidStrategySchema = v.pipe(
  v.partial(
    v.object({
      customBiddingAlgorithmId: v.pipe(
        v.string(),
        v.description(
          'The ID of the Custom Bidding Algorithm used by this strategy. Only applicable when performance_goal_type is set to `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CUSTOM_ALGO`.',
        ),
      ),
      maxAverageCpmBidAmountMicros: v.pipe(
        v.string(),
        v.description(
          "The maximum average CPM that may be bid, in micros of the advertiser's currency. Must be greater than or equal to a billable unit of the given currency. For example, 1500000 represents 1.5 standard units of the currency.",
        ),
      ),
      performanceGoalType: v.pipe(
        v.picklist([
          'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_UNSPECIFIED',
          'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPA',
          'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPC',
          'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_VIEWABLE_CPM',
          'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CUSTOM_ALGO',
          'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CIVA',
          'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_IVO_TEN',
          'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_AV_VIEWED',
        ]),
        v.description(
          'Required. The type of the performance goal that the bidding strategy tries to minimize while spending the full budget. `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_VIEWABLE_CPM` is not supported for this strategy.',
        ),
      ),
      raiseBidForDeals: v.pipe(
        v.boolean(),
        v.description('Whether the strategy takes deal floor prices into account.'),
      ),
    }),
  ),
  v.description(
    'A strategy that automatically adjusts the bid to optimize a specified performance goal while spending the full budget.',
  ),
)

export type MaximizeSpendBidStrategy = v.InferOutput<typeof MaximizeSpendBidStrategySchema>

export const PerformanceGoalBidStrategySchema = v.pipe(
  v.partial(
    v.object({
      customBiddingAlgorithmId: v.pipe(
        v.string(),
        v.description(
          'The ID of the Custom Bidding Algorithm used by this strategy. Only applicable when performance_goal_type is set to `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CUSTOM_ALGO`.',
        ),
      ),
      maxAverageCpmBidAmountMicros: v.pipe(
        v.string(),
        v.description(
          "The maximum average CPM that may be bid, in micros of the advertiser's currency. Must be greater than or equal to a billable unit of the given currency. Not applicable when performance_goal_type is set to `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_VIEWABLE_CPM`. For example, 1500000 represents 1.5 standard units of the currency.",
        ),
      ),
      performanceGoalAmountMicros: v.pipe(
        v.string(),
        v.description(
          "Required. The performance goal the bidding strategy will attempt to meet or beat, in micros of the advertiser's currency or in micro of the ROAS (Return On Advertising Spend) value which is also based on advertiser's currency. Must be greater than or equal to a billable unit of the given currency and smaller or equal to upper bounds. Each performance_goal_type has its upper bound: * when performance_goal_type is `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPA`, upper bound is 10000.00 USD. * when performance_goal_type is `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPC`, upper bound is 1000.00 USD. * when performance_goal_type is `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_VIEWABLE_CPM`, upper bound is 1000.00 USD. * when performance_goal_type is `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CUSTOM_ALGO`, upper bound is 1000.00 and lower bound is 0.01. Example: If set to `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_VIEWABLE_CPM`, the bid price will be based on the probability that each available impression will be viewable. For example, if viewable CPM target is $2 and an impression is 40% likely to be viewable, the bid price will be $0.80 CPM (40% of $2). For example, 1500000 represents 1.5 standard units of the currency or ROAS value.",
        ),
      ),
      performanceGoalType: v.pipe(
        v.picklist([
          'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_UNSPECIFIED',
          'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPA',
          'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPC',
          'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_VIEWABLE_CPM',
          'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CUSTOM_ALGO',
          'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CIVA',
          'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_IVO_TEN',
          'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_AV_VIEWED',
        ]),
        v.description(
          'Required. The type of the performance goal that the bidding strategy will try to meet or beat. For line item level usage, the value must be one of: * `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPA` * `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPC` * `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_VIEWABLE_CPM` * `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CUSTOM_ALGO`.',
        ),
      ),
    }),
  ),
  v.description(
    'A strategy that automatically adjusts the bid to meet or beat a specified performance goal.',
  ),
)

export type PerformanceGoalBidStrategy = v.InferOutput<typeof PerformanceGoalBidStrategySchema>

export const BiddingStrategySchema = v.pipe(
  v.partial(
    v.object({
      fixedBid: v.pipe(
        FixedBidStrategySchema,
        v.description('A strategy that uses a fixed bid price.'),
      ),
      maximizeSpendAutoBid: v.pipe(
        MaximizeSpendBidStrategySchema,
        v.description(
          'A strategy that automatically adjusts the bid to optimize to your performance goal while spending the full budget. At insertion order level, the markup_type of line items cannot be set to `PARTNER_REVENUE_MODEL_MARKUP_TYPE_CPM`. In addition, when performance_goal_type is one of: * `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPA` * `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPC` * `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_AV_VIEWED` , the line_item_type of the insertion order line items must be either: * `LINE_ITEM_TYPE_DISPLAY_DEFAULT` * `LINE_ITEM_TYPE_VIDEO_DEFAULT` , and when performance_goal_type is either: * `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CIVA` * `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_IVO_TEN` the line_item_type of the insertion order line items must be `LINE_ITEM_TYPE_VIDEO_DEFAULT`.',
        ),
      ),
      performanceGoalAutoBid: v.pipe(
        PerformanceGoalBidStrategySchema,
        v.description(
          'A strategy that automatically adjusts the bid to meet or beat a specified performance goal. It is to be used only for a line item entity.',
        ),
      ),
    }),
  ),
  v.description('Settings that control the bid strategy. Bid strategy determines the bid price.'),
)

export type BiddingStrategy = v.InferOutput<typeof BiddingStrategySchema>

export const BrowserTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description('Output only. The display name of the browser.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Represents a targetable browser. This will be populated in the browser_details field when targeting_type is `TARGETING_TYPE_BROWSER`.',
  ),
)

export type BrowserTargetingOptionDetails = v.InferOutput<
  typeof BrowserTargetingOptionDetailsSchema
>

export const PrismaCpeCodeSchema = v.pipe(
  v.partial(
    v.object({
      prismaClientCode: v.pipe(v.string(), v.description('The Prisma client code.')),
      prismaEstimateCode: v.pipe(v.string(), v.description('The Prisma estimate code.')),
      prismaProductCode: v.pipe(v.string(), v.description('The Prisma product code.')),
    }),
  ),
  v.description(
    'Google Payments Center supports searching and filtering on the component fields of this code.',
  ),
)

export type PrismaCpeCode = v.InferOutput<typeof PrismaCpeCodeSchema>

export const BudgetSummarySchema = v.pipe(
  v.partial(
    v.object({
      externalBudgetId: v.pipe(
        v.string(),
        v.description(
          'Corresponds to the external_budget_id of a campaign budget. If the value is not set in the campaign budget, this field will be empty.',
        ),
      ),
      preTaxAmountMicros: v.pipe(
        v.string(),
        v.description(
          "The sum of charges made under this budget before taxes, in micros of the invoice's currency. For example, if currency_code is `USD`, then 1000000 represents one US dollar.",
        ),
      ),
      prismaCpeCode: v.pipe(
        PrismaCpeCodeSchema,
        v.description(
          'Relevant client, product, and estimate codes from the Mediaocean Prisma tool. Only applicable for campaign budgets with an external_budget_source of EXTERNAL_BUDGET_SOURCE_MEDIA_OCEAN.',
        ),
      ),
      taxAmountMicros: v.pipe(
        v.string(),
        v.description(
          "The amount of tax applied to charges under this budget, in micros of the invoice's currency. For example, if currency_code is `USD`, then 1000000 represents one US dollar.",
        ),
      ),
      totalAmountMicros: v.pipe(
        v.string(),
        v.description(
          "The total sum of charges made under this budget, including tax, in micros of the invoice's currency. For example, if currency_code is `USD`, then 1000000 represents one US dollar.",
        ),
      ),
    }),
  ),
  v.description('Summarized information of an individual campaign budget.'),
)

export type BudgetSummary = v.InferOutput<typeof BudgetSummarySchema>

export const CreateAssignedTargetingOptionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      assignedTargetingOptions: v.pipe(
        v.array(AssignedTargetingOptionSchema),
        v.description('Required. The assigned targeting options to create and add.'),
      ),
      targetingType: v.pipe(
        v.picklist([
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
        v.description('Required. Identifies the type of this assigned targeting option.'),
      ),
    }),
  ),
  v.description(
    'A request listing which assigned targeting options of a given targeting type should be created and added.',
  ),
)

export type CreateAssignedTargetingOptionsRequest = v.InferOutput<
  typeof CreateAssignedTargetingOptionsRequestSchema
>

export const DeleteAssignedTargetingOptionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      assignedTargetingOptionIds: v.pipe(
        v.array(v.string()),
        v.description('Required. The assigned targeting option IDs to delete.'),
      ),
      targetingType: v.pipe(
        v.picklist([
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
        v.description('Required. Identifies the type of this assigned targeting option.'),
      ),
    }),
  ),
  v.description(
    'A request listing which assigned targeting options of a given targeting type should be deleted.',
  ),
)

export type DeleteAssignedTargetingOptionsRequest = v.InferOutput<
  typeof DeleteAssignedTargetingOptionsRequestSchema
>

export const BulkEditAdvertiserAssignedTargetingOptionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      createRequests: v.pipe(
        v.array(CreateAssignedTargetingOptionsRequestSchema),
        v.description(
          'The assigned targeting options to create in batch, specified as a list of `CreateAssignedTargetingOptionsRequest`. Supported targeting types: * `TARGETING_TYPE_CHANNEL` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_OMID` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION`',
        ),
      ),
      deleteRequests: v.pipe(
        v.array(DeleteAssignedTargetingOptionsRequestSchema),
        v.description(
          'The assigned targeting options to delete in batch, specified as a list of `DeleteAssignedTargetingOptionsRequest`. Supported targeting types: * `TARGETING_TYPE_CHANNEL` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_OMID` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION`',
        ),
      ),
    }),
  ),
  v.description('Request message for BulkEditAdvertiserAssignedTargetingOptions.'),
)

export type BulkEditAdvertiserAssignedTargetingOptionsRequest = v.InferOutput<
  typeof BulkEditAdvertiserAssignedTargetingOptionsRequestSchema
>

export const BulkEditAdvertiserAssignedTargetingOptionsResponseSchema = v.partial(
  v.object({
    createdAssignedTargetingOptions: v.pipe(
      v.array(AssignedTargetingOptionSchema),
      v.description(
        'The list of assigned targeting options that have been successfully created. This list will be absent if empty.',
      ),
    ),
  }),
)

export type BulkEditAdvertiserAssignedTargetingOptionsResponse = v.InferOutput<
  typeof BulkEditAdvertiserAssignedTargetingOptionsResponseSchema
>

export const BulkEditAssignedInventorySourcesRequestSchema = v.pipe(
  v.partial(
    v.object({
      advertiserId: v.pipe(
        v.string(),
        v.description(
          'The ID of the advertiser that owns the parent inventory source group. The parent partner does not have access to these assigned inventory sources.',
        ),
      ),
      createdAssignedInventorySources: v.pipe(
        v.array(AssignedInventorySourceSchema),
        v.description(
          'The assigned inventory sources to create in bulk, specified as a list of AssignedInventorySources.',
        ),
      ),
      deletedAssignedInventorySources: v.pipe(
        v.array(v.string()),
        v.description(
          'The IDs of the assigned inventory sources to delete in bulk, specified as a list of assigned_inventory_source_ids.',
        ),
      ),
      partnerId: v.pipe(
        v.string(),
        v.description(
          'The ID of the partner that owns the inventory source group. Only this partner has write access to these assigned inventory sources.',
        ),
      ),
    }),
  ),
  v.description('Request message for AssignedInventorySourceService.BulkEdit.'),
)

export type BulkEditAssignedInventorySourcesRequest = v.InferOutput<
  typeof BulkEditAssignedInventorySourcesRequestSchema
>

export const BulkEditAssignedInventorySourcesResponseSchema = v.pipe(
  v.partial(
    v.object({
      assignedInventorySources: v.pipe(
        v.array(AssignedInventorySourceSchema),
        v.description(
          'The list of assigned inventory sources that have been successfully created. This list will be absent if empty.',
        ),
      ),
    }),
  ),
  v.description('Response message for AssignedInventorySourceService.BulkEdit.'),
)

export type BulkEditAssignedInventorySourcesResponse = v.InferOutput<
  typeof BulkEditAssignedInventorySourcesResponseSchema
>

export const BulkEditAssignedLocationsRequestSchema = v.pipe(
  v.partial(
    v.object({
      createdAssignedLocations: v.pipe(
        v.array(AssignedLocationSchema),
        v.description(
          'The assigned locations to create in bulk, specified as a list of AssignedLocations.',
        ),
      ),
      deletedAssignedLocations: v.pipe(
        v.array(v.string()),
        v.description(
          'The IDs of the assigned locations to delete in bulk, specified as a list of assigned_location_ids.',
        ),
      ),
    }),
  ),
  v.description('Request message for AssignedLocationService.BulkEditAssignedLocations.'),
)

export type BulkEditAssignedLocationsRequest = v.InferOutput<
  typeof BulkEditAssignedLocationsRequestSchema
>

export const BulkEditAssignedLocationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      assignedLocations: v.pipe(
        v.array(AssignedLocationSchema),
        v.description(
          'The list of assigned locations that have been successfully created. This list will be absent if empty.',
        ),
      ),
    }),
  ),
  v.description('Response message for AssignedLocationService.BulkEditAssignedLocations.'),
)

export type BulkEditAssignedLocationsResponse = v.InferOutput<
  typeof BulkEditAssignedLocationsResponseSchema
>

export const BulkEditAssignedTargetingOptionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      createRequests: v.pipe(
        v.array(CreateAssignedTargetingOptionsRequestSchema),
        v.description(
          'The assigned targeting options to create in batch, specified as a list of CreateAssignedTargetingOptionsRequest. Supported targeting types include: * `TARGETING_TYPE_AGE_RANGE` * `TARGETING_TYPE_APP` * `TARGETING_TYPE_APP_CATEGORY` * `TARGETING_TYPE_AUDIENCE_GROUP` * `TARGETING_TYPE_AUDIO_CONTENT_TYPE` * `TARGETING_TYPE_AUTHORIZED_SELLER_STATUS` * `TARGETING_TYPE_BROWSER` * `TARGETING_TYPE_BUSINESS_CHAIN` * `TARGETING_TYPE_CARRIER_AND_ISP` * `TARGETING_TYPE_CATEGORY` * `TARGETING_TYPE_CHANNEL` * `TARGETING_TYPE_CONTENT_DURATION` * `TARGETING_TYPE_CONTENT_GENRE` * `TARGETING_TYPE_CONTENT_INSTREAM_POSITION` * `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION` * `TARGETING_TYPE_CONTENT_STREAM_TYPE` * `TARGETING_TYPE_DAY_AND_TIME` * `TARGETING_TYPE_DEVICE_MAKE_MODEL` * `TARGETING_TYPE_DEVICE_TYPE` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_ENVIRONMENT` * `TARGETING_TYPE_EXCHANGE` * `TARGETING_TYPE_GENDER` * `TARGETING_TYPE_GEO_REGION` * `TARGETING_TYPE_HOUSEHOLD_INCOME` * `TARGETING_TYPE_INVENTORY_SOURCE` * `TARGETING_TYPE_INVENTORY_SOURCE_GROUP` * `TARGETING_TYPE_KEYWORD` * `TARGETING_TYPE_LANGUAGE` * `TARGETING_TYPE_NATIVE_CONTENT_POSITION` * `TARGETING_TYPE_NEGATIVE_KEYWORD_LIST` * `TARGETING_TYPE_OMID` * `TARGETING_TYPE_ON_SCREEN_POSITION` * `TARGETING_TYPE_OPERATING_SYSTEM` * `TARGETING_TYPE_PARENTAL_STATUS` * `TARGETING_TYPE_POI` * `TARGETING_TYPE_PROXIMITY_LOCATION_LIST` * `TARGETING_TYPE_REGIONAL_LOCATION_LIST` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION` * `TARGETING_TYPE_SUB_EXCHANGE` * `TARGETING_TYPE_THIRD_PARTY_VERIFIER` * `TARGETING_TYPE_URL` * `TARGETING_TYPE_USER_REWARDED_CONTENT` * `TARGETING_TYPE_VIDEO_PLAYER_SIZE` * `TARGETING_TYPE_VIEWABILITY`',
        ),
      ),
      deleteRequests: v.pipe(
        v.array(DeleteAssignedTargetingOptionsRequestSchema),
        v.description(
          'The assigned targeting options to delete in batch, specified as a list of DeleteAssignedTargetingOptionsRequest. Supported targeting types include: * `TARGETING_TYPE_AGE_RANGE` * `TARGETING_TYPE_APP` * `TARGETING_TYPE_APP_CATEGORY` * `TARGETING_TYPE_AUDIENCE_GROUP` * `TARGETING_TYPE_AUDIO_CONTENT_TYPE` * `TARGETING_TYPE_AUTHORIZED_SELLER_STATUS` * `TARGETING_TYPE_BROWSER` * `TARGETING_TYPE_BUSINESS_CHAIN` * `TARGETING_TYPE_CARRIER_AND_ISP` * `TARGETING_TYPE_CATEGORY` * `TARGETING_TYPE_CHANNEL` * `TARGETING_TYPE_CONTENT_DURATION` * `TARGETING_TYPE_CONTENT_GENRE` * `TARGETING_TYPE_CONTENT_INSTREAM_POSITION` * `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION` * `TARGETING_TYPE_CONTENT_STREAM_TYPE` * `TARGETING_TYPE_DAY_AND_TIME` * `TARGETING_TYPE_DEVICE_MAKE_MODEL` * `TARGETING_TYPE_DEVICE_TYPE` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_ENVIRONMENT` * `TARGETING_TYPE_EXCHANGE` * `TARGETING_TYPE_GENDER` * `TARGETING_TYPE_GEO_REGION` * `TARGETING_TYPE_HOUSEHOLD_INCOME` * `TARGETING_TYPE_INVENTORY_SOURCE` * `TARGETING_TYPE_INVENTORY_SOURCE_GROUP` * `TARGETING_TYPE_KEYWORD` * `TARGETING_TYPE_LANGUAGE` * `TARGETING_TYPE_NATIVE_CONTENT_POSITION` * `TARGETING_TYPE_NEGATIVE_KEYWORD_LIST` * `TARGETING_TYPE_OMID` * `TARGETING_TYPE_ON_SCREEN_POSITION` * `TARGETING_TYPE_OPERATING_SYSTEM` * `TARGETING_TYPE_PARENTAL_STATUS` * `TARGETING_TYPE_POI` * `TARGETING_TYPE_PROXIMITY_LOCATION_LIST` * `TARGETING_TYPE_REGIONAL_LOCATION_LIST` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION` * `TARGETING_TYPE_SUB_EXCHANGE` * `TARGETING_TYPE_THIRD_PARTY_VERIFIER` * `TARGETING_TYPE_URL` * `TARGETING_TYPE_USER_REWARDED_CONTENT` * `TARGETING_TYPE_VIDEO_PLAYER_SIZE` * `TARGETING_TYPE_VIEWABILITY`',
        ),
      ),
      lineItemIds: v.pipe(
        v.array(v.string()),
        v.description('Required. The ID of the line items whose targeting is being updated.'),
      ),
    }),
  ),
  v.description('Request message for BulkEditLineItemsAssignedTargetingOptions.'),
)

export type BulkEditAssignedTargetingOptionsRequest = v.InferOutput<
  typeof BulkEditAssignedTargetingOptionsRequestSchema
>

export const StatusSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The status code, which should be an enum value of google.rpc.Code.'),
      ),
      details: v.pipe(
        v.array(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
        ),
        v.description(
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
        ),
      ),
    }),
  ),
  v.description(
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  ),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const BulkEditAssignedTargetingOptionsResponseSchema = v.partial(
  v.object({
    errors: v.pipe(
      v.array(StatusSchema),
      v.description('The error information for each line item that failed to update.'),
    ),
    failedLineItemIds: v.pipe(
      v.array(v.string()),
      v.description('Output only. The IDs of the line items which failed.'),
      v.metadata({ readOnly: true }),
    ),
    updatedLineItemIds: v.pipe(
      v.array(v.string()),
      v.description('Output only. The IDs of the line items which successfully updated.'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type BulkEditAssignedTargetingOptionsResponse = v.InferOutput<
  typeof BulkEditAssignedTargetingOptionsResponseSchema
>

export const BulkEditAssignedUserRolesRequestSchema = v.pipe(
  v.partial(
    v.object({
      createdAssignedUserRoles: v.pipe(
        v.array(AssignedUserRoleSchema),
        v.description(
          'The assigned user roles to create in batch, specified as a list of AssignedUserRoles.',
        ),
      ),
      deletedAssignedUserRoles: v.pipe(
        v.array(v.string()),
        v.description(
          'The assigned user roles to delete in batch, specified as a list of assigned_user_role_ids. The format of assigned_user_role_id is `entityType-entityid`, for example `partner-123`.',
        ),
      ),
    }),
  ),
  v.description('Request message for BulkEditAssignedUserRoles.'),
)

export type BulkEditAssignedUserRolesRequest = v.InferOutput<
  typeof BulkEditAssignedUserRolesRequestSchema
>

export const BulkEditAssignedUserRolesResponseSchema = v.partial(
  v.object({
    createdAssignedUserRoles: v.pipe(
      v.array(AssignedUserRoleSchema),
      v.description(
        'The list of assigned user roles that have been successfully created. This list will be absent if empty.',
      ),
    ),
  }),
)

export type BulkEditAssignedUserRolesResponse = v.InferOutput<
  typeof BulkEditAssignedUserRolesResponseSchema
>

export const NegativeKeywordSchema = v.pipe(
  v.partial(
    v.object({
      keywordValue: v.pipe(
        v.string(),
        v.description(
          'Required. Immutable. The negatively targeted keyword, for example `car insurance`. Must be UTF-8 encoded with a maximum size of 255 bytes. Maximum number of characters is 80. Maximum number of words is 10. Valid characters are restricted to ASCII characters only. The only URL-escaping permitted is for representing whitespace between words. Leading or trailing whitespace is ignored.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. The resource name of the negative keyword.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A negatively targeted keyword that belongs to a negative keyword list.'),
)

export type NegativeKeyword = v.InferOutput<typeof NegativeKeywordSchema>

export const BulkEditNegativeKeywordsRequestSchema = v.pipe(
  v.partial(
    v.object({
      createdNegativeKeywords: v.pipe(
        v.array(NegativeKeywordSchema),
        v.description(
          'The negative keywords to create in batch, specified as a list of NegativeKeywords.',
        ),
      ),
      deletedNegativeKeywords: v.pipe(
        v.array(v.string()),
        v.description(
          'The negative keywords to delete in batch, specified as a list of keyword_values.',
        ),
      ),
    }),
  ),
  v.description('Request message for NegativeKeywordService.BulkEditNegativeKeywords.'),
)

export type BulkEditNegativeKeywordsRequest = v.InferOutput<
  typeof BulkEditNegativeKeywordsRequestSchema
>

export const BulkEditNegativeKeywordsResponseSchema = v.pipe(
  v.partial(
    v.object({
      negativeKeywords: v.pipe(
        v.array(NegativeKeywordSchema),
        v.description(
          'The list of negative keywords that have been successfully created. This list will be absent if empty.',
        ),
      ),
    }),
  ),
  v.description('Response message for NegativeKeywordService.BulkEditNegativeKeywords.'),
)

export type BulkEditNegativeKeywordsResponse = v.InferOutput<
  typeof BulkEditNegativeKeywordsResponseSchema
>

export const BulkEditPartnerAssignedTargetingOptionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      createRequests: v.pipe(
        v.array(CreateAssignedTargetingOptionsRequestSchema),
        v.description(
          'The assigned targeting options to create in batch, specified as a list of `CreateAssignedTargetingOptionsRequest`. Supported targeting types: * `TARGETING_TYPE_CHANNEL`',
        ),
      ),
      deleteRequests: v.pipe(
        v.array(DeleteAssignedTargetingOptionsRequestSchema),
        v.description(
          'The assigned targeting options to delete in batch, specified as a list of `DeleteAssignedTargetingOptionsRequest`. Supported targeting types: * `TARGETING_TYPE_CHANNEL`',
        ),
      ),
    }),
  ),
  v.description('Request message for BulkEditPartnerAssignedTargetingOptions.'),
)

export type BulkEditPartnerAssignedTargetingOptionsRequest = v.InferOutput<
  typeof BulkEditPartnerAssignedTargetingOptionsRequestSchema
>

export const BulkEditPartnerAssignedTargetingOptionsResponseSchema = v.partial(
  v.object({
    createdAssignedTargetingOptions: v.pipe(
      v.array(AssignedTargetingOptionSchema),
      v.description(
        'The list of assigned targeting options that have been successfully created. This list will be absent if empty.',
      ),
    ),
  }),
)

export type BulkEditPartnerAssignedTargetingOptionsResponse = v.InferOutput<
  typeof BulkEditPartnerAssignedTargetingOptionsResponseSchema
>

export const SiteSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Output only. The resource name of the site.'),
        v.metadata({ readOnly: true }),
      ),
      urlOrAppId: v.pipe(
        v.string(),
        v.description(
          'Required. The app ID or URL of the site. Must be UTF-8 encoded with a maximum length of 240 bytes.',
        ),
      ),
    }),
  ),
  v.description('A single site. Sites are apps or websites belonging to a channel.'),
)

export type Site = v.InferOutput<typeof SiteSchema>

export const BulkEditSitesRequestSchema = v.pipe(
  v.partial(
    v.object({
      advertiserId: v.pipe(
        v.string(),
        v.description('The ID of the advertiser that owns the parent channel.'),
      ),
      createdSites: v.pipe(
        v.array(SiteSchema),
        v.description('The sites to create in batch, specified as a list of Sites.'),
      ),
      deletedSites: v.pipe(
        v.array(v.string()),
        v.description('The sites to delete in batch, specified as a list of site url_or_app_ids.'),
      ),
      partnerId: v.pipe(
        v.string(),
        v.description('The ID of the partner that owns the parent channel.'),
      ),
    }),
  ),
  v.description('Request message for SiteService.BulkEditSites.'),
)

export type BulkEditSitesRequest = v.InferOutput<typeof BulkEditSitesRequestSchema>

export const BulkEditSitesResponseSchema = v.pipe(
  v.partial(
    v.object({
      sites: v.pipe(
        v.array(SiteSchema),
        v.description(
          'The list of sites that have been successfully created. This list will be absent if empty.',
        ),
      ),
    }),
  ),
  v.description('Response message for SiteService.BulkEditSites.'),
)

export type BulkEditSitesResponse = v.InferOutput<typeof BulkEditSitesResponseSchema>

export const YoutubeAdGroupAssignedTargetingOptionSchema = v.pipe(
  v.partial(
    v.object({
      assignedTargetingOption: v.pipe(
        AssignedTargetingOptionSchema,
        v.description('The assigned targeting option resource.'),
      ),
      youtubeAdGroupId: v.pipe(
        v.string(),
        v.description(
          'The ID of the youtube ad group the assigned targeting option is assigned to.',
        ),
      ),
    }),
  ),
  v.description(
    'Wrapper object associating an assigned_targeting_option resource and the youtube ad group it is assigned to.',
  ),
)

export type YoutubeAdGroupAssignedTargetingOption = v.InferOutput<
  typeof YoutubeAdGroupAssignedTargetingOptionSchema
>

export const BulkListAdGroupAssignedTargetingOptionsResponseSchema = v.partial(
  v.object({
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent call to `BulkListAdGroupAssignedTargetingOptions` to fetch the next page of results. This token will be absent if there are no more youtube_ad_group_assigned_targeting_options to return.',
      ),
    ),
    youtubeAdGroupAssignedTargetingOptions: v.pipe(
      v.array(YoutubeAdGroupAssignedTargetingOptionSchema),
      v.description(
        'The list of wrapper objects, each providing an assigned targeting option and the youtube ad group it is assigned to. This list will be absent if empty.',
      ),
    ),
  }),
)

export type BulkListAdGroupAssignedTargetingOptionsResponse = v.InferOutput<
  typeof BulkListAdGroupAssignedTargetingOptionsResponseSchema
>

export const BulkListAdvertiserAssignedTargetingOptionsResponseSchema = v.partial(
  v.object({
    assignedTargetingOptions: v.pipe(
      v.array(AssignedTargetingOptionSchema),
      v.description('The list of assigned targeting options. This list will be absent if empty.'),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent BulkListAdvertiserAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
      ),
    ),
  }),
)

export type BulkListAdvertiserAssignedTargetingOptionsResponse = v.InferOutput<
  typeof BulkListAdvertiserAssignedTargetingOptionsResponseSchema
>

export const LineItemAssignedTargetingOptionSchema = v.pipe(
  v.partial(
    v.object({
      assignedTargetingOption: v.pipe(
        AssignedTargetingOptionSchema,
        v.description('The assigned targeting option resource.'),
      ),
      lineItemId: v.pipe(
        v.string(),
        v.description('The ID of the line item the assigned targeting option is assigned to.'),
      ),
    }),
  ),
  v.description(
    'Wrapper object associating an assigned_targeting_option resource and the line item it is assigned to.',
  ),
)

export type LineItemAssignedTargetingOption = v.InferOutput<
  typeof LineItemAssignedTargetingOptionSchema
>

export const BulkListAssignedTargetingOptionsResponseSchema = v.partial(
  v.object({
    lineItemAssignedTargetingOptions: v.pipe(
      v.array(LineItemAssignedTargetingOptionSchema),
      v.description(
        'The list of wrapper objects, each providing an assigned targeting option and the line item it is assigned to. This list will be absent if empty.',
      ),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent call to `BulkListAssignedTargetingOptions` to fetch the next page of results. This token will be absent if there are no more line_item_assigned_targeting_options to return.',
      ),
    ),
  }),
)

export type BulkListAssignedTargetingOptionsResponse = v.InferOutput<
  typeof BulkListAssignedTargetingOptionsResponseSchema
>

export const BulkListCampaignAssignedTargetingOptionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      assignedTargetingOptions: v.pipe(
        v.array(AssignedTargetingOptionSchema),
        v.description('The list of assigned targeting options. This list will be absent if empty.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent BulkListCampaignAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
        ),
      ),
    }),
  ),
  v.description('Response message for BulkListCampaignAssignedTargetingOptions.'),
)

export type BulkListCampaignAssignedTargetingOptionsResponse = v.InferOutput<
  typeof BulkListCampaignAssignedTargetingOptionsResponseSchema
>

export const BulkListInsertionOrderAssignedTargetingOptionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      assignedTargetingOptions: v.pipe(
        v.array(AssignedTargetingOptionSchema),
        v.description('The list of assigned targeting options. This list will be absent if empty.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent BulkListInsertionOrderAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
        ),
      ),
    }),
  ),
  v.description('Response message for BulkListInsertionOrderAssignedTargetingOptions.'),
)

export type BulkListInsertionOrderAssignedTargetingOptionsResponse = v.InferOutput<
  typeof BulkListInsertionOrderAssignedTargetingOptionsResponseSchema
>

export const LineItemBudgetSchema = v.pipe(
  v.partial(
    v.object({
      budgetAllocationType: v.pipe(
        v.picklist([
          'LINE_ITEM_BUDGET_ALLOCATION_TYPE_UNSPECIFIED',
          'LINE_ITEM_BUDGET_ALLOCATION_TYPE_AUTOMATIC',
          'LINE_ITEM_BUDGET_ALLOCATION_TYPE_FIXED',
          'LINE_ITEM_BUDGET_ALLOCATION_TYPE_UNLIMITED',
        ]),
        v.description(
          'Required. The type of the budget allocation. `LINE_ITEM_BUDGET_ALLOCATION_TYPE_AUTOMATIC` is only applicable when automatic budget allocation is enabled for the parent insertion order.',
        ),
      ),
      budgetUnit: v.pipe(
        v.picklist(['BUDGET_UNIT_UNSPECIFIED', 'BUDGET_UNIT_CURRENCY', 'BUDGET_UNIT_IMPRESSIONS']),
        v.description(
          'Output only. The budget unit specifies whether the budget is currency based or impression based. This value is inherited from the parent insertion order.',
        ),
        v.metadata({ readOnly: true }),
      ),
      maxAmount: v.pipe(
        v.string(),
        v.description(
          "The maximum budget amount the line item will spend. Must be greater than 0. When budget_allocation_type is: * `LINE_ITEM_BUDGET_ALLOCATION_TYPE_AUTOMATIC`, this field is immutable and is set by the system. * `LINE_ITEM_BUDGET_ALLOCATION_TYPE_FIXED`, if budget_unit is: - `BUDGET_UNIT_CURRENCY`, this field represents maximum budget amount to spend, in micros of the advertiser's currency. For example, 1500000 represents 1.5 standard units of the currency. - `BUDGET_UNIT_IMPRESSIONS`, this field represents the maximum number of impressions to serve. * `LINE_ITEM_BUDGET_ALLOCATION_TYPE_UNLIMITED`, this field is not applicable and will be ignored by the system.",
        ),
      ),
    }),
  ),
  v.description('Settings that control how budget is allocated.'),
)

export type LineItemBudget = v.InferOutput<typeof LineItemBudgetSchema>

export const TrackingFloodlightActivityConfigSchema = v.pipe(
  v.partial(
    v.object({
      floodlightActivityId: v.pipe(
        v.string(),
        v.description('Required. The ID of the Floodlight activity.'),
      ),
      postClickLookbackWindowDays: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Required. The number of days after an ad has been clicked in which a conversion may be counted. Must be between 0 and 90 inclusive.',
        ),
      ),
      postViewLookbackWindowDays: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Required. The number of days after an ad has been viewed in which a conversion may be counted. Must be between 0 and 90 inclusive.',
        ),
      ),
    }),
  ),
  v.description('Settings that control the behavior of a single Floodlight activity config.'),
)

export type TrackingFloodlightActivityConfig = v.InferOutput<
  typeof TrackingFloodlightActivityConfigSchema
>

export const ConversionCountingConfigSchema = v.pipe(
  v.partial(
    v.object({
      floodlightActivityConfigs: v.pipe(
        v.array(TrackingFloodlightActivityConfigSchema),
        v.description(
          'The Floodlight activity configs used to track conversions. The number of conversions counted is the sum of all of the conversions counted by all of the Floodlight activity IDs specified in this field.',
        ),
      ),
      postViewCountPercentageMillis: v.pipe(
        v.string(),
        v.description(
          'The percentage of post-view conversions to count, in millis (1/1000 of a percent). Must be between 0 and 100000 inclusive. For example, to track 50% of the post-click conversions, set a value of 50000.',
        ),
      ),
    }),
  ),
  v.description(
    'Settings that control how conversions are counted. All post-click conversions will be counted. A percentage value can be set for post-view conversions counting.',
  ),
)

export type ConversionCountingConfig = v.InferOutput<typeof ConversionCountingConfigSchema>

export const DateSchema = v.pipe(
  v.partial(
    v.object({
      day: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
        ),
      ),
      month: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
        ),
      ),
      year: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  ),
)

export type Date = v.InferOutput<typeof DateSchema>

export const DateRangeSchema = v.pipe(
  v.partial(
    v.object({
      endDate: v.pipe(
        DateSchema,
        v.description(
          'The upper bound of the date range, inclusive. Must specify a positive value for `year`, `month`, and `day`.',
        ),
      ),
      startDate: v.pipe(
        DateSchema,
        v.description(
          'The lower bound of the date range, inclusive. Must specify a positive value for `year`, `month`, and `day`.',
        ),
      ),
    }),
  ),
  v.description('A date range.'),
)

export type DateRange = v.InferOutput<typeof DateRangeSchema>

export const LineItemFlightSchema = v.pipe(
  v.partial(
    v.object({
      dateRange: v.pipe(
        DateRangeSchema,
        v.description(
          "The flight start and end dates of the line item. They are resolved relative to the parent advertiser's time zone. * Required when flight_date_type is `LINE_ITEM_FLIGHT_DATE_TYPE_CUSTOM`. Output only otherwise. * When creating a new flight, both `start_date` and `end_date` must be in the future. * An existing flight with a `start_date` in the past has a mutable `end_date` but an immutable `start_date`. * `end_date` must be the `start_date` or later, both before the year 2037.",
        ),
      ),
      flightDateType: v.pipe(
        v.picklist([
          'LINE_ITEM_FLIGHT_DATE_TYPE_UNSPECIFIED',
          'LINE_ITEM_FLIGHT_DATE_TYPE_INHERITED',
          'LINE_ITEM_FLIGHT_DATE_TYPE_CUSTOM',
        ]),
        v.description("Required. The type of the line item's flight dates."),
      ),
    }),
  ),
  v.description('Settings that control the active duration of a line item.'),
)

export type LineItemFlight = v.InferOutput<typeof LineItemFlightSchema>

export const FrequencyCapSchema = v.pipe(
  v.partial(
    v.object({
      maxImpressions: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The maximum number of times a user may be shown the same ad during this period. Must be greater than 0. Required when unlimited is `false` and max_views is not set.',
        ),
      ),
      maxViews: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The maximum number of times a user may click-through or fully view an ad during this period until it is no longer served to them. Must be greater than 0. Only applicable to YouTube and Partners resources. Required when unlimited is `false` and max_impressions is not set.',
        ),
      ),
      timeUnit: v.pipe(
        v.picklist([
          'TIME_UNIT_UNSPECIFIED',
          'TIME_UNIT_LIFETIME',
          'TIME_UNIT_MONTHS',
          'TIME_UNIT_WEEKS',
          'TIME_UNIT_DAYS',
          'TIME_UNIT_HOURS',
          'TIME_UNIT_MINUTES',
        ]),
        v.description(
          'The time unit in which the frequency cap will be applied. Required when unlimited is `false`.',
        ),
      ),
      timeUnitCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of time_unit the frequency cap will last. Required when unlimited is `false`. The following restrictions apply based on the value of time_unit: * `TIME_UNIT_LIFETIME` - this field is output only and will default to 1 * `TIME_UNIT_MONTHS` - must be between 1 and 2 * `TIME_UNIT_WEEKS` - must be between 1 and 4 * `TIME_UNIT_DAYS` - must be between 1 and 6 * `TIME_UNIT_HOURS` - must be between 1 and 23 * `TIME_UNIT_MINUTES` - must be between 1 and 59',
        ),
      ),
      unlimited: v.pipe(
        v.boolean(),
        v.description(
          'Whether unlimited frequency capping is applied. When this field is set to `true`, the remaining frequency cap fields are not applicable.',
        ),
      ),
    }),
  ),
  v.description(
    'Settings that control the number of times a user may be shown with the same ad during a given time period.',
  ),
)

export type FrequencyCap = v.InferOutput<typeof FrequencyCapSchema>

export const MobileAppSchema = v.pipe(
  v.partial(
    v.object({
      appId: v.pipe(
        v.string(),
        v.description(
          "Required. The ID of the app provided by the platform store. Android apps are identified by the bundle ID used by Android's Play store, such as `com.google.android.gm`. iOS apps are identified by a nine-digit app ID used by Apple's App store, such as `422689480`.",
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('Output only. The app name.'),
        v.metadata({ readOnly: true }),
      ),
      platform: v.pipe(
        v.picklist(['PLATFORM_UNSPECIFIED', 'IOS', 'ANDROID']),
        v.description('Output only. The app platform.'),
        v.metadata({ readOnly: true }),
      ),
      publisher: v.pipe(
        v.string(),
        v.description('Output only. The app publisher.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A mobile app promoted by a mobile app install line item.'),
)

export type MobileApp = v.InferOutput<typeof MobileAppSchema>

export const PacingSchema = v.pipe(
  v.partial(
    v.object({
      dailyMaxImpressions: v.pipe(
        v.string(),
        v.description(
          'Maximum number of impressions to serve every day. Applicable when the budget is impression based. Must be greater than 0.',
        ),
      ),
      dailyMaxMicros: v.pipe(
        v.string(),
        v.description(
          "Maximum currency amount to spend every day in micros of advertiser's currency. Applicable when the budget is currency based. Must be greater than 0. For example, for 1.5 standard unit of the currency, set this field to 1500000. The value assigned will be rounded to whole billable units for the relevant currency by the following rules: any positive value less than a single billable unit will be rounded up to one billable unit and any value larger than a single billable unit will be rounded down to the nearest billable value. For example, if the currency's billable unit is 0.01, and this field is set to 10257770, it will round down to 10250000, a value of 10.25. If set to 505, it will round up to 10000, a value of 0.01.",
        ),
      ),
      pacingPeriod: v.pipe(
        v.picklist(['PACING_PERIOD_UNSPECIFIED', 'PACING_PERIOD_DAILY', 'PACING_PERIOD_FLIGHT']),
        v.description(
          'Required. The time period in which the pacing budget will be spent. When automatic budget allocation is enabled at the insertion order via auto_budget_allocation, this field is output only and defaults to `PACING_PERIOD_FLIGHT`.',
        ),
      ),
      pacingType: v.pipe(
        v.picklist([
          'PACING_TYPE_UNSPECIFIED',
          'PACING_TYPE_AHEAD',
          'PACING_TYPE_ASAP',
          'PACING_TYPE_EVEN',
        ]),
        v.description(
          'Required. The type of pacing that defines how the budget amount will be spent across the pacing_period.',
        ),
      ),
    }),
  ),
  v.description('Settings that control the rate at which a budget is spent.'),
)

export type Pacing = v.InferOutput<typeof PacingSchema>

export const PartnerCostSchema = v.pipe(
  v.partial(
    v.object({
      costType: v.pipe(
        v.picklist([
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
        ]),
        v.description('Required. The type of the partner cost.'),
      ),
      feeAmount: v.pipe(
        v.string(),
        v.description(
          "The CPM fee amount in micros of advertiser's currency. Applicable when the fee_type is `PARTNER_FEE_TYPE_CPM_FEE`. Must be greater than or equal to 0. For example, for 1.5 standard unit of the advertiser's currency, set this field to 1500000.",
        ),
      ),
      feePercentageMillis: v.pipe(
        v.string(),
        v.description(
          'The media fee percentage in millis (1/1000 of a percent). Applicable when the fee_type is `PARTNER_FEE_TYPE_MEDIA_FEE`. Must be greater than or equal to 0. For example: 100 represents 0.1%.',
        ),
      ),
      feeType: v.pipe(
        v.picklist([
          'PARTNER_COST_FEE_TYPE_UNSPECIFIED',
          'PARTNER_COST_FEE_TYPE_CPM_FEE',
          'PARTNER_COST_FEE_TYPE_MEDIA_FEE',
        ]),
        v.description('Required. The fee type for this partner cost.'),
      ),
      invoiceType: v.pipe(
        v.picklist([
          'PARTNER_COST_INVOICE_TYPE_UNSPECIFIED',
          'PARTNER_COST_INVOICE_TYPE_DV360',
          'PARTNER_COST_INVOICE_TYPE_PARTNER',
        ]),
        v.description(
          'The invoice type for this partner cost. * Required when cost_type is one of: - `PARTNER_COST_TYPE_ADLOOX` - `PARTNER_COST_TYPE_DOUBLE_VERIFY` - `PARTNER_COST_TYPE_INTEGRAL_AD_SCIENCE`. * Output only for other types.',
        ),
      ),
    }),
  ),
  v.description(
    'Settings that control a partner cost. A partner cost is any type of expense involved in running a campaign, other than the costs of purchasing impressions (which is called the media cost) and using third-party audience segment data (data fee). Some examples of partner costs include the fees for using DV360, a third-party ad server, or a third-party ad serving verification service.',
  ),
)

export type PartnerCost = v.InferOutput<typeof PartnerCostSchema>

export const PartnerRevenueModelSchema = v.pipe(
  v.partial(
    v.object({
      markupAmount: v.pipe(
        v.string(),
        v.description(
          "Required. The markup amount of the partner revenue model. Must be greater than or equal to 0. * When the markup_type is set to be `PARTNER_REVENUE_MODEL_MARKUP_TYPE_CPM`, this field represents the CPM markup in micros of advertiser's currency. For example, 1500000 represents 1.5 standard units of the currency. * When the markup_type is set to be `PARTNER_REVENUE_MODEL_MARKUP_TYPE_MEDIA_COST_MARKUP`, this field represents the media cost percent markup in millis. For example, 100 represents 0.1% (decimal 0.001). * When the markup_type is set to be `PARTNER_REVENUE_MODEL_MARKUP_TYPE_TOTAL_MEDIA_COST_MARKUP`, this field represents the total media cost percent markup in millis. For example, 100 represents 0.1% (decimal 0.001).",
        ),
      ),
      markupType: v.pipe(
        v.picklist([
          'PARTNER_REVENUE_MODEL_MARKUP_TYPE_UNSPECIFIED',
          'PARTNER_REVENUE_MODEL_MARKUP_TYPE_CPM',
          'PARTNER_REVENUE_MODEL_MARKUP_TYPE_MEDIA_COST_MARKUP',
          'PARTNER_REVENUE_MODEL_MARKUP_TYPE_TOTAL_MEDIA_COST_MARKUP',
        ]),
        v.description('Required. The markup type of the partner revenue model.'),
      ),
    }),
  ),
  v.description('Settings that control how partner revenue is calculated.'),
)

export type PartnerRevenueModel = v.InferOutput<typeof PartnerRevenueModelSchema>

export const TargetingExpansionConfigSchema = v.pipe(
  v.partial(
    v.object({
      excludeFirstPartyAudience: v.pipe(
        v.boolean(),
        v.description(
          'Required. Whether to exclude first-party audiences from use in targeting expansion or optimized targeting. Similar audiences of the excluded first-party lists will not be excluded. Only applicable when a first-party audience is positively targeted (directly or included in a combined audience), otherwise this selection will be ignored. Beginning **March 25, 2023**, this field may be deprecated with the replacement of targeting expansion with [optimized targeting](//support.google.com/displayvideo/answer/12060859). Upon deprecation, this field will be set to `false`. If this field is set to `true` when deprecated, all positive first-party audience targeting assigned to this line item will be replaced with negative targeting of the same first-party audiences to ensure the continued exclusion of those audiences. This field will be deprecated for all partners by early May 2023.',
        ),
      ),
      targetingExpansionLevel: v.pipe(
        v.picklist([
          'TARGETING_EXPANSION_LEVEL_UNSPECIFIED',
          'NO_EXPANSION',
          'LEAST_EXPANSION',
          'SOME_EXPANSION',
          'BALANCED_EXPANSION',
          'MORE_EXPANSION',
          'MOST_EXPANSION',
        ]),
        v.description(
          'Required. Magnitude of expansion for applicable targeting under this line item. Beginning **March 25, 2023**, the behavior of this field may change in the following ways with the replacement of targeting expansion with [optimized targeting](//support.google.com/displayvideo/answer/12060859): * This field will represent the optimized targeting checkbox, with a `NO_EXPANSION` value representing optimized targeting turned off and a `LEAST_EXPANSION` value representing optimized targeting turned on. * `NO_EXPANSION` will be the default value for the field and will be automatically assigned if you do not set the field. * If you set the field to any value other than `NO_EXPANSION`, it will automatically be set to `LEAST_EXPANSION`. This behavior will be rolled out to all partners by early May 2023.',
        ),
      ),
    }),
  ),
  v.description(
    'Settings that control the targeting expansion of the line item. Targeting expansion allows the line item to reach a larger audience based on the original audience list and the targeting expansion level. Beginning **March 25, 2023**, these settings may represent the [optimized targeting feature](//support.google.com/displayvideo/answer/12060859) in place of targeting expansion. This feature will be rolled out to all partners by early May 2023.',
  ),
)

export type TargetingExpansionConfig = v.InferOutput<typeof TargetingExpansionConfigSchema>

export const YoutubeAndPartnersBiddingStrategySchema = v.pipe(
  v.partial(
    v.object({
      adGroupEffectiveTargetCpaSource: v.pipe(
        v.picklist([
          'BIDDING_SOURCE_UNSPECIFIED',
          'BIDDING_SOURCE_LINE_ITEM',
          'BIDDING_SOURCE_AD_GROUP',
        ]),
        v.description('Output only. Source of the effective targetCpa value for AdGroup.'),
        v.metadata({ readOnly: true }),
      ),
      adGroupEffectiveTargetCpaValue: v.pipe(
        v.string(),
        v.description(
          "Output only. The effective targetCpa for AdGroup, in micros of advertiser's currency.",
        ),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.picklist([
          'YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_UNSPECIFIED',
          'YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_MANUAL_CPV',
          'YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_MANUAL_CPM',
          'YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_TARGET_CPA',
          'YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_TARGET_CPM',
          'YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_MAXIMIZE_LIFT',
          'YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_MAXIMIZE_CONVERSIONS',
        ]),
        v.description('The type of the bidding strategy.'),
      ),
      value: v.pipe(
        v.string(),
        v.description(
          'The value used by the bidding strategy. When the bidding strategy is assigned at the line item level, this field is only applicable for the following strategy types: * `YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_TARGET_CPA` When the bidding strategy is assigned at the ad group level, this field is only applicable for the following strategy types: * `YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_MANUAL_CPM` * `YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_MANUAL_CPV` * `YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_TARGET_CPA` * `YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_TARGET_CPM` If not using an applicable strategy, the value of this field will be 0.',
        ),
      ),
    }),
  ),
  v.description('Settings that control the bid strategy for YouTube and Partners resources.'),
)

export type YoutubeAndPartnersBiddingStrategy = v.InferOutput<
  typeof YoutubeAndPartnersBiddingStrategySchema
>

export const YoutubeAndPartnersInventorySourceConfigSchema = v.pipe(
  v.partial(
    v.object({
      includeYoutubeSearch: v.pipe(
        v.boolean(),
        v.description('Whether to target inventory on the YouTube search results page.'),
      ),
      includeYoutubeVideoPartners: v.pipe(
        v.boolean(),
        v.description(
          'Whether to target inventory on a collection of partner sites and apps that follow the same brand safety standards as YouTube.',
        ),
      ),
      includeYoutubeVideos: v.pipe(
        v.boolean(),
        v.description(
          'Whether to target inventory of channels and videos on YouTube and YouTube videos embedded on other sites.',
        ),
      ),
    }),
  ),
  v.description(
    'Settings that control what YouTube related inventories the YouTube and Partners line item will target.',
  ),
)

export type YoutubeAndPartnersInventorySourceConfig = v.InferOutput<
  typeof YoutubeAndPartnersInventorySourceConfigSchema
>

export const TargetFrequencySchema = v.pipe(
  v.partial(
    v.object({
      targetCount: v.pipe(
        v.string(),
        v.description(
          'The target number of times, on average, the ads will be shown to the same person in the timespan dictated by time_unit and time_unit_count.',
        ),
      ),
      timeUnit: v.pipe(
        v.picklist([
          'TIME_UNIT_UNSPECIFIED',
          'TIME_UNIT_LIFETIME',
          'TIME_UNIT_MONTHS',
          'TIME_UNIT_WEEKS',
          'TIME_UNIT_DAYS',
          'TIME_UNIT_HOURS',
          'TIME_UNIT_MINUTES',
        ]),
        v.description(
          'The unit of time in which the target frequency will be applied. The following time unit is applicable: * `TIME_UNIT_WEEKS`',
        ),
      ),
      timeUnitCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of time_unit the target frequency will last. The following restrictions apply based on the value of time_unit: * `TIME_UNIT_WEEKS` - must be 1',
        ),
      ),
    }),
  ),
  v.description(
    'Setting that controls the average number of times the ads will show to the same person over a certain period of time.',
  ),
)

export type TargetFrequency = v.InferOutput<typeof TargetFrequencySchema>

export const ThirdPartyVendorConfigSchema = v.pipe(
  v.partial(
    v.object({
      placementId: v.pipe(
        v.string(),
        v.description(
          'The ID used by the platform of the third-party vendor to identify the line item.',
        ),
      ),
      vendor: v.pipe(
        v.picklist([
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
        ]),
        v.description('The third-party measurement vendor.'),
      ),
    }),
  ),
  v.description('Settings that control how third-party measurement vendors are configured.'),
)

export type ThirdPartyVendorConfig = v.InferOutput<typeof ThirdPartyVendorConfigSchema>

export const YoutubeAndPartnersThirdPartyMeasurementSettingsSchema = v.pipe(
  v.partial(
    v.object({
      brandLiftVendorConfigs: v.pipe(
        v.array(ThirdPartyVendorConfigSchema),
        v.description(
          'The third-party vendors measuring brand lift. The following third-party vendors are applicable: * `THIRD_PARTY_VENDOR_DYNATA` * `THIRD_PARTY_VENDOR_KANTAR`',
        ),
      ),
      brandSafetyVendorConfigs: v.pipe(
        v.array(ThirdPartyVendorConfigSchema),
        v.description(
          'The third-party vendors measuring brand safety. The following third-party vendors are applicable: * `THIRD_PARTY_VENDOR_ZERF` * `THIRD_PARTY_VENDOR_DOUBLE_VERIFY` * `THIRD_PARTY_VENDOR_INTEGRAL_AD_SCIENCE`',
        ),
      ),
      reachVendorConfigs: v.pipe(
        v.array(ThirdPartyVendorConfigSchema),
        v.description(
          'The third-party vendors measuring reach. The following third-party vendors are applicable: * `THIRD_PARTY_VENDOR_NIELSEN` * `THIRD_PARTY_VENDOR_COMSCORE` * `THIRD_PARTY_VENDOR_KANTAR`',
        ),
      ),
      viewabilityVendorConfigs: v.pipe(
        v.array(ThirdPartyVendorConfigSchema),
        v.description(
          'The third-party vendors measuring viewability. The following third-party vendors are applicable: * `THIRD_PARTY_VENDOR_MOAT` * `THIRD_PARTY_VENDOR_DOUBLE_VERIFY` * `THIRD_PARTY_VENDOR_INTEGRAL_AD_SCIENCE` * `THIRD_PARTY_VENDOR_COMSCORE` * `THIRD_PARTY_VENDOR_TELEMETRY` * `THIRD_PARTY_VENDOR_MEETRICS`',
        ),
      ),
    }),
  ),
  v.description(
    'Settings that control what third-party vendors are measuring specific line item metrics.',
  ),
)

export type YoutubeAndPartnersThirdPartyMeasurementSettings = v.InferOutput<
  typeof YoutubeAndPartnersThirdPartyMeasurementSettingsSchema
>

export const VideoAdSequenceStepSchema = v.pipe(
  v.partial(
    v.object({
      adGroupId: v.pipe(
        v.string(),
        v.description('The ID of the corresponding ad group of the step.'),
      ),
      interactionType: v.pipe(
        v.picklist([
          'INTERACTION_TYPE_UNSPECIFIED',
          'INTERACTION_TYPE_PAID_VIEW',
          'INTERACTION_TYPE_SKIP',
          'INTERACTION_TYPE_IMPRESSION',
          'INTERACTION_TYPE_ENGAGED_IMPRESSION',
        ]),
        v.description(
          'The interaction on the previous step that will lead the viewer to this step. The first step does not have interaction_type.',
        ),
      ),
      previousStepId: v.pipe(
        v.string(),
        v.description('The ID of the previous step. The first step does not have previous step.'),
      ),
      stepId: v.pipe(v.string(), v.description('The ID of the step.')),
    }),
  ),
  v.description('The detail of a single step in a VideoAdSequence.'),
)

export type VideoAdSequenceStep = v.InferOutput<typeof VideoAdSequenceStepSchema>

export const VideoAdSequenceSettingsSchema = v.pipe(
  v.partial(
    v.object({
      minimumDuration: v.pipe(
        v.picklist([
          'VIDEO_AD_SEQUENCE_MINIMUM_DURATION_UNSPECIFIED',
          'VIDEO_AD_SEQUENCE_MINIMUM_DURATION_WEEK',
          'VIDEO_AD_SEQUENCE_MINIMUM_DURATION_MONTH',
        ]),
        v.description('The minimum time interval before the same user sees this sequence again.'),
      ),
      steps: v.pipe(
        v.array(VideoAdSequenceStepSchema),
        v.description('The steps of which the sequence consists.'),
      ),
    }),
  ),
  v.description('Settings related to VideoAdSequence.'),
)

export type VideoAdSequenceSettings = v.InferOutput<typeof VideoAdSequenceSettingsSchema>

export const YoutubeAndPartnersSettingsSchema = v.pipe(
  v.partial(
    v.object({
      biddingStrategy: v.pipe(
        YoutubeAndPartnersBiddingStrategySchema,
        v.description('The bidding strategy of the YouTube and Partners line item.'),
      ),
      contentCategory: v.pipe(
        v.picklist([
          'YOUTUBE_AND_PARTNERS_CONTENT_CATEGORY_UNSPECIFIED',
          'YOUTUBE_AND_PARTNERS_CONTENT_CATEGORY_STANDARD',
          'YOUTUBE_AND_PARTNERS_CONTENT_CATEGORY_EXPANDED',
          'YOUTUBE_AND_PARTNERS_CONTENT_CATEGORY_LIMITED',
        ]),
        v.description('The kind of content on which the YouTube and Partners ads will be shown.'),
      ),
      inventorySourceSettings: v.pipe(
        YoutubeAndPartnersInventorySourceConfigSchema,
        v.description(
          'Settings that control what YouTube and Partners inventories the line item will target.',
        ),
      ),
      leadFormId: v.pipe(v.string(), v.description('The ID of the form to generate leads.')),
      linkedMerchantId: v.pipe(
        v.string(),
        v.description('The ID of the merchant which is linked to the line item for product feed.'),
      ),
      relatedVideoIds: v.pipe(
        v.array(v.string()),
        v.description(
          'The IDs of the videos appear below the primary video ad when the ad is playing in the YouTube app on mobile devices.',
        ),
      ),
      targetFrequency: v.pipe(
        TargetFrequencySchema,
        v.description(
          'The average number of times you want ads from this line item to show to the same person over a certain period of time.',
        ),
      ),
      thirdPartyMeasurementSettings: v.pipe(
        YoutubeAndPartnersThirdPartyMeasurementSettingsSchema,
        v.description('The third-party measurement settings of the line item.'),
      ),
      videoAdSequenceSettings: v.pipe(
        VideoAdSequenceSettingsSchema,
        v.description('The settings related to VideoAdSequence.'),
      ),
      viewFrequencyCap: v.pipe(
        FrequencyCapSchema,
        v.description(
          'The view frequency cap settings of the line item. The max_views field in this settings object must be used if assigning a limited cap.',
        ),
      ),
    }),
  ),
  v.description('Settings for YouTube and Partners line items.'),
)

export type YoutubeAndPartnersSettings = v.InferOutput<typeof YoutubeAndPartnersSettingsSchema>

export const LineItemSchema = v.pipe(
  v.partial(
    v.object({
      advertiserId: v.pipe(
        v.string(),
        v.description('Output only. The unique ID of the advertiser the line item belongs to.'),
        v.metadata({ readOnly: true }),
      ),
      bidStrategy: v.pipe(
        BiddingStrategySchema,
        v.description('Required. The bidding strategy of the line item.'),
      ),
      budget: v.pipe(
        LineItemBudgetSchema,
        v.description('Required. The budget allocation setting of the line item.'),
      ),
      campaignId: v.pipe(
        v.string(),
        v.description('Output only. The unique ID of the campaign that the line item belongs to.'),
        v.metadata({ readOnly: true }),
      ),
      conversionCounting: v.pipe(
        ConversionCountingConfigSchema,
        v.description('The conversion tracking setting of the line item.'),
      ),
      creativeIds: v.pipe(
        v.array(v.string()),
        v.description('The IDs of the creatives associated with the line item.'),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'Required. The display name of the line item. Must be UTF-8 encoded with a maximum size of 240 bytes.',
        ),
      ),
      entityStatus: v.pipe(
        v.picklist([
          'ENTITY_STATUS_UNSPECIFIED',
          'ENTITY_STATUS_ACTIVE',
          'ENTITY_STATUS_ARCHIVED',
          'ENTITY_STATUS_DRAFT',
          'ENTITY_STATUS_PAUSED',
          'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
        ]),
        v.description(
          "Required. Controls whether or not the line item can spend its budget and bid on inventory. * For CreateLineItem method, only `ENTITY_STATUS_DRAFT` is allowed. To activate a line item, use UpdateLineItem method and update the status to `ENTITY_STATUS_ACTIVE` after creation. * A line item cannot be changed back to `ENTITY_STATUS_DRAFT` status from any other status. * If the line item's parent insertion order is not active, the line item can't spend its budget even if its own status is `ENTITY_STATUS_ACTIVE`.",
        ),
      ),
      excludeNewExchanges: v.pipe(
        v.boolean(),
        v.description(
          'Whether to exclude new exchanges from automatically being targeted by the line item. This field is false by default.',
        ),
      ),
      flight: v.pipe(
        LineItemFlightSchema,
        v.description("Required. The start and end time of the line item's flight."),
      ),
      frequencyCap: v.pipe(
        FrequencyCapSchema,
        v.description(
          'Required. The impression frequency cap settings of the line item. The max_impressions field in this settings object must be used if assigning a limited cap.',
        ),
      ),
      insertionOrderId: v.pipe(
        v.string(),
        v.description(
          'Required. Immutable. The unique ID of the insertion order that the line item belongs to.',
        ),
      ),
      integrationDetails: v.pipe(
        IntegrationDetailsSchema,
        v.description('Integration details of the line item.'),
      ),
      lineItemId: v.pipe(
        v.string(),
        v.description('Output only. The unique ID of the line item. Assigned by the system.'),
        v.metadata({ readOnly: true }),
      ),
      lineItemType: v.pipe(
        v.picklist([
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
        ]),
        v.description('Required. Immutable. The type of the line item.'),
      ),
      mobileApp: v.pipe(
        MobileAppSchema,
        v.description(
          'The mobile app promoted by the line item. This is applicable only when line_item_type is either `LINE_ITEM_TYPE_DISPLAY_MOBILE_APP_INSTALL` or `LINE_ITEM_TYPE_VIDEO_MOBILE_APP_INSTALL`.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. The resource name of the line item.'),
        v.metadata({ readOnly: true }),
      ),
      pacing: v.pipe(
        PacingSchema,
        v.description('Required. The budget spending speed setting of the line item.'),
      ),
      partnerCosts: v.pipe(
        v.array(PartnerCostSchema),
        v.description(
          'The partner costs associated with the line item. If absent or empty in CreateLineItem method, the newly created line item will inherit partner costs from its parent insertion order.',
        ),
      ),
      partnerRevenueModel: v.pipe(
        PartnerRevenueModelSchema,
        v.description('Required. The partner revenue model setting of the line item.'),
      ),
      reservationType: v.pipe(
        v.picklist([
          'RESERVATION_TYPE_UNSPECIFIED',
          'RESERVATION_TYPE_NOT_GUARANTEED',
          'RESERVATION_TYPE_PROGRAMMATIC_GUARANTEED',
          'RESERVATION_TYPE_TAG_GUARANTEED',
          'RESERVATION_TYPE_PETRA_VIRAL',
          'RESERVATION_TYPE_INSTANT_RESERVE',
        ]),
        v.description('Output only. The reservation type of the line item.'),
        v.metadata({ readOnly: true }),
      ),
      targetingExpansion: v.pipe(
        TargetingExpansionConfigSchema,
        v.description(
          'The [targeting expansion](//support.google.com/displayvideo/answer/10191558) settings of the line item. This config is only applicable when eligible audience list targeting is assigned to the line item. Beginning **March 25, 2023**, these settings may represent the [optimized targeting feature](//support.google.com/displayvideo/answer/12060859) in place of targeting expansion. This feature will be rolled out to all partners by early May 2023.',
        ),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The timestamp when the line item was last updated. Assigned by the system.',
        ),
        v.metadata({ readOnly: true }),
      ),
      warningMessages: v.pipe(
        v.array(
          v.picklist([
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
        ),
        v.description(
          'Output only. The warning messages generated by the line item. These warnings do not block saving the line item, but some may block the line item from running.',
        ),
        v.metadata({ readOnly: true }),
      ),
      youtubeAndPartnersSettings: v.pipe(
        YoutubeAndPartnersSettingsSchema,
        v.description('Output only. Settings specific to YouTube and Partners line items.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A single line item.'),
)

export type LineItem = v.InferOutput<typeof LineItemSchema>

export const BulkUpdateLineItemsRequestSchema = v.pipe(
  v.partial(
    v.object({
      lineItemIds: v.pipe(
        v.array(v.string()),
        v.description('Required. IDs of line items to update.'),
      ),
      targetLineItem: v.pipe(
        LineItemSchema,
        v.description(
          'Required. A line item object containing the fields to be updated and the new values to assign to all line items specified in line_item_ids."',
        ),
      ),
      updateMask: v.pipe(
        v.string(),
        v.description(
          'Required. A field mask identifying which fields to update. Only the following fields are currently supported: * entityStatus',
        ),
      ),
    }),
  ),
  v.description('Request message for LineItemService.BulkUpdateLineItems.'),
)

export type BulkUpdateLineItemsRequest = v.InferOutput<typeof BulkUpdateLineItemsRequestSchema>

export const BulkUpdateLineItemsResponseSchema = v.pipe(
  v.partial(
    v.object({
      errors: v.pipe(
        v.array(StatusSchema),
        v.description('Errors returned by line items that failed to update.'),
      ),
      failedLineItemIds: v.pipe(
        v.array(v.string()),
        v.description('The IDs of line items that failed to update.'),
      ),
      skippedLineItemIds: v.pipe(
        v.array(v.string()),
        v.description(
          'The IDs of line items that are skipped for updates. For example, unnecessary mutates that will result in effectively no changes to line items will be skipped and corresponding line item IDs can be tracked here.',
        ),
      ),
      updatedLineItemIds: v.pipe(
        v.array(v.string()),
        v.description('The IDs of successfully updated line items.'),
      ),
    }),
  ),
  v.description('Response message for LineItemService.BulkUpdateLineItems.'),
)

export type BulkUpdateLineItemsResponse = v.InferOutput<typeof BulkUpdateLineItemsResponseSchema>

export const DimensionsSchema = v.pipe(
  v.partial(
    v.object({
      heightPixels: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The height in pixels.'),
      ),
      widthPixels: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The width in pixels.'),
      ),
    }),
  ),
  v.description('Dimensions.'),
)

export type Dimensions = v.InferOutput<typeof DimensionsSchema>

export const ImageAssetSchema = v.pipe(
  v.partial(
    v.object({
      fileSize: v.pipe(v.string(), v.description('File size of the image asset in bytes.')),
      fullSize: v.pipe(
        DimensionsSchema,
        v.description('Metadata for this image at its original size.'),
      ),
      mimeType: v.pipe(v.string(), v.description('MIME type of the image asset.')),
    }),
  ),
  v.description('Meta data of an image asset.'),
)

export type ImageAsset = v.InferOutput<typeof ImageAssetSchema>

export const CommonInStreamAttributeSchema = v.pipe(
  v.partial(
    v.object({
      actionButtonLabel: v.pipe(
        v.string(),
        v.description('The text on the call-to-action button.'),
      ),
      actionHeadline: v.pipe(
        v.string(),
        v.description('The headline of the call-to-action banner.'),
      ),
      companionBanner: v.pipe(
        ImageAssetSchema,
        v.description('The image which shows next to the video ad.'),
      ),
      displayUrl: v.pipe(
        v.string(),
        v.description('The webpage address that appears with the ad.'),
      ),
      finalUrl: v.pipe(
        v.string(),
        v.description('The URL address of the webpage that people reach after they click the ad.'),
      ),
      trackingUrl: v.pipe(
        v.string(),
        v.description('The URL address loaded in the background for tracking purposes.'),
      ),
      video: v.pipe(YoutubeVideoDetailsSchema, v.description('The YouTube video of the ad.')),
    }),
  ),
  v.description('Common attributes for in-stream, non-skippable and bumper ads.'),
)

export type CommonInStreamAttribute = v.InferOutput<typeof CommonInStreamAttributeSchema>

export const BumperAdSchema = v.pipe(
  v.partial(
    v.object({
      commonInStreamAttribute: v.pipe(
        CommonInStreamAttributeSchema,
        v.description('Common ad attributes.'),
      ),
    }),
  ),
  v.description('Details for a bumper ad.'),
)

export type BumperAd = v.InferOutput<typeof BumperAdSchema>

export const BusinessChainSearchTermsSchema = v.pipe(
  v.partial(
    v.object({
      businessChainQuery: v.pipe(
        v.string(),
        v.description(
          'The search query for the desired business chain. The query must be the full name of the business, e.g. "KFC", "mercedes-benz".',
        ),
      ),
      regionQuery: v.pipe(
        v.string(),
        v.description(
          'The search query for the desired geo region, e.g. "Seattle", "United State".',
        ),
      ),
    }),
  ),
  v.description(
    'Search terms for Business Chain targeting options. At least one of the field should be populated.',
  ),
)

export type BusinessChainSearchTerms = v.InferOutput<typeof BusinessChainSearchTermsSchema>

export const BusinessChainTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      businessChain: v.pipe(
        v.string(),
        v.description(
          'Output only. The display name of the business chain, e.g. "KFC", "Chase Bank".',
        ),
        v.metadata({ readOnly: true }),
      ),
      geoRegion: v.pipe(
        v.string(),
        v.description(
          'Output only. The display name of the geographic region, e.g. "Ontario, Canada".',
        ),
        v.metadata({ readOnly: true }),
      ),
      geoRegionType: v.pipe(
        v.picklist([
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
        ]),
        v.description('Output only. The type of the geographic region.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Represents a targetable business chain within a geo region. This will be populated in the business_chain_details field when targeting_type is `TARGETING_TYPE_BUSINESS_CHAIN`.',
  ),
)

export type BusinessChainTargetingOptionDetails = v.InferOutput<
  typeof BusinessChainTargetingOptionDetailsSchema
>

export const PrismaConfigSchema = v.pipe(
  v.partial(
    v.object({
      prismaCpeCode: v.pipe(
        PrismaCpeCodeSchema,
        v.description(
          'Required. Relevant client, product, and estimate codes from the Mediaocean Prisma tool.',
        ),
      ),
      prismaType: v.pipe(
        v.picklist([
          'PRISMA_TYPE_UNSPECIFIED',
          'PRISMA_TYPE_DISPLAY',
          'PRISMA_TYPE_SEARCH',
          'PRISMA_TYPE_VIDEO',
          'PRISMA_TYPE_AUDIO',
          'PRISMA_TYPE_SOCIAL',
          'PRISMA_TYPE_FEE',
        ]),
        v.description('Required. The Prisma type.'),
      ),
      supplier: v.pipe(
        v.string(),
        v.description('Required. The entity allocated this budget (DSP, site, etc.).'),
      ),
    }),
  ),
  v.description('Settings specific to the Mediaocean Prisma tool.'),
)

export type PrismaConfig = v.InferOutput<typeof PrismaConfigSchema>

export const CampaignBudgetSchema = v.pipe(
  v.partial(
    v.object({
      budgetAmountMicros: v.pipe(
        v.string(),
        v.description(
          'Required. The total amount the linked insertion order segments can budget. The amount is in micros. Must be greater than 0. For example, 500000000 represents 500 standard units of the currency.',
        ),
      ),
      budgetId: v.pipe(
        v.string(),
        v.description(
          'The unique ID of the campaign budget. Assigned by the system. Do not set for new budgets. Must be included when updating or adding budgets to campaign_budgets. Otherwise, a new ID will be generated and assigned.',
        ),
      ),
      budgetUnit: v.pipe(
        v.picklist(['BUDGET_UNIT_UNSPECIFIED', 'BUDGET_UNIT_CURRENCY', 'BUDGET_UNIT_IMPRESSIONS']),
        v.description(
          'Required. Immutable. Specifies whether the budget is measured in currency or impressions.',
        ),
      ),
      dateRange: v.pipe(
        DateRangeSchema,
        v.description(
          "Required. The date range for the campaign budget. Linked budget segments may have a different date range. They are resolved relative to the parent advertiser's time zone. Both `start_date` and `end_date` must be before the year 2037.",
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'Required. The display name of the budget. Must be UTF-8 encoded with a maximum size of 240 bytes.',
        ),
      ),
      externalBudgetId: v.pipe(
        v.string(),
        v.description(
          'Immutable. The ID identifying this budget to the external source. If this field is set and the invoice detail level of the corresponding billing profile is set to "Budget level PO", all impressions served against this budget will include this ID on the invoice. Must be unique under the campaign.',
        ),
      ),
      externalBudgetSource: v.pipe(
        v.picklist([
          'EXTERNAL_BUDGET_SOURCE_UNSPECIFIED',
          'EXTERNAL_BUDGET_SOURCE_NONE',
          'EXTERNAL_BUDGET_SOURCE_MEDIA_OCEAN',
        ]),
        v.description('Required. The external source of the budget.'),
      ),
      invoiceGroupingId: v.pipe(
        v.string(),
        v.description(
          'Immutable. The ID used to group budgets to be included the same invoice. If this field is set and the invoice level of the corresponding billing profile is set to "Budget invoice grouping ID", all external_budget_id sharing the same invoice_grouping_id will be grouped in the same invoice.',
        ),
      ),
      prismaConfig: v.pipe(
        PrismaConfigSchema,
        v.description(
          'Additional metadata for use by the Mediaocean Prisma tool. Required for Mediaocean budgets. Only applicable to prisma_enabled advertisers.',
        ),
      ),
    }),
  ),
  v.description('Settings that control how the campaign budget is allocated.'),
)

export type CampaignBudget = v.InferOutput<typeof CampaignBudgetSchema>

export const CampaignFlightSchema = v.pipe(
  v.partial(
    v.object({
      plannedDates: v.pipe(
        DateRangeSchema,
        v.description(
          "Required. The dates that the campaign is expected to run. They are resolved relative to the parent advertiser's time zone. * The dates specified here will not affect serving. They are used to generate alerts and warnings. For example, if the flight date of any child insertion order is outside the range of these dates, the user interface will show a warning. * `start_date` is required and must be the current date or later. * `end_date` is optional. If specified, it must be the `start_date` or later. * Any specified date must be before the year 2037.",
        ),
      ),
      plannedSpendAmountMicros: v.pipe(
        v.string(),
        v.description(
          'The amount the campaign is expected to spend for its given planned_dates. This will not limit serving, but will be used for tracking spend in the DV360 UI. The amount is in micros. Must be greater than or equal to 0. For example, 500000000 represents 500 standard units of the currency.',
        ),
      ),
    }),
  ),
  v.description('Settings that track the planned spend and duration of a campaign.'),
)

export type CampaignFlight = v.InferOutput<typeof CampaignFlightSchema>

export const PerformanceGoalSchema = v.pipe(
  v.partial(
    v.object({
      performanceGoalAmountMicros: v.pipe(
        v.string(),
        v.description(
          "The goal amount, in micros of the advertiser's currency. Applicable when performance_goal_type is one of: * `PERFORMANCE_GOAL_TYPE_CPM` * `PERFORMANCE_GOAL_TYPE_CPC` * `PERFORMANCE_GOAL_TYPE_CPA` * `PERFORMANCE_GOAL_TYPE_CPIAVC` * `PERFORMANCE_GOAL_TYPE_VCPM` For example 1500000 represents 1.5 standard units of the currency.",
        ),
      ),
      performanceGoalPercentageMicros: v.pipe(
        v.string(),
        v.description(
          'The decimal representation of the goal percentage in micros. Applicable when performance_goal_type is one of: * `PERFORMANCE_GOAL_TYPE_CTR` * `PERFORMANCE_GOAL_TYPE_VIEWABILITY` * `PERFORMANCE_GOAL_TYPE_CLICK_CVR` * `PERFORMANCE_GOAL_TYPE_IMPRESSION_CVR` * `PERFORMANCE_GOAL_TYPE_VTR` * `PERFORMANCE_GOAL_TYPE_AUDIO_COMPLETION_RATE` * `PERFORMANCE_GOAL_TYPE_VIDEO_COMPLETION_RATE` For example, 70000 represents 7% (decimal 0.07).',
        ),
      ),
      performanceGoalString: v.pipe(
        v.string(),
        v.description(
          'A key performance indicator (KPI) string, which can be empty. Must be UTF-8 encoded with a length of no more than 100 characters. Applicable when performance_goal_type is set to `PERFORMANCE_GOAL_TYPE_OTHER`.',
        ),
      ),
      performanceGoalType: v.pipe(
        v.picklist([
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
        ]),
        v.description('Required. The type of the performance goal.'),
      ),
    }),
  ),
  v.description('Settings that control the performance goal of a campaign or insertion order.'),
)

export type PerformanceGoal = v.InferOutput<typeof PerformanceGoalSchema>

export const CampaignGoalSchema = v.pipe(
  v.partial(
    v.object({
      campaignGoalType: v.pipe(
        v.picklist([
          'CAMPAIGN_GOAL_TYPE_UNSPECIFIED',
          'CAMPAIGN_GOAL_TYPE_APP_INSTALL',
          'CAMPAIGN_GOAL_TYPE_BRAND_AWARENESS',
          'CAMPAIGN_GOAL_TYPE_OFFLINE_ACTION',
          'CAMPAIGN_GOAL_TYPE_ONLINE_ACTION',
        ]),
        v.description('Required. The type of the campaign goal.'),
      ),
      performanceGoal: v.pipe(
        PerformanceGoalSchema,
        v.description(
          'Required. The performance goal of the campaign. Acceptable values for performance_goal_type are: * `PERFORMANCE_GOAL_TYPE_CPM` * `PERFORMANCE_GOAL_TYPE_CPC` * `PERFORMANCE_GOAL_TYPE_CPA` * `PERFORMANCE_GOAL_TYPE_CPIAVC` * `PERFORMANCE_GOAL_TYPE_CTR` * `PERFORMANCE_GOAL_TYPE_VIEWABILITY` * `PERFORMANCE_GOAL_TYPE_OTHER`',
        ),
      ),
    }),
  ),
  v.description('Settings that control the goal of a campaign.'),
)

export type CampaignGoal = v.InferOutput<typeof CampaignGoalSchema>

export const CampaignSchema = v.pipe(
  v.partial(
    v.object({
      advertiserId: v.pipe(
        v.string(),
        v.description('Output only. The unique ID of the advertiser the campaign belongs to.'),
        v.metadata({ readOnly: true }),
      ),
      campaignBudgets: v.pipe(
        v.array(CampaignBudgetSchema),
        v.description(
          'The list of budgets available to this campaign. If this field is not set, the campaign uses an unlimited budget.',
        ),
      ),
      campaignFlight: v.pipe(
        CampaignFlightSchema,
        v.description('Required. The planned spend and duration of the campaign.'),
      ),
      campaignGoal: v.pipe(
        CampaignGoalSchema,
        v.description('Required. The goal of the campaign.'),
      ),
      campaignId: v.pipe(
        v.string(),
        v.description('Output only. The unique ID of the campaign. Assigned by the system.'),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'Required. The display name of the campaign. Must be UTF-8 encoded with a maximum size of 240 bytes.',
        ),
      ),
      entityStatus: v.pipe(
        v.picklist([
          'ENTITY_STATUS_UNSPECIFIED',
          'ENTITY_STATUS_ACTIVE',
          'ENTITY_STATUS_ARCHIVED',
          'ENTITY_STATUS_DRAFT',
          'ENTITY_STATUS_PAUSED',
          'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
        ]),
        v.description(
          'Required. Controls whether or not the insertion orders under this campaign can spend their budgets and bid on inventory. * Accepted values are `ENTITY_STATUS_ACTIVE`, `ENTITY_STATUS_ARCHIVED`, and `ENTITY_STATUS_PAUSED`. * For CreateCampaign method, `ENTITY_STATUS_ARCHIVED` is not allowed.',
        ),
      ),
      frequencyCap: v.pipe(
        FrequencyCapSchema,
        v.description('Required. The frequency cap setting of the campaign.'),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. The resource name of the campaign.'),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The timestamp when the campaign was last updated. Assigned by the system.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A single campaign.'),
)

export type Campaign = v.InferOutput<typeof CampaignSchema>

export const CarrierAndIspTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description('Output only. The display name of the carrier or ISP.'),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.picklist([
          'CARRIER_AND_ISP_TYPE_UNSPECIFIED',
          'CARRIER_AND_ISP_TYPE_ISP',
          'CARRIER_AND_ISP_TYPE_CARRIER',
        ]),
        v.description("Output only. The type indicating if it's carrier or ISP."),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Represents a targetable carrier or ISP. This will be populated in the carrier_and_isp_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_CARRIER_AND_ISP`.',
  ),
)

export type CarrierAndIspTargetingOptionDetails = v.InferOutput<
  typeof CarrierAndIspTargetingOptionDetailsSchema
>

export const CategoryTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description('Output only. The display name of the category.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Represents a targetable category. This will be populated in the category_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_CATEGORY`.',
  ),
)

export type CategoryTargetingOptionDetails = v.InferOutput<
  typeof CategoryTargetingOptionDetailsSchema
>

export const ChannelSchema = v.pipe(
  v.partial(
    v.object({
      advertiserId: v.pipe(
        v.string(),
        v.description('The ID of the advertiser that owns the channel.'),
      ),
      channelId: v.pipe(
        v.string(),
        v.description('Output only. The unique ID of the channel. Assigned by the system.'),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'Required. The display name of the channel. Must be UTF-8 encoded with a maximum length of 240 bytes.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. The resource name of the channel.'),
        v.metadata({ readOnly: true }),
      ),
      negativelyTargetedLineItemCount: v.pipe(
        v.string(),
        v.description(
          'Output only. Number of line items that are directly targeting this channel negatively.',
        ),
        v.metadata({ readOnly: true }),
      ),
      partnerId: v.pipe(v.string(), v.description('The ID of the partner that owns the channel.')),
      positivelyTargetedLineItemCount: v.pipe(
        v.string(),
        v.description(
          'Output only. Number of line items that are directly targeting this channel positively.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A single channel. Channels are custom groups of related websites and apps.'),
)

export type Channel = v.InferOutput<typeof ChannelSchema>

export const CmTrackingAdSchema = v.pipe(
  v.partial(
    v.object({
      cmAdId: v.pipe(
        v.string(),
        v.description('The ad ID of the campaign manager 360 tracking Ad.'),
      ),
      cmCreativeId: v.pipe(
        v.string(),
        v.description('The creative ID of the campaign manager 360 tracking Ad.'),
      ),
      cmPlacementId: v.pipe(
        v.string(),
        v.description('The placement ID of the campaign manager 360 tracking Ad.'),
      ),
    }),
  ),
  v.description('A Campaign Manager 360 tracking ad.'),
)

export type CmTrackingAd = v.InferOutput<typeof CmTrackingAdSchema>

export const CombinedAudienceSchema = v.pipe(
  v.partial(
    v.object({
      combinedAudienceId: v.pipe(
        v.string(),
        v.description(
          'Output only. The unique ID of the combined audience. Assigned by the system.',
        ),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('Output only. The display name of the combined audience. .'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. The resource name of the combined audience.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Describes a combined audience resource.'),
)

export type CombinedAudience = v.InferOutput<typeof CombinedAudienceSchema>

export const ContactInfoSchema = v.pipe(
  v.partial(
    v.object({
      countryCode: v.pipe(
        v.string(),
        v.description(
          'Country code of the member. Must also be set with the following fields: * hashed_first_name * hashed_last_name * zip_codes',
        ),
      ),
      hashedEmails: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of SHA256 hashed email of the member. Before hashing, remove all whitespace and make sure the string is all lowercase.',
        ),
      ),
      hashedFirstName: v.pipe(
        v.string(),
        v.description(
          'SHA256 hashed first name of the member. Before hashing, remove all whitespace and make sure the string is all lowercase. Must also be set with the following fields: * country_code * hashed_last_name * zip_codes',
        ),
      ),
      hashedLastName: v.pipe(
        v.string(),
        v.description(
          'SHA256 hashed last name of the member. Before hashing, remove all whitespace and make sure the string is all lowercase. Must also be set with the following fields: * country_code * hashed_first_name * zip_codes',
        ),
      ),
      hashedPhoneNumbers: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of SHA256 hashed phone numbers of the member. Before hashing, all phone numbers must be formatted using the [E.164 format](//en.wikipedia.org/wiki/E.164) and include the country calling code.',
        ),
      ),
      zipCodes: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of zip codes of the member. Must also be set with the following fields: * country_code * hashed_first_name * hashed_last_name',
        ),
      ),
    }),
  ),
  v.description('Contact information defining a Customer Match audience member.'),
)

export type ContactInfo = v.InferOutput<typeof ContactInfoSchema>

export const ContactInfoListSchema = v.pipe(
  v.partial(
    v.object({
      contactInfos: v.pipe(
        v.array(ContactInfoSchema),
        v.description(
          "A list of ContactInfo objects defining Customer Match audience members. The size of members after splitting the contact_infos mustn't be greater than 500,000.",
        ),
      ),
    }),
  ),
  v.description(
    'Wrapper message for a list of contact information defining Customer Match audience members.',
  ),
)

export type ContactInfoList = v.InferOutput<typeof ContactInfoListSchema>

export const ContentDurationTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      contentDuration: v.pipe(
        v.picklist([
          'CONTENT_DURATION_UNSPECIFIED',
          'CONTENT_DURATION_UNKNOWN',
          'CONTENT_DURATION_0_TO_1_MIN',
          'CONTENT_DURATION_1_TO_5_MIN',
          'CONTENT_DURATION_5_TO_15_MIN',
          'CONTENT_DURATION_15_TO_30_MIN',
          'CONTENT_DURATION_30_TO_60_MIN',
          'CONTENT_DURATION_OVER_60_MIN',
        ]),
        v.description('Output only. The content duration.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Represents a targetable content duration. This will be populated in the content_duration_details field when targeting_type is `TARGETING_TYPE_CONTENT_DURATION`.',
  ),
)

export type ContentDurationTargetingOptionDetails = v.InferOutput<
  typeof ContentDurationTargetingOptionDetailsSchema
>

export const ContentGenreTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description('Output only. The display name of the content genre'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Represents a targetable content genre. This will be populated in the content_genre_details field when targeting_type is `TARGETING_TYPE_CONTENT_GENRE`.',
  ),
)

export type ContentGenreTargetingOptionDetails = v.InferOutput<
  typeof ContentGenreTargetingOptionDetailsSchema
>

export const ContentInstreamPositionTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      contentInstreamPosition: v.pipe(
        v.picklist([
          'CONTENT_INSTREAM_POSITION_UNSPECIFIED',
          'CONTENT_INSTREAM_POSITION_PRE_ROLL',
          'CONTENT_INSTREAM_POSITION_MID_ROLL',
          'CONTENT_INSTREAM_POSITION_POST_ROLL',
          'CONTENT_INSTREAM_POSITION_UNKNOWN',
        ]),
        v.description('Output only. The content instream position.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Represents a targetable content instream position, which could be used by video and audio ads. This will be populated in the content_instream_position_details field when targeting_type is `TARGETING_TYPE_CONTENT_INSTREAM_POSITION`.',
  ),
)

export type ContentInstreamPositionTargetingOptionDetails = v.InferOutput<
  typeof ContentInstreamPositionTargetingOptionDetailsSchema
>

export const ContentOutstreamPositionTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      contentOutstreamPosition: v.pipe(
        v.picklist([
          'CONTENT_OUTSTREAM_POSITION_UNSPECIFIED',
          'CONTENT_OUTSTREAM_POSITION_UNKNOWN',
          'CONTENT_OUTSTREAM_POSITION_IN_ARTICLE',
          'CONTENT_OUTSTREAM_POSITION_IN_BANNER',
          'CONTENT_OUTSTREAM_POSITION_IN_FEED',
          'CONTENT_OUTSTREAM_POSITION_INTERSTITIAL',
        ]),
        v.description('Output only. The content outstream position.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Represents a targetable content outstream position, which could be used by display and video ads. This will be populated in the content_outstream_position_details field when targeting_type is `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION`.',
  ),
)

export type ContentOutstreamPositionTargetingOptionDetails = v.InferOutput<
  typeof ContentOutstreamPositionTargetingOptionDetailsSchema
>

export const ContentStreamTypeTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      contentStreamType: v.pipe(
        v.picklist(['CONTENT_STREAM_TYPE_UNSPECIFIED', 'CONTENT_LIVE_STREAM', 'CONTENT_ON_DEMAND']),
        v.description('Output only. The content stream type.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Represents a targetable content stream type. This will be populated in the content_stream_type_details field when targeting_type is `TARGETING_TYPE_CONTENT_STREAM_TYPE`.',
  ),
)

export type ContentStreamTypeTargetingOptionDetails = v.InferOutput<
  typeof ContentStreamTypeTargetingOptionDetailsSchema
>

export const CounterEventSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Required. The name of the counter event.')),
      reportingName: v.pipe(
        v.string(),
        v.description('Required. The name used to identify this counter event in reports.'),
      ),
    }),
  ),
  v.description('Counter event of the creative.'),
)

export type CounterEvent = v.InferOutput<typeof CounterEventSchema>

export const CreateAssetRequestSchema = v.pipe(
  v.partial(
    v.object({
      filename: v.pipe(
        v.string(),
        v.description(
          'Required. The filename of the asset, including the file extension. The filename must be UTF-8 encoded with a maximum size of 240 bytes.',
        ),
      ),
    }),
  ),
  v.description('A request message for CreateAsset.'),
)

export type CreateAssetRequest = v.InferOutput<typeof CreateAssetRequestSchema>

export const CreateAssetResponseSchema = v.pipe(
  v.partial(
    v.object({ asset: v.pipe(AssetSchema, v.description('The uploaded asset, if successful.')) }),
  ),
  v.description('A response message for CreateAsset.'),
)

export type CreateAssetResponse = v.InferOutput<typeof CreateAssetResponseSchema>

export const IdFilterSchema = v.pipe(
  v.partial(
    v.object({
      adGroupAdIds: v.pipe(
        v.array(v.string()),
        v.description(
          'YouTube Ads to download by ID. All IDs must belong to the same Advertiser or Partner specified in CreateSdfDownloadTaskRequest.',
        ),
      ),
      adGroupIds: v.pipe(
        v.array(v.string()),
        v.description(
          'YouTube Ad Groups to download by ID. All IDs must belong to the same Advertiser or Partner specified in CreateSdfDownloadTaskRequest.',
        ),
      ),
      campaignIds: v.pipe(
        v.array(v.string()),
        v.description(
          'Campaigns to download by ID. All IDs must belong to the same Advertiser or Partner specified in CreateSdfDownloadTaskRequest.',
        ),
      ),
      insertionOrderIds: v.pipe(
        v.array(v.string()),
        v.description(
          'Insertion Orders to download by ID. All IDs must belong to the same Advertiser or Partner specified in CreateSdfDownloadTaskRequest.',
        ),
      ),
      lineItemIds: v.pipe(
        v.array(v.string()),
        v.description(
          'Line Items to download by ID. All IDs must belong to the same Advertiser or Partner specified in CreateSdfDownloadTaskRequest.',
        ),
      ),
      mediaProductIds: v.pipe(
        v.array(v.string()),
        v.description(
          'Media Products to download by ID. All IDs must belong to the same Advertiser or Partner specified in CreateSdfDownloadTaskRequest.',
        ),
      ),
    }),
  ),
  v.description('A filtering option that filters entities by their entity IDs.'),
)

export type IdFilter = v.InferOutput<typeof IdFilterSchema>

export const InventorySourceFilterSchema = v.pipe(
  v.partial(
    v.object({
      inventorySourceIds: v.pipe(
        v.array(v.string()),
        v.description(
          'Inventory Sources to download by ID. All IDs must belong to the same Advertiser or Partner specified in CreateSdfDownloadTaskRequest. Leave empty to download all Inventory Sources for the selected Advertiser or Partner.',
        ),
      ),
    }),
  ),
  v.description('A filtering option for filtering on Inventory Source entities.'),
)

export type InventorySourceFilter = v.InferOutput<typeof InventorySourceFilterSchema>

export const ParentEntityFilterSchema = v.pipe(
  v.partial(
    v.object({
      fileType: v.pipe(
        v.array(
          v.picklist([
            'FILE_TYPE_UNSPECIFIED',
            'FILE_TYPE_CAMPAIGN',
            'FILE_TYPE_MEDIA_PRODUCT',
            'FILE_TYPE_INSERTION_ORDER',
            'FILE_TYPE_LINE_ITEM',
            'FILE_TYPE_AD_GROUP',
            'FILE_TYPE_AD',
          ]),
        ),
        v.description('Required. File types that will be returned.'),
      ),
      filterIds: v.pipe(
        v.array(v.string()),
        v.description(
          'The IDs of the specified filter type. This is used to filter entities to fetch. If filter type is not `FILTER_TYPE_NONE`, at least one ID must be specified.',
        ),
      ),
      filterType: v.pipe(
        v.picklist([
          'FILTER_TYPE_UNSPECIFIED',
          'FILTER_TYPE_NONE',
          'FILTER_TYPE_ADVERTISER_ID',
          'FILTER_TYPE_CAMPAIGN_ID',
          'FILTER_TYPE_MEDIA_PRODUCT_ID',
          'FILTER_TYPE_INSERTION_ORDER_ID',
          'FILTER_TYPE_LINE_ITEM_ID',
        ]),
        v.description('Required. Filter type used to filter fetched entities.'),
      ),
    }),
  ),
  v.description(
    'A filtering option that filters on selected file types belonging to a chosen set of filter entities.',
  ),
)

export type ParentEntityFilter = v.InferOutput<typeof ParentEntityFilterSchema>

export const CreateSdfDownloadTaskRequestSchema = v.pipe(
  v.partial(
    v.object({
      advertiserId: v.pipe(
        v.string(),
        v.description('The ID of the advertiser to download SDF for.'),
      ),
      idFilter: v.pipe(IdFilterSchema, v.description('Filters on entities by their entity IDs.')),
      inventorySourceFilter: v.pipe(
        InventorySourceFilterSchema,
        v.description('Filters on Inventory Sources by their IDs.'),
      ),
      parentEntityFilter: v.pipe(
        ParentEntityFilterSchema,
        v.description(
          'Filters on selected file types. The entities in each file are filtered by a chosen set of filter entities. The filter entities must be the same type as, or a parent type of, the selected file types.',
        ),
      ),
      partnerId: v.pipe(v.string(), v.description('The ID of the partner to download SDF for.')),
      version: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'Required. The SDF version of the downloaded file. If set to `SDF_VERSION_UNSPECIFIED`, this will default to the version specified by the advertiser or partner identified by `root_id`. An advertiser inherits its SDF version from its partner unless configured otherwise.',
        ),
      ),
    }),
  ),
  v.description('Request message for [SdfDownloadTaskService.CreateSdfDownloadTask].'),
)

export type CreateSdfDownloadTaskRequest = v.InferOutput<typeof CreateSdfDownloadTaskRequestSchema>

export const ExitEventSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the click tag of the exit event. The name must be unique within one creative. Leave it empty or unset for creatives containing image assets only.',
        ),
      ),
      reportingName: v.pipe(
        v.string(),
        v.description(
          'The name used to identify this event in reports. Leave it empty or unset for creatives containing image assets only.',
        ),
      ),
      type: v.pipe(
        v.picklist([
          'EXIT_EVENT_TYPE_UNSPECIFIED',
          'EXIT_EVENT_TYPE_DEFAULT',
          'EXIT_EVENT_TYPE_BACKUP',
        ]),
        v.description('Required. The type of the exit event.'),
      ),
      url: v.pipe(
        v.string(),
        v.description(
          'Required. The click through URL of the exit event. This is required when type is: * `EXIT_EVENT_TYPE_DEFAULT` * `EXIT_EVENT_TYPE_BACKUP`',
        ),
      ),
    }),
  ),
  v.description('Exit event of the creative.'),
)

export type ExitEvent = v.InferOutput<typeof ExitEventSchema>

export const ObaIconSchema = v.pipe(
  v.partial(
    v.object({
      clickTrackingUrl: v.pipe(
        v.string(),
        v.description(
          'Required. The click tracking URL of the OBA icon. Only URLs of the following domains are allowed: * https://info.evidon.com * https://l.betrad.com',
        ),
      ),
      dimensions: v.pipe(DimensionsSchema, v.description('The dimensions of the OBA icon.')),
      landingPageUrl: v.pipe(
        v.string(),
        v.description(
          'Required. The landing page URL of the OBA icon. Only URLs of the following domains are allowed: * https://info.evidon.com * https://l.betrad.com',
        ),
      ),
      position: v.pipe(
        v.picklist([
          'OBA_ICON_POSITION_UNSPECIFIED',
          'OBA_ICON_POSITION_UPPER_RIGHT',
          'OBA_ICON_POSITION_UPPER_LEFT',
          'OBA_ICON_POSITION_LOWER_RIGHT',
          'OBA_ICON_POSITION_LOWER_LEFT',
        ]),
        v.description('The position of the OBA icon on the creative.'),
      ),
      program: v.pipe(
        v.string(),
        v.description('The program of the OBA icon. For example: “AdChoices”.'),
      ),
      resourceMimeType: v.pipe(
        v.string(),
        v.description('The MIME type of the OBA icon resource.'),
      ),
      resourceUrl: v.pipe(v.string(), v.description('The URL of the OBA icon resource.')),
      viewTrackingUrl: v.pipe(
        v.string(),
        v.description(
          'Required. The view tracking URL of the OBA icon. Only URLs of the following domains are allowed: * https://info.evidon.com * https://l.betrad.com',
        ),
      ),
    }),
  ),
  v.description('OBA Icon for a Creative'),
)

export type ObaIcon = v.InferOutput<typeof ObaIconSchema>

export const ExchangeReviewStatusSchema = v.pipe(
  v.partial(
    v.object({
      exchange: v.pipe(
        v.picklist([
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
        ]),
        v.description('The exchange reviewing the creative.'),
      ),
      status: v.pipe(
        v.picklist([
          'REVIEW_STATUS_UNSPECIFIED',
          'REVIEW_STATUS_APPROVED',
          'REVIEW_STATUS_REJECTED',
          'REVIEW_STATUS_PENDING',
        ]),
        v.description('Status of the exchange review.'),
      ),
    }),
  ),
  v.description('Exchange review status for the creative.'),
)

export type ExchangeReviewStatus = v.InferOutput<typeof ExchangeReviewStatusSchema>

export const PublisherReviewStatusSchema = v.pipe(
  v.partial(
    v.object({
      publisherName: v.pipe(v.string(), v.description('The publisher reviewing the creative.')),
      status: v.pipe(
        v.picklist([
          'REVIEW_STATUS_UNSPECIFIED',
          'REVIEW_STATUS_APPROVED',
          'REVIEW_STATUS_REJECTED',
          'REVIEW_STATUS_PENDING',
        ]),
        v.description('Status of the publisher review.'),
      ),
    }),
  ),
  v.description('Publisher review status for the creative.'),
)

export type PublisherReviewStatus = v.InferOutput<typeof PublisherReviewStatusSchema>

export const ReviewStatusInfoSchema = v.pipe(
  v.partial(
    v.object({
      approvalStatus: v.pipe(
        v.picklist([
          'APPROVAL_STATUS_UNSPECIFIED',
          'APPROVAL_STATUS_PENDING_NOT_SERVABLE',
          'APPROVAL_STATUS_PENDING_SERVABLE',
          'APPROVAL_STATUS_APPROVED_SERVABLE',
          'APPROVAL_STATUS_REJECTED_NOT_SERVABLE',
        ]),
        v.description(
          'Represents the basic approval needed for a creative to begin serving. Summary of creative_and_landing_page_review_status and content_and_policy_review_status.',
        ),
      ),
      contentAndPolicyReviewStatus: v.pipe(
        v.picklist([
          'REVIEW_STATUS_UNSPECIFIED',
          'REVIEW_STATUS_APPROVED',
          'REVIEW_STATUS_REJECTED',
          'REVIEW_STATUS_PENDING',
        ]),
        v.description('Content and policy review status for the creative.'),
      ),
      creativeAndLandingPageReviewStatus: v.pipe(
        v.picklist([
          'REVIEW_STATUS_UNSPECIFIED',
          'REVIEW_STATUS_APPROVED',
          'REVIEW_STATUS_REJECTED',
          'REVIEW_STATUS_PENDING',
        ]),
        v.description('Creative and landing page review status for the creative.'),
      ),
      exchangeReviewStatuses: v.pipe(
        v.array(ExchangeReviewStatusSchema),
        v.description('Exchange review statuses for the creative.'),
      ),
      publisherReviewStatuses: v.pipe(
        v.array(PublisherReviewStatusSchema),
        v.description('Publisher review statuses for the creative.'),
      ),
    }),
  ),
  v.description('Review statuses for the creative.'),
)

export type ReviewStatusInfo = v.InferOutput<typeof ReviewStatusInfoSchema>

export const ThirdPartyUrlSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.picklist([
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
        ]),
        v.description('The type of interaction needs to be tracked by the tracking URL'),
      ),
      url: v.pipe(
        v.string(),
        v.description(
          'Tracking URL used to track the interaction. Provide a URL with optional path or query string, beginning with `https:`. For example, https://www.example.com/path',
        ),
      ),
    }),
  ),
  v.description(
    'Tracking URLs from third parties to track interactions with an audio or a video creative.',
  ),
)

export type ThirdPartyUrl = v.InferOutput<typeof ThirdPartyUrlSchema>

export const TimerEventSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Required. The name of the timer event.')),
      reportingName: v.pipe(
        v.string(),
        v.description('Required. The name used to identify this timer event in reports.'),
      ),
    }),
  ),
  v.description('Timer event of the creative.'),
)

export type TimerEvent = v.InferOutput<typeof TimerEventSchema>

export const TranscodeSchema = v.pipe(
  v.partial(
    v.object({
      audioBitRateKbps: v.pipe(
        v.string(),
        v.description(
          'The bit rate for the audio stream of the transcoded video, or the bit rate for the transcoded audio, in kilobits per second.',
        ),
      ),
      audioSampleRateHz: v.pipe(
        v.string(),
        v.description(
          'The sample rate for the audio stream of the transcoded video, or the sample rate for the transcoded audio, in hertz.',
        ),
      ),
      bitRateKbps: v.pipe(
        v.string(),
        v.description('The transcoding bit rate of the transcoded video, in kilobits per second.'),
      ),
      dimensions: v.pipe(
        DimensionsSchema,
        v.description('The dimensions of the transcoded video.'),
      ),
      fileSizeBytes: v.pipe(
        v.string(),
        v.description('The size of the transcoded file, in bytes.'),
      ),
      frameRate: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('The frame rate of the transcoded video, in frames per second.'),
      ),
      mimeType: v.pipe(v.string(), v.description('The MIME type of the transcoded file.')),
      name: v.pipe(v.string(), v.description('The name of the transcoded file.')),
      transcoded: v.pipe(
        v.boolean(),
        v.description('Indicates if the transcoding was successful.'),
      ),
    }),
  ),
  v.description('Represents information about the transcoded audio or video file.'),
)

export type Transcode = v.InferOutput<typeof TranscodeSchema>

export const UniversalAdIdSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('The unique creative identifier.')),
      registry: v.pipe(
        v.picklist([
          'UNIVERSAL_AD_REGISTRY_UNSPECIFIED',
          'UNIVERSAL_AD_REGISTRY_OTHER',
          'UNIVERSAL_AD_REGISTRY_AD_ID',
          'UNIVERSAL_AD_REGISTRY_CLEARCAST',
          'UNIVERSAL_AD_REGISTRY_DV360',
          'UNIVERSAL_AD_REGISTRY_CM',
        ]),
        v.description('The registry provides unique creative identifiers.'),
      ),
    }),
  ),
  v.description(
    'A creative identifier provided by a registry that is unique across all platforms. This is part of the VAST 4.0 standard.',
  ),
)

export type UniversalAdId = v.InferOutput<typeof UniversalAdIdSchema>

export const CreativeSchema = v.pipe(
  v.partial(
    v.object({
      additionalDimensions: v.pipe(
        v.array(DimensionsSchema),
        v.description(
          'Additional dimensions. Applicable when creative_type is one of: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE` * `CREATIVE_TYPE_NATIVE` * `CREATIVE_TYPE_NATIVE_SITE_SQUARE` * `CREATIVE_TYPE_LIGHTBOX` * `CREATIVE_TYPE_PUBLISHER_HOSTED` If this field is specified, width_pixels and height_pixels are both required and must be greater than or equal to 0.',
        ),
      ),
      advertiserId: v.pipe(
        v.string(),
        v.description('Output only. The unique ID of the advertiser the creative belongs to.'),
        v.metadata({ readOnly: true }),
      ),
      appendedTag: v.pipe(
        v.string(),
        v.description('Third-party HTML tracking tag to be appended to the creative tag.'),
      ),
      assets: v.pipe(
        v.array(AssetAssociationSchema),
        v.description('Required. Assets associated to this creative.'),
      ),
      cmPlacementId: v.pipe(
        v.string(),
        v.description(
          'Output only. The unique ID of the Campaign Manager 360 placement associated with the creative. This field is only applicable for creatives that are synced from Campaign Manager.',
        ),
        v.metadata({ readOnly: true }),
      ),
      cmTrackingAd: v.pipe(
        CmTrackingAdSchema,
        v.description(
          'The Campaign Manager 360 tracking ad associated with the creative. Optional for the following creative_type when created by an advertiser that uses both Campaign Manager 360 and third-party ad serving: * `CREATIVE_TYPE_NATIVE` * `CREATIVE_TYPE_NATIVE_SITE_SQUARE` Output only for other cases.',
        ),
      ),
      companionCreativeIds: v.pipe(
        v.array(v.string()),
        v.description(
          "The IDs of companion creatives for a video creative. You can assign existing display creatives (with image or HTML5 assets) to serve surrounding the publisher's video player. Companions display around the video player while the video is playing and remain after the video has completed. Creatives contain additional dimensions can not be companion creatives. This field is only supported for following creative_type: * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_VIDEO`",
        ),
      ),
      counterEvents: v.pipe(
        v.array(CounterEventSchema),
        v.description(
          'Counter events for a rich media creative. Counters track the number of times that a user interacts with any part of a rich media creative in a specified way (mouse-overs, mouse-outs, clicks, taps, data loading, keyboard entries, etc.). Any event that can be captured in the creative can be recorded as a counter. Leave it empty or unset for creatives containing image assets only.',
        ),
      ),
      createTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The timestamp when the creative was created. Assigned by the system.',
        ),
        v.metadata({ readOnly: true }),
      ),
      creativeAttributes: v.pipe(
        v.array(
          v.picklist([
            'CREATIVE_ATTRIBUTE_UNSPECIFIED',
            'CREATIVE_ATTRIBUTE_VAST',
            'CREATIVE_ATTRIBUTE_VPAID_LINEAR',
            'CREATIVE_ATTRIBUTE_VPAID_NON_LINEAR',
          ]),
        ),
        v.description(
          'Output only. A list of attributes of the creative that is generated by the system.',
        ),
        v.metadata({ readOnly: true }),
      ),
      creativeId: v.pipe(
        v.string(),
        v.description('Output only. The unique ID of the creative. Assigned by the system.'),
        v.metadata({ readOnly: true }),
      ),
      creativeType: v.pipe(
        v.picklist([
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
        ]),
        v.description('Required. Immutable. The type of the creative.'),
      ),
      dimensions: v.pipe(
        DimensionsSchema,
        v.description(
          'Required. Primary dimensions of the creative. Applicable to all creative types. The value of width_pixels and height_pixels defaults to `0` when creative_type is one of: * `CREATIVE_TYPE_VIDEO` * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_NATIVE_VIDEO`',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'Required. The display name of the creative. Must be UTF-8 encoded with a maximum size of 240 bytes.',
        ),
      ),
      dynamic: v.pipe(
        v.boolean(),
        v.description('Output only. Indicates whether the creative is dynamic.'),
        v.metadata({ readOnly: true }),
      ),
      entityStatus: v.pipe(
        v.picklist([
          'ENTITY_STATUS_UNSPECIFIED',
          'ENTITY_STATUS_ACTIVE',
          'ENTITY_STATUS_ARCHIVED',
          'ENTITY_STATUS_DRAFT',
          'ENTITY_STATUS_PAUSED',
          'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
        ]),
        v.description(
          'Required. Controls whether or not the creative can serve. Accepted values are: * `ENTITY_STATUS_ACTIVE` * `ENTITY_STATUS_ARCHIVED` * `ENTITY_STATUS_PAUSED`',
        ),
      ),
      exitEvents: v.pipe(
        v.array(ExitEventSchema),
        v.description(
          'Required. Exit events for this creative. An exit (also known as a click tag) is any area in your creative that someone can click or tap to open an advertiser\'s landing page. Every creative must include at least one exit. You can add an exit to your creative in any of the following ways: * Use Google Web Designer\'s tap area. * Define a JavaScript variable called "clickTag". * Use the Enabler (Enabler.exit()) to track exits in rich media formats.',
        ),
      ),
      expandOnHover: v.pipe(
        v.boolean(),
        v.description(
          'Optional. Indicates the creative will automatically expand on hover. Optional and only valid for third-party expandable creatives. Third-party expandable creatives are creatives with following hosting source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_EXPANDABLE`',
        ),
      ),
      expandingDirection: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'Optional. Specifies the expanding direction of the creative. Required and only valid for third-party expandable creatives. Third-party expandable creatives are creatives with following hosting source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_EXPANDABLE`',
        ),
      ),
      hostingSource: v.pipe(
        v.picklist([
          'HOSTING_SOURCE_UNSPECIFIED',
          'HOSTING_SOURCE_CM',
          'HOSTING_SOURCE_THIRD_PARTY',
          'HOSTING_SOURCE_HOSTED',
          'HOSTING_SOURCE_RICH_MEDIA',
        ]),
        v.description('Required. Indicates where the creative is hosted.'),
      ),
      html5Video: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Indicates the third-party VAST tag creative requires HTML5 Video support. Output only and only valid for third-party VAST tag creatives. Third-party VAST tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_VIDEO`',
        ),
        v.metadata({ readOnly: true }),
      ),
      iasCampaignMonitoring: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether Integral Ad Science (IAS) campaign monitoring is enabled. To enable this for the creative, make sure the Advertiser.creative_config.ias_client_id has been set to your IAS client ID.',
        ),
      ),
      integrationCode: v.pipe(
        v.string(),
        v.description(
          'ID information used to link this creative to an external system. Must be UTF-8 encoded with a length of no more than 10,000 characters.',
        ),
      ),
      jsTrackerUrl: v.pipe(
        v.string(),
        v.description(
          'JavaScript measurement URL from supported third-party verification providers (ComScore, DoubleVerify, IAS, Moat). HTML script tags are not supported. This field is only writeable in following creative_type: * `CREATIVE_TYPE_NATIVE` * `CREATIVE_TYPE_NATIVE_SITE_SQUARE` * `CREATIVE_TYPE_NATIVE_VIDEO`',
        ),
      ),
      lineItemIds: v.pipe(
        v.array(v.string()),
        v.description(
          'Output only. The IDs of the line items this creative is associated with. To associate a creative to a line item, use LineItem.creative_ids instead.',
        ),
        v.metadata({ readOnly: true }),
      ),
      mediaDuration: v.pipe(
        v.string(),
        v.description(
          'Output only. Media duration of the creative. Applicable when creative_type is one of: * `CREATIVE_TYPE_VIDEO` * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_NATIVE_VIDEO` * `CREATIVE_TYPE_PUBLISHER_HOSTED`',
        ),
        v.metadata({ readOnly: true }),
      ),
      mp3Audio: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Indicates the third-party audio creative supports MP3. Output only and only valid for third-party audio creatives. Third-party audio creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_AUDIO`',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. The resource name of the creative.'),
        v.metadata({ readOnly: true }),
      ),
      notes: v.pipe(
        v.string(),
        v.description(
          'User notes for this creative. Must be UTF-8 encoded with a length of no more than 20,000 characters.',
        ),
      ),
      obaIcon: v.pipe(
        ObaIconSchema,
        v.description(
          'Specifies the OBA icon for a video creative. This field is only supported in following creative_type: * `CREATIVE_TYPE_VIDEO`',
        ),
      ),
      oggAudio: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Indicates the third-party audio creative supports OGG. Output only and only valid for third-party audio creatives. Third-party audio creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_AUDIO`',
        ),
        v.metadata({ readOnly: true }),
      ),
      progressOffset: v.pipe(
        AudioVideoOffsetSchema,
        v.description(
          'Amount of time to play the video before counting a view. This field is required when skippable is true. This field is only supported for the following creative_type: * `CREATIVE_TYPE_VIDEO`',
        ),
      ),
      requireHtml5: v.pipe(
        v.boolean(),
        v.description(
          'Optional. Indicates that the creative relies on HTML5 to render properly. Optional and only valid for third-party tag creatives. Third-party tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE`',
        ),
      ),
      requireMraid: v.pipe(
        v.boolean(),
        v.description(
          'Optional. Indicates that the creative requires MRAID (Mobile Rich Media Ad Interface Definitions system). Set this if the creative relies on mobile gestures for interactivity, such as swiping or tapping. Optional and only valid for third-party tag creatives. Third-party tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE`',
        ),
      ),
      requirePingForAttribution: v.pipe(
        v.boolean(),
        v.description(
          'Optional. Indicates that the creative will wait for a return ping for attribution. Only valid when using a Campaign Manager 360 tracking ad with a third-party ad server parameter and the ${DC_DBM_TOKEN} macro. Optional and only valid for third-party tag creatives or third-party VAST tag creatives. Third-party tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE` Third-party VAST tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_VIDEO`',
        ),
      ),
      reviewStatus: v.pipe(
        ReviewStatusInfoSchema,
        v.description('Output only. The current status of the creative review process.'),
        v.metadata({ readOnly: true }),
      ),
      skipOffset: v.pipe(
        AudioVideoOffsetSchema,
        v.description(
          'Amount of time to play the video before the skip button appears. This field is required when skippable is true. This field is only supported for the following creative_type: * `CREATIVE_TYPE_VIDEO`',
        ),
      ),
      skippable: v.pipe(
        v.boolean(),
        v.description(
          'Whether the user can choose to skip a video creative. This field is only supported for the following creative_type: * `CREATIVE_TYPE_VIDEO`',
        ),
      ),
      thirdPartyTag: v.pipe(
        v.string(),
        v.description(
          'Optional. The original third-party tag used for the creative. Required and only valid for third-party tag creatives. Third-party tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE`',
        ),
      ),
      thirdPartyUrls: v.pipe(
        v.array(ThirdPartyUrlSchema),
        v.description(
          'Tracking URLs from third parties to track interactions with a video creative. This field is only supported for the following creative_type: * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_VIDEO` * `CREATIVE_TYPE_NATIVE_VIDEO`',
        ),
      ),
      timerEvents: v.pipe(
        v.array(TimerEventSchema),
        v.description(
          'Timer custom events for a rich media creative. Timers track the time during which a user views and interacts with a specified part of a rich media creative. A creative can have multiple timer events, each timed independently. Leave it empty or unset for creatives containing image assets only.',
        ),
      ),
      trackerUrls: v.pipe(
        v.array(v.string()),
        v.description(
          "Tracking URLs for analytics providers or third-party ad technology vendors. The URLs must start with https (except on inventory that doesn't require SSL compliance). If using macros in your URL, use only macros supported by Display & Video 360. Standard URLs only, no IMG or SCRIPT tags. This field is only writeable in following creative_type: * `CREATIVE_TYPE_NATIVE` * `CREATIVE_TYPE_NATIVE_SITE_SQUARE` * `CREATIVE_TYPE_NATIVE_VIDEO`",
        ),
      ),
      transcodes: v.pipe(
        v.array(TranscodeSchema),
        v.description(
          "Output only. Audio/Video transcodes. Display & Video 360 transcodes the main asset into a number of alternative versions that use different file formats or have different properties (resolution, audio bit rate, and video bit rate), each designed for specific video players or bandwidths. These transcodes give a publisher's system more options to choose from for each impression on your video and ensures that the appropriate file serves based on the viewer’s connection and screen size. This field is only supported in following creative_type: * `CREATIVE_TYPE_VIDEO` * `CREATIVE_TYPE_NATIVE_VIDEO` * `CREATIVE_TYPE_AUDIO`",
        ),
        v.metadata({ readOnly: true }),
      ),
      universalAdId: v.pipe(
        UniversalAdIdSchema,
        v.description(
          'Optional. An optional creative identifier provided by a registry that is unique across all platforms. Universal Ad ID is part of the VAST 4.0 standard. It can be modified after the creative is created. This field is only supported for the following creative_type: * `CREATIVE_TYPE_VIDEO`',
        ),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The timestamp when the creative was last updated, either by the user or system (e.g. creative review). Assigned by the system.',
        ),
        v.metadata({ readOnly: true }),
      ),
      vastTagUrl: v.pipe(
        v.string(),
        v.description(
          'Optional. The URL of the VAST tag for a third-party VAST tag creative. Required and only valid for third-party VAST tag creatives. Third-party VAST tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_VIDEO`',
        ),
      ),
      vpaid: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Indicates the third-party VAST tag creative requires VPAID (Digital Video Player-Ad Interface). Output only and only valid for third-party VAST tag creatives. Third-party VAST tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_VIDEO`',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A single Creative.'),
)

export type Creative = v.InferOutput<typeof CreativeSchema>

export const InventorySourceDisplayCreativeConfigSchema = v.pipe(
  v.partial(
    v.object({
      creativeSize: v.pipe(
        DimensionsSchema,
        v.description(
          'The size requirements for display creatives that can be assigned to the inventory source.',
        ),
      ),
    }),
  ),
  v.description('The configuration for display creatives.'),
)

export type InventorySourceDisplayCreativeConfig = v.InferOutput<
  typeof InventorySourceDisplayCreativeConfigSchema
>

export const InventorySourceVideoCreativeConfigSchema = v.pipe(
  v.partial(
    v.object({
      duration: v.pipe(
        v.string(),
        v.description(
          'The duration requirements for the video creatives that can be assigned to the inventory source.',
        ),
      ),
    }),
  ),
  v.description('The configuration for video creatives.'),
)

export type InventorySourceVideoCreativeConfig = v.InferOutput<
  typeof InventorySourceVideoCreativeConfigSchema
>

export const CreativeConfigSchema = v.pipe(
  v.partial(
    v.object({
      creativeType: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'The type of creative that can be assigned to the inventory source. Only the following types are supported: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_VIDEO`',
        ),
      ),
      displayCreativeConfig: v.pipe(
        InventorySourceDisplayCreativeConfigSchema,
        v.description(
          'The configuration for display creatives. Applicable when creative_type is `CREATIVE_TYPE_STANDARD`.',
        ),
      ),
      videoCreativeConfig: v.pipe(
        InventorySourceVideoCreativeConfigSchema,
        v.description(
          'The configuration for video creatives. Applicable when creative_type is `CREATIVE_TYPE_VIDEO`.',
        ),
      ),
    }),
  ),
  v.description('Creative requirements configuration for the inventory source.'),
)

export type CreativeConfig = v.InferOutput<typeof CreativeConfigSchema>

export const CustomBiddingModelDetailsSchema = v.pipe(
  v.partial(
    v.object({
      advertiserId: v.pipe(v.string(), v.description('The unique ID of the relevant advertiser.')),
      readinessState: v.pipe(
        v.picklist([
          'READINESS_STATE_UNSPECIFIED',
          'READINESS_STATE_ACTIVE',
          'READINESS_STATE_INSUFFICIENT_DATA',
          'READINESS_STATE_TRAINING',
          'READINESS_STATE_NO_VALID_SCRIPT',
        ]),
        v.description('The readiness state of custom bidding model.'),
      ),
      suspensionState: v.pipe(
        v.picklist([
          'SUSPENSION_STATE_UNSPECIFIED',
          'SUSPENSION_STATE_ENABLED',
          'SUSPENSION_STATE_DORMANT',
          'SUSPENSION_STATE_SUSPENDED',
        ]),
        v.description('Output only. The suspension state of custom bidding model.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('The details of a custom bidding algorithm model for a single shared advertiser.'),
)

export type CustomBiddingModelDetails = v.InferOutput<typeof CustomBiddingModelDetailsSchema>

export const CustomBiddingAlgorithmSchema = v.pipe(
  v.partial(
    v.object({
      advertiserId: v.pipe(
        v.string(),
        v.description(
          'Immutable. The unique ID of the advertiser that owns the custom bidding algorithm.',
        ),
      ),
      customBiddingAlgorithmId: v.pipe(
        v.string(),
        v.description(
          'Output only. The unique ID of the custom bidding algorithm. Assigned by the system.',
        ),
        v.metadata({ readOnly: true }),
      ),
      customBiddingAlgorithmType: v.pipe(
        v.picklist([
          'CUSTOM_BIDDING_ALGORITHM_TYPE_UNSPECIFIED',
          'SCRIPT_BASED',
          'ADS_DATA_HUB_BASED',
          'GOAL_BUILDER_BASED',
        ]),
        v.description('Required. Immutable. The type of custom bidding algorithm.'),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'Required. The display name of the custom bidding algorithm. Must be UTF-8 encoded with a maximum size of 240 bytes.',
        ),
      ),
      entityStatus: v.pipe(
        v.picklist([
          'ENTITY_STATUS_UNSPECIFIED',
          'ENTITY_STATUS_ACTIVE',
          'ENTITY_STATUS_ARCHIVED',
          'ENTITY_STATUS_DRAFT',
          'ENTITY_STATUS_PAUSED',
          'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
        ]),
        v.description(
          'Controls whether or not the custom bidding algorithm can be used as a bidding strategy. Accepted values are: * `ENTITY_STATUS_ACTIVE` * `ENTITY_STATUS_ARCHIVED`',
        ),
      ),
      modelDetails: v.pipe(
        v.array(CustomBiddingModelDetailsSchema),
        v.description(
          'Output only. The details of custom bidding models for each advertiser who has access. This field may only include the details of the queried advertiser if the algorithm [`owner`](/display-video/api/reference/rest/v1/customBiddingAlgorithms#CustomBiddingAlgorithm.FIELDS.oneof_owner) is a partner and is being retrieved using an advertiser [`accessor`](/display-video/api/reference/rest/v1/customBiddingAlgorithms/list#body.QUERY_PARAMETERS.oneof_accessor).',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. The resource name of the custom bidding algorithm.'),
        v.metadata({ readOnly: true }),
      ),
      partnerId: v.pipe(
        v.string(),
        v.description(
          'Immutable. The unique ID of the partner that owns the custom bidding algorithm.',
        ),
      ),
      sharedAdvertiserIds: v.pipe(
        v.array(v.string()),
        v.description(
          'The IDs of the advertisers who have access to this algorithm. If advertiser_id is set, this field will only consist of that value. This field will not be set if the algorithm [`owner`](/display-video/api/reference/rest/v1/customBiddingAlgorithms#CustomBiddingAlgorithm.FIELDS.oneof_owner) is a partner and is being retrieved using an advertiser [`accessor`](/display-video/api/reference/rest/v1/customBiddingAlgorithms/list#body.QUERY_PARAMETERS.oneof_accessor).',
        ),
      ),
    }),
  ),
  v.description('A single custom bidding algorithm.'),
)

export type CustomBiddingAlgorithm = v.InferOutput<typeof CustomBiddingAlgorithmSchema>

export const ScriptErrorSchema = v.pipe(
  v.partial(
    v.object({
      column: v.pipe(
        v.string(),
        v.description('The column number in the script where the error was thrown.'),
      ),
      errorCode: v.pipe(
        v.picklist([
          'ERROR_CODE_UNSPECIFIED',
          'SYNTAX_ERROR',
          'DEPRECATED_SYNTAX',
          'INTERNAL_ERROR',
        ]),
        v.description('The type of error.'),
      ),
      errorMessage: v.pipe(v.string(), v.description('The detailed error message.')),
      line: v.pipe(
        v.string(),
        v.description('The line number in the script where the error was thrown.'),
      ),
    }),
  ),
  v.description('An error message for a custom bidding script.'),
)

export type ScriptError = v.InferOutput<typeof ScriptErrorSchema>

export const CustomBiddingScriptRefSchema = v.pipe(
  v.partial(
    v.object({
      resourceName: v.pipe(
        v.string(),
        v.description(
          'A resource name to be used in media.download to Download the script files. Or media.upload to Upload the script files. Resource names have the format `customBiddingAlgorithms/{custom_bidding_algorithm_id}/scriptRef/{ref_id}`.',
        ),
      ),
    }),
  ),
  v.description('The reference to the uploaded custom bidding script file.'),
)

export type CustomBiddingScriptRef = v.InferOutput<typeof CustomBiddingScriptRefSchema>

export const CustomBiddingScriptSchema = v.pipe(
  v.partial(
    v.object({
      active: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Whether the script is currently being used for scoring by the parent algorithm.',
        ),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the script was created.'),
        v.metadata({ readOnly: true }),
      ),
      customBiddingAlgorithmId: v.pipe(
        v.string(),
        v.description(
          'Output only. The unique ID of the custom bidding algorithm the script belongs to.',
        ),
        v.metadata({ readOnly: true }),
      ),
      customBiddingScriptId: v.pipe(
        v.string(),
        v.description('Output only. The unique ID of the custom bidding script.'),
        v.metadata({ readOnly: true }),
      ),
      errors: v.pipe(
        v.array(ScriptErrorSchema),
        v.description(
          'Output only. Error details of a rejected custom bidding script. This field will only be populated when Script.state is REJECTED.',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. The resource name of the custom bidding script.'),
        v.metadata({ readOnly: true }),
      ),
      script: v.pipe(
        CustomBiddingScriptRefSchema,
        v.description('The reference to the uploaded script file.'),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'ACCEPTED', 'REJECTED', 'PENDING']),
        v.description('Output only. The state of the custom bidding script.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A single custom bidding script.'),
)

export type CustomBiddingScript = v.InferOutput<typeof CustomBiddingScriptSchema>

export const CustomLabelSchema = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(
        v.picklist([
          'CUSTOM_LABEL_KEY_UNSPECIFIED',
          'CUSTOM_LABEL_KEY_0',
          'CUSTOM_LABEL_KEY_1',
          'CUSTOM_LABEL_KEY_2',
          'CUSTOM_LABEL_KEY_3',
          'CUSTOM_LABEL_KEY_4',
        ]),
        v.description('The key of the label.'),
      ),
      value: v.pipe(v.string(), v.description('The value of the label.')),
    }),
  ),
  v.description('The key and value of a custom label.'),
)

export type CustomLabel = v.InferOutput<typeof CustomLabelSchema>

export const CustomListSchema = v.pipe(
  v.partial(
    v.object({
      customListId: v.pipe(
        v.string(),
        v.description('Output only. The unique ID of the custom list. Assigned by the system.'),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('Output only. The display name of the custom list. .'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. The resource name of the custom list.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Describes a custom list entity, such as a custom affinity or custom intent audience list.',
  ),
)

export type CustomList = v.InferOutput<typeof CustomListSchema>

export const DeactivateManualTriggerRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request message for ManualTriggerService.DeactivateManualTrigger.'),
)

export type DeactivateManualTriggerRequest = v.InferOutput<
  typeof DeactivateManualTriggerRequestSchema
>

export const DeviceMakeModelTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description('Output only. The display name of the device make and model.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Represents a targetable device make and model. This will be populated in the device_make_model_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_DEVICE_MAKE_MODEL`.',
  ),
)

export type DeviceMakeModelTargetingOptionDetails = v.InferOutput<
  typeof DeviceMakeModelTargetingOptionDetailsSchema
>

export const DeviceTypeTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      deviceType: v.pipe(
        v.picklist([
          'DEVICE_TYPE_UNSPECIFIED',
          'DEVICE_TYPE_COMPUTER',
          'DEVICE_TYPE_CONNECTED_TV',
          'DEVICE_TYPE_SMART_PHONE',
          'DEVICE_TYPE_TABLET',
        ]),
        v.description('Output only. The device type that is used to be targeted.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Represents a targetable device type. This will be populated in the device_type_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_DEVICE_TYPE`.',
  ),
)

export type DeviceTypeTargetingOptionDetails = v.InferOutput<
  typeof DeviceTypeTargetingOptionDetailsSchema
>

export const DigitalContentLabelTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      contentRatingTier: v.pipe(
        v.picklist([
          'CONTENT_RATING_TIER_UNSPECIFIED',
          'CONTENT_RATING_TIER_UNRATED',
          'CONTENT_RATING_TIER_GENERAL',
          'CONTENT_RATING_TIER_PARENTAL_GUIDANCE',
          'CONTENT_RATING_TIER_TEENS',
          'CONTENT_RATING_TIER_MATURE',
          'CONTENT_RATING_TIER_FAMILIES',
        ]),
        v.description('Output only. An enum for the content label brand safety tiers.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Represents a targetable digital content label rating tier. This will be populated in the digital_content_label_details field of the TargetingOption when targeting_type is `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION`.',
  ),
)

export type DigitalContentLabelTargetingOptionDetails = v.InferOutput<
  typeof DigitalContentLabelTargetingOptionDetailsSchema
>

export const DisplayVideoSourceAdSchema = v.pipe(
  v.partial(
    v.object({ creativeId: v.pipe(v.string(), v.description('The ID of the source creative.')) }),
  ),
  v.description('The ad sourced from a DV360 creative.'),
)

export type DisplayVideoSourceAd = v.InferOutput<typeof DisplayVideoSourceAdSchema>

export const DuplicateLineItemRequestSchema = v.pipe(
  v.partial(
    v.object({
      targetDisplayName: v.pipe(
        v.string(),
        v.description(
          'The display name of the new line item. Must be UTF-8 encoded with a maximum size of 240 bytes.',
        ),
      ),
    }),
  ),
  v.description('Request message for LineItemService.DuplicateLineItem.'),
)

export type DuplicateLineItemRequest = v.InferOutput<typeof DuplicateLineItemRequestSchema>

export const DuplicateLineItemResponseSchema = v.partial(
  v.object({
    duplicateLineItemId: v.pipe(v.string(), v.description('The ID of the created line item.')),
  }),
)

export type DuplicateLineItemResponse = v.InferOutput<typeof DuplicateLineItemResponseSchema>

export const MobileDeviceIdListSchema = v.pipe(
  v.partial(
    v.object({
      mobileDeviceIds: v.pipe(
        v.array(v.string()),
        v.description(
          "A list of mobile device IDs defining Customer Match audience members. The size of mobile_device_ids mustn't be greater than 500,000.",
        ),
      ),
    }),
  ),
  v.description(
    'Wrapper message for a list of mobile device IDs defining Customer Match audience members.',
  ),
)

export type MobileDeviceIdList = v.InferOutput<typeof MobileDeviceIdListSchema>

export const EditCustomerMatchMembersRequestSchema = v.pipe(
  v.partial(
    v.object({
      addedContactInfoList: v.pipe(
        ContactInfoListSchema,
        v.description(
          'Input only. A list of contact information to define the members to be added.',
        ),
      ),
      addedMobileDeviceIdList: v.pipe(
        MobileDeviceIdListSchema,
        v.description('Input only. A list of mobile device IDs to define the members to be added.'),
      ),
      advertiserId: v.pipe(
        v.string(),
        v.description(
          'Required. The ID of the owner advertiser of the updated Customer Match FirstAndThirdPartyAudience.',
        ),
      ),
    }),
  ),
  v.description('Request message for FirstAndThirdPartyAudienceService.EditCustomerMatchMembers.'),
)

export type EditCustomerMatchMembersRequest = v.InferOutput<
  typeof EditCustomerMatchMembersRequestSchema
>

export const EditCustomerMatchMembersResponseSchema = v.pipe(
  v.partial(
    v.object({
      firstAndThirdPartyAudienceId: v.pipe(
        v.string(),
        v.description('Required. The ID of the updated Customer Match FirstAndThirdPartyAudience.'),
      ),
    }),
  ),
  v.description('The response of FirstAndThirdPartyAudienceService.EditCustomerMatchMembers.'),
)

export type EditCustomerMatchMembersResponse = v.InferOutput<
  typeof EditCustomerMatchMembersResponseSchema
>

export const EditGuaranteedOrderReadAccessorsRequestSchema = v.pipe(
  v.partial(
    v.object({
      addedAdvertisers: v.pipe(
        v.array(v.string()),
        v.description('The advertisers to add as read accessors to the guaranteed order.'),
      ),
      partnerId: v.pipe(
        v.string(),
        v.description('Required. The partner context in which the change is being made.'),
      ),
      readAccessInherited: v.pipe(
        v.boolean(),
        v.description(
          'Whether to give all advertisers of the read/write accessor partner read access to the guaranteed order. Only applicable if read_write_partner_id is set in the guaranteed order.',
        ),
      ),
      removedAdvertisers: v.pipe(
        v.array(v.string()),
        v.description('The advertisers to remove as read accessors to the guaranteed order.'),
      ),
    }),
  ),
  v.description('Request message for GuaranteedOrderService.EditGuaranteedOrderReadAccessors.'),
)

export type EditGuaranteedOrderReadAccessorsRequest = v.InferOutput<
  typeof EditGuaranteedOrderReadAccessorsRequestSchema
>

export const EditGuaranteedOrderReadAccessorsResponseSchema = v.partial(
  v.object({
    readAccessInherited: v.pipe(
      v.boolean(),
      v.description(
        'Whether all advertisers of read_write_partner_id have read access to the guaranteed order.',
      ),
    ),
    readAdvertiserIds: v.pipe(
      v.array(v.string()),
      v.description('The IDs of advertisers with read access to the guaranteed order.'),
    ),
  }),
)

export type EditGuaranteedOrderReadAccessorsResponse = v.InferOutput<
  typeof EditGuaranteedOrderReadAccessorsResponseSchema
>

export const EditInventorySourceReadWriteAccessorsRequestAdvertisersUpdateSchema = v.pipe(
  v.partial(
    v.object({
      addedAdvertisers: v.pipe(v.array(v.string()), v.description('The advertisers to add.')),
      removedAdvertisers: v.pipe(v.array(v.string()), v.description('The advertisers to remove.')),
    }),
  ),
  v.description(
    'Update to the list of advertisers with read/write access to the inventory source.',
  ),
)

export type EditInventorySourceReadWriteAccessorsRequestAdvertisersUpdate = v.InferOutput<
  typeof EditInventorySourceReadWriteAccessorsRequestAdvertisersUpdateSchema
>

export const EditInventorySourceReadWriteAccessorsRequestSchema = v.pipe(
  v.partial(
    v.object({
      advertisersUpdate: v.pipe(
        EditInventorySourceReadWriteAccessorsRequestAdvertisersUpdateSchema,
        v.description(
          'The advertisers to add or remove from the list of advertisers that have read/write access to the inventory source. This change will remove an existing partner read/write accessor.',
        ),
      ),
      assignPartner: v.pipe(
        v.boolean(),
        v.description(
          'Set the partner context as read/write accessor of the inventory source. This will remove all other current read/write advertiser accessors.',
        ),
      ),
      partnerId: v.pipe(
        v.string(),
        v.description('Required. The partner context by which the accessors change is being made.'),
      ),
    }),
  ),
  v.description(
    'Request message for InventorySourceService.EditInventorySourceReadWriteAccessors.',
  ),
)

export type EditInventorySourceReadWriteAccessorsRequest = v.InferOutput<
  typeof EditInventorySourceReadWriteAccessorsRequestSchema
>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const EnvironmentTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      environment: v.pipe(
        v.picklist([
          'ENVIRONMENT_UNSPECIFIED',
          'ENVIRONMENT_WEB_OPTIMIZED',
          'ENVIRONMENT_WEB_NOT_OPTIMIZED',
          'ENVIRONMENT_APP',
        ]),
        v.description('Output only. The serving environment.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Represents a targetable environment. This will be populated in the environment_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_ENVIRONMENT`.',
  ),
)

export type EnvironmentTargetingOptionDetails = v.InferOutput<
  typeof EnvironmentTargetingOptionDetailsSchema
>

export const ExchangeConfigEnabledExchangeSchema = v.pipe(
  v.partial(
    v.object({
      exchange: v.pipe(
        v.picklist([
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
        ]),
        v.description('The enabled exchange.'),
      ),
      googleAdManagerAgencyId: v.pipe(
        v.string(),
        v.description(
          'Output only. Agency ID of Google Ad Manager. The field is only relevant when Google Ad Manager is the enabled exchange.',
        ),
        v.metadata({ readOnly: true }),
      ),
      googleAdManagerBuyerNetworkId: v.pipe(
        v.string(),
        v.description(
          'Output only. Network ID of Google Ad Manager. The field is only relevant when Google Ad Manager is the enabled exchange.',
        ),
        v.metadata({ readOnly: true }),
      ),
      seatId: v.pipe(
        v.string(),
        v.description('Output only. Seat ID of the enabled exchange.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('An enabled exchange in the partner.'),
)

export type ExchangeConfigEnabledExchange = v.InferOutput<
  typeof ExchangeConfigEnabledExchangeSchema
>

export const ExchangeConfigSchema = v.pipe(
  v.partial(
    v.object({
      enabledExchanges: v.pipe(
        v.array(ExchangeConfigEnabledExchangeSchema),
        v.description(
          'All enabled exchanges in the partner. Duplicate enabled exchanges will be ignored.',
        ),
      ),
    }),
  ),
  v.description('Settings that control which exchanges are enabled for a partner.'),
)

export type ExchangeConfig = v.InferOutput<typeof ExchangeConfigSchema>

export const ExchangeTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      exchange: v.pipe(
        v.picklist([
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
        ]),
        v.description('Output only. The type of exchange.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Represents a targetable exchange. This will be populated in the exchange_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_EXCHANGE`.',
  ),
)

export type ExchangeTargetingOptionDetails = v.InferOutput<
  typeof ExchangeTargetingOptionDetailsSchema
>

export const FirstAndThirdPartyAudienceSchema = v.pipe(
  v.partial(
    v.object({
      activeDisplayAudienceSize: v.pipe(
        v.string(),
        v.description(
          'Output only. The estimated audience size for the Display network in the past month. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only returned in GET request.',
        ),
        v.metadata({ readOnly: true }),
      ),
      appId: v.pipe(
        v.string(),
        v.description(
          'The app_id matches with the type of the mobile_device_ids being uploaded. Only applicable to audience_type `CUSTOMER_MATCH_DEVICE_ID`',
        ),
      ),
      audienceSource: v.pipe(
        v.picklist([
          'AUDIENCE_SOURCE_UNSPECIFIED',
          'DISPLAY_VIDEO_360',
          'CAMPAIGN_MANAGER',
          'AD_MANAGER',
          'SEARCH_ADS_360',
          'YOUTUBE',
          'ADS_DATA_HUB',
        ]),
        v.description('Output only. The source of the audience.'),
        v.metadata({ readOnly: true }),
      ),
      audienceType: v.pipe(
        v.picklist([
          'AUDIENCE_TYPE_UNSPECIFIED',
          'CUSTOMER_MATCH_CONTACT_INFO',
          'CUSTOMER_MATCH_DEVICE_ID',
          'CUSTOMER_MATCH_USER_ID',
          'ACTIVITY_BASED',
          'FREQUENCY_CAP',
          'TAG_BASED',
          'YOUTUBE_USERS',
          'LICENSED',
        ]),
        v.description('The type of the audience.'),
      ),
      contactInfoList: v.pipe(
        ContactInfoListSchema,
        v.description(
          'Input only. A list of contact information to define the initial audience members. Only applicable to audience_type `CUSTOMER_MATCH_CONTACT_INFO`',
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'The user-provided description of the audience. Only applicable to first party audiences.',
        ),
      ),
      displayAudienceSize: v.pipe(
        v.string(),
        v.description(
          'Output only. The estimated audience size for the Display network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only returned in GET request.',
        ),
        v.metadata({ readOnly: true }),
      ),
      displayDesktopAudienceSize: v.pipe(
        v.string(),
        v.description(
          'Output only. The estimated desktop audience size in Display network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
        ),
        v.metadata({ readOnly: true }),
      ),
      displayMobileAppAudienceSize: v.pipe(
        v.string(),
        v.description(
          'Output only. The estimated mobile app audience size in Display network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
        ),
        v.metadata({ readOnly: true }),
      ),
      displayMobileWebAudienceSize: v.pipe(
        v.string(),
        v.description(
          'Output only. The estimated mobile web audience size in Display network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
        ),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('The display name of the first and third party audience.'),
      ),
      firstAndThirdPartyAudienceId: v.pipe(
        v.string(),
        v.description(
          'Output only. The unique ID of the first and third party audience. Assigned by the system.',
        ),
        v.metadata({ readOnly: true }),
      ),
      firstAndThirdPartyAudienceType: v.pipe(
        v.picklist([
          'FIRST_AND_THIRD_PARTY_AUDIENCE_TYPE_UNSPECIFIED',
          'FIRST_AND_THIRD_PARTY_AUDIENCE_TYPE_FIRST_PARTY',
          'FIRST_AND_THIRD_PARTY_AUDIENCE_TYPE_THIRD_PARTY',
        ]),
        v.description('Whether the audience is a first or third party audience.'),
      ),
      gmailAudienceSize: v.pipe(
        v.string(),
        v.description(
          'Output only. The estimated audience size for Gmail network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
        ),
        v.metadata({ readOnly: true }),
      ),
      membershipDurationDays: v.pipe(
        v.string(),
        v.description(
          'The duration in days that an entry remains in the audience after the qualifying event. If the audience has no expiration, set the value of this field to 10000. Otherwise, the set value must be greater than 0 and less than or equal to 540. Only applicable to first party audiences. This field is required if one of the following audience_type is used: * `CUSTOMER_MATCH_CONTACT_INFO` * `CUSTOMER_MATCH_DEVICE_ID`',
        ),
      ),
      mobileDeviceIdList: v.pipe(
        MobileDeviceIdListSchema,
        v.description(
          'Input only. A list of mobile device IDs to define the initial audience members. Only applicable to audience_type `CUSTOMER_MATCH_DEVICE_ID`',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. The resource name of the first and third party audience.'),
        v.metadata({ readOnly: true }),
      ),
      youtubeAudienceSize: v.pipe(
        v.string(),
        v.description(
          'Output only. The estimated audience size for YouTube network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Describes a first or third party audience list used for targeting. First party audiences are created via usage of client data. Third party audiences are provided by Third Party data providers and can only be licensed to customers.',
  ),
)

export type FirstAndThirdPartyAudience = v.InferOutput<typeof FirstAndThirdPartyAudienceSchema>

export const LookbackWindowSchema = v.pipe(
  v.partial(
    v.object({
      clickDays: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Lookback window, in days, from the last time a given user clicked on one of your ads.',
        ),
      ),
      impressionDays: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Lookback window, in days, from the last time a given user viewed one of your ads.',
        ),
      ),
    }),
  ),
  v.description(
    'Specifies how many days into the past to look when determining whether to record a conversion.',
  ),
)

export type LookbackWindow = v.InferOutput<typeof LookbackWindowSchema>

export const FloodlightGroupSchema = v.pipe(
  v.partial(
    v.object({
      activeViewConfig: v.pipe(
        ActiveViewVideoViewabilityMetricConfigSchema,
        v.description(
          'The Active View video viewability metric configuration for the Floodlight group.',
        ),
      ),
      customVariables: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description(
          'User-defined custom variables owned by the Floodlight group. Use custom Floodlight variables to create reporting data that is tailored to your unique business needs. Custom Floodlight variables use the keys `U1=`, `U2=`, and so on, and can take any values that you choose to pass to them. You can use them to track virtually any type of data that you collect about your customers, such as the genre of movie that a customer purchases, the country to which the item is shipped, and so on. Custom Floodlight variables may not be used to pass any data that could be used or recognized as personally identifiable information (PII). Example: `custom_variables { fields { "U1": value { number_value: 123.4 }, "U2": value { string_value: "MyVariable2" }, "U3": value { string_value: "MyVariable3" } } }` Acceptable values for keys are "U1" through "U100", inclusive. String values must be less than 64 characters long, and cannot contain the following characters: `"<>`.',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('Required. The display name of the Floodlight group.'),
      ),
      floodlightGroupId: v.pipe(
        v.string(),
        v.description(
          'Output only. The unique ID of the Floodlight group. Assigned by the system.',
        ),
        v.metadata({ readOnly: true }),
      ),
      lookbackWindow: v.pipe(
        LookbackWindowSchema,
        v.description(
          'Required. The lookback window for the Floodlight group. Both click_days and impression_days are required. Acceptable values for both are `0` to `90`, inclusive.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. The resource name of the Floodlight group.'),
        v.metadata({ readOnly: true }),
      ),
      webTagType: v.pipe(
        v.picklist([
          'WEB_TAG_TYPE_UNSPECIFIED',
          'WEB_TAG_TYPE_NONE',
          'WEB_TAG_TYPE_IMAGE',
          'WEB_TAG_TYPE_DYNAMIC',
        ]),
        v.description('Required. The web tag type enabled for the Floodlight group.'),
      ),
    }),
  ),
  v.description('A single Floodlight group.'),
)

export type FloodlightGroup = v.InferOutput<typeof FloodlightGroupSchema>

export const GenderTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      gender: v.pipe(
        v.picklist(['GENDER_UNSPECIFIED', 'GENDER_MALE', 'GENDER_FEMALE', 'GENDER_UNKNOWN']),
        v.description('Output only. The gender of an audience.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Represents a targetable gender. This will be populated in the gender_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_GENDER`.',
  ),
)

export type GenderTargetingOptionDetails = v.InferOutput<typeof GenderTargetingOptionDetailsSchema>

export const GenerateDefaultLineItemRequestSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description(
          'Required. The display name of the line item. Must be UTF-8 encoded with a maximum size of 240 bytes.',
        ),
      ),
      insertionOrderId: v.pipe(
        v.string(),
        v.description(
          'Required. The unique ID of the insertion order that the line item belongs to.',
        ),
      ),
      lineItemType: v.pipe(
        v.picklist([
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
        ]),
        v.description('Required. The type of the line item.'),
      ),
      mobileApp: v.pipe(
        MobileAppSchema,
        v.description(
          'The mobile app promoted by the line item. This is applicable only when line_item_type is either `LINE_ITEM_TYPE_DISPLAY_MOBILE_APP_INSTALL` or `LINE_ITEM_TYPE_VIDEO_MOBILE_APP_INSTALL`.',
        ),
      ),
    }),
  ),
  v.description('Request message for LineItemService.GenerateDefaultLineItem.'),
)

export type GenerateDefaultLineItemRequest = v.InferOutput<
  typeof GenerateDefaultLineItemRequestSchema
>

export const GeoRegionSearchTermsSchema = v.pipe(
  v.partial(
    v.object({
      geoRegionQuery: v.pipe(
        v.string(),
        v.description(
          'The search query for the desired geo region. The query can be a prefix, e.g. "New Yor", "Seattle", "USA", etc.',
        ),
      ),
    }),
  ),
  v.description('Search terms for geo region targeting options.'),
)

export type GeoRegionSearchTerms = v.InferOutput<typeof GeoRegionSearchTermsSchema>

export const GeoRegionTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description(
          'Output only. The display name of the geographic region (e.g., "Ontario, Canada").',
        ),
        v.metadata({ readOnly: true }),
      ),
      geoRegionType: v.pipe(
        v.picklist([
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
        ]),
        v.description('Output only. The type of geographic region targeting.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Represents a targetable geographic region. This will be populated in the geo_region_details field when targeting_type is `TARGETING_TYPE_GEO_REGION`.',
  ),
)

export type GeoRegionTargetingOptionDetails = v.InferOutput<
  typeof GeoRegionTargetingOptionDetailsSchema
>

export const GoogleAudienceSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description('Output only. The display name of the Google audience. .'),
        v.metadata({ readOnly: true }),
      ),
      googleAudienceId: v.pipe(
        v.string(),
        v.description('Output only. The unique ID of the Google audience. Assigned by the system.'),
        v.metadata({ readOnly: true }),
      ),
      googleAudienceType: v.pipe(
        v.picklist([
          'GOOGLE_AUDIENCE_TYPE_UNSPECIFIED',
          'GOOGLE_AUDIENCE_TYPE_AFFINITY',
          'GOOGLE_AUDIENCE_TYPE_IN_MARKET',
          'GOOGLE_AUDIENCE_TYPE_INSTALLED_APPS',
          'GOOGLE_AUDIENCE_TYPE_NEW_MOBILE_DEVICES',
          'GOOGLE_AUDIENCE_TYPE_LIFE_EVENT',
          'GOOGLE_AUDIENCE_TYPE_EXTENDED_DEMOGRAPHIC',
        ]),
        v.description('Output only. The type of Google audience. .'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. The resource name of the google audience.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Describes a Google audience resource. Includes Google audience lists.'),
)

export type GoogleAudience = v.InferOutput<typeof GoogleAudienceSchema>

export const GoogleBytestreamMediaSchema = v.pipe(
  v.partial(
    v.object({ resourceName: v.pipe(v.string(), v.description('Name of the media resource.')) }),
  ),
  v.description('Media resource.'),
)

export type GoogleBytestreamMedia = v.InferOutput<typeof GoogleBytestreamMediaSchema>

export const GuaranteedOrderStatusSchema = v.pipe(
  v.partial(
    v.object({
      configStatus: v.pipe(
        v.picklist(['GUARANTEED_ORDER_CONFIG_STATUS_UNSPECIFIED', 'PENDING', 'COMPLETED']),
        v.description(
          'Output only. The configuration status of the guaranteed order. Acceptable values are `PENDING` and `COMPLETED`. A guaranteed order must be configured (fill in the required fields, choose creatives, and select a default campaign) before it can serve. Currently the configuration action can only be performed via UI.',
        ),
        v.metadata({ readOnly: true }),
      ),
      entityPauseReason: v.pipe(
        v.string(),
        v.description(
          'The user-provided reason for pausing this guaranteed order. Must be UTF-8 encoded with a maximum length of 100 bytes. Only applicable when entity_status is set to `ENTITY_STATUS_PAUSED`.',
        ),
      ),
      entityStatus: v.pipe(
        v.picklist([
          'ENTITY_STATUS_UNSPECIFIED',
          'ENTITY_STATUS_ACTIVE',
          'ENTITY_STATUS_ARCHIVED',
          'ENTITY_STATUS_DRAFT',
          'ENTITY_STATUS_PAUSED',
          'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
        ]),
        v.description(
          'Whether or not the guaranteed order is servable. Acceptable values are `ENTITY_STATUS_ACTIVE`, `ENTITY_STATUS_ARCHIVED`, and `ENTITY_STATUS_PAUSED`. Default value is `ENTITY_STATUS_ACTIVE`.',
        ),
      ),
    }),
  ),
  v.description('The status settings of the guaranteed order.'),
)

export type GuaranteedOrderStatus = v.InferOutput<typeof GuaranteedOrderStatusSchema>

export const GuaranteedOrderSchema = v.pipe(
  v.partial(
    v.object({
      defaultAdvertiserId: v.pipe(
        v.string(),
        v.description(
          'Output only. The ID of default advertiser of the guaranteed order. The default advertiser is either the read_write_advertiser_id or, if that is not set, the first advertiser listed in read_advertiser_ids. Otherwise, there is no default advertiser.',
        ),
        v.metadata({ readOnly: true }),
      ),
      defaultCampaignId: v.pipe(
        v.string(),
        v.description(
          'The ID of the default campaign that is assigned to the guaranteed order. The default campaign must belong to the default advertiser.',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'Required. The display name of the guaranteed order. Must be UTF-8 encoded with a maximum size of 240 bytes.',
        ),
      ),
      exchange: v.pipe(
        v.picklist([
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
        ]),
        v.description('Required. Immutable. The exchange where the guaranteed order originated.'),
      ),
      guaranteedOrderId: v.pipe(
        v.string(),
        v.description(
          'Output only. The unique identifier of the guaranteed order. The guaranteed order IDs have the format `{exchange}-{legacy_guaranteed_order_id}`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      legacyGuaranteedOrderId: v.pipe(
        v.string(),
        v.description(
          'Output only. The legacy ID of the guaranteed order. Assigned by the original exchange. The legacy ID is unique within one exchange, but is not guaranteed to be unique across all guaranteed orders. This ID is used in SDF and UI.',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. The resource name of the guaranteed order.'),
        v.metadata({ readOnly: true }),
      ),
      publisherName: v.pipe(
        v.string(),
        v.description(
          'Required. The publisher name of the guaranteed order. Must be UTF-8 encoded with a maximum size of 240 bytes.',
        ),
      ),
      readAccessInherited: v.pipe(
        v.boolean(),
        v.description(
          'Whether all advertisers of read_write_partner_id have read access to the guaranteed order. Only applicable if read_write_partner_id is set. If True, overrides read_advertiser_ids.',
        ),
      ),
      readAdvertiserIds: v.pipe(
        v.array(v.string()),
        v.description(
          'The IDs of advertisers with read access to the guaranteed order. This field must not include the advertiser assigned to read_write_advertiser_id if it is set. All advertisers in this field must belong to read_write_partner_id or the same partner as read_write_advertiser_id.',
        ),
      ),
      readWriteAdvertiserId: v.pipe(
        v.string(),
        v.description(
          'The advertiser with read/write access to the guaranteed order. This is also the default advertiser of the guaranteed order.',
        ),
      ),
      readWritePartnerId: v.pipe(
        v.string(),
        v.description('The partner with read/write access to the guaranteed order.'),
      ),
      status: v.pipe(
        GuaranteedOrderStatusSchema,
        v.description('The status settings of the guaranteed order.'),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The timestamp when the guaranteed order was last updated. Assigned by the system.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'A guaranteed order. Guaranteed orders are parent entity of guaranteed inventory sources. When creating a guaranteed inventory source, a guaranteed order ID must be assigned to the inventory source.',
  ),
)

export type GuaranteedOrder = v.InferOutput<typeof GuaranteedOrderSchema>

export const HouseholdIncomeTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      householdIncome: v.pipe(
        v.picklist([
          'HOUSEHOLD_INCOME_UNSPECIFIED',
          'HOUSEHOLD_INCOME_UNKNOWN',
          'HOUSEHOLD_INCOME_LOWER_50_PERCENT',
          'HOUSEHOLD_INCOME_TOP_41_TO_50_PERCENT',
          'HOUSEHOLD_INCOME_TOP_31_TO_40_PERCENT',
          'HOUSEHOLD_INCOME_TOP_21_TO_30_PERCENT',
          'HOUSEHOLD_INCOME_TOP_11_TO_20_PERCENT',
          'HOUSEHOLD_INCOME_TOP_10_PERCENT',
        ]),
        v.description('Output only. The household income of an audience.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Represents a targetable household income. This will be populated in the household_income_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_HOUSEHOLD_INCOME`.',
  ),
)

export type HouseholdIncomeTargetingOptionDetails = v.InferOutput<
  typeof HouseholdIncomeTargetingOptionDetailsSchema
>

export const InStreamAdSchema = v.pipe(
  v.partial(
    v.object({
      commonInStreamAttribute: v.pipe(
        CommonInStreamAttributeSchema,
        v.description('Common ad attributes.'),
      ),
      customParameters: v.pipe(
        v.record(v.string(), v.string()),
        v.description('The custom parameters to pass custom values to tracking URL template.'),
      ),
    }),
  ),
  v.description('Details for an in-stream ad.'),
)

export type InStreamAd = v.InferOutput<typeof InStreamAdSchema>

export const InsertionOrderBudgetSegmentSchema = v.pipe(
  v.partial(
    v.object({
      budgetAmountMicros: v.pipe(
        v.string(),
        v.description(
          'Required. The budget amount the insertion order will spend for the given date_range. The amount is in micros. Must be greater than 0. For example, 500000000 represents 500 standard units of the currency.',
        ),
      ),
      campaignBudgetId: v.pipe(
        v.string(),
        v.description(
          'The budget_id of the campaign budget that this insertion order budget segment is a part of.',
        ),
      ),
      dateRange: v.pipe(
        DateRangeSchema,
        v.description(
          "Required. The start and end date settings of the budget segment. They are resolved relative to the parent advertiser's time zone. * When creating a new budget segment, both `start_date` and `end_date` must be in the future. * An existing budget segment with a `start_date` in the past has a mutable `end_date` but an immutable `start_date`. * `end_date` must be the `start_date` or later, both before the year 2037.",
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'The budget segment description. It can be used to enter Purchase Order information for each budget segment and have that information printed on the invoices. Must be UTF-8 encoded.',
        ),
      ),
    }),
  ),
  v.description('Settings that control the budget of a single budget segment.'),
)

export type InsertionOrderBudgetSegment = v.InferOutput<typeof InsertionOrderBudgetSegmentSchema>

export const InsertionOrderBudgetSchema = v.pipe(
  v.partial(
    v.object({
      automationType: v.pipe(
        v.picklist([
          'INSERTION_ORDER_AUTOMATION_TYPE_UNSPECIFIED',
          'INSERTION_ORDER_AUTOMATION_TYPE_BUDGET',
          'INSERTION_ORDER_AUTOMATION_TYPE_NONE',
          'INSERTION_ORDER_AUTOMATION_TYPE_BID_BUDGET',
        ]),
        v.description(
          'The type of automation used to manage bid and budget for the insertion order. If this field is unspecified in creation, the value defaults to `INSERTION_ORDER_AUTOMATION_TYPE_NONE`.',
        ),
      ),
      budgetSegments: v.pipe(
        v.array(InsertionOrderBudgetSegmentSchema),
        v.description(
          'Required. The list of budget segments. Use a budget segment to specify a specific budget for a given period of time an insertion order is running.',
        ),
      ),
      budgetUnit: v.pipe(
        v.picklist(['BUDGET_UNIT_UNSPECIFIED', 'BUDGET_UNIT_CURRENCY', 'BUDGET_UNIT_IMPRESSIONS']),
        v.description(
          'Required. Immutable. The budget unit specifies whether the budget is currency based or impression based.',
        ),
      ),
    }),
  ),
  v.description('Settings that control how insertion order budget is allocated.'),
)

export type InsertionOrderBudget = v.InferOutput<typeof InsertionOrderBudgetSchema>

export const InsertionOrderSchema = v.pipe(
  v.partial(
    v.object({
      advertiserId: v.pipe(
        v.string(),
        v.description(
          'Output only. The unique ID of the advertiser the insertion order belongs to.',
        ),
        v.metadata({ readOnly: true }),
      ),
      bidStrategy: v.pipe(
        BiddingStrategySchema,
        v.description('The bidding strategy of the insertion order. By default, fixed_bid is set.'),
      ),
      billableOutcome: v.pipe(
        v.picklist([
          'BILLABLE_OUTCOME_UNSPECIFIED',
          'BILLABLE_OUTCOME_PAY_PER_IMPRESSION',
          'BILLABLE_OUTCOME_PAY_PER_CLICK',
          'BILLABLE_OUTCOME_PAY_PER_VIEWABLE_IMPRESSION',
        ]),
        v.description('Immutable. The billable outcome of the insertion order.'),
      ),
      budget: v.pipe(
        InsertionOrderBudgetSchema,
        v.description('Required. The budget allocation settings of the insertion order.'),
      ),
      campaignId: v.pipe(
        v.string(),
        v.description(
          'Required. Immutable. The unique ID of the campaign that the insertion order belongs to.',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'Required. The display name of the insertion order. Must be UTF-8 encoded with a maximum size of 240 bytes.',
        ),
      ),
      entityStatus: v.pipe(
        v.picklist([
          'ENTITY_STATUS_UNSPECIFIED',
          'ENTITY_STATUS_ACTIVE',
          'ENTITY_STATUS_ARCHIVED',
          'ENTITY_STATUS_DRAFT',
          'ENTITY_STATUS_PAUSED',
          'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
        ]),
        v.description(
          'Required. Controls whether or not the insertion order can spend its budget and bid on inventory. * For CreateInsertionOrder method, only `ENTITY_STATUS_DRAFT` is allowed. To activate an insertion order, use UpdateInsertionOrder method and update the status to `ENTITY_STATUS_ACTIVE` after creation. * An insertion order cannot be changed back to `ENTITY_STATUS_DRAFT` status from any other status. * An insertion order cannot be set to `ENTITY_STATUS_ACTIVE` if its parent campaign is not active.',
        ),
      ),
      frequencyCap: v.pipe(
        FrequencyCapSchema,
        v.description('Required. The frequency capping setting of the insertion order.'),
      ),
      insertionOrderId: v.pipe(
        v.string(),
        v.description('Output only. The unique ID of the insertion order. Assigned by the system.'),
        v.metadata({ readOnly: true }),
      ),
      insertionOrderType: v.pipe(
        v.picklist(['INSERTION_ORDER_TYPE_UNSPECIFIED', 'RTB', 'OVER_THE_TOP']),
        v.description(
          'The type of insertion order. If this field is unspecified in creation, the value defaults to `RTB`.',
        ),
      ),
      integrationDetails: v.pipe(
        IntegrationDetailsSchema,
        v.description('Additional integration details of the insertion order.'),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. The resource name of the insertion order.'),
        v.metadata({ readOnly: true }),
      ),
      pacing: v.pipe(
        PacingSchema,
        v.description('Required. The budget spending speed setting of the insertion order.'),
      ),
      partnerCosts: v.pipe(
        v.array(PartnerCostSchema),
        v.description(
          'The partner costs associated with the insertion order. If absent or empty in CreateInsertionOrder method, the newly created insertion order will inherit partner costs from the partner settings.',
        ),
      ),
      performanceGoal: v.pipe(
        PerformanceGoalSchema,
        v.description('Required. Performance goal of the insertion order.'),
      ),
      reservationType: v.pipe(
        v.picklist([
          'RESERVATION_TYPE_UNSPECIFIED',
          'RESERVATION_TYPE_NOT_GUARANTEED',
          'RESERVATION_TYPE_PROGRAMMATIC_GUARANTEED',
          'RESERVATION_TYPE_TAG_GUARANTEED',
          'RESERVATION_TYPE_PETRA_VIRAL',
          'RESERVATION_TYPE_INSTANT_RESERVE',
        ]),
        v.description('Output only. The reservation type of the insertion order.'),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The timestamp when the insertion order was last updated. Assigned by the system.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A single insertion order.'),
)

export type InsertionOrder = v.InferOutput<typeof InsertionOrderSchema>

export const MoneySchema = v.pipe(
  v.partial(
    v.object({
      currencyCode: v.pipe(
        v.string(),
        v.description('The three-letter currency code defined in ISO 4217.'),
      ),
      nanos: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
        ),
      ),
      units: v.pipe(
        v.string(),
        v.description(
          'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
        ),
      ),
    }),
  ),
  v.description('Represents an amount of money with its currency type.'),
)

export type Money = v.InferOutput<typeof MoneySchema>

export const RateDetailsSchema = v.pipe(
  v.partial(
    v.object({
      inventorySourceRateType: v.pipe(
        v.picklist([
          'INVENTORY_SOURCE_RATE_TYPE_UNSPECIFIED',
          'INVENTORY_SOURCE_RATE_TYPE_CPM_FIXED',
          'INVENTORY_SOURCE_RATE_TYPE_CPM_FLOOR',
          'INVENTORY_SOURCE_RATE_TYPE_CPD',
          'INVENTORY_SOURCE_RATE_TYPE_FLAT',
        ]),
        v.description(
          'The rate type. Acceptable values are `INVENTORY_SOURCE_RATE_TYPE_CPM_FIXED`, `INVENTORY_SOURCE_RATE_TYPE_CPM_FLOOR`, and `INVENTORY_SOURCE_RATE_TYPE_CPD`.',
        ),
      ),
      minimumSpend: v.pipe(
        MoneySchema,
        v.description(
          'Output only. The amount that the buyer has committed to spending on the inventory source up front. Only applicable for guaranteed inventory sources.',
        ),
        v.metadata({ readOnly: true }),
      ),
      rate: v.pipe(MoneySchema, v.description('The rate for the inventory source.')),
      unitsPurchased: v.pipe(
        v.string(),
        v.description(
          'Required for guaranteed inventory sources. The number of impressions guaranteed by the seller.',
        ),
      ),
    }),
  ),
  v.description('The rate related settings of the inventory source.'),
)

export type RateDetails = v.InferOutput<typeof RateDetailsSchema>

export const InventorySourceAccessorsAdvertiserAccessorsSchema = v.pipe(
  v.partial(
    v.object({
      advertiserIds: v.pipe(v.array(v.string()), v.description('The IDs of the advertisers.')),
    }),
  ),
  v.description('The advertisers with access to the inventory source.'),
)

export type InventorySourceAccessorsAdvertiserAccessors = v.InferOutput<
  typeof InventorySourceAccessorsAdvertiserAccessorsSchema
>

export const InventorySourceAccessorsPartnerAccessorSchema = v.pipe(
  v.partial(v.object({ partnerId: v.pipe(v.string(), v.description('The ID of the partner.')) })),
  v.description('The partner with access to the inventory source.'),
)

export type InventorySourceAccessorsPartnerAccessor = v.InferOutput<
  typeof InventorySourceAccessorsPartnerAccessorSchema
>

export const InventorySourceAccessorsSchema = v.pipe(
  v.partial(
    v.object({
      advertisers: v.pipe(
        InventorySourceAccessorsAdvertiserAccessorsSchema,
        v.description(
          'The advertisers with access to the inventory source. All advertisers must belong to the same partner.',
        ),
      ),
      partner: v.pipe(
        InventorySourceAccessorsPartnerAccessorSchema,
        v.description('The partner with access to the inventory source.'),
      ),
    }),
  ),
  v.description('The partner or advertisers with access to the inventory source.'),
)

export type InventorySourceAccessors = v.InferOutput<typeof InventorySourceAccessorsSchema>

export const InventorySourceStatusSchema = v.pipe(
  v.partial(
    v.object({
      configStatus: v.pipe(
        v.picklist([
          'INVENTORY_SOURCE_CONFIG_STATUS_UNSPECIFIED',
          'INVENTORY_SOURCE_CONFIG_STATUS_PENDING',
          'INVENTORY_SOURCE_CONFIG_STATUS_COMPLETED',
        ]),
        v.description(
          'Output only. The configuration status of the inventory source. Only applicable for guaranteed inventory sources. Acceptable values are `INVENTORY_SOURCE_CONFIG_STATUS_PENDING` and `INVENTORY_SOURCE_CONFIG_STATUS_COMPLETED`. An inventory source must be configured (fill in the required fields, choose creatives, and select a default campaign) before it can serve.',
        ),
        v.metadata({ readOnly: true }),
      ),
      entityPauseReason: v.pipe(
        v.string(),
        v.description(
          'The user-provided reason for pausing this inventory source. Must not exceed 100 characters. Only applicable when entity_status is set to `ENTITY_STATUS_PAUSED`.',
        ),
      ),
      entityStatus: v.pipe(
        v.picklist([
          'ENTITY_STATUS_UNSPECIFIED',
          'ENTITY_STATUS_ACTIVE',
          'ENTITY_STATUS_ARCHIVED',
          'ENTITY_STATUS_DRAFT',
          'ENTITY_STATUS_PAUSED',
          'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
        ]),
        v.description(
          'Whether or not the inventory source is servable. Acceptable values are `ENTITY_STATUS_ACTIVE`, `ENTITY_STATUS_ARCHIVED`, and `ENTITY_STATUS_PAUSED`. Default value is `ENTITY_STATUS_ACTIVE`.',
        ),
      ),
      sellerPauseReason: v.pipe(
        v.string(),
        v.description(
          'Output only. The seller-provided reason for pausing this inventory source. Only applicable for inventory sources synced directly from the publishers and when seller_status is set to `ENTITY_STATUS_PAUSED`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      sellerStatus: v.pipe(
        v.picklist([
          'ENTITY_STATUS_UNSPECIFIED',
          'ENTITY_STATUS_ACTIVE',
          'ENTITY_STATUS_ARCHIVED',
          'ENTITY_STATUS_DRAFT',
          'ENTITY_STATUS_PAUSED',
          'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
        ]),
        v.description(
          'Output only. The status set by the seller for the inventory source. Only applicable for inventory sources synced directly from the publishers. Acceptable values are `ENTITY_STATUS_ACTIVE` and `ENTITY_STATUS_PAUSED`.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('The status related settings of the inventory source.'),
)

export type InventorySourceStatus = v.InferOutput<typeof InventorySourceStatusSchema>

export const TimeRangeSchema = v.pipe(
  v.partial(
    v.object({
      endTime: v.pipe(
        v.string(),
        v.description('Required. The upper bound of a time range, inclusive.'),
      ),
      startTime: v.pipe(
        v.string(),
        v.description('Required. The lower bound of a time range, inclusive.'),
      ),
    }),
  ),
  v.description('A time range.'),
)

export type TimeRange = v.InferOutput<typeof TimeRangeSchema>

export const InventorySourceSchema = v.pipe(
  v.partial(
    v.object({
      commitment: v.pipe(
        v.picklist([
          'INVENTORY_SOURCE_COMMITMENT_UNSPECIFIED',
          'INVENTORY_SOURCE_COMMITMENT_GUARANTEED',
          'INVENTORY_SOURCE_COMMITMENT_NON_GUARANTEED',
        ]),
        v.description('Whether the inventory source has a guaranteed or non-guaranteed delivery.'),
      ),
      creativeConfigs: v.pipe(
        v.array(CreativeConfigSchema),
        v.description(
          'The creative requirements of the inventory source. Not applicable for auction packages.',
        ),
      ),
      dealId: v.pipe(
        v.string(),
        v.description(
          'The ID in the exchange space that uniquely identifies the inventory source. Must be unique across buyers within each exchange but not necessarily unique across exchanges.',
        ),
      ),
      deliveryMethod: v.pipe(
        v.picklist([
          'INVENTORY_SOURCE_DELIVERY_METHOD_UNSPECIFIED',
          'INVENTORY_SOURCE_DELIVERY_METHOD_PROGRAMMATIC',
          'INVENTORY_SOURCE_DELIVERY_METHOD_TAG',
        ]),
        v.description(
          'The delivery method of the inventory source. * For non-guaranteed inventory sources, the only acceptable value is `INVENTORY_SOURCE_DELIVERY_METHOD_PROGRAMMATIC`. * For guaranteed inventory sources, acceptable values are `INVENTORY_SOURCE_DELIVERY_METHOD_TAG` and `INVENTORY_SOURCE_DELIVERY_METHOD_PROGRAMMATIC`.',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'The display name of the inventory source. Must be UTF-8 encoded with a maximum size of 240 bytes.',
        ),
      ),
      exchange: v.pipe(
        v.picklist([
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
        ]),
        v.description('The exchange to which the inventory source belongs.'),
      ),
      guaranteedOrderId: v.pipe(
        v.string(),
        v.description(
          'Immutable. The ID of the guaranteed order that this inventory source belongs to. Only applicable when commitment is `INVENTORY_SOURCE_COMMITMENT_GUARANTEED`.',
        ),
      ),
      inventorySourceId: v.pipe(
        v.string(),
        v.description(
          'Output only. The unique ID of the inventory source. Assigned by the system.',
        ),
        v.metadata({ readOnly: true }),
      ),
      inventorySourceProductType: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'Output only. The product type of the inventory source, denoting the way through which it sells inventory.',
        ),
        v.metadata({ readOnly: true }),
      ),
      inventorySourceType: v.pipe(
        v.picklist([
          'INVENTORY_SOURCE_TYPE_UNSPECIFIED',
          'INVENTORY_SOURCE_TYPE_PRIVATE',
          'INVENTORY_SOURCE_TYPE_AUCTION_PACKAGE',
        ]),
        v.description('Denotes the type of the inventory source.'),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. The resource name of the inventory source.'),
        v.metadata({ readOnly: true }),
      ),
      publisherName: v.pipe(
        v.string(),
        v.description('The publisher/seller name of the inventory source.'),
      ),
      rateDetails: v.pipe(
        RateDetailsSchema,
        v.description('Required. The rate details of the inventory source.'),
      ),
      readAdvertiserIds: v.pipe(
        v.array(v.string()),
        v.description(
          'Output only. The IDs of advertisers with read-only access to the inventory source.',
        ),
        v.metadata({ readOnly: true }),
      ),
      readPartnerIds: v.pipe(
        v.array(v.string()),
        v.description(
          'Output only. The IDs of partners with read-only access to the inventory source. All advertisers of partners in this field inherit read-only access to the inventory source.',
        ),
        v.metadata({ readOnly: true }),
      ),
      readWriteAccessors: v.pipe(
        InventorySourceAccessorsSchema,
        v.description(
          'The partner or advertisers that have read/write access to the inventory source. Output only when commitment is `INVENTORY_SOURCE_COMMITMENT_GUARANTEED`, in which case the read/write accessors are inherited from the parent guaranteed order. Required when commitment is `INVENTORY_SOURCE_COMMITMENT_NON_GUARANTEED`. If commitment is `INVENTORY_SOURCE_COMMITMENT_NON_GUARANTEED` and a partner is set in this field, all advertisers under this partner will automatically have read-only access to the inventory source. These advertisers will not be included in read_advertiser_ids.',
        ),
      ),
      status: v.pipe(
        InventorySourceStatusSchema,
        v.description('The status settings of the inventory source.'),
      ),
      subSitePropertyId: v.pipe(
        v.string(),
        v.description(
          'Immutable. The unique ID of the sub-site property assigned to this inventory source.',
        ),
      ),
      timeRange: v.pipe(
        TimeRangeSchema,
        v.description('The time range when this inventory source starts and stops serving.'),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The timestamp when the inventory source was last updated. Assigned by the system.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('An inventory source.'),
)

export type InventorySource = v.InferOutput<typeof InventorySourceSchema>

export const InventorySourceGroupSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description(
          'Required. The display name of the inventory source group. Must be UTF-8 encoded with a maximum size of 240 bytes.',
        ),
      ),
      inventorySourceGroupId: v.pipe(
        v.string(),
        v.description(
          'Output only. The unique ID of the inventory source group. Assigned by the system.',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. The resource name of the inventory source group.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A collection of targetable inventory sources.'),
)

export type InventorySourceGroup = v.InferOutput<typeof InventorySourceGroupSchema>

export const InvoiceSchema = v.pipe(
  v.partial(
    v.object({
      budgetInvoiceGroupingId: v.pipe(
        v.string(),
        v.description(
          'The budget grouping ID for this invoice. This field will only be set if the invoice level of the corresponding billing profile was set to "Budget invoice grouping ID".',
        ),
      ),
      budgetSummaries: v.pipe(
        v.array(BudgetSummarySchema),
        v.description(
          'The list of summarized information for each budget associated with this invoice. This field will only be set if the invoice detail level of the corresponding billing profile was set to "Budget level PO".',
        ),
      ),
      correctedInvoiceId: v.pipe(
        v.string(),
        v.description(
          'The ID of the original invoice being adjusted by this invoice, if applicable. May appear on the invoice PDF as `Reference invoice number`. If replaced_invoice_ids is set, this field will be empty.',
        ),
      ),
      currencyCode: v.pipe(
        v.string(),
        v.description('The currency used in the invoice in ISO 4217 format.'),
      ),
      displayName: v.pipe(v.string(), v.description('The display name of the invoice.')),
      dueDate: v.pipe(DateSchema, v.description('The date when the invoice is due.')),
      invoiceId: v.pipe(v.string(), v.description('The unique ID of the invoice.')),
      invoiceType: v.pipe(
        v.picklist(['INVOICE_TYPE_UNSPECIFIED', 'INVOICE_TYPE_CREDIT', 'INVOICE_TYPE_INVOICE']),
        v.description('The type of invoice document.'),
      ),
      issueDate: v.pipe(DateSchema, v.description('The date when the invoice was issued.')),
      name: v.pipe(v.string(), v.description('The resource name of the invoice.')),
      nonBudgetMicros: v.pipe(
        v.string(),
        v.description(
          "The total amount of costs or adjustments not tied to a particular budget, in micros of the invoice's currency. For example, if currency_code is `USD`, then 1000000 represents one US dollar.",
        ),
      ),
      paymentsAccountId: v.pipe(
        v.string(),
        v.description(
          'The ID of the payments account the invoice belongs to. Appears on the invoice PDF as `Billing Account Number`.',
        ),
      ),
      paymentsProfileId: v.pipe(
        v.string(),
        v.description(
          'The ID of the payments profile the invoice belongs to. Appears on the invoice PDF as `Billing ID`.',
        ),
      ),
      pdfUrl: v.pipe(
        v.string(),
        v.description(
          'The URL to download a PDF copy of the invoice. This URL is user specific and requires a valid OAuth 2.0 access token to access. The access token must be provided in an `Authorization: Bearer` HTTP header and be authorized for one of the following scopes: * `https://www.googleapis.com/auth/display-video-mediaplanning` * `https://www.googleapis.com/auth/display-video` The URL will be valid for 7 days after retrieval of this invoice object or until this invoice is retrieved again.',
        ),
      ),
      purchaseOrderNumber: v.pipe(
        v.string(),
        v.description('Purchase order number associated with the invoice.'),
      ),
      replacedInvoiceIds: v.pipe(
        v.array(v.string()),
        v.description(
          'The ID(s) of any originally issued invoice that is being cancelled by this invoice, if applicable. Multiple invoices may be listed if those invoices are being consolidated into a single invoice. May appear on invoice PDF as `Replaced invoice numbers`. If corrected_invoice_id is set, this field will be empty.',
        ),
      ),
      serviceDateRange: v.pipe(
        DateRangeSchema,
        v.description('The service start and end dates which are covered by this invoice.'),
      ),
      subtotalAmountMicros: v.pipe(
        v.string(),
        v.description(
          "The pre-tax subtotal amount, in micros of the invoice's currency. For example, if currency_code is `USD`, then 1000000 represents one US dollar.",
        ),
      ),
      totalAmountMicros: v.pipe(
        v.string(),
        v.description(
          "The invoice total amount, in micros of the invoice's currency. For example, if currency_code is `USD`, then 1000000 represents one US dollar.",
        ),
      ),
      totalTaxAmountMicros: v.pipe(
        v.string(),
        v.description(
          "The sum of all taxes in invoice, in micros of the invoice's currency. For example, if currency_code is `USD`, then 1000000 represents one US dollar.",
        ),
      ),
    }),
  ),
  v.description('A single invoice.'),
)

export type Invoice = v.InferOutput<typeof InvoiceSchema>

export const LanguageTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description('Output only. The display name of the language (e.g., "French").'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Represents a targetable language. This will be populated in the language_details field when targeting_type is `TARGETING_TYPE_LANGUAGE`.',
  ),
)

export type LanguageTargetingOptionDetails = v.InferOutput<
  typeof LanguageTargetingOptionDetailsSchema
>

export const ListAdvertiserAssignedTargetingOptionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      assignedTargetingOptions: v.pipe(
        v.array(AssignedTargetingOptionSchema),
        v.description('The list of assigned targeting options. This list will be absent if empty.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent ListAdvertiserAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
        ),
      ),
    }),
  ),
  v.description('Response message for ListAdvertiserAssignedTargetingOptions.'),
)

export type ListAdvertiserAssignedTargetingOptionsResponse = v.InferOutput<
  typeof ListAdvertiserAssignedTargetingOptionsResponseSchema
>

export const ListAdvertisersResponseSchema = v.partial(
  v.object({
    advertisers: v.pipe(
      v.array(AdvertiserSchema),
      v.description('The list of advertisers. This list will be absent if empty.'),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListAdvertisers` method to retrieve the next page of results.',
      ),
    ),
  }),
)

export type ListAdvertisersResponse = v.InferOutput<typeof ListAdvertisersResponseSchema>

export const ListAssignedInventorySourcesResponseSchema = v.pipe(
  v.partial(
    v.object({
      assignedInventorySources: v.pipe(
        v.array(AssignedInventorySourceSchema),
        v.description('The list of assigned inventory sources. This list will be absent if empty.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListAssignedInventorySources` method to retrieve the next page of results.',
        ),
      ),
    }),
  ),
  v.description(
    'Response message for AssignedInventorySourceService.ListAssignedInventorySources.',
  ),
)

export type ListAssignedInventorySourcesResponse = v.InferOutput<
  typeof ListAssignedInventorySourcesResponseSchema
>

export const ListAssignedLocationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      assignedLocations: v.pipe(
        v.array(AssignedLocationSchema),
        v.description('The list of assigned locations. This list will be absent if empty.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListAssignedLocations` method to retrieve the next page of results.',
        ),
      ),
    }),
  ),
  v.description('Response message for AssignedLocationService.ListAssignedLocations.'),
)

export type ListAssignedLocationsResponse = v.InferOutput<
  typeof ListAssignedLocationsResponseSchema
>

export const ListCampaignAssignedTargetingOptionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      assignedTargetingOptions: v.pipe(
        v.array(AssignedTargetingOptionSchema),
        v.description('The list of assigned targeting options. This list will be absent if empty.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent ListCampaignAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
        ),
      ),
    }),
  ),
  v.description('Response message for ListCampaignAssignedTargetingOptions.'),
)

export type ListCampaignAssignedTargetingOptionsResponse = v.InferOutput<
  typeof ListCampaignAssignedTargetingOptionsResponseSchema
>

export const ListCampaignsResponseSchema = v.partial(
  v.object({
    campaigns: v.pipe(
      v.array(CampaignSchema),
      v.description('The list of campaigns. This list will be absent if empty.'),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListCampaigns` method to retrieve the next page of results.',
      ),
    ),
  }),
)

export type ListCampaignsResponse = v.InferOutput<typeof ListCampaignsResponseSchema>

export const ListChannelsResponseSchema = v.partial(
  v.object({
    channels: v.pipe(
      v.array(ChannelSchema),
      v.description('The list of channels. This list will be absent if empty.'),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListChannels` method to retrieve the next page of results.',
      ),
    ),
  }),
)

export type ListChannelsResponse = v.InferOutput<typeof ListChannelsResponseSchema>

export const ListCombinedAudiencesResponseSchema = v.partial(
  v.object({
    combinedAudiences: v.pipe(
      v.array(CombinedAudienceSchema),
      v.description('The list of combined audiences. This list will be absent if empty.'),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListCombinedAudiences` method to retrieve the next page of results.',
      ),
    ),
  }),
)

export type ListCombinedAudiencesResponse = v.InferOutput<
  typeof ListCombinedAudiencesResponseSchema
>

export const ListCreativesResponseSchema = v.partial(
  v.object({
    creatives: v.pipe(
      v.array(CreativeSchema),
      v.description('The list of creatives. This list will be absent if empty.'),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListCreativesRequest` method to retrieve the next page of results. If this field is null, it means this is the last page.',
      ),
    ),
  }),
)

export type ListCreativesResponse = v.InferOutput<typeof ListCreativesResponseSchema>

export const ListCustomBiddingAlgorithmsResponseSchema = v.partial(
  v.object({
    customBiddingAlgorithms: v.pipe(
      v.array(CustomBiddingAlgorithmSchema),
      v.description('The list of custom bidding algorithms. This list will be absent if empty.'),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListCustomBiddingAlgorithmsRequest` method to retrieve the next page of results. If this field is null, it means this is the last page.',
      ),
    ),
  }),
)

export type ListCustomBiddingAlgorithmsResponse = v.InferOutput<
  typeof ListCustomBiddingAlgorithmsResponseSchema
>

export const ListCustomBiddingScriptsResponseSchema = v.partial(
  v.object({
    customBiddingScripts: v.pipe(
      v.array(CustomBiddingScriptSchema),
      v.description('The list of custom bidding scripts. This list will be absent if empty.'),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListCustomBiddingScriptsRequest` method to retrieve the next page of results. If this field is null, it means this is the last page.',
      ),
    ),
  }),
)

export type ListCustomBiddingScriptsResponse = v.InferOutput<
  typeof ListCustomBiddingScriptsResponseSchema
>

export const ListCustomListsResponseSchema = v.partial(
  v.object({
    customLists: v.pipe(
      v.array(CustomListSchema),
      v.description('The list of custom lists. This list will be absent if empty.'),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListCustomLists` method to retrieve the next page of results.',
      ),
    ),
  }),
)

export type ListCustomListsResponse = v.InferOutput<typeof ListCustomListsResponseSchema>

export const ListFirstAndThirdPartyAudiencesResponseSchema = v.partial(
  v.object({
    firstAndThirdPartyAudiences: v.pipe(
      v.array(FirstAndThirdPartyAudienceSchema),
      v.description(
        'The list of first and third party audiences. Audience size properties will not be included. This list will be absent if empty.',
      ),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListFirstAndThirdPartyAudiences` method to retrieve the next page of results.',
      ),
    ),
  }),
)

export type ListFirstAndThirdPartyAudiencesResponse = v.InferOutput<
  typeof ListFirstAndThirdPartyAudiencesResponseSchema
>

export const ListGoogleAudiencesResponseSchema = v.partial(
  v.object({
    googleAudiences: v.pipe(
      v.array(GoogleAudienceSchema),
      v.description('The list of Google audiences. This list will be absent if empty.'),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListGoogleAudiences` method to retrieve the next page of results.',
      ),
    ),
  }),
)

export type ListGoogleAudiencesResponse = v.InferOutput<typeof ListGoogleAudiencesResponseSchema>

export const ListGuaranteedOrdersResponseSchema = v.partial(
  v.object({
    guaranteedOrders: v.pipe(
      v.array(GuaranteedOrderSchema),
      v.description('The list of guaranteed orders. This list will be absent if empty.'),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListGuaranteedOrders` method to retrieve the next page of results.',
      ),
    ),
  }),
)

export type ListGuaranteedOrdersResponse = v.InferOutput<typeof ListGuaranteedOrdersResponseSchema>

export const ListInsertionOrderAssignedTargetingOptionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      assignedTargetingOptions: v.pipe(
        v.array(AssignedTargetingOptionSchema),
        v.description('The list of assigned targeting options. This list will be absent if empty.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent ListInsertionOrderAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
        ),
      ),
    }),
  ),
  v.description('Response message for ListInsertionOrderAssignedTargetingOptions.'),
)

export type ListInsertionOrderAssignedTargetingOptionsResponse = v.InferOutput<
  typeof ListInsertionOrderAssignedTargetingOptionsResponseSchema
>

export const ListInsertionOrdersResponseSchema = v.partial(
  v.object({
    insertionOrders: v.pipe(
      v.array(InsertionOrderSchema),
      v.description('The list of insertion orders. This list will be absent if empty.'),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListInsertionOrders` method to retrieve the next page of results.',
      ),
    ),
  }),
)

export type ListInsertionOrdersResponse = v.InferOutput<typeof ListInsertionOrdersResponseSchema>

export const ListInventorySourceGroupsResponseSchema = v.pipe(
  v.partial(
    v.object({
      inventorySourceGroups: v.pipe(
        v.array(InventorySourceGroupSchema),
        v.description('The list of inventory source groups. This list will be absent if empty.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListInventorySourceGroups` method to retrieve the next page of results.',
        ),
      ),
    }),
  ),
  v.description('Response message for InventorySourceGroupService.ListInventorySourceGroups.'),
)

export type ListInventorySourceGroupsResponse = v.InferOutput<
  typeof ListInventorySourceGroupsResponseSchema
>

export const ListInventorySourcesResponseSchema = v.partial(
  v.object({
    inventorySources: v.pipe(
      v.array(InventorySourceSchema),
      v.description('The list of inventory sources. This list will be absent if empty.'),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListInventorySources` method to retrieve the next page of results.',
      ),
    ),
  }),
)

export type ListInventorySourcesResponse = v.InferOutput<typeof ListInventorySourcesResponseSchema>

export const ListInvoicesResponseSchema = v.partial(
  v.object({
    invoices: v.pipe(
      v.array(InvoiceSchema),
      v.description('The list of invoices. This list will be absent if empty.'),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListInvoices` method to retrieve the next page of results. This token will be absent if there are no more invoices to return.',
      ),
    ),
  }),
)

export type ListInvoicesResponse = v.InferOutput<typeof ListInvoicesResponseSchema>

export const ListLineItemAssignedTargetingOptionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      assignedTargetingOptions: v.pipe(
        v.array(AssignedTargetingOptionSchema),
        v.description('The list of assigned targeting options. This list will be absent if empty.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent ListLineItemAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
        ),
      ),
    }),
  ),
  v.description('Response message for ListLineItemAssignedTargetingOptions.'),
)

export type ListLineItemAssignedTargetingOptionsResponse = v.InferOutput<
  typeof ListLineItemAssignedTargetingOptionsResponseSchema
>

export const ListLineItemsResponseSchema = v.partial(
  v.object({
    lineItems: v.pipe(
      v.array(LineItemSchema),
      v.description('The list of line items. This list will be absent if empty.'),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListLineItems` method to retrieve the next page of results.',
      ),
    ),
  }),
)

export type ListLineItemsResponse = v.InferOutput<typeof ListLineItemsResponseSchema>

export const LocationListSchema = v.pipe(
  v.partial(
    v.object({
      advertiserId: v.pipe(
        v.string(),
        v.description(
          'Required. Immutable. The unique ID of the advertiser the location list belongs to.',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'Required. The display name of the location list. Must be UTF-8 encoded with a maximum size of 240 bytes.',
        ),
      ),
      locationListId: v.pipe(
        v.string(),
        v.description('Output only. The unique ID of the location list. Assigned by the system.'),
        v.metadata({ readOnly: true }),
      ),
      locationType: v.pipe(
        v.picklist([
          'TARGETING_LOCATION_TYPE_UNSPECIFIED',
          'TARGETING_LOCATION_TYPE_PROXIMITY',
          'TARGETING_LOCATION_TYPE_REGIONAL',
        ]),
        v.description(
          'Required. Immutable. The type of location. All locations in the list will share this type.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. The resource name of the location list.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A list of locations used for targeting.'),
)

export type LocationList = v.InferOutput<typeof LocationListSchema>

export const ListLocationListsResponseSchema = v.partial(
  v.object({
    locationLists: v.pipe(
      v.array(LocationListSchema),
      v.description('The list of location lists. This list will be absent if empty.'),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListLocationLists` method to retrieve the next page of results.',
      ),
    ),
  }),
)

export type ListLocationListsResponse = v.InferOutput<typeof ListLocationListsResponseSchema>

export const ManualTriggerSchema = v.pipe(
  v.partial(
    v.object({
      activationDurationMinutes: v.pipe(
        v.string(),
        v.description(
          'Required. The maximum duration of each activation in minutes. Must be between 1 and 360 inclusive. After this duration, the trigger will be automatically deactivated.',
        ),
      ),
      advertiserId: v.pipe(
        v.string(),
        v.description(
          'Required. Immutable. The unique ID of the advertiser that the manual trigger belongs to.',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'Required. The display name of the manual trigger. Must be UTF-8 encoded with a maximum size of 240 bytes.',
        ),
      ),
      latestActivationTime: v.pipe(
        v.string(),
        v.description("Output only. The timestamp of the trigger's latest activation."),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. The resource name of the manual trigger.'),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'INACTIVE', 'ACTIVE']),
        v.description(
          'Output only. The state of the manual trigger. Will be set to the `INACTIVE` state upon creation.',
        ),
        v.metadata({ readOnly: true }),
      ),
      triggerId: v.pipe(
        v.string(),
        v.description('Output only. The unique ID of the manual trigger.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A single manual trigger in Display & Video 360.'),
)

export type ManualTrigger = v.InferOutput<typeof ManualTriggerSchema>

export const ListManualTriggersResponseSchema = v.partial(
  v.object({
    manualTriggers: v.pipe(
      v.array(ManualTriggerSchema),
      v.description('The list of manual triggers. This list will be absent if empty.'),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListManualTriggers` method to retrieve the next page of results.',
      ),
    ),
  }),
)

export type ListManualTriggersResponse = v.InferOutput<typeof ListManualTriggersResponseSchema>

export const NegativeKeywordListSchema = v.pipe(
  v.partial(
    v.object({
      advertiserId: v.pipe(
        v.string(),
        v.description(
          'Output only. The unique ID of the advertiser the negative keyword list belongs to.',
        ),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'Required. The display name of the negative keyword list. Must be UTF-8 encoded with a maximum size of 255 bytes.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. The resource name of the negative keyword list.'),
        v.metadata({ readOnly: true }),
      ),
      negativeKeywordListId: v.pipe(
        v.string(),
        v.description(
          'Output only. The unique ID of the negative keyword list. Assigned by the system.',
        ),
        v.metadata({ readOnly: true }),
      ),
      targetedLineItemCount: v.pipe(
        v.string(),
        v.description(
          'Output only. Number of line items that are directly targeting this negative keyword list.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A list of negative keywords used for targeting.'),
)

export type NegativeKeywordList = v.InferOutput<typeof NegativeKeywordListSchema>

export const ListNegativeKeywordListsResponseSchema = v.pipe(
  v.partial(
    v.object({
      negativeKeywordLists: v.pipe(
        v.array(NegativeKeywordListSchema),
        v.description('The list of negative keyword lists. This list will be absent if empty.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListNegativeKeywordLists` method to retrieve the next page of results.',
        ),
      ),
    }),
  ),
  v.description('Response message for NegativeKeywordListService.ListNegativeKeywordLists.'),
)

export type ListNegativeKeywordListsResponse = v.InferOutput<
  typeof ListNegativeKeywordListsResponseSchema
>

export const ListNegativeKeywordsResponseSchema = v.pipe(
  v.partial(
    v.object({
      negativeKeywords: v.pipe(
        v.array(NegativeKeywordSchema),
        v.description('The list of negative keywords. This list will be absent if empty.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListNegativeKeywords` method to retrieve the next page of results.',
        ),
      ),
    }),
  ),
  v.description('Response message for NegativeKeywordService.ListNegativeKeywords.'),
)

export type ListNegativeKeywordsResponse = v.InferOutput<typeof ListNegativeKeywordsResponseSchema>

export const ListPartnerAssignedTargetingOptionsResponseSchema = v.partial(
  v.object({
    assignedTargetingOptions: v.pipe(
      v.array(AssignedTargetingOptionSchema),
      v.description('The list of assigned targeting options. This list will be absent if empty.'),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent ListPartnerAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
      ),
    ),
  }),
)

export type ListPartnerAssignedTargetingOptionsResponse = v.InferOutput<
  typeof ListPartnerAssignedTargetingOptionsResponseSchema
>

export const MeasurementConfigSchema = v.pipe(
  v.partial(
    v.object({
      dv360ToCmCostReportingEnabled: v.pipe(
        v.boolean(),
        v.description('Whether or not to report DV360 cost to CM360.'),
      ),
      dv360ToCmDataSharingEnabled: v.pipe(
        v.boolean(),
        v.description('Whether or not to include DV360 data in CM360 data transfer reports.'),
      ),
    }),
  ),
  v.description('Measurement settings of a partner.'),
)

export type MeasurementConfig = v.InferOutput<typeof MeasurementConfigSchema>

export const PartnerAdServerConfigSchema = v.pipe(
  v.partial(
    v.object({
      measurementConfig: v.pipe(
        MeasurementConfigSchema,
        v.description('Measurement settings of a partner.'),
      ),
    }),
  ),
  v.description('Ad server related settings of a partner.'),
)

export type PartnerAdServerConfig = v.InferOutput<typeof PartnerAdServerConfigSchema>

export const PartnerDataAccessConfigSchema = v.pipe(
  v.partial(
    v.object({
      sdfConfig: v.pipe(
        SdfConfigSchema,
        v.description(
          'Structured Data Files (SDF) settings for the partner. The SDF configuration for the partner.',
        ),
      ),
    }),
  ),
  v.description('Settings that control how partner related data may be accessed.'),
)

export type PartnerDataAccessConfig = v.InferOutput<typeof PartnerDataAccessConfigSchema>

export const PartnerGeneralConfigSchema = v.pipe(
  v.partial(
    v.object({
      currencyCode: v.pipe(
        v.string(),
        v.description("Immutable. Partner's currency in ISO 4217 format."),
      ),
      timeZone: v.pipe(
        v.string(),
        v.description(
          "Immutable. The standard TZ database name of the partner's time zone. For example, `America/New_York`. See more at: https://en.wikipedia.org/wiki/List_of_tz_database_time_zones",
        ),
      ),
    }),
  ),
  v.description('General settings of a partner.'),
)

export type PartnerGeneralConfig = v.InferOutput<typeof PartnerGeneralConfigSchema>

export const PartnerSchema = v.pipe(
  v.partial(
    v.object({
      adServerConfig: v.pipe(
        PartnerAdServerConfigSchema,
        v.description('Ad server related settings of the partner.'),
      ),
      dataAccessConfig: v.pipe(
        PartnerDataAccessConfigSchema,
        v.description('Settings that control how partner data may be accessed.'),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'The display name of the partner. Must be UTF-8 encoded with a maximum size of 240 bytes.',
        ),
      ),
      entityStatus: v.pipe(
        v.picklist([
          'ENTITY_STATUS_UNSPECIFIED',
          'ENTITY_STATUS_ACTIVE',
          'ENTITY_STATUS_ARCHIVED',
          'ENTITY_STATUS_DRAFT',
          'ENTITY_STATUS_PAUSED',
          'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
        ]),
        v.description('Output only. The status of the partner.'),
        v.metadata({ readOnly: true }),
      ),
      exchangeConfig: v.pipe(
        ExchangeConfigSchema,
        v.description('Settings that control which exchanges are enabled for the partner.'),
      ),
      generalConfig: v.pipe(
        PartnerGeneralConfigSchema,
        v.description('General settings of the partner.'),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. The resource name of the partner.'),
        v.metadata({ readOnly: true }),
      ),
      partnerId: v.pipe(
        v.string(),
        v.description('Output only. The unique ID of the partner. Assigned by the system.'),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The timestamp when the partner was last updated. Assigned by the system.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A single partner in Display & Video 360 (DV360).'),
)

export type Partner = v.InferOutput<typeof PartnerSchema>

export const ListPartnersResponseSchema = v.partial(
  v.object({
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListPartners` method to retrieve the next page of results.',
      ),
    ),
    partners: v.pipe(
      v.array(PartnerSchema),
      v.description('The list of partners. This list will be absent if empty.'),
    ),
  }),
)

export type ListPartnersResponse = v.InferOutput<typeof ListPartnersResponseSchema>

export const ListSitesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListSites` method to retrieve the next page of results.',
        ),
      ),
      sites: v.pipe(
        v.array(SiteSchema),
        v.description('The list of sites. This list will be absent if empty.'),
      ),
    }),
  ),
  v.description('Response message for SiteService.ListSites.'),
)

export type ListSitesResponse = v.InferOutput<typeof ListSitesResponseSchema>

export const NativeContentPositionTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      contentPosition: v.pipe(
        v.picklist([
          'NATIVE_CONTENT_POSITION_UNSPECIFIED',
          'NATIVE_CONTENT_POSITION_UNKNOWN',
          'NATIVE_CONTENT_POSITION_IN_ARTICLE',
          'NATIVE_CONTENT_POSITION_IN_FEED',
          'NATIVE_CONTENT_POSITION_PERIPHERAL',
          'NATIVE_CONTENT_POSITION_RECOMMENDATION',
        ]),
        v.description('Output only. The content position.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Represents a targetable native content position. This will be populated in the native_content_position_details field when targeting_type is `TARGETING_TYPE_NATIVE_CONTENT_POSITION`.',
  ),
)

export type NativeContentPositionTargetingOptionDetails = v.InferOutput<
  typeof NativeContentPositionTargetingOptionDetailsSchema
>

export const OmidTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      omid: v.pipe(
        v.picklist(['OMID_UNSPECIFIED', 'OMID_FOR_MOBILE_DISPLAY_ADS']),
        v.description('Output only. The type of Open Measurement enabled inventory.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Represents a targetable Open Measurement enabled inventory type. This will be populated in the omid_details field when targeting_type is `TARGETING_TYPE_OMID`.',
  ),
)

export type OmidTargetingOptionDetails = v.InferOutput<typeof OmidTargetingOptionDetailsSchema>

export const OnScreenPositionTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      onScreenPosition: v.pipe(
        v.picklist([
          'ON_SCREEN_POSITION_UNSPECIFIED',
          'ON_SCREEN_POSITION_UNKNOWN',
          'ON_SCREEN_POSITION_ABOVE_THE_FOLD',
          'ON_SCREEN_POSITION_BELOW_THE_FOLD',
        ]),
        v.description('Output only. The on screen position.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Represents a targetable on screen position, which could be used by display and video ads. This will be populated in the on_screen_position_details field when targeting_type is `TARGETING_TYPE_ON_SCREEN_POSITION`.',
  ),
)

export type OnScreenPositionTargetingOptionDetails = v.InferOutput<
  typeof OnScreenPositionTargetingOptionDetailsSchema
>

export const OperatingSystemTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description('Output only. The display name of the operating system.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Represents a targetable operating system. This will be populated in the operating_system_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_OPERATING_SYSTEM`.',
  ),
)

export type OperatingSystemTargetingOptionDetails = v.InferOutput<
  typeof OperatingSystemTargetingOptionDetailsSchema
>

export const ParentalStatusTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      parentalStatus: v.pipe(
        v.picklist([
          'PARENTAL_STATUS_UNSPECIFIED',
          'PARENTAL_STATUS_PARENT',
          'PARENTAL_STATUS_NOT_A_PARENT',
          'PARENTAL_STATUS_UNKNOWN',
        ]),
        v.description('Output only. The parental status of an audience.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Represents a targetable parental status. This will be populated in the parental_status_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_PARENTAL_STATUS`.',
  ),
)

export type ParentalStatusTargetingOptionDetails = v.InferOutput<
  typeof ParentalStatusTargetingOptionDetailsSchema
>

export const PoiTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description(
          'Output only. The display name of a POI(e.g. "Times Square", "Space Needle"), followed by its full address if available.',
        ),
        v.metadata({ readOnly: true }),
      ),
      latitude: v.pipe(
        v.number(),
        v.description('Output only. Latitude of the POI rounding to 6th decimal place.'),
        v.metadata({ readOnly: true }),
      ),
      longitude: v.pipe(
        v.number(),
        v.description('Output only. Longitude of the POI rounding to 6th decimal place.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Represents a targetable point of interest(POI). This will be populated in the poi_details field when targeting_type is `TARGETING_TYPE_POI`.',
  ),
)

export type PoiTargetingOptionDetails = v.InferOutput<typeof PoiTargetingOptionDetailsSchema>

export const SensitiveCategoryTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      sensitiveCategory: v.pipe(
        v.picklist([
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
        ]),
        v.description('Output only. An enum for the DV360 Sensitive category content classifier.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Represents a targetable sensitive category. This will be populated in the sensitive_category_details field of the TargetingOption when targeting_type is `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION`.',
  ),
)

export type SensitiveCategoryTargetingOptionDetails = v.InferOutput<
  typeof SensitiveCategoryTargetingOptionDetailsSchema
>

export const SubExchangeTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description('Output only. The display name of the sub-exchange.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Represents a targetable sub-exchange. This will be populated in the sub_exchange_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_SUB_EXCHANGE`.',
  ),
)

export type SubExchangeTargetingOptionDetails = v.InferOutput<
  typeof SubExchangeTargetingOptionDetailsSchema
>

export const UserRewardedContentTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      userRewardedContent: v.pipe(
        v.picklist([
          'USER_REWARDED_CONTENT_UNSPECIFIED',
          'USER_REWARDED_CONTENT_USER_REWARDED',
          'USER_REWARDED_CONTENT_NOT_USER_REWARDED',
        ]),
        v.description('Output only. User rewarded content status for video ads.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Represents a targetable user rewarded content status for video ads only. This will be populated in the user_rewarded_content_details field when targeting_type is `TARGETING_TYPE_USER_REWARDED_CONTENT`.',
  ),
)

export type UserRewardedContentTargetingOptionDetails = v.InferOutput<
  typeof UserRewardedContentTargetingOptionDetailsSchema
>

export const VideoPlayerSizeTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      videoPlayerSize: v.pipe(
        v.picklist([
          'VIDEO_PLAYER_SIZE_UNSPECIFIED',
          'VIDEO_PLAYER_SIZE_SMALL',
          'VIDEO_PLAYER_SIZE_LARGE',
          'VIDEO_PLAYER_SIZE_HD',
          'VIDEO_PLAYER_SIZE_UNKNOWN',
        ]),
        v.description('Output only. The video player size.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Represents a targetable video player size. This will be populated in the video_player_size_details field when targeting_type is `TARGETING_TYPE_VIDEO_PLAYER_SIZE`.',
  ),
)

export type VideoPlayerSizeTargetingOptionDetails = v.InferOutput<
  typeof VideoPlayerSizeTargetingOptionDetailsSchema
>

export const ViewabilityTargetingOptionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      viewability: v.pipe(
        v.picklist([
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
        ]),
        v.description('Output only. The predicted viewability percentage.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Represents a targetable viewability. This will be populated in the viewability_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_VIEWABILITY`.',
  ),
)

export type ViewabilityTargetingOptionDetails = v.InferOutput<
  typeof ViewabilityTargetingOptionDetailsSchema
>

export const TargetingOptionSchema = v.pipe(
  v.partial(
    v.object({
      ageRangeDetails: v.pipe(
        AgeRangeTargetingOptionDetailsSchema,
        v.description('Age range details.'),
      ),
      appCategoryDetails: v.pipe(
        AppCategoryTargetingOptionDetailsSchema,
        v.description('App category details.'),
      ),
      audioContentTypeDetails: v.pipe(
        AudioContentTypeTargetingOptionDetailsSchema,
        v.description('Audio content type details.'),
      ),
      authorizedSellerStatusDetails: v.pipe(
        AuthorizedSellerStatusTargetingOptionDetailsSchema,
        v.description('Authorized seller status resource details.'),
      ),
      browserDetails: v.pipe(
        BrowserTargetingOptionDetailsSchema,
        v.description('Browser details.'),
      ),
      businessChainDetails: v.pipe(
        BusinessChainTargetingOptionDetailsSchema,
        v.description('Business chain resource details.'),
      ),
      carrierAndIspDetails: v.pipe(
        CarrierAndIspTargetingOptionDetailsSchema,
        v.description('Carrier and ISP details.'),
      ),
      categoryDetails: v.pipe(
        CategoryTargetingOptionDetailsSchema,
        v.description('Category resource details.'),
      ),
      contentDurationDetails: v.pipe(
        ContentDurationTargetingOptionDetailsSchema,
        v.description('Content duration resource details.'),
      ),
      contentGenreDetails: v.pipe(
        ContentGenreTargetingOptionDetailsSchema,
        v.description('Content genre resource details.'),
      ),
      contentInstreamPositionDetails: v.pipe(
        ContentInstreamPositionTargetingOptionDetailsSchema,
        v.description('Content instream position details.'),
      ),
      contentOutstreamPositionDetails: v.pipe(
        ContentOutstreamPositionTargetingOptionDetailsSchema,
        v.description('Content outstream position details.'),
      ),
      contentStreamTypeDetails: v.pipe(
        ContentStreamTypeTargetingOptionDetailsSchema,
        v.description('Content stream type resource details.'),
      ),
      deviceMakeModelDetails: v.pipe(
        DeviceMakeModelTargetingOptionDetailsSchema,
        v.description('Device make and model resource details.'),
      ),
      deviceTypeDetails: v.pipe(
        DeviceTypeTargetingOptionDetailsSchema,
        v.description('Device type details.'),
      ),
      digitalContentLabelDetails: v.pipe(
        DigitalContentLabelTargetingOptionDetailsSchema,
        v.description('Digital content label details.'),
      ),
      environmentDetails: v.pipe(
        EnvironmentTargetingOptionDetailsSchema,
        v.description('Environment details.'),
      ),
      exchangeDetails: v.pipe(
        ExchangeTargetingOptionDetailsSchema,
        v.description('Exchange details.'),
      ),
      genderDetails: v.pipe(GenderTargetingOptionDetailsSchema, v.description('Gender details.')),
      geoRegionDetails: v.pipe(
        GeoRegionTargetingOptionDetailsSchema,
        v.description('Geographic region resource details.'),
      ),
      householdIncomeDetails: v.pipe(
        HouseholdIncomeTargetingOptionDetailsSchema,
        v.description('Household income details.'),
      ),
      languageDetails: v.pipe(
        LanguageTargetingOptionDetailsSchema,
        v.description('Language resource details.'),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. The resource name for this targeting option.'),
        v.metadata({ readOnly: true }),
      ),
      nativeContentPositionDetails: v.pipe(
        NativeContentPositionTargetingOptionDetailsSchema,
        v.description('Native content position details.'),
      ),
      omidDetails: v.pipe(
        OmidTargetingOptionDetailsSchema,
        v.description('Open Measurement enabled inventory details.'),
      ),
      onScreenPositionDetails: v.pipe(
        OnScreenPositionTargetingOptionDetailsSchema,
        v.description('On screen position details.'),
      ),
      operatingSystemDetails: v.pipe(
        OperatingSystemTargetingOptionDetailsSchema,
        v.description('Operating system resources details.'),
      ),
      parentalStatusDetails: v.pipe(
        ParentalStatusTargetingOptionDetailsSchema,
        v.description('Parental status details.'),
      ),
      poiDetails: v.pipe(PoiTargetingOptionDetailsSchema, v.description('POI resource details.')),
      sensitiveCategoryDetails: v.pipe(
        SensitiveCategoryTargetingOptionDetailsSchema,
        v.description('Sensitive Category details.'),
      ),
      subExchangeDetails: v.pipe(
        SubExchangeTargetingOptionDetailsSchema,
        v.description('Sub-exchange details.'),
      ),
      targetingOptionId: v.pipe(
        v.string(),
        v.description(
          'Output only. A unique identifier for this targeting option. The tuple {`targeting_type`, `targeting_option_id`} will be unique.',
        ),
        v.metadata({ readOnly: true }),
      ),
      targetingType: v.pipe(
        v.picklist([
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
        v.description('Output only. The type of this targeting option.'),
        v.metadata({ readOnly: true }),
      ),
      userRewardedContentDetails: v.pipe(
        UserRewardedContentTargetingOptionDetailsSchema,
        v.description('User rewarded content details.'),
      ),
      videoPlayerSizeDetails: v.pipe(
        VideoPlayerSizeTargetingOptionDetailsSchema,
        v.description('Video player size details.'),
      ),
      viewabilityDetails: v.pipe(
        ViewabilityTargetingOptionDetailsSchema,
        v.description('Viewability resource details.'),
      ),
    }),
  ),
  v.description('Represents a single targeting option, which is a targetable concept in DV360.'),
)

export type TargetingOption = v.InferOutput<typeof TargetingOptionSchema>

export const ListTargetingOptionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListTargetingOptions` method to retrieve the next page of results.',
        ),
      ),
      targetingOptions: v.pipe(
        v.array(TargetingOptionSchema),
        v.description('The list of targeting options. This list will be absent if empty.'),
      ),
    }),
  ),
  v.description('Response message for ListTargetingOptions.'),
)

export type ListTargetingOptionsResponse = v.InferOutput<typeof ListTargetingOptionsResponseSchema>

export const UserSchema = v.pipe(
  v.partial(
    v.object({
      assignedUserRoles: v.pipe(
        v.array(AssignedUserRoleSchema),
        v.description(
          'The assigned user roles. Required in CreateUser. Output only in UpdateUser. Can only be updated through BulkEditAssignedUserRoles.',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'Required. The display name of the user. Must be UTF-8 encoded with a maximum size of 240 bytes.',
        ),
      ),
      email: v.pipe(
        v.string(),
        v.description('Required. Immutable. The email address used to identify the user.'),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. The resource name of the user.'),
        v.metadata({ readOnly: true }),
      ),
      userId: v.pipe(
        v.string(),
        v.description('Output only. The unique ID of the user. Assigned by the system.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A single user in Display & Video 360.'),
)

export type User = v.InferOutput<typeof UserSchema>

export const ListUsersResponseSchema = v.partial(
  v.object({
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListUsers` method to retrieve the next page of results. This token will be absent if there are no more results to return.',
      ),
    ),
    users: v.pipe(
      v.array(UserSchema),
      v.description('The list of users. This list will be absent if empty.'),
    ),
  }),
)

export type ListUsersResponse = v.InferOutput<typeof ListUsersResponseSchema>

export const MastheadAdSchema = v.pipe(
  v.partial(
    v.object({
      autoplayVideoDuration: v.pipe(
        v.string(),
        v.description('The duration of time the video will autoplay.'),
      ),
      autoplayVideoStartMillisecond: v.pipe(
        v.string(),
        v.description(
          'The amount of time in milliseconds after which the video will start to play.',
        ),
      ),
      callToActionButtonLabel: v.pipe(
        v.string(),
        v.description('The text on the call-to-action button.'),
      ),
      callToActionFinalUrl: v.pipe(
        v.string(),
        v.description('The destination URL for the call-to-action button.'),
      ),
      callToActionTrackingUrl: v.pipe(
        v.string(),
        v.description('The tracking URL for the call-to-action button.'),
      ),
      companionYoutubeVideos: v.pipe(
        v.array(YoutubeVideoDetailsSchema),
        v.description(
          'The videos that appear next to the Masthead Ad on desktop. Can be no more than two.',
        ),
      ),
      description: v.pipe(v.string(), v.description('The description of the ad.')),
      headline: v.pipe(v.string(), v.description('The headline of the ad.')),
      showChannelArt: v.pipe(
        v.boolean(),
        v.description(
          'Whether to show a background or banner that appears at the top of a YouTube page.',
        ),
      ),
      video: v.pipe(YoutubeVideoDetailsSchema, v.description('The YouTube video used by the ad.')),
      videoAspectRatio: v.pipe(
        v.picklist([
          'VIDEO_ASPECT_RATIO_UNSPECIFIED',
          'VIDEO_ASPECT_RATIO_WIDESCREEN',
          'VIDEO_ASPECT_RATIO_FIXED_16_9',
        ]),
        v.description('The aspect ratio of the autoplaying YouTube video on the Masthead.'),
      ),
    }),
  ),
  v.description('Details for a Masthead Ad.'),
)

export type MastheadAd = v.InferOutput<typeof MastheadAdSchema>

export const NonSkippableAdSchema = v.pipe(
  v.partial(
    v.object({
      commonInStreamAttribute: v.pipe(
        CommonInStreamAttributeSchema,
        v.description('Common ad attributes.'),
      ),
      customParameters: v.pipe(
        v.record(v.string(), v.string()),
        v.description('The custom parameters to pass custom values to tracking URL template.'),
      ),
    }),
  ),
  v.description('Details for a non-skippable ad.'),
)

export type NonSkippableAd = v.InferOutput<typeof NonSkippableAdSchema>

export const VideoDiscoveryAdSchema = v.pipe(
  v.partial(
    v.object({
      description1: v.pipe(v.string(), v.description('First text line for the ad.')),
      description2: v.pipe(v.string(), v.description('Second text line for the ad.')),
      headline: v.pipe(v.string(), v.description('The headline of ad.')),
      thumbnail: v.pipe(
        v.picklist([
          'THUMBNAIL_UNSPECIFIED',
          'THUMBNAIL_DEFAULT',
          'THUMBNAIL_1',
          'THUMBNAIL_2',
          'THUMBNAIL_3',
        ]),
        v.description('Thumbnail image used in the ad.'),
      ),
      video: v.pipe(YoutubeVideoDetailsSchema, v.description('The YouTube video the ad promotes.')),
    }),
  ),
  v.description('Details for a video discovery ad.'),
)

export type VideoDiscoveryAd = v.InferOutput<typeof VideoDiscoveryAdSchema>

export const VideoPerformanceAdSchema = v.pipe(
  v.partial(
    v.object({
      actionButtonLabels: v.pipe(
        v.array(v.string()),
        v.description('The list of text assets shown on the call-to-action button.'),
      ),
      companionBanners: v.pipe(
        v.array(ImageAssetSchema),
        v.description('The list of companion banners used by this ad.'),
      ),
      customParameters: v.pipe(
        v.record(v.string(), v.string()),
        v.description('The custom parameters to pass custom values to tracking URL template.'),
      ),
      descriptions: v.pipe(
        v.array(v.string()),
        v.description('The list of descriptions shown on the call-to-action banner.'),
      ),
      displayUrlBreadcrumb1: v.pipe(
        v.string(),
        v.description('The first piece after the domain in the display URL.'),
      ),
      displayUrlBreadcrumb2: v.pipe(
        v.string(),
        v.description('The second piece after the domain in the display URL.'),
      ),
      domain: v.pipe(v.string(), v.description('The domain of the display URL.')),
      finalUrl: v.pipe(
        v.string(),
        v.description('The URL address of the webpage that people reach after they click the ad.'),
      ),
      headlines: v.pipe(
        v.array(v.string()),
        v.description('The list of headlines shown on the call-to-action banner.'),
      ),
      longHeadlines: v.pipe(
        v.array(v.string()),
        v.description('The list of lone headlines shown on the call-to-action banner.'),
      ),
      trackingUrl: v.pipe(
        v.string(),
        v.description('The URL address loaded in the background for tracking purposes.'),
      ),
      videos: v.pipe(
        v.array(YoutubeVideoDetailsSchema),
        v.description('The list of YouTube video assets used by this ad.'),
      ),
    }),
  ),
  v.description('Details for a video performance ad.'),
)

export type VideoPerformanceAd = v.InferOutput<typeof VideoPerformanceAdSchema>

export const YoutubeAdGroupAdSchema = v.pipe(
  v.partial(
    v.object({
      adGroupAdId: v.pipe(
        v.string(),
        v.description('The unique ID of the ad. Assigned by the system.'),
      ),
      adGroupId: v.pipe(
        v.string(),
        v.description('The unique ID of the ad group that the ad belongs to.'),
      ),
      adUrls: v.pipe(v.array(AdUrlSchema), v.description('List of URLs used by the ad.')),
      advertiserId: v.pipe(
        v.string(),
        v.description('The unique ID of the advertiser the ad belongs to.'),
      ),
      audioAd: v.pipe(
        AudioAdSchema,
        v.description(
          'Details of an [audio ad](//support.google.com/displayvideo/answer/6274216) used for reach marketing objectives.',
        ),
      ),
      bumperAd: v.pipe(
        BumperAdSchema,
        v.description(
          'Details of a [non-skippable short video ad](//support.google.com/displayvideo/answer/6274216), equal to or less than 6 seconds, used for reach.',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'The display name of the ad. Must be UTF-8 encoded with a maximum size of 255 bytes.',
        ),
      ),
      displayVideoSourceAd: v.pipe(
        DisplayVideoSourceAdSchema,
        v.description('Details of an ad sourced from a Display & Video 360 creative.'),
      ),
      entityStatus: v.pipe(
        v.picklist([
          'ENTITY_STATUS_UNSPECIFIED',
          'ENTITY_STATUS_ACTIVE',
          'ENTITY_STATUS_ARCHIVED',
          'ENTITY_STATUS_DRAFT',
          'ENTITY_STATUS_PAUSED',
          'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
        ]),
        v.description('The entity status of the ad.'),
      ),
      inStreamAd: v.pipe(
        InStreamAdSchema,
        v.description(
          'Details of an [in-stream ad skippable after 5 seconds](//support.google.com/displayvideo/answer/6274216), used for brand awareness or reach marketing objectives.',
        ),
      ),
      mastheadAd: v.pipe(
        MastheadAdSchema,
        v.description(
          'Details of an [ad served on the YouTube Home feed](//support.google.com/google-ads/answer/9709826).',
        ),
      ),
      name: v.pipe(v.string(), v.description('The resource name of the ad.')),
      nonSkippableAd: v.pipe(
        NonSkippableAdSchema,
        v.description(
          'Details of a [non-skippable short in-stream video ad](//support.google.com/displayvideo/answer/6274216), between 6 and 15 seconds, used for reach marketing objectives.',
        ),
      ),
      videoDiscoverAd: v.pipe(
        VideoDiscoveryAdSchema,
        v.description(
          'Details of an [ad promoting a video](//support.google.com/displayvideo/answer/6274216) that shows in places of discovery.',
        ),
      ),
      videoPerformanceAd: v.pipe(
        VideoPerformanceAdSchema,
        v.description(
          'Details of an [ad used in a video action campaign](//support.google.com/google-ads/answer/10147229) to drive actions to the business, service or product.',
        ),
      ),
    }),
  ),
  v.description('A single ad associated with a YouTube ad group.'),
)

export type YoutubeAdGroupAd = v.InferOutput<typeof YoutubeAdGroupAdSchema>

export const ListYoutubeAdGroupAdsResponseSchema = v.partial(
  v.object({
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListYoutubeAdGroupAds` method to retrieve the next page of results.',
      ),
    ),
    youtubeAdGroupAds: v.pipe(
      v.array(YoutubeAdGroupAdSchema),
      v.description('The list of ad group ads. This list will be absent if empty.'),
    ),
  }),
)

export type ListYoutubeAdGroupAdsResponse = v.InferOutput<
  typeof ListYoutubeAdGroupAdsResponseSchema
>

export const ListYoutubeAdGroupAssignedTargetingOptionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      assignedTargetingOptions: v.pipe(
        v.array(AssignedTargetingOptionSchema),
        v.description('The list of assigned targeting options. This list will be absent if empty.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent ListYoutubeAdGroupAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
        ),
      ),
    }),
  ),
  v.description('Response message for ListYoutubeAdGroupAssignedTargetingOptions.'),
)

export type ListYoutubeAdGroupAssignedTargetingOptionsResponse = v.InferOutput<
  typeof ListYoutubeAdGroupAssignedTargetingOptionsResponseSchema
>

export const ProductMatchDimensionSchema = v.pipe(
  v.partial(
    v.object({
      customLabel: v.pipe(
        CustomLabelSchema,
        v.description('The custom label to match all the products with the label.'),
      ),
      productOfferId: v.pipe(
        v.string(),
        v.description(
          'The ID of the product offer to match with a product with the same offer ID.',
        ),
      ),
    }),
  ),
  v.description('A dimension used to match products.'),
)

export type ProductMatchDimension = v.InferOutput<typeof ProductMatchDimensionSchema>

export const ProductFeedDataSchema = v.pipe(
  v.partial(
    v.object({
      isFeedDisabled: v.pipe(
        v.boolean(),
        v.description('Whether the product feed has opted-out of showing products.'),
      ),
      productMatchDimensions: v.pipe(
        v.array(ProductMatchDimensionSchema),
        v.description('A list of dimensions used to match products.'),
      ),
      productMatchType: v.pipe(
        v.picklist([
          'PRODUCT_MATCH_TYPE_UNSPECIFIED',
          'PRODUCT_MATCH_TYPE_ALL_PRODUCTS',
          'PRODUCT_MATCH_TYPE_SPECIFIC_PRODUCTS',
          'PRODUCT_MATCH_TYPE_CUSTOM_LABEL',
        ]),
        v.description('How products are selected by the product feed.'),
      ),
    }),
  ),
  v.description('The details of product feed.'),
)

export type ProductFeedData = v.InferOutput<typeof ProductFeedDataSchema>

export const YoutubeAdGroupSchema = v.pipe(
  v.partial(
    v.object({
      adGroupFormat: v.pipe(
        v.picklist([
          'YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_UNSPECIFIED',
          'YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_IN_STREAM',
          'YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_VIDEO_DISCOVERY',
          'YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_BUMPER',
          'YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_NON_SKIPPABLE_IN_STREAM',
          'YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_AUDIO',
          'YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_ACTION',
          'YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_REACH',
          'YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_MASTHEAD',
        ]),
        v.description('The format of the ads in the ad group.'),
      ),
      adGroupId: v.pipe(
        v.string(),
        v.description('The unique ID of the ad group. Assigned by the system.'),
      ),
      advertiserId: v.pipe(
        v.string(),
        v.description('The unique ID of the advertiser the ad group belongs to.'),
      ),
      biddingStrategy: v.pipe(
        YoutubeAndPartnersBiddingStrategySchema,
        v.description('The bidding strategy used by the ad group.'),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'The display name of the ad group. Must be UTF-8 encoded with a maximum size of 255 bytes.',
        ),
      ),
      entityStatus: v.pipe(
        v.picklist([
          'ENTITY_STATUS_UNSPECIFIED',
          'ENTITY_STATUS_ACTIVE',
          'ENTITY_STATUS_ARCHIVED',
          'ENTITY_STATUS_DRAFT',
          'ENTITY_STATUS_PAUSED',
          'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
        ]),
        v.description(
          "Controls whether or not the ad group can spend its budget and bid on inventory. If the ad group's parent line item is not active, the ad group can't spend its budget even if its own status is `ENTITY_STATUS_ACTIVE`.",
        ),
      ),
      lineItemId: v.pipe(
        v.string(),
        v.description('The unique ID of the line item that the ad group belongs to.'),
      ),
      name: v.pipe(v.string(), v.description('The resource name of the ad group.')),
      productFeedData: v.pipe(
        ProductFeedDataSchema,
        v.description('The settings of the product feed in this ad group.'),
      ),
      targetingExpansion: v.pipe(
        TargetingExpansionConfigSchema,
        v.description(
          'The [targeting expansion](https://support.google.com/displayvideo/answer/10191558) settings of the ad group. This config is only applicable when eligible audience list targeting is assigned to the ad group.',
        ),
      ),
      youtubeAdIds: v.pipe(
        v.array(v.string()),
        v.description('The IDs of the youtube_ad_group_ad resources associated with the ad group.'),
      ),
    }),
  ),
  v.description('A single YouTube ad group associated with a YouTube and Partners line item.'),
)

export type YoutubeAdGroup = v.InferOutput<typeof YoutubeAdGroupSchema>

export const ListYoutubeAdGroupsResponseSchema = v.partial(
  v.object({
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListYoutubeAdGroups` method to retrieve the next page of results.',
      ),
    ),
    youtubeAdGroups: v.pipe(
      v.array(YoutubeAdGroupSchema),
      v.description('The list of ad groups. This list will be absent if empty.'),
    ),
  }),
)

export type ListYoutubeAdGroupsResponse = v.InferOutput<typeof ListYoutubeAdGroupsResponseSchema>

export const LookupInvoiceCurrencyResponseSchema = v.partial(
  v.object({
    currencyCode: v.pipe(
      v.string(),
      v.description('Currency used by the advertiser in ISO 4217 format.'),
    ),
  }),
)

export type LookupInvoiceCurrencyResponse = v.InferOutput<
  typeof LookupInvoiceCurrencyResponseSchema
>

export const OperationSchema = v.pipe(
  v.partial(
    v.object({
      done: v.pipe(
        v.boolean(),
        v.description(
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
        ),
      ),
      error: v.pipe(
        StatusSchema,
        v.description('The error result of the operation in case of failure or cancellation.'),
      ),
      metadata: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
        ),
      ),
      response: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        ),
      ),
    }),
  ),
  v.description(
    'This resource represents a long-running operation that is the result of a network API call.',
  ),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const PoiSearchTermsSchema = v.pipe(
  v.partial(
    v.object({
      poiQuery: v.pipe(
        v.string(),
        v.description(
          'The search query for the desired POI name, street address, or coordinate of the desired POI. The query can be a prefix, e.g. "Times squar", "40.7505045,-73.99562", "315 W 44th St", etc.',
        ),
      ),
    }),
  ),
  v.description('Search terms for POI targeting options.'),
)

export type PoiSearchTerms = v.InferOutput<typeof PoiSearchTermsSchema>

export const ReplaceNegativeKeywordsRequestSchema = v.pipe(
  v.partial(
    v.object({
      newNegativeKeywords: v.pipe(
        v.array(NegativeKeywordSchema),
        v.description(
          'The negative keywords that will replace the existing keywords in the negative keyword list, specified as a list of NegativeKeywords.',
        ),
      ),
    }),
  ),
  v.description('Request message for NegativeKeywordService.ReplaceNegativeKeywords.'),
)

export type ReplaceNegativeKeywordsRequest = v.InferOutput<
  typeof ReplaceNegativeKeywordsRequestSchema
>

export const ReplaceNegativeKeywordsResponseSchema = v.pipe(
  v.partial(
    v.object({
      negativeKeywords: v.pipe(
        v.array(NegativeKeywordSchema),
        v.description(
          'The full list of negative keywords now present in the negative keyword list.',
        ),
      ),
    }),
  ),
  v.description('Response message for NegativeKeywordService.ReplaceNegativeKeywords.'),
)

export type ReplaceNegativeKeywordsResponse = v.InferOutput<
  typeof ReplaceNegativeKeywordsResponseSchema
>

export const ReplaceSitesRequestSchema = v.pipe(
  v.partial(
    v.object({
      advertiserId: v.pipe(
        v.string(),
        v.description('The ID of the advertiser that owns the parent channel.'),
      ),
      newSites: v.pipe(
        v.array(SiteSchema),
        v.description(
          'The sites that will replace the existing sites assigned to the channel, specified as a list of Sites.',
        ),
      ),
      partnerId: v.pipe(
        v.string(),
        v.description('The ID of the partner that owns the parent channel.'),
      ),
    }),
  ),
  v.description('Request message for SiteService.ReplaceSites.'),
)

export type ReplaceSitesRequest = v.InferOutput<typeof ReplaceSitesRequestSchema>

export const ReplaceSitesResponseSchema = v.pipe(
  v.partial(
    v.object({
      sites: v.pipe(
        v.array(SiteSchema),
        v.description('The list of sites in the channel after replacing.'),
      ),
    }),
  ),
  v.description('Response message for SiteService.ReplaceSites.'),
)

export type ReplaceSitesResponse = v.InferOutput<typeof ReplaceSitesResponseSchema>

export const SdfDownloadTaskSchema = v.pipe(
  v.partial(
    v.object({
      resourceName: v.pipe(
        v.string(),
        v.description(
          'A resource name to be used in media.download to Download the prepared files. Resource names have the format `download/sdfdownloadtasks/media/{media_id}`. `media_id` will be made available by the long running operation service once the task status is done.',
        ),
      ),
    }),
  ),
  v.description(
    'Type for the response returned by [SdfDownloadTaskService.CreateSdfDownloadTask].',
  ),
)

export type SdfDownloadTask = v.InferOutput<typeof SdfDownloadTaskSchema>

export const SdfDownloadTaskMetadataSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(v.string(), v.description('The time when the operation was created.')),
      endTime: v.pipe(v.string(), v.description('The time when execution was completed.')),
      version: v.pipe(
        v.picklist([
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
        ]),
        v.description('The SDF version used to execute this download task.'),
      ),
    }),
  ),
  v.description(
    'Type for the metadata returned by [SdfDownloadTaskService.CreateSdfDownloadTask].',
  ),
)

export type SdfDownloadTaskMetadata = v.InferOutput<typeof SdfDownloadTaskMetadataSchema>

export const SearchTargetingOptionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      advertiserId: v.pipe(
        v.string(),
        v.description('Required. The Advertiser this request is being made in the context of.'),
      ),
      businessChainSearchTerms: v.pipe(
        BusinessChainSearchTermsSchema,
        v.description(
          'Search terms for Business Chain targeting options. Can only be used when targeting_type is `TARGETING_TYPE_BUSINESS_CHAIN`.',
        ),
      ),
      geoRegionSearchTerms: v.pipe(
        GeoRegionSearchTermsSchema,
        v.description(
          'Search terms for geo region targeting options. Can only be used when targeting_type is `TARGETING_TYPE_GEO_REGION`.',
        ),
      ),
      pageSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Requested page size. Must be between `1` and `200`. If unspecified will default to `100`. Returns error code `INVALID_ARGUMENT` if an invalid value is specified.',
        ),
      ),
      pageToken: v.pipe(
        v.string(),
        v.description(
          'A token identifying a page of results the server should return. Typically, this is the value of next_page_token returned from the previous call to `SearchTargetingOptions` method. If not specified, the first page of results will be returned.',
        ),
      ),
      poiSearchTerms: v.pipe(
        PoiSearchTermsSchema,
        v.description(
          'Search terms for POI targeting options. Can only be used when targeting_type is `TARGETING_TYPE_POI`.',
        ),
      ),
    }),
  ),
  v.description('Request message for SearchTargetingOptions.'),
)

export type SearchTargetingOptionsRequest = v.InferOutput<
  typeof SearchTargetingOptionsRequestSchema
>

export const SearchTargetingOptionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `SearchTargetingOptions` method to retrieve the next page of results.',
        ),
      ),
      targetingOptions: v.pipe(
        v.array(TargetingOptionSchema),
        v.description(
          'The list of targeting options that match the search criteria. This list will be absent if empty.',
        ),
      ),
    }),
  ),
  v.description('Response message for SearchTargetingOptions.'),
)

export type SearchTargetingOptionsResponse = v.InferOutput<
  typeof SearchTargetingOptionsResponseSchema
>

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
  param: v.object({ resourceName: v.string() }),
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
  response: GoogleBytestreamMediaSchema,
})

export const postMediaResourceNameHandler = defineHandler({
  param: v.object({ resourceName: v.string() }),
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
  response: GoogleBytestreamMediaSchema,
})

export const getV2AdvertisersHandler = defineHandler({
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
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      partnerId: v.string(),
    }),
  ),
  response: ListAdvertisersResponseSchema,
})

export const postV2AdvertisersHandler = defineHandler({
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

export const getV2AdvertisersAdvertiserIdHandler = defineHandler({
  param: v.object({ advertiserId: v.string() }),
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

export const deleteV2AdvertisersAdvertiserIdHandler = defineHandler({
  param: v.object({ advertiserId: v.string() }),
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
  response: EmptySchema,
})

export const patchV2AdvertisersAdvertiserIdHandler = defineHandler({
  param: v.object({ advertiserId: v.string() }),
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
      updateMask: v.string(),
    }),
  ),
  json: AdvertiserSchema,
  response: AdvertiserSchema,
})

export const postV2AdvertisersAdvertiserIdAssetsHandler = defineHandler({
  param: v.object({ advertiserId: v.string() }),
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
  response: CreateAssetResponseSchema,
})

export const getV2AdvertisersAdvertiserIdCampaignsHandler = defineHandler({
  param: v.object({ advertiserId: v.string() }),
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
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListCampaignsResponseSchema,
})

export const postV2AdvertisersAdvertiserIdCampaignsHandler = defineHandler({
  param: v.object({ advertiserId: v.string() }),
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

export const getV2AdvertisersAdvertiserIdCampaignsCampaignIdHandler = defineHandler({
  param: v.object({ advertiserId: v.string(), campaignId: v.string() }),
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

export const deleteV2AdvertisersAdvertiserIdCampaignsCampaignIdHandler = defineHandler({
  param: v.object({ advertiserId: v.string(), campaignId: v.string() }),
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
  response: EmptySchema,
})

export const patchV2AdvertisersAdvertiserIdCampaignsCampaignIdHandler = defineHandler({
  param: v.object({ advertiserId: v.string(), campaignId: v.string() }),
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
      updateMask: v.string(),
    }),
  ),
  json: CampaignSchema,
  response: CampaignSchema,
})

export const getV2AdvertisersAdvertiserIdCampaignsCampaignIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler =
  defineHandler({
    param: v.object({
      advertiserId: v.string(),
      campaignId: v.string(),
      targetingType: v.picklist([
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
        filter: v.string(),
        orderBy: v.string(),
        pageSize: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        pageToken: v.string(),
      }),
    ),
    response: ListCampaignAssignedTargetingOptionsResponseSchema,
  })

export const getV2AdvertisersAdvertiserIdCampaignsCampaignIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler =
  defineHandler({
    param: v.object({
      advertiserId: v.string(),
      campaignId: v.string(),
      targetingType: v.picklist([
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
      assignedTargetingOptionId: v.string(),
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
    response: AssignedTargetingOptionSchema,
  })

export const getV2AdvertisersAdvertiserIdCampaignsCampaignIdListAssignedTargetingOptionsHandler =
  defineHandler({
    param: v.object({ advertiserId: v.string(), campaignId: v.string() }),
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
        filter: v.string(),
        orderBy: v.string(),
        pageSize: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        pageToken: v.string(),
      }),
    ),
    response: BulkListCampaignAssignedTargetingOptionsResponseSchema,
  })

export const getV2AdvertisersAdvertiserIdChannelsHandler = defineHandler({
  param: v.object({ advertiserId: v.string() }),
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
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      partnerId: v.string(),
    }),
  ),
  response: ListChannelsResponseSchema,
})

export const postV2AdvertisersAdvertiserIdChannelsHandler = defineHandler({
  param: v.object({ advertiserId: v.string() }),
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
      partnerId: v.string(),
    }),
  ),
  json: ChannelSchema,
  response: ChannelSchema,
})

export const patchV2AdvertisersAdvertiserIdChannelsChannelIdHandler = defineHandler({
  param: v.object({ advertiserId: v.string(), channelId: v.string() }),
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
      partnerId: v.string(),
      updateMask: v.string(),
    }),
  ),
  json: ChannelSchema,
  response: ChannelSchema,
})

export const getV2AdvertisersAdvertiserIdChannelsChannelIdSitesHandler = defineHandler({
  param: v.object({ advertiserId: v.string(), channelId: v.string() }),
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
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      partnerId: v.string(),
    }),
  ),
  response: ListSitesResponseSchema,
})

export const deleteV2AdvertisersAdvertiserIdChannelsChannelIdSitesUrlOrAppIdHandler = defineHandler(
  {
    param: v.object({ advertiserId: v.string(), channelId: v.string(), urlOrAppId: v.string() }),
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
        partnerId: v.string(),
      }),
    ),
    response: EmptySchema,
  },
)

export const postV2AdvertisersAdvertiserIdChannelsChannelIdSitesBulkEditHandler = defineHandler({
  param: v.object({ advertiserId: v.string(), channelId: v.string() }),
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
  json: BulkEditSitesRequestSchema,
  response: BulkEditSitesResponseSchema,
})

export const postV2AdvertisersAdvertiserIdChannelsChannelIdSitesReplaceHandler = defineHandler({
  param: v.object({ advertiserId: v.string(), channelId: v.string() }),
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
  json: ReplaceSitesRequestSchema,
  response: ReplaceSitesResponseSchema,
})

export const getV2AdvertisersAdvertiserIdCreativesHandler = defineHandler({
  param: v.object({ advertiserId: v.string() }),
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
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListCreativesResponseSchema,
})

export const postV2AdvertisersAdvertiserIdCreativesHandler = defineHandler({
  param: v.object({ advertiserId: v.string() }),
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

export const getV2AdvertisersAdvertiserIdCreativesCreativeIdHandler = defineHandler({
  param: v.object({ advertiserId: v.string(), creativeId: v.string() }),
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

export const deleteV2AdvertisersAdvertiserIdCreativesCreativeIdHandler = defineHandler({
  param: v.object({ advertiserId: v.string(), creativeId: v.string() }),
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
  response: EmptySchema,
})

export const patchV2AdvertisersAdvertiserIdCreativesCreativeIdHandler = defineHandler({
  param: v.object({ advertiserId: v.string(), creativeId: v.string() }),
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
      updateMask: v.string(),
    }),
  ),
  json: CreativeSchema,
  response: CreativeSchema,
})

export const getV2AdvertisersAdvertiserIdInsertionOrdersHandler = defineHandler({
  param: v.object({ advertiserId: v.string() }),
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
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListInsertionOrdersResponseSchema,
})

export const postV2AdvertisersAdvertiserIdInsertionOrdersHandler = defineHandler({
  param: v.object({ advertiserId: v.string() }),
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
  json: InsertionOrderSchema,
  response: InsertionOrderSchema,
})

export const getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdHandler = defineHandler({
  param: v.object({ advertiserId: v.string(), insertionOrderId: v.string() }),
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
  response: InsertionOrderSchema,
})

export const deleteV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdHandler = defineHandler({
  param: v.object({ advertiserId: v.string(), insertionOrderId: v.string() }),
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
  response: EmptySchema,
})

export const patchV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdHandler = defineHandler({
  param: v.object({ advertiserId: v.string(), insertionOrderId: v.string() }),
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
      updateMask: v.string(),
    }),
  ),
  json: InsertionOrderSchema,
  response: InsertionOrderSchema,
})

export const getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler =
  defineHandler({
    param: v.object({
      advertiserId: v.string(),
      insertionOrderId: v.string(),
      targetingType: v.picklist([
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
        filter: v.string(),
        orderBy: v.string(),
        pageSize: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        pageToken: v.string(),
      }),
    ),
    response: ListInsertionOrderAssignedTargetingOptionsResponseSchema,
  })

export const postV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler =
  defineHandler({
    param: v.object({
      advertiserId: v.string(),
      insertionOrderId: v.string(),
      targetingType: v.picklist([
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
    json: AssignedTargetingOptionSchema,
    response: AssignedTargetingOptionSchema,
  })

export const getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler =
  defineHandler({
    param: v.object({
      advertiserId: v.string(),
      insertionOrderId: v.string(),
      targetingType: v.picklist([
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
      assignedTargetingOptionId: v.string(),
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
    response: AssignedTargetingOptionSchema,
  })

export const deleteV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler =
  defineHandler({
    param: v.object({
      advertiserId: v.string(),
      insertionOrderId: v.string(),
      targetingType: v.picklist([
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
      assignedTargetingOptionId: v.string(),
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
    response: EmptySchema,
  })

export const getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdListAssignedTargetingOptionsHandler =
  defineHandler({
    param: v.object({ advertiserId: v.string(), insertionOrderId: v.string() }),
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
        filter: v.string(),
        orderBy: v.string(),
        pageSize: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        pageToken: v.string(),
      }),
    ),
    response: BulkListInsertionOrderAssignedTargetingOptionsResponseSchema,
  })

export const getV2AdvertisersAdvertiserIdInvoicesHandler = defineHandler({
  param: v.object({ advertiserId: v.string() }),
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
      issueMonth: v.string(),
      loiSapinInvoiceType: v.picklist([
        'LOI_SAPIN_INVOICE_TYPE_UNSPECIFIED',
        'LOI_SAPIN_INVOICE_TYPE_MEDIA',
        'LOI_SAPIN_INVOICE_TYPE_PLATFORM',
      ]),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListInvoicesResponseSchema,
})

export const getV2AdvertisersAdvertiserIdInvoicesLookupInvoiceCurrencyHandler = defineHandler({
  param: v.object({ advertiserId: v.string() }),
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
      invoiceMonth: v.string(),
    }),
  ),
  response: LookupInvoiceCurrencyResponseSchema,
})

export const getV2AdvertisersAdvertiserIdLineItemsHandler = defineHandler({
  param: v.object({ advertiserId: v.string() }),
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
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListLineItemsResponseSchema,
})

export const postV2AdvertisersAdvertiserIdLineItemsHandler = defineHandler({
  param: v.object({ advertiserId: v.string() }),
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
  json: LineItemSchema,
  response: LineItemSchema,
})

export const getV2AdvertisersAdvertiserIdLineItemsLineItemIdHandler = defineHandler({
  param: v.object({ advertiserId: v.string(), lineItemId: v.string() }),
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
  response: LineItemSchema,
})

export const deleteV2AdvertisersAdvertiserIdLineItemsLineItemIdHandler = defineHandler({
  param: v.object({ advertiserId: v.string(), lineItemId: v.string() }),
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
  response: EmptySchema,
})

export const patchV2AdvertisersAdvertiserIdLineItemsLineItemIdHandler = defineHandler({
  param: v.object({ advertiserId: v.string(), lineItemId: v.string() }),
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
      updateMask: v.string(),
    }),
  ),
  json: LineItemSchema,
  response: LineItemSchema,
})

export const getV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler =
  defineHandler({
    param: v.object({
      advertiserId: v.string(),
      lineItemId: v.string(),
      targetingType: v.picklist([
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
        filter: v.string(),
        orderBy: v.string(),
        pageSize: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        pageToken: v.string(),
      }),
    ),
    response: ListLineItemAssignedTargetingOptionsResponseSchema,
  })

export const postV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler =
  defineHandler({
    param: v.object({
      advertiserId: v.string(),
      lineItemId: v.string(),
      targetingType: v.picklist([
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
    json: AssignedTargetingOptionSchema,
    response: AssignedTargetingOptionSchema,
  })

export const getV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler =
  defineHandler({
    param: v.object({
      advertiserId: v.string(),
      lineItemId: v.string(),
      targetingType: v.picklist([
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
      assignedTargetingOptionId: v.string(),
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
    response: AssignedTargetingOptionSchema,
  })

export const deleteV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler =
  defineHandler({
    param: v.object({
      advertiserId: v.string(),
      lineItemId: v.string(),
      targetingType: v.picklist([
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
      assignedTargetingOptionId: v.string(),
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
    response: EmptySchema,
  })

export const postV2AdvertisersAdvertiserIdLineItemsLineItemIdDuplicateHandler = defineHandler({
  param: v.object({ advertiserId: v.string(), lineItemId: v.string() }),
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
  json: DuplicateLineItemRequestSchema,
  response: DuplicateLineItemResponseSchema,
})

export const postV2AdvertisersAdvertiserIdLineItemsBulkEditAssignedTargetingOptionsHandler =
  defineHandler({
    param: v.object({ advertiserId: v.string() }),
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
    json: BulkEditAssignedTargetingOptionsRequestSchema,
    response: BulkEditAssignedTargetingOptionsResponseSchema,
  })

export const getV2AdvertisersAdvertiserIdLineItemsBulkListAssignedTargetingOptionsHandler =
  defineHandler({
    param: v.object({ advertiserId: v.string() }),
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
        filter: v.string(),
        lineItemIds: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        orderBy: v.string(),
        pageSize: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        pageToken: v.string(),
      }),
    ),
    response: BulkListAssignedTargetingOptionsResponseSchema,
  })

export const postV2AdvertisersAdvertiserIdLineItemsBulkUpdateHandler = defineHandler({
  param: v.object({ advertiserId: v.string() }),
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
  json: BulkUpdateLineItemsRequestSchema,
  response: BulkUpdateLineItemsResponseSchema,
})

export const postV2AdvertisersAdvertiserIdLineItemsGenerateDefaultHandler = defineHandler({
  param: v.object({ advertiserId: v.string() }),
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
  json: GenerateDefaultLineItemRequestSchema,
  response: LineItemSchema,
})

export const getV2AdvertisersAdvertiserIdLocationListsHandler = defineHandler({
  param: v.object({ advertiserId: v.string() }),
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
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListLocationListsResponseSchema,
})

export const postV2AdvertisersAdvertiserIdLocationListsHandler = defineHandler({
  param: v.object({ advertiserId: v.string() }),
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
  json: LocationListSchema,
  response: LocationListSchema,
})

export const patchV2AdvertisersAdvertiserIdLocationListsLocationListIdHandler = defineHandler({
  param: v.object({ advertiserId: v.string(), locationListId: v.string() }),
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
      updateMask: v.string(),
    }),
  ),
  json: LocationListSchema,
  response: LocationListSchema,
})

export const getV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsHandler =
  defineHandler({
    param: v.object({ advertiserId: v.string(), locationListId: v.string() }),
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
        filter: v.string(),
        orderBy: v.string(),
        pageSize: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        pageToken: v.string(),
      }),
    ),
    response: ListAssignedLocationsResponseSchema,
  })

export const postV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsHandler =
  defineHandler({
    param: v.object({ advertiserId: v.string(), locationListId: v.string() }),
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
    json: AssignedLocationSchema,
    response: AssignedLocationSchema,
  })

export const deleteV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsAssignedLocationIdHandler =
  defineHandler({
    param: v.object({
      advertiserId: v.string(),
      locationListId: v.string(),
      assignedLocationId: v.string(),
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
    response: EmptySchema,
  })

export const postV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsBulkEditHandler =
  defineHandler({
    param: v.object({ advertiserId: v.string(), locationListId: v.string() }),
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
    json: BulkEditAssignedLocationsRequestSchema,
    response: BulkEditAssignedLocationsResponseSchema,
  })

export const getV2AdvertisersAdvertiserIdManualTriggersHandler = defineHandler({
  param: v.object({ advertiserId: v.string() }),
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
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListManualTriggersResponseSchema,
})

export const postV2AdvertisersAdvertiserIdManualTriggersHandler = defineHandler({
  param: v.object({ advertiserId: v.string() }),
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
  json: ManualTriggerSchema,
  response: ManualTriggerSchema,
})

export const getV2AdvertisersAdvertiserIdManualTriggersTriggerIdHandler = defineHandler({
  param: v.object({ advertiserId: v.string(), triggerId: v.string() }),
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
  response: ManualTriggerSchema,
})

export const patchV2AdvertisersAdvertiserIdManualTriggersTriggerIdHandler = defineHandler({
  param: v.object({ advertiserId: v.string(), triggerId: v.string() }),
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
      updateMask: v.string(),
    }),
  ),
  json: ManualTriggerSchema,
  response: ManualTriggerSchema,
})

export const postV2AdvertisersAdvertiserIdManualTriggersTriggerIdActivateHandler = defineHandler({
  param: v.object({ advertiserId: v.string(), triggerId: v.string() }),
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
  json: ActivateManualTriggerRequestSchema,
  response: ManualTriggerSchema,
})

export const postV2AdvertisersAdvertiserIdManualTriggersTriggerIdDeactivateHandler = defineHandler({
  param: v.object({ advertiserId: v.string(), triggerId: v.string() }),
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
  json: DeactivateManualTriggerRequestSchema,
  response: ManualTriggerSchema,
})

export const getV2AdvertisersAdvertiserIdNegativeKeywordListsHandler = defineHandler({
  param: v.object({ advertiserId: v.string() }),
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
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListNegativeKeywordListsResponseSchema,
})

export const postV2AdvertisersAdvertiserIdNegativeKeywordListsHandler = defineHandler({
  param: v.object({ advertiserId: v.string() }),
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
  json: NegativeKeywordListSchema,
  response: NegativeKeywordListSchema,
})

export const patchV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdHandler =
  defineHandler({
    param: v.object({ advertiserId: v.string(), negativeKeywordListId: v.string() }),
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
        updateMask: v.string(),
      }),
    ),
    json: NegativeKeywordListSchema,
    response: NegativeKeywordListSchema,
  })

export const getV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsHandler =
  defineHandler({
    param: v.object({ advertiserId: v.string(), negativeKeywordListId: v.string() }),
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
        filter: v.string(),
        orderBy: v.string(),
        pageSize: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        pageToken: v.string(),
      }),
    ),
    response: ListNegativeKeywordsResponseSchema,
  })

export const deleteV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsKeywordValueHandler =
  defineHandler({
    param: v.object({
      advertiserId: v.string(),
      negativeKeywordListId: v.string(),
      keywordValue: v.string(),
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
    response: EmptySchema,
  })

export const postV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsBulkEditHandler =
  defineHandler({
    param: v.object({ advertiserId: v.string(), negativeKeywordListId: v.string() }),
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
    json: BulkEditNegativeKeywordsRequestSchema,
    response: BulkEditNegativeKeywordsResponseSchema,
  })

export const postV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsReplaceHandler =
  defineHandler({
    param: v.object({ advertiserId: v.string(), negativeKeywordListId: v.string() }),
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
    json: ReplaceNegativeKeywordsRequestSchema,
    response: ReplaceNegativeKeywordsResponseSchema,
  })

export const getV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler =
  defineHandler({
    param: v.object({
      advertiserId: v.string(),
      targetingType: v.picklist([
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
        filter: v.string(),
        orderBy: v.string(),
        pageSize: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        pageToken: v.string(),
      }),
    ),
    response: ListAdvertiserAssignedTargetingOptionsResponseSchema,
  })

export const postV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler =
  defineHandler({
    param: v.object({
      advertiserId: v.string(),
      targetingType: v.picklist([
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
    json: AssignedTargetingOptionSchema,
    response: AssignedTargetingOptionSchema,
  })

export const getV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler =
  defineHandler({
    param: v.object({
      advertiserId: v.string(),
      targetingType: v.picklist([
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
      assignedTargetingOptionId: v.string(),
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
    response: AssignedTargetingOptionSchema,
  })

export const deleteV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler =
  defineHandler({
    param: v.object({
      advertiserId: v.string(),
      targetingType: v.picklist([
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
      assignedTargetingOptionId: v.string(),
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
    response: EmptySchema,
  })

export const getV2AdvertisersAdvertiserIdYoutubeAdGroupAdsHandler = defineHandler({
  param: v.object({ advertiserId: v.string() }),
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
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListYoutubeAdGroupAdsResponseSchema,
})

export const getV2AdvertisersAdvertiserIdYoutubeAdGroupAdsYoutubeAdGroupAdIdHandler = defineHandler(
  {
    param: v.object({ advertiserId: v.string(), youtubeAdGroupAdId: v.string() }),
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
    response: YoutubeAdGroupAdSchema,
  },
)

export const getV2AdvertisersAdvertiserIdYoutubeAdGroupsHandler = defineHandler({
  param: v.object({ advertiserId: v.string() }),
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
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListYoutubeAdGroupsResponseSchema,
})

export const getV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdHandler = defineHandler({
  param: v.object({ advertiserId: v.string(), youtubeAdGroupId: v.string() }),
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
  response: YoutubeAdGroupSchema,
})

export const getV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler =
  defineHandler({
    param: v.object({
      advertiserId: v.string(),
      youtubeAdGroupId: v.string(),
      targetingType: v.picklist([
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
        filter: v.string(),
        orderBy: v.string(),
        pageSize: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        pageToken: v.string(),
      }),
    ),
    response: ListYoutubeAdGroupAssignedTargetingOptionsResponseSchema,
  })

export const getV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler =
  defineHandler({
    param: v.object({
      advertiserId: v.string(),
      youtubeAdGroupId: v.string(),
      targetingType: v.picklist([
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
      assignedTargetingOptionId: v.string(),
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
    response: AssignedTargetingOptionSchema,
  })

export const getV2AdvertisersAdvertiserIdYoutubeAdGroupsBulkListAdGroupAssignedTargetingOptionsHandler =
  defineHandler({
    param: v.object({ advertiserId: v.string() }),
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
        filter: v.string(),
        orderBy: v.string(),
        pageSize: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        pageToken: v.string(),
        youtubeAdGroupIds: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    ),
    response: BulkListAdGroupAssignedTargetingOptionsResponseSchema,
  })

export const getV2AdvertisersAdvertiserIdAuditHandler = defineHandler({
  param: v.object({ advertiserId: v.string() }),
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
      readMask: v.string(),
    }),
  ),
  response: AuditAdvertiserResponseSchema,
})

export const postV2AdvertisersAdvertiserIdEditAssignedTargetingOptionsHandler = defineHandler({
  param: v.object({ advertiserId: v.string() }),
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
  json: BulkEditAdvertiserAssignedTargetingOptionsRequestSchema,
  response: BulkEditAdvertiserAssignedTargetingOptionsResponseSchema,
})

export const getV2AdvertisersAdvertiserIdListAssignedTargetingOptionsHandler = defineHandler({
  param: v.object({ advertiserId: v.string() }),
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
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: BulkListAdvertiserAssignedTargetingOptionsResponseSchema,
})

export const getV2CombinedAudiencesHandler = defineHandler({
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
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      partnerId: v.string(),
    }),
  ),
  response: ListCombinedAudiencesResponseSchema,
})

export const getV2CombinedAudiencesCombinedAudienceIdHandler = defineHandler({
  param: v.object({ combinedAudienceId: v.string() }),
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
      partnerId: v.string(),
    }),
  ),
  response: CombinedAudienceSchema,
})

export const getV2CustomBiddingAlgorithmsHandler = defineHandler({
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
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      partnerId: v.string(),
    }),
  ),
  response: ListCustomBiddingAlgorithmsResponseSchema,
})

export const postV2CustomBiddingAlgorithmsHandler = defineHandler({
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
  json: CustomBiddingAlgorithmSchema,
  response: CustomBiddingAlgorithmSchema,
})

export const getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdHandler = defineHandler({
  param: v.object({ customBiddingAlgorithmId: v.string() }),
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
      partnerId: v.string(),
    }),
  ),
  response: CustomBiddingAlgorithmSchema,
})

export const patchV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdHandler = defineHandler({
  param: v.object({ customBiddingAlgorithmId: v.string() }),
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
      updateMask: v.string(),
    }),
  ),
  json: CustomBiddingAlgorithmSchema,
  response: CustomBiddingAlgorithmSchema,
})

export const getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScriptsHandler = defineHandler({
  param: v.object({ customBiddingAlgorithmId: v.string() }),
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
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      partnerId: v.string(),
    }),
  ),
  response: ListCustomBiddingScriptsResponseSchema,
})

export const postV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScriptsHandler = defineHandler({
  param: v.object({ customBiddingAlgorithmId: v.string() }),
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
      partnerId: v.string(),
    }),
  ),
  json: CustomBiddingScriptSchema,
  response: CustomBiddingScriptSchema,
})

export const getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScriptsCustomBiddingScriptIdHandler =
  defineHandler({
    param: v.object({ customBiddingAlgorithmId: v.string(), customBiddingScriptId: v.string() }),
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
        partnerId: v.string(),
      }),
    ),
    response: CustomBiddingScriptSchema,
  })

export const getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdUploadScriptHandler =
  defineHandler({
    param: v.object({ customBiddingAlgorithmId: v.string() }),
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
        partnerId: v.string(),
      }),
    ),
    response: CustomBiddingScriptRefSchema,
  })

export const getV2CustomListsHandler = defineHandler({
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
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListCustomListsResponseSchema,
})

export const getV2CustomListsCustomListIdHandler = defineHandler({
  param: v.object({ customListId: v.string() }),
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
    }),
  ),
  response: CustomListSchema,
})

export const getV2FirstAndThirdPartyAudiencesHandler = defineHandler({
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
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      partnerId: v.string(),
    }),
  ),
  response: ListFirstAndThirdPartyAudiencesResponseSchema,
})

export const postV2FirstAndThirdPartyAudiencesHandler = defineHandler({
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
    }),
  ),
  json: FirstAndThirdPartyAudienceSchema,
  response: FirstAndThirdPartyAudienceSchema,
})

export const getV2FirstAndThirdPartyAudiencesFirstAndThirdPartyAudienceIdHandler = defineHandler({
  param: v.object({ firstAndThirdPartyAudienceId: v.string() }),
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
      partnerId: v.string(),
    }),
  ),
  response: FirstAndThirdPartyAudienceSchema,
})

export const patchV2FirstAndThirdPartyAudiencesFirstAndThirdPartyAudienceIdHandler = defineHandler({
  param: v.object({ firstAndThirdPartyAudienceId: v.string() }),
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
      updateMask: v.string(),
    }),
  ),
  json: FirstAndThirdPartyAudienceSchema,
  response: FirstAndThirdPartyAudienceSchema,
})

export const postV2FirstAndThirdPartyAudiencesFirstAndThirdPartyAudienceIdEditCustomerMatchMembersHandler =
  defineHandler({
    param: v.object({ firstAndThirdPartyAudienceId: v.string() }),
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
    json: EditCustomerMatchMembersRequestSchema,
    response: EditCustomerMatchMembersResponseSchema,
  })

export const getV2FloodlightGroupsFloodlightGroupIdHandler = defineHandler({
  param: v.object({ floodlightGroupId: v.string() }),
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
      partnerId: v.string(),
    }),
  ),
  response: FloodlightGroupSchema,
})

export const getV2GoogleAudiencesHandler = defineHandler({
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
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      partnerId: v.string(),
    }),
  ),
  response: ListGoogleAudiencesResponseSchema,
})

export const getV2GoogleAudiencesGoogleAudienceIdHandler = defineHandler({
  param: v.object({ googleAudienceId: v.string() }),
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
      partnerId: v.string(),
    }),
  ),
  response: GoogleAudienceSchema,
})

export const getV2GuaranteedOrdersHandler = defineHandler({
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
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      partnerId: v.string(),
    }),
  ),
  response: ListGuaranteedOrdersResponseSchema,
})

export const postV2GuaranteedOrdersHandler = defineHandler({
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
      partnerId: v.string(),
    }),
  ),
  json: GuaranteedOrderSchema,
  response: GuaranteedOrderSchema,
})

export const getV2GuaranteedOrdersGuaranteedOrderIdHandler = defineHandler({
  param: v.object({ guaranteedOrderId: v.string() }),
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
      partnerId: v.string(),
    }),
  ),
  response: GuaranteedOrderSchema,
})

export const patchV2GuaranteedOrdersGuaranteedOrderIdHandler = defineHandler({
  param: v.object({ guaranteedOrderId: v.string() }),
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
      partnerId: v.string(),
      updateMask: v.string(),
    }),
  ),
  json: GuaranteedOrderSchema,
  response: GuaranteedOrderSchema,
})

export const postV2GuaranteedOrdersGuaranteedOrderIdEditGuaranteedOrderReadAccessorsHandler =
  defineHandler({
    param: v.object({ guaranteedOrderId: v.string() }),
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
    json: EditGuaranteedOrderReadAccessorsRequestSchema,
    response: EditGuaranteedOrderReadAccessorsResponseSchema,
  })

export const getV2InventorySourceGroupsHandler = defineHandler({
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
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      partnerId: v.string(),
    }),
  ),
  response: ListInventorySourceGroupsResponseSchema,
})

export const postV2InventorySourceGroupsHandler = defineHandler({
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
      partnerId: v.string(),
    }),
  ),
  json: InventorySourceGroupSchema,
  response: InventorySourceGroupSchema,
})

export const getV2InventorySourceGroupsInventorySourceGroupIdHandler = defineHandler({
  param: v.object({ inventorySourceGroupId: v.string() }),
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
      partnerId: v.string(),
    }),
  ),
  response: InventorySourceGroupSchema,
})

export const deleteV2InventorySourceGroupsInventorySourceGroupIdHandler = defineHandler({
  param: v.object({ inventorySourceGroupId: v.string() }),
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
      partnerId: v.string(),
    }),
  ),
  response: EmptySchema,
})

export const getV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesHandler =
  defineHandler({
    param: v.object({ inventorySourceGroupId: v.string() }),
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
        filter: v.string(),
        orderBy: v.string(),
        pageSize: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        pageToken: v.string(),
        partnerId: v.string(),
      }),
    ),
    response: ListAssignedInventorySourcesResponseSchema,
  })

export const postV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesHandler =
  defineHandler({
    param: v.object({ inventorySourceGroupId: v.string() }),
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
        partnerId: v.string(),
      }),
    ),
    json: AssignedInventorySourceSchema,
    response: AssignedInventorySourceSchema,
  })

export const deleteV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesAssignedInventorySourceIdHandler =
  defineHandler({
    param: v.object({ inventorySourceGroupId: v.string(), assignedInventorySourceId: v.string() }),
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
        partnerId: v.string(),
      }),
    ),
    response: EmptySchema,
  })

export const postV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesBulkEditHandler =
  defineHandler({
    param: v.object({ inventorySourceGroupId: v.string() }),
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
    json: BulkEditAssignedInventorySourcesRequestSchema,
    response: BulkEditAssignedInventorySourcesResponseSchema,
  })

export const getV2InventorySourcesHandler = defineHandler({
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
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      partnerId: v.string(),
    }),
  ),
  response: ListInventorySourcesResponseSchema,
})

export const postV2InventorySourcesHandler = defineHandler({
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
      partnerId: v.string(),
    }),
  ),
  json: InventorySourceSchema,
  response: InventorySourceSchema,
})

export const getV2InventorySourcesInventorySourceIdHandler = defineHandler({
  param: v.object({ inventorySourceId: v.string() }),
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
      partnerId: v.string(),
    }),
  ),
  response: InventorySourceSchema,
})

export const patchV2InventorySourcesInventorySourceIdHandler = defineHandler({
  param: v.object({ inventorySourceId: v.string() }),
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
      partnerId: v.string(),
      updateMask: v.string(),
    }),
  ),
  json: InventorySourceSchema,
  response: InventorySourceSchema,
})

export const postV2InventorySourcesInventorySourceIdEditInventorySourceReadWriteAccessorsHandler =
  defineHandler({
    param: v.object({ inventorySourceId: v.string() }),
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
    json: EditInventorySourceReadWriteAccessorsRequestSchema,
    response: InventorySourceAccessorsSchema,
  })

export const getV2PartnersHandler = defineHandler({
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
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListPartnersResponseSchema,
})

export const getV2PartnersPartnerIdHandler = defineHandler({
  param: v.object({ partnerId: v.string() }),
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
  response: PartnerSchema,
})

export const getV2PartnersPartnerIdChannelsHandler = defineHandler({
  param: v.object({ partnerId: v.string() }),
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
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListChannelsResponseSchema,
})

export const postV2PartnersPartnerIdChannelsHandler = defineHandler({
  param: v.object({ partnerId: v.string() }),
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
    }),
  ),
  json: ChannelSchema,
  response: ChannelSchema,
})

export const patchV2PartnersPartnerIdChannelsChannelIdHandler = defineHandler({
  param: v.object({ partnerId: v.string(), channelId: v.string() }),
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
      updateMask: v.string(),
    }),
  ),
  json: ChannelSchema,
  response: ChannelSchema,
})

export const getV2PartnersPartnerIdChannelsChannelIdSitesHandler = defineHandler({
  param: v.object({ partnerId: v.string(), channelId: v.string() }),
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
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListSitesResponseSchema,
})

export const deleteV2PartnersPartnerIdChannelsChannelIdSitesUrlOrAppIdHandler = defineHandler({
  param: v.object({ partnerId: v.string(), channelId: v.string(), urlOrAppId: v.string() }),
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
    }),
  ),
  response: EmptySchema,
})

export const postV2PartnersPartnerIdChannelsChannelIdSitesBulkEditHandler = defineHandler({
  param: v.object({ partnerId: v.string(), channelId: v.string() }),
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
  json: BulkEditSitesRequestSchema,
  response: BulkEditSitesResponseSchema,
})

export const postV2PartnersPartnerIdChannelsChannelIdSitesReplaceHandler = defineHandler({
  param: v.object({ partnerId: v.string(), channelId: v.string() }),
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
  json: ReplaceSitesRequestSchema,
  response: ReplaceSitesResponseSchema,
})

export const getV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler =
  defineHandler({
    param: v.object({
      partnerId: v.string(),
      targetingType: v.picklist([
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
        filter: v.string(),
        orderBy: v.string(),
        pageSize: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        pageToken: v.string(),
      }),
    ),
    response: ListPartnerAssignedTargetingOptionsResponseSchema,
  })

export const postV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler =
  defineHandler({
    param: v.object({
      partnerId: v.string(),
      targetingType: v.picklist([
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
    json: AssignedTargetingOptionSchema,
    response: AssignedTargetingOptionSchema,
  })

export const getV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler =
  defineHandler({
    param: v.object({
      partnerId: v.string(),
      targetingType: v.picklist([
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
      assignedTargetingOptionId: v.string(),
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
    response: AssignedTargetingOptionSchema,
  })

export const deleteV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler =
  defineHandler({
    param: v.object({
      partnerId: v.string(),
      targetingType: v.picklist([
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
      assignedTargetingOptionId: v.string(),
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
    response: EmptySchema,
  })

export const postV2PartnersPartnerIdEditAssignedTargetingOptionsHandler = defineHandler({
  param: v.object({ partnerId: v.string() }),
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
  json: BulkEditPartnerAssignedTargetingOptionsRequestSchema,
  response: BulkEditPartnerAssignedTargetingOptionsResponseSchema,
})

export const postV2SdfdownloadtasksHandler = defineHandler({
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
  json: CreateSdfDownloadTaskRequestSchema,
  response: OperationSchema,
})

export const getV2TargetingTypesTargetingTypeTargetingOptionsHandler = defineHandler({
  param: v.object({
    targetingType: v.picklist([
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
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListTargetingOptionsResponseSchema,
})

export const getV2TargetingTypesTargetingTypeTargetingOptionsTargetingOptionIdHandler =
  defineHandler({
    param: v.object({
      targetingType: v.picklist([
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
      targetingOptionId: v.string(),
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
        advertiserId: v.string(),
      }),
    ),
    response: TargetingOptionSchema,
  })

export const postV2TargetingTypesTargetingTypeTargetingOptionsSearchHandler = defineHandler({
  param: v.object({
    targetingType: v.picklist([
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
  json: SearchTargetingOptionsRequestSchema,
  response: SearchTargetingOptionsResponseSchema,
})

export const getV2UsersHandler = defineHandler({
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
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListUsersResponseSchema,
})

export const postV2UsersHandler = defineHandler({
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
  json: UserSchema,
  response: UserSchema,
})

export const getV2UsersUserIdHandler = defineHandler({
  param: v.object({ userId: v.string() }),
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
  response: UserSchema,
})

export const deleteV2UsersUserIdHandler = defineHandler({
  param: v.object({ userId: v.string() }),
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
  response: EmptySchema,
})

export const patchV2UsersUserIdHandler = defineHandler({
  param: v.object({ userId: v.string() }),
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
      updateMask: v.string(),
    }),
  ),
  json: UserSchema,
  response: UserSchema,
})

export const postV2UsersUserIdBulkEditAssignedUserRolesHandler = defineHandler({
  param: v.object({ userId: v.string() }),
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
  json: BulkEditAssignedUserRolesRequestSchema,
  response: BulkEditAssignedUserRolesResponseSchema,
})

export const getV2NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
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
  response: OperationSchema,
})
