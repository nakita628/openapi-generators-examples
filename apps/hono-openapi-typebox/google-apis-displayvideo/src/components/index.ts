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

export const ActivateManualTriggerRequestSchema = Type.Object(
  {},
  {
    ref: 'ActivateManualTriggerRequest',
    description: 'Request message for ManualTriggerService.ActivateManualTrigger.',
  },
)

export type ActivateManualTriggerRequest = Static<typeof ActivateManualTriggerRequestSchema>

export const ActiveViewVideoViewabilityMetricConfigSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({ description: 'Required. The display name of the custom metric.' }),
    ),
    minimumDuration: Type.Optional(
      Type.Union(
        [
          Type.Literal('VIDEO_DURATION_UNSPECIFIED'),
          Type.Literal('VIDEO_DURATION_SECONDS_NONE'),
          Type.Literal('VIDEO_DURATION_SECONDS_0'),
          Type.Literal('VIDEO_DURATION_SECONDS_1'),
          Type.Literal('VIDEO_DURATION_SECONDS_2'),
          Type.Literal('VIDEO_DURATION_SECONDS_3'),
          Type.Literal('VIDEO_DURATION_SECONDS_4'),
          Type.Literal('VIDEO_DURATION_SECONDS_5'),
          Type.Literal('VIDEO_DURATION_SECONDS_6'),
          Type.Literal('VIDEO_DURATION_SECONDS_7'),
          Type.Literal('VIDEO_DURATION_SECONDS_8'),
          Type.Literal('VIDEO_DURATION_SECONDS_9'),
          Type.Literal('VIDEO_DURATION_SECONDS_10'),
          Type.Literal('VIDEO_DURATION_SECONDS_11'),
          Type.Literal('VIDEO_DURATION_SECONDS_12'),
          Type.Literal('VIDEO_DURATION_SECONDS_13'),
          Type.Literal('VIDEO_DURATION_SECONDS_14'),
          Type.Literal('VIDEO_DURATION_SECONDS_15'),
          Type.Literal('VIDEO_DURATION_SECONDS_30'),
          Type.Literal('VIDEO_DURATION_SECONDS_45'),
          Type.Literal('VIDEO_DURATION_SECONDS_60'),
        ],
        {
          description:
            'The minimum visible video duration required (in seconds) in order for an impression to be recorded. You must specify minimum_duration, minimum_quartile or both. If both are specified, an impression meets the metric criteria if either requirement is met (whichever happens first).',
        },
      ),
    ),
    minimumQuartile: Type.Optional(
      Type.Union(
        [
          Type.Literal('VIDEO_DURATION_QUARTILE_UNSPECIFIED'),
          Type.Literal('VIDEO_DURATION_QUARTILE_NONE'),
          Type.Literal('VIDEO_DURATION_QUARTILE_FIRST'),
          Type.Literal('VIDEO_DURATION_QUARTILE_SECOND'),
          Type.Literal('VIDEO_DURATION_QUARTILE_THIRD'),
          Type.Literal('VIDEO_DURATION_QUARTILE_FOURTH'),
        ],
        {
          description:
            'The minimum visible video duration required, based on the video quartiles, in order for an impression to be recorded. You must specify minimum_duration, minimum_quartile or both. If both are specified, an impression meets the metric criteria if either requirement is met (whichever happens first).',
        },
      ),
    ),
    minimumViewability: Type.Optional(
      Type.Union(
        [
          Type.Literal('VIEWABILITY_PERCENT_UNSPECIFIED'),
          Type.Literal('VIEWABILITY_PERCENT_0'),
          Type.Literal('VIEWABILITY_PERCENT_25'),
          Type.Literal('VIEWABILITY_PERCENT_50'),
          Type.Literal('VIEWABILITY_PERCENT_75'),
          Type.Literal('VIEWABILITY_PERCENT_100'),
        ],
        {
          description:
            "Required. The minimum percentage of the video ad's pixels visible on the screen in order for an impression to be recorded.",
        },
      ),
    ),
    minimumVolume: Type.Optional(
      Type.Union(
        [
          Type.Literal('VIDEO_VOLUME_PERCENT_UNSPECIFIED'),
          Type.Literal('VIDEO_VOLUME_PERCENT_0'),
          Type.Literal('VIDEO_VOLUME_PERCENT_10'),
        ],
        {
          description:
            "Required. The minimum percentage of the video ad's volume required in order for an impression to be recorded.",
        },
      ),
    ),
  },
  {
    ref: 'ActiveViewVideoViewabilityMetricConfig',
    description: 'Configuration for custom Active View video viewability metrics.',
  },
)

export type ActiveViewVideoViewabilityMetricConfig = Static<
  typeof ActiveViewVideoViewabilityMetricConfigSchema
>

export const AdUrlSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('AD_URL_TYPE_UNSPECIFIED'),
          Type.Literal('AD_URL_TYPE_BEACON_IMPRESSION'),
          Type.Literal('AD_URL_TYPE_BEACON_EXPANDABLE_DCM_IMPRESSION'),
          Type.Literal('AD_URL_TYPE_BEACON_CLICK'),
          Type.Literal('AD_URL_TYPE_BEACON_SKIP'),
        ],
        { description: 'The type of the Ad URL.' },
      ),
    ),
    url: Type.Optional(Type.String({ description: 'The URL string value.' })),
  },
  { ref: 'AdUrl', description: 'Additional URLs related to the ad, including beacons.' },
)

export type AdUrl = Static<typeof AdUrlSchema>

export const AdlooxSchema = Type.Object(
  {
    excludedAdlooxCategories: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('ADLOOX_UNSPECIFIED'),
          Type.Literal('ADULT_CONTENT_HARD'),
          Type.Literal('ADULT_CONTENT_SOFT'),
          Type.Literal('ILLEGAL_CONTENT'),
          Type.Literal('BORDERLINE_CONTENT'),
          Type.Literal('DISCRIMINATORY_CONTENT'),
          Type.Literal('VIOLENT_CONTENT_WEAPONS'),
          Type.Literal('LOW_VIEWABILITY_DOMAINS'),
          Type.Literal('FRAUD'),
        ]),
        { description: "Adloox's brand safety settings." },
      ),
    ),
  },
  { ref: 'Adloox', description: 'Details of Adloox settings.' },
)

export type Adloox = Static<typeof AdlooxSchema>

export const CmHybridConfigSchema = Type.Object(
  {
    cmAccountId: Type.Optional(
      Type.String({
        description:
          'Required. Immutable. Account ID of the CM360 Floodlight configuration linked with the DV360 advertiser.',
      }),
    ),
    cmFloodlightConfigId: Type.Optional(
      Type.String({
        description:
          'Required. Immutable. ID of the CM360 Floodlight configuration linked with the DV360 advertiser.',
      }),
    ),
    cmFloodlightLinkingAuthorized: Type.Optional(
      Type.Boolean({
        description:
          'Required. Immutable. By setting this field to `true`, you, on behalf of your company, authorize the sharing of information from the given Floodlight configuration to this Display & Video 360 advertiser.',
      }),
    ),
    cmSyncableSiteIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of CM360 sites whose placements will be synced to DV360 as creatives. If absent or empty in CreateAdvertiser method, the system will automatically create a CM360 site. Removing sites from this list may cause DV360 creatives synced from CM360 to be deleted. At least one site must be specified.',
      }),
    ),
    dv360ToCmCostReportingEnabled: Type.Optional(
      Type.Boolean({ description: 'Whether or not to report DV360 cost to CM360.' }),
    ),
    dv360ToCmDataSharingEnabled: Type.Optional(
      Type.Boolean({
        description: 'Whether or not to include DV360 data in CM360 data transfer reports.',
      }),
    ),
  },
  {
    ref: 'CmHybridConfig',
    description:
      'Settings for advertisers that use both Campaign Manager 360 (CM360) and third-party ad servers.',
  },
)

export type CmHybridConfig = Static<typeof CmHybridConfigSchema>

export const ThirdPartyOnlyConfigSchema = Type.Object(
  {
    pixelOrderIdReportingEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether or not order ID reporting for pixels is enabled. This value cannot be changed once set to `true`.',
      }),
    ),
  },
  {
    ref: 'ThirdPartyOnlyConfig',
    description: 'Settings for advertisers that use third-party ad servers only.',
  },
)

export type ThirdPartyOnlyConfig = Static<typeof ThirdPartyOnlyConfigSchema>

export const AdvertiserAdServerConfigSchema = Type.Object(
  {
    cmHybridConfig: Type.Optional(CmHybridConfigSchema),
    thirdPartyOnlyConfig: Type.Optional(ThirdPartyOnlyConfigSchema),
  },
  { ref: 'AdvertiserAdServerConfig', description: 'Ad server related settings of an advertiser.' },
)

export type AdvertiserAdServerConfig = Static<typeof AdvertiserAdServerConfigSchema>

export const AdvertiserBillingConfigSchema = Type.Object(
  {
    billingProfileId: Type.Optional(
      Type.String({
        description:
          "The ID of a billing profile assigned to the advertiser. This field will default to the default billing profile ID of the advertiser's parent partner if a value is not provided.",
      }),
    ),
  },
  { ref: 'AdvertiserBillingConfig', description: 'Billing related settings of an advertiser.' },
)

export type AdvertiserBillingConfig = Static<typeof AdvertiserBillingConfigSchema>

export const AdvertiserCreativeConfigSchema = Type.Object(
  {
    dynamicCreativeEnabled: Type.Optional(
      Type.Boolean({
        description: 'Whether or not the advertiser is enabled for dynamic creatives.',
      }),
    ),
    iasClientId: Type.Optional(
      Type.String({
        description:
          'An ID for configuring campaign monitoring provided by Integral Ad Service (IAS). The DV360 system will append an IAS "Campaign Monitor" tag containing this ID to the creative tag.',
      }),
    ),
    obaComplianceDisabled: Type.Optional(
      Type.Boolean({
        description:
          "Whether or not to use DV360's Online Behavioral Advertising (OBA) compliance. Warning: Changing OBA settings may cause the audit status of your creatives to be reset by some ad exchanges, making them ineligible to serve until they are re-approved.",
      }),
    ),
    videoCreativeDataSharingAuthorized: Type.Optional(
      Type.Boolean({
        description:
          "By setting this field to `true`, you, on behalf of your company, authorize Google to use video creatives associated with this Display & Video 360 advertiser to provide reporting and features related to the advertiser's television campaigns. Applicable only when the advertiser has a CM360 hybrid ad server configuration.",
      }),
    ),
  },
  { ref: 'AdvertiserCreativeConfig', description: 'Creatives related settings of an advertiser.' },
)

export type AdvertiserCreativeConfig = Static<typeof AdvertiserCreativeConfigSchema>

export const SdfConfigSchema = Type.Object(
  {
    adminEmail: Type.Optional(
      Type.String({
        description:
          'An administrator email address to which the SDF processing status reports will be sent.',
      }),
    ),
    version: Type.Optional(
      Type.Union(
        [
          Type.Literal('SDF_VERSION_UNSPECIFIED'),
          Type.Literal('SDF_VERSION_3_1'),
          Type.Literal('SDF_VERSION_4'),
          Type.Literal('SDF_VERSION_4_1'),
          Type.Literal('SDF_VERSION_4_2'),
          Type.Literal('SDF_VERSION_5'),
          Type.Literal('SDF_VERSION_5_1'),
          Type.Literal('SDF_VERSION_5_2'),
          Type.Literal('SDF_VERSION_5_3'),
          Type.Literal('SDF_VERSION_5_4'),
          Type.Literal('SDF_VERSION_5_5'),
        ],
        { description: 'Required. The version of SDF being used.' },
      ),
    ),
  },
  { ref: 'SdfConfig', description: 'Structured Data File (SDF) related settings.' },
)

export type SdfConfig = Static<typeof SdfConfigSchema>

export const AdvertiserSdfConfigSchema = Type.Object(
  {
    overridePartnerSdfConfig: Type.Optional(
      Type.Boolean({
        description:
          'Whether or not this advertiser overrides the SDF configuration of its parent partner. By default, an advertiser inherits the SDF configuration from the parent partner. To override the partner configuration, set this field to `true` and provide the new configuration in sdfConfig.',
      }),
    ),
    sdfConfig: Type.Optional(SdfConfigSchema),
  },
  {
    ref: 'AdvertiserSdfConfig',
    description: 'Structured Data Files (SDF) settings of an advertiser.',
  },
)

export type AdvertiserSdfConfig = Static<typeof AdvertiserSdfConfigSchema>

export const AdvertiserDataAccessConfigSchema = Type.Object(
  { sdfConfig: Type.Optional(AdvertiserSdfConfigSchema) },
  {
    ref: 'AdvertiserDataAccessConfig',
    description: 'Settings that control how advertiser related data may be accessed.',
  },
)

export type AdvertiserDataAccessConfig = Static<typeof AdvertiserDataAccessConfigSchema>

export const AdvertiserGeneralConfigSchema = Type.Object(
  {
    currencyCode: Type.Optional(
      Type.String({
        description:
          "Required. Immutable. Advertiser's currency in ISO 4217 format. Accepted codes and the currencies they represent are: Currency Code : Currency Name * `ARS` : Argentine Peso * `AUD` : Australian Dollar * `BRL` : Brazilian Real * `CAD` : Canadian Dollar * `CHF` : Swiss Franc * `CLP` : Chilean Peso * `CNY` : Chinese Yuan * `COP` : Colombian Peso * `CZK` : Czech Koruna * `DKK` : Danish Krone * `EGP` : Egyption Pound * `EUR` : Euro * `GBP` : British Pound * `HKD` : Hong Kong Dollar * `HUF` : Hungarian Forint * `IDR` : Indonesian Rupiah * `ILS` : Israeli Shekel * `INR` : Indian Rupee * `JPY` : Japanese Yen * `KRW` : South Korean Won * `MXN` : Mexican Pesos * `MYR` : Malaysian Ringgit * `NGN` : Nigerian Naira * `NOK` : Norwegian Krone * `NZD` : New Zealand Dollar * `PEN` : Peruvian Nuevo Sol * `PLN` : Polish Zloty * `RON` : New Romanian Leu * `RUB` : Russian Ruble * `SEK` : Swedish Krona * `TRY` : Turkish Lira * `TWD` : New Taiwan Dollar * `USD` : US Dollar * `ZAR` : South African Rand",
      }),
    ),
    domainUrl: Type.Optional(
      Type.String({
        description:
          "Required. The domain URL of the advertiser's primary website. The system will send this information to publishers that require website URL to associate a campaign with an advertiser. Provide a URL with no path or query string, beginning with `http:` or `https:`. For example, http://www.example.com",
      }),
    ),
    timeZone: Type.Optional(
      Type.String({
        description:
          "Output only. The standard TZ database name of the advertiser's time zone. For example, `America/New_York`. See more at: https://en.wikipedia.org/wiki/List_of_tz_database_time_zones For CM360 hybrid advertisers, the time zone is the same as that of the associated CM360 account; for third-party only advertisers, the time zone is the same as that of the parent partner.",
        readOnly: true,
      }),
    ),
  },
  { ref: 'AdvertiserGeneralConfig', description: 'General settings of an advertiser.' },
)

export type AdvertiserGeneralConfig = Static<typeof AdvertiserGeneralConfigSchema>

export const IntegrationDetailsSchema = Type.Object(
  {
    details: Type.Optional(
      Type.String({
        description:
          'Additional details of the entry in string format. Must be UTF-8 encoded with a length of no more than 1000 characters.',
      }),
    ),
    integrationCode: Type.Optional(
      Type.String({
        description:
          'An external identifier to be associated with the entry. The integration code will show up together with the entry in many places in the system, for example, reporting. Must be UTF-8 encoded with a length of no more than 500 characters.',
      }),
    ),
  },
  { ref: 'IntegrationDetails', description: 'Integration details of an entry.' },
)

export type IntegrationDetails = Static<typeof IntegrationDetailsSchema>

export const AdvertiserTargetingConfigSchema = Type.Object(
  {
    exemptTvFromViewabilityTargeting: Type.Optional(
      Type.Boolean({
        description:
          'Whether or not connected TV devices are exempt from viewability targeting for all video line items under the advertiser.',
      }),
    ),
  },
  {
    ref: 'AdvertiserTargetingConfig',
    description: 'Targeting settings related to ad serving of an advertiser.',
  },
)

export type AdvertiserTargetingConfig = Static<typeof AdvertiserTargetingConfigSchema>

export const AdvertiserSchema = Type.Object(
  {
    adServerConfig: Type.Optional(AdvertiserAdServerConfigSchema),
    advertiserId: Type.Optional(
      Type.String({
        description: 'Output only. The unique ID of the advertiser. Assigned by the system.',
        readOnly: true,
      }),
    ),
    billingConfig: Type.Optional(AdvertiserBillingConfigSchema),
    creativeConfig: Type.Optional(AdvertiserCreativeConfigSchema),
    dataAccessConfig: Type.Optional(AdvertiserDataAccessConfigSchema),
    displayName: Type.Optional(
      Type.String({
        description:
          'Required. The display name of the advertiser. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      }),
    ),
    entityStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('ENTITY_STATUS_UNSPECIFIED'),
          Type.Literal('ENTITY_STATUS_ACTIVE'),
          Type.Literal('ENTITY_STATUS_ARCHIVED'),
          Type.Literal('ENTITY_STATUS_DRAFT'),
          Type.Literal('ENTITY_STATUS_PAUSED'),
          Type.Literal('ENTITY_STATUS_SCHEDULED_FOR_DELETION'),
        ],
        {
          description:
            'Required. Controls whether or not insertion orders and line items of the advertiser can spend their budgets and bid on inventory. * Accepted values are `ENTITY_STATUS_ACTIVE`, `ENTITY_STATUS_PAUSED` and `ENTITY_STATUS_SCHEDULED_FOR_DELETION`. * If set to `ENTITY_STATUS_SCHEDULED_FOR_DELETION`, the advertiser will be deleted 30 days from when it was first scheduled for deletion.',
        },
      ),
    ),
    generalConfig: Type.Optional(AdvertiserGeneralConfigSchema),
    integrationDetails: Type.Optional(IntegrationDetailsSchema),
    name: Type.Optional(
      Type.String({
        description: 'Output only. The resource name of the advertiser.',
        readOnly: true,
      }),
    ),
    partnerId: Type.Optional(
      Type.String({
        description:
          'Required. Immutable. The unique ID of the partner that the advertiser belongs to.',
      }),
    ),
    prismaEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether integration with Mediaocean (Prisma) is enabled. By enabling this, you agree to the following: On behalf of my company, I authorize Mediaocean (Prisma) to send budget segment plans to Google, and I authorize Google to send corresponding reporting and invoices from DV360 to Mediaocean for the purposes of budget planning, billing, and reconciliation for this advertiser.',
      }),
    ),
    servingConfig: Type.Optional(AdvertiserTargetingConfigSchema),
    updateTime: Type.Optional(
      Type.String({
        description:
          'Output only. The timestamp when the advertiser was last updated. Assigned by the system.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Advertiser', description: 'A single advertiser in Display & Video 360 (DV360).' },
)

export type Advertiser = Static<typeof AdvertiserSchema>

export const AgeRangeAssignedTargetingOptionDetailsSchema = Type.Object(
  {
    ageRange: Type.Optional(
      Type.Union(
        [
          Type.Literal('AGE_RANGE_UNSPECIFIED'),
          Type.Literal('AGE_RANGE_18_24'),
          Type.Literal('AGE_RANGE_25_34'),
          Type.Literal('AGE_RANGE_35_44'),
          Type.Literal('AGE_RANGE_45_54'),
          Type.Literal('AGE_RANGE_55_64'),
          Type.Literal('AGE_RANGE_65_PLUS'),
          Type.Literal('AGE_RANGE_UNKNOWN'),
          Type.Literal('AGE_RANGE_18_20'),
          Type.Literal('AGE_RANGE_21_24'),
          Type.Literal('AGE_RANGE_25_29'),
          Type.Literal('AGE_RANGE_30_34'),
          Type.Literal('AGE_RANGE_35_39'),
          Type.Literal('AGE_RANGE_40_44'),
          Type.Literal('AGE_RANGE_45_49'),
          Type.Literal('AGE_RANGE_50_54'),
          Type.Literal('AGE_RANGE_55_59'),
          Type.Literal('AGE_RANGE_60_64'),
        ],
        {
          description:
            'The age range of an audience. We only support targeting a continuous age range of an audience. Thus, the age range represented in this field can be 1) targeted solely, or, 2) part of a larger continuous age range. The reach of a continuous age range targeting can be expanded by also targeting an audience of an unknown age. Output only in v1. Required in v2.',
        },
      ),
    ),
  },
  {
    ref: 'AgeRangeAssignedTargetingOptionDetails',
    description:
      'Represents a targetable age range. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_AGE_RANGE`.',
  },
)

export type AgeRangeAssignedTargetingOptionDetails = Static<
  typeof AgeRangeAssignedTargetingOptionDetailsSchema
>

export const AgeRangeTargetingOptionDetailsSchema = Type.Object(
  {
    ageRange: Type.Optional(
      Type.Union(
        [
          Type.Literal('AGE_RANGE_UNSPECIFIED'),
          Type.Literal('AGE_RANGE_18_24'),
          Type.Literal('AGE_RANGE_25_34'),
          Type.Literal('AGE_RANGE_35_44'),
          Type.Literal('AGE_RANGE_45_54'),
          Type.Literal('AGE_RANGE_55_64'),
          Type.Literal('AGE_RANGE_65_PLUS'),
          Type.Literal('AGE_RANGE_UNKNOWN'),
          Type.Literal('AGE_RANGE_18_20'),
          Type.Literal('AGE_RANGE_21_24'),
          Type.Literal('AGE_RANGE_25_29'),
          Type.Literal('AGE_RANGE_30_34'),
          Type.Literal('AGE_RANGE_35_39'),
          Type.Literal('AGE_RANGE_40_44'),
          Type.Literal('AGE_RANGE_45_49'),
          Type.Literal('AGE_RANGE_50_54'),
          Type.Literal('AGE_RANGE_55_59'),
          Type.Literal('AGE_RANGE_60_64'),
        ],
        { description: 'Output only. The age range of an audience.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'AgeRangeTargetingOptionDetails',
    description:
      'Represents a targetable age range. This will be populated in the age_range_details field when targeting_type is `TARGETING_TYPE_AGE_RANGE`.',
  },
)

export type AgeRangeTargetingOptionDetails = Static<typeof AgeRangeTargetingOptionDetailsSchema>

export const AppAssignedTargetingOptionDetailsSchema = Type.Object(
  {
    appId: Type.Optional(
      Type.String({
        description:
          "Required. The ID of the app. Android's Play store app uses bundle ID, for example `com.google.android.gm`. Apple's App store app ID uses 9 digit string, for example `422689480`.",
      }),
    ),
    appPlatform: Type.Optional(
      Type.Union(
        [
          Type.Literal('APP_PLATFORM_UNSPECIFIED'),
          Type.Literal('APP_PLATFORM_IOS'),
          Type.Literal('APP_PLATFORM_ANDROID'),
          Type.Literal('APP_PLATFORM_ROKU'),
          Type.Literal('APP_PLATFORM_AMAZON_FIRETV'),
          Type.Literal('APP_PLATFORM_PLAYSTATION'),
          Type.Literal('APP_PLATFORM_APPLE_TV'),
          Type.Literal('APP_PLATFORM_XBOX'),
          Type.Literal('APP_PLATFORM_SAMSUNG_TV'),
          Type.Literal('APP_PLATFORM_ANDROID_TV'),
          Type.Literal('APP_PLATFORM_GENERIC_CTV'),
        ],
        {
          description:
            'Indicates the platform of the targeted app. If this field is not specified, the app platform will be assumed to be mobile (i.e., Android or iOS), and we will derive the appropriate mobile platform from the app ID.',
        },
      ),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'Output only. The display name of the app.', readOnly: true }),
    ),
    negative: Type.Optional(
      Type.Boolean({ description: 'Indicates if this option is being negatively targeted.' }),
    ),
  },
  {
    ref: 'AppAssignedTargetingOptionDetails',
    description:
      'Details for assigned app targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_APP`.',
  },
)

export type AppAssignedTargetingOptionDetails = Static<
  typeof AppAssignedTargetingOptionDetailsSchema
>

export const AppCategoryAssignedTargetingOptionDetailsSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description: 'Output only. The display name of the app category.',
        readOnly: true,
      }),
    ),
    negative: Type.Optional(
      Type.Boolean({ description: 'Indicates if this option is being negatively targeted.' }),
    ),
    targetingOptionId: Type.Optional(
      Type.String({
        description:
          'Required. The targeting_option_id field when targeting_type is `TARGETING_TYPE_APP_CATEGORY`.',
      }),
    ),
  },
  {
    ref: 'AppCategoryAssignedTargetingOptionDetails',
    description:
      'Details for assigned app category targeting option. This will be populated in the app_category_details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_APP_CATEGORY`.',
  },
)

export type AppCategoryAssignedTargetingOptionDetails = Static<
  typeof AppCategoryAssignedTargetingOptionDetailsSchema
>

export const AppCategoryTargetingOptionDetailsSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({ description: 'Output only. The name of the app collection.', readOnly: true }),
    ),
  },
  {
    ref: 'AppCategoryTargetingOptionDetails',
    description:
      'Represents a targetable collection of apps. A collection lets you target dynamic groups of related apps that are maintained by the platform, for example `All Apps/Google Play/Games`. This will be populated in the app_category_details field when targeting_type is `TARGETING_TYPE_APP_CATEGORY`.',
  },
)

export type AppCategoryTargetingOptionDetails = Static<
  typeof AppCategoryTargetingOptionDetailsSchema
>

export const AssetSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({
        description: 'The asset content. For uploaded assets, the content is the serving path.',
      }),
    ),
    mediaId: Type.Optional(
      Type.String({
        description:
          'Media ID of the uploaded asset. This is a unique identifier for the asset. This ID can be passed to other API calls, e.g. CreateCreative to associate the asset with a creative. The Media ID space updated on **April 5, 2023**. Update media IDs cached before **April 5, 2023** by retrieving the new media ID from associated creative resources or re-uploading the asset.',
      }),
    ),
  },
  { ref: 'Asset', description: 'A single asset.' },
)

export type Asset = Static<typeof AssetSchema>

export const AssetAssociationSchema = Type.Object(
  {
    asset: Type.Optional(AssetSchema),
    role: Type.Optional(
      Type.Union(
        [
          Type.Literal('ASSET_ROLE_UNSPECIFIED'),
          Type.Literal('ASSET_ROLE_MAIN'),
          Type.Literal('ASSET_ROLE_BACKUP'),
          Type.Literal('ASSET_ROLE_POLITE_LOAD'),
          Type.Literal('ASSET_ROLE_HEADLINE'),
          Type.Literal('ASSET_ROLE_LONG_HEADLINE'),
          Type.Literal('ASSET_ROLE_BODY'),
          Type.Literal('ASSET_ROLE_LONG_BODY'),
          Type.Literal('ASSET_ROLE_CAPTION_URL'),
          Type.Literal('ASSET_ROLE_CALL_TO_ACTION'),
          Type.Literal('ASSET_ROLE_ADVERTISER_NAME'),
          Type.Literal('ASSET_ROLE_PRICE'),
          Type.Literal('ASSET_ROLE_ANDROID_APP_ID'),
          Type.Literal('ASSET_ROLE_IOS_APP_ID'),
          Type.Literal('ASSET_ROLE_RATING'),
          Type.Literal('ASSET_ROLE_ICON'),
          Type.Literal('ASSET_ROLE_COVER_IMAGE'),
        ],
        { description: 'The role of this asset for the creative.' },
      ),
    ),
  },
  { ref: 'AssetAssociation', description: 'Asset association for the creative.' },
)

export type AssetAssociation = Static<typeof AssetAssociationSchema>

export const AssignedInventorySourceSchema = Type.Object(
  {
    assignedInventorySourceId: Type.Optional(
      Type.String({
        description:
          'Output only. The unique ID of the assigned inventory source. The ID is only unique within a given inventory source group. It may be reused in other contexts.',
        readOnly: true,
      }),
    ),
    inventorySourceId: Type.Optional(
      Type.String({
        description: 'Required. The ID of the inventory source entity being targeted.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Output only. The resource name of the assigned inventory source.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'AssignedInventorySource',
    description:
      'An assignment between a targetable inventory source and an inventory source group.',
  },
)

export type AssignedInventorySource = Static<typeof AssignedInventorySourceSchema>

export const AssignedLocationSchema = Type.Object(
  {
    assignedLocationId: Type.Optional(
      Type.String({
        description:
          'Output only. The unique ID of the assigned location. The ID is only unique within a location list. It may be reused in other contexts.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Output only. The resource name of the assigned location.',
        readOnly: true,
      }),
    ),
    targetingOptionId: Type.Optional(
      Type.String({
        description:
          'Required. The ID of the targeting option assigned to the location list. Must be of type TARGETING_TYPE_GEO_REGION.',
      }),
    ),
  },
  {
    ref: 'AssignedLocation',
    description:
      'An assignment between a location list and a relevant targeting option. Currently, geo region targeting options are the only supported option for assignment.',
  },
)

export type AssignedLocation = Static<typeof AssignedLocationSchema>

export const FirstAndThirdPartyAudienceTargetingSettingSchema = Type.Object(
  {
    firstAndThirdPartyAudienceId: Type.Optional(
      Type.String({
        description:
          'Required. First and third party audience id of the first and third party audience targeting setting. This id is first_and_third_party_audience_id.',
      }),
    ),
    recency: Type.Optional(
      Type.Union(
        [
          Type.Literal('RECENCY_NO_LIMIT'),
          Type.Literal('RECENCY_1_MINUTE'),
          Type.Literal('RECENCY_5_MINUTES'),
          Type.Literal('RECENCY_10_MINUTES'),
          Type.Literal('RECENCY_15_MINUTES'),
          Type.Literal('RECENCY_30_MINUTES'),
          Type.Literal('RECENCY_1_HOUR'),
          Type.Literal('RECENCY_2_HOURS'),
          Type.Literal('RECENCY_3_HOURS'),
          Type.Literal('RECENCY_6_HOURS'),
          Type.Literal('RECENCY_12_HOURS'),
          Type.Literal('RECENCY_1_DAY'),
          Type.Literal('RECENCY_2_DAYS'),
          Type.Literal('RECENCY_3_DAYS'),
          Type.Literal('RECENCY_5_DAYS'),
          Type.Literal('RECENCY_7_DAYS'),
          Type.Literal('RECENCY_10_DAYS'),
          Type.Literal('RECENCY_14_DAYS'),
          Type.Literal('RECENCY_15_DAYS'),
          Type.Literal('RECENCY_21_DAYS'),
          Type.Literal('RECENCY_28_DAYS'),
          Type.Literal('RECENCY_30_DAYS'),
          Type.Literal('RECENCY_40_DAYS'),
          Type.Literal('RECENCY_45_DAYS'),
          Type.Literal('RECENCY_60_DAYS'),
          Type.Literal('RECENCY_90_DAYS'),
          Type.Literal('RECENCY_120_DAYS'),
          Type.Literal('RECENCY_180_DAYS'),
          Type.Literal('RECENCY_270_DAYS'),
          Type.Literal('RECENCY_365_DAYS'),
        ],
        {
          description:
            'The recency of the first and third party audience targeting setting. Only applicable to first party audiences, otherwise will be ignored. For more info, refer to https://support.google.com/displayvideo/answer/2949947#recency When unspecified, no recency limit will be used.',
        },
      ),
    ),
  },
  {
    ref: 'FirstAndThirdPartyAudienceTargetingSetting',
    description: 'Details of first and third party audience targeting setting.',
  },
)

export type FirstAndThirdPartyAudienceTargetingSetting = Static<
  typeof FirstAndThirdPartyAudienceTargetingSettingSchema
>

export const FirstAndThirdPartyAudienceGroupSchema = Type.Object(
  {
    settings: Type.Optional(
      Type.Array(FirstAndThirdPartyAudienceTargetingSettingSchema, {
        description:
          'Required. All first and third party audience targeting settings in first and third party audience group. Repeated settings with same id are not allowed.',
      }),
    ),
  },
  {
    ref: 'FirstAndThirdPartyAudienceGroup',
    description:
      'Details of first and third party audience group. All first and third party audience targeting settings are logically ‘OR’ of each other.',
  },
)

export type FirstAndThirdPartyAudienceGroup = Static<typeof FirstAndThirdPartyAudienceGroupSchema>

export const GoogleAudienceTargetingSettingSchema = Type.Object(
  {
    googleAudienceId: Type.Optional(
      Type.String({
        description:
          'Required. Google audience id of the Google audience targeting setting. This id is google_audience_id.',
      }),
    ),
  },
  {
    ref: 'GoogleAudienceTargetingSetting',
    description: 'Details of Google audience targeting setting.',
  },
)

export type GoogleAudienceTargetingSetting = Static<typeof GoogleAudienceTargetingSettingSchema>

export const GoogleAudienceGroupSchema = Type.Object(
  {
    settings: Type.Optional(
      Type.Array(GoogleAudienceTargetingSettingSchema, {
        description:
          'Required. All Google audience targeting settings in Google audience group. Repeated settings with same id will be ignored.',
      }),
    ),
  },
  {
    ref: 'GoogleAudienceGroup',
    description:
      'Details of Google audience group. All Google audience targeting settings are logically ‘OR’ of each other.',
  },
)

export type GoogleAudienceGroup = Static<typeof GoogleAudienceGroupSchema>

export const CombinedAudienceTargetingSettingSchema = Type.Object(
  {
    combinedAudienceId: Type.Optional(
      Type.String({
        description:
          'Required. Combined audience id of combined audience targeting setting. This id is combined_audience_id.',
      }),
    ),
  },
  {
    ref: 'CombinedAudienceTargetingSetting',
    description: 'Details of combined audience targeting setting.',
  },
)

export type CombinedAudienceTargetingSetting = Static<typeof CombinedAudienceTargetingSettingSchema>

export const CombinedAudienceGroupSchema = Type.Object(
  {
    settings: Type.Optional(
      Type.Array(CombinedAudienceTargetingSettingSchema, {
        description:
          'Required. All combined audience targeting settings in combined audience group. Repeated settings with same id will be ignored. The number of combined audience settings should be no more than five, error will be thrown otherwise.',
      }),
    ),
  },
  {
    ref: 'CombinedAudienceGroup',
    description:
      'Details of combined audience group. All combined audience targeting settings are logically ‘OR’ of each other.',
  },
)

export type CombinedAudienceGroup = Static<typeof CombinedAudienceGroupSchema>

export const CustomListTargetingSettingSchema = Type.Object(
  {
    customListId: Type.Optional(
      Type.String({
        description:
          'Required. Custom id of custom list targeting setting. This id is custom_list_id.',
      }),
    ),
  },
  { ref: 'CustomListTargetingSetting', description: 'Details of custom list targeting setting.' },
)

export type CustomListTargetingSetting = Static<typeof CustomListTargetingSettingSchema>

export const CustomListGroupSchema = Type.Object(
  {
    settings: Type.Optional(
      Type.Array(CustomListTargetingSettingSchema, {
        description:
          'Required. All custom list targeting settings in custom list group. Repeated settings with same id will be ignored.',
      }),
    ),
  },
  {
    ref: 'CustomListGroup',
    description:
      'Details of custom list group. All custom list targeting settings are logically ‘OR’ of each other.',
  },
)

export type CustomListGroup = Static<typeof CustomListGroupSchema>

export const AudienceGroupAssignedTargetingOptionDetailsSchema = Type.Object(
  {
    excludedFirstAndThirdPartyAudienceGroup: Type.Optional(FirstAndThirdPartyAudienceGroupSchema),
    excludedGoogleAudienceGroup: Type.Optional(GoogleAudienceGroupSchema),
    includedCombinedAudienceGroup: Type.Optional(CombinedAudienceGroupSchema),
    includedCustomListGroup: Type.Optional(CustomListGroupSchema),
    includedFirstAndThirdPartyAudienceGroups: Type.Optional(
      Type.Array(FirstAndThirdPartyAudienceGroupSchema, {
        description:
          "The first and third party audience ids and recencies of included first and third party audience groups. Each first and third party audience group contains first and third party audience ids only. The relation between each first and third party audience group is INTERSECTION, and the result is UNION'ed with other audience groups. Repeated groups with same settings will be ignored.",
      }),
    ),
    includedGoogleAudienceGroup: Type.Optional(GoogleAudienceGroupSchema),
  },
  {
    ref: 'AudienceGroupAssignedTargetingOptionDetails',
    description:
      'Assigned audience group targeting option details. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_AUDIENCE_GROUP`. The relation between each group is UNION, except for excluded_first_and_third_party_audience_group and excluded_google_audience_group, of which COMPLEMENT is used as an INTERSECTION with other groups.',
  },
)

export type AudienceGroupAssignedTargetingOptionDetails = Static<
  typeof AudienceGroupAssignedTargetingOptionDetailsSchema
>

export const AudioContentTypeAssignedTargetingOptionDetailsSchema = Type.Object(
  {
    audioContentType: Type.Optional(
      Type.Union(
        [
          Type.Literal('AUDIO_CONTENT_TYPE_UNSPECIFIED'),
          Type.Literal('AUDIO_CONTENT_TYPE_UNKNOWN'),
          Type.Literal('AUDIO_CONTENT_TYPE_MUSIC'),
          Type.Literal('AUDIO_CONTENT_TYPE_BROADCAST'),
          Type.Literal('AUDIO_CONTENT_TYPE_PODCAST'),
        ],
        { description: 'The audio content type. Output only in v1. Required in v2.' },
      ),
    ),
  },
  {
    ref: 'AudioContentTypeAssignedTargetingOptionDetails',
    description:
      'Details for audio content type assigned targeting option. This will be populated in the audio_content_type_details field when targeting_type is `TARGETING_TYPE_AUDIO_CONTENT_TYPE`. Explicitly targeting all options is not supported. Remove all audio content type targeting options to achieve this effect.',
  },
)

export type AudioContentTypeAssignedTargetingOptionDetails = Static<
  typeof AudioContentTypeAssignedTargetingOptionDetailsSchema
>

export const AuthorizedSellerStatusAssignedTargetingOptionDetailsSchema = Type.Object(
  {
    authorizedSellerStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('AUTHORIZED_SELLER_STATUS_UNSPECIFIED'),
          Type.Literal('AUTHORIZED_SELLER_STATUS_AUTHORIZED_DIRECT_SELLERS_ONLY'),
          Type.Literal('AUTHORIZED_SELLER_STATUS_AUTHORIZED_AND_NON_PARTICIPATING_PUBLISHERS'),
        ],
        { description: 'Output only. The authorized seller status to target.', readOnly: true },
      ),
    ),
    targetingOptionId: Type.Optional(
      Type.String({
        description:
          'Required. The targeting_option_id of a TargetingOption of type `TARGETING_TYPE_AUTHORIZED_SELLER_STATUS`.',
      }),
    ),
  },
  {
    ref: 'AuthorizedSellerStatusAssignedTargetingOptionDetails',
    description:
      'Represents an assigned authorized seller status. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_AUTHORIZED_SELLER_STATUS`.',
  },
)

export type AuthorizedSellerStatusAssignedTargetingOptionDetails = Static<
  typeof AuthorizedSellerStatusAssignedTargetingOptionDetailsSchema
>

export const BrowserAssignedTargetingOptionDetailsSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({ description: 'Output only. The display name of the browser.', readOnly: true }),
    ),
    negative: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if this option is being negatively targeted. All assigned browser targeting options on the same resource must have the same value for this field.',
      }),
    ),
    targetingOptionId: Type.Optional(
      Type.String({
        description:
          'Required. The targeting_option_id of a TargetingOption of type `TARGETING_TYPE_BROWSER`.',
      }),
    ),
  },
  {
    ref: 'BrowserAssignedTargetingOptionDetails',
    description:
      'Details for assigned browser targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_BROWSER`.',
  },
)

export type BrowserAssignedTargetingOptionDetails = Static<
  typeof BrowserAssignedTargetingOptionDetailsSchema
>

export const BusinessChainAssignedTargetingOptionDetailsSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description: 'Output only. The display name of a business chain, e.g. "KFC", "Chase Bank".',
        readOnly: true,
      }),
    ),
    proximityRadiusAmount: Type.Optional(
      Type.Number({
        description:
          'Required. The radius of the area around the business chain that will be targeted. The units of the radius are specified by proximity_radius_unit. Must be 1 to 800 if unit is `DISTANCE_UNIT_KILOMETERS` and 1 to 500 if unit is `DISTANCE_UNIT_MILES`. The minimum increment for both cases is 0.1. Inputs will be rounded to the nearest acceptable value if it is too granular, e.g. 15.57 will become 15.6.',
      }),
    ),
    proximityRadiusUnit: Type.Optional(
      Type.Union(
        [
          Type.Literal('DISTANCE_UNIT_UNSPECIFIED'),
          Type.Literal('DISTANCE_UNIT_MILES'),
          Type.Literal('DISTANCE_UNIT_KILOMETERS'),
        ],
        {
          description: 'Required. The unit of distance by which the targeting radius is measured.',
        },
      ),
    ),
    targetingOptionId: Type.Optional(
      Type.String({
        description:
          'Required. The targeting_option_id of a TargetingOption of type `TARGETING_TYPE_BUSINESS_CHAIN`. Accepted business chain targeting option IDs can be retrieved using SearchTargetingOptions.',
      }),
    ),
  },
  {
    ref: 'BusinessChainAssignedTargetingOptionDetails',
    description:
      'Details for assigned Business chain targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_BUSINESS_CHAIN`.',
  },
)

export type BusinessChainAssignedTargetingOptionDetails = Static<
  typeof BusinessChainAssignedTargetingOptionDetailsSchema
>

export const CarrierAndIspAssignedTargetingOptionDetailsSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description: 'Output only. The display name of the carrier or ISP.',
        readOnly: true,
      }),
    ),
    negative: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if this option is being negatively targeted. All assigned carrier and ISP targeting options on the same resource must have the same value for this field.',
      }),
    ),
    targetingOptionId: Type.Optional(
      Type.String({
        description:
          'Required. The targeting_option_id of a TargetingOption of type `TARGETING_TYPE_CARRIER_AND_ISP`.',
      }),
    ),
  },
  {
    ref: 'CarrierAndIspAssignedTargetingOptionDetails',
    description:
      'Details for assigned carrier and ISP targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_CARRIER_AND_ISP`.',
  },
)

export type CarrierAndIspAssignedTargetingOptionDetails = Static<
  typeof CarrierAndIspAssignedTargetingOptionDetailsSchema
>

export const CategoryAssignedTargetingOptionDetailsSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description: 'Output only. The display name of the category.',
        readOnly: true,
      }),
    ),
    negative: Type.Optional(
      Type.Boolean({ description: 'Indicates if this option is being negatively targeted.' }),
    ),
    targetingOptionId: Type.Optional(
      Type.String({
        description:
          'Required. The targeting_option_id field when targeting_type is `TARGETING_TYPE_CATEGORY`.',
      }),
    ),
  },
  {
    ref: 'CategoryAssignedTargetingOptionDetails',
    description:
      'Assigned category targeting option details. This will be populated in the category_details field when targeting_type is `TARGETING_TYPE_CATEGORY`.',
  },
)

export type CategoryAssignedTargetingOptionDetails = Static<
  typeof CategoryAssignedTargetingOptionDetailsSchema
>

export const ChannelAssignedTargetingOptionDetailsSchema = Type.Object(
  {
    channelId: Type.Optional(
      Type.String({
        description:
          'Required. ID of the channel. Should refer to the channel ID field on a [Partner-owned channel](partners.channels#Channel.FIELDS.channel_id) or [advertiser-owned channel](advertisers.channels#Channel.FIELDS.channel_id) resource.',
      }),
    ),
    negative: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if this option is being negatively targeted. For advertiser level assigned targeting option, this field must be true.',
      }),
    ),
  },
  {
    ref: 'ChannelAssignedTargetingOptionDetails',
    description:
      'Details for assigned channel targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_CHANNEL`.',
  },
)

export type ChannelAssignedTargetingOptionDetails = Static<
  typeof ChannelAssignedTargetingOptionDetailsSchema
>

export const ContentDurationAssignedTargetingOptionDetailsSchema = Type.Object(
  {
    contentDuration: Type.Optional(
      Type.Union(
        [
          Type.Literal('CONTENT_DURATION_UNSPECIFIED'),
          Type.Literal('CONTENT_DURATION_UNKNOWN'),
          Type.Literal('CONTENT_DURATION_0_TO_1_MIN'),
          Type.Literal('CONTENT_DURATION_1_TO_5_MIN'),
          Type.Literal('CONTENT_DURATION_5_TO_15_MIN'),
          Type.Literal('CONTENT_DURATION_15_TO_30_MIN'),
          Type.Literal('CONTENT_DURATION_30_TO_60_MIN'),
          Type.Literal('CONTENT_DURATION_OVER_60_MIN'),
        ],
        { description: 'Output only. The content duration.', readOnly: true },
      ),
    ),
    targetingOptionId: Type.Optional(
      Type.String({
        description:
          'Required. The targeting_option_id field when targeting_type is `TARGETING_TYPE_CONTENT_DURATION`.',
      }),
    ),
  },
  {
    ref: 'ContentDurationAssignedTargetingOptionDetails',
    description:
      'Details for content duration assigned targeting option. This will be populated in the content_duration_details field when targeting_type is `TARGETING_TYPE_CONTENT_DURATION`. Explicitly targeting all options is not supported. Remove all content duration targeting options to achieve this effect.',
  },
)

export type ContentDurationAssignedTargetingOptionDetails = Static<
  typeof ContentDurationAssignedTargetingOptionDetailsSchema
>

export const ContentGenreAssignedTargetingOptionDetailsSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description: 'Output only. The display name of the content genre.',
        readOnly: true,
      }),
    ),
    negative: Type.Optional(
      Type.Boolean({ description: 'Indicates if this option is being negatively targeted.' }),
    ),
    targetingOptionId: Type.Optional(
      Type.String({
        description:
          'Required. The targeting_option_id field when targeting_type is `TARGETING_TYPE_CONTENT_GENRE`.',
      }),
    ),
  },
  {
    ref: 'ContentGenreAssignedTargetingOptionDetails',
    description:
      'Details for content genre assigned targeting option. This will be populated in the content_genre_details field when targeting_type is `TARGETING_TYPE_CONTENT_GENRE`. Explicitly targeting all options is not supported. Remove all content genre targeting options to achieve this effect.',
  },
)

export type ContentGenreAssignedTargetingOptionDetails = Static<
  typeof ContentGenreAssignedTargetingOptionDetailsSchema
>

export const ContentInstreamPositionAssignedTargetingOptionDetailsSchema = Type.Object(
  {
    adType: Type.Optional(
      Type.Union(
        [
          Type.Literal('AD_TYPE_UNSPECIFIED'),
          Type.Literal('AD_TYPE_DISPLAY'),
          Type.Literal('AD_TYPE_VIDEO'),
          Type.Literal('AD_TYPE_AUDIO'),
        ],
        {
          description:
            'Output only. The ad type to target. Only applicable to insertion order targeting and new line items supporting the specified ad type will inherit this targeting option by default. Possible values are: * `AD_TYPE_VIDEO`, the setting will be inherited by new line item when line_item_type is `LINE_ITEM_TYPE_VIDEO_DEFAULT`. * `AD_TYPE_AUDIO`, the setting will be inherited by new line item when line_item_type is `LINE_ITEM_TYPE_AUDIO_DEFAULT`.',
          readOnly: true,
        },
      ),
    ),
    contentInstreamPosition: Type.Optional(
      Type.Union(
        [
          Type.Literal('CONTENT_INSTREAM_POSITION_UNSPECIFIED'),
          Type.Literal('CONTENT_INSTREAM_POSITION_PRE_ROLL'),
          Type.Literal('CONTENT_INSTREAM_POSITION_MID_ROLL'),
          Type.Literal('CONTENT_INSTREAM_POSITION_POST_ROLL'),
          Type.Literal('CONTENT_INSTREAM_POSITION_UNKNOWN'),
        ],
        {
          description:
            'The content instream position for video or audio ads. Output only in v1. Required in v2.',
        },
      ),
    ),
  },
  {
    ref: 'ContentInstreamPositionAssignedTargetingOptionDetails',
    description:
      'Assigned content instream position targeting option details. This will be populated in the content_instream_position_details field when targeting_type is `TARGETING_TYPE_CONTENT_INSTREAM_POSITION`.',
  },
)

export type ContentInstreamPositionAssignedTargetingOptionDetails = Static<
  typeof ContentInstreamPositionAssignedTargetingOptionDetailsSchema
>

export const ContentOutstreamPositionAssignedTargetingOptionDetailsSchema = Type.Object(
  {
    adType: Type.Optional(
      Type.Union(
        [
          Type.Literal('AD_TYPE_UNSPECIFIED'),
          Type.Literal('AD_TYPE_DISPLAY'),
          Type.Literal('AD_TYPE_VIDEO'),
          Type.Literal('AD_TYPE_AUDIO'),
        ],
        {
          description:
            'Output only. The ad type to target. Only applicable to insertion order targeting and new line items supporting the specified ad type will inherit this targeting option by default. Possible values are: * `AD_TYPE_DISPLAY`, the setting will be inherited by new line item when line_item_type is `LINE_ITEM_TYPE_DISPLAY_DEFAULT`. * `AD_TYPE_VIDEO`, the setting will be inherited by new line item when line_item_type is `LINE_ITEM_TYPE_VIDEO_DEFAULT`.',
          readOnly: true,
        },
      ),
    ),
    contentOutstreamPosition: Type.Optional(
      Type.Union(
        [
          Type.Literal('CONTENT_OUTSTREAM_POSITION_UNSPECIFIED'),
          Type.Literal('CONTENT_OUTSTREAM_POSITION_UNKNOWN'),
          Type.Literal('CONTENT_OUTSTREAM_POSITION_IN_ARTICLE'),
          Type.Literal('CONTENT_OUTSTREAM_POSITION_IN_BANNER'),
          Type.Literal('CONTENT_OUTSTREAM_POSITION_IN_FEED'),
          Type.Literal('CONTENT_OUTSTREAM_POSITION_INTERSTITIAL'),
        ],
        { description: 'The content outstream position. Output only in v1. Required in v2.' },
      ),
    ),
  },
  {
    ref: 'ContentOutstreamPositionAssignedTargetingOptionDetails',
    description:
      'Assigned content outstream position targeting option details. This will be populated in the content_outstream_position_details field when targeting_type is `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION`.',
  },
)

export type ContentOutstreamPositionAssignedTargetingOptionDetails = Static<
  typeof ContentOutstreamPositionAssignedTargetingOptionDetailsSchema
>

export const ContentStreamTypeAssignedTargetingOptionDetailsSchema = Type.Object(
  {
    contentStreamType: Type.Optional(
      Type.Union(
        [
          Type.Literal('CONTENT_STREAM_TYPE_UNSPECIFIED'),
          Type.Literal('CONTENT_LIVE_STREAM'),
          Type.Literal('CONTENT_ON_DEMAND'),
        ],
        { description: 'Output only. The content stream type.', readOnly: true },
      ),
    ),
    targetingOptionId: Type.Optional(
      Type.String({
        description:
          'Required. The targeting_option_id field when targeting_type is `TARGETING_TYPE_CONTENT_STREAM_TYPE`.',
      }),
    ),
  },
  {
    ref: 'ContentStreamTypeAssignedTargetingOptionDetails',
    description:
      'Details for content stream type assigned targeting option. This will be populated in the content_stream_type_details field when targeting_type is `TARGETING_TYPE_CONTENT_STREAM_TYPE`. Explicitly targeting all options is not supported. Remove all content stream type targeting options to achieve this effect.',
  },
)

export type ContentStreamTypeAssignedTargetingOptionDetails = Static<
  typeof ContentStreamTypeAssignedTargetingOptionDetailsSchema
>

export const DayAndTimeAssignedTargetingOptionDetailsSchema = Type.Object(
  {
    dayOfWeek: Type.Optional(
      Type.Union(
        [
          Type.Literal('DAY_OF_WEEK_UNSPECIFIED'),
          Type.Literal('MONDAY'),
          Type.Literal('TUESDAY'),
          Type.Literal('WEDNESDAY'),
          Type.Literal('THURSDAY'),
          Type.Literal('FRIDAY'),
          Type.Literal('SATURDAY'),
          Type.Literal('SUNDAY'),
        ],
        { description: 'Required. The day of the week for this day and time targeting setting.' },
      ),
    ),
    endHour: Type.Optional(
      Type.Integer({
        description:
          'Required. The end hour for day and time targeting. Must be between 1 (1 hour after start of day) and 24 (end of day).',
      }),
    ),
    startHour: Type.Optional(
      Type.Integer({
        description:
          'Required. The start hour for day and time targeting. Must be between 0 (start of day) and 23 (1 hour before end of day).',
      }),
    ),
    timeZoneResolution: Type.Optional(
      Type.Union(
        [
          Type.Literal('TIME_ZONE_RESOLUTION_UNSPECIFIED'),
          Type.Literal('TIME_ZONE_RESOLUTION_END_USER'),
          Type.Literal('TIME_ZONE_RESOLUTION_ADVERTISER'),
        ],
        {
          description:
            'Required. The mechanism used to determine which timezone to use for this day and time targeting setting.',
        },
      ),
    ),
  },
  {
    ref: 'DayAndTimeAssignedTargetingOptionDetails',
    description:
      'Representation of a segment of time defined on a specific day of the week and with a start and end time. The time represented by `start_hour` must be before the time represented by `end_hour`.',
  },
)

export type DayAndTimeAssignedTargetingOptionDetails = Static<
  typeof DayAndTimeAssignedTargetingOptionDetailsSchema
>

export const DeviceMakeModelAssignedTargetingOptionDetailsSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description: 'Output only. The display name of the device make and model.',
        readOnly: true,
      }),
    ),
    negative: Type.Optional(
      Type.Boolean({ description: 'Indicates if this option is being negatively targeted.' }),
    ),
    targetingOptionId: Type.Optional(
      Type.String({
        description:
          'Required. The targeting_option_id field when targeting_type is `TARGETING_TYPE_DEVICE_MAKE_MODEL`.',
      }),
    ),
  },
  {
    ref: 'DeviceMakeModelAssignedTargetingOptionDetails',
    description:
      'Assigned device make and model targeting option details. This will be populated in the device_make_model_details field when targeting_type is `TARGETING_TYPE_DEVICE_MAKE_MODEL`.',
  },
)

export type DeviceMakeModelAssignedTargetingOptionDetails = Static<
  typeof DeviceMakeModelAssignedTargetingOptionDetailsSchema
>

export const DeviceTypeAssignedTargetingOptionDetailsSchema = Type.Object(
  {
    deviceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEVICE_TYPE_UNSPECIFIED'),
          Type.Literal('DEVICE_TYPE_COMPUTER'),
          Type.Literal('DEVICE_TYPE_CONNECTED_TV'),
          Type.Literal('DEVICE_TYPE_SMART_PHONE'),
          Type.Literal('DEVICE_TYPE_TABLET'),
        ],
        { description: 'The display name of the device type. Output only in v1. Required in v2.' },
      ),
    ),
    youtubeAndPartnersBidMultiplier: Type.Optional(
      Type.Number({
        description:
          'Output only. Bid multiplier allows you to show your ads more or less frequently based on the device type. It will apply a multiplier on the original bid price. When this field is 0, it indicates this field is not applicable instead of multiplying 0 on the original bid price. For example, if the bid price without multiplier is $10.0 and the multiplier is 1.5 for Tablet, the resulting bid price for Tablet will be $15.0. Only applicable to YouTube and Partners line items.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'DeviceTypeAssignedTargetingOptionDetails',
    description:
      'Targeting details for device type. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_DEVICE_TYPE`.',
  },
)

export type DeviceTypeAssignedTargetingOptionDetails = Static<
  typeof DeviceTypeAssignedTargetingOptionDetailsSchema
>

export const DigitalContentLabelAssignedTargetingOptionDetailsSchema = Type.Object(
  {
    excludedContentRatingTier: Type.Optional(
      Type.Union(
        [
          Type.Literal('CONTENT_RATING_TIER_UNSPECIFIED'),
          Type.Literal('CONTENT_RATING_TIER_UNRATED'),
          Type.Literal('CONTENT_RATING_TIER_GENERAL'),
          Type.Literal('CONTENT_RATING_TIER_PARENTAL_GUIDANCE'),
          Type.Literal('CONTENT_RATING_TIER_TEENS'),
          Type.Literal('CONTENT_RATING_TIER_MATURE'),
          Type.Literal('CONTENT_RATING_TIER_FAMILIES'),
        ],
        {
          description:
            'Required. The display name of the digital content label rating tier to be EXCLUDED.',
        },
      ),
    ),
  },
  {
    ref: 'DigitalContentLabelAssignedTargetingOptionDetails',
    description:
      'Targeting details for digital content label. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION`.',
  },
)

export type DigitalContentLabelAssignedTargetingOptionDetails = Static<
  typeof DigitalContentLabelAssignedTargetingOptionDetailsSchema
>

export const EnvironmentAssignedTargetingOptionDetailsSchema = Type.Object(
  {
    environment: Type.Optional(
      Type.Union(
        [
          Type.Literal('ENVIRONMENT_UNSPECIFIED'),
          Type.Literal('ENVIRONMENT_WEB_OPTIMIZED'),
          Type.Literal('ENVIRONMENT_WEB_NOT_OPTIMIZED'),
          Type.Literal('ENVIRONMENT_APP'),
        ],
        { description: 'The serving environment. Output only in v1. Required in v2.' },
      ),
    ),
  },
  {
    ref: 'EnvironmentAssignedTargetingOptionDetails',
    description:
      'Assigned environment targeting option details. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_ENVIRONMENT`.',
  },
)

export type EnvironmentAssignedTargetingOptionDetails = Static<
  typeof EnvironmentAssignedTargetingOptionDetailsSchema
>

export const ExchangeAssignedTargetingOptionDetailsSchema = Type.Object(
  {
    exchange: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCHANGE_UNSPECIFIED'),
          Type.Literal('EXCHANGE_GOOGLE_AD_MANAGER'),
          Type.Literal('EXCHANGE_APPNEXUS'),
          Type.Literal('EXCHANGE_BRIGHTROLL'),
          Type.Literal('EXCHANGE_ADFORM'),
          Type.Literal('EXCHANGE_ADMETA'),
          Type.Literal('EXCHANGE_ADMIXER'),
          Type.Literal('EXCHANGE_ADSMOGO'),
          Type.Literal('EXCHANGE_ADSWIZZ'),
          Type.Literal('EXCHANGE_BIDSWITCH'),
          Type.Literal('EXCHANGE_BRIGHTROLL_DISPLAY'),
          Type.Literal('EXCHANGE_CADREON'),
          Type.Literal('EXCHANGE_DAILYMOTION'),
          Type.Literal('EXCHANGE_FIVE'),
          Type.Literal('EXCHANGE_FLUCT'),
          Type.Literal('EXCHANGE_FREEWHEEL'),
          Type.Literal('EXCHANGE_GENIEE'),
          Type.Literal('EXCHANGE_GUMGUM'),
          Type.Literal('EXCHANGE_IMOBILE'),
          Type.Literal('EXCHANGE_IBILLBOARD'),
          Type.Literal('EXCHANGE_IMPROVE_DIGITAL'),
          Type.Literal('EXCHANGE_INDEX'),
          Type.Literal('EXCHANGE_KARGO'),
          Type.Literal('EXCHANGE_MICROAD'),
          Type.Literal('EXCHANGE_MOPUB'),
          Type.Literal('EXCHANGE_NEND'),
          Type.Literal('EXCHANGE_ONE_BY_AOL_DISPLAY'),
          Type.Literal('EXCHANGE_ONE_BY_AOL_MOBILE'),
          Type.Literal('EXCHANGE_ONE_BY_AOL_VIDEO'),
          Type.Literal('EXCHANGE_OOYALA'),
          Type.Literal('EXCHANGE_OPENX'),
          Type.Literal('EXCHANGE_PERMODO'),
          Type.Literal('EXCHANGE_PLATFORMONE'),
          Type.Literal('EXCHANGE_PLATFORMID'),
          Type.Literal('EXCHANGE_PUBMATIC'),
          Type.Literal('EXCHANGE_PULSEPOINT'),
          Type.Literal('EXCHANGE_REVENUEMAX'),
          Type.Literal('EXCHANGE_RUBICON'),
          Type.Literal('EXCHANGE_SMARTCLIP'),
          Type.Literal('EXCHANGE_SMARTRTB'),
          Type.Literal('EXCHANGE_SMARTSTREAMTV'),
          Type.Literal('EXCHANGE_SOVRN'),
          Type.Literal('EXCHANGE_SPOTXCHANGE'),
          Type.Literal('EXCHANGE_STROER'),
          Type.Literal('EXCHANGE_TEADSTV'),
          Type.Literal('EXCHANGE_TELARIA'),
          Type.Literal('EXCHANGE_TVN'),
          Type.Literal('EXCHANGE_UNITED'),
          Type.Literal('EXCHANGE_YIELDLAB'),
          Type.Literal('EXCHANGE_YIELDMO'),
          Type.Literal('EXCHANGE_UNRULYX'),
          Type.Literal('EXCHANGE_OPEN8'),
          Type.Literal('EXCHANGE_TRITON'),
          Type.Literal('EXCHANGE_TRIPLELIFT'),
          Type.Literal('EXCHANGE_TABOOLA'),
          Type.Literal('EXCHANGE_INMOBI'),
          Type.Literal('EXCHANGE_SMAATO'),
          Type.Literal('EXCHANGE_AJA'),
          Type.Literal('EXCHANGE_SUPERSHIP'),
          Type.Literal('EXCHANGE_NEXSTAR_DIGITAL'),
          Type.Literal('EXCHANGE_WAZE'),
          Type.Literal('EXCHANGE_SOUNDCAST'),
          Type.Literal('EXCHANGE_SHARETHROUGH'),
          Type.Literal('EXCHANGE_FYBER'),
          Type.Literal('EXCHANGE_RED_FOR_PUBLISHERS'),
          Type.Literal('EXCHANGE_MEDIANET'),
          Type.Literal('EXCHANGE_TAPJOY'),
          Type.Literal('EXCHANGE_VISTAR'),
          Type.Literal('EXCHANGE_DAX'),
          Type.Literal('EXCHANGE_JCD'),
          Type.Literal('EXCHANGE_PLACE_EXCHANGE'),
          Type.Literal('EXCHANGE_APPLOVIN'),
          Type.Literal('EXCHANGE_CONNATIX'),
          Type.Literal('EXCHANGE_RESET_DIGITAL'),
          Type.Literal('EXCHANGE_HIVESTACK'),
        ],
        { description: 'Required. The enum value for the exchange.' },
      ),
    ),
  },
  {
    ref: 'ExchangeAssignedTargetingOptionDetails',
    description:
      'Details for assigned exchange targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_EXCHANGE`.',
  },
)

export type ExchangeAssignedTargetingOptionDetails = Static<
  typeof ExchangeAssignedTargetingOptionDetailsSchema
>

export const GenderAssignedTargetingOptionDetailsSchema = Type.Object(
  {
    gender: Type.Optional(
      Type.Union(
        [
          Type.Literal('GENDER_UNSPECIFIED'),
          Type.Literal('GENDER_MALE'),
          Type.Literal('GENDER_FEMALE'),
          Type.Literal('GENDER_UNKNOWN'),
        ],
        { description: 'The gender of the audience. Output only in v1. Required in v2.' },
      ),
    ),
  },
  {
    ref: 'GenderAssignedTargetingOptionDetails',
    description:
      'Details for assigned gender targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_GENDER`.',
  },
)

export type GenderAssignedTargetingOptionDetails = Static<
  typeof GenderAssignedTargetingOptionDetailsSchema
>

export const GeoRegionAssignedTargetingOptionDetailsSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'Output only. The display name of the geographic region (e.g., "Ontario, Canada").',
        readOnly: true,
      }),
    ),
    geoRegionType: Type.Optional(
      Type.Union(
        [
          Type.Literal('GEO_REGION_TYPE_UNKNOWN'),
          Type.Literal('GEO_REGION_TYPE_OTHER'),
          Type.Literal('GEO_REGION_TYPE_COUNTRY'),
          Type.Literal('GEO_REGION_TYPE_REGION'),
          Type.Literal('GEO_REGION_TYPE_TERRITORY'),
          Type.Literal('GEO_REGION_TYPE_PROVINCE'),
          Type.Literal('GEO_REGION_TYPE_STATE'),
          Type.Literal('GEO_REGION_TYPE_PREFECTURE'),
          Type.Literal('GEO_REGION_TYPE_GOVERNORATE'),
          Type.Literal('GEO_REGION_TYPE_CANTON'),
          Type.Literal('GEO_REGION_TYPE_UNION_TERRITORY'),
          Type.Literal('GEO_REGION_TYPE_AUTONOMOUS_COMMUNITY'),
          Type.Literal('GEO_REGION_TYPE_DMA_REGION'),
          Type.Literal('GEO_REGION_TYPE_METRO'),
          Type.Literal('GEO_REGION_TYPE_CONGRESSIONAL_DISTRICT'),
          Type.Literal('GEO_REGION_TYPE_COUNTY'),
          Type.Literal('GEO_REGION_TYPE_MUNICIPALITY'),
          Type.Literal('GEO_REGION_TYPE_CITY'),
          Type.Literal('GEO_REGION_TYPE_POSTAL_CODE'),
          Type.Literal('GEO_REGION_TYPE_DEPARTMENT'),
          Type.Literal('GEO_REGION_TYPE_AIRPORT'),
          Type.Literal('GEO_REGION_TYPE_TV_REGION'),
          Type.Literal('GEO_REGION_TYPE_OKRUG'),
          Type.Literal('GEO_REGION_TYPE_BOROUGH'),
          Type.Literal('GEO_REGION_TYPE_CITY_REGION'),
          Type.Literal('GEO_REGION_TYPE_ARRONDISSEMENT'),
          Type.Literal('GEO_REGION_TYPE_NEIGHBORHOOD'),
          Type.Literal('GEO_REGION_TYPE_UNIVERSITY'),
          Type.Literal('GEO_REGION_TYPE_DISTRICT'),
        ],
        { description: 'Output only. The type of geographic region targeting.', readOnly: true },
      ),
    ),
    negative: Type.Optional(
      Type.Boolean({ description: 'Indicates if this option is being negatively targeted.' }),
    ),
    targetingOptionId: Type.Optional(
      Type.String({
        description:
          'Required. The targeting_option_id of a TargetingOption of type `TARGETING_TYPE_GEO_REGION`.',
      }),
    ),
  },
  {
    ref: 'GeoRegionAssignedTargetingOptionDetails',
    description:
      'Details for assigned geographic region targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_GEO_REGION`.',
  },
)

export type GeoRegionAssignedTargetingOptionDetails = Static<
  typeof GeoRegionAssignedTargetingOptionDetailsSchema
>

export const HouseholdIncomeAssignedTargetingOptionDetailsSchema = Type.Object(
  {
    householdIncome: Type.Optional(
      Type.Union(
        [
          Type.Literal('HOUSEHOLD_INCOME_UNSPECIFIED'),
          Type.Literal('HOUSEHOLD_INCOME_UNKNOWN'),
          Type.Literal('HOUSEHOLD_INCOME_LOWER_50_PERCENT'),
          Type.Literal('HOUSEHOLD_INCOME_TOP_41_TO_50_PERCENT'),
          Type.Literal('HOUSEHOLD_INCOME_TOP_31_TO_40_PERCENT'),
          Type.Literal('HOUSEHOLD_INCOME_TOP_21_TO_30_PERCENT'),
          Type.Literal('HOUSEHOLD_INCOME_TOP_11_TO_20_PERCENT'),
          Type.Literal('HOUSEHOLD_INCOME_TOP_10_PERCENT'),
        ],
        { description: 'The household income of the audience. Output only in v1. Required in v2.' },
      ),
    ),
  },
  {
    ref: 'HouseholdIncomeAssignedTargetingOptionDetails',
    description:
      'Details for assigned household income targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_HOUSEHOLD_INCOME`.',
  },
)

export type HouseholdIncomeAssignedTargetingOptionDetails = Static<
  typeof HouseholdIncomeAssignedTargetingOptionDetailsSchema
>

export const InventorySourceAssignedTargetingOptionDetailsSchema = Type.Object(
  {
    inventorySourceId: Type.Optional(
      Type.String({
        description:
          'Required. ID of the inventory source. Should refer to the inventory_source_id field of an InventorySource resource.',
      }),
    ),
  },
  {
    ref: 'InventorySourceAssignedTargetingOptionDetails',
    description:
      'Targeting details for inventory source. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_INVENTORY_SOURCE`.',
  },
)

export type InventorySourceAssignedTargetingOptionDetails = Static<
  typeof InventorySourceAssignedTargetingOptionDetailsSchema
>

export const InventorySourceGroupAssignedTargetingOptionDetailsSchema = Type.Object(
  {
    inventorySourceGroupId: Type.Optional(
      Type.String({
        description:
          'Required. ID of the inventory source group. Should refer to the inventory_source_group_id field of an InventorySourceGroup resource.',
      }),
    ),
  },
  {
    ref: 'InventorySourceGroupAssignedTargetingOptionDetails',
    description:
      'Targeting details for inventory source group. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_INVENTORY_SOURCE_GROUP`.',
  },
)

export type InventorySourceGroupAssignedTargetingOptionDetails = Static<
  typeof InventorySourceGroupAssignedTargetingOptionDetailsSchema
>

export const KeywordAssignedTargetingOptionDetailsSchema = Type.Object(
  {
    keyword: Type.Optional(
      Type.String({
        description:
          'Required. The keyword, for example `car insurance`. Positive keyword cannot be offensive word. Must be UTF-8 encoded with a maximum size of 255 bytes. Maximum number of characters is 80. Maximum number of words is 10.',
      }),
    ),
    negative: Type.Optional(
      Type.Boolean({ description: 'Indicates if this option is being negatively targeted.' }),
    ),
  },
  {
    ref: 'KeywordAssignedTargetingOptionDetails',
    description:
      'Details for assigned keyword targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_KEYWORD`.',
  },
)

export type KeywordAssignedTargetingOptionDetails = Static<
  typeof KeywordAssignedTargetingOptionDetailsSchema
>

export const LanguageAssignedTargetingOptionDetailsSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description: 'Output only. The display name of the language (e.g., "French").',
        readOnly: true,
      }),
    ),
    negative: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if this option is being negatively targeted. All assigned language targeting options on the same resource must have the same value for this field.',
      }),
    ),
    targetingOptionId: Type.Optional(
      Type.String({
        description:
          'Required. The targeting_option_id of a TargetingOption of type `TARGETING_TYPE_LANGUAGE`.',
      }),
    ),
  },
  {
    ref: 'LanguageAssignedTargetingOptionDetails',
    description:
      'Details for assigned language targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_LANGUAGE`.',
  },
)

export type LanguageAssignedTargetingOptionDetails = Static<
  typeof LanguageAssignedTargetingOptionDetailsSchema
>

export const NativeContentPositionAssignedTargetingOptionDetailsSchema = Type.Object(
  {
    contentPosition: Type.Optional(
      Type.Union(
        [
          Type.Literal('NATIVE_CONTENT_POSITION_UNSPECIFIED'),
          Type.Literal('NATIVE_CONTENT_POSITION_UNKNOWN'),
          Type.Literal('NATIVE_CONTENT_POSITION_IN_ARTICLE'),
          Type.Literal('NATIVE_CONTENT_POSITION_IN_FEED'),
          Type.Literal('NATIVE_CONTENT_POSITION_PERIPHERAL'),
          Type.Literal('NATIVE_CONTENT_POSITION_RECOMMENDATION'),
        ],
        { description: 'The content position. Output only in v1. Required in v2.' },
      ),
    ),
  },
  {
    ref: 'NativeContentPositionAssignedTargetingOptionDetails',
    description:
      'Details for native content position assigned targeting option. This will be populated in the native_content_position_details field when targeting_type is `TARGETING_TYPE_NATIVE_CONTENT_POSITION`. Explicitly targeting all options is not supported. Remove all native content position targeting options to achieve this effect.',
  },
)

export type NativeContentPositionAssignedTargetingOptionDetails = Static<
  typeof NativeContentPositionAssignedTargetingOptionDetailsSchema
>

export const NegativeKeywordListAssignedTargetingOptionDetailsSchema = Type.Object(
  {
    negativeKeywordListId: Type.Optional(
      Type.String({
        description:
          'Required. ID of the negative keyword list. Should refer to the negative_keyword_list_id field of a NegativeKeywordList resource.',
      }),
    ),
  },
  {
    ref: 'NegativeKeywordListAssignedTargetingOptionDetails',
    description:
      'Targeting details for negative keyword list. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_NEGATIVE_KEYWORD_LIST`.',
  },
)

export type NegativeKeywordListAssignedTargetingOptionDetails = Static<
  typeof NegativeKeywordListAssignedTargetingOptionDetailsSchema
>

export const OmidAssignedTargetingOptionDetailsSchema = Type.Object(
  {
    omid: Type.Optional(
      Type.Union([Type.Literal('OMID_UNSPECIFIED'), Type.Literal('OMID_FOR_MOBILE_DISPLAY_ADS')], {
        description:
          'The type of Open Measurement enabled inventory. Output only in v1. Required in v2.',
      }),
    ),
  },
  {
    ref: 'OmidAssignedTargetingOptionDetails',
    description:
      'Represents a targetable Open Measurement enabled inventory type. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_OMID`.',
  },
)

export type OmidAssignedTargetingOptionDetails = Static<
  typeof OmidAssignedTargetingOptionDetailsSchema
>

export const OnScreenPositionAssignedTargetingOptionDetailsSchema = Type.Object(
  {
    adType: Type.Optional(
      Type.Union(
        [
          Type.Literal('AD_TYPE_UNSPECIFIED'),
          Type.Literal('AD_TYPE_DISPLAY'),
          Type.Literal('AD_TYPE_VIDEO'),
          Type.Literal('AD_TYPE_AUDIO'),
        ],
        {
          description:
            'Output only. The ad type to target. Only applicable to insertion order targeting and new line items supporting the specified ad type will inherit this targeting option by default. Possible values are: * `AD_TYPE_DISPLAY`, the setting will be inherited by new line item when line_item_type is `LINE_ITEM_TYPE_DISPLAY_DEFAULT`. * `AD_TYPE_VIDEO`, the setting will be inherited by new line item when line_item_type is `LINE_ITEM_TYPE_VIDEO_DEFAULT`.',
          readOnly: true,
        },
      ),
    ),
    onScreenPosition: Type.Optional(
      Type.Union(
        [
          Type.Literal('ON_SCREEN_POSITION_UNSPECIFIED'),
          Type.Literal('ON_SCREEN_POSITION_UNKNOWN'),
          Type.Literal('ON_SCREEN_POSITION_ABOVE_THE_FOLD'),
          Type.Literal('ON_SCREEN_POSITION_BELOW_THE_FOLD'),
        ],
        { description: 'Output only. The on screen position.', readOnly: true },
      ),
    ),
    targetingOptionId: Type.Optional(
      Type.String({
        description:
          'Required. The targeting_option_id field when targeting_type is `TARGETING_TYPE_ON_SCREEN_POSITION`.',
      }),
    ),
  },
  {
    ref: 'OnScreenPositionAssignedTargetingOptionDetails',
    description:
      'On screen position targeting option details. This will be populated in the on_screen_position_details field when targeting_type is `TARGETING_TYPE_ON_SCREEN_POSITION`.',
  },
)

export type OnScreenPositionAssignedTargetingOptionDetails = Static<
  typeof OnScreenPositionAssignedTargetingOptionDetailsSchema
>

export const OperatingSystemAssignedTargetingOptionDetailsSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description: 'Output only. The display name of the operating system.',
        readOnly: true,
      }),
    ),
    negative: Type.Optional(
      Type.Boolean({ description: 'Indicates if this option is being negatively targeted.' }),
    ),
    targetingOptionId: Type.Optional(
      Type.String({
        description:
          'Required. The targeting option ID populated in targeting_option_id field when targeting_type is `TARGETING_TYPE_OPERATING_SYSTEM`.',
      }),
    ),
  },
  {
    ref: 'OperatingSystemAssignedTargetingOptionDetails',
    description:
      'Assigned operating system targeting option details. This will be populated in the operating_system_details field when targeting_type is `TARGETING_TYPE_OPERATING_SYSTEM`.',
  },
)

export type OperatingSystemAssignedTargetingOptionDetails = Static<
  typeof OperatingSystemAssignedTargetingOptionDetailsSchema
>

export const ParentalStatusAssignedTargetingOptionDetailsSchema = Type.Object(
  {
    parentalStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('PARENTAL_STATUS_UNSPECIFIED'),
          Type.Literal('PARENTAL_STATUS_PARENT'),
          Type.Literal('PARENTAL_STATUS_NOT_A_PARENT'),
          Type.Literal('PARENTAL_STATUS_UNKNOWN'),
        ],
        { description: 'The parental status of the audience. Output only in v1. Required in v2.' },
      ),
    ),
  },
  {
    ref: 'ParentalStatusAssignedTargetingOptionDetails',
    description:
      'Details for assigned parental status targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_PARENTAL_STATUS`.',
  },
)

export type ParentalStatusAssignedTargetingOptionDetails = Static<
  typeof ParentalStatusAssignedTargetingOptionDetailsSchema
>

export const PoiAssignedTargetingOptionDetailsSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'Output only. The display name of a POI, e.g. "Times Square", "Space Needle", followed by its full address if available.',
        readOnly: true,
      }),
    ),
    latitude: Type.Optional(
      Type.Number({
        description: 'Output only. Latitude of the POI rounding to 6th decimal place.',
        readOnly: true,
      }),
    ),
    longitude: Type.Optional(
      Type.Number({
        description: 'Output only. Longitude of the POI rounding to 6th decimal place.',
        readOnly: true,
      }),
    ),
    proximityRadiusAmount: Type.Optional(
      Type.Number({
        description:
          'Required. The radius of the area around the POI that will be targeted. The units of the radius are specified by proximity_radius_unit. Must be 1 to 800 if unit is `DISTANCE_UNIT_KILOMETERS` and 1 to 500 if unit is `DISTANCE_UNIT_MILES`.',
      }),
    ),
    proximityRadiusUnit: Type.Optional(
      Type.Union(
        [
          Type.Literal('DISTANCE_UNIT_UNSPECIFIED'),
          Type.Literal('DISTANCE_UNIT_MILES'),
          Type.Literal('DISTANCE_UNIT_KILOMETERS'),
        ],
        {
          description: 'Required. The unit of distance by which the targeting radius is measured.',
        },
      ),
    ),
    targetingOptionId: Type.Optional(
      Type.String({
        description:
          'Required. The targeting_option_id of a TargetingOption of type `TARGETING_TYPE_POI`. Accepted POI targeting option IDs can be retrieved using SearchTargetingOptions. If targeting a specific latitude/longitude coordinate removed from an address or POI name, you can generate the necessary targeting option ID by rounding the desired coordinate values to the 6th decimal place, removing the decimals, and concatenating the string values separated by a semicolon. For example, you can target the latitude/longitude pair of 40.7414691, -74.003387 using the targeting option ID "40741469;-74003387".',
      }),
    ),
  },
  {
    ref: 'PoiAssignedTargetingOptionDetails',
    description:
      'Details for assigned POI targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_POI`.',
  },
)

export type PoiAssignedTargetingOptionDetails = Static<
  typeof PoiAssignedTargetingOptionDetailsSchema
>

export const ProximityLocationListAssignedTargetingOptionDetailsSchema = Type.Object(
  {
    proximityLocationListId: Type.Optional(
      Type.String({
        description:
          'Required. ID of the proximity location list. Should refer to the location_list_id field of a LocationList resource whose type is `TARGETING_LOCATION_TYPE_PROXIMITY`.',
      }),
    ),
    proximityRadius: Type.Optional(
      Type.Number({
        description:
          'Required. Radius expressed in the distance units set in proximity_radius_unit. This represents the size of the area around a chosen location that will be targeted. Radius should be between 1 and 500 miles or 800 kilometers.',
      }),
    ),
    proximityRadiusUnit: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROXIMITY_RADIUS_UNIT_UNSPECIFIED'),
          Type.Literal('PROXIMITY_RADIUS_UNIT_MILES'),
          Type.Literal('PROXIMITY_RADIUS_UNIT_KILOMETERS'),
        ],
        { description: 'Required. Radius distance units.' },
      ),
    ),
  },
  {
    ref: 'ProximityLocationListAssignedTargetingOptionDetails',
    description:
      'Targeting details for proximity location list. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_PROXIMITY_LOCATION_LIST`.',
  },
)

export type ProximityLocationListAssignedTargetingOptionDetails = Static<
  typeof ProximityLocationListAssignedTargetingOptionDetailsSchema
>

export const RegionalLocationListAssignedTargetingOptionDetailsSchema = Type.Object(
  {
    negative: Type.Optional(
      Type.Boolean({ description: 'Indicates if this option is being negatively targeted.' }),
    ),
    regionalLocationListId: Type.Optional(
      Type.String({
        description:
          'Required. ID of the regional location list. Should refer to the location_list_id field of a LocationList resource whose type is `TARGETING_LOCATION_TYPE_REGIONAL`.',
      }),
    ),
  },
  {
    ref: 'RegionalLocationListAssignedTargetingOptionDetails',
    description:
      'Targeting details for regional location list. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_REGIONAL_LOCATION_LIST`.',
  },
)

export type RegionalLocationListAssignedTargetingOptionDetails = Static<
  typeof RegionalLocationListAssignedTargetingOptionDetailsSchema
>

export const SensitiveCategoryAssignedTargetingOptionDetailsSchema = Type.Object(
  {
    excludedSensitiveCategory: Type.Optional(
      Type.Union(
        [
          Type.Literal('SENSITIVE_CATEGORY_UNSPECIFIED'),
          Type.Literal('SENSITIVE_CATEGORY_ADULT'),
          Type.Literal('SENSITIVE_CATEGORY_DEROGATORY'),
          Type.Literal('SENSITIVE_CATEGORY_DOWNLOADS_SHARING'),
          Type.Literal('SENSITIVE_CATEGORY_WEAPONS'),
          Type.Literal('SENSITIVE_CATEGORY_GAMBLING'),
          Type.Literal('SENSITIVE_CATEGORY_VIOLENCE'),
          Type.Literal('SENSITIVE_CATEGORY_SUGGESTIVE'),
          Type.Literal('SENSITIVE_CATEGORY_PROFANITY'),
          Type.Literal('SENSITIVE_CATEGORY_ALCOHOL'),
          Type.Literal('SENSITIVE_CATEGORY_DRUGS'),
          Type.Literal('SENSITIVE_CATEGORY_TOBACCO'),
          Type.Literal('SENSITIVE_CATEGORY_POLITICS'),
          Type.Literal('SENSITIVE_CATEGORY_RELIGION'),
          Type.Literal('SENSITIVE_CATEGORY_TRAGEDY'),
          Type.Literal('SENSITIVE_CATEGORY_TRANSPORTATION_ACCIDENTS'),
          Type.Literal('SENSITIVE_CATEGORY_SENSITIVE_SOCIAL_ISSUES'),
          Type.Literal('SENSITIVE_CATEGORY_SHOCKING'),
          Type.Literal('SENSITIVE_CATEGORY_EMBEDDED_VIDEO'),
          Type.Literal('SENSITIVE_CATEGORY_LIVE_STREAMING_VIDEO'),
        ],
        {
          description:
            'Required. An enum for the DV360 Sensitive category content classified to be EXCLUDED.',
        },
      ),
    ),
  },
  {
    ref: 'SensitiveCategoryAssignedTargetingOptionDetails',
    description:
      'Targeting details for sensitive category. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION`.',
  },
)

export type SensitiveCategoryAssignedTargetingOptionDetails = Static<
  typeof SensitiveCategoryAssignedTargetingOptionDetailsSchema
>

export const SessionPositionAssignedTargetingOptionDetailsSchema = Type.Object(
  {
    sessionPosition: Type.Optional(
      Type.Union(
        [
          Type.Literal('SESSION_POSITION_UNSPECIFIED'),
          Type.Literal('SESSION_POSITION_FIRST_IMPRESSION'),
        ],
        { description: 'The position where the ad will show in a session.' },
      ),
    ),
  },
  {
    ref: 'SessionPositionAssignedTargetingOptionDetails',
    description:
      'Details for session position assigned targeting option. This will be populated in the session_position_details field when targeting_type is `TARGETING_TYPE_SESSION_POSITION`.',
  },
)

export type SessionPositionAssignedTargetingOptionDetails = Static<
  typeof SessionPositionAssignedTargetingOptionDetailsSchema
>

export const SubExchangeAssignedTargetingOptionDetailsSchema = Type.Object(
  {
    targetingOptionId: Type.Optional(
      Type.String({
        description:
          'Required. The targeting_option_id of a TargetingOption of type `TARGETING_TYPE_SUB_EXCHANGE`.',
      }),
    ),
  },
  {
    ref: 'SubExchangeAssignedTargetingOptionDetails',
    description:
      'Details for assigned sub-exchange targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_SUB_EXCHANGE`.',
  },
)

export type SubExchangeAssignedTargetingOptionDetails = Static<
  typeof SubExchangeAssignedTargetingOptionDetailsSchema
>

export const DoubleVerifyAppStarRatingSchema = Type.Object(
  {
    avoidInsufficientStarRating: Type.Optional(
      Type.Boolean({ description: 'Avoid bidding on apps with insufficient star ratings.' }),
    ),
    avoidedStarRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('APP_STAR_RATE_UNSPECIFIED'),
          Type.Literal('APP_STAR_RATE_1_POINT_5_LESS'),
          Type.Literal('APP_STAR_RATE_2_LESS'),
          Type.Literal('APP_STAR_RATE_2_POINT_5_LESS'),
          Type.Literal('APP_STAR_RATE_3_LESS'),
          Type.Literal('APP_STAR_RATE_3_POINT_5_LESS'),
          Type.Literal('APP_STAR_RATE_4_LESS'),
          Type.Literal('APP_STAR_RATE_4_POINT_5_LESS'),
        ],
        { description: 'Avoid bidding on apps with the star ratings.' },
      ),
    ),
  },
  {
    ref: 'DoubleVerifyAppStarRating',
    description: 'Details of DoubleVerify star ratings settings.',
  },
)

export type DoubleVerifyAppStarRating = Static<typeof DoubleVerifyAppStarRatingSchema>

export const DoubleVerifyBrandSafetyCategoriesSchema = Type.Object(
  {
    avoidUnknownBrandSafetyCategory: Type.Optional(
      Type.Boolean({ description: 'Unknown or unrateable.' }),
    ),
    avoidedHighSeverityCategories: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('HIGHER_SEVERITY_UNSPECIFIED'),
          Type.Literal('ADULT_CONTENT_PORNOGRAPHY'),
          Type.Literal('COPYRIGHT_INFRINGEMENT'),
          Type.Literal('SUBSTANCE_ABUSE'),
          Type.Literal('GRAPHIC_VIOLENCE_WEAPONS'),
          Type.Literal('HATE_PROFANITY'),
          Type.Literal('CRIMINAL_SKILLS'),
          Type.Literal('NUISANCE_INCENTIVIZED_MALWARE_CLUTTER'),
        ]),
        { description: 'Brand safety high severity avoidance categories.' },
      ),
    ),
    avoidedMediumSeverityCategories: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('MEDIUM_SEVERITY_UNSPECIFIED'),
          Type.Literal('AD_SERVERS'),
          Type.Literal('ADULT_CONTENT_SWIMSUIT'),
          Type.Literal('ALTERNATIVE_LIFESTYLES'),
          Type.Literal('CELEBRITY_GOSSIP'),
          Type.Literal('GAMBLING'),
          Type.Literal('OCCULT'),
          Type.Literal('SEX_EDUCATION'),
          Type.Literal('DISASTER_AVIATION'),
          Type.Literal('DISASTER_MAN_MADE'),
          Type.Literal('DISASTER_NATURAL'),
          Type.Literal('DISASTER_TERRORIST_EVENTS'),
          Type.Literal('DISASTER_VEHICLE'),
          Type.Literal('ALCOHOL'),
          Type.Literal('SMOKING'),
          Type.Literal('NEGATIVE_NEWS_FINANCIAL'),
          Type.Literal('NON_ENGLISH'),
          Type.Literal('PARKING_PAGE'),
          Type.Literal('UNMODERATED_UGC'),
          Type.Literal('INFLAMMATORY_POLITICS_AND_NEWS'),
          Type.Literal('NEGATIVE_NEWS_PHARMACEUTICAL'),
        ]),
        { description: 'Brand safety medium severity avoidance categories.' },
      ),
    ),
  },
  { ref: 'DoubleVerifyBrandSafetyCategories', description: 'Settings for brand safety controls.' },
)

export type DoubleVerifyBrandSafetyCategories = Static<
  typeof DoubleVerifyBrandSafetyCategoriesSchema
>

export const DoubleVerifyDisplayViewabilitySchema = Type.Object(
  {
    iab: Type.Optional(
      Type.Union(
        [
          Type.Literal('IAB_VIEWED_RATE_UNSPECIFIED'),
          Type.Literal('IAB_VIEWED_RATE_80_PERCENT_HIGHER'),
          Type.Literal('IAB_VIEWED_RATE_75_PERCENT_HIGHER'),
          Type.Literal('IAB_VIEWED_RATE_70_PERCENT_HIGHER'),
          Type.Literal('IAB_VIEWED_RATE_65_PERCENT_HIGHER'),
          Type.Literal('IAB_VIEWED_RATE_60_PERCENT_HIGHER'),
          Type.Literal('IAB_VIEWED_RATE_55_PERCENT_HIGHER'),
          Type.Literal('IAB_VIEWED_RATE_50_PERCENT_HIGHER'),
          Type.Literal('IAB_VIEWED_RATE_40_PERCENT_HIGHER'),
          Type.Literal('IAB_VIEWED_RATE_30_PERCENT_HIGHER'),
        ],
        { description: 'Target web and app inventory to maximize IAB viewable rate.' },
      ),
    ),
    viewableDuring: Type.Optional(
      Type.Union(
        [
          Type.Literal('AVERAGE_VIEW_DURATION_UNSPECIFIED'),
          Type.Literal('AVERAGE_VIEW_DURATION_5_SEC'),
          Type.Literal('AVERAGE_VIEW_DURATION_10_SEC'),
          Type.Literal('AVERAGE_VIEW_DURATION_15_SEC'),
        ],
        { description: 'Target web and app inventory to maximize 100% viewable duration.' },
      ),
    ),
  },
  {
    ref: 'DoubleVerifyDisplayViewability',
    description: 'Details of DoubleVerify display viewability settings.',
  },
)

export type DoubleVerifyDisplayViewability = Static<typeof DoubleVerifyDisplayViewabilitySchema>

export const DoubleVerifyFraudInvalidTrafficSchema = Type.Object(
  {
    avoidInsufficientOption: Type.Optional(
      Type.Boolean({ description: 'Insufficient Historical Fraud & IVT Stats.' }),
    ),
    avoidedFraudOption: Type.Optional(
      Type.Union(
        [
          Type.Literal('FRAUD_UNSPECIFIED'),
          Type.Literal('AD_IMPRESSION_FRAUD_100'),
          Type.Literal('AD_IMPRESSION_FRAUD_50'),
          Type.Literal('AD_IMPRESSION_FRAUD_25'),
          Type.Literal('AD_IMPRESSION_FRAUD_10'),
          Type.Literal('AD_IMPRESSION_FRAUD_8'),
          Type.Literal('AD_IMPRESSION_FRAUD_6'),
          Type.Literal('AD_IMPRESSION_FRAUD_4'),
          Type.Literal('AD_IMPRESSION_FRAUD_2'),
        ],
        { description: 'Avoid Sites and Apps with historical Fraud & IVT.' },
      ),
    ),
  },
  {
    ref: 'DoubleVerifyFraudInvalidTraffic',
    description: 'DoubleVerify Fraud & Invalid Traffic settings.',
  },
)

export type DoubleVerifyFraudInvalidTraffic = Static<typeof DoubleVerifyFraudInvalidTrafficSchema>

export const DoubleVerifyVideoViewabilitySchema = Type.Object(
  {
    playerImpressionRate: Type.Optional(
      Type.Union(
        [
          Type.Literal('PLAYER_SIZE_400X300_UNSPECIFIED'),
          Type.Literal('PLAYER_SIZE_400X300_95'),
          Type.Literal('PLAYER_SIZE_400X300_70'),
          Type.Literal('PLAYER_SIZE_400X300_25'),
          Type.Literal('PLAYER_SIZE_400X300_5'),
        ],
        {
          description:
            'Target inventory to maximize impressions with 400x300 or greater player size.',
        },
      ),
    ),
    videoIab: Type.Optional(
      Type.Union(
        [
          Type.Literal('VIDEO_IAB_UNSPECIFIED'),
          Type.Literal('IAB_VIEWABILITY_80_PERCENT_HIGHER'),
          Type.Literal('IAB_VIEWABILITY_75_PERCENT_HIGHER'),
          Type.Literal('IAB_VIEWABILITY_70_PERCENT_HIGHER'),
          Type.Literal('IAB_VIEWABILITY_65_PERCENT_HIHGER'),
          Type.Literal('IAB_VIEWABILITY_60_PERCENT_HIGHER'),
          Type.Literal('IAB_VIEWABILITY_55_PERCENT_HIHGER'),
          Type.Literal('IAB_VIEWABILITY_50_PERCENT_HIGHER'),
          Type.Literal('IAB_VIEWABILITY_40_PERCENT_HIHGER'),
          Type.Literal('IAB_VIEWABILITY_30_PERCENT_HIHGER'),
        ],
        { description: 'Target web inventory to maximize IAB viewable rate.' },
      ),
    ),
    videoViewableRate: Type.Optional(
      Type.Union(
        [
          Type.Literal('VIDEO_VIEWABLE_RATE_UNSPECIFIED'),
          Type.Literal('VIEWED_PERFORMANCE_40_PERCENT_HIGHER'),
          Type.Literal('VIEWED_PERFORMANCE_35_PERCENT_HIGHER'),
          Type.Literal('VIEWED_PERFORMANCE_30_PERCENT_HIGHER'),
          Type.Literal('VIEWED_PERFORMANCE_25_PERCENT_HIGHER'),
          Type.Literal('VIEWED_PERFORMANCE_20_PERCENT_HIGHER'),
          Type.Literal('VIEWED_PERFORMANCE_10_PERCENT_HIGHER'),
        ],
        { description: 'Target web inventory to maximize fully viewable rate.' },
      ),
    ),
  },
  {
    ref: 'DoubleVerifyVideoViewability',
    description: 'Details of DoubleVerify video viewability settings.',
  },
)

export type DoubleVerifyVideoViewability = Static<typeof DoubleVerifyVideoViewabilitySchema>

export const DoubleVerifySchema = Type.Object(
  {
    appStarRating: Type.Optional(DoubleVerifyAppStarRatingSchema),
    avoidedAgeRatings: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('AGE_RATING_UNSPECIFIED'),
          Type.Literal('APP_AGE_RATE_UNKNOWN'),
          Type.Literal('APP_AGE_RATE_4_PLUS'),
          Type.Literal('APP_AGE_RATE_9_PLUS'),
          Type.Literal('APP_AGE_RATE_12_PLUS'),
          Type.Literal('APP_AGE_RATE_17_PLUS'),
          Type.Literal('APP_AGE_RATE_18_PLUS'),
        ]),
        { description: 'Avoid bidding on apps with the age rating.' },
      ),
    ),
    brandSafetyCategories: Type.Optional(DoubleVerifyBrandSafetyCategoriesSchema),
    customSegmentId: Type.Optional(
      Type.String({
        description:
          'The custom segment ID provided by DoubleVerify. The ID must start with "51" and consist of eight digits. Custom segment ID cannot be specified along with any of the following fields: * brand_safety_categories * avoided_age_ratings * app_star_rating * fraud_invalid_traffic',
      }),
    ),
    displayViewability: Type.Optional(DoubleVerifyDisplayViewabilitySchema),
    fraudInvalidTraffic: Type.Optional(DoubleVerifyFraudInvalidTrafficSchema),
    videoViewability: Type.Optional(DoubleVerifyVideoViewabilitySchema),
  },
  { ref: 'DoubleVerify', description: 'Details of DoubleVerify settings.' },
)

export type DoubleVerify = Static<typeof DoubleVerifySchema>

export const IntegralAdScienceSchema = Type.Object(
  {
    customSegmentId: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The custom segment ID provided by Integral Ad Science. The ID must be between `1000001` and `1999999`, inclusive.',
      }),
    ),
    displayViewability: Type.Optional(
      Type.Union(
        [
          Type.Literal('PERFORMANCE_VIEWABILITY_UNSPECIFIED'),
          Type.Literal('PERFORMANCE_VIEWABILITY_40'),
          Type.Literal('PERFORMANCE_VIEWABILITY_50'),
          Type.Literal('PERFORMANCE_VIEWABILITY_60'),
          Type.Literal('PERFORMANCE_VIEWABILITY_70'),
        ],
        { description: 'Display Viewability section (applicable to display line items only).' },
      ),
    ),
    excludeUnrateable: Type.Optional(
      Type.Boolean({ description: 'Brand Safety - **Unrateable**.' }),
    ),
    excludedAdFraudRisk: Type.Optional(
      Type.Union(
        [
          Type.Literal('SUSPICIOUS_ACTIVITY_UNSPECIFIED'),
          Type.Literal('SUSPICIOUS_ACTIVITY_HR'),
          Type.Literal('SUSPICIOUS_ACTIVITY_HMR'),
        ],
        { description: 'Ad Fraud settings.' },
      ),
    ),
    excludedAdultRisk: Type.Optional(
      Type.Union(
        [Type.Literal('ADULT_UNSPECIFIED'), Type.Literal('ADULT_HR'), Type.Literal('ADULT_HMR')],
        { description: 'Brand Safety - **Adult content**.' },
      ),
    ),
    excludedAlcoholRisk: Type.Optional(
      Type.Union(
        [
          Type.Literal('ALCOHOL_UNSPECIFIED'),
          Type.Literal('ALCOHOL_HR'),
          Type.Literal('ALCOHOL_HMR'),
        ],
        { description: 'Brand Safety - **Alcohol**.' },
      ),
    ),
    excludedDrugsRisk: Type.Optional(
      Type.Union(
        [Type.Literal('DRUGS_UNSPECIFIED'), Type.Literal('DRUGS_HR'), Type.Literal('DRUGS_HMR')],
        { description: 'Brand Safety - **Drugs**.' },
      ),
    ),
    excludedGamblingRisk: Type.Optional(
      Type.Union(
        [
          Type.Literal('GAMBLING_UNSPECIFIED'),
          Type.Literal('GAMBLING_HR'),
          Type.Literal('GAMBLING_HMR'),
        ],
        { description: 'Brand Safety - **Gambling**.' },
      ),
    ),
    excludedHateSpeechRisk: Type.Optional(
      Type.Union(
        [
          Type.Literal('HATE_SPEECH_UNSPECIFIED'),
          Type.Literal('HATE_SPEECH_HR'),
          Type.Literal('HATE_SPEECH_HMR'),
        ],
        { description: 'Brand Safety - **Hate speech**.' },
      ),
    ),
    excludedIllegalDownloadsRisk: Type.Optional(
      Type.Union(
        [
          Type.Literal('ILLEGAL_DOWNLOADS_UNSPECIFIED'),
          Type.Literal('ILLEGAL_DOWNLOADS_HR'),
          Type.Literal('ILLEGAL_DOWNLOADS_HMR'),
        ],
        { description: 'Brand Safety - **Illegal downloads**.' },
      ),
    ),
    excludedOffensiveLanguageRisk: Type.Optional(
      Type.Union(
        [
          Type.Literal('OFFENSIVE_LANGUAGE_UNSPECIFIED'),
          Type.Literal('OFFENSIVE_LANGUAGE_HR'),
          Type.Literal('OFFENSIVE_LANGUAGE_HMR'),
        ],
        { description: 'Brand Safety - **Offensive language**.' },
      ),
    ),
    excludedViolenceRisk: Type.Optional(
      Type.Union(
        [
          Type.Literal('VIOLENCE_UNSPECIFIED'),
          Type.Literal('VIOLENCE_HR'),
          Type.Literal('VIOLENCE_HMR'),
        ],
        { description: 'Brand Safety - **Violence**.' },
      ),
    ),
    traqScoreOption: Type.Optional(
      Type.Union(
        [
          Type.Literal('TRAQ_UNSPECIFIED'),
          Type.Literal('TRAQ_250'),
          Type.Literal('TRAQ_500'),
          Type.Literal('TRAQ_600'),
          Type.Literal('TRAQ_700'),
          Type.Literal('TRAQ_750'),
          Type.Literal('TRAQ_875'),
          Type.Literal('TRAQ_1000'),
        ],
        { description: 'True advertising quality (applicable to Display line items only).' },
      ),
    ),
    videoViewability: Type.Optional(
      Type.Union(
        [
          Type.Literal('VIDEO_VIEWABILITY_UNSPECIFIED'),
          Type.Literal('VIDEO_VIEWABILITY_40'),
          Type.Literal('VIDEO_VIEWABILITY_50'),
          Type.Literal('VIDEO_VIEWABILITY_60'),
          Type.Literal('VIDEO_VIEWABILITY_70'),
        ],
        { description: 'Video Viewability Section (applicable to video line items only).' },
      ),
    ),
  },
  { ref: 'IntegralAdScience', description: 'Details of Integral Ad Science settings.' },
)

export type IntegralAdScience = Static<typeof IntegralAdScienceSchema>

export const ThirdPartyVerifierAssignedTargetingOptionDetailsSchema = Type.Object(
  {
    adloox: Type.Optional(AdlooxSchema),
    doubleVerify: Type.Optional(DoubleVerifySchema),
    integralAdScience: Type.Optional(IntegralAdScienceSchema),
  },
  {
    ref: 'ThirdPartyVerifierAssignedTargetingOptionDetails',
    description:
      'Assigned third party verifier targeting option details. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_THIRD_PARTY_VERIFIER`.',
  },
)

export type ThirdPartyVerifierAssignedTargetingOptionDetails = Static<
  typeof ThirdPartyVerifierAssignedTargetingOptionDetailsSchema
>

export const UrlAssignedTargetingOptionDetailsSchema = Type.Object(
  {
    negative: Type.Optional(
      Type.Boolean({ description: 'Indicates if this option is being negatively targeted.' }),
    ),
    url: Type.Optional(
      Type.String({
        description:
          'Required. The URL, for example `example.com`. DV360 supports two levels of subdirectory targeting, for example `www.example.com/one-subdirectory-level/second-level`, and five levels of subdomain targeting, for example `five.four.three.two.one.example.com`.',
      }),
    ),
  },
  {
    ref: 'UrlAssignedTargetingOptionDetails',
    description:
      'Details for assigned URL targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_URL`.',
  },
)

export type UrlAssignedTargetingOptionDetails = Static<
  typeof UrlAssignedTargetingOptionDetailsSchema
>

export const UserRewardedContentAssignedTargetingOptionDetailsSchema = Type.Object(
  {
    targetingOptionId: Type.Optional(
      Type.String({
        description:
          'Required. The targeting_option_id field when targeting_type is `TARGETING_TYPE_USER_REWARDED_CONTENT`.',
      }),
    ),
    userRewardedContent: Type.Optional(
      Type.Union(
        [
          Type.Literal('USER_REWARDED_CONTENT_UNSPECIFIED'),
          Type.Literal('USER_REWARDED_CONTENT_USER_REWARDED'),
          Type.Literal('USER_REWARDED_CONTENT_NOT_USER_REWARDED'),
        ],
        { description: 'Output only. User rewarded content status for video ads.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'UserRewardedContentAssignedTargetingOptionDetails',
    description:
      'User rewarded content targeting option details. This will be populated in the user_rewarded_content_details field when targeting_type is `TARGETING_TYPE_USER_REWARDED_CONTENT`.',
  },
)

export type UserRewardedContentAssignedTargetingOptionDetails = Static<
  typeof UserRewardedContentAssignedTargetingOptionDetailsSchema
>

export const VideoPlayerSizeAssignedTargetingOptionDetailsSchema = Type.Object(
  {
    videoPlayerSize: Type.Optional(
      Type.Union(
        [
          Type.Literal('VIDEO_PLAYER_SIZE_UNSPECIFIED'),
          Type.Literal('VIDEO_PLAYER_SIZE_SMALL'),
          Type.Literal('VIDEO_PLAYER_SIZE_LARGE'),
          Type.Literal('VIDEO_PLAYER_SIZE_HD'),
          Type.Literal('VIDEO_PLAYER_SIZE_UNKNOWN'),
        ],
        { description: 'The video player size. Output only in v1. Required in v2.' },
      ),
    ),
  },
  {
    ref: 'VideoPlayerSizeAssignedTargetingOptionDetails',
    description:
      'Video player size targeting option details. This will be populated in the video_player_size_details field when targeting_type is `TARGETING_TYPE_VIDEO_PLAYER_SIZE`. Explicitly targeting all options is not supported. Remove all video player size targeting options to achieve this effect.',
  },
)

export type VideoPlayerSizeAssignedTargetingOptionDetails = Static<
  typeof VideoPlayerSizeAssignedTargetingOptionDetailsSchema
>

export const ViewabilityAssignedTargetingOptionDetailsSchema = Type.Object(
  {
    viewability: Type.Optional(
      Type.Union(
        [
          Type.Literal('VIEWABILITY_UNSPECIFIED'),
          Type.Literal('VIEWABILITY_10_PERCENT_OR_MORE'),
          Type.Literal('VIEWABILITY_20_PERCENT_OR_MORE'),
          Type.Literal('VIEWABILITY_30_PERCENT_OR_MORE'),
          Type.Literal('VIEWABILITY_40_PERCENT_OR_MORE'),
          Type.Literal('VIEWABILITY_50_PERCENT_OR_MORE'),
          Type.Literal('VIEWABILITY_60_PERCENT_OR_MORE'),
          Type.Literal('VIEWABILITY_70_PERCENT_OR_MORE'),
          Type.Literal('VIEWABILITY_80_PERCENT_OR_MORE'),
          Type.Literal('VIEWABILITY_90_PERCENT_OR_MORE'),
        ],
        { description: 'The predicted viewability percentage. Output only in v1. Required in v2.' },
      ),
    ),
  },
  {
    ref: 'ViewabilityAssignedTargetingOptionDetails',
    description:
      'Assigned viewability targeting option details. This will be populated in the viewability_details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_VIEWABILITY`.',
  },
)

export type ViewabilityAssignedTargetingOptionDetails = Static<
  typeof ViewabilityAssignedTargetingOptionDetailsSchema
>

export const YoutubeChannelAssignedTargetingOptionDetailsSchema = Type.Object(
  {
    channelId: Type.Optional(
      Type.String({
        description: 'The YouTube uploader channel id or the channel code of a YouTube channel.',
      }),
    ),
    negative: Type.Optional(
      Type.Boolean({ description: 'Indicates if this option is being negatively targeted.' }),
    ),
  },
  {
    ref: 'YoutubeChannelAssignedTargetingOptionDetails',
    description:
      'Details for YouTube channel assigned targeting option. This will be populated in the youtube_channel_details field when targeting_type is `TARGETING_TYPE_YOUTUBE_CHANNEL`.',
  },
)

export type YoutubeChannelAssignedTargetingOptionDetails = Static<
  typeof YoutubeChannelAssignedTargetingOptionDetailsSchema
>

export const YoutubeVideoAssignedTargetingOptionDetailsSchema = Type.Object(
  {
    negative: Type.Optional(
      Type.Boolean({ description: 'Indicates if this option is being negatively targeted.' }),
    ),
    videoId: Type.Optional(
      Type.String({ description: 'YouTube video id as it appears on the YouTube watch page.' }),
    ),
  },
  {
    ref: 'YoutubeVideoAssignedTargetingOptionDetails',
    description:
      'Details for YouTube video assigned targeting option. This will be populated in the youtube_video_details field when targeting_type is `TARGETING_TYPE_YOUTUBE_VIDEO`.',
  },
)

export type YoutubeVideoAssignedTargetingOptionDetails = Static<
  typeof YoutubeVideoAssignedTargetingOptionDetailsSchema
>

export const AssignedTargetingOptionSchema = Type.Object(
  {
    ageRangeDetails: Type.Optional(AgeRangeAssignedTargetingOptionDetailsSchema),
    appCategoryDetails: Type.Optional(AppCategoryAssignedTargetingOptionDetailsSchema),
    appDetails: Type.Optional(AppAssignedTargetingOptionDetailsSchema),
    assignedTargetingOptionId: Type.Optional(
      Type.String({
        description:
          'Output only. The unique ID of the assigned targeting option. The ID is only unique within a given resource and targeting type. It may be reused in other contexts.',
        readOnly: true,
      }),
    ),
    assignedTargetingOptionIdAlias: Type.Optional(
      Type.String({
        description:
          'Output only. An alias for the assigned_targeting_option_id. This value can be used in place of `assignedTargetingOptionId` when retrieving or deleting existing targeting. This field will only be supported for all assigned targeting options of the following targeting types: * `TARGETING_TYPE_AGE_RANGE` * `TARGETING_TYPE_DEVICE_TYPE` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_ENVIRONMENT` * `TARGETING_TYPE_EXCHANGE` * `TARGETING_TYPE_GENDER` * `TARGETING_TYPE_HOUSEHOLD_INCOME` * `TARGETING_TYPE_NATIVE_CONTENT_POSITION` * `TARGETING_TYPE_OMID` * `TARGETING_TYPE_PARENTAL_STATUS` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION` * `TARGETING_TYPE_VIDEO_PLAYER_SIZE` * `TARGETING_TYPE_VIEWABILITY` This field is also supported for line item assigned targeting options of the following targeting types: * `TARGETING_TYPE_CONTENT_INSTREAM_POSITION` * `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION`',
        readOnly: true,
      }),
    ),
    audienceGroupDetails: Type.Optional(AudienceGroupAssignedTargetingOptionDetailsSchema),
    audioContentTypeDetails: Type.Optional(AudioContentTypeAssignedTargetingOptionDetailsSchema),
    authorizedSellerStatusDetails: Type.Optional(
      AuthorizedSellerStatusAssignedTargetingOptionDetailsSchema,
    ),
    browserDetails: Type.Optional(BrowserAssignedTargetingOptionDetailsSchema),
    businessChainDetails: Type.Optional(BusinessChainAssignedTargetingOptionDetailsSchema),
    carrierAndIspDetails: Type.Optional(CarrierAndIspAssignedTargetingOptionDetailsSchema),
    categoryDetails: Type.Optional(CategoryAssignedTargetingOptionDetailsSchema),
    channelDetails: Type.Optional(ChannelAssignedTargetingOptionDetailsSchema),
    contentDurationDetails: Type.Optional(ContentDurationAssignedTargetingOptionDetailsSchema),
    contentGenreDetails: Type.Optional(ContentGenreAssignedTargetingOptionDetailsSchema),
    contentInstreamPositionDetails: Type.Optional(
      ContentInstreamPositionAssignedTargetingOptionDetailsSchema,
    ),
    contentOutstreamPositionDetails: Type.Optional(
      ContentOutstreamPositionAssignedTargetingOptionDetailsSchema,
    ),
    contentStreamTypeDetails: Type.Optional(ContentStreamTypeAssignedTargetingOptionDetailsSchema),
    dayAndTimeDetails: Type.Optional(DayAndTimeAssignedTargetingOptionDetailsSchema),
    deviceMakeModelDetails: Type.Optional(DeviceMakeModelAssignedTargetingOptionDetailsSchema),
    deviceTypeDetails: Type.Optional(DeviceTypeAssignedTargetingOptionDetailsSchema),
    digitalContentLabelExclusionDetails: Type.Optional(
      DigitalContentLabelAssignedTargetingOptionDetailsSchema,
    ),
    environmentDetails: Type.Optional(EnvironmentAssignedTargetingOptionDetailsSchema),
    exchangeDetails: Type.Optional(ExchangeAssignedTargetingOptionDetailsSchema),
    genderDetails: Type.Optional(GenderAssignedTargetingOptionDetailsSchema),
    geoRegionDetails: Type.Optional(GeoRegionAssignedTargetingOptionDetailsSchema),
    householdIncomeDetails: Type.Optional(HouseholdIncomeAssignedTargetingOptionDetailsSchema),
    inheritance: Type.Optional(
      Type.Union(
        [
          Type.Literal('INHERITANCE_UNSPECIFIED'),
          Type.Literal('NOT_INHERITED'),
          Type.Literal('INHERITED_FROM_PARTNER'),
          Type.Literal('INHERITED_FROM_ADVERTISER'),
        ],
        {
          description: 'Output only. The inheritance status of the assigned targeting option.',
          readOnly: true,
        },
      ),
    ),
    inventorySourceDetails: Type.Optional(InventorySourceAssignedTargetingOptionDetailsSchema),
    inventorySourceGroupDetails: Type.Optional(
      InventorySourceGroupAssignedTargetingOptionDetailsSchema,
    ),
    keywordDetails: Type.Optional(KeywordAssignedTargetingOptionDetailsSchema),
    languageDetails: Type.Optional(LanguageAssignedTargetingOptionDetailsSchema),
    name: Type.Optional(
      Type.String({
        description: 'Output only. The resource name for this assigned targeting option.',
        readOnly: true,
      }),
    ),
    nativeContentPositionDetails: Type.Optional(
      NativeContentPositionAssignedTargetingOptionDetailsSchema,
    ),
    negativeKeywordListDetails: Type.Optional(
      NegativeKeywordListAssignedTargetingOptionDetailsSchema,
    ),
    omidDetails: Type.Optional(OmidAssignedTargetingOptionDetailsSchema),
    onScreenPositionDetails: Type.Optional(OnScreenPositionAssignedTargetingOptionDetailsSchema),
    operatingSystemDetails: Type.Optional(OperatingSystemAssignedTargetingOptionDetailsSchema),
    parentalStatusDetails: Type.Optional(ParentalStatusAssignedTargetingOptionDetailsSchema),
    poiDetails: Type.Optional(PoiAssignedTargetingOptionDetailsSchema),
    proximityLocationListDetails: Type.Optional(
      ProximityLocationListAssignedTargetingOptionDetailsSchema,
    ),
    regionalLocationListDetails: Type.Optional(
      RegionalLocationListAssignedTargetingOptionDetailsSchema,
    ),
    sensitiveCategoryExclusionDetails: Type.Optional(
      SensitiveCategoryAssignedTargetingOptionDetailsSchema,
    ),
    sessionPositionDetails: Type.Optional(SessionPositionAssignedTargetingOptionDetailsSchema),
    subExchangeDetails: Type.Optional(SubExchangeAssignedTargetingOptionDetailsSchema),
    targetingType: Type.Optional(
      Type.Union(
        [
          Type.Literal('TARGETING_TYPE_UNSPECIFIED'),
          Type.Literal('TARGETING_TYPE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_APP_CATEGORY'),
          Type.Literal('TARGETING_TYPE_APP'),
          Type.Literal('TARGETING_TYPE_URL'),
          Type.Literal('TARGETING_TYPE_DAY_AND_TIME'),
          Type.Literal('TARGETING_TYPE_AGE_RANGE'),
          Type.Literal('TARGETING_TYPE_REGIONAL_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_PROXIMITY_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_GENDER'),
          Type.Literal('TARGETING_TYPE_VIDEO_PLAYER_SIZE'),
          Type.Literal('TARGETING_TYPE_USER_REWARDED_CONTENT'),
          Type.Literal('TARGETING_TYPE_PARENTAL_STATUS'),
          Type.Literal('TARGETING_TYPE_CONTENT_INSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_DEVICE_TYPE'),
          Type.Literal('TARGETING_TYPE_AUDIENCE_GROUP'),
          Type.Literal('TARGETING_TYPE_BROWSER'),
          Type.Literal('TARGETING_TYPE_HOUSEHOLD_INCOME'),
          Type.Literal('TARGETING_TYPE_ON_SCREEN_POSITION'),
          Type.Literal('TARGETING_TYPE_THIRD_PARTY_VERIFIER'),
          Type.Literal('TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_ENVIRONMENT'),
          Type.Literal('TARGETING_TYPE_CARRIER_AND_ISP'),
          Type.Literal('TARGETING_TYPE_OPERATING_SYSTEM'),
          Type.Literal('TARGETING_TYPE_DEVICE_MAKE_MODEL'),
          Type.Literal('TARGETING_TYPE_KEYWORD'),
          Type.Literal('TARGETING_TYPE_NEGATIVE_KEYWORD_LIST'),
          Type.Literal('TARGETING_TYPE_VIEWABILITY'),
          Type.Literal('TARGETING_TYPE_CATEGORY'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE'),
          Type.Literal('TARGETING_TYPE_LANGUAGE'),
          Type.Literal('TARGETING_TYPE_AUTHORIZED_SELLER_STATUS'),
          Type.Literal('TARGETING_TYPE_GEO_REGION'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE_GROUP'),
          Type.Literal('TARGETING_TYPE_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_SUB_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_POI'),
          Type.Literal('TARGETING_TYPE_BUSINESS_CHAIN'),
          Type.Literal('TARGETING_TYPE_CONTENT_DURATION'),
          Type.Literal('TARGETING_TYPE_CONTENT_STREAM_TYPE'),
          Type.Literal('TARGETING_TYPE_NATIVE_CONTENT_POSITION'),
          Type.Literal('TARGETING_TYPE_OMID'),
          Type.Literal('TARGETING_TYPE_AUDIO_CONTENT_TYPE'),
          Type.Literal('TARGETING_TYPE_CONTENT_GENRE'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_VIDEO'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_SESSION_POSITION'),
        ],
        {
          description: 'Output only. Identifies the type of this assigned targeting option.',
          readOnly: true,
        },
      ),
    ),
    thirdPartyVerifierDetails: Type.Optional(
      ThirdPartyVerifierAssignedTargetingOptionDetailsSchema,
    ),
    urlDetails: Type.Optional(UrlAssignedTargetingOptionDetailsSchema),
    userRewardedContentDetails: Type.Optional(
      UserRewardedContentAssignedTargetingOptionDetailsSchema,
    ),
    videoPlayerSizeDetails: Type.Optional(VideoPlayerSizeAssignedTargetingOptionDetailsSchema),
    viewabilityDetails: Type.Optional(ViewabilityAssignedTargetingOptionDetailsSchema),
    youtubeChannelDetails: Type.Optional(YoutubeChannelAssignedTargetingOptionDetailsSchema),
    youtubeVideoDetails: Type.Optional(YoutubeVideoAssignedTargetingOptionDetailsSchema),
  },
  {
    ref: 'AssignedTargetingOption',
    description:
      'A single assigned targeting option, which defines the state of a targeting option for an entity with targeting settings.',
  },
)

export type AssignedTargetingOption = Static<typeof AssignedTargetingOptionSchema>

export const AssignedUserRoleSchema = Type.Object(
  {
    advertiserId: Type.Optional(
      Type.String({
        description: 'The ID of the advertiser that the assigend user role applies to.',
      }),
    ),
    assignedUserRoleId: Type.Optional(
      Type.String({
        description: 'Output only. The ID of the assigned user role.',
        readOnly: true,
      }),
    ),
    partnerId: Type.Optional(
      Type.String({ description: 'The ID of the partner that the assigned user role applies to.' }),
    ),
    userRole: Type.Optional(
      Type.Union(
        [
          Type.Literal('USER_ROLE_UNSPECIFIED'),
          Type.Literal('ADMIN'),
          Type.Literal('ADMIN_PARTNER_CLIENT'),
          Type.Literal('STANDARD'),
          Type.Literal('STANDARD_PLANNER'),
          Type.Literal('STANDARD_PLANNER_LIMITED'),
          Type.Literal('STANDARD_PARTNER_CLIENT'),
          Type.Literal('READ_ONLY'),
          Type.Literal('REPORTING_ONLY'),
          Type.Literal('LIMITED_REPORTING_ONLY'),
          Type.Literal('CREATIVE'),
          Type.Literal('CREATIVE_ADMIN'),
        ],
        { description: 'Required. The user role to assign to a user for the entity.' },
      ),
    ),
  },
  {
    ref: 'AssignedUserRole',
    description:
      "A single assigned user role, which defines a user's authorized interaction with a specified partner or advertiser.",
  },
)

export type AssignedUserRole = Static<typeof AssignedUserRoleSchema>

export const YoutubeVideoDetailsSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The YouTube video ID which can be searched on YouTube webpage.',
      }),
    ),
    unavailableReason: Type.Optional(
      Type.Union(
        [
          Type.Literal('VIDEO_UNAVAILABLE_REASON_UNSPECIFIED'),
          Type.Literal('VIDEO_UNAVAILABLE_REASON_PRIVATE'),
          Type.Literal('VIDEO_UNAVAILABLE_REASON_DELETED'),
        ],
        { description: 'The reason why the video data is not available.' },
      ),
    ),
  },
  { ref: 'YoutubeVideoDetails', description: 'Details of a YouTube video.' },
)

export type YoutubeVideoDetails = Static<typeof YoutubeVideoDetailsSchema>

export const AudioAdSchema = Type.Object(
  {
    displayUrl: Type.Optional(
      Type.String({ description: 'The webpage address that appears with the ad.' }),
    ),
    finalUrl: Type.Optional(
      Type.String({
        description: 'The URL address of the webpage that people reach after they click the ad.',
      }),
    ),
    trackingUrl: Type.Optional(
      Type.String({
        description: 'The URL address loaded in the background for tracking purposes.',
      }),
    ),
    video: Type.Optional(YoutubeVideoDetailsSchema),
  },
  { ref: 'AudioAd', description: 'Details for an audio ad.' },
)

export type AudioAd = Static<typeof AudioAdSchema>

export const AudioContentTypeTargetingOptionDetailsSchema = Type.Object(
  {
    audioContentType: Type.Optional(
      Type.Union(
        [
          Type.Literal('AUDIO_CONTENT_TYPE_UNSPECIFIED'),
          Type.Literal('AUDIO_CONTENT_TYPE_UNKNOWN'),
          Type.Literal('AUDIO_CONTENT_TYPE_MUSIC'),
          Type.Literal('AUDIO_CONTENT_TYPE_BROADCAST'),
          Type.Literal('AUDIO_CONTENT_TYPE_PODCAST'),
        ],
        { description: 'Output only. The audio content type.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'AudioContentTypeTargetingOptionDetails',
    description:
      'Represents a targetable audio content type. This will be populated in the audio_content_type_details field when targeting_type is `TARGETING_TYPE_AUDIO_CONTENT_TYPE`.',
  },
)

export type AudioContentTypeTargetingOptionDetails = Static<
  typeof AudioContentTypeTargetingOptionDetailsSchema
>

export const AudioVideoOffsetSchema = Type.Object(
  {
    percentage: Type.Optional(
      Type.String({ description: 'The offset in percentage of the audio or video duration.' }),
    ),
    seconds: Type.Optional(
      Type.String({ description: 'The offset in seconds from the start of the audio or video.' }),
    ),
  },
  { ref: 'AudioVideoOffset', description: 'The length an audio or a video has been played.' },
)

export type AudioVideoOffset = Static<typeof AudioVideoOffsetSchema>

export const AuditAdvertiserResponseSchema = Type.Object(
  {
    adGroupCriteriaCount: Type.Optional(
      Type.String({
        description:
          'The number of individual targeting options from the following targeting types that are assigned to a line item under this advertiser. These individual targeting options count towards the limit of 4500000 ad group targeting options per advertiser. Qualifying Targeting types: * Channels, URLs, apps, and collections * Demographic * Google Audiences, including Affinity, Custom Affinity, and In-market audiences * Inventory source * Keyword * Mobile app category * User lists * Video targeting * Viewability',
      }),
    ),
    campaignCriteriaCount: Type.Optional(
      Type.String({
        description:
          'The number of individual targeting options from the following targeting types that are assigned to a line item under this advertiser. These individual targeting options count towards the limit of 900000 campaign targeting options per advertiser. Qualifying Targeting types: * Position * Browser * Connection speed * Day and time * Device and operating system * Digital content label * Sensitive categories * Environment * Geography, including business chains and proximity * ISP * Language * Third-party verification',
      }),
    ),
    channelsCount: Type.Optional(
      Type.String({
        description:
          'The number of channels created under this advertiser. These channels count towards the limit of 1000 channels per advertiser.',
      }),
    ),
    negativeKeywordListsCount: Type.Optional(
      Type.String({
        description:
          'The number of negative keyword lists created under this advertiser. These negative keyword lists count towards the limit of 20 negative keyword lists per advertiser.',
      }),
    ),
    negativelyTargetedChannelsCount: Type.Optional(
      Type.String({
        description:
          'The number of negatively targeted channels created under this advertiser. These negatively targeted channels count towards the limit of 5 negatively targeted channels per advertiser.',
      }),
    ),
    usedCampaignsCount: Type.Optional(
      Type.String({
        description:
          'The number of ACTIVE and PAUSED campaigns under this advertiser. These campaigns count towards the limit of 9999 campaigns per advertiser.',
      }),
    ),
    usedInsertionOrdersCount: Type.Optional(
      Type.String({
        description:
          'The number of ACTIVE, PAUSED and DRAFT insertion orders under this advertiser. These insertion orders count towards the limit of 9999 insertion orders per advertiser.',
      }),
    ),
    usedLineItemsCount: Type.Optional(
      Type.String({
        description:
          'The number of ACTIVE, PAUSED, and DRAFT line items under this advertiser. These line items count towards the limit of 9999 line items per advertiser.',
      }),
    ),
  },
  {
    ref: 'AuditAdvertiserResponse',
    description: 'Response message for AdvertiserService.AuditAdvertiser.',
  },
)

export type AuditAdvertiserResponse = Static<typeof AuditAdvertiserResponseSchema>

export const AuthorizedSellerStatusTargetingOptionDetailsSchema = Type.Object(
  {
    authorizedSellerStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('AUTHORIZED_SELLER_STATUS_UNSPECIFIED'),
          Type.Literal('AUTHORIZED_SELLER_STATUS_AUTHORIZED_DIRECT_SELLERS_ONLY'),
          Type.Literal('AUTHORIZED_SELLER_STATUS_AUTHORIZED_AND_NON_PARTICIPATING_PUBLISHERS'),
        ],
        { description: 'Output only. The authorized seller status.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'AuthorizedSellerStatusTargetingOptionDetails',
    description:
      'Represents a targetable authorized seller status. This will be populated in the authorized_seller_status_details field when targeting_type is `TARGETING_TYPE_AUTHORIZED_SELLER_STATUS`.',
  },
)

export type AuthorizedSellerStatusTargetingOptionDetails = Static<
  typeof AuthorizedSellerStatusTargetingOptionDetailsSchema
>

export const FixedBidStrategySchema = Type.Object(
  {
    bidAmountMicros: Type.Optional(
      Type.String({
        description:
          "The fixed bid amount, in micros of the advertiser's currency. For insertion order entity, bid_amount_micros should be set as 0. For line item entity, bid_amount_micros must be greater than or equal to billable unit of the given currency and smaller than or equal to the upper limit 1000000000. For example, 1500000 represents 1.5 standard units of the currency.",
      }),
    ),
  },
  { ref: 'FixedBidStrategy', description: 'A strategy that uses a fixed bidding price.' },
)

export type FixedBidStrategy = Static<typeof FixedBidStrategySchema>

export const MaximizeSpendBidStrategySchema = Type.Object(
  {
    customBiddingAlgorithmId: Type.Optional(
      Type.String({
        description:
          'The ID of the Custom Bidding Algorithm used by this strategy. Only applicable when performance_goal_type is set to `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CUSTOM_ALGO`.',
      }),
    ),
    maxAverageCpmBidAmountMicros: Type.Optional(
      Type.String({
        description:
          "The maximum average CPM that may be bid, in micros of the advertiser's currency. Must be greater than or equal to a billable unit of the given currency. For example, 1500000 represents 1.5 standard units of the currency.",
      }),
    ),
    performanceGoalType: Type.Optional(
      Type.Union(
        [
          Type.Literal('BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_UNSPECIFIED'),
          Type.Literal('BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPA'),
          Type.Literal('BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPC'),
          Type.Literal('BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_VIEWABLE_CPM'),
          Type.Literal('BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CUSTOM_ALGO'),
          Type.Literal('BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CIVA'),
          Type.Literal('BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_IVO_TEN'),
          Type.Literal('BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_AV_VIEWED'),
        ],
        {
          description:
            'Required. The type of the performance goal that the bidding strategy tries to minimize while spending the full budget. `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_VIEWABLE_CPM` is not supported for this strategy.',
        },
      ),
    ),
    raiseBidForDeals: Type.Optional(
      Type.Boolean({ description: 'Whether the strategy takes deal floor prices into account.' }),
    ),
  },
  {
    ref: 'MaximizeSpendBidStrategy',
    description:
      'A strategy that automatically adjusts the bid to optimize a specified performance goal while spending the full budget.',
  },
)

export type MaximizeSpendBidStrategy = Static<typeof MaximizeSpendBidStrategySchema>

export const PerformanceGoalBidStrategySchema = Type.Object(
  {
    customBiddingAlgorithmId: Type.Optional(
      Type.String({
        description:
          'The ID of the Custom Bidding Algorithm used by this strategy. Only applicable when performance_goal_type is set to `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CUSTOM_ALGO`.',
      }),
    ),
    maxAverageCpmBidAmountMicros: Type.Optional(
      Type.String({
        description:
          "The maximum average CPM that may be bid, in micros of the advertiser's currency. Must be greater than or equal to a billable unit of the given currency. Not applicable when performance_goal_type is set to `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_VIEWABLE_CPM`. For example, 1500000 represents 1.5 standard units of the currency.",
      }),
    ),
    performanceGoalAmountMicros: Type.Optional(
      Type.String({
        description:
          "Required. The performance goal the bidding strategy will attempt to meet or beat, in micros of the advertiser's currency or in micro of the ROAS (Return On Advertising Spend) value which is also based on advertiser's currency. Must be greater than or equal to a billable unit of the given currency and smaller or equal to upper bounds. Each performance_goal_type has its upper bound: * when performance_goal_type is `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPA`, upper bound is 10000.00 USD. * when performance_goal_type is `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPC`, upper bound is 1000.00 USD. * when performance_goal_type is `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_VIEWABLE_CPM`, upper bound is 1000.00 USD. * when performance_goal_type is `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CUSTOM_ALGO`, upper bound is 1000.00 and lower bound is 0.01. Example: If set to `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_VIEWABLE_CPM`, the bid price will be based on the probability that each available impression will be viewable. For example, if viewable CPM target is $2 and an impression is 40% likely to be viewable, the bid price will be $0.80 CPM (40% of $2). For example, 1500000 represents 1.5 standard units of the currency or ROAS value.",
      }),
    ),
    performanceGoalType: Type.Optional(
      Type.Union(
        [
          Type.Literal('BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_UNSPECIFIED'),
          Type.Literal('BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPA'),
          Type.Literal('BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPC'),
          Type.Literal('BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_VIEWABLE_CPM'),
          Type.Literal('BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CUSTOM_ALGO'),
          Type.Literal('BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CIVA'),
          Type.Literal('BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_IVO_TEN'),
          Type.Literal('BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_AV_VIEWED'),
        ],
        {
          description:
            'Required. The type of the performance goal that the bidding strategy will try to meet or beat. For line item level usage, the value must be one of: * `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPA` * `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPC` * `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_VIEWABLE_CPM` * `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CUSTOM_ALGO`.',
        },
      ),
    ),
  },
  {
    ref: 'PerformanceGoalBidStrategy',
    description:
      'A strategy that automatically adjusts the bid to meet or beat a specified performance goal.',
  },
)

export type PerformanceGoalBidStrategy = Static<typeof PerformanceGoalBidStrategySchema>

export const BiddingStrategySchema = Type.Object(
  {
    fixedBid: Type.Optional(FixedBidStrategySchema),
    maximizeSpendAutoBid: Type.Optional(MaximizeSpendBidStrategySchema),
    performanceGoalAutoBid: Type.Optional(PerformanceGoalBidStrategySchema),
  },
  {
    ref: 'BiddingStrategy',
    description: 'Settings that control the bid strategy. Bid strategy determines the bid price.',
  },
)

export type BiddingStrategy = Static<typeof BiddingStrategySchema>

export const BrowserTargetingOptionDetailsSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({ description: 'Output only. The display name of the browser.', readOnly: true }),
    ),
  },
  {
    ref: 'BrowserTargetingOptionDetails',
    description:
      'Represents a targetable browser. This will be populated in the browser_details field when targeting_type is `TARGETING_TYPE_BROWSER`.',
  },
)

export type BrowserTargetingOptionDetails = Static<typeof BrowserTargetingOptionDetailsSchema>

export const PrismaCpeCodeSchema = Type.Object(
  {
    prismaClientCode: Type.Optional(Type.String({ description: 'The Prisma client code.' })),
    prismaEstimateCode: Type.Optional(Type.String({ description: 'The Prisma estimate code.' })),
    prismaProductCode: Type.Optional(Type.String({ description: 'The Prisma product code.' })),
  },
  {
    ref: 'PrismaCpeCode',
    description:
      'Google Payments Center supports searching and filtering on the component fields of this code.',
  },
)

export type PrismaCpeCode = Static<typeof PrismaCpeCodeSchema>

export const BudgetSummarySchema = Type.Object(
  {
    externalBudgetId: Type.Optional(
      Type.String({
        description:
          'Corresponds to the external_budget_id of a campaign budget. If the value is not set in the campaign budget, this field will be empty.',
      }),
    ),
    preTaxAmountMicros: Type.Optional(
      Type.String({
        description:
          "The sum of charges made under this budget before taxes, in micros of the invoice's currency. For example, if currency_code is `USD`, then 1000000 represents one US dollar.",
      }),
    ),
    prismaCpeCode: Type.Optional(PrismaCpeCodeSchema),
    taxAmountMicros: Type.Optional(
      Type.String({
        description:
          "The amount of tax applied to charges under this budget, in micros of the invoice's currency. For example, if currency_code is `USD`, then 1000000 represents one US dollar.",
      }),
    ),
    totalAmountMicros: Type.Optional(
      Type.String({
        description:
          "The total sum of charges made under this budget, including tax, in micros of the invoice's currency. For example, if currency_code is `USD`, then 1000000 represents one US dollar.",
      }),
    ),
  },
  { ref: 'BudgetSummary', description: 'Summarized information of an individual campaign budget.' },
)

export type BudgetSummary = Static<typeof BudgetSummarySchema>

export const CreateAssignedTargetingOptionsRequestSchema = Type.Object(
  {
    assignedTargetingOptions: Type.Optional(
      Type.Array(AssignedTargetingOptionSchema, {
        description: 'Required. The assigned targeting options to create and add.',
      }),
    ),
    targetingType: Type.Optional(
      Type.Union(
        [
          Type.Literal('TARGETING_TYPE_UNSPECIFIED'),
          Type.Literal('TARGETING_TYPE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_APP_CATEGORY'),
          Type.Literal('TARGETING_TYPE_APP'),
          Type.Literal('TARGETING_TYPE_URL'),
          Type.Literal('TARGETING_TYPE_DAY_AND_TIME'),
          Type.Literal('TARGETING_TYPE_AGE_RANGE'),
          Type.Literal('TARGETING_TYPE_REGIONAL_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_PROXIMITY_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_GENDER'),
          Type.Literal('TARGETING_TYPE_VIDEO_PLAYER_SIZE'),
          Type.Literal('TARGETING_TYPE_USER_REWARDED_CONTENT'),
          Type.Literal('TARGETING_TYPE_PARENTAL_STATUS'),
          Type.Literal('TARGETING_TYPE_CONTENT_INSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_DEVICE_TYPE'),
          Type.Literal('TARGETING_TYPE_AUDIENCE_GROUP'),
          Type.Literal('TARGETING_TYPE_BROWSER'),
          Type.Literal('TARGETING_TYPE_HOUSEHOLD_INCOME'),
          Type.Literal('TARGETING_TYPE_ON_SCREEN_POSITION'),
          Type.Literal('TARGETING_TYPE_THIRD_PARTY_VERIFIER'),
          Type.Literal('TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_ENVIRONMENT'),
          Type.Literal('TARGETING_TYPE_CARRIER_AND_ISP'),
          Type.Literal('TARGETING_TYPE_OPERATING_SYSTEM'),
          Type.Literal('TARGETING_TYPE_DEVICE_MAKE_MODEL'),
          Type.Literal('TARGETING_TYPE_KEYWORD'),
          Type.Literal('TARGETING_TYPE_NEGATIVE_KEYWORD_LIST'),
          Type.Literal('TARGETING_TYPE_VIEWABILITY'),
          Type.Literal('TARGETING_TYPE_CATEGORY'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE'),
          Type.Literal('TARGETING_TYPE_LANGUAGE'),
          Type.Literal('TARGETING_TYPE_AUTHORIZED_SELLER_STATUS'),
          Type.Literal('TARGETING_TYPE_GEO_REGION'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE_GROUP'),
          Type.Literal('TARGETING_TYPE_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_SUB_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_POI'),
          Type.Literal('TARGETING_TYPE_BUSINESS_CHAIN'),
          Type.Literal('TARGETING_TYPE_CONTENT_DURATION'),
          Type.Literal('TARGETING_TYPE_CONTENT_STREAM_TYPE'),
          Type.Literal('TARGETING_TYPE_NATIVE_CONTENT_POSITION'),
          Type.Literal('TARGETING_TYPE_OMID'),
          Type.Literal('TARGETING_TYPE_AUDIO_CONTENT_TYPE'),
          Type.Literal('TARGETING_TYPE_CONTENT_GENRE'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_VIDEO'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_SESSION_POSITION'),
        ],
        { description: 'Required. Identifies the type of this assigned targeting option.' },
      ),
    ),
  },
  {
    ref: 'CreateAssignedTargetingOptionsRequest',
    description:
      'A request listing which assigned targeting options of a given targeting type should be created and added.',
  },
)

export type CreateAssignedTargetingOptionsRequest = Static<
  typeof CreateAssignedTargetingOptionsRequestSchema
>

export const DeleteAssignedTargetingOptionsRequestSchema = Type.Object(
  {
    assignedTargetingOptionIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Required. The assigned targeting option IDs to delete.',
      }),
    ),
    targetingType: Type.Optional(
      Type.Union(
        [
          Type.Literal('TARGETING_TYPE_UNSPECIFIED'),
          Type.Literal('TARGETING_TYPE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_APP_CATEGORY'),
          Type.Literal('TARGETING_TYPE_APP'),
          Type.Literal('TARGETING_TYPE_URL'),
          Type.Literal('TARGETING_TYPE_DAY_AND_TIME'),
          Type.Literal('TARGETING_TYPE_AGE_RANGE'),
          Type.Literal('TARGETING_TYPE_REGIONAL_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_PROXIMITY_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_GENDER'),
          Type.Literal('TARGETING_TYPE_VIDEO_PLAYER_SIZE'),
          Type.Literal('TARGETING_TYPE_USER_REWARDED_CONTENT'),
          Type.Literal('TARGETING_TYPE_PARENTAL_STATUS'),
          Type.Literal('TARGETING_TYPE_CONTENT_INSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_DEVICE_TYPE'),
          Type.Literal('TARGETING_TYPE_AUDIENCE_GROUP'),
          Type.Literal('TARGETING_TYPE_BROWSER'),
          Type.Literal('TARGETING_TYPE_HOUSEHOLD_INCOME'),
          Type.Literal('TARGETING_TYPE_ON_SCREEN_POSITION'),
          Type.Literal('TARGETING_TYPE_THIRD_PARTY_VERIFIER'),
          Type.Literal('TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_ENVIRONMENT'),
          Type.Literal('TARGETING_TYPE_CARRIER_AND_ISP'),
          Type.Literal('TARGETING_TYPE_OPERATING_SYSTEM'),
          Type.Literal('TARGETING_TYPE_DEVICE_MAKE_MODEL'),
          Type.Literal('TARGETING_TYPE_KEYWORD'),
          Type.Literal('TARGETING_TYPE_NEGATIVE_KEYWORD_LIST'),
          Type.Literal('TARGETING_TYPE_VIEWABILITY'),
          Type.Literal('TARGETING_TYPE_CATEGORY'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE'),
          Type.Literal('TARGETING_TYPE_LANGUAGE'),
          Type.Literal('TARGETING_TYPE_AUTHORIZED_SELLER_STATUS'),
          Type.Literal('TARGETING_TYPE_GEO_REGION'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE_GROUP'),
          Type.Literal('TARGETING_TYPE_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_SUB_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_POI'),
          Type.Literal('TARGETING_TYPE_BUSINESS_CHAIN'),
          Type.Literal('TARGETING_TYPE_CONTENT_DURATION'),
          Type.Literal('TARGETING_TYPE_CONTENT_STREAM_TYPE'),
          Type.Literal('TARGETING_TYPE_NATIVE_CONTENT_POSITION'),
          Type.Literal('TARGETING_TYPE_OMID'),
          Type.Literal('TARGETING_TYPE_AUDIO_CONTENT_TYPE'),
          Type.Literal('TARGETING_TYPE_CONTENT_GENRE'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_VIDEO'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_SESSION_POSITION'),
        ],
        { description: 'Required. Identifies the type of this assigned targeting option.' },
      ),
    ),
  },
  {
    ref: 'DeleteAssignedTargetingOptionsRequest',
    description:
      'A request listing which assigned targeting options of a given targeting type should be deleted.',
  },
)

export type DeleteAssignedTargetingOptionsRequest = Static<
  typeof DeleteAssignedTargetingOptionsRequestSchema
>

export const BulkEditAdvertiserAssignedTargetingOptionsRequestSchema = Type.Object(
  {
    createRequests: Type.Optional(
      Type.Array(CreateAssignedTargetingOptionsRequestSchema, {
        description:
          'The assigned targeting options to create in batch, specified as a list of `CreateAssignedTargetingOptionsRequest`. Supported targeting types: * `TARGETING_TYPE_CHANNEL` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_OMID` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION`',
      }),
    ),
    deleteRequests: Type.Optional(
      Type.Array(DeleteAssignedTargetingOptionsRequestSchema, {
        description:
          'The assigned targeting options to delete in batch, specified as a list of `DeleteAssignedTargetingOptionsRequest`. Supported targeting types: * `TARGETING_TYPE_CHANNEL` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_OMID` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION`',
      }),
    ),
  },
  {
    ref: 'BulkEditAdvertiserAssignedTargetingOptionsRequest',
    description: 'Request message for BulkEditAdvertiserAssignedTargetingOptions.',
  },
)

export type BulkEditAdvertiserAssignedTargetingOptionsRequest = Static<
  typeof BulkEditAdvertiserAssignedTargetingOptionsRequestSchema
>

export const BulkEditAdvertiserAssignedTargetingOptionsResponseSchema = Type.Object(
  {
    createdAssignedTargetingOptions: Type.Optional(
      Type.Array(AssignedTargetingOptionSchema, {
        description:
          'The list of assigned targeting options that have been successfully created. This list will be absent if empty.',
      }),
    ),
  },
  { ref: 'BulkEditAdvertiserAssignedTargetingOptionsResponse' },
)

export type BulkEditAdvertiserAssignedTargetingOptionsResponse = Static<
  typeof BulkEditAdvertiserAssignedTargetingOptionsResponseSchema
>

export const BulkEditAssignedInventorySourcesRequestSchema = Type.Object(
  {
    advertiserId: Type.Optional(
      Type.String({
        description:
          'The ID of the advertiser that owns the parent inventory source group. The parent partner does not have access to these assigned inventory sources.',
      }),
    ),
    createdAssignedInventorySources: Type.Optional(
      Type.Array(AssignedInventorySourceSchema, {
        description:
          'The assigned inventory sources to create in bulk, specified as a list of AssignedInventorySources.',
      }),
    ),
    deletedAssignedInventorySources: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The IDs of the assigned inventory sources to delete in bulk, specified as a list of assigned_inventory_source_ids.',
      }),
    ),
    partnerId: Type.Optional(
      Type.String({
        description:
          'The ID of the partner that owns the inventory source group. Only this partner has write access to these assigned inventory sources.',
      }),
    ),
  },
  {
    ref: 'BulkEditAssignedInventorySourcesRequest',
    description: 'Request message for AssignedInventorySourceService.BulkEdit.',
  },
)

export type BulkEditAssignedInventorySourcesRequest = Static<
  typeof BulkEditAssignedInventorySourcesRequestSchema
>

export const BulkEditAssignedInventorySourcesResponseSchema = Type.Object(
  {
    assignedInventorySources: Type.Optional(
      Type.Array(AssignedInventorySourceSchema, {
        description:
          'The list of assigned inventory sources that have been successfully created. This list will be absent if empty.',
      }),
    ),
  },
  {
    ref: 'BulkEditAssignedInventorySourcesResponse',
    description: 'Response message for AssignedInventorySourceService.BulkEdit.',
  },
)

export type BulkEditAssignedInventorySourcesResponse = Static<
  typeof BulkEditAssignedInventorySourcesResponseSchema
>

export const BulkEditAssignedLocationsRequestSchema = Type.Object(
  {
    createdAssignedLocations: Type.Optional(
      Type.Array(AssignedLocationSchema, {
        description:
          'The assigned locations to create in bulk, specified as a list of AssignedLocations.',
      }),
    ),
    deletedAssignedLocations: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The IDs of the assigned locations to delete in bulk, specified as a list of assigned_location_ids.',
      }),
    ),
  },
  {
    ref: 'BulkEditAssignedLocationsRequest',
    description: 'Request message for AssignedLocationService.BulkEditAssignedLocations.',
  },
)

export type BulkEditAssignedLocationsRequest = Static<typeof BulkEditAssignedLocationsRequestSchema>

export const BulkEditAssignedLocationsResponseSchema = Type.Object(
  {
    assignedLocations: Type.Optional(
      Type.Array(AssignedLocationSchema, {
        description:
          'The list of assigned locations that have been successfully created. This list will be absent if empty.',
      }),
    ),
  },
  {
    ref: 'BulkEditAssignedLocationsResponse',
    description: 'Response message for AssignedLocationService.BulkEditAssignedLocations.',
  },
)

export type BulkEditAssignedLocationsResponse = Static<
  typeof BulkEditAssignedLocationsResponseSchema
>

export const BulkEditAssignedTargetingOptionsRequestSchema = Type.Object(
  {
    createRequests: Type.Optional(
      Type.Array(CreateAssignedTargetingOptionsRequestSchema, {
        description:
          'The assigned targeting options to create in batch, specified as a list of CreateAssignedTargetingOptionsRequest. Supported targeting types include: * `TARGETING_TYPE_AGE_RANGE` * `TARGETING_TYPE_APP` * `TARGETING_TYPE_APP_CATEGORY` * `TARGETING_TYPE_AUDIENCE_GROUP` * `TARGETING_TYPE_AUDIO_CONTENT_TYPE` * `TARGETING_TYPE_AUTHORIZED_SELLER_STATUS` * `TARGETING_TYPE_BROWSER` * `TARGETING_TYPE_BUSINESS_CHAIN` * `TARGETING_TYPE_CARRIER_AND_ISP` * `TARGETING_TYPE_CATEGORY` * `TARGETING_TYPE_CHANNEL` * `TARGETING_TYPE_CONTENT_DURATION` * `TARGETING_TYPE_CONTENT_GENRE` * `TARGETING_TYPE_CONTENT_INSTREAM_POSITION` * `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION` * `TARGETING_TYPE_CONTENT_STREAM_TYPE` * `TARGETING_TYPE_DAY_AND_TIME` * `TARGETING_TYPE_DEVICE_MAKE_MODEL` * `TARGETING_TYPE_DEVICE_TYPE` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_ENVIRONMENT` * `TARGETING_TYPE_EXCHANGE` * `TARGETING_TYPE_GENDER` * `TARGETING_TYPE_GEO_REGION` * `TARGETING_TYPE_HOUSEHOLD_INCOME` * `TARGETING_TYPE_INVENTORY_SOURCE` * `TARGETING_TYPE_INVENTORY_SOURCE_GROUP` * `TARGETING_TYPE_KEYWORD` * `TARGETING_TYPE_LANGUAGE` * `TARGETING_TYPE_NATIVE_CONTENT_POSITION` * `TARGETING_TYPE_NEGATIVE_KEYWORD_LIST` * `TARGETING_TYPE_OMID` * `TARGETING_TYPE_ON_SCREEN_POSITION` * `TARGETING_TYPE_OPERATING_SYSTEM` * `TARGETING_TYPE_PARENTAL_STATUS` * `TARGETING_TYPE_POI` * `TARGETING_TYPE_PROXIMITY_LOCATION_LIST` * `TARGETING_TYPE_REGIONAL_LOCATION_LIST` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION` * `TARGETING_TYPE_SUB_EXCHANGE` * `TARGETING_TYPE_THIRD_PARTY_VERIFIER` * `TARGETING_TYPE_URL` * `TARGETING_TYPE_USER_REWARDED_CONTENT` * `TARGETING_TYPE_VIDEO_PLAYER_SIZE` * `TARGETING_TYPE_VIEWABILITY`',
      }),
    ),
    deleteRequests: Type.Optional(
      Type.Array(DeleteAssignedTargetingOptionsRequestSchema, {
        description:
          'The assigned targeting options to delete in batch, specified as a list of DeleteAssignedTargetingOptionsRequest. Supported targeting types include: * `TARGETING_TYPE_AGE_RANGE` * `TARGETING_TYPE_APP` * `TARGETING_TYPE_APP_CATEGORY` * `TARGETING_TYPE_AUDIENCE_GROUP` * `TARGETING_TYPE_AUDIO_CONTENT_TYPE` * `TARGETING_TYPE_AUTHORIZED_SELLER_STATUS` * `TARGETING_TYPE_BROWSER` * `TARGETING_TYPE_BUSINESS_CHAIN` * `TARGETING_TYPE_CARRIER_AND_ISP` * `TARGETING_TYPE_CATEGORY` * `TARGETING_TYPE_CHANNEL` * `TARGETING_TYPE_CONTENT_DURATION` * `TARGETING_TYPE_CONTENT_GENRE` * `TARGETING_TYPE_CONTENT_INSTREAM_POSITION` * `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION` * `TARGETING_TYPE_CONTENT_STREAM_TYPE` * `TARGETING_TYPE_DAY_AND_TIME` * `TARGETING_TYPE_DEVICE_MAKE_MODEL` * `TARGETING_TYPE_DEVICE_TYPE` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_ENVIRONMENT` * `TARGETING_TYPE_EXCHANGE` * `TARGETING_TYPE_GENDER` * `TARGETING_TYPE_GEO_REGION` * `TARGETING_TYPE_HOUSEHOLD_INCOME` * `TARGETING_TYPE_INVENTORY_SOURCE` * `TARGETING_TYPE_INVENTORY_SOURCE_GROUP` * `TARGETING_TYPE_KEYWORD` * `TARGETING_TYPE_LANGUAGE` * `TARGETING_TYPE_NATIVE_CONTENT_POSITION` * `TARGETING_TYPE_NEGATIVE_KEYWORD_LIST` * `TARGETING_TYPE_OMID` * `TARGETING_TYPE_ON_SCREEN_POSITION` * `TARGETING_TYPE_OPERATING_SYSTEM` * `TARGETING_TYPE_PARENTAL_STATUS` * `TARGETING_TYPE_POI` * `TARGETING_TYPE_PROXIMITY_LOCATION_LIST` * `TARGETING_TYPE_REGIONAL_LOCATION_LIST` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION` * `TARGETING_TYPE_SUB_EXCHANGE` * `TARGETING_TYPE_THIRD_PARTY_VERIFIER` * `TARGETING_TYPE_URL` * `TARGETING_TYPE_USER_REWARDED_CONTENT` * `TARGETING_TYPE_VIDEO_PLAYER_SIZE` * `TARGETING_TYPE_VIEWABILITY`',
      }),
    ),
    lineItemIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Required. The ID of the line items whose targeting is being updated.',
      }),
    ),
  },
  {
    ref: 'BulkEditAssignedTargetingOptionsRequest',
    description: 'Request message for BulkEditLineItemsAssignedTargetingOptions.',
  },
)

export type BulkEditAssignedTargetingOptionsRequest = Static<
  typeof BulkEditAssignedTargetingOptionsRequestSchema
>

export const StatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'Status',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type Status = Static<typeof StatusSchema>

export const BulkEditAssignedTargetingOptionsResponseSchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Array(StatusSchema, {
        description: 'The error information for each line item that failed to update.',
      }),
    ),
    failedLineItemIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Output only. The IDs of the line items which failed.',
        readOnly: true,
      }),
    ),
    updatedLineItemIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Output only. The IDs of the line items which successfully updated.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'BulkEditAssignedTargetingOptionsResponse' },
)

export type BulkEditAssignedTargetingOptionsResponse = Static<
  typeof BulkEditAssignedTargetingOptionsResponseSchema
>

export const BulkEditAssignedUserRolesRequestSchema = Type.Object(
  {
    createdAssignedUserRoles: Type.Optional(
      Type.Array(AssignedUserRoleSchema, {
        description:
          'The assigned user roles to create in batch, specified as a list of AssignedUserRoles.',
      }),
    ),
    deletedAssignedUserRoles: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The assigned user roles to delete in batch, specified as a list of assigned_user_role_ids. The format of assigned_user_role_id is `entityType-entityid`, for example `partner-123`.',
      }),
    ),
  },
  {
    ref: 'BulkEditAssignedUserRolesRequest',
    description: 'Request message for BulkEditAssignedUserRoles.',
  },
)

export type BulkEditAssignedUserRolesRequest = Static<typeof BulkEditAssignedUserRolesRequestSchema>

export const BulkEditAssignedUserRolesResponseSchema = Type.Object(
  {
    createdAssignedUserRoles: Type.Optional(
      Type.Array(AssignedUserRoleSchema, {
        description:
          'The list of assigned user roles that have been successfully created. This list will be absent if empty.',
      }),
    ),
  },
  { ref: 'BulkEditAssignedUserRolesResponse' },
)

export type BulkEditAssignedUserRolesResponse = Static<
  typeof BulkEditAssignedUserRolesResponseSchema
>

export const NegativeKeywordSchema = Type.Object(
  {
    keywordValue: Type.Optional(
      Type.String({
        description:
          'Required. Immutable. The negatively targeted keyword, for example `car insurance`. Must be UTF-8 encoded with a maximum size of 255 bytes. Maximum number of characters is 80. Maximum number of words is 10. Valid characters are restricted to ASCII characters only. The only URL-escaping permitted is for representing whitespace between words. Leading or trailing whitespace is ignored.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Output only. The resource name of the negative keyword.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'NegativeKeyword',
    description: 'A negatively targeted keyword that belongs to a negative keyword list.',
  },
)

export type NegativeKeyword = Static<typeof NegativeKeywordSchema>

export const BulkEditNegativeKeywordsRequestSchema = Type.Object(
  {
    createdNegativeKeywords: Type.Optional(
      Type.Array(NegativeKeywordSchema, {
        description:
          'The negative keywords to create in batch, specified as a list of NegativeKeywords.',
      }),
    ),
    deletedNegativeKeywords: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The negative keywords to delete in batch, specified as a list of keyword_values.',
      }),
    ),
  },
  {
    ref: 'BulkEditNegativeKeywordsRequest',
    description: 'Request message for NegativeKeywordService.BulkEditNegativeKeywords.',
  },
)

export type BulkEditNegativeKeywordsRequest = Static<typeof BulkEditNegativeKeywordsRequestSchema>

export const BulkEditNegativeKeywordsResponseSchema = Type.Object(
  {
    negativeKeywords: Type.Optional(
      Type.Array(NegativeKeywordSchema, {
        description:
          'The list of negative keywords that have been successfully created. This list will be absent if empty.',
      }),
    ),
  },
  {
    ref: 'BulkEditNegativeKeywordsResponse',
    description: 'Response message for NegativeKeywordService.BulkEditNegativeKeywords.',
  },
)

export type BulkEditNegativeKeywordsResponse = Static<typeof BulkEditNegativeKeywordsResponseSchema>

export const BulkEditPartnerAssignedTargetingOptionsRequestSchema = Type.Object(
  {
    createRequests: Type.Optional(
      Type.Array(CreateAssignedTargetingOptionsRequestSchema, {
        description:
          'The assigned targeting options to create in batch, specified as a list of `CreateAssignedTargetingOptionsRequest`. Supported targeting types: * `TARGETING_TYPE_CHANNEL`',
      }),
    ),
    deleteRequests: Type.Optional(
      Type.Array(DeleteAssignedTargetingOptionsRequestSchema, {
        description:
          'The assigned targeting options to delete in batch, specified as a list of `DeleteAssignedTargetingOptionsRequest`. Supported targeting types: * `TARGETING_TYPE_CHANNEL`',
      }),
    ),
  },
  {
    ref: 'BulkEditPartnerAssignedTargetingOptionsRequest',
    description: 'Request message for BulkEditPartnerAssignedTargetingOptions.',
  },
)

export type BulkEditPartnerAssignedTargetingOptionsRequest = Static<
  typeof BulkEditPartnerAssignedTargetingOptionsRequestSchema
>

export const BulkEditPartnerAssignedTargetingOptionsResponseSchema = Type.Object(
  {
    createdAssignedTargetingOptions: Type.Optional(
      Type.Array(AssignedTargetingOptionSchema, {
        description:
          'The list of assigned targeting options that have been successfully created. This list will be absent if empty.',
      }),
    ),
  },
  { ref: 'BulkEditPartnerAssignedTargetingOptionsResponse' },
)

export type BulkEditPartnerAssignedTargetingOptionsResponse = Static<
  typeof BulkEditPartnerAssignedTargetingOptionsResponseSchema
>

export const SiteSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'Output only. The resource name of the site.', readOnly: true }),
    ),
    urlOrAppId: Type.Optional(
      Type.String({
        description:
          'Required. The app ID or URL of the site. Must be UTF-8 encoded with a maximum length of 240 bytes.',
      }),
    ),
  },
  { ref: 'Site', description: 'A single site. Sites are apps or websites belonging to a channel.' },
)

export type Site = Static<typeof SiteSchema>

export const BulkEditSitesRequestSchema = Type.Object(
  {
    advertiserId: Type.Optional(
      Type.String({ description: 'The ID of the advertiser that owns the parent channel.' }),
    ),
    createdSites: Type.Optional(
      Type.Array(SiteSchema, {
        description: 'The sites to create in batch, specified as a list of Sites.',
      }),
    ),
    deletedSites: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The sites to delete in batch, specified as a list of site url_or_app_ids.',
      }),
    ),
    partnerId: Type.Optional(
      Type.String({ description: 'The ID of the partner that owns the parent channel.' }),
    ),
  },
  { ref: 'BulkEditSitesRequest', description: 'Request message for SiteService.BulkEditSites.' },
)

export type BulkEditSitesRequest = Static<typeof BulkEditSitesRequestSchema>

export const BulkEditSitesResponseSchema = Type.Object(
  {
    sites: Type.Optional(
      Type.Array(SiteSchema, {
        description:
          'The list of sites that have been successfully created. This list will be absent if empty.',
      }),
    ),
  },
  { ref: 'BulkEditSitesResponse', description: 'Response message for SiteService.BulkEditSites.' },
)

export type BulkEditSitesResponse = Static<typeof BulkEditSitesResponseSchema>

export const YoutubeAdGroupAssignedTargetingOptionSchema = Type.Object(
  {
    assignedTargetingOption: Type.Optional(AssignedTargetingOptionSchema),
    youtubeAdGroupId: Type.Optional(
      Type.String({
        description: 'The ID of the youtube ad group the assigned targeting option is assigned to.',
      }),
    ),
  },
  {
    ref: 'YoutubeAdGroupAssignedTargetingOption',
    description:
      'Wrapper object associating an assigned_targeting_option resource and the youtube ad group it is assigned to.',
  },
)

export type YoutubeAdGroupAssignedTargetingOption = Static<
  typeof YoutubeAdGroupAssignedTargetingOptionSchema
>

export const BulkListAdGroupAssignedTargetingOptionsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent call to `BulkListAdGroupAssignedTargetingOptions` to fetch the next page of results. This token will be absent if there are no more youtube_ad_group_assigned_targeting_options to return.',
      }),
    ),
    youtubeAdGroupAssignedTargetingOptions: Type.Optional(
      Type.Array(YoutubeAdGroupAssignedTargetingOptionSchema, {
        description:
          'The list of wrapper objects, each providing an assigned targeting option and the youtube ad group it is assigned to. This list will be absent if empty.',
      }),
    ),
  },
  { ref: 'BulkListAdGroupAssignedTargetingOptionsResponse' },
)

export type BulkListAdGroupAssignedTargetingOptionsResponse = Static<
  typeof BulkListAdGroupAssignedTargetingOptionsResponseSchema
>

export const BulkListAdvertiserAssignedTargetingOptionsResponseSchema = Type.Object(
  {
    assignedTargetingOptions: Type.Optional(
      Type.Array(AssignedTargetingOptionSchema, {
        description: 'The list of assigned targeting options. This list will be absent if empty.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent BulkListAdvertiserAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
      }),
    ),
  },
  { ref: 'BulkListAdvertiserAssignedTargetingOptionsResponse' },
)

export type BulkListAdvertiserAssignedTargetingOptionsResponse = Static<
  typeof BulkListAdvertiserAssignedTargetingOptionsResponseSchema
>

export const LineItemAssignedTargetingOptionSchema = Type.Object(
  {
    assignedTargetingOption: Type.Optional(AssignedTargetingOptionSchema),
    lineItemId: Type.Optional(
      Type.String({
        description: 'The ID of the line item the assigned targeting option is assigned to.',
      }),
    ),
  },
  {
    ref: 'LineItemAssignedTargetingOption',
    description:
      'Wrapper object associating an assigned_targeting_option resource and the line item it is assigned to.',
  },
)

export type LineItemAssignedTargetingOption = Static<typeof LineItemAssignedTargetingOptionSchema>

export const BulkListAssignedTargetingOptionsResponseSchema = Type.Object(
  {
    lineItemAssignedTargetingOptions: Type.Optional(
      Type.Array(LineItemAssignedTargetingOptionSchema, {
        description:
          'The list of wrapper objects, each providing an assigned targeting option and the line item it is assigned to. This list will be absent if empty.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent call to `BulkListAssignedTargetingOptions` to fetch the next page of results. This token will be absent if there are no more line_item_assigned_targeting_options to return.',
      }),
    ),
  },
  { ref: 'BulkListAssignedTargetingOptionsResponse' },
)

export type BulkListAssignedTargetingOptionsResponse = Static<
  typeof BulkListAssignedTargetingOptionsResponseSchema
>

export const BulkListCampaignAssignedTargetingOptionsResponseSchema = Type.Object(
  {
    assignedTargetingOptions: Type.Optional(
      Type.Array(AssignedTargetingOptionSchema, {
        description: 'The list of assigned targeting options. This list will be absent if empty.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent BulkListCampaignAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
      }),
    ),
  },
  {
    ref: 'BulkListCampaignAssignedTargetingOptionsResponse',
    description: 'Response message for BulkListCampaignAssignedTargetingOptions.',
  },
)

export type BulkListCampaignAssignedTargetingOptionsResponse = Static<
  typeof BulkListCampaignAssignedTargetingOptionsResponseSchema
>

export const BulkListInsertionOrderAssignedTargetingOptionsResponseSchema = Type.Object(
  {
    assignedTargetingOptions: Type.Optional(
      Type.Array(AssignedTargetingOptionSchema, {
        description: 'The list of assigned targeting options. This list will be absent if empty.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent BulkListInsertionOrderAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
      }),
    ),
  },
  {
    ref: 'BulkListInsertionOrderAssignedTargetingOptionsResponse',
    description: 'Response message for BulkListInsertionOrderAssignedTargetingOptions.',
  },
)

export type BulkListInsertionOrderAssignedTargetingOptionsResponse = Static<
  typeof BulkListInsertionOrderAssignedTargetingOptionsResponseSchema
>

export const LineItemBudgetSchema = Type.Object(
  {
    budgetAllocationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('LINE_ITEM_BUDGET_ALLOCATION_TYPE_UNSPECIFIED'),
          Type.Literal('LINE_ITEM_BUDGET_ALLOCATION_TYPE_AUTOMATIC'),
          Type.Literal('LINE_ITEM_BUDGET_ALLOCATION_TYPE_FIXED'),
          Type.Literal('LINE_ITEM_BUDGET_ALLOCATION_TYPE_UNLIMITED'),
        ],
        {
          description:
            'Required. The type of the budget allocation. `LINE_ITEM_BUDGET_ALLOCATION_TYPE_AUTOMATIC` is only applicable when automatic budget allocation is enabled for the parent insertion order.',
        },
      ),
    ),
    budgetUnit: Type.Optional(
      Type.Union(
        [
          Type.Literal('BUDGET_UNIT_UNSPECIFIED'),
          Type.Literal('BUDGET_UNIT_CURRENCY'),
          Type.Literal('BUDGET_UNIT_IMPRESSIONS'),
        ],
        {
          description:
            'Output only. The budget unit specifies whether the budget is currency based or impression based. This value is inherited from the parent insertion order.',
          readOnly: true,
        },
      ),
    ),
    maxAmount: Type.Optional(
      Type.String({
        description:
          "The maximum budget amount the line item will spend. Must be greater than 0. When budget_allocation_type is: * `LINE_ITEM_BUDGET_ALLOCATION_TYPE_AUTOMATIC`, this field is immutable and is set by the system. * `LINE_ITEM_BUDGET_ALLOCATION_TYPE_FIXED`, if budget_unit is: - `BUDGET_UNIT_CURRENCY`, this field represents maximum budget amount to spend, in micros of the advertiser's currency. For example, 1500000 represents 1.5 standard units of the currency. - `BUDGET_UNIT_IMPRESSIONS`, this field represents the maximum number of impressions to serve. * `LINE_ITEM_BUDGET_ALLOCATION_TYPE_UNLIMITED`, this field is not applicable and will be ignored by the system.",
      }),
    ),
  },
  { ref: 'LineItemBudget', description: 'Settings that control how budget is allocated.' },
)

export type LineItemBudget = Static<typeof LineItemBudgetSchema>

export const TrackingFloodlightActivityConfigSchema = Type.Object(
  {
    floodlightActivityId: Type.Optional(
      Type.String({ description: 'Required. The ID of the Floodlight activity.' }),
    ),
    postClickLookbackWindowDays: Type.Optional(
      Type.Integer({
        description:
          'Required. The number of days after an ad has been clicked in which a conversion may be counted. Must be between 0 and 90 inclusive.',
      }),
    ),
    postViewLookbackWindowDays: Type.Optional(
      Type.Integer({
        description:
          'Required. The number of days after an ad has been viewed in which a conversion may be counted. Must be between 0 and 90 inclusive.',
      }),
    ),
  },
  {
    ref: 'TrackingFloodlightActivityConfig',
    description: 'Settings that control the behavior of a single Floodlight activity config.',
  },
)

export type TrackingFloodlightActivityConfig = Static<typeof TrackingFloodlightActivityConfigSchema>

export const ConversionCountingConfigSchema = Type.Object(
  {
    floodlightActivityConfigs: Type.Optional(
      Type.Array(TrackingFloodlightActivityConfigSchema, {
        description:
          'The Floodlight activity configs used to track conversions. The number of conversions counted is the sum of all of the conversions counted by all of the Floodlight activity IDs specified in this field.',
      }),
    ),
    postViewCountPercentageMillis: Type.Optional(
      Type.String({
        description:
          'The percentage of post-view conversions to count, in millis (1/1000 of a percent). Must be between 0 and 100000 inclusive. For example, to track 50% of the post-click conversions, set a value of 50000.',
      }),
    ),
  },
  {
    ref: 'ConversionCountingConfig',
    description:
      'Settings that control how conversions are counted. All post-click conversions will be counted. A percentage value can be set for post-view conversions counting.',
  },
)

export type ConversionCountingConfig = Static<typeof ConversionCountingConfigSchema>

export const DateSchema = Type.Object(
  {
    day: Type.Optional(
      Type.Integer({
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      }),
    ),
    month: Type.Optional(
      Type.Integer({
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      }),
    ),
    year: Type.Optional(
      Type.Integer({
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      }),
    ),
  },
  {
    ref: 'Date',
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  },
)

export type Date = Static<typeof DateSchema>

export const DateRangeSchema = Type.Object(
  { endDate: Type.Optional(DateSchema), startDate: Type.Optional(DateSchema) },
  { ref: 'DateRange', description: 'A date range.' },
)

export type DateRange = Static<typeof DateRangeSchema>

export const LineItemFlightSchema = Type.Object(
  {
    dateRange: Type.Optional(DateRangeSchema),
    flightDateType: Type.Optional(
      Type.Union(
        [
          Type.Literal('LINE_ITEM_FLIGHT_DATE_TYPE_UNSPECIFIED'),
          Type.Literal('LINE_ITEM_FLIGHT_DATE_TYPE_INHERITED'),
          Type.Literal('LINE_ITEM_FLIGHT_DATE_TYPE_CUSTOM'),
        ],
        { description: "Required. The type of the line item's flight dates." },
      ),
    ),
  },
  {
    ref: 'LineItemFlight',
    description: 'Settings that control the active duration of a line item.',
  },
)

export type LineItemFlight = Static<typeof LineItemFlightSchema>

export const FrequencyCapSchema = Type.Object(
  {
    maxImpressions: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of times a user may be shown the same ad during this period. Must be greater than 0. Required when unlimited is `false` and max_views is not set.',
      }),
    ),
    maxViews: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of times a user may click-through or fully view an ad during this period until it is no longer served to them. Must be greater than 0. Only applicable to YouTube and Partners resources. Required when unlimited is `false` and max_impressions is not set.',
      }),
    ),
    timeUnit: Type.Optional(
      Type.Union(
        [
          Type.Literal('TIME_UNIT_UNSPECIFIED'),
          Type.Literal('TIME_UNIT_LIFETIME'),
          Type.Literal('TIME_UNIT_MONTHS'),
          Type.Literal('TIME_UNIT_WEEKS'),
          Type.Literal('TIME_UNIT_DAYS'),
          Type.Literal('TIME_UNIT_HOURS'),
          Type.Literal('TIME_UNIT_MINUTES'),
        ],
        {
          description:
            'The time unit in which the frequency cap will be applied. Required when unlimited is `false`.',
        },
      ),
    ),
    timeUnitCount: Type.Optional(
      Type.Integer({
        description:
          'The number of time_unit the frequency cap will last. Required when unlimited is `false`. The following restrictions apply based on the value of time_unit: * `TIME_UNIT_LIFETIME` - this field is output only and will default to 1 * `TIME_UNIT_MONTHS` - must be between 1 and 2 * `TIME_UNIT_WEEKS` - must be between 1 and 4 * `TIME_UNIT_DAYS` - must be between 1 and 6 * `TIME_UNIT_HOURS` - must be between 1 and 23 * `TIME_UNIT_MINUTES` - must be between 1 and 59',
      }),
    ),
    unlimited: Type.Optional(
      Type.Boolean({
        description:
          'Whether unlimited frequency capping is applied. When this field is set to `true`, the remaining frequency cap fields are not applicable.',
      }),
    ),
  },
  {
    ref: 'FrequencyCap',
    description:
      'Settings that control the number of times a user may be shown with the same ad during a given time period.',
  },
)

export type FrequencyCap = Static<typeof FrequencyCapSchema>

export const MobileAppSchema = Type.Object(
  {
    appId: Type.Optional(
      Type.String({
        description:
          "Required. The ID of the app provided by the platform store. Android apps are identified by the bundle ID used by Android's Play store, such as `com.google.android.gm`. iOS apps are identified by a nine-digit app ID used by Apple's App store, such as `422689480`.",
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'Output only. The app name.', readOnly: true }),
    ),
    platform: Type.Optional(
      Type.Union(
        [Type.Literal('PLATFORM_UNSPECIFIED'), Type.Literal('IOS'), Type.Literal('ANDROID')],
        { description: 'Output only. The app platform.', readOnly: true },
      ),
    ),
    publisher: Type.Optional(
      Type.String({ description: 'Output only. The app publisher.', readOnly: true }),
    ),
  },
  { ref: 'MobileApp', description: 'A mobile app promoted by a mobile app install line item.' },
)

export type MobileApp = Static<typeof MobileAppSchema>

export const PacingSchema = Type.Object(
  {
    dailyMaxImpressions: Type.Optional(
      Type.String({
        description:
          'Maximum number of impressions to serve every day. Applicable when the budget is impression based. Must be greater than 0.',
      }),
    ),
    dailyMaxMicros: Type.Optional(
      Type.String({
        description:
          "Maximum currency amount to spend every day in micros of advertiser's currency. Applicable when the budget is currency based. Must be greater than 0. For example, for 1.5 standard unit of the currency, set this field to 1500000. The value assigned will be rounded to whole billable units for the relevant currency by the following rules: any positive value less than a single billable unit will be rounded up to one billable unit and any value larger than a single billable unit will be rounded down to the nearest billable value. For example, if the currency's billable unit is 0.01, and this field is set to 10257770, it will round down to 10250000, a value of 10.25. If set to 505, it will round up to 10000, a value of 0.01.",
      }),
    ),
    pacingPeriod: Type.Optional(
      Type.Union(
        [
          Type.Literal('PACING_PERIOD_UNSPECIFIED'),
          Type.Literal('PACING_PERIOD_DAILY'),
          Type.Literal('PACING_PERIOD_FLIGHT'),
        ],
        {
          description:
            'Required. The time period in which the pacing budget will be spent. When automatic budget allocation is enabled at the insertion order via auto_budget_allocation, this field is output only and defaults to `PACING_PERIOD_FLIGHT`.',
        },
      ),
    ),
    pacingType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PACING_TYPE_UNSPECIFIED'),
          Type.Literal('PACING_TYPE_AHEAD'),
          Type.Literal('PACING_TYPE_ASAP'),
          Type.Literal('PACING_TYPE_EVEN'),
        ],
        {
          description:
            'Required. The type of pacing that defines how the budget amount will be spent across the pacing_period.',
        },
      ),
    ),
  },
  { ref: 'Pacing', description: 'Settings that control the rate at which a budget is spent.' },
)

export type Pacing = Static<typeof PacingSchema>

export const PartnerCostSchema = Type.Object(
  {
    costType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PARTNER_COST_TYPE_UNSPECIFIED'),
          Type.Literal('PARTNER_COST_TYPE_ADLOOX'),
          Type.Literal('PARTNER_COST_TYPE_ADLOOX_PREBID'),
          Type.Literal('PARTNER_COST_TYPE_ADSAFE'),
          Type.Literal('PARTNER_COST_TYPE_ADXPOSE'),
          Type.Literal('PARTNER_COST_TYPE_AGGREGATE_KNOWLEDGE'),
          Type.Literal('PARTNER_COST_TYPE_AGENCY_TRADING_DESK'),
          Type.Literal('PARTNER_COST_TYPE_DV360_FEE'),
          Type.Literal('PARTNER_COST_TYPE_COMSCORE_VCE'),
          Type.Literal('PARTNER_COST_TYPE_DATA_MANAGEMENT_PLATFORM'),
          Type.Literal('PARTNER_COST_TYPE_DEFAULT'),
          Type.Literal('PARTNER_COST_TYPE_DOUBLE_VERIFY'),
          Type.Literal('PARTNER_COST_TYPE_DOUBLE_VERIFY_PREBID'),
          Type.Literal('PARTNER_COST_TYPE_EVIDON'),
          Type.Literal('PARTNER_COST_TYPE_INTEGRAL_AD_SCIENCE_VIDEO'),
          Type.Literal('PARTNER_COST_TYPE_INTEGRAL_AD_SCIENCE_PREBID'),
          Type.Literal('PARTNER_COST_TYPE_MEDIA_COST_DATA'),
          Type.Literal('PARTNER_COST_TYPE_MOAT_VIDEO'),
          Type.Literal('PARTNER_COST_TYPE_NIELSEN_DAR'),
          Type.Literal('PARTNER_COST_TYPE_SHOP_LOCAL'),
          Type.Literal('PARTNER_COST_TYPE_TERACENT'),
          Type.Literal('PARTNER_COST_TYPE_THIRD_PARTY_AD_SERVER'),
          Type.Literal('PARTNER_COST_TYPE_TRUST_METRICS'),
          Type.Literal('PARTNER_COST_TYPE_VIZU'),
          Type.Literal('PARTNER_COST_TYPE_ADLINGO_FEE'),
          Type.Literal('PARTNER_COST_TYPE_CUSTOM_FEE_1'),
          Type.Literal('PARTNER_COST_TYPE_CUSTOM_FEE_2'),
          Type.Literal('PARTNER_COST_TYPE_CUSTOM_FEE_3'),
          Type.Literal('PARTNER_COST_TYPE_CUSTOM_FEE_4'),
          Type.Literal('PARTNER_COST_TYPE_CUSTOM_FEE_5'),
        ],
        { description: 'Required. The type of the partner cost.' },
      ),
    ),
    feeAmount: Type.Optional(
      Type.String({
        description:
          "The CPM fee amount in micros of advertiser's currency. Applicable when the fee_type is `PARTNER_FEE_TYPE_CPM_FEE`. Must be greater than or equal to 0. For example, for 1.5 standard unit of the advertiser's currency, set this field to 1500000.",
      }),
    ),
    feePercentageMillis: Type.Optional(
      Type.String({
        description:
          'The media fee percentage in millis (1/1000 of a percent). Applicable when the fee_type is `PARTNER_FEE_TYPE_MEDIA_FEE`. Must be greater than or equal to 0. For example: 100 represents 0.1%.',
      }),
    ),
    feeType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PARTNER_COST_FEE_TYPE_UNSPECIFIED'),
          Type.Literal('PARTNER_COST_FEE_TYPE_CPM_FEE'),
          Type.Literal('PARTNER_COST_FEE_TYPE_MEDIA_FEE'),
        ],
        { description: 'Required. The fee type for this partner cost.' },
      ),
    ),
    invoiceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PARTNER_COST_INVOICE_TYPE_UNSPECIFIED'),
          Type.Literal('PARTNER_COST_INVOICE_TYPE_DV360'),
          Type.Literal('PARTNER_COST_INVOICE_TYPE_PARTNER'),
        ],
        {
          description:
            'The invoice type for this partner cost. * Required when cost_type is one of: - `PARTNER_COST_TYPE_ADLOOX` - `PARTNER_COST_TYPE_DOUBLE_VERIFY` - `PARTNER_COST_TYPE_INTEGRAL_AD_SCIENCE`. * Output only for other types.',
        },
      ),
    ),
  },
  {
    ref: 'PartnerCost',
    description:
      'Settings that control a partner cost. A partner cost is any type of expense involved in running a campaign, other than the costs of purchasing impressions (which is called the media cost) and using third-party audience segment data (data fee). Some examples of partner costs include the fees for using DV360, a third-party ad server, or a third-party ad serving verification service.',
  },
)

export type PartnerCost = Static<typeof PartnerCostSchema>

export const PartnerRevenueModelSchema = Type.Object(
  {
    markupAmount: Type.Optional(
      Type.String({
        description:
          "Required. The markup amount of the partner revenue model. Must be greater than or equal to 0. * When the markup_type is set to be `PARTNER_REVENUE_MODEL_MARKUP_TYPE_CPM`, this field represents the CPM markup in micros of advertiser's currency. For example, 1500000 represents 1.5 standard units of the currency. * When the markup_type is set to be `PARTNER_REVENUE_MODEL_MARKUP_TYPE_MEDIA_COST_MARKUP`, this field represents the media cost percent markup in millis. For example, 100 represents 0.1% (decimal 0.001). * When the markup_type is set to be `PARTNER_REVENUE_MODEL_MARKUP_TYPE_TOTAL_MEDIA_COST_MARKUP`, this field represents the total media cost percent markup in millis. For example, 100 represents 0.1% (decimal 0.001).",
      }),
    ),
    markupType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PARTNER_REVENUE_MODEL_MARKUP_TYPE_UNSPECIFIED'),
          Type.Literal('PARTNER_REVENUE_MODEL_MARKUP_TYPE_CPM'),
          Type.Literal('PARTNER_REVENUE_MODEL_MARKUP_TYPE_MEDIA_COST_MARKUP'),
          Type.Literal('PARTNER_REVENUE_MODEL_MARKUP_TYPE_TOTAL_MEDIA_COST_MARKUP'),
        ],
        { description: 'Required. The markup type of the partner revenue model.' },
      ),
    ),
  },
  {
    ref: 'PartnerRevenueModel',
    description: 'Settings that control how partner revenue is calculated.',
  },
)

export type PartnerRevenueModel = Static<typeof PartnerRevenueModelSchema>

export const TargetingExpansionConfigSchema = Type.Object(
  {
    excludeFirstPartyAudience: Type.Optional(
      Type.Boolean({
        description:
          'Required. Whether to exclude first-party audiences from use in targeting expansion or optimized targeting. Similar audiences of the excluded first-party lists will not be excluded. Only applicable when a first-party audience is positively targeted (directly or included in a combined audience), otherwise this selection will be ignored. Beginning **March 25, 2023**, this field may be deprecated with the replacement of targeting expansion with [optimized targeting](//support.google.com/displayvideo/answer/12060859). Upon deprecation, this field will be set to `false`. If this field is set to `true` when deprecated, all positive first-party audience targeting assigned to this line item will be replaced with negative targeting of the same first-party audiences to ensure the continued exclusion of those audiences. This field will be deprecated for all partners by early May 2023.',
      }),
    ),
    targetingExpansionLevel: Type.Optional(
      Type.Union(
        [
          Type.Literal('TARGETING_EXPANSION_LEVEL_UNSPECIFIED'),
          Type.Literal('NO_EXPANSION'),
          Type.Literal('LEAST_EXPANSION'),
          Type.Literal('SOME_EXPANSION'),
          Type.Literal('BALANCED_EXPANSION'),
          Type.Literal('MORE_EXPANSION'),
          Type.Literal('MOST_EXPANSION'),
        ],
        {
          description:
            'Required. Magnitude of expansion for applicable targeting under this line item. Beginning **March 25, 2023**, the behavior of this field may change in the following ways with the replacement of targeting expansion with [optimized targeting](//support.google.com/displayvideo/answer/12060859): * This field will represent the optimized targeting checkbox, with a `NO_EXPANSION` value representing optimized targeting turned off and a `LEAST_EXPANSION` value representing optimized targeting turned on. * `NO_EXPANSION` will be the default value for the field and will be automatically assigned if you do not set the field. * If you set the field to any value other than `NO_EXPANSION`, it will automatically be set to `LEAST_EXPANSION`. This behavior will be rolled out to all partners by early May 2023.',
        },
      ),
    ),
  },
  {
    ref: 'TargetingExpansionConfig',
    description:
      'Settings that control the targeting expansion of the line item. Targeting expansion allows the line item to reach a larger audience based on the original audience list and the targeting expansion level. Beginning **March 25, 2023**, these settings may represent the [optimized targeting feature](//support.google.com/displayvideo/answer/12060859) in place of targeting expansion. This feature will be rolled out to all partners by early May 2023.',
  },
)

export type TargetingExpansionConfig = Static<typeof TargetingExpansionConfigSchema>

export const YoutubeAndPartnersBiddingStrategySchema = Type.Object(
  {
    adGroupEffectiveTargetCpaSource: Type.Optional(
      Type.Union(
        [
          Type.Literal('BIDDING_SOURCE_UNSPECIFIED'),
          Type.Literal('BIDDING_SOURCE_LINE_ITEM'),
          Type.Literal('BIDDING_SOURCE_AD_GROUP'),
        ],
        {
          description: 'Output only. Source of the effective targetCpa value for AdGroup.',
          readOnly: true,
        },
      ),
    ),
    adGroupEffectiveTargetCpaValue: Type.Optional(
      Type.String({
        description:
          "Output only. The effective targetCpa for AdGroup, in micros of advertiser's currency.",
        readOnly: true,
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_UNSPECIFIED'),
          Type.Literal('YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_MANUAL_CPV'),
          Type.Literal('YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_MANUAL_CPM'),
          Type.Literal('YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_TARGET_CPA'),
          Type.Literal('YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_TARGET_CPM'),
          Type.Literal('YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_MAXIMIZE_LIFT'),
          Type.Literal('YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_MAXIMIZE_CONVERSIONS'),
        ],
        { description: 'The type of the bidding strategy.' },
      ),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'The value used by the bidding strategy. When the bidding strategy is assigned at the line item level, this field is only applicable for the following strategy types: * `YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_TARGET_CPA` When the bidding strategy is assigned at the ad group level, this field is only applicable for the following strategy types: * `YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_MANUAL_CPM` * `YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_MANUAL_CPV` * `YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_TARGET_CPA` * `YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_TARGET_CPM` If not using an applicable strategy, the value of this field will be 0.',
      }),
    ),
  },
  {
    ref: 'YoutubeAndPartnersBiddingStrategy',
    description: 'Settings that control the bid strategy for YouTube and Partners resources.',
  },
)

export type YoutubeAndPartnersBiddingStrategy = Static<
  typeof YoutubeAndPartnersBiddingStrategySchema
>

export const YoutubeAndPartnersInventorySourceConfigSchema = Type.Object(
  {
    includeYoutubeSearch: Type.Optional(
      Type.Boolean({
        description: 'Whether to target inventory on the YouTube search results page.',
      }),
    ),
    includeYoutubeVideoPartners: Type.Optional(
      Type.Boolean({
        description:
          'Whether to target inventory on a collection of partner sites and apps that follow the same brand safety standards as YouTube.',
      }),
    ),
    includeYoutubeVideos: Type.Optional(
      Type.Boolean({
        description:
          'Whether to target inventory of channels and videos on YouTube and YouTube videos embedded on other sites.',
      }),
    ),
  },
  {
    ref: 'YoutubeAndPartnersInventorySourceConfig',
    description:
      'Settings that control what YouTube related inventories the YouTube and Partners line item will target.',
  },
)

export type YoutubeAndPartnersInventorySourceConfig = Static<
  typeof YoutubeAndPartnersInventorySourceConfigSchema
>

export const TargetFrequencySchema = Type.Object(
  {
    targetCount: Type.Optional(
      Type.String({
        description:
          'The target number of times, on average, the ads will be shown to the same person in the timespan dictated by time_unit and time_unit_count.',
      }),
    ),
    timeUnit: Type.Optional(
      Type.Union(
        [
          Type.Literal('TIME_UNIT_UNSPECIFIED'),
          Type.Literal('TIME_UNIT_LIFETIME'),
          Type.Literal('TIME_UNIT_MONTHS'),
          Type.Literal('TIME_UNIT_WEEKS'),
          Type.Literal('TIME_UNIT_DAYS'),
          Type.Literal('TIME_UNIT_HOURS'),
          Type.Literal('TIME_UNIT_MINUTES'),
        ],
        {
          description:
            'The unit of time in which the target frequency will be applied. The following time unit is applicable: * `TIME_UNIT_WEEKS`',
        },
      ),
    ),
    timeUnitCount: Type.Optional(
      Type.Integer({
        description:
          'The number of time_unit the target frequency will last. The following restrictions apply based on the value of time_unit: * `TIME_UNIT_WEEKS` - must be 1',
      }),
    ),
  },
  {
    ref: 'TargetFrequency',
    description:
      'Setting that controls the average number of times the ads will show to the same person over a certain period of time.',
  },
)

export type TargetFrequency = Static<typeof TargetFrequencySchema>

export const ThirdPartyVendorConfigSchema = Type.Object(
  {
    placementId: Type.Optional(
      Type.String({
        description:
          'The ID used by the platform of the third-party vendor to identify the line item.',
      }),
    ),
    vendor: Type.Optional(
      Type.Union(
        [
          Type.Literal('THIRD_PARTY_VENDOR_UNSPECIFIED'),
          Type.Literal('THIRD_PARTY_VENDOR_MOAT'),
          Type.Literal('THIRD_PARTY_VENDOR_DOUBLE_VERIFY'),
          Type.Literal('THIRD_PARTY_VENDOR_INTEGRAL_AD_SCIENCE'),
          Type.Literal('THIRD_PARTY_VENDOR_COMSCORE'),
          Type.Literal('THIRD_PARTY_VENDOR_TELEMETRY'),
          Type.Literal('THIRD_PARTY_VENDOR_MEETRICS'),
          Type.Literal('THIRD_PARTY_VENDOR_ZEFR'),
          Type.Literal('THIRD_PARTY_VENDOR_NIELSEN'),
          Type.Literal('THIRD_PARTY_VENDOR_KANTAR'),
          Type.Literal('THIRD_PARTY_VENDOR_DYNATA'),
        ],
        { description: 'The third-party measurement vendor.' },
      ),
    ),
  },
  {
    ref: 'ThirdPartyVendorConfig',
    description: 'Settings that control how third-party measurement vendors are configured.',
  },
)

export type ThirdPartyVendorConfig = Static<typeof ThirdPartyVendorConfigSchema>

export const YoutubeAndPartnersThirdPartyMeasurementSettingsSchema = Type.Object(
  {
    brandLiftVendorConfigs: Type.Optional(
      Type.Array(ThirdPartyVendorConfigSchema, {
        description:
          'The third-party vendors measuring brand lift. The following third-party vendors are applicable: * `THIRD_PARTY_VENDOR_DYNATA` * `THIRD_PARTY_VENDOR_KANTAR`',
      }),
    ),
    brandSafetyVendorConfigs: Type.Optional(
      Type.Array(ThirdPartyVendorConfigSchema, {
        description:
          'The third-party vendors measuring brand safety. The following third-party vendors are applicable: * `THIRD_PARTY_VENDOR_ZERF` * `THIRD_PARTY_VENDOR_DOUBLE_VERIFY` * `THIRD_PARTY_VENDOR_INTEGRAL_AD_SCIENCE`',
      }),
    ),
    reachVendorConfigs: Type.Optional(
      Type.Array(ThirdPartyVendorConfigSchema, {
        description:
          'The third-party vendors measuring reach. The following third-party vendors are applicable: * `THIRD_PARTY_VENDOR_NIELSEN` * `THIRD_PARTY_VENDOR_COMSCORE` * `THIRD_PARTY_VENDOR_KANTAR`',
      }),
    ),
    viewabilityVendorConfigs: Type.Optional(
      Type.Array(ThirdPartyVendorConfigSchema, {
        description:
          'The third-party vendors measuring viewability. The following third-party vendors are applicable: * `THIRD_PARTY_VENDOR_MOAT` * `THIRD_PARTY_VENDOR_DOUBLE_VERIFY` * `THIRD_PARTY_VENDOR_INTEGRAL_AD_SCIENCE` * `THIRD_PARTY_VENDOR_COMSCORE` * `THIRD_PARTY_VENDOR_TELEMETRY` * `THIRD_PARTY_VENDOR_MEETRICS`',
      }),
    ),
  },
  {
    ref: 'YoutubeAndPartnersThirdPartyMeasurementSettings',
    description:
      'Settings that control what third-party vendors are measuring specific line item metrics.',
  },
)

export type YoutubeAndPartnersThirdPartyMeasurementSettings = Static<
  typeof YoutubeAndPartnersThirdPartyMeasurementSettingsSchema
>

export const VideoAdSequenceStepSchema = Type.Object(
  {
    adGroupId: Type.Optional(
      Type.String({ description: 'The ID of the corresponding ad group of the step.' }),
    ),
    interactionType: Type.Optional(
      Type.Union(
        [
          Type.Literal('INTERACTION_TYPE_UNSPECIFIED'),
          Type.Literal('INTERACTION_TYPE_PAID_VIEW'),
          Type.Literal('INTERACTION_TYPE_SKIP'),
          Type.Literal('INTERACTION_TYPE_IMPRESSION'),
          Type.Literal('INTERACTION_TYPE_ENGAGED_IMPRESSION'),
        ],
        {
          description:
            'The interaction on the previous step that will lead the viewer to this step. The first step does not have interaction_type.',
        },
      ),
    ),
    previousStepId: Type.Optional(
      Type.String({
        description: 'The ID of the previous step. The first step does not have previous step.',
      }),
    ),
    stepId: Type.Optional(Type.String({ description: 'The ID of the step.' })),
  },
  { ref: 'VideoAdSequenceStep', description: 'The detail of a single step in a VideoAdSequence.' },
)

export type VideoAdSequenceStep = Static<typeof VideoAdSequenceStepSchema>

export const VideoAdSequenceSettingsSchema = Type.Object(
  {
    minimumDuration: Type.Optional(
      Type.Union(
        [
          Type.Literal('VIDEO_AD_SEQUENCE_MINIMUM_DURATION_UNSPECIFIED'),
          Type.Literal('VIDEO_AD_SEQUENCE_MINIMUM_DURATION_WEEK'),
          Type.Literal('VIDEO_AD_SEQUENCE_MINIMUM_DURATION_MONTH'),
        ],
        { description: 'The minimum time interval before the same user sees this sequence again.' },
      ),
    ),
    steps: Type.Optional(
      Type.Array(VideoAdSequenceStepSchema, {
        description: 'The steps of which the sequence consists.',
      }),
    ),
  },
  { ref: 'VideoAdSequenceSettings', description: 'Settings related to VideoAdSequence.' },
)

export type VideoAdSequenceSettings = Static<typeof VideoAdSequenceSettingsSchema>

export const YoutubeAndPartnersSettingsSchema = Type.Object(
  {
    biddingStrategy: Type.Optional(YoutubeAndPartnersBiddingStrategySchema),
    contentCategory: Type.Optional(
      Type.Union(
        [
          Type.Literal('YOUTUBE_AND_PARTNERS_CONTENT_CATEGORY_UNSPECIFIED'),
          Type.Literal('YOUTUBE_AND_PARTNERS_CONTENT_CATEGORY_STANDARD'),
          Type.Literal('YOUTUBE_AND_PARTNERS_CONTENT_CATEGORY_EXPANDED'),
          Type.Literal('YOUTUBE_AND_PARTNERS_CONTENT_CATEGORY_LIMITED'),
        ],
        { description: 'The kind of content on which the YouTube and Partners ads will be shown.' },
      ),
    ),
    inventorySourceSettings: Type.Optional(YoutubeAndPartnersInventorySourceConfigSchema),
    leadFormId: Type.Optional(
      Type.String({ description: 'The ID of the form to generate leads.' }),
    ),
    linkedMerchantId: Type.Optional(
      Type.String({
        description: 'The ID of the merchant which is linked to the line item for product feed.',
      }),
    ),
    relatedVideoIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The IDs of the videos appear below the primary video ad when the ad is playing in the YouTube app on mobile devices.',
      }),
    ),
    targetFrequency: Type.Optional(TargetFrequencySchema),
    thirdPartyMeasurementSettings: Type.Optional(
      YoutubeAndPartnersThirdPartyMeasurementSettingsSchema,
    ),
    videoAdSequenceSettings: Type.Optional(VideoAdSequenceSettingsSchema),
    viewFrequencyCap: Type.Optional(FrequencyCapSchema),
  },
  {
    ref: 'YoutubeAndPartnersSettings',
    description: 'Settings for YouTube and Partners line items.',
  },
)

export type YoutubeAndPartnersSettings = Static<typeof YoutubeAndPartnersSettingsSchema>

export const LineItemSchema = Type.Object(
  {
    advertiserId: Type.Optional(
      Type.String({
        description: 'Output only. The unique ID of the advertiser the line item belongs to.',
        readOnly: true,
      }),
    ),
    bidStrategy: Type.Optional(BiddingStrategySchema),
    budget: Type.Optional(LineItemBudgetSchema),
    campaignId: Type.Optional(
      Type.String({
        description: 'Output only. The unique ID of the campaign that the line item belongs to.',
        readOnly: true,
      }),
    ),
    conversionCounting: Type.Optional(ConversionCountingConfigSchema),
    creativeIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The IDs of the creatives associated with the line item.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Required. The display name of the line item. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      }),
    ),
    entityStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('ENTITY_STATUS_UNSPECIFIED'),
          Type.Literal('ENTITY_STATUS_ACTIVE'),
          Type.Literal('ENTITY_STATUS_ARCHIVED'),
          Type.Literal('ENTITY_STATUS_DRAFT'),
          Type.Literal('ENTITY_STATUS_PAUSED'),
          Type.Literal('ENTITY_STATUS_SCHEDULED_FOR_DELETION'),
        ],
        {
          description:
            "Required. Controls whether or not the line item can spend its budget and bid on inventory. * For CreateLineItem method, only `ENTITY_STATUS_DRAFT` is allowed. To activate a line item, use UpdateLineItem method and update the status to `ENTITY_STATUS_ACTIVE` after creation. * A line item cannot be changed back to `ENTITY_STATUS_DRAFT` status from any other status. * If the line item's parent insertion order is not active, the line item can't spend its budget even if its own status is `ENTITY_STATUS_ACTIVE`.",
        },
      ),
    ),
    excludeNewExchanges: Type.Optional(
      Type.Boolean({
        description:
          'Whether to exclude new exchanges from automatically being targeted by the line item. This field is false by default.',
      }),
    ),
    flight: Type.Optional(LineItemFlightSchema),
    frequencyCap: Type.Optional(FrequencyCapSchema),
    insertionOrderId: Type.Optional(
      Type.String({
        description:
          'Required. Immutable. The unique ID of the insertion order that the line item belongs to.',
      }),
    ),
    integrationDetails: Type.Optional(IntegrationDetailsSchema),
    lineItemId: Type.Optional(
      Type.String({
        description: 'Output only. The unique ID of the line item. Assigned by the system.',
        readOnly: true,
      }),
    ),
    lineItemType: Type.Optional(
      Type.Union(
        [
          Type.Literal('LINE_ITEM_TYPE_UNSPECIFIED'),
          Type.Literal('LINE_ITEM_TYPE_DISPLAY_DEFAULT'),
          Type.Literal('LINE_ITEM_TYPE_DISPLAY_MOBILE_APP_INSTALL'),
          Type.Literal('LINE_ITEM_TYPE_VIDEO_DEFAULT'),
          Type.Literal('LINE_ITEM_TYPE_VIDEO_MOBILE_APP_INSTALL'),
          Type.Literal('LINE_ITEM_TYPE_DISPLAY_MOBILE_APP_INVENTORY'),
          Type.Literal('LINE_ITEM_TYPE_VIDEO_MOBILE_APP_INVENTORY'),
          Type.Literal('LINE_ITEM_TYPE_AUDIO_DEFAULT'),
          Type.Literal('LINE_ITEM_TYPE_VIDEO_OVER_THE_TOP'),
          Type.Literal('LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_ACTION'),
          Type.Literal('LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_NON_SKIPPABLE'),
          Type.Literal('LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_VIDEO_SEQUENCE'),
          Type.Literal('LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_AUDIO'),
          Type.Literal('LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_REACH'),
          Type.Literal('LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_SIMPLE'),
          Type.Literal('LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_NON_SKIPPABLE_OVER_THE_TOP'),
          Type.Literal('LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_REACH_OVER_THE_TOP'),
          Type.Literal('LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_SIMPLE_OVER_THE_TOP'),
          Type.Literal('LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_TARGET_FREQUENCY'),
        ],
        { description: 'Required. Immutable. The type of the line item.' },
      ),
    ),
    mobileApp: Type.Optional(MobileAppSchema),
    name: Type.Optional(
      Type.String({
        description: 'Output only. The resource name of the line item.',
        readOnly: true,
      }),
    ),
    pacing: Type.Optional(PacingSchema),
    partnerCosts: Type.Optional(
      Type.Array(PartnerCostSchema, {
        description:
          'The partner costs associated with the line item. If absent or empty in CreateLineItem method, the newly created line item will inherit partner costs from its parent insertion order.',
      }),
    ),
    partnerRevenueModel: Type.Optional(PartnerRevenueModelSchema),
    reservationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('RESERVATION_TYPE_UNSPECIFIED'),
          Type.Literal('RESERVATION_TYPE_NOT_GUARANTEED'),
          Type.Literal('RESERVATION_TYPE_PROGRAMMATIC_GUARANTEED'),
          Type.Literal('RESERVATION_TYPE_TAG_GUARANTEED'),
          Type.Literal('RESERVATION_TYPE_PETRA_VIRAL'),
          Type.Literal('RESERVATION_TYPE_INSTANT_RESERVE'),
        ],
        { description: 'Output only. The reservation type of the line item.', readOnly: true },
      ),
    ),
    targetingExpansion: Type.Optional(TargetingExpansionConfigSchema),
    updateTime: Type.Optional(
      Type.String({
        description:
          'Output only. The timestamp when the line item was last updated. Assigned by the system.',
        readOnly: true,
      }),
    ),
    warningMessages: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('LINE_ITEM_WARNING_MESSAGE_UNSPECIFIED'),
          Type.Literal('INVALID_FLIGHT_DATES'),
          Type.Literal('EXPIRED'),
          Type.Literal('PENDING_FLIGHT'),
          Type.Literal('ALL_PARTNER_ENABLED_EXCHANGES_NEGATIVELY_TARGETED'),
          Type.Literal('INVALID_INVENTORY_SOURCE'),
          Type.Literal('APP_INVENTORY_INVALID_SITE_TARGETING'),
          Type.Literal('APP_INVENTORY_INVALID_AUDIENCE_LISTS'),
          Type.Literal('NO_VALID_CREATIVE'),
          Type.Literal('PARENT_INSERTION_ORDER_PAUSED'),
          Type.Literal('PARENT_INSERTION_ORDER_EXPIRED'),
          Type.Literal('DEPRECATED_FIRST_PARTY_AUDIENCE_EXCLUSION'),
        ]),
        {
          description:
            'Output only. The warning messages generated by the line item. These warnings do not block saving the line item, but some may block the line item from running.',
          readOnly: true,
        },
      ),
    ),
    youtubeAndPartnersSettings: Type.Optional(YoutubeAndPartnersSettingsSchema),
  },
  { ref: 'LineItem', description: 'A single line item.' },
)

export type LineItem = Static<typeof LineItemSchema>

export const BulkUpdateLineItemsRequestSchema = Type.Object(
  {
    lineItemIds: Type.Optional(
      Type.Array(Type.String(), { description: 'Required. IDs of line items to update.' }),
    ),
    targetLineItem: Type.Optional(LineItemSchema),
    updateMask: Type.Optional(
      Type.String({
        description:
          'Required. A field mask identifying which fields to update. Only the following fields are currently supported: * entityStatus',
      }),
    ),
  },
  {
    ref: 'BulkUpdateLineItemsRequest',
    description: 'Request message for LineItemService.BulkUpdateLineItems.',
  },
)

export type BulkUpdateLineItemsRequest = Static<typeof BulkUpdateLineItemsRequestSchema>

export const BulkUpdateLineItemsResponseSchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Array(StatusSchema, {
        description: 'Errors returned by line items that failed to update.',
      }),
    ),
    failedLineItemIds: Type.Optional(
      Type.Array(Type.String(), { description: 'The IDs of line items that failed to update.' }),
    ),
    skippedLineItemIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The IDs of line items that are skipped for updates. For example, unnecessary mutates that will result in effectively no changes to line items will be skipped and corresponding line item IDs can be tracked here.',
      }),
    ),
    updatedLineItemIds: Type.Optional(
      Type.Array(Type.String(), { description: 'The IDs of successfully updated line items.' }),
    ),
  },
  {
    ref: 'BulkUpdateLineItemsResponse',
    description: 'Response message for LineItemService.BulkUpdateLineItems.',
  },
)

export type BulkUpdateLineItemsResponse = Static<typeof BulkUpdateLineItemsResponseSchema>

export const DimensionsSchema = Type.Object(
  {
    heightPixels: Type.Optional(Type.Integer({ description: 'The height in pixels.' })),
    widthPixels: Type.Optional(Type.Integer({ description: 'The width in pixels.' })),
  },
  { ref: 'Dimensions', description: 'Dimensions.' },
)

export type Dimensions = Static<typeof DimensionsSchema>

export const ImageAssetSchema = Type.Object(
  {
    fileSize: Type.Optional(Type.String({ description: 'File size of the image asset in bytes.' })),
    fullSize: Type.Optional(DimensionsSchema),
    mimeType: Type.Optional(Type.String({ description: 'MIME type of the image asset.' })),
  },
  { ref: 'ImageAsset', description: 'Meta data of an image asset.' },
)

export type ImageAsset = Static<typeof ImageAssetSchema>

export const CommonInStreamAttributeSchema = Type.Object(
  {
    actionButtonLabel: Type.Optional(
      Type.String({ description: 'The text on the call-to-action button.' }),
    ),
    actionHeadline: Type.Optional(
      Type.String({ description: 'The headline of the call-to-action banner.' }),
    ),
    companionBanner: Type.Optional(ImageAssetSchema),
    displayUrl: Type.Optional(
      Type.String({ description: 'The webpage address that appears with the ad.' }),
    ),
    finalUrl: Type.Optional(
      Type.String({
        description: 'The URL address of the webpage that people reach after they click the ad.',
      }),
    ),
    trackingUrl: Type.Optional(
      Type.String({
        description: 'The URL address loaded in the background for tracking purposes.',
      }),
    ),
    video: Type.Optional(YoutubeVideoDetailsSchema),
  },
  {
    ref: 'CommonInStreamAttribute',
    description: 'Common attributes for in-stream, non-skippable and bumper ads.',
  },
)

export type CommonInStreamAttribute = Static<typeof CommonInStreamAttributeSchema>

export const BumperAdSchema = Type.Object(
  { commonInStreamAttribute: Type.Optional(CommonInStreamAttributeSchema) },
  { ref: 'BumperAd', description: 'Details for a bumper ad.' },
)

export type BumperAd = Static<typeof BumperAdSchema>

export const BusinessChainSearchTermsSchema = Type.Object(
  {
    businessChainQuery: Type.Optional(
      Type.String({
        description:
          'The search query for the desired business chain. The query must be the full name of the business, e.g. "KFC", "mercedes-benz".',
      }),
    ),
    regionQuery: Type.Optional(
      Type.String({
        description: 'The search query for the desired geo region, e.g. "Seattle", "United State".',
      }),
    ),
  },
  {
    ref: 'BusinessChainSearchTerms',
    description:
      'Search terms for Business Chain targeting options. At least one of the field should be populated.',
  },
)

export type BusinessChainSearchTerms = Static<typeof BusinessChainSearchTermsSchema>

export const BusinessChainTargetingOptionDetailsSchema = Type.Object(
  {
    businessChain: Type.Optional(
      Type.String({
        description:
          'Output only. The display name of the business chain, e.g. "KFC", "Chase Bank".',
        readOnly: true,
      }),
    ),
    geoRegion: Type.Optional(
      Type.String({
        description:
          'Output only. The display name of the geographic region, e.g. "Ontario, Canada".',
        readOnly: true,
      }),
    ),
    geoRegionType: Type.Optional(
      Type.Union(
        [
          Type.Literal('GEO_REGION_TYPE_UNKNOWN'),
          Type.Literal('GEO_REGION_TYPE_OTHER'),
          Type.Literal('GEO_REGION_TYPE_COUNTRY'),
          Type.Literal('GEO_REGION_TYPE_REGION'),
          Type.Literal('GEO_REGION_TYPE_TERRITORY'),
          Type.Literal('GEO_REGION_TYPE_PROVINCE'),
          Type.Literal('GEO_REGION_TYPE_STATE'),
          Type.Literal('GEO_REGION_TYPE_PREFECTURE'),
          Type.Literal('GEO_REGION_TYPE_GOVERNORATE'),
          Type.Literal('GEO_REGION_TYPE_CANTON'),
          Type.Literal('GEO_REGION_TYPE_UNION_TERRITORY'),
          Type.Literal('GEO_REGION_TYPE_AUTONOMOUS_COMMUNITY'),
          Type.Literal('GEO_REGION_TYPE_DMA_REGION'),
          Type.Literal('GEO_REGION_TYPE_METRO'),
          Type.Literal('GEO_REGION_TYPE_CONGRESSIONAL_DISTRICT'),
          Type.Literal('GEO_REGION_TYPE_COUNTY'),
          Type.Literal('GEO_REGION_TYPE_MUNICIPALITY'),
          Type.Literal('GEO_REGION_TYPE_CITY'),
          Type.Literal('GEO_REGION_TYPE_POSTAL_CODE'),
          Type.Literal('GEO_REGION_TYPE_DEPARTMENT'),
          Type.Literal('GEO_REGION_TYPE_AIRPORT'),
          Type.Literal('GEO_REGION_TYPE_TV_REGION'),
          Type.Literal('GEO_REGION_TYPE_OKRUG'),
          Type.Literal('GEO_REGION_TYPE_BOROUGH'),
          Type.Literal('GEO_REGION_TYPE_CITY_REGION'),
          Type.Literal('GEO_REGION_TYPE_ARRONDISSEMENT'),
          Type.Literal('GEO_REGION_TYPE_NEIGHBORHOOD'),
          Type.Literal('GEO_REGION_TYPE_UNIVERSITY'),
          Type.Literal('GEO_REGION_TYPE_DISTRICT'),
        ],
        { description: 'Output only. The type of the geographic region.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'BusinessChainTargetingOptionDetails',
    description:
      'Represents a targetable business chain within a geo region. This will be populated in the business_chain_details field when targeting_type is `TARGETING_TYPE_BUSINESS_CHAIN`.',
  },
)

export type BusinessChainTargetingOptionDetails = Static<
  typeof BusinessChainTargetingOptionDetailsSchema
>

export const PrismaConfigSchema = Type.Object(
  {
    prismaCpeCode: Type.Optional(PrismaCpeCodeSchema),
    prismaType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PRISMA_TYPE_UNSPECIFIED'),
          Type.Literal('PRISMA_TYPE_DISPLAY'),
          Type.Literal('PRISMA_TYPE_SEARCH'),
          Type.Literal('PRISMA_TYPE_VIDEO'),
          Type.Literal('PRISMA_TYPE_AUDIO'),
          Type.Literal('PRISMA_TYPE_SOCIAL'),
          Type.Literal('PRISMA_TYPE_FEE'),
        ],
        { description: 'Required. The Prisma type.' },
      ),
    ),
    supplier: Type.Optional(
      Type.String({ description: 'Required. The entity allocated this budget (DSP, site, etc.).' }),
    ),
  },
  { ref: 'PrismaConfig', description: 'Settings specific to the Mediaocean Prisma tool.' },
)

export type PrismaConfig = Static<typeof PrismaConfigSchema>

export const CampaignBudgetSchema = Type.Object(
  {
    budgetAmountMicros: Type.Optional(
      Type.String({
        description:
          'Required. The total amount the linked insertion order segments can budget. The amount is in micros. Must be greater than 0. For example, 500000000 represents 500 standard units of the currency.',
      }),
    ),
    budgetId: Type.Optional(
      Type.String({
        description:
          'The unique ID of the campaign budget. Assigned by the system. Do not set for new budgets. Must be included when updating or adding budgets to campaign_budgets. Otherwise, a new ID will be generated and assigned.',
      }),
    ),
    budgetUnit: Type.Optional(
      Type.Union(
        [
          Type.Literal('BUDGET_UNIT_UNSPECIFIED'),
          Type.Literal('BUDGET_UNIT_CURRENCY'),
          Type.Literal('BUDGET_UNIT_IMPRESSIONS'),
        ],
        {
          description:
            'Required. Immutable. Specifies whether the budget is measured in currency or impressions.',
        },
      ),
    ),
    dateRange: Type.Optional(DateRangeSchema),
    displayName: Type.Optional(
      Type.String({
        description:
          'Required. The display name of the budget. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      }),
    ),
    externalBudgetId: Type.Optional(
      Type.String({
        description:
          'Immutable. The ID identifying this budget to the external source. If this field is set and the invoice detail level of the corresponding billing profile is set to "Budget level PO", all impressions served against this budget will include this ID on the invoice. Must be unique under the campaign.',
      }),
    ),
    externalBudgetSource: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXTERNAL_BUDGET_SOURCE_UNSPECIFIED'),
          Type.Literal('EXTERNAL_BUDGET_SOURCE_NONE'),
          Type.Literal('EXTERNAL_BUDGET_SOURCE_MEDIA_OCEAN'),
        ],
        { description: 'Required. The external source of the budget.' },
      ),
    ),
    invoiceGroupingId: Type.Optional(
      Type.String({
        description:
          'Immutable. The ID used to group budgets to be included the same invoice. If this field is set and the invoice level of the corresponding billing profile is set to "Budget invoice grouping ID", all external_budget_id sharing the same invoice_grouping_id will be grouped in the same invoice.',
      }),
    ),
    prismaConfig: Type.Optional(PrismaConfigSchema),
  },
  {
    ref: 'CampaignBudget',
    description: 'Settings that control how the campaign budget is allocated.',
  },
)

export type CampaignBudget = Static<typeof CampaignBudgetSchema>

export const CampaignFlightSchema = Type.Object(
  {
    plannedDates: Type.Optional(DateRangeSchema),
    plannedSpendAmountMicros: Type.Optional(
      Type.String({
        description:
          'The amount the campaign is expected to spend for its given planned_dates. This will not limit serving, but will be used for tracking spend in the DV360 UI. The amount is in micros. Must be greater than or equal to 0. For example, 500000000 represents 500 standard units of the currency.',
      }),
    ),
  },
  {
    ref: 'CampaignFlight',
    description: 'Settings that track the planned spend and duration of a campaign.',
  },
)

export type CampaignFlight = Static<typeof CampaignFlightSchema>

export const PerformanceGoalSchema = Type.Object(
  {
    performanceGoalAmountMicros: Type.Optional(
      Type.String({
        description:
          "The goal amount, in micros of the advertiser's currency. Applicable when performance_goal_type is one of: * `PERFORMANCE_GOAL_TYPE_CPM` * `PERFORMANCE_GOAL_TYPE_CPC` * `PERFORMANCE_GOAL_TYPE_CPA` * `PERFORMANCE_GOAL_TYPE_CPIAVC` * `PERFORMANCE_GOAL_TYPE_VCPM` For example 1500000 represents 1.5 standard units of the currency.",
      }),
    ),
    performanceGoalPercentageMicros: Type.Optional(
      Type.String({
        description:
          'The decimal representation of the goal percentage in micros. Applicable when performance_goal_type is one of: * `PERFORMANCE_GOAL_TYPE_CTR` * `PERFORMANCE_GOAL_TYPE_VIEWABILITY` * `PERFORMANCE_GOAL_TYPE_CLICK_CVR` * `PERFORMANCE_GOAL_TYPE_IMPRESSION_CVR` * `PERFORMANCE_GOAL_TYPE_VTR` * `PERFORMANCE_GOAL_TYPE_AUDIO_COMPLETION_RATE` * `PERFORMANCE_GOAL_TYPE_VIDEO_COMPLETION_RATE` For example, 70000 represents 7% (decimal 0.07).',
      }),
    ),
    performanceGoalString: Type.Optional(
      Type.String({
        description:
          'A key performance indicator (KPI) string, which can be empty. Must be UTF-8 encoded with a length of no more than 100 characters. Applicable when performance_goal_type is set to `PERFORMANCE_GOAL_TYPE_OTHER`.',
      }),
    ),
    performanceGoalType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PERFORMANCE_GOAL_TYPE_UNSPECIFIED'),
          Type.Literal('PERFORMANCE_GOAL_TYPE_CPM'),
          Type.Literal('PERFORMANCE_GOAL_TYPE_CPC'),
          Type.Literal('PERFORMANCE_GOAL_TYPE_CPA'),
          Type.Literal('PERFORMANCE_GOAL_TYPE_CTR'),
          Type.Literal('PERFORMANCE_GOAL_TYPE_VIEWABILITY'),
          Type.Literal('PERFORMANCE_GOAL_TYPE_CPIAVC'),
          Type.Literal('PERFORMANCE_GOAL_TYPE_CPE'),
          Type.Literal('PERFORMANCE_GOAL_TYPE_CLICK_CVR'),
          Type.Literal('PERFORMANCE_GOAL_TYPE_IMPRESSION_CVR'),
          Type.Literal('PERFORMANCE_GOAL_TYPE_VCPM'),
          Type.Literal('PERFORMANCE_GOAL_TYPE_VTR'),
          Type.Literal('PERFORMANCE_GOAL_TYPE_AUDIO_COMPLETION_RATE'),
          Type.Literal('PERFORMANCE_GOAL_TYPE_VIDEO_COMPLETION_RATE'),
          Type.Literal('PERFORMANCE_GOAL_TYPE_OTHER'),
        ],
        { description: 'Required. The type of the performance goal.' },
      ),
    ),
  },
  {
    ref: 'PerformanceGoal',
    description: 'Settings that control the performance goal of a campaign or insertion order.',
  },
)

export type PerformanceGoal = Static<typeof PerformanceGoalSchema>

export const CampaignGoalSchema = Type.Object(
  {
    campaignGoalType: Type.Optional(
      Type.Union(
        [
          Type.Literal('CAMPAIGN_GOAL_TYPE_UNSPECIFIED'),
          Type.Literal('CAMPAIGN_GOAL_TYPE_APP_INSTALL'),
          Type.Literal('CAMPAIGN_GOAL_TYPE_BRAND_AWARENESS'),
          Type.Literal('CAMPAIGN_GOAL_TYPE_OFFLINE_ACTION'),
          Type.Literal('CAMPAIGN_GOAL_TYPE_ONLINE_ACTION'),
        ],
        { description: 'Required. The type of the campaign goal.' },
      ),
    ),
    performanceGoal: Type.Optional(PerformanceGoalSchema),
  },
  { ref: 'CampaignGoal', description: 'Settings that control the goal of a campaign.' },
)

export type CampaignGoal = Static<typeof CampaignGoalSchema>

export const CampaignSchema = Type.Object(
  {
    advertiserId: Type.Optional(
      Type.String({
        description: 'Output only. The unique ID of the advertiser the campaign belongs to.',
        readOnly: true,
      }),
    ),
    campaignBudgets: Type.Optional(
      Type.Array(CampaignBudgetSchema, {
        description:
          'The list of budgets available to this campaign. If this field is not set, the campaign uses an unlimited budget.',
      }),
    ),
    campaignFlight: Type.Optional(CampaignFlightSchema),
    campaignGoal: Type.Optional(CampaignGoalSchema),
    campaignId: Type.Optional(
      Type.String({
        description: 'Output only. The unique ID of the campaign. Assigned by the system.',
        readOnly: true,
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Required. The display name of the campaign. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      }),
    ),
    entityStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('ENTITY_STATUS_UNSPECIFIED'),
          Type.Literal('ENTITY_STATUS_ACTIVE'),
          Type.Literal('ENTITY_STATUS_ARCHIVED'),
          Type.Literal('ENTITY_STATUS_DRAFT'),
          Type.Literal('ENTITY_STATUS_PAUSED'),
          Type.Literal('ENTITY_STATUS_SCHEDULED_FOR_DELETION'),
        ],
        {
          description:
            'Required. Controls whether or not the insertion orders under this campaign can spend their budgets and bid on inventory. * Accepted values are `ENTITY_STATUS_ACTIVE`, `ENTITY_STATUS_ARCHIVED`, and `ENTITY_STATUS_PAUSED`. * For CreateCampaign method, `ENTITY_STATUS_ARCHIVED` is not allowed.',
        },
      ),
    ),
    frequencyCap: Type.Optional(FrequencyCapSchema),
    name: Type.Optional(
      Type.String({
        description: 'Output only. The resource name of the campaign.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description:
          'Output only. The timestamp when the campaign was last updated. Assigned by the system.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Campaign', description: 'A single campaign.' },
)

export type Campaign = Static<typeof CampaignSchema>

export const CarrierAndIspTargetingOptionDetailsSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description: 'Output only. The display name of the carrier or ISP.',
        readOnly: true,
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('CARRIER_AND_ISP_TYPE_UNSPECIFIED'),
          Type.Literal('CARRIER_AND_ISP_TYPE_ISP'),
          Type.Literal('CARRIER_AND_ISP_TYPE_CARRIER'),
        ],
        { description: "Output only. The type indicating if it's carrier or ISP.", readOnly: true },
      ),
    ),
  },
  {
    ref: 'CarrierAndIspTargetingOptionDetails',
    description:
      'Represents a targetable carrier or ISP. This will be populated in the carrier_and_isp_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_CARRIER_AND_ISP`.',
  },
)

export type CarrierAndIspTargetingOptionDetails = Static<
  typeof CarrierAndIspTargetingOptionDetailsSchema
>

export const CategoryTargetingOptionDetailsSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description: 'Output only. The display name of the category.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'CategoryTargetingOptionDetails',
    description:
      'Represents a targetable category. This will be populated in the category_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_CATEGORY`.',
  },
)

export type CategoryTargetingOptionDetails = Static<typeof CategoryTargetingOptionDetailsSchema>

export const ChannelSchema = Type.Object(
  {
    advertiserId: Type.Optional(
      Type.String({ description: 'The ID of the advertiser that owns the channel.' }),
    ),
    channelId: Type.Optional(
      Type.String({
        description: 'Output only. The unique ID of the channel. Assigned by the system.',
        readOnly: true,
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Required. The display name of the channel. Must be UTF-8 encoded with a maximum length of 240 bytes.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Output only. The resource name of the channel.',
        readOnly: true,
      }),
    ),
    negativelyTargetedLineItemCount: Type.Optional(
      Type.String({
        description:
          'Output only. Number of line items that are directly targeting this channel negatively.',
        readOnly: true,
      }),
    ),
    partnerId: Type.Optional(
      Type.String({ description: 'The ID of the partner that owns the channel.' }),
    ),
    positivelyTargetedLineItemCount: Type.Optional(
      Type.String({
        description:
          'Output only. Number of line items that are directly targeting this channel positively.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Channel',
    description: 'A single channel. Channels are custom groups of related websites and apps.',
  },
)

export type Channel = Static<typeof ChannelSchema>

export const CmTrackingAdSchema = Type.Object(
  {
    cmAdId: Type.Optional(
      Type.String({ description: 'The ad ID of the campaign manager 360 tracking Ad.' }),
    ),
    cmCreativeId: Type.Optional(
      Type.String({ description: 'The creative ID of the campaign manager 360 tracking Ad.' }),
    ),
    cmPlacementId: Type.Optional(
      Type.String({ description: 'The placement ID of the campaign manager 360 tracking Ad.' }),
    ),
  },
  { ref: 'CmTrackingAd', description: 'A Campaign Manager 360 tracking ad.' },
)

export type CmTrackingAd = Static<typeof CmTrackingAdSchema>

export const CombinedAudienceSchema = Type.Object(
  {
    combinedAudienceId: Type.Optional(
      Type.String({
        description: 'Output only. The unique ID of the combined audience. Assigned by the system.',
        readOnly: true,
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description: 'Output only. The display name of the combined audience. .',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Output only. The resource name of the combined audience.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'CombinedAudience', description: 'Describes a combined audience resource.' },
)

export type CombinedAudience = Static<typeof CombinedAudienceSchema>

export const ContactInfoSchema = Type.Object(
  {
    countryCode: Type.Optional(
      Type.String({
        description:
          'Country code of the member. Must also be set with the following fields: * hashed_first_name * hashed_last_name * zip_codes',
      }),
    ),
    hashedEmails: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of SHA256 hashed email of the member. Before hashing, remove all whitespace and make sure the string is all lowercase.',
      }),
    ),
    hashedFirstName: Type.Optional(
      Type.String({
        description:
          'SHA256 hashed first name of the member. Before hashing, remove all whitespace and make sure the string is all lowercase. Must also be set with the following fields: * country_code * hashed_last_name * zip_codes',
      }),
    ),
    hashedLastName: Type.Optional(
      Type.String({
        description:
          'SHA256 hashed last name of the member. Before hashing, remove all whitespace and make sure the string is all lowercase. Must also be set with the following fields: * country_code * hashed_first_name * zip_codes',
      }),
    ),
    hashedPhoneNumbers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of SHA256 hashed phone numbers of the member. Before hashing, all phone numbers must be formatted using the [E.164 format](//en.wikipedia.org/wiki/E.164) and include the country calling code.',
      }),
    ),
    zipCodes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of zip codes of the member. Must also be set with the following fields: * country_code * hashed_first_name * hashed_last_name',
      }),
    ),
  },
  {
    ref: 'ContactInfo',
    description: 'Contact information defining a Customer Match audience member.',
  },
)

export type ContactInfo = Static<typeof ContactInfoSchema>

export const ContactInfoListSchema = Type.Object(
  {
    contactInfos: Type.Optional(
      Type.Array(ContactInfoSchema, {
        description:
          "A list of ContactInfo objects defining Customer Match audience members. The size of members after splitting the contact_infos mustn't be greater than 500,000.",
      }),
    ),
  },
  {
    ref: 'ContactInfoList',
    description:
      'Wrapper message for a list of contact information defining Customer Match audience members.',
  },
)

export type ContactInfoList = Static<typeof ContactInfoListSchema>

export const ContentDurationTargetingOptionDetailsSchema = Type.Object(
  {
    contentDuration: Type.Optional(
      Type.Union(
        [
          Type.Literal('CONTENT_DURATION_UNSPECIFIED'),
          Type.Literal('CONTENT_DURATION_UNKNOWN'),
          Type.Literal('CONTENT_DURATION_0_TO_1_MIN'),
          Type.Literal('CONTENT_DURATION_1_TO_5_MIN'),
          Type.Literal('CONTENT_DURATION_5_TO_15_MIN'),
          Type.Literal('CONTENT_DURATION_15_TO_30_MIN'),
          Type.Literal('CONTENT_DURATION_30_TO_60_MIN'),
          Type.Literal('CONTENT_DURATION_OVER_60_MIN'),
        ],
        { description: 'Output only. The content duration.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'ContentDurationTargetingOptionDetails',
    description:
      'Represents a targetable content duration. This will be populated in the content_duration_details field when targeting_type is `TARGETING_TYPE_CONTENT_DURATION`.',
  },
)

export type ContentDurationTargetingOptionDetails = Static<
  typeof ContentDurationTargetingOptionDetailsSchema
>

export const ContentGenreTargetingOptionDetailsSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description: 'Output only. The display name of the content genre',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'ContentGenreTargetingOptionDetails',
    description:
      'Represents a targetable content genre. This will be populated in the content_genre_details field when targeting_type is `TARGETING_TYPE_CONTENT_GENRE`.',
  },
)

export type ContentGenreTargetingOptionDetails = Static<
  typeof ContentGenreTargetingOptionDetailsSchema
>

export const ContentInstreamPositionTargetingOptionDetailsSchema = Type.Object(
  {
    contentInstreamPosition: Type.Optional(
      Type.Union(
        [
          Type.Literal('CONTENT_INSTREAM_POSITION_UNSPECIFIED'),
          Type.Literal('CONTENT_INSTREAM_POSITION_PRE_ROLL'),
          Type.Literal('CONTENT_INSTREAM_POSITION_MID_ROLL'),
          Type.Literal('CONTENT_INSTREAM_POSITION_POST_ROLL'),
          Type.Literal('CONTENT_INSTREAM_POSITION_UNKNOWN'),
        ],
        { description: 'Output only. The content instream position.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'ContentInstreamPositionTargetingOptionDetails',
    description:
      'Represents a targetable content instream position, which could be used by video and audio ads. This will be populated in the content_instream_position_details field when targeting_type is `TARGETING_TYPE_CONTENT_INSTREAM_POSITION`.',
  },
)

export type ContentInstreamPositionTargetingOptionDetails = Static<
  typeof ContentInstreamPositionTargetingOptionDetailsSchema
>

export const ContentOutstreamPositionTargetingOptionDetailsSchema = Type.Object(
  {
    contentOutstreamPosition: Type.Optional(
      Type.Union(
        [
          Type.Literal('CONTENT_OUTSTREAM_POSITION_UNSPECIFIED'),
          Type.Literal('CONTENT_OUTSTREAM_POSITION_UNKNOWN'),
          Type.Literal('CONTENT_OUTSTREAM_POSITION_IN_ARTICLE'),
          Type.Literal('CONTENT_OUTSTREAM_POSITION_IN_BANNER'),
          Type.Literal('CONTENT_OUTSTREAM_POSITION_IN_FEED'),
          Type.Literal('CONTENT_OUTSTREAM_POSITION_INTERSTITIAL'),
        ],
        { description: 'Output only. The content outstream position.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'ContentOutstreamPositionTargetingOptionDetails',
    description:
      'Represents a targetable content outstream position, which could be used by display and video ads. This will be populated in the content_outstream_position_details field when targeting_type is `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION`.',
  },
)

export type ContentOutstreamPositionTargetingOptionDetails = Static<
  typeof ContentOutstreamPositionTargetingOptionDetailsSchema
>

export const ContentStreamTypeTargetingOptionDetailsSchema = Type.Object(
  {
    contentStreamType: Type.Optional(
      Type.Union(
        [
          Type.Literal('CONTENT_STREAM_TYPE_UNSPECIFIED'),
          Type.Literal('CONTENT_LIVE_STREAM'),
          Type.Literal('CONTENT_ON_DEMAND'),
        ],
        { description: 'Output only. The content stream type.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'ContentStreamTypeTargetingOptionDetails',
    description:
      'Represents a targetable content stream type. This will be populated in the content_stream_type_details field when targeting_type is `TARGETING_TYPE_CONTENT_STREAM_TYPE`.',
  },
)

export type ContentStreamTypeTargetingOptionDetails = Static<
  typeof ContentStreamTypeTargetingOptionDetailsSchema
>

export const CounterEventSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Required. The name of the counter event.' })),
    reportingName: Type.Optional(
      Type.String({
        description: 'Required. The name used to identify this counter event in reports.',
      }),
    ),
  },
  { ref: 'CounterEvent', description: 'Counter event of the creative.' },
)

export type CounterEvent = Static<typeof CounterEventSchema>

export const CreateAssetRequestSchema = Type.Object(
  {
    filename: Type.Optional(
      Type.String({
        description:
          'Required. The filename of the asset, including the file extension. The filename must be UTF-8 encoded with a maximum size of 240 bytes.',
      }),
    ),
  },
  { ref: 'CreateAssetRequest', description: 'A request message for CreateAsset.' },
)

export type CreateAssetRequest = Static<typeof CreateAssetRequestSchema>

export const CreateAssetResponseSchema = Type.Object(
  { asset: Type.Optional(AssetSchema) },
  { ref: 'CreateAssetResponse', description: 'A response message for CreateAsset.' },
)

export type CreateAssetResponse = Static<typeof CreateAssetResponseSchema>

export const IdFilterSchema = Type.Object(
  {
    adGroupAdIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'YouTube Ads to download by ID. All IDs must belong to the same Advertiser or Partner specified in CreateSdfDownloadTaskRequest.',
      }),
    ),
    adGroupIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'YouTube Ad Groups to download by ID. All IDs must belong to the same Advertiser or Partner specified in CreateSdfDownloadTaskRequest.',
      }),
    ),
    campaignIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Campaigns to download by ID. All IDs must belong to the same Advertiser or Partner specified in CreateSdfDownloadTaskRequest.',
      }),
    ),
    insertionOrderIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Insertion Orders to download by ID. All IDs must belong to the same Advertiser or Partner specified in CreateSdfDownloadTaskRequest.',
      }),
    ),
    lineItemIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Line Items to download by ID. All IDs must belong to the same Advertiser or Partner specified in CreateSdfDownloadTaskRequest.',
      }),
    ),
    mediaProductIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Media Products to download by ID. All IDs must belong to the same Advertiser or Partner specified in CreateSdfDownloadTaskRequest.',
      }),
    ),
  },
  { ref: 'IdFilter', description: 'A filtering option that filters entities by their entity IDs.' },
)

export type IdFilter = Static<typeof IdFilterSchema>

export const InventorySourceFilterSchema = Type.Object(
  {
    inventorySourceIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Inventory Sources to download by ID. All IDs must belong to the same Advertiser or Partner specified in CreateSdfDownloadTaskRequest. Leave empty to download all Inventory Sources for the selected Advertiser or Partner.',
      }),
    ),
  },
  {
    ref: 'InventorySourceFilter',
    description: 'A filtering option for filtering on Inventory Source entities.',
  },
)

export type InventorySourceFilter = Static<typeof InventorySourceFilterSchema>

export const ParentEntityFilterSchema = Type.Object(
  {
    fileType: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('FILE_TYPE_UNSPECIFIED'),
          Type.Literal('FILE_TYPE_CAMPAIGN'),
          Type.Literal('FILE_TYPE_MEDIA_PRODUCT'),
          Type.Literal('FILE_TYPE_INSERTION_ORDER'),
          Type.Literal('FILE_TYPE_LINE_ITEM'),
          Type.Literal('FILE_TYPE_AD_GROUP'),
          Type.Literal('FILE_TYPE_AD'),
        ]),
        { description: 'Required. File types that will be returned.' },
      ),
    ),
    filterIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The IDs of the specified filter type. This is used to filter entities to fetch. If filter type is not `FILTER_TYPE_NONE`, at least one ID must be specified.',
      }),
    ),
    filterType: Type.Optional(
      Type.Union(
        [
          Type.Literal('FILTER_TYPE_UNSPECIFIED'),
          Type.Literal('FILTER_TYPE_NONE'),
          Type.Literal('FILTER_TYPE_ADVERTISER_ID'),
          Type.Literal('FILTER_TYPE_CAMPAIGN_ID'),
          Type.Literal('FILTER_TYPE_MEDIA_PRODUCT_ID'),
          Type.Literal('FILTER_TYPE_INSERTION_ORDER_ID'),
          Type.Literal('FILTER_TYPE_LINE_ITEM_ID'),
        ],
        { description: 'Required. Filter type used to filter fetched entities.' },
      ),
    ),
  },
  {
    ref: 'ParentEntityFilter',
    description:
      'A filtering option that filters on selected file types belonging to a chosen set of filter entities.',
  },
)

export type ParentEntityFilter = Static<typeof ParentEntityFilterSchema>

export const CreateSdfDownloadTaskRequestSchema = Type.Object(
  {
    advertiserId: Type.Optional(
      Type.String({ description: 'The ID of the advertiser to download SDF for.' }),
    ),
    idFilter: Type.Optional(IdFilterSchema),
    inventorySourceFilter: Type.Optional(InventorySourceFilterSchema),
    parentEntityFilter: Type.Optional(ParentEntityFilterSchema),
    partnerId: Type.Optional(
      Type.String({ description: 'The ID of the partner to download SDF for.' }),
    ),
    version: Type.Optional(
      Type.Union(
        [
          Type.Literal('SDF_VERSION_UNSPECIFIED'),
          Type.Literal('SDF_VERSION_3_1'),
          Type.Literal('SDF_VERSION_4'),
          Type.Literal('SDF_VERSION_4_1'),
          Type.Literal('SDF_VERSION_4_2'),
          Type.Literal('SDF_VERSION_5'),
          Type.Literal('SDF_VERSION_5_1'),
          Type.Literal('SDF_VERSION_5_2'),
          Type.Literal('SDF_VERSION_5_3'),
          Type.Literal('SDF_VERSION_5_4'),
          Type.Literal('SDF_VERSION_5_5'),
        ],
        {
          description:
            'Required. The SDF version of the downloaded file. If set to `SDF_VERSION_UNSPECIFIED`, this will default to the version specified by the advertiser or partner identified by `root_id`. An advertiser inherits its SDF version from its partner unless configured otherwise.',
        },
      ),
    ),
  },
  {
    ref: 'CreateSdfDownloadTaskRequest',
    description: 'Request message for [SdfDownloadTaskService.CreateSdfDownloadTask].',
  },
)

export type CreateSdfDownloadTaskRequest = Static<typeof CreateSdfDownloadTaskRequestSchema>

export const ExitEventSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The name of the click tag of the exit event. The name must be unique within one creative. Leave it empty or unset for creatives containing image assets only.',
      }),
    ),
    reportingName: Type.Optional(
      Type.String({
        description:
          'The name used to identify this event in reports. Leave it empty or unset for creatives containing image assets only.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXIT_EVENT_TYPE_UNSPECIFIED'),
          Type.Literal('EXIT_EVENT_TYPE_DEFAULT'),
          Type.Literal('EXIT_EVENT_TYPE_BACKUP'),
        ],
        { description: 'Required. The type of the exit event.' },
      ),
    ),
    url: Type.Optional(
      Type.String({
        description:
          'Required. The click through URL of the exit event. This is required when type is: * `EXIT_EVENT_TYPE_DEFAULT` * `EXIT_EVENT_TYPE_BACKUP`',
      }),
    ),
  },
  { ref: 'ExitEvent', description: 'Exit event of the creative.' },
)

export type ExitEvent = Static<typeof ExitEventSchema>

export const ObaIconSchema = Type.Object(
  {
    clickTrackingUrl: Type.Optional(
      Type.String({
        description:
          'Required. The click tracking URL of the OBA icon. Only URLs of the following domains are allowed: * https://info.evidon.com * https://l.betrad.com',
      }),
    ),
    dimensions: Type.Optional(DimensionsSchema),
    landingPageUrl: Type.Optional(
      Type.String({
        description:
          'Required. The landing page URL of the OBA icon. Only URLs of the following domains are allowed: * https://info.evidon.com * https://l.betrad.com',
      }),
    ),
    position: Type.Optional(
      Type.Union(
        [
          Type.Literal('OBA_ICON_POSITION_UNSPECIFIED'),
          Type.Literal('OBA_ICON_POSITION_UPPER_RIGHT'),
          Type.Literal('OBA_ICON_POSITION_UPPER_LEFT'),
          Type.Literal('OBA_ICON_POSITION_LOWER_RIGHT'),
          Type.Literal('OBA_ICON_POSITION_LOWER_LEFT'),
        ],
        { description: 'The position of the OBA icon on the creative.' },
      ),
    ),
    program: Type.Optional(
      Type.String({ description: 'The program of the OBA icon. For example: “AdChoices”.' }),
    ),
    resourceMimeType: Type.Optional(
      Type.String({ description: 'The MIME type of the OBA icon resource.' }),
    ),
    resourceUrl: Type.Optional(Type.String({ description: 'The URL of the OBA icon resource.' })),
    viewTrackingUrl: Type.Optional(
      Type.String({
        description:
          'Required. The view tracking URL of the OBA icon. Only URLs of the following domains are allowed: * https://info.evidon.com * https://l.betrad.com',
      }),
    ),
  },
  { ref: 'ObaIcon', description: 'OBA Icon for a Creative' },
)

export type ObaIcon = Static<typeof ObaIconSchema>

export const ExchangeReviewStatusSchema = Type.Object(
  {
    exchange: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCHANGE_UNSPECIFIED'),
          Type.Literal('EXCHANGE_GOOGLE_AD_MANAGER'),
          Type.Literal('EXCHANGE_APPNEXUS'),
          Type.Literal('EXCHANGE_BRIGHTROLL'),
          Type.Literal('EXCHANGE_ADFORM'),
          Type.Literal('EXCHANGE_ADMETA'),
          Type.Literal('EXCHANGE_ADMIXER'),
          Type.Literal('EXCHANGE_ADSMOGO'),
          Type.Literal('EXCHANGE_ADSWIZZ'),
          Type.Literal('EXCHANGE_BIDSWITCH'),
          Type.Literal('EXCHANGE_BRIGHTROLL_DISPLAY'),
          Type.Literal('EXCHANGE_CADREON'),
          Type.Literal('EXCHANGE_DAILYMOTION'),
          Type.Literal('EXCHANGE_FIVE'),
          Type.Literal('EXCHANGE_FLUCT'),
          Type.Literal('EXCHANGE_FREEWHEEL'),
          Type.Literal('EXCHANGE_GENIEE'),
          Type.Literal('EXCHANGE_GUMGUM'),
          Type.Literal('EXCHANGE_IMOBILE'),
          Type.Literal('EXCHANGE_IBILLBOARD'),
          Type.Literal('EXCHANGE_IMPROVE_DIGITAL'),
          Type.Literal('EXCHANGE_INDEX'),
          Type.Literal('EXCHANGE_KARGO'),
          Type.Literal('EXCHANGE_MICROAD'),
          Type.Literal('EXCHANGE_MOPUB'),
          Type.Literal('EXCHANGE_NEND'),
          Type.Literal('EXCHANGE_ONE_BY_AOL_DISPLAY'),
          Type.Literal('EXCHANGE_ONE_BY_AOL_MOBILE'),
          Type.Literal('EXCHANGE_ONE_BY_AOL_VIDEO'),
          Type.Literal('EXCHANGE_OOYALA'),
          Type.Literal('EXCHANGE_OPENX'),
          Type.Literal('EXCHANGE_PERMODO'),
          Type.Literal('EXCHANGE_PLATFORMONE'),
          Type.Literal('EXCHANGE_PLATFORMID'),
          Type.Literal('EXCHANGE_PUBMATIC'),
          Type.Literal('EXCHANGE_PULSEPOINT'),
          Type.Literal('EXCHANGE_REVENUEMAX'),
          Type.Literal('EXCHANGE_RUBICON'),
          Type.Literal('EXCHANGE_SMARTCLIP'),
          Type.Literal('EXCHANGE_SMARTRTB'),
          Type.Literal('EXCHANGE_SMARTSTREAMTV'),
          Type.Literal('EXCHANGE_SOVRN'),
          Type.Literal('EXCHANGE_SPOTXCHANGE'),
          Type.Literal('EXCHANGE_STROER'),
          Type.Literal('EXCHANGE_TEADSTV'),
          Type.Literal('EXCHANGE_TELARIA'),
          Type.Literal('EXCHANGE_TVN'),
          Type.Literal('EXCHANGE_UNITED'),
          Type.Literal('EXCHANGE_YIELDLAB'),
          Type.Literal('EXCHANGE_YIELDMO'),
          Type.Literal('EXCHANGE_UNRULYX'),
          Type.Literal('EXCHANGE_OPEN8'),
          Type.Literal('EXCHANGE_TRITON'),
          Type.Literal('EXCHANGE_TRIPLELIFT'),
          Type.Literal('EXCHANGE_TABOOLA'),
          Type.Literal('EXCHANGE_INMOBI'),
          Type.Literal('EXCHANGE_SMAATO'),
          Type.Literal('EXCHANGE_AJA'),
          Type.Literal('EXCHANGE_SUPERSHIP'),
          Type.Literal('EXCHANGE_NEXSTAR_DIGITAL'),
          Type.Literal('EXCHANGE_WAZE'),
          Type.Literal('EXCHANGE_SOUNDCAST'),
          Type.Literal('EXCHANGE_SHARETHROUGH'),
          Type.Literal('EXCHANGE_FYBER'),
          Type.Literal('EXCHANGE_RED_FOR_PUBLISHERS'),
          Type.Literal('EXCHANGE_MEDIANET'),
          Type.Literal('EXCHANGE_TAPJOY'),
          Type.Literal('EXCHANGE_VISTAR'),
          Type.Literal('EXCHANGE_DAX'),
          Type.Literal('EXCHANGE_JCD'),
          Type.Literal('EXCHANGE_PLACE_EXCHANGE'),
          Type.Literal('EXCHANGE_APPLOVIN'),
          Type.Literal('EXCHANGE_CONNATIX'),
          Type.Literal('EXCHANGE_RESET_DIGITAL'),
          Type.Literal('EXCHANGE_HIVESTACK'),
        ],
        { description: 'The exchange reviewing the creative.' },
      ),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('REVIEW_STATUS_UNSPECIFIED'),
          Type.Literal('REVIEW_STATUS_APPROVED'),
          Type.Literal('REVIEW_STATUS_REJECTED'),
          Type.Literal('REVIEW_STATUS_PENDING'),
        ],
        { description: 'Status of the exchange review.' },
      ),
    ),
  },
  { ref: 'ExchangeReviewStatus', description: 'Exchange review status for the creative.' },
)

export type ExchangeReviewStatus = Static<typeof ExchangeReviewStatusSchema>

export const PublisherReviewStatusSchema = Type.Object(
  {
    publisherName: Type.Optional(
      Type.String({ description: 'The publisher reviewing the creative.' }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('REVIEW_STATUS_UNSPECIFIED'),
          Type.Literal('REVIEW_STATUS_APPROVED'),
          Type.Literal('REVIEW_STATUS_REJECTED'),
          Type.Literal('REVIEW_STATUS_PENDING'),
        ],
        { description: 'Status of the publisher review.' },
      ),
    ),
  },
  { ref: 'PublisherReviewStatus', description: 'Publisher review status for the creative.' },
)

export type PublisherReviewStatus = Static<typeof PublisherReviewStatusSchema>

export const ReviewStatusInfoSchema = Type.Object(
  {
    approvalStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('APPROVAL_STATUS_UNSPECIFIED'),
          Type.Literal('APPROVAL_STATUS_PENDING_NOT_SERVABLE'),
          Type.Literal('APPROVAL_STATUS_PENDING_SERVABLE'),
          Type.Literal('APPROVAL_STATUS_APPROVED_SERVABLE'),
          Type.Literal('APPROVAL_STATUS_REJECTED_NOT_SERVABLE'),
        ],
        {
          description:
            'Represents the basic approval needed for a creative to begin serving. Summary of creative_and_landing_page_review_status and content_and_policy_review_status.',
        },
      ),
    ),
    contentAndPolicyReviewStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('REVIEW_STATUS_UNSPECIFIED'),
          Type.Literal('REVIEW_STATUS_APPROVED'),
          Type.Literal('REVIEW_STATUS_REJECTED'),
          Type.Literal('REVIEW_STATUS_PENDING'),
        ],
        { description: 'Content and policy review status for the creative.' },
      ),
    ),
    creativeAndLandingPageReviewStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('REVIEW_STATUS_UNSPECIFIED'),
          Type.Literal('REVIEW_STATUS_APPROVED'),
          Type.Literal('REVIEW_STATUS_REJECTED'),
          Type.Literal('REVIEW_STATUS_PENDING'),
        ],
        { description: 'Creative and landing page review status for the creative.' },
      ),
    ),
    exchangeReviewStatuses: Type.Optional(
      Type.Array(ExchangeReviewStatusSchema, {
        description: 'Exchange review statuses for the creative.',
      }),
    ),
    publisherReviewStatuses: Type.Optional(
      Type.Array(PublisherReviewStatusSchema, {
        description: 'Publisher review statuses for the creative.',
      }),
    ),
  },
  { ref: 'ReviewStatusInfo', description: 'Review statuses for the creative.' },
)

export type ReviewStatusInfo = Static<typeof ReviewStatusInfoSchema>

export const ThirdPartyUrlSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('THIRD_PARTY_URL_TYPE_UNSPECIFIED'),
          Type.Literal('THIRD_PARTY_URL_TYPE_IMPRESSION'),
          Type.Literal('THIRD_PARTY_URL_TYPE_CLICK_TRACKING'),
          Type.Literal('THIRD_PARTY_URL_TYPE_AUDIO_VIDEO_START'),
          Type.Literal('THIRD_PARTY_URL_TYPE_AUDIO_VIDEO_FIRST_QUARTILE'),
          Type.Literal('THIRD_PARTY_URL_TYPE_AUDIO_VIDEO_MIDPOINT'),
          Type.Literal('THIRD_PARTY_URL_TYPE_AUDIO_VIDEO_THIRD_QUARTILE'),
          Type.Literal('THIRD_PARTY_URL_TYPE_AUDIO_VIDEO_COMPLETE'),
          Type.Literal('THIRD_PARTY_URL_TYPE_AUDIO_VIDEO_MUTE'),
          Type.Literal('THIRD_PARTY_URL_TYPE_AUDIO_VIDEO_PAUSE'),
          Type.Literal('THIRD_PARTY_URL_TYPE_AUDIO_VIDEO_REWIND'),
          Type.Literal('THIRD_PARTY_URL_TYPE_AUDIO_VIDEO_FULLSCREEN'),
          Type.Literal('THIRD_PARTY_URL_TYPE_AUDIO_VIDEO_STOP'),
          Type.Literal('THIRD_PARTY_URL_TYPE_AUDIO_VIDEO_CUSTOM'),
          Type.Literal('THIRD_PARTY_URL_TYPE_AUDIO_VIDEO_SKIP'),
          Type.Literal('THIRD_PARTY_URL_TYPE_AUDIO_VIDEO_PROGRESS'),
        ],
        { description: 'The type of interaction needs to be tracked by the tracking URL' },
      ),
    ),
    url: Type.Optional(
      Type.String({
        description:
          'Tracking URL used to track the interaction. Provide a URL with optional path or query string, beginning with `https:`. For example, https://www.example.com/path',
      }),
    ),
  },
  {
    ref: 'ThirdPartyUrl',
    description:
      'Tracking URLs from third parties to track interactions with an audio or a video creative.',
  },
)

export type ThirdPartyUrl = Static<typeof ThirdPartyUrlSchema>

export const TimerEventSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Required. The name of the timer event.' })),
    reportingName: Type.Optional(
      Type.String({
        description: 'Required. The name used to identify this timer event in reports.',
      }),
    ),
  },
  { ref: 'TimerEvent', description: 'Timer event of the creative.' },
)

export type TimerEvent = Static<typeof TimerEventSchema>

export const TranscodeSchema = Type.Object(
  {
    audioBitRateKbps: Type.Optional(
      Type.String({
        description:
          'The bit rate for the audio stream of the transcoded video, or the bit rate for the transcoded audio, in kilobits per second.',
      }),
    ),
    audioSampleRateHz: Type.Optional(
      Type.String({
        description:
          'The sample rate for the audio stream of the transcoded video, or the sample rate for the transcoded audio, in hertz.',
      }),
    ),
    bitRateKbps: Type.Optional(
      Type.String({
        description: 'The transcoding bit rate of the transcoded video, in kilobits per second.',
      }),
    ),
    dimensions: Type.Optional(DimensionsSchema),
    fileSizeBytes: Type.Optional(
      Type.String({ description: 'The size of the transcoded file, in bytes.' }),
    ),
    frameRate: Type.Optional(
      Type.Number({ description: 'The frame rate of the transcoded video, in frames per second.' }),
    ),
    mimeType: Type.Optional(Type.String({ description: 'The MIME type of the transcoded file.' })),
    name: Type.Optional(Type.String({ description: 'The name of the transcoded file.' })),
    transcoded: Type.Optional(
      Type.Boolean({ description: 'Indicates if the transcoding was successful.' }),
    ),
  },
  {
    ref: 'Transcode',
    description: 'Represents information about the transcoded audio or video file.',
  },
)

export type Transcode = Static<typeof TranscodeSchema>

export const UniversalAdIdSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The unique creative identifier.' })),
    registry: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNIVERSAL_AD_REGISTRY_UNSPECIFIED'),
          Type.Literal('UNIVERSAL_AD_REGISTRY_OTHER'),
          Type.Literal('UNIVERSAL_AD_REGISTRY_AD_ID'),
          Type.Literal('UNIVERSAL_AD_REGISTRY_CLEARCAST'),
          Type.Literal('UNIVERSAL_AD_REGISTRY_DV360'),
          Type.Literal('UNIVERSAL_AD_REGISTRY_CM'),
        ],
        { description: 'The registry provides unique creative identifiers.' },
      ),
    ),
  },
  {
    ref: 'UniversalAdId',
    description:
      'A creative identifier provided by a registry that is unique across all platforms. This is part of the VAST 4.0 standard.',
  },
)

export type UniversalAdId = Static<typeof UniversalAdIdSchema>

export const CreativeSchema = Type.Object(
  {
    additionalDimensions: Type.Optional(
      Type.Array(DimensionsSchema, {
        description:
          'Additional dimensions. Applicable when creative_type is one of: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE` * `CREATIVE_TYPE_NATIVE` * `CREATIVE_TYPE_NATIVE_SITE_SQUARE` * `CREATIVE_TYPE_LIGHTBOX` * `CREATIVE_TYPE_PUBLISHER_HOSTED` If this field is specified, width_pixels and height_pixels are both required and must be greater than or equal to 0.',
      }),
    ),
    advertiserId: Type.Optional(
      Type.String({
        description: 'Output only. The unique ID of the advertiser the creative belongs to.',
        readOnly: true,
      }),
    ),
    appendedTag: Type.Optional(
      Type.String({
        description: 'Third-party HTML tracking tag to be appended to the creative tag.',
      }),
    ),
    assets: Type.Optional(
      Type.Array(AssetAssociationSchema, {
        description: 'Required. Assets associated to this creative.',
      }),
    ),
    cmPlacementId: Type.Optional(
      Type.String({
        description:
          'Output only. The unique ID of the Campaign Manager 360 placement associated with the creative. This field is only applicable for creatives that are synced from Campaign Manager.',
        readOnly: true,
      }),
    ),
    cmTrackingAd: Type.Optional(CmTrackingAdSchema),
    companionCreativeIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "The IDs of companion creatives for a video creative. You can assign existing display creatives (with image or HTML5 assets) to serve surrounding the publisher's video player. Companions display around the video player while the video is playing and remain after the video has completed. Creatives contain additional dimensions can not be companion creatives. This field is only supported for following creative_type: * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_VIDEO`",
      }),
    ),
    counterEvents: Type.Optional(
      Type.Array(CounterEventSchema, {
        description:
          'Counter events for a rich media creative. Counters track the number of times that a user interacts with any part of a rich media creative in a specified way (mouse-overs, mouse-outs, clicks, taps, data loading, keyboard entries, etc.). Any event that can be captured in the creative can be recorded as a counter. Leave it empty or unset for creatives containing image assets only.',
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description:
          'Output only. The timestamp when the creative was created. Assigned by the system.',
        readOnly: true,
      }),
    ),
    creativeAttributes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('CREATIVE_ATTRIBUTE_UNSPECIFIED'),
          Type.Literal('CREATIVE_ATTRIBUTE_VAST'),
          Type.Literal('CREATIVE_ATTRIBUTE_VPAID_LINEAR'),
          Type.Literal('CREATIVE_ATTRIBUTE_VPAID_NON_LINEAR'),
        ]),
        {
          description:
            'Output only. A list of attributes of the creative that is generated by the system.',
          readOnly: true,
        },
      ),
    ),
    creativeId: Type.Optional(
      Type.String({
        description: 'Output only. The unique ID of the creative. Assigned by the system.',
        readOnly: true,
      }),
    ),
    creativeType: Type.Optional(
      Type.Union(
        [
          Type.Literal('CREATIVE_TYPE_UNSPECIFIED'),
          Type.Literal('CREATIVE_TYPE_STANDARD'),
          Type.Literal('CREATIVE_TYPE_EXPANDABLE'),
          Type.Literal('CREATIVE_TYPE_VIDEO'),
          Type.Literal('CREATIVE_TYPE_NATIVE'),
          Type.Literal('CREATIVE_TYPE_TEMPLATED_APP_INSTALL'),
          Type.Literal('CREATIVE_TYPE_NATIVE_SITE_SQUARE'),
          Type.Literal('CREATIVE_TYPE_TEMPLATED_APP_INSTALL_INTERSTITIAL'),
          Type.Literal('CREATIVE_TYPE_LIGHTBOX'),
          Type.Literal('CREATIVE_TYPE_NATIVE_APP_INSTALL'),
          Type.Literal('CREATIVE_TYPE_NATIVE_APP_INSTALL_SQUARE'),
          Type.Literal('CREATIVE_TYPE_AUDIO'),
          Type.Literal('CREATIVE_TYPE_PUBLISHER_HOSTED'),
          Type.Literal('CREATIVE_TYPE_NATIVE_VIDEO'),
          Type.Literal('CREATIVE_TYPE_TEMPLATED_APP_INSTALL_VIDEO'),
        ],
        { description: 'Required. Immutable. The type of the creative.' },
      ),
    ),
    dimensions: Type.Optional(DimensionsSchema),
    displayName: Type.Optional(
      Type.String({
        description:
          'Required. The display name of the creative. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      }),
    ),
    dynamic: Type.Optional(
      Type.Boolean({
        description: 'Output only. Indicates whether the creative is dynamic.',
        readOnly: true,
      }),
    ),
    entityStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('ENTITY_STATUS_UNSPECIFIED'),
          Type.Literal('ENTITY_STATUS_ACTIVE'),
          Type.Literal('ENTITY_STATUS_ARCHIVED'),
          Type.Literal('ENTITY_STATUS_DRAFT'),
          Type.Literal('ENTITY_STATUS_PAUSED'),
          Type.Literal('ENTITY_STATUS_SCHEDULED_FOR_DELETION'),
        ],
        {
          description:
            'Required. Controls whether or not the creative can serve. Accepted values are: * `ENTITY_STATUS_ACTIVE` * `ENTITY_STATUS_ARCHIVED` * `ENTITY_STATUS_PAUSED`',
        },
      ),
    ),
    exitEvents: Type.Optional(
      Type.Array(ExitEventSchema, {
        description:
          'Required. Exit events for this creative. An exit (also known as a click tag) is any area in your creative that someone can click or tap to open an advertiser\'s landing page. Every creative must include at least one exit. You can add an exit to your creative in any of the following ways: * Use Google Web Designer\'s tap area. * Define a JavaScript variable called "clickTag". * Use the Enabler (Enabler.exit()) to track exits in rich media formats.',
      }),
    ),
    expandOnHover: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Indicates the creative will automatically expand on hover. Optional and only valid for third-party expandable creatives. Third-party expandable creatives are creatives with following hosting source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_EXPANDABLE`',
      }),
    ),
    expandingDirection: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXPANDING_DIRECTION_UNSPECIFIED'),
          Type.Literal('EXPANDING_DIRECTION_NONE'),
          Type.Literal('EXPANDING_DIRECTION_UP'),
          Type.Literal('EXPANDING_DIRECTION_DOWN'),
          Type.Literal('EXPANDING_DIRECTION_LEFT'),
          Type.Literal('EXPANDING_DIRECTION_RIGHT'),
          Type.Literal('EXPANDING_DIRECTION_UP_AND_LEFT'),
          Type.Literal('EXPANDING_DIRECTION_UP_AND_RIGHT'),
          Type.Literal('EXPANDING_DIRECTION_DOWN_AND_LEFT'),
          Type.Literal('EXPANDING_DIRECTION_DOWN_AND_RIGHT'),
          Type.Literal('EXPANDING_DIRECTION_UP_OR_DOWN'),
          Type.Literal('EXPANDING_DIRECTION_LEFT_OR_RIGHT'),
          Type.Literal('EXPANDING_DIRECTION_ANY_DIAGONAL'),
        ],
        {
          description:
            'Optional. Specifies the expanding direction of the creative. Required and only valid for third-party expandable creatives. Third-party expandable creatives are creatives with following hosting source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_EXPANDABLE`',
        },
      ),
    ),
    hostingSource: Type.Optional(
      Type.Union(
        [
          Type.Literal('HOSTING_SOURCE_UNSPECIFIED'),
          Type.Literal('HOSTING_SOURCE_CM'),
          Type.Literal('HOSTING_SOURCE_THIRD_PARTY'),
          Type.Literal('HOSTING_SOURCE_HOSTED'),
          Type.Literal('HOSTING_SOURCE_RICH_MEDIA'),
        ],
        { description: 'Required. Indicates where the creative is hosted.' },
      ),
    ),
    html5Video: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Indicates the third-party VAST tag creative requires HTML5 Video support. Output only and only valid for third-party VAST tag creatives. Third-party VAST tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_VIDEO`',
        readOnly: true,
      }),
    ),
    iasCampaignMonitoring: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether Integral Ad Science (IAS) campaign monitoring is enabled. To enable this for the creative, make sure the Advertiser.creative_config.ias_client_id has been set to your IAS client ID.',
      }),
    ),
    integrationCode: Type.Optional(
      Type.String({
        description:
          'ID information used to link this creative to an external system. Must be UTF-8 encoded with a length of no more than 10,000 characters.',
      }),
    ),
    jsTrackerUrl: Type.Optional(
      Type.String({
        description:
          'JavaScript measurement URL from supported third-party verification providers (ComScore, DoubleVerify, IAS, Moat). HTML script tags are not supported. This field is only writeable in following creative_type: * `CREATIVE_TYPE_NATIVE` * `CREATIVE_TYPE_NATIVE_SITE_SQUARE` * `CREATIVE_TYPE_NATIVE_VIDEO`',
      }),
    ),
    lineItemIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Output only. The IDs of the line items this creative is associated with. To associate a creative to a line item, use LineItem.creative_ids instead.',
        readOnly: true,
      }),
    ),
    mediaDuration: Type.Optional(
      Type.String({
        description:
          'Output only. Media duration of the creative. Applicable when creative_type is one of: * `CREATIVE_TYPE_VIDEO` * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_NATIVE_VIDEO` * `CREATIVE_TYPE_PUBLISHER_HOSTED`',
        readOnly: true,
      }),
    ),
    mp3Audio: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Indicates the third-party audio creative supports MP3. Output only and only valid for third-party audio creatives. Third-party audio creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_AUDIO`',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Output only. The resource name of the creative.',
        readOnly: true,
      }),
    ),
    notes: Type.Optional(
      Type.String({
        description:
          'User notes for this creative. Must be UTF-8 encoded with a length of no more than 20,000 characters.',
      }),
    ),
    obaIcon: Type.Optional(ObaIconSchema),
    oggAudio: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Indicates the third-party audio creative supports OGG. Output only and only valid for third-party audio creatives. Third-party audio creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_AUDIO`',
        readOnly: true,
      }),
    ),
    progressOffset: Type.Optional(AudioVideoOffsetSchema),
    requireHtml5: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Indicates that the creative relies on HTML5 to render properly. Optional and only valid for third-party tag creatives. Third-party tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE`',
      }),
    ),
    requireMraid: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Indicates that the creative requires MRAID (Mobile Rich Media Ad Interface Definitions system). Set this if the creative relies on mobile gestures for interactivity, such as swiping or tapping. Optional and only valid for third-party tag creatives. Third-party tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE`',
      }),
    ),
    requirePingForAttribution: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Indicates that the creative will wait for a return ping for attribution. Only valid when using a Campaign Manager 360 tracking ad with a third-party ad server parameter and the ${DC_DBM_TOKEN} macro. Optional and only valid for third-party tag creatives or third-party VAST tag creatives. Third-party tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE` Third-party VAST tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_VIDEO`',
      }),
    ),
    reviewStatus: Type.Optional(ReviewStatusInfoSchema),
    skipOffset: Type.Optional(AudioVideoOffsetSchema),
    skippable: Type.Optional(
      Type.Boolean({
        description:
          'Whether the user can choose to skip a video creative. This field is only supported for the following creative_type: * `CREATIVE_TYPE_VIDEO`',
      }),
    ),
    thirdPartyTag: Type.Optional(
      Type.String({
        description:
          'Optional. The original third-party tag used for the creative. Required and only valid for third-party tag creatives. Third-party tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE`',
      }),
    ),
    thirdPartyUrls: Type.Optional(
      Type.Array(ThirdPartyUrlSchema, {
        description:
          'Tracking URLs from third parties to track interactions with a video creative. This field is only supported for the following creative_type: * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_VIDEO` * `CREATIVE_TYPE_NATIVE_VIDEO`',
      }),
    ),
    timerEvents: Type.Optional(
      Type.Array(TimerEventSchema, {
        description:
          'Timer custom events for a rich media creative. Timers track the time during which a user views and interacts with a specified part of a rich media creative. A creative can have multiple timer events, each timed independently. Leave it empty or unset for creatives containing image assets only.',
      }),
    ),
    trackerUrls: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Tracking URLs for analytics providers or third-party ad technology vendors. The URLs must start with https (except on inventory that doesn't require SSL compliance). If using macros in your URL, use only macros supported by Display & Video 360. Standard URLs only, no IMG or SCRIPT tags. This field is only writeable in following creative_type: * `CREATIVE_TYPE_NATIVE` * `CREATIVE_TYPE_NATIVE_SITE_SQUARE` * `CREATIVE_TYPE_NATIVE_VIDEO`",
      }),
    ),
    transcodes: Type.Optional(
      Type.Array(TranscodeSchema, {
        description:
          "Output only. Audio/Video transcodes. Display & Video 360 transcodes the main asset into a number of alternative versions that use different file formats or have different properties (resolution, audio bit rate, and video bit rate), each designed for specific video players or bandwidths. These transcodes give a publisher's system more options to choose from for each impression on your video and ensures that the appropriate file serves based on the viewer’s connection and screen size. This field is only supported in following creative_type: * `CREATIVE_TYPE_VIDEO` * `CREATIVE_TYPE_NATIVE_VIDEO` * `CREATIVE_TYPE_AUDIO`",
        readOnly: true,
      }),
    ),
    universalAdId: Type.Optional(UniversalAdIdSchema),
    updateTime: Type.Optional(
      Type.String({
        description:
          'Output only. The timestamp when the creative was last updated, either by the user or system (e.g. creative review). Assigned by the system.',
        readOnly: true,
      }),
    ),
    vastTagUrl: Type.Optional(
      Type.String({
        description:
          'Optional. The URL of the VAST tag for a third-party VAST tag creative. Required and only valid for third-party VAST tag creatives. Third-party VAST tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_VIDEO`',
      }),
    ),
    vpaid: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Indicates the third-party VAST tag creative requires VPAID (Digital Video Player-Ad Interface). Output only and only valid for third-party VAST tag creatives. Third-party VAST tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_VIDEO`',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Creative', description: 'A single Creative.' },
)

export type Creative = Static<typeof CreativeSchema>

export const InventorySourceDisplayCreativeConfigSchema = Type.Object(
  { creativeSize: Type.Optional(DimensionsSchema) },
  {
    ref: 'InventorySourceDisplayCreativeConfig',
    description: 'The configuration for display creatives.',
  },
)

export type InventorySourceDisplayCreativeConfig = Static<
  typeof InventorySourceDisplayCreativeConfigSchema
>

export const InventorySourceVideoCreativeConfigSchema = Type.Object(
  {
    duration: Type.Optional(
      Type.String({
        description:
          'The duration requirements for the video creatives that can be assigned to the inventory source.',
      }),
    ),
  },
  {
    ref: 'InventorySourceVideoCreativeConfig',
    description: 'The configuration for video creatives.',
  },
)

export type InventorySourceVideoCreativeConfig = Static<
  typeof InventorySourceVideoCreativeConfigSchema
>

export const CreativeConfigSchema = Type.Object(
  {
    creativeType: Type.Optional(
      Type.Union(
        [
          Type.Literal('CREATIVE_TYPE_UNSPECIFIED'),
          Type.Literal('CREATIVE_TYPE_STANDARD'),
          Type.Literal('CREATIVE_TYPE_EXPANDABLE'),
          Type.Literal('CREATIVE_TYPE_VIDEO'),
          Type.Literal('CREATIVE_TYPE_NATIVE'),
          Type.Literal('CREATIVE_TYPE_TEMPLATED_APP_INSTALL'),
          Type.Literal('CREATIVE_TYPE_NATIVE_SITE_SQUARE'),
          Type.Literal('CREATIVE_TYPE_TEMPLATED_APP_INSTALL_INTERSTITIAL'),
          Type.Literal('CREATIVE_TYPE_LIGHTBOX'),
          Type.Literal('CREATIVE_TYPE_NATIVE_APP_INSTALL'),
          Type.Literal('CREATIVE_TYPE_NATIVE_APP_INSTALL_SQUARE'),
          Type.Literal('CREATIVE_TYPE_AUDIO'),
          Type.Literal('CREATIVE_TYPE_PUBLISHER_HOSTED'),
          Type.Literal('CREATIVE_TYPE_NATIVE_VIDEO'),
          Type.Literal('CREATIVE_TYPE_TEMPLATED_APP_INSTALL_VIDEO'),
        ],
        {
          description:
            'The type of creative that can be assigned to the inventory source. Only the following types are supported: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_VIDEO`',
        },
      ),
    ),
    displayCreativeConfig: Type.Optional(InventorySourceDisplayCreativeConfigSchema),
    videoCreativeConfig: Type.Optional(InventorySourceVideoCreativeConfigSchema),
  },
  {
    ref: 'CreativeConfig',
    description: 'Creative requirements configuration for the inventory source.',
  },
)

export type CreativeConfig = Static<typeof CreativeConfigSchema>

export const CustomBiddingModelDetailsSchema = Type.Object(
  {
    advertiserId: Type.Optional(
      Type.String({ description: 'The unique ID of the relevant advertiser.' }),
    ),
    readinessState: Type.Optional(
      Type.Union(
        [
          Type.Literal('READINESS_STATE_UNSPECIFIED'),
          Type.Literal('READINESS_STATE_ACTIVE'),
          Type.Literal('READINESS_STATE_INSUFFICIENT_DATA'),
          Type.Literal('READINESS_STATE_TRAINING'),
          Type.Literal('READINESS_STATE_NO_VALID_SCRIPT'),
        ],
        { description: 'The readiness state of custom bidding model.' },
      ),
    ),
    suspensionState: Type.Optional(
      Type.Union(
        [
          Type.Literal('SUSPENSION_STATE_UNSPECIFIED'),
          Type.Literal('SUSPENSION_STATE_ENABLED'),
          Type.Literal('SUSPENSION_STATE_DORMANT'),
          Type.Literal('SUSPENSION_STATE_SUSPENDED'),
        ],
        {
          description: 'Output only. The suspension state of custom bidding model.',
          readOnly: true,
        },
      ),
    ),
  },
  {
    ref: 'CustomBiddingModelDetails',
    description: 'The details of a custom bidding algorithm model for a single shared advertiser.',
  },
)

export type CustomBiddingModelDetails = Static<typeof CustomBiddingModelDetailsSchema>

export const CustomBiddingAlgorithmSchema = Type.Object(
  {
    advertiserId: Type.Optional(
      Type.String({
        description:
          'Immutable. The unique ID of the advertiser that owns the custom bidding algorithm.',
      }),
    ),
    customBiddingAlgorithmId: Type.Optional(
      Type.String({
        description:
          'Output only. The unique ID of the custom bidding algorithm. Assigned by the system.',
        readOnly: true,
      }),
    ),
    customBiddingAlgorithmType: Type.Optional(
      Type.Union(
        [
          Type.Literal('CUSTOM_BIDDING_ALGORITHM_TYPE_UNSPECIFIED'),
          Type.Literal('SCRIPT_BASED'),
          Type.Literal('ADS_DATA_HUB_BASED'),
          Type.Literal('GOAL_BUILDER_BASED'),
        ],
        { description: 'Required. Immutable. The type of custom bidding algorithm.' },
      ),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Required. The display name of the custom bidding algorithm. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      }),
    ),
    entityStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('ENTITY_STATUS_UNSPECIFIED'),
          Type.Literal('ENTITY_STATUS_ACTIVE'),
          Type.Literal('ENTITY_STATUS_ARCHIVED'),
          Type.Literal('ENTITY_STATUS_DRAFT'),
          Type.Literal('ENTITY_STATUS_PAUSED'),
          Type.Literal('ENTITY_STATUS_SCHEDULED_FOR_DELETION'),
        ],
        {
          description:
            'Controls whether or not the custom bidding algorithm can be used as a bidding strategy. Accepted values are: * `ENTITY_STATUS_ACTIVE` * `ENTITY_STATUS_ARCHIVED`',
        },
      ),
    ),
    modelDetails: Type.Optional(
      Type.Array(CustomBiddingModelDetailsSchema, {
        description:
          'Output only. The details of custom bidding models for each advertiser who has access. This field may only include the details of the queried advertiser if the algorithm [`owner`](/display-video/api/reference/rest/v1/customBiddingAlgorithms#CustomBiddingAlgorithm.FIELDS.oneof_owner) is a partner and is being retrieved using an advertiser [`accessor`](/display-video/api/reference/rest/v1/customBiddingAlgorithms/list#body.QUERY_PARAMETERS.oneof_accessor).',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Output only. The resource name of the custom bidding algorithm.',
        readOnly: true,
      }),
    ),
    partnerId: Type.Optional(
      Type.String({
        description:
          'Immutable. The unique ID of the partner that owns the custom bidding algorithm.',
      }),
    ),
    sharedAdvertiserIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The IDs of the advertisers who have access to this algorithm. If advertiser_id is set, this field will only consist of that value. This field will not be set if the algorithm [`owner`](/display-video/api/reference/rest/v1/customBiddingAlgorithms#CustomBiddingAlgorithm.FIELDS.oneof_owner) is a partner and is being retrieved using an advertiser [`accessor`](/display-video/api/reference/rest/v1/customBiddingAlgorithms/list#body.QUERY_PARAMETERS.oneof_accessor).',
      }),
    ),
  },
  { ref: 'CustomBiddingAlgorithm', description: 'A single custom bidding algorithm.' },
)

export type CustomBiddingAlgorithm = Static<typeof CustomBiddingAlgorithmSchema>

export const ScriptErrorSchema = Type.Object(
  {
    column: Type.Optional(
      Type.String({ description: 'The column number in the script where the error was thrown.' }),
    ),
    errorCode: Type.Optional(
      Type.Union(
        [
          Type.Literal('ERROR_CODE_UNSPECIFIED'),
          Type.Literal('SYNTAX_ERROR'),
          Type.Literal('DEPRECATED_SYNTAX'),
          Type.Literal('INTERNAL_ERROR'),
        ],
        { description: 'The type of error.' },
      ),
    ),
    errorMessage: Type.Optional(Type.String({ description: 'The detailed error message.' })),
    line: Type.Optional(
      Type.String({ description: 'The line number in the script where the error was thrown.' }),
    ),
  },
  { ref: 'ScriptError', description: 'An error message for a custom bidding script.' },
)

export type ScriptError = Static<typeof ScriptErrorSchema>

export const CustomBiddingScriptRefSchema = Type.Object(
  {
    resourceName: Type.Optional(
      Type.String({
        description:
          'A resource name to be used in media.download to Download the script files. Or media.upload to Upload the script files. Resource names have the format `customBiddingAlgorithms/{custom_bidding_algorithm_id}/scriptRef/{ref_id}`.',
      }),
    ),
  },
  {
    ref: 'CustomBiddingScriptRef',
    description: 'The reference to the uploaded custom bidding script file.',
  },
)

export type CustomBiddingScriptRef = Static<typeof CustomBiddingScriptRefSchema>

export const CustomBiddingScriptSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Whether the script is currently being used for scoring by the parent algorithm.',
        readOnly: true,
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the script was created.',
        readOnly: true,
      }),
    ),
    customBiddingAlgorithmId: Type.Optional(
      Type.String({
        description:
          'Output only. The unique ID of the custom bidding algorithm the script belongs to.',
        readOnly: true,
      }),
    ),
    customBiddingScriptId: Type.Optional(
      Type.String({
        description: 'Output only. The unique ID of the custom bidding script.',
        readOnly: true,
      }),
    ),
    errors: Type.Optional(
      Type.Array(ScriptErrorSchema, {
        description:
          'Output only. Error details of a rejected custom bidding script. This field will only be populated when Script.state is REJECTED.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Output only. The resource name of the custom bidding script.',
        readOnly: true,
      }),
    ),
    script: Type.Optional(CustomBiddingScriptRefSchema),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('ACCEPTED'),
          Type.Literal('REJECTED'),
          Type.Literal('PENDING'),
        ],
        { description: 'Output only. The state of the custom bidding script.', readOnly: true },
      ),
    ),
  },
  { ref: 'CustomBiddingScript', description: 'A single custom bidding script.' },
)

export type CustomBiddingScript = Static<typeof CustomBiddingScriptSchema>

export const CustomLabelSchema = Type.Object(
  {
    key: Type.Optional(
      Type.Union(
        [
          Type.Literal('CUSTOM_LABEL_KEY_UNSPECIFIED'),
          Type.Literal('CUSTOM_LABEL_KEY_0'),
          Type.Literal('CUSTOM_LABEL_KEY_1'),
          Type.Literal('CUSTOM_LABEL_KEY_2'),
          Type.Literal('CUSTOM_LABEL_KEY_3'),
          Type.Literal('CUSTOM_LABEL_KEY_4'),
        ],
        { description: 'The key of the label.' },
      ),
    ),
    value: Type.Optional(Type.String({ description: 'The value of the label.' })),
  },
  { ref: 'CustomLabel', description: 'The key and value of a custom label.' },
)

export type CustomLabel = Static<typeof CustomLabelSchema>

export const CustomListSchema = Type.Object(
  {
    customListId: Type.Optional(
      Type.String({
        description: 'Output only. The unique ID of the custom list. Assigned by the system.',
        readOnly: true,
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description: 'Output only. The display name of the custom list. .',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Output only. The resource name of the custom list.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'CustomList',
    description:
      'Describes a custom list entity, such as a custom affinity or custom intent audience list.',
  },
)

export type CustomList = Static<typeof CustomListSchema>

export const DeactivateManualTriggerRequestSchema = Type.Object(
  {},
  {
    ref: 'DeactivateManualTriggerRequest',
    description: 'Request message for ManualTriggerService.DeactivateManualTrigger.',
  },
)

export type DeactivateManualTriggerRequest = Static<typeof DeactivateManualTriggerRequestSchema>

export const DeviceMakeModelTargetingOptionDetailsSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description: 'Output only. The display name of the device make and model.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'DeviceMakeModelTargetingOptionDetails',
    description:
      'Represents a targetable device make and model. This will be populated in the device_make_model_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_DEVICE_MAKE_MODEL`.',
  },
)

export type DeviceMakeModelTargetingOptionDetails = Static<
  typeof DeviceMakeModelTargetingOptionDetailsSchema
>

export const DeviceTypeTargetingOptionDetailsSchema = Type.Object(
  {
    deviceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEVICE_TYPE_UNSPECIFIED'),
          Type.Literal('DEVICE_TYPE_COMPUTER'),
          Type.Literal('DEVICE_TYPE_CONNECTED_TV'),
          Type.Literal('DEVICE_TYPE_SMART_PHONE'),
          Type.Literal('DEVICE_TYPE_TABLET'),
        ],
        {
          description: 'Output only. The device type that is used to be targeted.',
          readOnly: true,
        },
      ),
    ),
  },
  {
    ref: 'DeviceTypeTargetingOptionDetails',
    description:
      'Represents a targetable device type. This will be populated in the device_type_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_DEVICE_TYPE`.',
  },
)

export type DeviceTypeTargetingOptionDetails = Static<typeof DeviceTypeTargetingOptionDetailsSchema>

export const DigitalContentLabelTargetingOptionDetailsSchema = Type.Object(
  {
    contentRatingTier: Type.Optional(
      Type.Union(
        [
          Type.Literal('CONTENT_RATING_TIER_UNSPECIFIED'),
          Type.Literal('CONTENT_RATING_TIER_UNRATED'),
          Type.Literal('CONTENT_RATING_TIER_GENERAL'),
          Type.Literal('CONTENT_RATING_TIER_PARENTAL_GUIDANCE'),
          Type.Literal('CONTENT_RATING_TIER_TEENS'),
          Type.Literal('CONTENT_RATING_TIER_MATURE'),
          Type.Literal('CONTENT_RATING_TIER_FAMILIES'),
        ],
        {
          description: 'Output only. An enum for the content label brand safety tiers.',
          readOnly: true,
        },
      ),
    ),
  },
  {
    ref: 'DigitalContentLabelTargetingOptionDetails',
    description:
      'Represents a targetable digital content label rating tier. This will be populated in the digital_content_label_details field of the TargetingOption when targeting_type is `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION`.',
  },
)

export type DigitalContentLabelTargetingOptionDetails = Static<
  typeof DigitalContentLabelTargetingOptionDetailsSchema
>

export const DisplayVideoSourceAdSchema = Type.Object(
  { creativeId: Type.Optional(Type.String({ description: 'The ID of the source creative.' })) },
  { ref: 'DisplayVideoSourceAd', description: 'The ad sourced from a DV360 creative.' },
)

export type DisplayVideoSourceAd = Static<typeof DisplayVideoSourceAdSchema>

export const DuplicateLineItemRequestSchema = Type.Object(
  {
    targetDisplayName: Type.Optional(
      Type.String({
        description:
          'The display name of the new line item. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      }),
    ),
  },
  {
    ref: 'DuplicateLineItemRequest',
    description: 'Request message for LineItemService.DuplicateLineItem.',
  },
)

export type DuplicateLineItemRequest = Static<typeof DuplicateLineItemRequestSchema>

export const DuplicateLineItemResponseSchema = Type.Object(
  {
    duplicateLineItemId: Type.Optional(
      Type.String({ description: 'The ID of the created line item.' }),
    ),
  },
  { ref: 'DuplicateLineItemResponse' },
)

export type DuplicateLineItemResponse = Static<typeof DuplicateLineItemResponseSchema>

export const MobileDeviceIdListSchema = Type.Object(
  {
    mobileDeviceIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "A list of mobile device IDs defining Customer Match audience members. The size of mobile_device_ids mustn't be greater than 500,000.",
      }),
    ),
  },
  {
    ref: 'MobileDeviceIdList',
    description:
      'Wrapper message for a list of mobile device IDs defining Customer Match audience members.',
  },
)

export type MobileDeviceIdList = Static<typeof MobileDeviceIdListSchema>

export const EditCustomerMatchMembersRequestSchema = Type.Object(
  {
    addedContactInfoList: Type.Optional(ContactInfoListSchema),
    addedMobileDeviceIdList: Type.Optional(MobileDeviceIdListSchema),
    advertiserId: Type.Optional(
      Type.String({
        description:
          'Required. The ID of the owner advertiser of the updated Customer Match FirstAndThirdPartyAudience.',
      }),
    ),
  },
  {
    ref: 'EditCustomerMatchMembersRequest',
    description: 'Request message for FirstAndThirdPartyAudienceService.EditCustomerMatchMembers.',
  },
)

export type EditCustomerMatchMembersRequest = Static<typeof EditCustomerMatchMembersRequestSchema>

export const EditCustomerMatchMembersResponseSchema = Type.Object(
  {
    firstAndThirdPartyAudienceId: Type.Optional(
      Type.String({
        description: 'Required. The ID of the updated Customer Match FirstAndThirdPartyAudience.',
      }),
    ),
  },
  {
    ref: 'EditCustomerMatchMembersResponse',
    description: 'The response of FirstAndThirdPartyAudienceService.EditCustomerMatchMembers.',
  },
)

export type EditCustomerMatchMembersResponse = Static<typeof EditCustomerMatchMembersResponseSchema>

export const EditGuaranteedOrderReadAccessorsRequestSchema = Type.Object(
  {
    addedAdvertisers: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The advertisers to add as read accessors to the guaranteed order.',
      }),
    ),
    partnerId: Type.Optional(
      Type.String({
        description: 'Required. The partner context in which the change is being made.',
      }),
    ),
    readAccessInherited: Type.Optional(
      Type.Boolean({
        description:
          'Whether to give all advertisers of the read/write accessor partner read access to the guaranteed order. Only applicable if read_write_partner_id is set in the guaranteed order.',
      }),
    ),
    removedAdvertisers: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The advertisers to remove as read accessors to the guaranteed order.',
      }),
    ),
  },
  {
    ref: 'EditGuaranteedOrderReadAccessorsRequest',
    description: 'Request message for GuaranteedOrderService.EditGuaranteedOrderReadAccessors.',
  },
)

export type EditGuaranteedOrderReadAccessorsRequest = Static<
  typeof EditGuaranteedOrderReadAccessorsRequestSchema
>

export const EditGuaranteedOrderReadAccessorsResponseSchema = Type.Object(
  {
    readAccessInherited: Type.Optional(
      Type.Boolean({
        description:
          'Whether all advertisers of read_write_partner_id have read access to the guaranteed order.',
      }),
    ),
    readAdvertiserIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The IDs of advertisers with read access to the guaranteed order.',
      }),
    ),
  },
  { ref: 'EditGuaranteedOrderReadAccessorsResponse' },
)

export type EditGuaranteedOrderReadAccessorsResponse = Static<
  typeof EditGuaranteedOrderReadAccessorsResponseSchema
>

export const EditInventorySourceReadWriteAccessorsRequestAdvertisersUpdateSchema = Type.Object(
  {
    addedAdvertisers: Type.Optional(
      Type.Array(Type.String(), { description: 'The advertisers to add.' }),
    ),
    removedAdvertisers: Type.Optional(
      Type.Array(Type.String(), { description: 'The advertisers to remove.' }),
    ),
  },
  {
    ref: 'EditInventorySourceReadWriteAccessorsRequestAdvertisersUpdate',
    description:
      'Update to the list of advertisers with read/write access to the inventory source.',
  },
)

export type EditInventorySourceReadWriteAccessorsRequestAdvertisersUpdate = Static<
  typeof EditInventorySourceReadWriteAccessorsRequestAdvertisersUpdateSchema
>

export const EditInventorySourceReadWriteAccessorsRequestSchema = Type.Object(
  {
    advertisersUpdate: Type.Optional(
      EditInventorySourceReadWriteAccessorsRequestAdvertisersUpdateSchema,
    ),
    assignPartner: Type.Optional(
      Type.Boolean({
        description:
          'Set the partner context as read/write accessor of the inventory source. This will remove all other current read/write advertiser accessors.',
      }),
    ),
    partnerId: Type.Optional(
      Type.String({
        description: 'Required. The partner context by which the accessors change is being made.',
      }),
    ),
  },
  {
    ref: 'EditInventorySourceReadWriteAccessorsRequest',
    description:
      'Request message for InventorySourceService.EditInventorySourceReadWriteAccessors.',
  },
)

export type EditInventorySourceReadWriteAccessorsRequest = Static<
  typeof EditInventorySourceReadWriteAccessorsRequestSchema
>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const EnvironmentTargetingOptionDetailsSchema = Type.Object(
  {
    environment: Type.Optional(
      Type.Union(
        [
          Type.Literal('ENVIRONMENT_UNSPECIFIED'),
          Type.Literal('ENVIRONMENT_WEB_OPTIMIZED'),
          Type.Literal('ENVIRONMENT_WEB_NOT_OPTIMIZED'),
          Type.Literal('ENVIRONMENT_APP'),
        ],
        { description: 'Output only. The serving environment.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'EnvironmentTargetingOptionDetails',
    description:
      'Represents a targetable environment. This will be populated in the environment_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_ENVIRONMENT`.',
  },
)

export type EnvironmentTargetingOptionDetails = Static<
  typeof EnvironmentTargetingOptionDetailsSchema
>

export const ExchangeConfigEnabledExchangeSchema = Type.Object(
  {
    exchange: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCHANGE_UNSPECIFIED'),
          Type.Literal('EXCHANGE_GOOGLE_AD_MANAGER'),
          Type.Literal('EXCHANGE_APPNEXUS'),
          Type.Literal('EXCHANGE_BRIGHTROLL'),
          Type.Literal('EXCHANGE_ADFORM'),
          Type.Literal('EXCHANGE_ADMETA'),
          Type.Literal('EXCHANGE_ADMIXER'),
          Type.Literal('EXCHANGE_ADSMOGO'),
          Type.Literal('EXCHANGE_ADSWIZZ'),
          Type.Literal('EXCHANGE_BIDSWITCH'),
          Type.Literal('EXCHANGE_BRIGHTROLL_DISPLAY'),
          Type.Literal('EXCHANGE_CADREON'),
          Type.Literal('EXCHANGE_DAILYMOTION'),
          Type.Literal('EXCHANGE_FIVE'),
          Type.Literal('EXCHANGE_FLUCT'),
          Type.Literal('EXCHANGE_FREEWHEEL'),
          Type.Literal('EXCHANGE_GENIEE'),
          Type.Literal('EXCHANGE_GUMGUM'),
          Type.Literal('EXCHANGE_IMOBILE'),
          Type.Literal('EXCHANGE_IBILLBOARD'),
          Type.Literal('EXCHANGE_IMPROVE_DIGITAL'),
          Type.Literal('EXCHANGE_INDEX'),
          Type.Literal('EXCHANGE_KARGO'),
          Type.Literal('EXCHANGE_MICROAD'),
          Type.Literal('EXCHANGE_MOPUB'),
          Type.Literal('EXCHANGE_NEND'),
          Type.Literal('EXCHANGE_ONE_BY_AOL_DISPLAY'),
          Type.Literal('EXCHANGE_ONE_BY_AOL_MOBILE'),
          Type.Literal('EXCHANGE_ONE_BY_AOL_VIDEO'),
          Type.Literal('EXCHANGE_OOYALA'),
          Type.Literal('EXCHANGE_OPENX'),
          Type.Literal('EXCHANGE_PERMODO'),
          Type.Literal('EXCHANGE_PLATFORMONE'),
          Type.Literal('EXCHANGE_PLATFORMID'),
          Type.Literal('EXCHANGE_PUBMATIC'),
          Type.Literal('EXCHANGE_PULSEPOINT'),
          Type.Literal('EXCHANGE_REVENUEMAX'),
          Type.Literal('EXCHANGE_RUBICON'),
          Type.Literal('EXCHANGE_SMARTCLIP'),
          Type.Literal('EXCHANGE_SMARTRTB'),
          Type.Literal('EXCHANGE_SMARTSTREAMTV'),
          Type.Literal('EXCHANGE_SOVRN'),
          Type.Literal('EXCHANGE_SPOTXCHANGE'),
          Type.Literal('EXCHANGE_STROER'),
          Type.Literal('EXCHANGE_TEADSTV'),
          Type.Literal('EXCHANGE_TELARIA'),
          Type.Literal('EXCHANGE_TVN'),
          Type.Literal('EXCHANGE_UNITED'),
          Type.Literal('EXCHANGE_YIELDLAB'),
          Type.Literal('EXCHANGE_YIELDMO'),
          Type.Literal('EXCHANGE_UNRULYX'),
          Type.Literal('EXCHANGE_OPEN8'),
          Type.Literal('EXCHANGE_TRITON'),
          Type.Literal('EXCHANGE_TRIPLELIFT'),
          Type.Literal('EXCHANGE_TABOOLA'),
          Type.Literal('EXCHANGE_INMOBI'),
          Type.Literal('EXCHANGE_SMAATO'),
          Type.Literal('EXCHANGE_AJA'),
          Type.Literal('EXCHANGE_SUPERSHIP'),
          Type.Literal('EXCHANGE_NEXSTAR_DIGITAL'),
          Type.Literal('EXCHANGE_WAZE'),
          Type.Literal('EXCHANGE_SOUNDCAST'),
          Type.Literal('EXCHANGE_SHARETHROUGH'),
          Type.Literal('EXCHANGE_FYBER'),
          Type.Literal('EXCHANGE_RED_FOR_PUBLISHERS'),
          Type.Literal('EXCHANGE_MEDIANET'),
          Type.Literal('EXCHANGE_TAPJOY'),
          Type.Literal('EXCHANGE_VISTAR'),
          Type.Literal('EXCHANGE_DAX'),
          Type.Literal('EXCHANGE_JCD'),
          Type.Literal('EXCHANGE_PLACE_EXCHANGE'),
          Type.Literal('EXCHANGE_APPLOVIN'),
          Type.Literal('EXCHANGE_CONNATIX'),
          Type.Literal('EXCHANGE_RESET_DIGITAL'),
          Type.Literal('EXCHANGE_HIVESTACK'),
        ],
        { description: 'The enabled exchange.' },
      ),
    ),
    googleAdManagerAgencyId: Type.Optional(
      Type.String({
        description:
          'Output only. Agency ID of Google Ad Manager. The field is only relevant when Google Ad Manager is the enabled exchange.',
        readOnly: true,
      }),
    ),
    googleAdManagerBuyerNetworkId: Type.Optional(
      Type.String({
        description:
          'Output only. Network ID of Google Ad Manager. The field is only relevant when Google Ad Manager is the enabled exchange.',
        readOnly: true,
      }),
    ),
    seatId: Type.Optional(
      Type.String({ description: 'Output only. Seat ID of the enabled exchange.', readOnly: true }),
    ),
  },
  { ref: 'ExchangeConfigEnabledExchange', description: 'An enabled exchange in the partner.' },
)

export type ExchangeConfigEnabledExchange = Static<typeof ExchangeConfigEnabledExchangeSchema>

export const ExchangeConfigSchema = Type.Object(
  {
    enabledExchanges: Type.Optional(
      Type.Array(ExchangeConfigEnabledExchangeSchema, {
        description:
          'All enabled exchanges in the partner. Duplicate enabled exchanges will be ignored.',
      }),
    ),
  },
  {
    ref: 'ExchangeConfig',
    description: 'Settings that control which exchanges are enabled for a partner.',
  },
)

export type ExchangeConfig = Static<typeof ExchangeConfigSchema>

export const ExchangeTargetingOptionDetailsSchema = Type.Object(
  {
    exchange: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCHANGE_UNSPECIFIED'),
          Type.Literal('EXCHANGE_GOOGLE_AD_MANAGER'),
          Type.Literal('EXCHANGE_APPNEXUS'),
          Type.Literal('EXCHANGE_BRIGHTROLL'),
          Type.Literal('EXCHANGE_ADFORM'),
          Type.Literal('EXCHANGE_ADMETA'),
          Type.Literal('EXCHANGE_ADMIXER'),
          Type.Literal('EXCHANGE_ADSMOGO'),
          Type.Literal('EXCHANGE_ADSWIZZ'),
          Type.Literal('EXCHANGE_BIDSWITCH'),
          Type.Literal('EXCHANGE_BRIGHTROLL_DISPLAY'),
          Type.Literal('EXCHANGE_CADREON'),
          Type.Literal('EXCHANGE_DAILYMOTION'),
          Type.Literal('EXCHANGE_FIVE'),
          Type.Literal('EXCHANGE_FLUCT'),
          Type.Literal('EXCHANGE_FREEWHEEL'),
          Type.Literal('EXCHANGE_GENIEE'),
          Type.Literal('EXCHANGE_GUMGUM'),
          Type.Literal('EXCHANGE_IMOBILE'),
          Type.Literal('EXCHANGE_IBILLBOARD'),
          Type.Literal('EXCHANGE_IMPROVE_DIGITAL'),
          Type.Literal('EXCHANGE_INDEX'),
          Type.Literal('EXCHANGE_KARGO'),
          Type.Literal('EXCHANGE_MICROAD'),
          Type.Literal('EXCHANGE_MOPUB'),
          Type.Literal('EXCHANGE_NEND'),
          Type.Literal('EXCHANGE_ONE_BY_AOL_DISPLAY'),
          Type.Literal('EXCHANGE_ONE_BY_AOL_MOBILE'),
          Type.Literal('EXCHANGE_ONE_BY_AOL_VIDEO'),
          Type.Literal('EXCHANGE_OOYALA'),
          Type.Literal('EXCHANGE_OPENX'),
          Type.Literal('EXCHANGE_PERMODO'),
          Type.Literal('EXCHANGE_PLATFORMONE'),
          Type.Literal('EXCHANGE_PLATFORMID'),
          Type.Literal('EXCHANGE_PUBMATIC'),
          Type.Literal('EXCHANGE_PULSEPOINT'),
          Type.Literal('EXCHANGE_REVENUEMAX'),
          Type.Literal('EXCHANGE_RUBICON'),
          Type.Literal('EXCHANGE_SMARTCLIP'),
          Type.Literal('EXCHANGE_SMARTRTB'),
          Type.Literal('EXCHANGE_SMARTSTREAMTV'),
          Type.Literal('EXCHANGE_SOVRN'),
          Type.Literal('EXCHANGE_SPOTXCHANGE'),
          Type.Literal('EXCHANGE_STROER'),
          Type.Literal('EXCHANGE_TEADSTV'),
          Type.Literal('EXCHANGE_TELARIA'),
          Type.Literal('EXCHANGE_TVN'),
          Type.Literal('EXCHANGE_UNITED'),
          Type.Literal('EXCHANGE_YIELDLAB'),
          Type.Literal('EXCHANGE_YIELDMO'),
          Type.Literal('EXCHANGE_UNRULYX'),
          Type.Literal('EXCHANGE_OPEN8'),
          Type.Literal('EXCHANGE_TRITON'),
          Type.Literal('EXCHANGE_TRIPLELIFT'),
          Type.Literal('EXCHANGE_TABOOLA'),
          Type.Literal('EXCHANGE_INMOBI'),
          Type.Literal('EXCHANGE_SMAATO'),
          Type.Literal('EXCHANGE_AJA'),
          Type.Literal('EXCHANGE_SUPERSHIP'),
          Type.Literal('EXCHANGE_NEXSTAR_DIGITAL'),
          Type.Literal('EXCHANGE_WAZE'),
          Type.Literal('EXCHANGE_SOUNDCAST'),
          Type.Literal('EXCHANGE_SHARETHROUGH'),
          Type.Literal('EXCHANGE_FYBER'),
          Type.Literal('EXCHANGE_RED_FOR_PUBLISHERS'),
          Type.Literal('EXCHANGE_MEDIANET'),
          Type.Literal('EXCHANGE_TAPJOY'),
          Type.Literal('EXCHANGE_VISTAR'),
          Type.Literal('EXCHANGE_DAX'),
          Type.Literal('EXCHANGE_JCD'),
          Type.Literal('EXCHANGE_PLACE_EXCHANGE'),
          Type.Literal('EXCHANGE_APPLOVIN'),
          Type.Literal('EXCHANGE_CONNATIX'),
          Type.Literal('EXCHANGE_RESET_DIGITAL'),
          Type.Literal('EXCHANGE_HIVESTACK'),
        ],
        { description: 'Output only. The type of exchange.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'ExchangeTargetingOptionDetails',
    description:
      'Represents a targetable exchange. This will be populated in the exchange_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_EXCHANGE`.',
  },
)

export type ExchangeTargetingOptionDetails = Static<typeof ExchangeTargetingOptionDetailsSchema>

export const FirstAndThirdPartyAudienceSchema = Type.Object(
  {
    activeDisplayAudienceSize: Type.Optional(
      Type.String({
        description:
          'Output only. The estimated audience size for the Display network in the past month. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only returned in GET request.',
        readOnly: true,
      }),
    ),
    appId: Type.Optional(
      Type.String({
        description:
          'The app_id matches with the type of the mobile_device_ids being uploaded. Only applicable to audience_type `CUSTOMER_MATCH_DEVICE_ID`',
      }),
    ),
    audienceSource: Type.Optional(
      Type.Union(
        [
          Type.Literal('AUDIENCE_SOURCE_UNSPECIFIED'),
          Type.Literal('DISPLAY_VIDEO_360'),
          Type.Literal('CAMPAIGN_MANAGER'),
          Type.Literal('AD_MANAGER'),
          Type.Literal('SEARCH_ADS_360'),
          Type.Literal('YOUTUBE'),
          Type.Literal('ADS_DATA_HUB'),
        ],
        { description: 'Output only. The source of the audience.', readOnly: true },
      ),
    ),
    audienceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('AUDIENCE_TYPE_UNSPECIFIED'),
          Type.Literal('CUSTOMER_MATCH_CONTACT_INFO'),
          Type.Literal('CUSTOMER_MATCH_DEVICE_ID'),
          Type.Literal('CUSTOMER_MATCH_USER_ID'),
          Type.Literal('ACTIVITY_BASED'),
          Type.Literal('FREQUENCY_CAP'),
          Type.Literal('TAG_BASED'),
          Type.Literal('YOUTUBE_USERS'),
          Type.Literal('LICENSED'),
        ],
        { description: 'The type of the audience.' },
      ),
    ),
    contactInfoList: Type.Optional(ContactInfoListSchema),
    description: Type.Optional(
      Type.String({
        description:
          'The user-provided description of the audience. Only applicable to first party audiences.',
      }),
    ),
    displayAudienceSize: Type.Optional(
      Type.String({
        description:
          'Output only. The estimated audience size for the Display network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only returned in GET request.',
        readOnly: true,
      }),
    ),
    displayDesktopAudienceSize: Type.Optional(
      Type.String({
        description:
          'Output only. The estimated desktop audience size in Display network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
        readOnly: true,
      }),
    ),
    displayMobileAppAudienceSize: Type.Optional(
      Type.String({
        description:
          'Output only. The estimated mobile app audience size in Display network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
        readOnly: true,
      }),
    ),
    displayMobileWebAudienceSize: Type.Optional(
      Type.String({
        description:
          'Output only. The estimated mobile web audience size in Display network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
        readOnly: true,
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'The display name of the first and third party audience.' }),
    ),
    firstAndThirdPartyAudienceId: Type.Optional(
      Type.String({
        description:
          'Output only. The unique ID of the first and third party audience. Assigned by the system.',
        readOnly: true,
      }),
    ),
    firstAndThirdPartyAudienceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('FIRST_AND_THIRD_PARTY_AUDIENCE_TYPE_UNSPECIFIED'),
          Type.Literal('FIRST_AND_THIRD_PARTY_AUDIENCE_TYPE_FIRST_PARTY'),
          Type.Literal('FIRST_AND_THIRD_PARTY_AUDIENCE_TYPE_THIRD_PARTY'),
        ],
        { description: 'Whether the audience is a first or third party audience.' },
      ),
    ),
    gmailAudienceSize: Type.Optional(
      Type.String({
        description:
          'Output only. The estimated audience size for Gmail network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
        readOnly: true,
      }),
    ),
    membershipDurationDays: Type.Optional(
      Type.String({
        description:
          'The duration in days that an entry remains in the audience after the qualifying event. If the audience has no expiration, set the value of this field to 10000. Otherwise, the set value must be greater than 0 and less than or equal to 540. Only applicable to first party audiences. This field is required if one of the following audience_type is used: * `CUSTOMER_MATCH_CONTACT_INFO` * `CUSTOMER_MATCH_DEVICE_ID`',
      }),
    ),
    mobileDeviceIdList: Type.Optional(MobileDeviceIdListSchema),
    name: Type.Optional(
      Type.String({
        description: 'Output only. The resource name of the first and third party audience.',
        readOnly: true,
      }),
    ),
    youtubeAudienceSize: Type.Optional(
      Type.String({
        description:
          'Output only. The estimated audience size for YouTube network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'FirstAndThirdPartyAudience',
    description:
      'Describes a first or third party audience list used for targeting. First party audiences are created via usage of client data. Third party audiences are provided by Third Party data providers and can only be licensed to customers.',
  },
)

export type FirstAndThirdPartyAudience = Static<typeof FirstAndThirdPartyAudienceSchema>

export const LookbackWindowSchema = Type.Object(
  {
    clickDays: Type.Optional(
      Type.Integer({
        description:
          'Lookback window, in days, from the last time a given user clicked on one of your ads.',
      }),
    ),
    impressionDays: Type.Optional(
      Type.Integer({
        description:
          'Lookback window, in days, from the last time a given user viewed one of your ads.',
      }),
    ),
  },
  {
    ref: 'LookbackWindow',
    description:
      'Specifies how many days into the past to look when determining whether to record a conversion.',
  },
)

export type LookbackWindow = Static<typeof LookbackWindowSchema>

export const FloodlightGroupSchema = Type.Object(
  {
    activeViewConfig: Type.Optional(ActiveViewVideoViewabilityMetricConfigSchema),
    customVariables: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'User-defined custom variables owned by the Floodlight group. Use custom Floodlight variables to create reporting data that is tailored to your unique business needs. Custom Floodlight variables use the keys `U1=`, `U2=`, and so on, and can take any values that you choose to pass to them. You can use them to track virtually any type of data that you collect about your customers, such as the genre of movie that a customer purchases, the country to which the item is shipped, and so on. Custom Floodlight variables may not be used to pass any data that could be used or recognized as personally identifiable information (PII). Example: `custom_variables { fields { "U1": value { number_value: 123.4 }, "U2": value { string_value: "MyVariable2" }, "U3": value { string_value: "MyVariable3" } } }` Acceptable values for keys are "U1" through "U100", inclusive. String values must be less than 64 characters long, and cannot contain the following characters: `"<>`.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'Required. The display name of the Floodlight group.' }),
    ),
    floodlightGroupId: Type.Optional(
      Type.String({
        description: 'Output only. The unique ID of the Floodlight group. Assigned by the system.',
        readOnly: true,
      }),
    ),
    lookbackWindow: Type.Optional(LookbackWindowSchema),
    name: Type.Optional(
      Type.String({
        description: 'Output only. The resource name of the Floodlight group.',
        readOnly: true,
      }),
    ),
    webTagType: Type.Optional(
      Type.Union(
        [
          Type.Literal('WEB_TAG_TYPE_UNSPECIFIED'),
          Type.Literal('WEB_TAG_TYPE_NONE'),
          Type.Literal('WEB_TAG_TYPE_IMAGE'),
          Type.Literal('WEB_TAG_TYPE_DYNAMIC'),
        ],
        { description: 'Required. The web tag type enabled for the Floodlight group.' },
      ),
    ),
  },
  { ref: 'FloodlightGroup', description: 'A single Floodlight group.' },
)

export type FloodlightGroup = Static<typeof FloodlightGroupSchema>

export const GenderTargetingOptionDetailsSchema = Type.Object(
  {
    gender: Type.Optional(
      Type.Union(
        [
          Type.Literal('GENDER_UNSPECIFIED'),
          Type.Literal('GENDER_MALE'),
          Type.Literal('GENDER_FEMALE'),
          Type.Literal('GENDER_UNKNOWN'),
        ],
        { description: 'Output only. The gender of an audience.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'GenderTargetingOptionDetails',
    description:
      'Represents a targetable gender. This will be populated in the gender_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_GENDER`.',
  },
)

export type GenderTargetingOptionDetails = Static<typeof GenderTargetingOptionDetailsSchema>

export const GenerateDefaultLineItemRequestSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'Required. The display name of the line item. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      }),
    ),
    insertionOrderId: Type.Optional(
      Type.String({
        description:
          'Required. The unique ID of the insertion order that the line item belongs to.',
      }),
    ),
    lineItemType: Type.Optional(
      Type.Union(
        [
          Type.Literal('LINE_ITEM_TYPE_UNSPECIFIED'),
          Type.Literal('LINE_ITEM_TYPE_DISPLAY_DEFAULT'),
          Type.Literal('LINE_ITEM_TYPE_DISPLAY_MOBILE_APP_INSTALL'),
          Type.Literal('LINE_ITEM_TYPE_VIDEO_DEFAULT'),
          Type.Literal('LINE_ITEM_TYPE_VIDEO_MOBILE_APP_INSTALL'),
          Type.Literal('LINE_ITEM_TYPE_DISPLAY_MOBILE_APP_INVENTORY'),
          Type.Literal('LINE_ITEM_TYPE_VIDEO_MOBILE_APP_INVENTORY'),
          Type.Literal('LINE_ITEM_TYPE_AUDIO_DEFAULT'),
          Type.Literal('LINE_ITEM_TYPE_VIDEO_OVER_THE_TOP'),
          Type.Literal('LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_ACTION'),
          Type.Literal('LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_NON_SKIPPABLE'),
          Type.Literal('LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_VIDEO_SEQUENCE'),
          Type.Literal('LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_AUDIO'),
          Type.Literal('LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_REACH'),
          Type.Literal('LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_SIMPLE'),
          Type.Literal('LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_NON_SKIPPABLE_OVER_THE_TOP'),
          Type.Literal('LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_REACH_OVER_THE_TOP'),
          Type.Literal('LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_SIMPLE_OVER_THE_TOP'),
          Type.Literal('LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_TARGET_FREQUENCY'),
        ],
        { description: 'Required. The type of the line item.' },
      ),
    ),
    mobileApp: Type.Optional(MobileAppSchema),
  },
  {
    ref: 'GenerateDefaultLineItemRequest',
    description: 'Request message for LineItemService.GenerateDefaultLineItem.',
  },
)

export type GenerateDefaultLineItemRequest = Static<typeof GenerateDefaultLineItemRequestSchema>

export const GeoRegionSearchTermsSchema = Type.Object(
  {
    geoRegionQuery: Type.Optional(
      Type.String({
        description:
          'The search query for the desired geo region. The query can be a prefix, e.g. "New Yor", "Seattle", "USA", etc.',
      }),
    ),
  },
  { ref: 'GeoRegionSearchTerms', description: 'Search terms for geo region targeting options.' },
)

export type GeoRegionSearchTerms = Static<typeof GeoRegionSearchTermsSchema>

export const GeoRegionTargetingOptionDetailsSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'Output only. The display name of the geographic region (e.g., "Ontario, Canada").',
        readOnly: true,
      }),
    ),
    geoRegionType: Type.Optional(
      Type.Union(
        [
          Type.Literal('GEO_REGION_TYPE_UNKNOWN'),
          Type.Literal('GEO_REGION_TYPE_OTHER'),
          Type.Literal('GEO_REGION_TYPE_COUNTRY'),
          Type.Literal('GEO_REGION_TYPE_REGION'),
          Type.Literal('GEO_REGION_TYPE_TERRITORY'),
          Type.Literal('GEO_REGION_TYPE_PROVINCE'),
          Type.Literal('GEO_REGION_TYPE_STATE'),
          Type.Literal('GEO_REGION_TYPE_PREFECTURE'),
          Type.Literal('GEO_REGION_TYPE_GOVERNORATE'),
          Type.Literal('GEO_REGION_TYPE_CANTON'),
          Type.Literal('GEO_REGION_TYPE_UNION_TERRITORY'),
          Type.Literal('GEO_REGION_TYPE_AUTONOMOUS_COMMUNITY'),
          Type.Literal('GEO_REGION_TYPE_DMA_REGION'),
          Type.Literal('GEO_REGION_TYPE_METRO'),
          Type.Literal('GEO_REGION_TYPE_CONGRESSIONAL_DISTRICT'),
          Type.Literal('GEO_REGION_TYPE_COUNTY'),
          Type.Literal('GEO_REGION_TYPE_MUNICIPALITY'),
          Type.Literal('GEO_REGION_TYPE_CITY'),
          Type.Literal('GEO_REGION_TYPE_POSTAL_CODE'),
          Type.Literal('GEO_REGION_TYPE_DEPARTMENT'),
          Type.Literal('GEO_REGION_TYPE_AIRPORT'),
          Type.Literal('GEO_REGION_TYPE_TV_REGION'),
          Type.Literal('GEO_REGION_TYPE_OKRUG'),
          Type.Literal('GEO_REGION_TYPE_BOROUGH'),
          Type.Literal('GEO_REGION_TYPE_CITY_REGION'),
          Type.Literal('GEO_REGION_TYPE_ARRONDISSEMENT'),
          Type.Literal('GEO_REGION_TYPE_NEIGHBORHOOD'),
          Type.Literal('GEO_REGION_TYPE_UNIVERSITY'),
          Type.Literal('GEO_REGION_TYPE_DISTRICT'),
        ],
        { description: 'Output only. The type of geographic region targeting.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'GeoRegionTargetingOptionDetails',
    description:
      'Represents a targetable geographic region. This will be populated in the geo_region_details field when targeting_type is `TARGETING_TYPE_GEO_REGION`.',
  },
)

export type GeoRegionTargetingOptionDetails = Static<typeof GeoRegionTargetingOptionDetailsSchema>

export const GoogleAudienceSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description: 'Output only. The display name of the Google audience. .',
        readOnly: true,
      }),
    ),
    googleAudienceId: Type.Optional(
      Type.String({
        description: 'Output only. The unique ID of the Google audience. Assigned by the system.',
        readOnly: true,
      }),
    ),
    googleAudienceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('GOOGLE_AUDIENCE_TYPE_UNSPECIFIED'),
          Type.Literal('GOOGLE_AUDIENCE_TYPE_AFFINITY'),
          Type.Literal('GOOGLE_AUDIENCE_TYPE_IN_MARKET'),
          Type.Literal('GOOGLE_AUDIENCE_TYPE_INSTALLED_APPS'),
          Type.Literal('GOOGLE_AUDIENCE_TYPE_NEW_MOBILE_DEVICES'),
          Type.Literal('GOOGLE_AUDIENCE_TYPE_LIFE_EVENT'),
          Type.Literal('GOOGLE_AUDIENCE_TYPE_EXTENDED_DEMOGRAPHIC'),
        ],
        { description: 'Output only. The type of Google audience. .', readOnly: true },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Output only. The resource name of the google audience.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleAudience',
    description: 'Describes a Google audience resource. Includes Google audience lists.',
  },
)

export type GoogleAudience = Static<typeof GoogleAudienceSchema>

export const GoogleBytestreamMediaSchema = Type.Object(
  { resourceName: Type.Optional(Type.String({ description: 'Name of the media resource.' })) },
  { ref: 'GoogleBytestreamMedia', description: 'Media resource.' },
)

export type GoogleBytestreamMedia = Static<typeof GoogleBytestreamMediaSchema>

export const GuaranteedOrderStatusSchema = Type.Object(
  {
    configStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('GUARANTEED_ORDER_CONFIG_STATUS_UNSPECIFIED'),
          Type.Literal('PENDING'),
          Type.Literal('COMPLETED'),
        ],
        {
          description:
            'Output only. The configuration status of the guaranteed order. Acceptable values are `PENDING` and `COMPLETED`. A guaranteed order must be configured (fill in the required fields, choose creatives, and select a default campaign) before it can serve. Currently the configuration action can only be performed via UI.',
          readOnly: true,
        },
      ),
    ),
    entityPauseReason: Type.Optional(
      Type.String({
        description:
          'The user-provided reason for pausing this guaranteed order. Must be UTF-8 encoded with a maximum length of 100 bytes. Only applicable when entity_status is set to `ENTITY_STATUS_PAUSED`.',
      }),
    ),
    entityStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('ENTITY_STATUS_UNSPECIFIED'),
          Type.Literal('ENTITY_STATUS_ACTIVE'),
          Type.Literal('ENTITY_STATUS_ARCHIVED'),
          Type.Literal('ENTITY_STATUS_DRAFT'),
          Type.Literal('ENTITY_STATUS_PAUSED'),
          Type.Literal('ENTITY_STATUS_SCHEDULED_FOR_DELETION'),
        ],
        {
          description:
            'Whether or not the guaranteed order is servable. Acceptable values are `ENTITY_STATUS_ACTIVE`, `ENTITY_STATUS_ARCHIVED`, and `ENTITY_STATUS_PAUSED`. Default value is `ENTITY_STATUS_ACTIVE`.',
        },
      ),
    ),
  },
  { ref: 'GuaranteedOrderStatus', description: 'The status settings of the guaranteed order.' },
)

export type GuaranteedOrderStatus = Static<typeof GuaranteedOrderStatusSchema>

export const GuaranteedOrderSchema = Type.Object(
  {
    defaultAdvertiserId: Type.Optional(
      Type.String({
        description:
          'Output only. The ID of default advertiser of the guaranteed order. The default advertiser is either the read_write_advertiser_id or, if that is not set, the first advertiser listed in read_advertiser_ids. Otherwise, there is no default advertiser.',
        readOnly: true,
      }),
    ),
    defaultCampaignId: Type.Optional(
      Type.String({
        description:
          'The ID of the default campaign that is assigned to the guaranteed order. The default campaign must belong to the default advertiser.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Required. The display name of the guaranteed order. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      }),
    ),
    exchange: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCHANGE_UNSPECIFIED'),
          Type.Literal('EXCHANGE_GOOGLE_AD_MANAGER'),
          Type.Literal('EXCHANGE_APPNEXUS'),
          Type.Literal('EXCHANGE_BRIGHTROLL'),
          Type.Literal('EXCHANGE_ADFORM'),
          Type.Literal('EXCHANGE_ADMETA'),
          Type.Literal('EXCHANGE_ADMIXER'),
          Type.Literal('EXCHANGE_ADSMOGO'),
          Type.Literal('EXCHANGE_ADSWIZZ'),
          Type.Literal('EXCHANGE_BIDSWITCH'),
          Type.Literal('EXCHANGE_BRIGHTROLL_DISPLAY'),
          Type.Literal('EXCHANGE_CADREON'),
          Type.Literal('EXCHANGE_DAILYMOTION'),
          Type.Literal('EXCHANGE_FIVE'),
          Type.Literal('EXCHANGE_FLUCT'),
          Type.Literal('EXCHANGE_FREEWHEEL'),
          Type.Literal('EXCHANGE_GENIEE'),
          Type.Literal('EXCHANGE_GUMGUM'),
          Type.Literal('EXCHANGE_IMOBILE'),
          Type.Literal('EXCHANGE_IBILLBOARD'),
          Type.Literal('EXCHANGE_IMPROVE_DIGITAL'),
          Type.Literal('EXCHANGE_INDEX'),
          Type.Literal('EXCHANGE_KARGO'),
          Type.Literal('EXCHANGE_MICROAD'),
          Type.Literal('EXCHANGE_MOPUB'),
          Type.Literal('EXCHANGE_NEND'),
          Type.Literal('EXCHANGE_ONE_BY_AOL_DISPLAY'),
          Type.Literal('EXCHANGE_ONE_BY_AOL_MOBILE'),
          Type.Literal('EXCHANGE_ONE_BY_AOL_VIDEO'),
          Type.Literal('EXCHANGE_OOYALA'),
          Type.Literal('EXCHANGE_OPENX'),
          Type.Literal('EXCHANGE_PERMODO'),
          Type.Literal('EXCHANGE_PLATFORMONE'),
          Type.Literal('EXCHANGE_PLATFORMID'),
          Type.Literal('EXCHANGE_PUBMATIC'),
          Type.Literal('EXCHANGE_PULSEPOINT'),
          Type.Literal('EXCHANGE_REVENUEMAX'),
          Type.Literal('EXCHANGE_RUBICON'),
          Type.Literal('EXCHANGE_SMARTCLIP'),
          Type.Literal('EXCHANGE_SMARTRTB'),
          Type.Literal('EXCHANGE_SMARTSTREAMTV'),
          Type.Literal('EXCHANGE_SOVRN'),
          Type.Literal('EXCHANGE_SPOTXCHANGE'),
          Type.Literal('EXCHANGE_STROER'),
          Type.Literal('EXCHANGE_TEADSTV'),
          Type.Literal('EXCHANGE_TELARIA'),
          Type.Literal('EXCHANGE_TVN'),
          Type.Literal('EXCHANGE_UNITED'),
          Type.Literal('EXCHANGE_YIELDLAB'),
          Type.Literal('EXCHANGE_YIELDMO'),
          Type.Literal('EXCHANGE_UNRULYX'),
          Type.Literal('EXCHANGE_OPEN8'),
          Type.Literal('EXCHANGE_TRITON'),
          Type.Literal('EXCHANGE_TRIPLELIFT'),
          Type.Literal('EXCHANGE_TABOOLA'),
          Type.Literal('EXCHANGE_INMOBI'),
          Type.Literal('EXCHANGE_SMAATO'),
          Type.Literal('EXCHANGE_AJA'),
          Type.Literal('EXCHANGE_SUPERSHIP'),
          Type.Literal('EXCHANGE_NEXSTAR_DIGITAL'),
          Type.Literal('EXCHANGE_WAZE'),
          Type.Literal('EXCHANGE_SOUNDCAST'),
          Type.Literal('EXCHANGE_SHARETHROUGH'),
          Type.Literal('EXCHANGE_FYBER'),
          Type.Literal('EXCHANGE_RED_FOR_PUBLISHERS'),
          Type.Literal('EXCHANGE_MEDIANET'),
          Type.Literal('EXCHANGE_TAPJOY'),
          Type.Literal('EXCHANGE_VISTAR'),
          Type.Literal('EXCHANGE_DAX'),
          Type.Literal('EXCHANGE_JCD'),
          Type.Literal('EXCHANGE_PLACE_EXCHANGE'),
          Type.Literal('EXCHANGE_APPLOVIN'),
          Type.Literal('EXCHANGE_CONNATIX'),
          Type.Literal('EXCHANGE_RESET_DIGITAL'),
          Type.Literal('EXCHANGE_HIVESTACK'),
        ],
        { description: 'Required. Immutable. The exchange where the guaranteed order originated.' },
      ),
    ),
    guaranteedOrderId: Type.Optional(
      Type.String({
        description:
          'Output only. The unique identifier of the guaranteed order. The guaranteed order IDs have the format `{exchange}-{legacy_guaranteed_order_id}`.',
        readOnly: true,
      }),
    ),
    legacyGuaranteedOrderId: Type.Optional(
      Type.String({
        description:
          'Output only. The legacy ID of the guaranteed order. Assigned by the original exchange. The legacy ID is unique within one exchange, but is not guaranteed to be unique across all guaranteed orders. This ID is used in SDF and UI.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Output only. The resource name of the guaranteed order.',
        readOnly: true,
      }),
    ),
    publisherName: Type.Optional(
      Type.String({
        description:
          'Required. The publisher name of the guaranteed order. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      }),
    ),
    readAccessInherited: Type.Optional(
      Type.Boolean({
        description:
          'Whether all advertisers of read_write_partner_id have read access to the guaranteed order. Only applicable if read_write_partner_id is set. If True, overrides read_advertiser_ids.',
      }),
    ),
    readAdvertiserIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The IDs of advertisers with read access to the guaranteed order. This field must not include the advertiser assigned to read_write_advertiser_id if it is set. All advertisers in this field must belong to read_write_partner_id or the same partner as read_write_advertiser_id.',
      }),
    ),
    readWriteAdvertiserId: Type.Optional(
      Type.String({
        description:
          'The advertiser with read/write access to the guaranteed order. This is also the default advertiser of the guaranteed order.',
      }),
    ),
    readWritePartnerId: Type.Optional(
      Type.String({ description: 'The partner with read/write access to the guaranteed order.' }),
    ),
    status: Type.Optional(GuaranteedOrderStatusSchema),
    updateTime: Type.Optional(
      Type.String({
        description:
          'Output only. The timestamp when the guaranteed order was last updated. Assigned by the system.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GuaranteedOrder',
    description:
      'A guaranteed order. Guaranteed orders are parent entity of guaranteed inventory sources. When creating a guaranteed inventory source, a guaranteed order ID must be assigned to the inventory source.',
  },
)

export type GuaranteedOrder = Static<typeof GuaranteedOrderSchema>

export const HouseholdIncomeTargetingOptionDetailsSchema = Type.Object(
  {
    householdIncome: Type.Optional(
      Type.Union(
        [
          Type.Literal('HOUSEHOLD_INCOME_UNSPECIFIED'),
          Type.Literal('HOUSEHOLD_INCOME_UNKNOWN'),
          Type.Literal('HOUSEHOLD_INCOME_LOWER_50_PERCENT'),
          Type.Literal('HOUSEHOLD_INCOME_TOP_41_TO_50_PERCENT'),
          Type.Literal('HOUSEHOLD_INCOME_TOP_31_TO_40_PERCENT'),
          Type.Literal('HOUSEHOLD_INCOME_TOP_21_TO_30_PERCENT'),
          Type.Literal('HOUSEHOLD_INCOME_TOP_11_TO_20_PERCENT'),
          Type.Literal('HOUSEHOLD_INCOME_TOP_10_PERCENT'),
        ],
        { description: 'Output only. The household income of an audience.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'HouseholdIncomeTargetingOptionDetails',
    description:
      'Represents a targetable household income. This will be populated in the household_income_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_HOUSEHOLD_INCOME`.',
  },
)

export type HouseholdIncomeTargetingOptionDetails = Static<
  typeof HouseholdIncomeTargetingOptionDetailsSchema
>

export const InStreamAdSchema = Type.Object(
  {
    commonInStreamAttribute: Type.Optional(CommonInStreamAttributeSchema),
    customParameters: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'The custom parameters to pass custom values to tracking URL template.',
      }),
    ),
  },
  { ref: 'InStreamAd', description: 'Details for an in-stream ad.' },
)

export type InStreamAd = Static<typeof InStreamAdSchema>

export const InsertionOrderBudgetSegmentSchema = Type.Object(
  {
    budgetAmountMicros: Type.Optional(
      Type.String({
        description:
          'Required. The budget amount the insertion order will spend for the given date_range. The amount is in micros. Must be greater than 0. For example, 500000000 represents 500 standard units of the currency.',
      }),
    ),
    campaignBudgetId: Type.Optional(
      Type.String({
        description:
          'The budget_id of the campaign budget that this insertion order budget segment is a part of.',
      }),
    ),
    dateRange: Type.Optional(DateRangeSchema),
    description: Type.Optional(
      Type.String({
        description:
          'The budget segment description. It can be used to enter Purchase Order information for each budget segment and have that information printed on the invoices. Must be UTF-8 encoded.',
      }),
    ),
  },
  {
    ref: 'InsertionOrderBudgetSegment',
    description: 'Settings that control the budget of a single budget segment.',
  },
)

export type InsertionOrderBudgetSegment = Static<typeof InsertionOrderBudgetSegmentSchema>

export const InsertionOrderBudgetSchema = Type.Object(
  {
    automationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('INSERTION_ORDER_AUTOMATION_TYPE_UNSPECIFIED'),
          Type.Literal('INSERTION_ORDER_AUTOMATION_TYPE_BUDGET'),
          Type.Literal('INSERTION_ORDER_AUTOMATION_TYPE_NONE'),
          Type.Literal('INSERTION_ORDER_AUTOMATION_TYPE_BID_BUDGET'),
        ],
        {
          description:
            'The type of automation used to manage bid and budget for the insertion order. If this field is unspecified in creation, the value defaults to `INSERTION_ORDER_AUTOMATION_TYPE_NONE`.',
        },
      ),
    ),
    budgetSegments: Type.Optional(
      Type.Array(InsertionOrderBudgetSegmentSchema, {
        description:
          'Required. The list of budget segments. Use a budget segment to specify a specific budget for a given period of time an insertion order is running.',
      }),
    ),
    budgetUnit: Type.Optional(
      Type.Union(
        [
          Type.Literal('BUDGET_UNIT_UNSPECIFIED'),
          Type.Literal('BUDGET_UNIT_CURRENCY'),
          Type.Literal('BUDGET_UNIT_IMPRESSIONS'),
        ],
        {
          description:
            'Required. Immutable. The budget unit specifies whether the budget is currency based or impression based.',
        },
      ),
    ),
  },
  {
    ref: 'InsertionOrderBudget',
    description: 'Settings that control how insertion order budget is allocated.',
  },
)

export type InsertionOrderBudget = Static<typeof InsertionOrderBudgetSchema>

export const InsertionOrderSchema = Type.Object(
  {
    advertiserId: Type.Optional(
      Type.String({
        description: 'Output only. The unique ID of the advertiser the insertion order belongs to.',
        readOnly: true,
      }),
    ),
    bidStrategy: Type.Optional(BiddingStrategySchema),
    billableOutcome: Type.Optional(
      Type.Union(
        [
          Type.Literal('BILLABLE_OUTCOME_UNSPECIFIED'),
          Type.Literal('BILLABLE_OUTCOME_PAY_PER_IMPRESSION'),
          Type.Literal('BILLABLE_OUTCOME_PAY_PER_CLICK'),
          Type.Literal('BILLABLE_OUTCOME_PAY_PER_VIEWABLE_IMPRESSION'),
        ],
        { description: 'Immutable. The billable outcome of the insertion order.' },
      ),
    ),
    budget: Type.Optional(InsertionOrderBudgetSchema),
    campaignId: Type.Optional(
      Type.String({
        description:
          'Required. Immutable. The unique ID of the campaign that the insertion order belongs to.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Required. The display name of the insertion order. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      }),
    ),
    entityStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('ENTITY_STATUS_UNSPECIFIED'),
          Type.Literal('ENTITY_STATUS_ACTIVE'),
          Type.Literal('ENTITY_STATUS_ARCHIVED'),
          Type.Literal('ENTITY_STATUS_DRAFT'),
          Type.Literal('ENTITY_STATUS_PAUSED'),
          Type.Literal('ENTITY_STATUS_SCHEDULED_FOR_DELETION'),
        ],
        {
          description:
            'Required. Controls whether or not the insertion order can spend its budget and bid on inventory. * For CreateInsertionOrder method, only `ENTITY_STATUS_DRAFT` is allowed. To activate an insertion order, use UpdateInsertionOrder method and update the status to `ENTITY_STATUS_ACTIVE` after creation. * An insertion order cannot be changed back to `ENTITY_STATUS_DRAFT` status from any other status. * An insertion order cannot be set to `ENTITY_STATUS_ACTIVE` if its parent campaign is not active.',
        },
      ),
    ),
    frequencyCap: Type.Optional(FrequencyCapSchema),
    insertionOrderId: Type.Optional(
      Type.String({
        description: 'Output only. The unique ID of the insertion order. Assigned by the system.',
        readOnly: true,
      }),
    ),
    insertionOrderType: Type.Optional(
      Type.Union(
        [
          Type.Literal('INSERTION_ORDER_TYPE_UNSPECIFIED'),
          Type.Literal('RTB'),
          Type.Literal('OVER_THE_TOP'),
        ],
        {
          description:
            'The type of insertion order. If this field is unspecified in creation, the value defaults to `RTB`.',
        },
      ),
    ),
    integrationDetails: Type.Optional(IntegrationDetailsSchema),
    name: Type.Optional(
      Type.String({
        description: 'Output only. The resource name of the insertion order.',
        readOnly: true,
      }),
    ),
    pacing: Type.Optional(PacingSchema),
    partnerCosts: Type.Optional(
      Type.Array(PartnerCostSchema, {
        description:
          'The partner costs associated with the insertion order. If absent or empty in CreateInsertionOrder method, the newly created insertion order will inherit partner costs from the partner settings.',
      }),
    ),
    performanceGoal: Type.Optional(PerformanceGoalSchema),
    reservationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('RESERVATION_TYPE_UNSPECIFIED'),
          Type.Literal('RESERVATION_TYPE_NOT_GUARANTEED'),
          Type.Literal('RESERVATION_TYPE_PROGRAMMATIC_GUARANTEED'),
          Type.Literal('RESERVATION_TYPE_TAG_GUARANTEED'),
          Type.Literal('RESERVATION_TYPE_PETRA_VIRAL'),
          Type.Literal('RESERVATION_TYPE_INSTANT_RESERVE'),
        ],
        {
          description: 'Output only. The reservation type of the insertion order.',
          readOnly: true,
        },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({
        description:
          'Output only. The timestamp when the insertion order was last updated. Assigned by the system.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'InsertionOrder', description: 'A single insertion order.' },
)

export type InsertionOrder = Static<typeof InsertionOrderSchema>

export const MoneySchema = Type.Object(
  {
    currencyCode: Type.Optional(
      Type.String({ description: 'The three-letter currency code defined in ISO 4217.' }),
    ),
    nanos: Type.Optional(
      Type.Integer({
        description:
          'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
      }),
    ),
    units: Type.Optional(
      Type.String({
        description:
          'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
      }),
    ),
  },
  { ref: 'Money', description: 'Represents an amount of money with its currency type.' },
)

export type Money = Static<typeof MoneySchema>

export const RateDetailsSchema = Type.Object(
  {
    inventorySourceRateType: Type.Optional(
      Type.Union(
        [
          Type.Literal('INVENTORY_SOURCE_RATE_TYPE_UNSPECIFIED'),
          Type.Literal('INVENTORY_SOURCE_RATE_TYPE_CPM_FIXED'),
          Type.Literal('INVENTORY_SOURCE_RATE_TYPE_CPM_FLOOR'),
          Type.Literal('INVENTORY_SOURCE_RATE_TYPE_CPD'),
          Type.Literal('INVENTORY_SOURCE_RATE_TYPE_FLAT'),
        ],
        {
          description:
            'The rate type. Acceptable values are `INVENTORY_SOURCE_RATE_TYPE_CPM_FIXED`, `INVENTORY_SOURCE_RATE_TYPE_CPM_FLOOR`, and `INVENTORY_SOURCE_RATE_TYPE_CPD`.',
        },
      ),
    ),
    minimumSpend: Type.Optional(MoneySchema),
    rate: Type.Optional(MoneySchema),
    unitsPurchased: Type.Optional(
      Type.String({
        description:
          'Required for guaranteed inventory sources. The number of impressions guaranteed by the seller.',
      }),
    ),
  },
  { ref: 'RateDetails', description: 'The rate related settings of the inventory source.' },
)

export type RateDetails = Static<typeof RateDetailsSchema>

export const InventorySourceAccessorsAdvertiserAccessorsSchema = Type.Object(
  {
    advertiserIds: Type.Optional(
      Type.Array(Type.String(), { description: 'The IDs of the advertisers.' }),
    ),
  },
  {
    ref: 'InventorySourceAccessorsAdvertiserAccessors',
    description: 'The advertisers with access to the inventory source.',
  },
)

export type InventorySourceAccessorsAdvertiserAccessors = Static<
  typeof InventorySourceAccessorsAdvertiserAccessorsSchema
>

export const InventorySourceAccessorsPartnerAccessorSchema = Type.Object(
  { partnerId: Type.Optional(Type.String({ description: 'The ID of the partner.' })) },
  {
    ref: 'InventorySourceAccessorsPartnerAccessor',
    description: 'The partner with access to the inventory source.',
  },
)

export type InventorySourceAccessorsPartnerAccessor = Static<
  typeof InventorySourceAccessorsPartnerAccessorSchema
>

export const InventorySourceAccessorsSchema = Type.Object(
  {
    advertisers: Type.Optional(InventorySourceAccessorsAdvertiserAccessorsSchema),
    partner: Type.Optional(InventorySourceAccessorsPartnerAccessorSchema),
  },
  {
    ref: 'InventorySourceAccessors',
    description: 'The partner or advertisers with access to the inventory source.',
  },
)

export type InventorySourceAccessors = Static<typeof InventorySourceAccessorsSchema>

export const InventorySourceStatusSchema = Type.Object(
  {
    configStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('INVENTORY_SOURCE_CONFIG_STATUS_UNSPECIFIED'),
          Type.Literal('INVENTORY_SOURCE_CONFIG_STATUS_PENDING'),
          Type.Literal('INVENTORY_SOURCE_CONFIG_STATUS_COMPLETED'),
        ],
        {
          description:
            'Output only. The configuration status of the inventory source. Only applicable for guaranteed inventory sources. Acceptable values are `INVENTORY_SOURCE_CONFIG_STATUS_PENDING` and `INVENTORY_SOURCE_CONFIG_STATUS_COMPLETED`. An inventory source must be configured (fill in the required fields, choose creatives, and select a default campaign) before it can serve.',
          readOnly: true,
        },
      ),
    ),
    entityPauseReason: Type.Optional(
      Type.String({
        description:
          'The user-provided reason for pausing this inventory source. Must not exceed 100 characters. Only applicable when entity_status is set to `ENTITY_STATUS_PAUSED`.',
      }),
    ),
    entityStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('ENTITY_STATUS_UNSPECIFIED'),
          Type.Literal('ENTITY_STATUS_ACTIVE'),
          Type.Literal('ENTITY_STATUS_ARCHIVED'),
          Type.Literal('ENTITY_STATUS_DRAFT'),
          Type.Literal('ENTITY_STATUS_PAUSED'),
          Type.Literal('ENTITY_STATUS_SCHEDULED_FOR_DELETION'),
        ],
        {
          description:
            'Whether or not the inventory source is servable. Acceptable values are `ENTITY_STATUS_ACTIVE`, `ENTITY_STATUS_ARCHIVED`, and `ENTITY_STATUS_PAUSED`. Default value is `ENTITY_STATUS_ACTIVE`.',
        },
      ),
    ),
    sellerPauseReason: Type.Optional(
      Type.String({
        description:
          'Output only. The seller-provided reason for pausing this inventory source. Only applicable for inventory sources synced directly from the publishers and when seller_status is set to `ENTITY_STATUS_PAUSED`.',
        readOnly: true,
      }),
    ),
    sellerStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('ENTITY_STATUS_UNSPECIFIED'),
          Type.Literal('ENTITY_STATUS_ACTIVE'),
          Type.Literal('ENTITY_STATUS_ARCHIVED'),
          Type.Literal('ENTITY_STATUS_DRAFT'),
          Type.Literal('ENTITY_STATUS_PAUSED'),
          Type.Literal('ENTITY_STATUS_SCHEDULED_FOR_DELETION'),
        ],
        {
          description:
            'Output only. The status set by the seller for the inventory source. Only applicable for inventory sources synced directly from the publishers. Acceptable values are `ENTITY_STATUS_ACTIVE` and `ENTITY_STATUS_PAUSED`.',
          readOnly: true,
        },
      ),
    ),
  },
  {
    ref: 'InventorySourceStatus',
    description: 'The status related settings of the inventory source.',
  },
)

export type InventorySourceStatus = Static<typeof InventorySourceStatusSchema>

export const TimeRangeSchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({ description: 'Required. The upper bound of a time range, inclusive.' }),
    ),
    startTime: Type.Optional(
      Type.String({ description: 'Required. The lower bound of a time range, inclusive.' }),
    ),
  },
  { ref: 'TimeRange', description: 'A time range.' },
)

export type TimeRange = Static<typeof TimeRangeSchema>

export const InventorySourceSchema = Type.Object(
  {
    commitment: Type.Optional(
      Type.Union(
        [
          Type.Literal('INVENTORY_SOURCE_COMMITMENT_UNSPECIFIED'),
          Type.Literal('INVENTORY_SOURCE_COMMITMENT_GUARANTEED'),
          Type.Literal('INVENTORY_SOURCE_COMMITMENT_NON_GUARANTEED'),
        ],
        {
          description: 'Whether the inventory source has a guaranteed or non-guaranteed delivery.',
        },
      ),
    ),
    creativeConfigs: Type.Optional(
      Type.Array(CreativeConfigSchema, {
        description:
          'The creative requirements of the inventory source. Not applicable for auction packages.',
      }),
    ),
    dealId: Type.Optional(
      Type.String({
        description:
          'The ID in the exchange space that uniquely identifies the inventory source. Must be unique across buyers within each exchange but not necessarily unique across exchanges.',
      }),
    ),
    deliveryMethod: Type.Optional(
      Type.Union(
        [
          Type.Literal('INVENTORY_SOURCE_DELIVERY_METHOD_UNSPECIFIED'),
          Type.Literal('INVENTORY_SOURCE_DELIVERY_METHOD_PROGRAMMATIC'),
          Type.Literal('INVENTORY_SOURCE_DELIVERY_METHOD_TAG'),
        ],
        {
          description:
            'The delivery method of the inventory source. * For non-guaranteed inventory sources, the only acceptable value is `INVENTORY_SOURCE_DELIVERY_METHOD_PROGRAMMATIC`. * For guaranteed inventory sources, acceptable values are `INVENTORY_SOURCE_DELIVERY_METHOD_TAG` and `INVENTORY_SOURCE_DELIVERY_METHOD_PROGRAMMATIC`.',
        },
      ),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'The display name of the inventory source. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      }),
    ),
    exchange: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCHANGE_UNSPECIFIED'),
          Type.Literal('EXCHANGE_GOOGLE_AD_MANAGER'),
          Type.Literal('EXCHANGE_APPNEXUS'),
          Type.Literal('EXCHANGE_BRIGHTROLL'),
          Type.Literal('EXCHANGE_ADFORM'),
          Type.Literal('EXCHANGE_ADMETA'),
          Type.Literal('EXCHANGE_ADMIXER'),
          Type.Literal('EXCHANGE_ADSMOGO'),
          Type.Literal('EXCHANGE_ADSWIZZ'),
          Type.Literal('EXCHANGE_BIDSWITCH'),
          Type.Literal('EXCHANGE_BRIGHTROLL_DISPLAY'),
          Type.Literal('EXCHANGE_CADREON'),
          Type.Literal('EXCHANGE_DAILYMOTION'),
          Type.Literal('EXCHANGE_FIVE'),
          Type.Literal('EXCHANGE_FLUCT'),
          Type.Literal('EXCHANGE_FREEWHEEL'),
          Type.Literal('EXCHANGE_GENIEE'),
          Type.Literal('EXCHANGE_GUMGUM'),
          Type.Literal('EXCHANGE_IMOBILE'),
          Type.Literal('EXCHANGE_IBILLBOARD'),
          Type.Literal('EXCHANGE_IMPROVE_DIGITAL'),
          Type.Literal('EXCHANGE_INDEX'),
          Type.Literal('EXCHANGE_KARGO'),
          Type.Literal('EXCHANGE_MICROAD'),
          Type.Literal('EXCHANGE_MOPUB'),
          Type.Literal('EXCHANGE_NEND'),
          Type.Literal('EXCHANGE_ONE_BY_AOL_DISPLAY'),
          Type.Literal('EXCHANGE_ONE_BY_AOL_MOBILE'),
          Type.Literal('EXCHANGE_ONE_BY_AOL_VIDEO'),
          Type.Literal('EXCHANGE_OOYALA'),
          Type.Literal('EXCHANGE_OPENX'),
          Type.Literal('EXCHANGE_PERMODO'),
          Type.Literal('EXCHANGE_PLATFORMONE'),
          Type.Literal('EXCHANGE_PLATFORMID'),
          Type.Literal('EXCHANGE_PUBMATIC'),
          Type.Literal('EXCHANGE_PULSEPOINT'),
          Type.Literal('EXCHANGE_REVENUEMAX'),
          Type.Literal('EXCHANGE_RUBICON'),
          Type.Literal('EXCHANGE_SMARTCLIP'),
          Type.Literal('EXCHANGE_SMARTRTB'),
          Type.Literal('EXCHANGE_SMARTSTREAMTV'),
          Type.Literal('EXCHANGE_SOVRN'),
          Type.Literal('EXCHANGE_SPOTXCHANGE'),
          Type.Literal('EXCHANGE_STROER'),
          Type.Literal('EXCHANGE_TEADSTV'),
          Type.Literal('EXCHANGE_TELARIA'),
          Type.Literal('EXCHANGE_TVN'),
          Type.Literal('EXCHANGE_UNITED'),
          Type.Literal('EXCHANGE_YIELDLAB'),
          Type.Literal('EXCHANGE_YIELDMO'),
          Type.Literal('EXCHANGE_UNRULYX'),
          Type.Literal('EXCHANGE_OPEN8'),
          Type.Literal('EXCHANGE_TRITON'),
          Type.Literal('EXCHANGE_TRIPLELIFT'),
          Type.Literal('EXCHANGE_TABOOLA'),
          Type.Literal('EXCHANGE_INMOBI'),
          Type.Literal('EXCHANGE_SMAATO'),
          Type.Literal('EXCHANGE_AJA'),
          Type.Literal('EXCHANGE_SUPERSHIP'),
          Type.Literal('EXCHANGE_NEXSTAR_DIGITAL'),
          Type.Literal('EXCHANGE_WAZE'),
          Type.Literal('EXCHANGE_SOUNDCAST'),
          Type.Literal('EXCHANGE_SHARETHROUGH'),
          Type.Literal('EXCHANGE_FYBER'),
          Type.Literal('EXCHANGE_RED_FOR_PUBLISHERS'),
          Type.Literal('EXCHANGE_MEDIANET'),
          Type.Literal('EXCHANGE_TAPJOY'),
          Type.Literal('EXCHANGE_VISTAR'),
          Type.Literal('EXCHANGE_DAX'),
          Type.Literal('EXCHANGE_JCD'),
          Type.Literal('EXCHANGE_PLACE_EXCHANGE'),
          Type.Literal('EXCHANGE_APPLOVIN'),
          Type.Literal('EXCHANGE_CONNATIX'),
          Type.Literal('EXCHANGE_RESET_DIGITAL'),
          Type.Literal('EXCHANGE_HIVESTACK'),
        ],
        { description: 'The exchange to which the inventory source belongs.' },
      ),
    ),
    guaranteedOrderId: Type.Optional(
      Type.String({
        description:
          'Immutable. The ID of the guaranteed order that this inventory source belongs to. Only applicable when commitment is `INVENTORY_SOURCE_COMMITMENT_GUARANTEED`.',
      }),
    ),
    inventorySourceId: Type.Optional(
      Type.String({
        description: 'Output only. The unique ID of the inventory source. Assigned by the system.',
        readOnly: true,
      }),
    ),
    inventorySourceProductType: Type.Optional(
      Type.Union(
        [
          Type.Literal('INVENTORY_SOURCE_PRODUCT_TYPE_UNSPECIFIED'),
          Type.Literal('PREFERRED_DEAL'),
          Type.Literal('PRIVATE_AUCTION'),
          Type.Literal('PROGRAMMATIC_GUARANTEED'),
          Type.Literal('TAG_GUARANTEED'),
          Type.Literal('YOUTUBE_RESERVE'),
          Type.Literal('INSTANT_RESERVE'),
          Type.Literal('GUARANTEED_PACKAGE'),
          Type.Literal('PROGRAMMATIC_TV'),
          Type.Literal('AUCTION_PACKAGE'),
        ],
        {
          description:
            'Output only. The product type of the inventory source, denoting the way through which it sells inventory.',
          readOnly: true,
        },
      ),
    ),
    inventorySourceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('INVENTORY_SOURCE_TYPE_UNSPECIFIED'),
          Type.Literal('INVENTORY_SOURCE_TYPE_PRIVATE'),
          Type.Literal('INVENTORY_SOURCE_TYPE_AUCTION_PACKAGE'),
        ],
        { description: 'Denotes the type of the inventory source.' },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Output only. The resource name of the inventory source.',
        readOnly: true,
      }),
    ),
    publisherName: Type.Optional(
      Type.String({ description: 'The publisher/seller name of the inventory source.' }),
    ),
    rateDetails: Type.Optional(RateDetailsSchema),
    readAdvertiserIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Output only. The IDs of advertisers with read-only access to the inventory source.',
        readOnly: true,
      }),
    ),
    readPartnerIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Output only. The IDs of partners with read-only access to the inventory source. All advertisers of partners in this field inherit read-only access to the inventory source.',
        readOnly: true,
      }),
    ),
    readWriteAccessors: Type.Optional(InventorySourceAccessorsSchema),
    status: Type.Optional(InventorySourceStatusSchema),
    subSitePropertyId: Type.Optional(
      Type.String({
        description:
          'Immutable. The unique ID of the sub-site property assigned to this inventory source.',
      }),
    ),
    timeRange: Type.Optional(TimeRangeSchema),
    updateTime: Type.Optional(
      Type.String({
        description:
          'Output only. The timestamp when the inventory source was last updated. Assigned by the system.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'InventorySource', description: 'An inventory source.' },
)

export type InventorySource = Static<typeof InventorySourceSchema>

export const InventorySourceGroupSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'Required. The display name of the inventory source group. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      }),
    ),
    inventorySourceGroupId: Type.Optional(
      Type.String({
        description:
          'Output only. The unique ID of the inventory source group. Assigned by the system.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Output only. The resource name of the inventory source group.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'InventorySourceGroup', description: 'A collection of targetable inventory sources.' },
)

export type InventorySourceGroup = Static<typeof InventorySourceGroupSchema>

export const InvoiceSchema = Type.Object(
  {
    budgetInvoiceGroupingId: Type.Optional(
      Type.String({
        description:
          'The budget grouping ID for this invoice. This field will only be set if the invoice level of the corresponding billing profile was set to "Budget invoice grouping ID".',
      }),
    ),
    budgetSummaries: Type.Optional(
      Type.Array(BudgetSummarySchema, {
        description:
          'The list of summarized information for each budget associated with this invoice. This field will only be set if the invoice detail level of the corresponding billing profile was set to "Budget level PO".',
      }),
    ),
    correctedInvoiceId: Type.Optional(
      Type.String({
        description:
          'The ID of the original invoice being adjusted by this invoice, if applicable. May appear on the invoice PDF as `Reference invoice number`. If replaced_invoice_ids is set, this field will be empty.',
      }),
    ),
    currencyCode: Type.Optional(
      Type.String({ description: 'The currency used in the invoice in ISO 4217 format.' }),
    ),
    displayName: Type.Optional(Type.String({ description: 'The display name of the invoice.' })),
    dueDate: Type.Optional(DateSchema),
    invoiceId: Type.Optional(Type.String({ description: 'The unique ID of the invoice.' })),
    invoiceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('INVOICE_TYPE_UNSPECIFIED'),
          Type.Literal('INVOICE_TYPE_CREDIT'),
          Type.Literal('INVOICE_TYPE_INVOICE'),
        ],
        { description: 'The type of invoice document.' },
      ),
    ),
    issueDate: Type.Optional(DateSchema),
    name: Type.Optional(Type.String({ description: 'The resource name of the invoice.' })),
    nonBudgetMicros: Type.Optional(
      Type.String({
        description:
          "The total amount of costs or adjustments not tied to a particular budget, in micros of the invoice's currency. For example, if currency_code is `USD`, then 1000000 represents one US dollar.",
      }),
    ),
    paymentsAccountId: Type.Optional(
      Type.String({
        description:
          'The ID of the payments account the invoice belongs to. Appears on the invoice PDF as `Billing Account Number`.',
      }),
    ),
    paymentsProfileId: Type.Optional(
      Type.String({
        description:
          'The ID of the payments profile the invoice belongs to. Appears on the invoice PDF as `Billing ID`.',
      }),
    ),
    pdfUrl: Type.Optional(
      Type.String({
        description:
          'The URL to download a PDF copy of the invoice. This URL is user specific and requires a valid OAuth 2.0 access token to access. The access token must be provided in an `Authorization: Bearer` HTTP header and be authorized for one of the following scopes: * `https://www.googleapis.com/auth/display-video-mediaplanning` * `https://www.googleapis.com/auth/display-video` The URL will be valid for 7 days after retrieval of this invoice object or until this invoice is retrieved again.',
      }),
    ),
    purchaseOrderNumber: Type.Optional(
      Type.String({ description: 'Purchase order number associated with the invoice.' }),
    ),
    replacedInvoiceIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The ID(s) of any originally issued invoice that is being cancelled by this invoice, if applicable. Multiple invoices may be listed if those invoices are being consolidated into a single invoice. May appear on invoice PDF as `Replaced invoice numbers`. If corrected_invoice_id is set, this field will be empty.',
      }),
    ),
    serviceDateRange: Type.Optional(DateRangeSchema),
    subtotalAmountMicros: Type.Optional(
      Type.String({
        description:
          "The pre-tax subtotal amount, in micros of the invoice's currency. For example, if currency_code is `USD`, then 1000000 represents one US dollar.",
      }),
    ),
    totalAmountMicros: Type.Optional(
      Type.String({
        description:
          "The invoice total amount, in micros of the invoice's currency. For example, if currency_code is `USD`, then 1000000 represents one US dollar.",
      }),
    ),
    totalTaxAmountMicros: Type.Optional(
      Type.String({
        description:
          "The sum of all taxes in invoice, in micros of the invoice's currency. For example, if currency_code is `USD`, then 1000000 represents one US dollar.",
      }),
    ),
  },
  { ref: 'Invoice', description: 'A single invoice.' },
)

export type Invoice = Static<typeof InvoiceSchema>

export const LanguageTargetingOptionDetailsSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description: 'Output only. The display name of the language (e.g., "French").',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'LanguageTargetingOptionDetails',
    description:
      'Represents a targetable language. This will be populated in the language_details field when targeting_type is `TARGETING_TYPE_LANGUAGE`.',
  },
)

export type LanguageTargetingOptionDetails = Static<typeof LanguageTargetingOptionDetailsSchema>

export const ListAdvertiserAssignedTargetingOptionsResponseSchema = Type.Object(
  {
    assignedTargetingOptions: Type.Optional(
      Type.Array(AssignedTargetingOptionSchema, {
        description: 'The list of assigned targeting options. This list will be absent if empty.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent ListAdvertiserAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
      }),
    ),
  },
  {
    ref: 'ListAdvertiserAssignedTargetingOptionsResponse',
    description: 'Response message for ListAdvertiserAssignedTargetingOptions.',
  },
)

export type ListAdvertiserAssignedTargetingOptionsResponse = Static<
  typeof ListAdvertiserAssignedTargetingOptionsResponseSchema
>

export const ListAdvertisersResponseSchema = Type.Object(
  {
    advertisers: Type.Optional(
      Type.Array(AdvertiserSchema, {
        description: 'The list of advertisers. This list will be absent if empty.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListAdvertisers` method to retrieve the next page of results.',
      }),
    ),
  },
  { ref: 'ListAdvertisersResponse' },
)

export type ListAdvertisersResponse = Static<typeof ListAdvertisersResponseSchema>

export const ListAssignedInventorySourcesResponseSchema = Type.Object(
  {
    assignedInventorySources: Type.Optional(
      Type.Array(AssignedInventorySourceSchema, {
        description: 'The list of assigned inventory sources. This list will be absent if empty.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListAssignedInventorySources` method to retrieve the next page of results.',
      }),
    ),
  },
  {
    ref: 'ListAssignedInventorySourcesResponse',
    description:
      'Response message for AssignedInventorySourceService.ListAssignedInventorySources.',
  },
)

export type ListAssignedInventorySourcesResponse = Static<
  typeof ListAssignedInventorySourcesResponseSchema
>

export const ListAssignedLocationsResponseSchema = Type.Object(
  {
    assignedLocations: Type.Optional(
      Type.Array(AssignedLocationSchema, {
        description: 'The list of assigned locations. This list will be absent if empty.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListAssignedLocations` method to retrieve the next page of results.',
      }),
    ),
  },
  {
    ref: 'ListAssignedLocationsResponse',
    description: 'Response message for AssignedLocationService.ListAssignedLocations.',
  },
)

export type ListAssignedLocationsResponse = Static<typeof ListAssignedLocationsResponseSchema>

export const ListCampaignAssignedTargetingOptionsResponseSchema = Type.Object(
  {
    assignedTargetingOptions: Type.Optional(
      Type.Array(AssignedTargetingOptionSchema, {
        description: 'The list of assigned targeting options. This list will be absent if empty.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent ListCampaignAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
      }),
    ),
  },
  {
    ref: 'ListCampaignAssignedTargetingOptionsResponse',
    description: 'Response message for ListCampaignAssignedTargetingOptions.',
  },
)

export type ListCampaignAssignedTargetingOptionsResponse = Static<
  typeof ListCampaignAssignedTargetingOptionsResponseSchema
>

export const ListCampaignsResponseSchema = Type.Object(
  {
    campaigns: Type.Optional(
      Type.Array(CampaignSchema, {
        description: 'The list of campaigns. This list will be absent if empty.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListCampaigns` method to retrieve the next page of results.',
      }),
    ),
  },
  { ref: 'ListCampaignsResponse' },
)

export type ListCampaignsResponse = Static<typeof ListCampaignsResponseSchema>

export const ListChannelsResponseSchema = Type.Object(
  {
    channels: Type.Optional(
      Type.Array(ChannelSchema, {
        description: 'The list of channels. This list will be absent if empty.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListChannels` method to retrieve the next page of results.',
      }),
    ),
  },
  { ref: 'ListChannelsResponse' },
)

export type ListChannelsResponse = Static<typeof ListChannelsResponseSchema>

export const ListCombinedAudiencesResponseSchema = Type.Object(
  {
    combinedAudiences: Type.Optional(
      Type.Array(CombinedAudienceSchema, {
        description: 'The list of combined audiences. This list will be absent if empty.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListCombinedAudiences` method to retrieve the next page of results.',
      }),
    ),
  },
  { ref: 'ListCombinedAudiencesResponse' },
)

export type ListCombinedAudiencesResponse = Static<typeof ListCombinedAudiencesResponseSchema>

export const ListCreativesResponseSchema = Type.Object(
  {
    creatives: Type.Optional(
      Type.Array(CreativeSchema, {
        description: 'The list of creatives. This list will be absent if empty.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListCreativesRequest` method to retrieve the next page of results. If this field is null, it means this is the last page.',
      }),
    ),
  },
  { ref: 'ListCreativesResponse' },
)

export type ListCreativesResponse = Static<typeof ListCreativesResponseSchema>

export const ListCustomBiddingAlgorithmsResponseSchema = Type.Object(
  {
    customBiddingAlgorithms: Type.Optional(
      Type.Array(CustomBiddingAlgorithmSchema, {
        description: 'The list of custom bidding algorithms. This list will be absent if empty.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListCustomBiddingAlgorithmsRequest` method to retrieve the next page of results. If this field is null, it means this is the last page.',
      }),
    ),
  },
  { ref: 'ListCustomBiddingAlgorithmsResponse' },
)

export type ListCustomBiddingAlgorithmsResponse = Static<
  typeof ListCustomBiddingAlgorithmsResponseSchema
>

export const ListCustomBiddingScriptsResponseSchema = Type.Object(
  {
    customBiddingScripts: Type.Optional(
      Type.Array(CustomBiddingScriptSchema, {
        description: 'The list of custom bidding scripts. This list will be absent if empty.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListCustomBiddingScriptsRequest` method to retrieve the next page of results. If this field is null, it means this is the last page.',
      }),
    ),
  },
  { ref: 'ListCustomBiddingScriptsResponse' },
)

export type ListCustomBiddingScriptsResponse = Static<typeof ListCustomBiddingScriptsResponseSchema>

export const ListCustomListsResponseSchema = Type.Object(
  {
    customLists: Type.Optional(
      Type.Array(CustomListSchema, {
        description: 'The list of custom lists. This list will be absent if empty.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListCustomLists` method to retrieve the next page of results.',
      }),
    ),
  },
  { ref: 'ListCustomListsResponse' },
)

export type ListCustomListsResponse = Static<typeof ListCustomListsResponseSchema>

export const ListFirstAndThirdPartyAudiencesResponseSchema = Type.Object(
  {
    firstAndThirdPartyAudiences: Type.Optional(
      Type.Array(FirstAndThirdPartyAudienceSchema, {
        description:
          'The list of first and third party audiences. Audience size properties will not be included. This list will be absent if empty.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListFirstAndThirdPartyAudiences` method to retrieve the next page of results.',
      }),
    ),
  },
  { ref: 'ListFirstAndThirdPartyAudiencesResponse' },
)

export type ListFirstAndThirdPartyAudiencesResponse = Static<
  typeof ListFirstAndThirdPartyAudiencesResponseSchema
>

export const ListGoogleAudiencesResponseSchema = Type.Object(
  {
    googleAudiences: Type.Optional(
      Type.Array(GoogleAudienceSchema, {
        description: 'The list of Google audiences. This list will be absent if empty.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListGoogleAudiences` method to retrieve the next page of results.',
      }),
    ),
  },
  { ref: 'ListGoogleAudiencesResponse' },
)

export type ListGoogleAudiencesResponse = Static<typeof ListGoogleAudiencesResponseSchema>

export const ListGuaranteedOrdersResponseSchema = Type.Object(
  {
    guaranteedOrders: Type.Optional(
      Type.Array(GuaranteedOrderSchema, {
        description: 'The list of guaranteed orders. This list will be absent if empty.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListGuaranteedOrders` method to retrieve the next page of results.',
      }),
    ),
  },
  { ref: 'ListGuaranteedOrdersResponse' },
)

export type ListGuaranteedOrdersResponse = Static<typeof ListGuaranteedOrdersResponseSchema>

export const ListInsertionOrderAssignedTargetingOptionsResponseSchema = Type.Object(
  {
    assignedTargetingOptions: Type.Optional(
      Type.Array(AssignedTargetingOptionSchema, {
        description: 'The list of assigned targeting options. This list will be absent if empty.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent ListInsertionOrderAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
      }),
    ),
  },
  {
    ref: 'ListInsertionOrderAssignedTargetingOptionsResponse',
    description: 'Response message for ListInsertionOrderAssignedTargetingOptions.',
  },
)

export type ListInsertionOrderAssignedTargetingOptionsResponse = Static<
  typeof ListInsertionOrderAssignedTargetingOptionsResponseSchema
>

export const ListInsertionOrdersResponseSchema = Type.Object(
  {
    insertionOrders: Type.Optional(
      Type.Array(InsertionOrderSchema, {
        description: 'The list of insertion orders. This list will be absent if empty.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListInsertionOrders` method to retrieve the next page of results.',
      }),
    ),
  },
  { ref: 'ListInsertionOrdersResponse' },
)

export type ListInsertionOrdersResponse = Static<typeof ListInsertionOrdersResponseSchema>

export const ListInventorySourceGroupsResponseSchema = Type.Object(
  {
    inventorySourceGroups: Type.Optional(
      Type.Array(InventorySourceGroupSchema, {
        description: 'The list of inventory source groups. This list will be absent if empty.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListInventorySourceGroups` method to retrieve the next page of results.',
      }),
    ),
  },
  {
    ref: 'ListInventorySourceGroupsResponse',
    description: 'Response message for InventorySourceGroupService.ListInventorySourceGroups.',
  },
)

export type ListInventorySourceGroupsResponse = Static<
  typeof ListInventorySourceGroupsResponseSchema
>

export const ListInventorySourcesResponseSchema = Type.Object(
  {
    inventorySources: Type.Optional(
      Type.Array(InventorySourceSchema, {
        description: 'The list of inventory sources. This list will be absent if empty.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListInventorySources` method to retrieve the next page of results.',
      }),
    ),
  },
  { ref: 'ListInventorySourcesResponse' },
)

export type ListInventorySourcesResponse = Static<typeof ListInventorySourcesResponseSchema>

export const ListInvoicesResponseSchema = Type.Object(
  {
    invoices: Type.Optional(
      Type.Array(InvoiceSchema, {
        description: 'The list of invoices. This list will be absent if empty.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListInvoices` method to retrieve the next page of results. This token will be absent if there are no more invoices to return.',
      }),
    ),
  },
  { ref: 'ListInvoicesResponse' },
)

export type ListInvoicesResponse = Static<typeof ListInvoicesResponseSchema>

export const ListLineItemAssignedTargetingOptionsResponseSchema = Type.Object(
  {
    assignedTargetingOptions: Type.Optional(
      Type.Array(AssignedTargetingOptionSchema, {
        description: 'The list of assigned targeting options. This list will be absent if empty.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent ListLineItemAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
      }),
    ),
  },
  {
    ref: 'ListLineItemAssignedTargetingOptionsResponse',
    description: 'Response message for ListLineItemAssignedTargetingOptions.',
  },
)

export type ListLineItemAssignedTargetingOptionsResponse = Static<
  typeof ListLineItemAssignedTargetingOptionsResponseSchema
>

export const ListLineItemsResponseSchema = Type.Object(
  {
    lineItems: Type.Optional(
      Type.Array(LineItemSchema, {
        description: 'The list of line items. This list will be absent if empty.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListLineItems` method to retrieve the next page of results.',
      }),
    ),
  },
  { ref: 'ListLineItemsResponse' },
)

export type ListLineItemsResponse = Static<typeof ListLineItemsResponseSchema>

export const LocationListSchema = Type.Object(
  {
    advertiserId: Type.Optional(
      Type.String({
        description:
          'Required. Immutable. The unique ID of the advertiser the location list belongs to.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Required. The display name of the location list. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      }),
    ),
    locationListId: Type.Optional(
      Type.String({
        description: 'Output only. The unique ID of the location list. Assigned by the system.',
        readOnly: true,
      }),
    ),
    locationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('TARGETING_LOCATION_TYPE_UNSPECIFIED'),
          Type.Literal('TARGETING_LOCATION_TYPE_PROXIMITY'),
          Type.Literal('TARGETING_LOCATION_TYPE_REGIONAL'),
        ],
        {
          description:
            'Required. Immutable. The type of location. All locations in the list will share this type.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Output only. The resource name of the location list.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'LocationList', description: 'A list of locations used for targeting.' },
)

export type LocationList = Static<typeof LocationListSchema>

export const ListLocationListsResponseSchema = Type.Object(
  {
    locationLists: Type.Optional(
      Type.Array(LocationListSchema, {
        description: 'The list of location lists. This list will be absent if empty.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListLocationLists` method to retrieve the next page of results.',
      }),
    ),
  },
  { ref: 'ListLocationListsResponse' },
)

export type ListLocationListsResponse = Static<typeof ListLocationListsResponseSchema>

export const ManualTriggerSchema = Type.Object(
  {
    activationDurationMinutes: Type.Optional(
      Type.String({
        description:
          'Required. The maximum duration of each activation in minutes. Must be between 1 and 360 inclusive. After this duration, the trigger will be automatically deactivated.',
      }),
    ),
    advertiserId: Type.Optional(
      Type.String({
        description:
          'Required. Immutable. The unique ID of the advertiser that the manual trigger belongs to.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Required. The display name of the manual trigger. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      }),
    ),
    latestActivationTime: Type.Optional(
      Type.String({
        description: "Output only. The timestamp of the trigger's latest activation.",
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Output only. The resource name of the manual trigger.',
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [Type.Literal('STATE_UNSPECIFIED'), Type.Literal('INACTIVE'), Type.Literal('ACTIVE')],
        {
          description:
            'Output only. The state of the manual trigger. Will be set to the `INACTIVE` state upon creation.',
          readOnly: true,
        },
      ),
    ),
    triggerId: Type.Optional(
      Type.String({
        description: 'Output only. The unique ID of the manual trigger.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'ManualTrigger', description: 'A single manual trigger in Display & Video 360.' },
)

export type ManualTrigger = Static<typeof ManualTriggerSchema>

export const ListManualTriggersResponseSchema = Type.Object(
  {
    manualTriggers: Type.Optional(
      Type.Array(ManualTriggerSchema, {
        description: 'The list of manual triggers. This list will be absent if empty.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListManualTriggers` method to retrieve the next page of results.',
      }),
    ),
  },
  { ref: 'ListManualTriggersResponse' },
)

export type ListManualTriggersResponse = Static<typeof ListManualTriggersResponseSchema>

export const NegativeKeywordListSchema = Type.Object(
  {
    advertiserId: Type.Optional(
      Type.String({
        description:
          'Output only. The unique ID of the advertiser the negative keyword list belongs to.',
        readOnly: true,
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Required. The display name of the negative keyword list. Must be UTF-8 encoded with a maximum size of 255 bytes.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Output only. The resource name of the negative keyword list.',
        readOnly: true,
      }),
    ),
    negativeKeywordListId: Type.Optional(
      Type.String({
        description:
          'Output only. The unique ID of the negative keyword list. Assigned by the system.',
        readOnly: true,
      }),
    ),
    targetedLineItemCount: Type.Optional(
      Type.String({
        description:
          'Output only. Number of line items that are directly targeting this negative keyword list.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'NegativeKeywordList', description: 'A list of negative keywords used for targeting.' },
)

export type NegativeKeywordList = Static<typeof NegativeKeywordListSchema>

export const ListNegativeKeywordListsResponseSchema = Type.Object(
  {
    negativeKeywordLists: Type.Optional(
      Type.Array(NegativeKeywordListSchema, {
        description: 'The list of negative keyword lists. This list will be absent if empty.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListNegativeKeywordLists` method to retrieve the next page of results.',
      }),
    ),
  },
  {
    ref: 'ListNegativeKeywordListsResponse',
    description: 'Response message for NegativeKeywordListService.ListNegativeKeywordLists.',
  },
)

export type ListNegativeKeywordListsResponse = Static<typeof ListNegativeKeywordListsResponseSchema>

export const ListNegativeKeywordsResponseSchema = Type.Object(
  {
    negativeKeywords: Type.Optional(
      Type.Array(NegativeKeywordSchema, {
        description: 'The list of negative keywords. This list will be absent if empty.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListNegativeKeywords` method to retrieve the next page of results.',
      }),
    ),
  },
  {
    ref: 'ListNegativeKeywordsResponse',
    description: 'Response message for NegativeKeywordService.ListNegativeKeywords.',
  },
)

export type ListNegativeKeywordsResponse = Static<typeof ListNegativeKeywordsResponseSchema>

export const ListPartnerAssignedTargetingOptionsResponseSchema = Type.Object(
  {
    assignedTargetingOptions: Type.Optional(
      Type.Array(AssignedTargetingOptionSchema, {
        description: 'The list of assigned targeting options. This list will be absent if empty.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent ListPartnerAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
      }),
    ),
  },
  { ref: 'ListPartnerAssignedTargetingOptionsResponse' },
)

export type ListPartnerAssignedTargetingOptionsResponse = Static<
  typeof ListPartnerAssignedTargetingOptionsResponseSchema
>

export const MeasurementConfigSchema = Type.Object(
  {
    dv360ToCmCostReportingEnabled: Type.Optional(
      Type.Boolean({ description: 'Whether or not to report DV360 cost to CM360.' }),
    ),
    dv360ToCmDataSharingEnabled: Type.Optional(
      Type.Boolean({
        description: 'Whether or not to include DV360 data in CM360 data transfer reports.',
      }),
    ),
  },
  { ref: 'MeasurementConfig', description: 'Measurement settings of a partner.' },
)

export type MeasurementConfig = Static<typeof MeasurementConfigSchema>

export const PartnerAdServerConfigSchema = Type.Object(
  { measurementConfig: Type.Optional(MeasurementConfigSchema) },
  { ref: 'PartnerAdServerConfig', description: 'Ad server related settings of a partner.' },
)

export type PartnerAdServerConfig = Static<typeof PartnerAdServerConfigSchema>

export const PartnerDataAccessConfigSchema = Type.Object(
  { sdfConfig: Type.Optional(SdfConfigSchema) },
  {
    ref: 'PartnerDataAccessConfig',
    description: 'Settings that control how partner related data may be accessed.',
  },
)

export type PartnerDataAccessConfig = Static<typeof PartnerDataAccessConfigSchema>

export const PartnerGeneralConfigSchema = Type.Object(
  {
    currencyCode: Type.Optional(
      Type.String({ description: "Immutable. Partner's currency in ISO 4217 format." }),
    ),
    timeZone: Type.Optional(
      Type.String({
        description:
          "Immutable. The standard TZ database name of the partner's time zone. For example, `America/New_York`. See more at: https://en.wikipedia.org/wiki/List_of_tz_database_time_zones",
      }),
    ),
  },
  { ref: 'PartnerGeneralConfig', description: 'General settings of a partner.' },
)

export type PartnerGeneralConfig = Static<typeof PartnerGeneralConfigSchema>

export const PartnerSchema = Type.Object(
  {
    adServerConfig: Type.Optional(PartnerAdServerConfigSchema),
    dataAccessConfig: Type.Optional(PartnerDataAccessConfigSchema),
    displayName: Type.Optional(
      Type.String({
        description:
          'The display name of the partner. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      }),
    ),
    entityStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('ENTITY_STATUS_UNSPECIFIED'),
          Type.Literal('ENTITY_STATUS_ACTIVE'),
          Type.Literal('ENTITY_STATUS_ARCHIVED'),
          Type.Literal('ENTITY_STATUS_DRAFT'),
          Type.Literal('ENTITY_STATUS_PAUSED'),
          Type.Literal('ENTITY_STATUS_SCHEDULED_FOR_DELETION'),
        ],
        { description: 'Output only. The status of the partner.', readOnly: true },
      ),
    ),
    exchangeConfig: Type.Optional(ExchangeConfigSchema),
    generalConfig: Type.Optional(PartnerGeneralConfigSchema),
    name: Type.Optional(
      Type.String({
        description: 'Output only. The resource name of the partner.',
        readOnly: true,
      }),
    ),
    partnerId: Type.Optional(
      Type.String({
        description: 'Output only. The unique ID of the partner. Assigned by the system.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description:
          'Output only. The timestamp when the partner was last updated. Assigned by the system.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Partner', description: 'A single partner in Display & Video 360 (DV360).' },
)

export type Partner = Static<typeof PartnerSchema>

export const ListPartnersResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListPartners` method to retrieve the next page of results.',
      }),
    ),
    partners: Type.Optional(
      Type.Array(PartnerSchema, {
        description: 'The list of partners. This list will be absent if empty.',
      }),
    ),
  },
  { ref: 'ListPartnersResponse' },
)

export type ListPartnersResponse = Static<typeof ListPartnersResponseSchema>

export const ListSitesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListSites` method to retrieve the next page of results.',
      }),
    ),
    sites: Type.Optional(
      Type.Array(SiteSchema, {
        description: 'The list of sites. This list will be absent if empty.',
      }),
    ),
  },
  { ref: 'ListSitesResponse', description: 'Response message for SiteService.ListSites.' },
)

export type ListSitesResponse = Static<typeof ListSitesResponseSchema>

export const NativeContentPositionTargetingOptionDetailsSchema = Type.Object(
  {
    contentPosition: Type.Optional(
      Type.Union(
        [
          Type.Literal('NATIVE_CONTENT_POSITION_UNSPECIFIED'),
          Type.Literal('NATIVE_CONTENT_POSITION_UNKNOWN'),
          Type.Literal('NATIVE_CONTENT_POSITION_IN_ARTICLE'),
          Type.Literal('NATIVE_CONTENT_POSITION_IN_FEED'),
          Type.Literal('NATIVE_CONTENT_POSITION_PERIPHERAL'),
          Type.Literal('NATIVE_CONTENT_POSITION_RECOMMENDATION'),
        ],
        { description: 'Output only. The content position.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'NativeContentPositionTargetingOptionDetails',
    description:
      'Represents a targetable native content position. This will be populated in the native_content_position_details field when targeting_type is `TARGETING_TYPE_NATIVE_CONTENT_POSITION`.',
  },
)

export type NativeContentPositionTargetingOptionDetails = Static<
  typeof NativeContentPositionTargetingOptionDetailsSchema
>

export const OmidTargetingOptionDetailsSchema = Type.Object(
  {
    omid: Type.Optional(
      Type.Union([Type.Literal('OMID_UNSPECIFIED'), Type.Literal('OMID_FOR_MOBILE_DISPLAY_ADS')], {
        description: 'Output only. The type of Open Measurement enabled inventory.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'OmidTargetingOptionDetails',
    description:
      'Represents a targetable Open Measurement enabled inventory type. This will be populated in the omid_details field when targeting_type is `TARGETING_TYPE_OMID`.',
  },
)

export type OmidTargetingOptionDetails = Static<typeof OmidTargetingOptionDetailsSchema>

export const OnScreenPositionTargetingOptionDetailsSchema = Type.Object(
  {
    onScreenPosition: Type.Optional(
      Type.Union(
        [
          Type.Literal('ON_SCREEN_POSITION_UNSPECIFIED'),
          Type.Literal('ON_SCREEN_POSITION_UNKNOWN'),
          Type.Literal('ON_SCREEN_POSITION_ABOVE_THE_FOLD'),
          Type.Literal('ON_SCREEN_POSITION_BELOW_THE_FOLD'),
        ],
        { description: 'Output only. The on screen position.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'OnScreenPositionTargetingOptionDetails',
    description:
      'Represents a targetable on screen position, which could be used by display and video ads. This will be populated in the on_screen_position_details field when targeting_type is `TARGETING_TYPE_ON_SCREEN_POSITION`.',
  },
)

export type OnScreenPositionTargetingOptionDetails = Static<
  typeof OnScreenPositionTargetingOptionDetailsSchema
>

export const OperatingSystemTargetingOptionDetailsSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description: 'Output only. The display name of the operating system.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'OperatingSystemTargetingOptionDetails',
    description:
      'Represents a targetable operating system. This will be populated in the operating_system_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_OPERATING_SYSTEM`.',
  },
)

export type OperatingSystemTargetingOptionDetails = Static<
  typeof OperatingSystemTargetingOptionDetailsSchema
>

export const ParentalStatusTargetingOptionDetailsSchema = Type.Object(
  {
    parentalStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('PARENTAL_STATUS_UNSPECIFIED'),
          Type.Literal('PARENTAL_STATUS_PARENT'),
          Type.Literal('PARENTAL_STATUS_NOT_A_PARENT'),
          Type.Literal('PARENTAL_STATUS_UNKNOWN'),
        ],
        { description: 'Output only. The parental status of an audience.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'ParentalStatusTargetingOptionDetails',
    description:
      'Represents a targetable parental status. This will be populated in the parental_status_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_PARENTAL_STATUS`.',
  },
)

export type ParentalStatusTargetingOptionDetails = Static<
  typeof ParentalStatusTargetingOptionDetailsSchema
>

export const PoiTargetingOptionDetailsSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'Output only. The display name of a POI(e.g. "Times Square", "Space Needle"), followed by its full address if available.',
        readOnly: true,
      }),
    ),
    latitude: Type.Optional(
      Type.Number({
        description: 'Output only. Latitude of the POI rounding to 6th decimal place.',
        readOnly: true,
      }),
    ),
    longitude: Type.Optional(
      Type.Number({
        description: 'Output only. Longitude of the POI rounding to 6th decimal place.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PoiTargetingOptionDetails',
    description:
      'Represents a targetable point of interest(POI). This will be populated in the poi_details field when targeting_type is `TARGETING_TYPE_POI`.',
  },
)

export type PoiTargetingOptionDetails = Static<typeof PoiTargetingOptionDetailsSchema>

export const SensitiveCategoryTargetingOptionDetailsSchema = Type.Object(
  {
    sensitiveCategory: Type.Optional(
      Type.Union(
        [
          Type.Literal('SENSITIVE_CATEGORY_UNSPECIFIED'),
          Type.Literal('SENSITIVE_CATEGORY_ADULT'),
          Type.Literal('SENSITIVE_CATEGORY_DEROGATORY'),
          Type.Literal('SENSITIVE_CATEGORY_DOWNLOADS_SHARING'),
          Type.Literal('SENSITIVE_CATEGORY_WEAPONS'),
          Type.Literal('SENSITIVE_CATEGORY_GAMBLING'),
          Type.Literal('SENSITIVE_CATEGORY_VIOLENCE'),
          Type.Literal('SENSITIVE_CATEGORY_SUGGESTIVE'),
          Type.Literal('SENSITIVE_CATEGORY_PROFANITY'),
          Type.Literal('SENSITIVE_CATEGORY_ALCOHOL'),
          Type.Literal('SENSITIVE_CATEGORY_DRUGS'),
          Type.Literal('SENSITIVE_CATEGORY_TOBACCO'),
          Type.Literal('SENSITIVE_CATEGORY_POLITICS'),
          Type.Literal('SENSITIVE_CATEGORY_RELIGION'),
          Type.Literal('SENSITIVE_CATEGORY_TRAGEDY'),
          Type.Literal('SENSITIVE_CATEGORY_TRANSPORTATION_ACCIDENTS'),
          Type.Literal('SENSITIVE_CATEGORY_SENSITIVE_SOCIAL_ISSUES'),
          Type.Literal('SENSITIVE_CATEGORY_SHOCKING'),
          Type.Literal('SENSITIVE_CATEGORY_EMBEDDED_VIDEO'),
          Type.Literal('SENSITIVE_CATEGORY_LIVE_STREAMING_VIDEO'),
        ],
        {
          description: 'Output only. An enum for the DV360 Sensitive category content classifier.',
          readOnly: true,
        },
      ),
    ),
  },
  {
    ref: 'SensitiveCategoryTargetingOptionDetails',
    description:
      'Represents a targetable sensitive category. This will be populated in the sensitive_category_details field of the TargetingOption when targeting_type is `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION`.',
  },
)

export type SensitiveCategoryTargetingOptionDetails = Static<
  typeof SensitiveCategoryTargetingOptionDetailsSchema
>

export const SubExchangeTargetingOptionDetailsSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description: 'Output only. The display name of the sub-exchange.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'SubExchangeTargetingOptionDetails',
    description:
      'Represents a targetable sub-exchange. This will be populated in the sub_exchange_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_SUB_EXCHANGE`.',
  },
)

export type SubExchangeTargetingOptionDetails = Static<
  typeof SubExchangeTargetingOptionDetailsSchema
>

export const UserRewardedContentTargetingOptionDetailsSchema = Type.Object(
  {
    userRewardedContent: Type.Optional(
      Type.Union(
        [
          Type.Literal('USER_REWARDED_CONTENT_UNSPECIFIED'),
          Type.Literal('USER_REWARDED_CONTENT_USER_REWARDED'),
          Type.Literal('USER_REWARDED_CONTENT_NOT_USER_REWARDED'),
        ],
        { description: 'Output only. User rewarded content status for video ads.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'UserRewardedContentTargetingOptionDetails',
    description:
      'Represents a targetable user rewarded content status for video ads only. This will be populated in the user_rewarded_content_details field when targeting_type is `TARGETING_TYPE_USER_REWARDED_CONTENT`.',
  },
)

export type UserRewardedContentTargetingOptionDetails = Static<
  typeof UserRewardedContentTargetingOptionDetailsSchema
>

export const VideoPlayerSizeTargetingOptionDetailsSchema = Type.Object(
  {
    videoPlayerSize: Type.Optional(
      Type.Union(
        [
          Type.Literal('VIDEO_PLAYER_SIZE_UNSPECIFIED'),
          Type.Literal('VIDEO_PLAYER_SIZE_SMALL'),
          Type.Literal('VIDEO_PLAYER_SIZE_LARGE'),
          Type.Literal('VIDEO_PLAYER_SIZE_HD'),
          Type.Literal('VIDEO_PLAYER_SIZE_UNKNOWN'),
        ],
        { description: 'Output only. The video player size.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'VideoPlayerSizeTargetingOptionDetails',
    description:
      'Represents a targetable video player size. This will be populated in the video_player_size_details field when targeting_type is `TARGETING_TYPE_VIDEO_PLAYER_SIZE`.',
  },
)

export type VideoPlayerSizeTargetingOptionDetails = Static<
  typeof VideoPlayerSizeTargetingOptionDetailsSchema
>

export const ViewabilityTargetingOptionDetailsSchema = Type.Object(
  {
    viewability: Type.Optional(
      Type.Union(
        [
          Type.Literal('VIEWABILITY_UNSPECIFIED'),
          Type.Literal('VIEWABILITY_10_PERCENT_OR_MORE'),
          Type.Literal('VIEWABILITY_20_PERCENT_OR_MORE'),
          Type.Literal('VIEWABILITY_30_PERCENT_OR_MORE'),
          Type.Literal('VIEWABILITY_40_PERCENT_OR_MORE'),
          Type.Literal('VIEWABILITY_50_PERCENT_OR_MORE'),
          Type.Literal('VIEWABILITY_60_PERCENT_OR_MORE'),
          Type.Literal('VIEWABILITY_70_PERCENT_OR_MORE'),
          Type.Literal('VIEWABILITY_80_PERCENT_OR_MORE'),
          Type.Literal('VIEWABILITY_90_PERCENT_OR_MORE'),
        ],
        { description: 'Output only. The predicted viewability percentage.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'ViewabilityTargetingOptionDetails',
    description:
      'Represents a targetable viewability. This will be populated in the viewability_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_VIEWABILITY`.',
  },
)

export type ViewabilityTargetingOptionDetails = Static<
  typeof ViewabilityTargetingOptionDetailsSchema
>

export const TargetingOptionSchema = Type.Object(
  {
    ageRangeDetails: Type.Optional(AgeRangeTargetingOptionDetailsSchema),
    appCategoryDetails: Type.Optional(AppCategoryTargetingOptionDetailsSchema),
    audioContentTypeDetails: Type.Optional(AudioContentTypeTargetingOptionDetailsSchema),
    authorizedSellerStatusDetails: Type.Optional(
      AuthorizedSellerStatusTargetingOptionDetailsSchema,
    ),
    browserDetails: Type.Optional(BrowserTargetingOptionDetailsSchema),
    businessChainDetails: Type.Optional(BusinessChainTargetingOptionDetailsSchema),
    carrierAndIspDetails: Type.Optional(CarrierAndIspTargetingOptionDetailsSchema),
    categoryDetails: Type.Optional(CategoryTargetingOptionDetailsSchema),
    contentDurationDetails: Type.Optional(ContentDurationTargetingOptionDetailsSchema),
    contentGenreDetails: Type.Optional(ContentGenreTargetingOptionDetailsSchema),
    contentInstreamPositionDetails: Type.Optional(
      ContentInstreamPositionTargetingOptionDetailsSchema,
    ),
    contentOutstreamPositionDetails: Type.Optional(
      ContentOutstreamPositionTargetingOptionDetailsSchema,
    ),
    contentStreamTypeDetails: Type.Optional(ContentStreamTypeTargetingOptionDetailsSchema),
    deviceMakeModelDetails: Type.Optional(DeviceMakeModelTargetingOptionDetailsSchema),
    deviceTypeDetails: Type.Optional(DeviceTypeTargetingOptionDetailsSchema),
    digitalContentLabelDetails: Type.Optional(DigitalContentLabelTargetingOptionDetailsSchema),
    environmentDetails: Type.Optional(EnvironmentTargetingOptionDetailsSchema),
    exchangeDetails: Type.Optional(ExchangeTargetingOptionDetailsSchema),
    genderDetails: Type.Optional(GenderTargetingOptionDetailsSchema),
    geoRegionDetails: Type.Optional(GeoRegionTargetingOptionDetailsSchema),
    householdIncomeDetails: Type.Optional(HouseholdIncomeTargetingOptionDetailsSchema),
    languageDetails: Type.Optional(LanguageTargetingOptionDetailsSchema),
    name: Type.Optional(
      Type.String({
        description: 'Output only. The resource name for this targeting option.',
        readOnly: true,
      }),
    ),
    nativeContentPositionDetails: Type.Optional(NativeContentPositionTargetingOptionDetailsSchema),
    omidDetails: Type.Optional(OmidTargetingOptionDetailsSchema),
    onScreenPositionDetails: Type.Optional(OnScreenPositionTargetingOptionDetailsSchema),
    operatingSystemDetails: Type.Optional(OperatingSystemTargetingOptionDetailsSchema),
    parentalStatusDetails: Type.Optional(ParentalStatusTargetingOptionDetailsSchema),
    poiDetails: Type.Optional(PoiTargetingOptionDetailsSchema),
    sensitiveCategoryDetails: Type.Optional(SensitiveCategoryTargetingOptionDetailsSchema),
    subExchangeDetails: Type.Optional(SubExchangeTargetingOptionDetailsSchema),
    targetingOptionId: Type.Optional(
      Type.String({
        description:
          'Output only. A unique identifier for this targeting option. The tuple {`targeting_type`, `targeting_option_id`} will be unique.',
        readOnly: true,
      }),
    ),
    targetingType: Type.Optional(
      Type.Union(
        [
          Type.Literal('TARGETING_TYPE_UNSPECIFIED'),
          Type.Literal('TARGETING_TYPE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_APP_CATEGORY'),
          Type.Literal('TARGETING_TYPE_APP'),
          Type.Literal('TARGETING_TYPE_URL'),
          Type.Literal('TARGETING_TYPE_DAY_AND_TIME'),
          Type.Literal('TARGETING_TYPE_AGE_RANGE'),
          Type.Literal('TARGETING_TYPE_REGIONAL_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_PROXIMITY_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_GENDER'),
          Type.Literal('TARGETING_TYPE_VIDEO_PLAYER_SIZE'),
          Type.Literal('TARGETING_TYPE_USER_REWARDED_CONTENT'),
          Type.Literal('TARGETING_TYPE_PARENTAL_STATUS'),
          Type.Literal('TARGETING_TYPE_CONTENT_INSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_DEVICE_TYPE'),
          Type.Literal('TARGETING_TYPE_AUDIENCE_GROUP'),
          Type.Literal('TARGETING_TYPE_BROWSER'),
          Type.Literal('TARGETING_TYPE_HOUSEHOLD_INCOME'),
          Type.Literal('TARGETING_TYPE_ON_SCREEN_POSITION'),
          Type.Literal('TARGETING_TYPE_THIRD_PARTY_VERIFIER'),
          Type.Literal('TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_ENVIRONMENT'),
          Type.Literal('TARGETING_TYPE_CARRIER_AND_ISP'),
          Type.Literal('TARGETING_TYPE_OPERATING_SYSTEM'),
          Type.Literal('TARGETING_TYPE_DEVICE_MAKE_MODEL'),
          Type.Literal('TARGETING_TYPE_KEYWORD'),
          Type.Literal('TARGETING_TYPE_NEGATIVE_KEYWORD_LIST'),
          Type.Literal('TARGETING_TYPE_VIEWABILITY'),
          Type.Literal('TARGETING_TYPE_CATEGORY'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE'),
          Type.Literal('TARGETING_TYPE_LANGUAGE'),
          Type.Literal('TARGETING_TYPE_AUTHORIZED_SELLER_STATUS'),
          Type.Literal('TARGETING_TYPE_GEO_REGION'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE_GROUP'),
          Type.Literal('TARGETING_TYPE_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_SUB_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_POI'),
          Type.Literal('TARGETING_TYPE_BUSINESS_CHAIN'),
          Type.Literal('TARGETING_TYPE_CONTENT_DURATION'),
          Type.Literal('TARGETING_TYPE_CONTENT_STREAM_TYPE'),
          Type.Literal('TARGETING_TYPE_NATIVE_CONTENT_POSITION'),
          Type.Literal('TARGETING_TYPE_OMID'),
          Type.Literal('TARGETING_TYPE_AUDIO_CONTENT_TYPE'),
          Type.Literal('TARGETING_TYPE_CONTENT_GENRE'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_VIDEO'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_SESSION_POSITION'),
        ],
        { description: 'Output only. The type of this targeting option.', readOnly: true },
      ),
    ),
    userRewardedContentDetails: Type.Optional(UserRewardedContentTargetingOptionDetailsSchema),
    videoPlayerSizeDetails: Type.Optional(VideoPlayerSizeTargetingOptionDetailsSchema),
    viewabilityDetails: Type.Optional(ViewabilityTargetingOptionDetailsSchema),
  },
  {
    ref: 'TargetingOption',
    description: 'Represents a single targeting option, which is a targetable concept in DV360.',
  },
)

export type TargetingOption = Static<typeof TargetingOptionSchema>

export const ListTargetingOptionsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListTargetingOptions` method to retrieve the next page of results.',
      }),
    ),
    targetingOptions: Type.Optional(
      Type.Array(TargetingOptionSchema, {
        description: 'The list of targeting options. This list will be absent if empty.',
      }),
    ),
  },
  {
    ref: 'ListTargetingOptionsResponse',
    description: 'Response message for ListTargetingOptions.',
  },
)

export type ListTargetingOptionsResponse = Static<typeof ListTargetingOptionsResponseSchema>

export const UserSchema = Type.Object(
  {
    assignedUserRoles: Type.Optional(
      Type.Array(AssignedUserRoleSchema, {
        description:
          'The assigned user roles. Required in CreateUser. Output only in UpdateUser. Can only be updated through BulkEditAssignedUserRoles.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Required. The display name of the user. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      }),
    ),
    email: Type.Optional(
      Type.String({
        description: 'Required. Immutable. The email address used to identify the user.',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Output only. The resource name of the user.', readOnly: true }),
    ),
    userId: Type.Optional(
      Type.String({
        description: 'Output only. The unique ID of the user. Assigned by the system.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'User', description: 'A single user in Display & Video 360.' },
)

export type User = Static<typeof UserSchema>

export const ListUsersResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListUsers` method to retrieve the next page of results. This token will be absent if there are no more results to return.',
      }),
    ),
    users: Type.Optional(
      Type.Array(UserSchema, {
        description: 'The list of users. This list will be absent if empty.',
      }),
    ),
  },
  { ref: 'ListUsersResponse' },
)

export type ListUsersResponse = Static<typeof ListUsersResponseSchema>

export const MastheadAdSchema = Type.Object(
  {
    autoplayVideoDuration: Type.Optional(
      Type.String({ description: 'The duration of time the video will autoplay.' }),
    ),
    autoplayVideoStartMillisecond: Type.Optional(
      Type.String({
        description: 'The amount of time in milliseconds after which the video will start to play.',
      }),
    ),
    callToActionButtonLabel: Type.Optional(
      Type.String({ description: 'The text on the call-to-action button.' }),
    ),
    callToActionFinalUrl: Type.Optional(
      Type.String({ description: 'The destination URL for the call-to-action button.' }),
    ),
    callToActionTrackingUrl: Type.Optional(
      Type.String({ description: 'The tracking URL for the call-to-action button.' }),
    ),
    companionYoutubeVideos: Type.Optional(
      Type.Array(YoutubeVideoDetailsSchema, {
        description:
          'The videos that appear next to the Masthead Ad on desktop. Can be no more than two.',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'The description of the ad.' })),
    headline: Type.Optional(Type.String({ description: 'The headline of the ad.' })),
    showChannelArt: Type.Optional(
      Type.Boolean({
        description:
          'Whether to show a background or banner that appears at the top of a YouTube page.',
      }),
    ),
    video: Type.Optional(YoutubeVideoDetailsSchema),
    videoAspectRatio: Type.Optional(
      Type.Union(
        [
          Type.Literal('VIDEO_ASPECT_RATIO_UNSPECIFIED'),
          Type.Literal('VIDEO_ASPECT_RATIO_WIDESCREEN'),
          Type.Literal('VIDEO_ASPECT_RATIO_FIXED_16_9'),
        ],
        { description: 'The aspect ratio of the autoplaying YouTube video on the Masthead.' },
      ),
    ),
  },
  { ref: 'MastheadAd', description: 'Details for a Masthead Ad.' },
)

export type MastheadAd = Static<typeof MastheadAdSchema>

export const NonSkippableAdSchema = Type.Object(
  {
    commonInStreamAttribute: Type.Optional(CommonInStreamAttributeSchema),
    customParameters: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'The custom parameters to pass custom values to tracking URL template.',
      }),
    ),
  },
  { ref: 'NonSkippableAd', description: 'Details for a non-skippable ad.' },
)

export type NonSkippableAd = Static<typeof NonSkippableAdSchema>

export const VideoDiscoveryAdSchema = Type.Object(
  {
    description1: Type.Optional(Type.String({ description: 'First text line for the ad.' })),
    description2: Type.Optional(Type.String({ description: 'Second text line for the ad.' })),
    headline: Type.Optional(Type.String({ description: 'The headline of ad.' })),
    thumbnail: Type.Optional(
      Type.Union(
        [
          Type.Literal('THUMBNAIL_UNSPECIFIED'),
          Type.Literal('THUMBNAIL_DEFAULT'),
          Type.Literal('THUMBNAIL_1'),
          Type.Literal('THUMBNAIL_2'),
          Type.Literal('THUMBNAIL_3'),
        ],
        { description: 'Thumbnail image used in the ad.' },
      ),
    ),
    video: Type.Optional(YoutubeVideoDetailsSchema),
  },
  { ref: 'VideoDiscoveryAd', description: 'Details for a video discovery ad.' },
)

export type VideoDiscoveryAd = Static<typeof VideoDiscoveryAdSchema>

export const VideoPerformanceAdSchema = Type.Object(
  {
    actionButtonLabels: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The list of text assets shown on the call-to-action button.',
      }),
    ),
    companionBanners: Type.Optional(
      Type.Array(ImageAssetSchema, {
        description: 'The list of companion banners used by this ad.',
      }),
    ),
    customParameters: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'The custom parameters to pass custom values to tracking URL template.',
      }),
    ),
    descriptions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The list of descriptions shown on the call-to-action banner.',
      }),
    ),
    displayUrlBreadcrumb1: Type.Optional(
      Type.String({ description: 'The first piece after the domain in the display URL.' }),
    ),
    displayUrlBreadcrumb2: Type.Optional(
      Type.String({ description: 'The second piece after the domain in the display URL.' }),
    ),
    domain: Type.Optional(Type.String({ description: 'The domain of the display URL.' })),
    finalUrl: Type.Optional(
      Type.String({
        description: 'The URL address of the webpage that people reach after they click the ad.',
      }),
    ),
    headlines: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The list of headlines shown on the call-to-action banner.',
      }),
    ),
    longHeadlines: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The list of lone headlines shown on the call-to-action banner.',
      }),
    ),
    trackingUrl: Type.Optional(
      Type.String({
        description: 'The URL address loaded in the background for tracking purposes.',
      }),
    ),
    videos: Type.Optional(
      Type.Array(YoutubeVideoDetailsSchema, {
        description: 'The list of YouTube video assets used by this ad.',
      }),
    ),
  },
  { ref: 'VideoPerformanceAd', description: 'Details for a video performance ad.' },
)

export type VideoPerformanceAd = Static<typeof VideoPerformanceAdSchema>

export const YoutubeAdGroupAdSchema = Type.Object(
  {
    adGroupAdId: Type.Optional(
      Type.String({ description: 'The unique ID of the ad. Assigned by the system.' }),
    ),
    adGroupId: Type.Optional(
      Type.String({ description: 'The unique ID of the ad group that the ad belongs to.' }),
    ),
    adUrls: Type.Optional(Type.Array(AdUrlSchema, { description: 'List of URLs used by the ad.' })),
    advertiserId: Type.Optional(
      Type.String({ description: 'The unique ID of the advertiser the ad belongs to.' }),
    ),
    audioAd: Type.Optional(AudioAdSchema),
    bumperAd: Type.Optional(BumperAdSchema),
    displayName: Type.Optional(
      Type.String({
        description:
          'The display name of the ad. Must be UTF-8 encoded with a maximum size of 255 bytes.',
      }),
    ),
    displayVideoSourceAd: Type.Optional(DisplayVideoSourceAdSchema),
    entityStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('ENTITY_STATUS_UNSPECIFIED'),
          Type.Literal('ENTITY_STATUS_ACTIVE'),
          Type.Literal('ENTITY_STATUS_ARCHIVED'),
          Type.Literal('ENTITY_STATUS_DRAFT'),
          Type.Literal('ENTITY_STATUS_PAUSED'),
          Type.Literal('ENTITY_STATUS_SCHEDULED_FOR_DELETION'),
        ],
        { description: 'The entity status of the ad.' },
      ),
    ),
    inStreamAd: Type.Optional(InStreamAdSchema),
    mastheadAd: Type.Optional(MastheadAdSchema),
    name: Type.Optional(Type.String({ description: 'The resource name of the ad.' })),
    nonSkippableAd: Type.Optional(NonSkippableAdSchema),
    videoDiscoverAd: Type.Optional(VideoDiscoveryAdSchema),
    videoPerformanceAd: Type.Optional(VideoPerformanceAdSchema),
  },
  { ref: 'YoutubeAdGroupAd', description: 'A single ad associated with a YouTube ad group.' },
)

export type YoutubeAdGroupAd = Static<typeof YoutubeAdGroupAdSchema>

export const ListYoutubeAdGroupAdsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListYoutubeAdGroupAds` method to retrieve the next page of results.',
      }),
    ),
    youtubeAdGroupAds: Type.Optional(
      Type.Array(YoutubeAdGroupAdSchema, {
        description: 'The list of ad group ads. This list will be absent if empty.',
      }),
    ),
  },
  { ref: 'ListYoutubeAdGroupAdsResponse' },
)

export type ListYoutubeAdGroupAdsResponse = Static<typeof ListYoutubeAdGroupAdsResponseSchema>

export const ListYoutubeAdGroupAssignedTargetingOptionsResponseSchema = Type.Object(
  {
    assignedTargetingOptions: Type.Optional(
      Type.Array(AssignedTargetingOptionSchema, {
        description: 'The list of assigned targeting options. This list will be absent if empty.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent ListYoutubeAdGroupAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
      }),
    ),
  },
  {
    ref: 'ListYoutubeAdGroupAssignedTargetingOptionsResponse',
    description: 'Response message for ListYoutubeAdGroupAssignedTargetingOptions.',
  },
)

export type ListYoutubeAdGroupAssignedTargetingOptionsResponse = Static<
  typeof ListYoutubeAdGroupAssignedTargetingOptionsResponseSchema
>

export const ProductMatchDimensionSchema = Type.Object(
  {
    customLabel: Type.Optional(CustomLabelSchema),
    productOfferId: Type.Optional(
      Type.String({
        description: 'The ID of the product offer to match with a product with the same offer ID.',
      }),
    ),
  },
  { ref: 'ProductMatchDimension', description: 'A dimension used to match products.' },
)

export type ProductMatchDimension = Static<typeof ProductMatchDimensionSchema>

export const ProductFeedDataSchema = Type.Object(
  {
    isFeedDisabled: Type.Optional(
      Type.Boolean({ description: 'Whether the product feed has opted-out of showing products.' }),
    ),
    productMatchDimensions: Type.Optional(
      Type.Array(ProductMatchDimensionSchema, {
        description: 'A list of dimensions used to match products.',
      }),
    ),
    productMatchType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PRODUCT_MATCH_TYPE_UNSPECIFIED'),
          Type.Literal('PRODUCT_MATCH_TYPE_ALL_PRODUCTS'),
          Type.Literal('PRODUCT_MATCH_TYPE_SPECIFIC_PRODUCTS'),
          Type.Literal('PRODUCT_MATCH_TYPE_CUSTOM_LABEL'),
        ],
        { description: 'How products are selected by the product feed.' },
      ),
    ),
  },
  { ref: 'ProductFeedData', description: 'The details of product feed.' },
)

export type ProductFeedData = Static<typeof ProductFeedDataSchema>

export const YoutubeAdGroupSchema = Type.Object(
  {
    adGroupFormat: Type.Optional(
      Type.Union(
        [
          Type.Literal('YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_UNSPECIFIED'),
          Type.Literal('YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_IN_STREAM'),
          Type.Literal('YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_VIDEO_DISCOVERY'),
          Type.Literal('YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_BUMPER'),
          Type.Literal('YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_NON_SKIPPABLE_IN_STREAM'),
          Type.Literal('YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_AUDIO'),
          Type.Literal('YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_ACTION'),
          Type.Literal('YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_REACH'),
          Type.Literal('YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_MASTHEAD'),
        ],
        { description: 'The format of the ads in the ad group.' },
      ),
    ),
    adGroupId: Type.Optional(
      Type.String({ description: 'The unique ID of the ad group. Assigned by the system.' }),
    ),
    advertiserId: Type.Optional(
      Type.String({ description: 'The unique ID of the advertiser the ad group belongs to.' }),
    ),
    biddingStrategy: Type.Optional(YoutubeAndPartnersBiddingStrategySchema),
    displayName: Type.Optional(
      Type.String({
        description:
          'The display name of the ad group. Must be UTF-8 encoded with a maximum size of 255 bytes.',
      }),
    ),
    entityStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('ENTITY_STATUS_UNSPECIFIED'),
          Type.Literal('ENTITY_STATUS_ACTIVE'),
          Type.Literal('ENTITY_STATUS_ARCHIVED'),
          Type.Literal('ENTITY_STATUS_DRAFT'),
          Type.Literal('ENTITY_STATUS_PAUSED'),
          Type.Literal('ENTITY_STATUS_SCHEDULED_FOR_DELETION'),
        ],
        {
          description:
            "Controls whether or not the ad group can spend its budget and bid on inventory. If the ad group's parent line item is not active, the ad group can't spend its budget even if its own status is `ENTITY_STATUS_ACTIVE`.",
        },
      ),
    ),
    lineItemId: Type.Optional(
      Type.String({ description: 'The unique ID of the line item that the ad group belongs to.' }),
    ),
    name: Type.Optional(Type.String({ description: 'The resource name of the ad group.' })),
    productFeedData: Type.Optional(ProductFeedDataSchema),
    targetingExpansion: Type.Optional(TargetingExpansionConfigSchema),
    youtubeAdIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The IDs of the youtube_ad_group_ad resources associated with the ad group.',
      }),
    ),
  },
  {
    ref: 'YoutubeAdGroup',
    description: 'A single YouTube ad group associated with a YouTube and Partners line item.',
  },
)

export type YoutubeAdGroup = Static<typeof YoutubeAdGroupSchema>

export const ListYoutubeAdGroupsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListYoutubeAdGroups` method to retrieve the next page of results.',
      }),
    ),
    youtubeAdGroups: Type.Optional(
      Type.Array(YoutubeAdGroupSchema, {
        description: 'The list of ad groups. This list will be absent if empty.',
      }),
    ),
  },
  { ref: 'ListYoutubeAdGroupsResponse' },
)

export type ListYoutubeAdGroupsResponse = Static<typeof ListYoutubeAdGroupsResponseSchema>

export const LookupInvoiceCurrencyResponseSchema = Type.Object(
  {
    currencyCode: Type.Optional(
      Type.String({ description: 'Currency used by the advertiser in ISO 4217 format.' }),
    ),
  },
  { ref: 'LookupInvoiceCurrencyResponse' },
)

export type LookupInvoiceCurrencyResponse = Static<typeof LookupInvoiceCurrencyResponseSchema>

export const OperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(StatusSchema),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        },
      ),
    ),
  },
  {
    ref: 'Operation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type Operation = Static<typeof OperationSchema>

export const PoiSearchTermsSchema = Type.Object(
  {
    poiQuery: Type.Optional(
      Type.String({
        description:
          'The search query for the desired POI name, street address, or coordinate of the desired POI. The query can be a prefix, e.g. "Times squar", "40.7505045,-73.99562", "315 W 44th St", etc.',
      }),
    ),
  },
  { ref: 'PoiSearchTerms', description: 'Search terms for POI targeting options.' },
)

export type PoiSearchTerms = Static<typeof PoiSearchTermsSchema>

export const ReplaceNegativeKeywordsRequestSchema = Type.Object(
  {
    newNegativeKeywords: Type.Optional(
      Type.Array(NegativeKeywordSchema, {
        description:
          'The negative keywords that will replace the existing keywords in the negative keyword list, specified as a list of NegativeKeywords.',
      }),
    ),
  },
  {
    ref: 'ReplaceNegativeKeywordsRequest',
    description: 'Request message for NegativeKeywordService.ReplaceNegativeKeywords.',
  },
)

export type ReplaceNegativeKeywordsRequest = Static<typeof ReplaceNegativeKeywordsRequestSchema>

export const ReplaceNegativeKeywordsResponseSchema = Type.Object(
  {
    negativeKeywords: Type.Optional(
      Type.Array(NegativeKeywordSchema, {
        description: 'The full list of negative keywords now present in the negative keyword list.',
      }),
    ),
  },
  {
    ref: 'ReplaceNegativeKeywordsResponse',
    description: 'Response message for NegativeKeywordService.ReplaceNegativeKeywords.',
  },
)

export type ReplaceNegativeKeywordsResponse = Static<typeof ReplaceNegativeKeywordsResponseSchema>

export const ReplaceSitesRequestSchema = Type.Object(
  {
    advertiserId: Type.Optional(
      Type.String({ description: 'The ID of the advertiser that owns the parent channel.' }),
    ),
    newSites: Type.Optional(
      Type.Array(SiteSchema, {
        description:
          'The sites that will replace the existing sites assigned to the channel, specified as a list of Sites.',
      }),
    ),
    partnerId: Type.Optional(
      Type.String({ description: 'The ID of the partner that owns the parent channel.' }),
    ),
  },
  { ref: 'ReplaceSitesRequest', description: 'Request message for SiteService.ReplaceSites.' },
)

export type ReplaceSitesRequest = Static<typeof ReplaceSitesRequestSchema>

export const ReplaceSitesResponseSchema = Type.Object(
  {
    sites: Type.Optional(
      Type.Array(SiteSchema, { description: 'The list of sites in the channel after replacing.' }),
    ),
  },
  { ref: 'ReplaceSitesResponse', description: 'Response message for SiteService.ReplaceSites.' },
)

export type ReplaceSitesResponse = Static<typeof ReplaceSitesResponseSchema>

export const SdfDownloadTaskSchema = Type.Object(
  {
    resourceName: Type.Optional(
      Type.String({
        description:
          'A resource name to be used in media.download to Download the prepared files. Resource names have the format `download/sdfdownloadtasks/media/{media_id}`. `media_id` will be made available by the long running operation service once the task status is done.',
      }),
    ),
  },
  {
    ref: 'SdfDownloadTask',
    description:
      'Type for the response returned by [SdfDownloadTaskService.CreateSdfDownloadTask].',
  },
)

export type SdfDownloadTask = Static<typeof SdfDownloadTaskSchema>

export const SdfDownloadTaskMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'The time when the operation was created.' }),
    ),
    endTime: Type.Optional(Type.String({ description: 'The time when execution was completed.' })),
    version: Type.Optional(
      Type.Union(
        [
          Type.Literal('SDF_VERSION_UNSPECIFIED'),
          Type.Literal('SDF_VERSION_3_1'),
          Type.Literal('SDF_VERSION_4'),
          Type.Literal('SDF_VERSION_4_1'),
          Type.Literal('SDF_VERSION_4_2'),
          Type.Literal('SDF_VERSION_5'),
          Type.Literal('SDF_VERSION_5_1'),
          Type.Literal('SDF_VERSION_5_2'),
          Type.Literal('SDF_VERSION_5_3'),
          Type.Literal('SDF_VERSION_5_4'),
          Type.Literal('SDF_VERSION_5_5'),
        ],
        { description: 'The SDF version used to execute this download task.' },
      ),
    ),
  },
  {
    ref: 'SdfDownloadTaskMetadata',
    description:
      'Type for the metadata returned by [SdfDownloadTaskService.CreateSdfDownloadTask].',
  },
)

export type SdfDownloadTaskMetadata = Static<typeof SdfDownloadTaskMetadataSchema>

export const SearchTargetingOptionsRequestSchema = Type.Object(
  {
    advertiserId: Type.Optional(
      Type.String({
        description: 'Required. The Advertiser this request is being made in the context of.',
      }),
    ),
    businessChainSearchTerms: Type.Optional(BusinessChainSearchTermsSchema),
    geoRegionSearchTerms: Type.Optional(GeoRegionSearchTermsSchema),
    pageSize: Type.Optional(
      Type.Integer({
        description:
          'Requested page size. Must be between `1` and `200`. If unspecified will default to `100`. Returns error code `INVALID_ARGUMENT` if an invalid value is specified.',
      }),
    ),
    pageToken: Type.Optional(
      Type.String({
        description:
          'A token identifying a page of results the server should return. Typically, this is the value of next_page_token returned from the previous call to `SearchTargetingOptions` method. If not specified, the first page of results will be returned.',
      }),
    ),
    poiSearchTerms: Type.Optional(PoiSearchTermsSchema),
  },
  {
    ref: 'SearchTargetingOptionsRequest',
    description: 'Request message for SearchTargetingOptions.',
  },
)

export type SearchTargetingOptionsRequest = Static<typeof SearchTargetingOptionsRequestSchema>

export const SearchTargetingOptionsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `SearchTargetingOptions` method to retrieve the next page of results.',
      }),
    ),
    targetingOptions: Type.Optional(
      Type.Array(TargetingOptionSchema, {
        description:
          'The list of targeting options that match the search criteria. This list will be absent if empty.',
      }),
    ),
  },
  {
    ref: 'SearchTargetingOptionsResponse',
    description: 'Response message for SearchTargetingOptions.',
  },
)

export type SearchTargetingOptionsResponse = Static<typeof SearchTargetingOptionsResponseSchema>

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
