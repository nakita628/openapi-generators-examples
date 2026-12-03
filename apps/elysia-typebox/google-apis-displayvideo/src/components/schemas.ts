import { t } from 'elysia'

export const ActivateManualTriggerRequestSchema = t.Object(
  {},
  { description: 'Request message for ManualTriggerService.ActivateManualTrigger.' },
)

export const ActiveViewVideoViewabilityMetricConfigSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({ description: 'Required. The display name of the custom metric.' }),
    ),
    minimumDuration: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'The minimum visible video duration required (in seconds) in order for an impression to be recorded. You must specify minimum_duration, minimum_quartile or both. If both are specified, an impression meets the metric criteria if either requirement is met (whichever happens first).',
          default: undefined,
        },
      ),
    ),
    minimumQuartile: t.Optional(
      t.UnionEnum(
        [
          'VIDEO_DURATION_QUARTILE_UNSPECIFIED',
          'VIDEO_DURATION_QUARTILE_NONE',
          'VIDEO_DURATION_QUARTILE_FIRST',
          'VIDEO_DURATION_QUARTILE_SECOND',
          'VIDEO_DURATION_QUARTILE_THIRD',
          'VIDEO_DURATION_QUARTILE_FOURTH',
        ],
        {
          description:
            'The minimum visible video duration required, based on the video quartiles, in order for an impression to be recorded. You must specify minimum_duration, minimum_quartile or both. If both are specified, an impression meets the metric criteria if either requirement is met (whichever happens first).',
          default: undefined,
        },
      ),
    ),
    minimumViewability: t.Optional(
      t.UnionEnum(
        [
          'VIEWABILITY_PERCENT_UNSPECIFIED',
          'VIEWABILITY_PERCENT_0',
          'VIEWABILITY_PERCENT_25',
          'VIEWABILITY_PERCENT_50',
          'VIEWABILITY_PERCENT_75',
          'VIEWABILITY_PERCENT_100',
        ],
        {
          description:
            "Required. The minimum percentage of the video ad's pixels visible on the screen in order for an impression to be recorded.",
          default: undefined,
        },
      ),
    ),
    minimumVolume: t.Optional(
      t.UnionEnum(
        ['VIDEO_VOLUME_PERCENT_UNSPECIFIED', 'VIDEO_VOLUME_PERCENT_0', 'VIDEO_VOLUME_PERCENT_10'],
        {
          description:
            "Required. The minimum percentage of the video ad's volume required in order for an impression to be recorded.",
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Configuration for custom Active View video viewability metrics.' },
)

export const AdUrlSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(
        [
          'AD_URL_TYPE_UNSPECIFIED',
          'AD_URL_TYPE_BEACON_IMPRESSION',
          'AD_URL_TYPE_BEACON_EXPANDABLE_DCM_IMPRESSION',
          'AD_URL_TYPE_BEACON_CLICK',
          'AD_URL_TYPE_BEACON_SKIP',
        ],
        { description: 'The type of the Ad URL.', default: undefined },
      ),
    ),
    url: t.Optional(t.String({ description: 'The URL string value.' })),
  },
  { description: 'Additional URLs related to the ad, including beacons.' },
)

export const AdlooxSchema = t.Object(
  {
    excludedAdlooxCategories: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'ADLOOX_UNSPECIFIED',
            'ADULT_CONTENT_HARD',
            'ADULT_CONTENT_SOFT',
            'ILLEGAL_CONTENT',
            'BORDERLINE_CONTENT',
            'DISCRIMINATORY_CONTENT',
            'VIOLENT_CONTENT_WEAPONS',
            'LOW_VIEWABILITY_DOMAINS',
            'FRAUD',
          ],
          { default: undefined },
        ),
        { description: "Adloox's brand safety settings." },
      ),
    ),
  },
  { description: 'Details of Adloox settings.' },
)

export const CmHybridConfigSchema = t.Object(
  {
    cmAccountId: t.Optional(
      t.String({
        description:
          'Required. Immutable. Account ID of the CM360 Floodlight configuration linked with the DV360 advertiser.',
      }),
    ),
    cmFloodlightConfigId: t.Optional(
      t.String({
        description:
          'Required. Immutable. ID of the CM360 Floodlight configuration linked with the DV360 advertiser.',
      }),
    ),
    cmFloodlightLinkingAuthorized: t.Optional(
      t.Boolean({
        description:
          'Required. Immutable. By setting this field to `true`, you, on behalf of your company, authorize the sharing of information from the given Floodlight configuration to this Display & Video 360 advertiser.',
      }),
    ),
    cmSyncableSiteIds: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of CM360 sites whose placements will be synced to DV360 as creatives. If absent or empty in CreateAdvertiser method, the system will automatically create a CM360 site. Removing sites from this list may cause DV360 creatives synced from CM360 to be deleted. At least one site must be specified.',
      }),
    ),
    dv360ToCmCostReportingEnabled: t.Optional(
      t.Boolean({ description: 'Whether or not to report DV360 cost to CM360.' }),
    ),
    dv360ToCmDataSharingEnabled: t.Optional(
      t.Boolean({
        description: 'Whether or not to include DV360 data in CM360 data transfer reports.',
      }),
    ),
  },
  {
    description:
      'Settings for advertisers that use both Campaign Manager 360 (CM360) and third-party ad servers.',
  },
)

export const ThirdPartyOnlyConfigSchema = t.Object(
  {
    pixelOrderIdReportingEnabled: t.Optional(
      t.Boolean({
        description:
          'Whether or not order ID reporting for pixels is enabled. This value cannot be changed once set to `true`.',
      }),
    ),
  },
  { description: 'Settings for advertisers that use third-party ad servers only.' },
)

export const AdvertiserAdServerConfigSchema = t.Object(
  {
    cmHybridConfig: t.Optional(CmHybridConfigSchema),
    thirdPartyOnlyConfig: t.Optional(ThirdPartyOnlyConfigSchema),
  },
  { description: 'Ad server related settings of an advertiser.' },
)

export const AdvertiserBillingConfigSchema = t.Object(
  {
    billingProfileId: t.Optional(
      t.String({
        description:
          "The ID of a billing profile assigned to the advertiser. This field will default to the default billing profile ID of the advertiser's parent partner if a value is not provided.",
      }),
    ),
  },
  { description: 'Billing related settings of an advertiser.' },
)

export const AdvertiserCreativeConfigSchema = t.Object(
  {
    dynamicCreativeEnabled: t.Optional(
      t.Boolean({ description: 'Whether or not the advertiser is enabled for dynamic creatives.' }),
    ),
    iasClientId: t.Optional(
      t.String({
        description:
          'An ID for configuring campaign monitoring provided by Integral Ad Service (IAS). The DV360 system will append an IAS "Campaign Monitor" tag containing this ID to the creative tag.',
      }),
    ),
    obaComplianceDisabled: t.Optional(
      t.Boolean({
        description:
          "Whether or not to use DV360's Online Behavioral Advertising (OBA) compliance. Warning: Changing OBA settings may cause the audit status of your creatives to be reset by some ad exchanges, making them ineligible to serve until they are re-approved.",
      }),
    ),
    videoCreativeDataSharingAuthorized: t.Optional(
      t.Boolean({
        description:
          "By setting this field to `true`, you, on behalf of your company, authorize Google to use video creatives associated with this Display & Video 360 advertiser to provide reporting and features related to the advertiser's television campaigns. Applicable only when the advertiser has a CM360 hybrid ad server configuration.",
      }),
    ),
  },
  { description: 'Creatives related settings of an advertiser.' },
)

export const SdfConfigSchema = t.Object(
  {
    adminEmail: t.Optional(
      t.String({
        description:
          'An administrator email address to which the SDF processing status reports will be sent.',
      }),
    ),
    version: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Required. The version of SDF being used.', default: undefined },
      ),
    ),
  },
  { description: 'Structured Data File (SDF) related settings.' },
)

export const AdvertiserSdfConfigSchema = t.Object(
  {
    overridePartnerSdfConfig: t.Optional(
      t.Boolean({
        description:
          'Whether or not this advertiser overrides the SDF configuration of its parent partner. By default, an advertiser inherits the SDF configuration from the parent partner. To override the partner configuration, set this field to `true` and provide the new configuration in sdfConfig.',
      }),
    ),
    sdfConfig: t.Optional(SdfConfigSchema),
  },
  { description: 'Structured Data Files (SDF) settings of an advertiser.' },
)

export const AdvertiserDataAccessConfigSchema = t.Object(
  { sdfConfig: t.Optional(AdvertiserSdfConfigSchema) },
  { description: 'Settings that control how advertiser related data may be accessed.' },
)

export const AdvertiserGeneralConfigSchema = t.Object(
  {
    currencyCode: t.Optional(
      t.String({
        description:
          "Required. Immutable. Advertiser's currency in ISO 4217 format. Accepted codes and the currencies they represent are: Currency Code : Currency Name * `ARS` : Argentine Peso * `AUD` : Australian Dollar * `BRL` : Brazilian Real * `CAD` : Canadian Dollar * `CHF` : Swiss Franc * `CLP` : Chilean Peso * `CNY` : Chinese Yuan * `COP` : Colombian Peso * `CZK` : Czech Koruna * `DKK` : Danish Krone * `EGP` : Egyption Pound * `EUR` : Euro * `GBP` : British Pound * `HKD` : Hong Kong Dollar * `HUF` : Hungarian Forint * `IDR` : Indonesian Rupiah * `ILS` : Israeli Shekel * `INR` : Indian Rupee * `JPY` : Japanese Yen * `KRW` : South Korean Won * `MXN` : Mexican Pesos * `MYR` : Malaysian Ringgit * `NGN` : Nigerian Naira * `NOK` : Norwegian Krone * `NZD` : New Zealand Dollar * `PEN` : Peruvian Nuevo Sol * `PLN` : Polish Zloty * `RON` : New Romanian Leu * `RUB` : Russian Ruble * `SEK` : Swedish Krona * `TRY` : Turkish Lira * `TWD` : New Taiwan Dollar * `USD` : US Dollar * `ZAR` : South African Rand",
      }),
    ),
    domainUrl: t.Optional(
      t.String({
        description:
          "Required. The domain URL of the advertiser's primary website. The system will send this information to publishers that require website URL to associate a campaign with an advertiser. Provide a URL with no path or query string, beginning with `http:` or `https:`. For example, http://www.example.com",
      }),
    ),
    timeZone: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. The standard TZ database name of the advertiser's time zone. For example, `America/New_York`. See more at: https://en.wikipedia.org/wiki/List_of_tz_database_time_zones For CM360 hybrid advertisers, the time zone is the same as that of the associated CM360 account; for third-party only advertisers, the time zone is the same as that of the parent partner.",
        readOnly: true,
      }),
    ),
  },
  { description: 'General settings of an advertiser.' },
)

export const IntegrationDetailsSchema = t.Object(
  {
    details: t.Optional(
      t.String({
        description:
          'Additional details of the entry in string format. Must be UTF-8 encoded with a length of no more than 1000 characters.',
      }),
    ),
    integrationCode: t.Optional(
      t.String({
        description:
          'An external identifier to be associated with the entry. The integration code will show up together with the entry in many places in the system, for example, reporting. Must be UTF-8 encoded with a length of no more than 500 characters.',
      }),
    ),
  },
  { description: 'Integration details of an entry.' },
)

export const AdvertiserTargetingConfigSchema = t.Object(
  {
    exemptTvFromViewabilityTargeting: t.Optional(
      t.Boolean({
        description:
          'Whether or not connected TV devices are exempt from viewability targeting for all video line items under the advertiser.',
      }),
    ),
  },
  { description: 'Targeting settings related to ad serving of an advertiser.' },
)

export const AdvertiserSchema = t.Object(
  {
    adServerConfig: t.Optional(AdvertiserAdServerConfigSchema),
    advertiserId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The unique ID of the advertiser. Assigned by the system.',
        readOnly: true,
      }),
    ),
    billingConfig: t.Optional(AdvertiserBillingConfigSchema),
    creativeConfig: t.Optional(AdvertiserCreativeConfigSchema),
    dataAccessConfig: t.Optional(AdvertiserDataAccessConfigSchema),
    displayName: t.Optional(
      t.String({
        description:
          'Required. The display name of the advertiser. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      }),
    ),
    entityStatus: t.Optional(
      t.UnionEnum(
        [
          'ENTITY_STATUS_UNSPECIFIED',
          'ENTITY_STATUS_ACTIVE',
          'ENTITY_STATUS_ARCHIVED',
          'ENTITY_STATUS_DRAFT',
          'ENTITY_STATUS_PAUSED',
          'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
        ],
        {
          description:
            'Required. Controls whether or not insertion orders and line items of the advertiser can spend their budgets and bid on inventory. * Accepted values are `ENTITY_STATUS_ACTIVE`, `ENTITY_STATUS_PAUSED` and `ENTITY_STATUS_SCHEDULED_FOR_DELETION`. * If set to `ENTITY_STATUS_SCHEDULED_FOR_DELETION`, the advertiser will be deleted 30 days from when it was first scheduled for deletion.',
          default: undefined,
        },
      ),
    ),
    generalConfig: t.Optional(AdvertiserGeneralConfigSchema),
    integrationDetails: t.Optional(IntegrationDetailsSchema),
    name: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The resource name of the advertiser.',
        readOnly: true,
      }),
    ),
    partnerId: t.Optional(
      t.String({
        description:
          'Required. Immutable. The unique ID of the partner that the advertiser belongs to.',
      }),
    ),
    prismaEnabled: t.Optional(
      t.Boolean({
        description:
          'Whether integration with Mediaocean (Prisma) is enabled. By enabling this, you agree to the following: On behalf of my company, I authorize Mediaocean (Prisma) to send budget segment plans to Google, and I authorize Google to send corresponding reporting and invoices from DV360 to Mediaocean for the purposes of budget planning, billing, and reconciliation for this advertiser.',
      }),
    ),
    servingConfig: t.Optional(AdvertiserTargetingConfigSchema),
    updateTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The timestamp when the advertiser was last updated. Assigned by the system.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A single advertiser in Display & Video 360 (DV360).' },
)

export const AgeRangeAssignedTargetingOptionDetailsSchema = t.Object(
  {
    ageRange: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'The age range of an audience. We only support targeting a continuous age range of an audience. Thus, the age range represented in this field can be 1) targeted solely, or, 2) part of a larger continuous age range. The reach of a continuous age range targeting can be expanded by also targeting an audience of an unknown age. Output only in v1. Required in v2.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Represents a targetable age range. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_AGE_RANGE`.',
  },
)

export const AgeRangeTargetingOptionDetailsSchema = t.Object(
  {
    ageRange: t.ReadonlyOptional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'Output only. The age range of an audience.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Represents a targetable age range. This will be populated in the age_range_details field when targeting_type is `TARGETING_TYPE_AGE_RANGE`.',
  },
)

export const AppAssignedTargetingOptionDetailsSchema = t.Object(
  {
    appId: t.Optional(
      t.String({
        description:
          "Required. The ID of the app. Android's Play store app uses bundle ID, for example `com.google.android.gm`. Apple's App store app ID uses 9 digit string, for example `422689480`.",
      }),
    ),
    appPlatform: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Indicates the platform of the targeted app. If this field is not specified, the app platform will be assumed to be mobile (i.e., Android or iOS), and we will derive the appropriate mobile platform from the app ID.',
          default: undefined,
        },
      ),
    ),
    displayName: t.ReadonlyOptional(
      t.String({ description: 'Output only. The display name of the app.', readOnly: true }),
    ),
    negative: t.Optional(
      t.Boolean({ description: 'Indicates if this option is being negatively targeted.' }),
    ),
  },
  {
    description:
      'Details for assigned app targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_APP`.',
  },
)

export const AppCategoryAssignedTargetingOptionDetailsSchema = t.Object(
  {
    displayName: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The display name of the app category.',
        readOnly: true,
      }),
    ),
    negative: t.Optional(
      t.Boolean({ description: 'Indicates if this option is being negatively targeted.' }),
    ),
    targetingOptionId: t.Optional(
      t.String({
        description:
          'Required. The targeting_option_id field when targeting_type is `TARGETING_TYPE_APP_CATEGORY`.',
      }),
    ),
  },
  {
    description:
      'Details for assigned app category targeting option. This will be populated in the app_category_details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_APP_CATEGORY`.',
  },
)

export const AppCategoryTargetingOptionDetailsSchema = t.Object(
  {
    displayName: t.ReadonlyOptional(
      t.String({ description: 'Output only. The name of the app collection.', readOnly: true }),
    ),
  },
  {
    description:
      'Represents a targetable collection of apps. A collection lets you target dynamic groups of related apps that are maintained by the platform, for example `All Apps/Google Play/Games`. This will be populated in the app_category_details field when targeting_type is `TARGETING_TYPE_APP_CATEGORY`.',
  },
)

export const AssetSchema = t.Object(
  {
    content: t.Optional(
      t.String({
        description: 'The asset content. For uploaded assets, the content is the serving path.',
      }),
    ),
    mediaId: t.Optional(
      t.String({
        description:
          'Media ID of the uploaded asset. This is a unique identifier for the asset. This ID can be passed to other API calls, e.g. CreateCreative to associate the asset with a creative. The Media ID space updated on **April 5, 2023**. Update media IDs cached before **April 5, 2023** by retrieving the new media ID from associated creative resources or re-uploading the asset.',
      }),
    ),
  },
  { description: 'A single asset.' },
)

export const AssetAssociationSchema = t.Object(
  {
    asset: t.Optional(AssetSchema),
    role: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The role of this asset for the creative.', default: undefined },
      ),
    ),
  },
  { description: 'Asset association for the creative.' },
)

export const AssignedInventorySourceSchema = t.Object(
  {
    assignedInventorySourceId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The unique ID of the assigned inventory source. The ID is only unique within a given inventory source group. It may be reused in other contexts.',
        readOnly: true,
      }),
    ),
    inventorySourceId: t.Optional(
      t.String({ description: 'Required. The ID of the inventory source entity being targeted.' }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The resource name of the assigned inventory source.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'An assignment between a targetable inventory source and an inventory source group.',
  },
)

export const AssignedLocationSchema = t.Object(
  {
    assignedLocationId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The unique ID of the assigned location. The ID is only unique within a location list. It may be reused in other contexts.',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The resource name of the assigned location.',
        readOnly: true,
      }),
    ),
    targetingOptionId: t.Optional(
      t.String({
        description:
          'Required. The ID of the targeting option assigned to the location list. Must be of type TARGETING_TYPE_GEO_REGION.',
      }),
    ),
  },
  {
    description:
      'An assignment between a location list and a relevant targeting option. Currently, geo region targeting options are the only supported option for assignment.',
  },
)

export const FirstAndThirdPartyAudienceTargetingSettingSchema = t.Object(
  {
    firstAndThirdPartyAudienceId: t.Optional(
      t.String({
        description:
          'Required. First and third party audience id of the first and third party audience targeting setting. This id is first_and_third_party_audience_id.',
      }),
    ),
    recency: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'The recency of the first and third party audience targeting setting. Only applicable to first party audiences, otherwise will be ignored. For more info, refer to https://support.google.com/displayvideo/answer/2949947#recency When unspecified, no recency limit will be used.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Details of first and third party audience targeting setting.' },
)

export const FirstAndThirdPartyAudienceGroupSchema = t.Object(
  {
    settings: t.Optional(
      t.Array(FirstAndThirdPartyAudienceTargetingSettingSchema, {
        description:
          'Required. All first and third party audience targeting settings in first and third party audience group. Repeated settings with same id are not allowed.',
      }),
    ),
  },
  {
    description:
      'Details of first and third party audience group. All first and third party audience targeting settings are logically ‘OR’ of each other.',
  },
)

export const GoogleAudienceTargetingSettingSchema = t.Object(
  {
    googleAudienceId: t.Optional(
      t.String({
        description:
          'Required. Google audience id of the Google audience targeting setting. This id is google_audience_id.',
      }),
    ),
  },
  { description: 'Details of Google audience targeting setting.' },
)

export const GoogleAudienceGroupSchema = t.Object(
  {
    settings: t.Optional(
      t.Array(GoogleAudienceTargetingSettingSchema, {
        description:
          'Required. All Google audience targeting settings in Google audience group. Repeated settings with same id will be ignored.',
      }),
    ),
  },
  {
    description:
      'Details of Google audience group. All Google audience targeting settings are logically ‘OR’ of each other.',
  },
)

export const CombinedAudienceTargetingSettingSchema = t.Object(
  {
    combinedAudienceId: t.Optional(
      t.String({
        description:
          'Required. Combined audience id of combined audience targeting setting. This id is combined_audience_id.',
      }),
    ),
  },
  { description: 'Details of combined audience targeting setting.' },
)

export const CombinedAudienceGroupSchema = t.Object(
  {
    settings: t.Optional(
      t.Array(CombinedAudienceTargetingSettingSchema, {
        description:
          'Required. All combined audience targeting settings in combined audience group. Repeated settings with same id will be ignored. The number of combined audience settings should be no more than five, error will be thrown otherwise.',
      }),
    ),
  },
  {
    description:
      'Details of combined audience group. All combined audience targeting settings are logically ‘OR’ of each other.',
  },
)

export const CustomListTargetingSettingSchema = t.Object(
  {
    customListId: t.Optional(
      t.String({
        description:
          'Required. Custom id of custom list targeting setting. This id is custom_list_id.',
      }),
    ),
  },
  { description: 'Details of custom list targeting setting.' },
)

export const CustomListGroupSchema = t.Object(
  {
    settings: t.Optional(
      t.Array(CustomListTargetingSettingSchema, {
        description:
          'Required. All custom list targeting settings in custom list group. Repeated settings with same id will be ignored.',
      }),
    ),
  },
  {
    description:
      'Details of custom list group. All custom list targeting settings are logically ‘OR’ of each other.',
  },
)

export const AudienceGroupAssignedTargetingOptionDetailsSchema = t.Object(
  {
    excludedFirstAndThirdPartyAudienceGroup: t.Optional(FirstAndThirdPartyAudienceGroupSchema),
    excludedGoogleAudienceGroup: t.Optional(GoogleAudienceGroupSchema),
    includedCombinedAudienceGroup: t.Optional(CombinedAudienceGroupSchema),
    includedCustomListGroup: t.Optional(CustomListGroupSchema),
    includedFirstAndThirdPartyAudienceGroups: t.Optional(
      t.Array(FirstAndThirdPartyAudienceGroupSchema, {
        description:
          "The first and third party audience ids and recencies of included first and third party audience groups. Each first and third party audience group contains first and third party audience ids only. The relation between each first and third party audience group is INTERSECTION, and the result is UNION'ed with other audience groups. Repeated groups with same settings will be ignored.",
      }),
    ),
    includedGoogleAudienceGroup: t.Optional(GoogleAudienceGroupSchema),
  },
  {
    description:
      'Assigned audience group targeting option details. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_AUDIENCE_GROUP`. The relation between each group is UNION, except for excluded_first_and_third_party_audience_group and excluded_google_audience_group, of which COMPLEMENT is used as an INTERSECTION with other groups.',
  },
)

export const AudioContentTypeAssignedTargetingOptionDetailsSchema = t.Object(
  {
    audioContentType: t.Optional(
      t.UnionEnum(
        [
          'AUDIO_CONTENT_TYPE_UNSPECIFIED',
          'AUDIO_CONTENT_TYPE_UNKNOWN',
          'AUDIO_CONTENT_TYPE_MUSIC',
          'AUDIO_CONTENT_TYPE_BROADCAST',
          'AUDIO_CONTENT_TYPE_PODCAST',
        ],
        {
          description: 'The audio content type. Output only in v1. Required in v2.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Details for audio content type assigned targeting option. This will be populated in the audio_content_type_details field when targeting_type is `TARGETING_TYPE_AUDIO_CONTENT_TYPE`. Explicitly targeting all options is not supported. Remove all audio content type targeting options to achieve this effect.',
  },
)

export const AuthorizedSellerStatusAssignedTargetingOptionDetailsSchema = t.Object(
  {
    authorizedSellerStatus: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'AUTHORIZED_SELLER_STATUS_UNSPECIFIED',
          'AUTHORIZED_SELLER_STATUS_AUTHORIZED_DIRECT_SELLERS_ONLY',
          'AUTHORIZED_SELLER_STATUS_AUTHORIZED_AND_NON_PARTICIPATING_PUBLISHERS',
        ],
        {
          description: 'Output only. The authorized seller status to target.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    targetingOptionId: t.Optional(
      t.String({
        description:
          'Required. The targeting_option_id of a TargetingOption of type `TARGETING_TYPE_AUTHORIZED_SELLER_STATUS`.',
      }),
    ),
  },
  {
    description:
      'Represents an assigned authorized seller status. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_AUTHORIZED_SELLER_STATUS`.',
  },
)

export const BrowserAssignedTargetingOptionDetailsSchema = t.Object(
  {
    displayName: t.ReadonlyOptional(
      t.String({ description: 'Output only. The display name of the browser.', readOnly: true }),
    ),
    negative: t.Optional(
      t.Boolean({
        description:
          'Indicates if this option is being negatively targeted. All assigned browser targeting options on the same resource must have the same value for this field.',
      }),
    ),
    targetingOptionId: t.Optional(
      t.String({
        description:
          'Required. The targeting_option_id of a TargetingOption of type `TARGETING_TYPE_BROWSER`.',
      }),
    ),
  },
  {
    description:
      'Details for assigned browser targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_BROWSER`.',
  },
)

export const BusinessChainAssignedTargetingOptionDetailsSchema = t.Object(
  {
    displayName: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The display name of a business chain, e.g. "KFC", "Chase Bank".',
        readOnly: true,
      }),
    ),
    proximityRadiusAmount: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Required. The radius of the area around the business chain that will be targeted. The units of the radius are specified by proximity_radius_unit. Must be 1 to 800 if unit is `DISTANCE_UNIT_KILOMETERS` and 1 to 500 if unit is `DISTANCE_UNIT_MILES`. The minimum increment for both cases is 0.1. Inputs will be rounded to the nearest acceptable value if it is too granular, e.g. 15.57 will become 15.6.',
      }),
    ),
    proximityRadiusUnit: t.Optional(
      t.UnionEnum(
        ['DISTANCE_UNIT_UNSPECIFIED', 'DISTANCE_UNIT_MILES', 'DISTANCE_UNIT_KILOMETERS'],
        {
          description: 'Required. The unit of distance by which the targeting radius is measured.',
          default: undefined,
        },
      ),
    ),
    targetingOptionId: t.Optional(
      t.String({
        description:
          'Required. The targeting_option_id of a TargetingOption of type `TARGETING_TYPE_BUSINESS_CHAIN`. Accepted business chain targeting option IDs can be retrieved using SearchTargetingOptions.',
      }),
    ),
  },
  {
    description:
      'Details for assigned Business chain targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_BUSINESS_CHAIN`.',
  },
)

export const CarrierAndIspAssignedTargetingOptionDetailsSchema = t.Object(
  {
    displayName: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The display name of the carrier or ISP.',
        readOnly: true,
      }),
    ),
    negative: t.Optional(
      t.Boolean({
        description:
          'Indicates if this option is being negatively targeted. All assigned carrier and ISP targeting options on the same resource must have the same value for this field.',
      }),
    ),
    targetingOptionId: t.Optional(
      t.String({
        description:
          'Required. The targeting_option_id of a TargetingOption of type `TARGETING_TYPE_CARRIER_AND_ISP`.',
      }),
    ),
  },
  {
    description:
      'Details for assigned carrier and ISP targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_CARRIER_AND_ISP`.',
  },
)

export const CategoryAssignedTargetingOptionDetailsSchema = t.Object(
  {
    displayName: t.ReadonlyOptional(
      t.String({ description: 'Output only. The display name of the category.', readOnly: true }),
    ),
    negative: t.Optional(
      t.Boolean({ description: 'Indicates if this option is being negatively targeted.' }),
    ),
    targetingOptionId: t.Optional(
      t.String({
        description:
          'Required. The targeting_option_id field when targeting_type is `TARGETING_TYPE_CATEGORY`.',
      }),
    ),
  },
  {
    description:
      'Assigned category targeting option details. This will be populated in the category_details field when targeting_type is `TARGETING_TYPE_CATEGORY`.',
  },
)

export const ChannelAssignedTargetingOptionDetailsSchema = t.Object(
  {
    channelId: t.Optional(
      t.String({
        description:
          'Required. ID of the channel. Should refer to the channel ID field on a [Partner-owned channel](partners.channels#Channel.FIELDS.channel_id) or [advertiser-owned channel](advertisers.channels#Channel.FIELDS.channel_id) resource.',
      }),
    ),
    negative: t.Optional(
      t.Boolean({
        description:
          'Indicates if this option is being negatively targeted. For advertiser level assigned targeting option, this field must be true.',
      }),
    ),
  },
  {
    description:
      'Details for assigned channel targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_CHANNEL`.',
  },
)

export const ContentDurationAssignedTargetingOptionDetailsSchema = t.Object(
  {
    contentDuration: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'CONTENT_DURATION_UNSPECIFIED',
          'CONTENT_DURATION_UNKNOWN',
          'CONTENT_DURATION_0_TO_1_MIN',
          'CONTENT_DURATION_1_TO_5_MIN',
          'CONTENT_DURATION_5_TO_15_MIN',
          'CONTENT_DURATION_15_TO_30_MIN',
          'CONTENT_DURATION_30_TO_60_MIN',
          'CONTENT_DURATION_OVER_60_MIN',
        ],
        { description: 'Output only. The content duration.', readOnly: true, default: undefined },
      ),
    ),
    targetingOptionId: t.Optional(
      t.String({
        description:
          'Required. The targeting_option_id field when targeting_type is `TARGETING_TYPE_CONTENT_DURATION`.',
      }),
    ),
  },
  {
    description:
      'Details for content duration assigned targeting option. This will be populated in the content_duration_details field when targeting_type is `TARGETING_TYPE_CONTENT_DURATION`. Explicitly targeting all options is not supported. Remove all content duration targeting options to achieve this effect.',
  },
)

export const ContentGenreAssignedTargetingOptionDetailsSchema = t.Object(
  {
    displayName: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The display name of the content genre.',
        readOnly: true,
      }),
    ),
    negative: t.Optional(
      t.Boolean({ description: 'Indicates if this option is being negatively targeted.' }),
    ),
    targetingOptionId: t.Optional(
      t.String({
        description:
          'Required. The targeting_option_id field when targeting_type is `TARGETING_TYPE_CONTENT_GENRE`.',
      }),
    ),
  },
  {
    description:
      'Details for content genre assigned targeting option. This will be populated in the content_genre_details field when targeting_type is `TARGETING_TYPE_CONTENT_GENRE`. Explicitly targeting all options is not supported. Remove all content genre targeting options to achieve this effect.',
  },
)

export const ContentInstreamPositionAssignedTargetingOptionDetailsSchema = t.Object(
  {
    adType: t.ReadonlyOptional(
      t.UnionEnum(['AD_TYPE_UNSPECIFIED', 'AD_TYPE_DISPLAY', 'AD_TYPE_VIDEO', 'AD_TYPE_AUDIO'], {
        description:
          'Output only. The ad type to target. Only applicable to insertion order targeting and new line items supporting the specified ad type will inherit this targeting option by default. Possible values are: * `AD_TYPE_VIDEO`, the setting will be inherited by new line item when line_item_type is `LINE_ITEM_TYPE_VIDEO_DEFAULT`. * `AD_TYPE_AUDIO`, the setting will be inherited by new line item when line_item_type is `LINE_ITEM_TYPE_AUDIO_DEFAULT`.',
        readOnly: true,
        default: undefined,
      }),
    ),
    contentInstreamPosition: t.Optional(
      t.UnionEnum(
        [
          'CONTENT_INSTREAM_POSITION_UNSPECIFIED',
          'CONTENT_INSTREAM_POSITION_PRE_ROLL',
          'CONTENT_INSTREAM_POSITION_MID_ROLL',
          'CONTENT_INSTREAM_POSITION_POST_ROLL',
          'CONTENT_INSTREAM_POSITION_UNKNOWN',
        ],
        {
          description:
            'The content instream position for video or audio ads. Output only in v1. Required in v2.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Assigned content instream position targeting option details. This will be populated in the content_instream_position_details field when targeting_type is `TARGETING_TYPE_CONTENT_INSTREAM_POSITION`.',
  },
)

export const ContentOutstreamPositionAssignedTargetingOptionDetailsSchema = t.Object(
  {
    adType: t.ReadonlyOptional(
      t.UnionEnum(['AD_TYPE_UNSPECIFIED', 'AD_TYPE_DISPLAY', 'AD_TYPE_VIDEO', 'AD_TYPE_AUDIO'], {
        description:
          'Output only. The ad type to target. Only applicable to insertion order targeting and new line items supporting the specified ad type will inherit this targeting option by default. Possible values are: * `AD_TYPE_DISPLAY`, the setting will be inherited by new line item when line_item_type is `LINE_ITEM_TYPE_DISPLAY_DEFAULT`. * `AD_TYPE_VIDEO`, the setting will be inherited by new line item when line_item_type is `LINE_ITEM_TYPE_VIDEO_DEFAULT`.',
        readOnly: true,
        default: undefined,
      }),
    ),
    contentOutstreamPosition: t.Optional(
      t.UnionEnum(
        [
          'CONTENT_OUTSTREAM_POSITION_UNSPECIFIED',
          'CONTENT_OUTSTREAM_POSITION_UNKNOWN',
          'CONTENT_OUTSTREAM_POSITION_IN_ARTICLE',
          'CONTENT_OUTSTREAM_POSITION_IN_BANNER',
          'CONTENT_OUTSTREAM_POSITION_IN_FEED',
          'CONTENT_OUTSTREAM_POSITION_INTERSTITIAL',
        ],
        {
          description: 'The content outstream position. Output only in v1. Required in v2.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Assigned content outstream position targeting option details. This will be populated in the content_outstream_position_details field when targeting_type is `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION`.',
  },
)

export const ContentStreamTypeAssignedTargetingOptionDetailsSchema = t.Object(
  {
    contentStreamType: t.ReadonlyOptional(
      t.UnionEnum(['CONTENT_STREAM_TYPE_UNSPECIFIED', 'CONTENT_LIVE_STREAM', 'CONTENT_ON_DEMAND'], {
        description: 'Output only. The content stream type.',
        readOnly: true,
        default: undefined,
      }),
    ),
    targetingOptionId: t.Optional(
      t.String({
        description:
          'Required. The targeting_option_id field when targeting_type is `TARGETING_TYPE_CONTENT_STREAM_TYPE`.',
      }),
    ),
  },
  {
    description:
      'Details for content stream type assigned targeting option. This will be populated in the content_stream_type_details field when targeting_type is `TARGETING_TYPE_CONTENT_STREAM_TYPE`. Explicitly targeting all options is not supported. Remove all content stream type targeting options to achieve this effect.',
  },
)

export const DayAndTimeAssignedTargetingOptionDetailsSchema = t.Object(
  {
    dayOfWeek: t.Optional(
      t.UnionEnum(
        [
          'DAY_OF_WEEK_UNSPECIFIED',
          'MONDAY',
          'TUESDAY',
          'WEDNESDAY',
          'THURSDAY',
          'FRIDAY',
          'SATURDAY',
          'SUNDAY',
        ],
        {
          description: 'Required. The day of the week for this day and time targeting setting.',
          default: undefined,
        },
      ),
    ),
    endHour: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Required. The end hour for day and time targeting. Must be between 1 (1 hour after start of day) and 24 (end of day).',
      }),
    ),
    startHour: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Required. The start hour for day and time targeting. Must be between 0 (start of day) and 23 (1 hour before end of day).',
      }),
    ),
    timeZoneResolution: t.Optional(
      t.UnionEnum(
        [
          'TIME_ZONE_RESOLUTION_UNSPECIFIED',
          'TIME_ZONE_RESOLUTION_END_USER',
          'TIME_ZONE_RESOLUTION_ADVERTISER',
        ],
        {
          description:
            'Required. The mechanism used to determine which timezone to use for this day and time targeting setting.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Representation of a segment of time defined on a specific day of the week and with a start and end time. The time represented by `start_hour` must be before the time represented by `end_hour`.',
  },
)

export const DeviceMakeModelAssignedTargetingOptionDetailsSchema = t.Object(
  {
    displayName: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The display name of the device make and model.',
        readOnly: true,
      }),
    ),
    negative: t.Optional(
      t.Boolean({ description: 'Indicates if this option is being negatively targeted.' }),
    ),
    targetingOptionId: t.Optional(
      t.String({
        description:
          'Required. The targeting_option_id field when targeting_type is `TARGETING_TYPE_DEVICE_MAKE_MODEL`.',
      }),
    ),
  },
  {
    description:
      'Assigned device make and model targeting option details. This will be populated in the device_make_model_details field when targeting_type is `TARGETING_TYPE_DEVICE_MAKE_MODEL`.',
  },
)

export const DeviceTypeAssignedTargetingOptionDetailsSchema = t.Object(
  {
    deviceType: t.Optional(
      t.UnionEnum(
        [
          'DEVICE_TYPE_UNSPECIFIED',
          'DEVICE_TYPE_COMPUTER',
          'DEVICE_TYPE_CONNECTED_TV',
          'DEVICE_TYPE_SMART_PHONE',
          'DEVICE_TYPE_TABLET',
        ],
        {
          description: 'The display name of the device type. Output only in v1. Required in v2.',
          default: undefined,
        },
      ),
    ),
    youtubeAndPartnersBidMultiplier: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          'Output only. Bid multiplier allows you to show your ads more or less frequently based on the device type. It will apply a multiplier on the original bid price. When this field is 0, it indicates this field is not applicable instead of multiplying 0 on the original bid price. For example, if the bid price without multiplier is $10.0 and the multiplier is 1.5 for Tablet, the resulting bid price for Tablet will be $15.0. Only applicable to YouTube and Partners line items.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Targeting details for device type. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_DEVICE_TYPE`.',
  },
)

export const DigitalContentLabelAssignedTargetingOptionDetailsSchema = t.Object(
  {
    excludedContentRatingTier: t.Optional(
      t.UnionEnum(
        [
          'CONTENT_RATING_TIER_UNSPECIFIED',
          'CONTENT_RATING_TIER_UNRATED',
          'CONTENT_RATING_TIER_GENERAL',
          'CONTENT_RATING_TIER_PARENTAL_GUIDANCE',
          'CONTENT_RATING_TIER_TEENS',
          'CONTENT_RATING_TIER_MATURE',
          'CONTENT_RATING_TIER_FAMILIES',
        ],
        {
          description:
            'Required. The display name of the digital content label rating tier to be EXCLUDED.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Targeting details for digital content label. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION`.',
  },
)

export const EnvironmentAssignedTargetingOptionDetailsSchema = t.Object(
  {
    environment: t.Optional(
      t.UnionEnum(
        [
          'ENVIRONMENT_UNSPECIFIED',
          'ENVIRONMENT_WEB_OPTIMIZED',
          'ENVIRONMENT_WEB_NOT_OPTIMIZED',
          'ENVIRONMENT_APP',
        ],
        {
          description: 'The serving environment. Output only in v1. Required in v2.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Assigned environment targeting option details. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_ENVIRONMENT`.',
  },
)

export const ExchangeAssignedTargetingOptionDetailsSchema = t.Object(
  {
    exchange: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Required. The enum value for the exchange.', default: undefined },
      ),
    ),
  },
  {
    description:
      'Details for assigned exchange targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_EXCHANGE`.',
  },
)

export const GenderAssignedTargetingOptionDetailsSchema = t.Object(
  {
    gender: t.Optional(
      t.UnionEnum(['GENDER_UNSPECIFIED', 'GENDER_MALE', 'GENDER_FEMALE', 'GENDER_UNKNOWN'], {
        description: 'The gender of the audience. Output only in v1. Required in v2.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Details for assigned gender targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_GENDER`.',
  },
)

export const GeoRegionAssignedTargetingOptionDetailsSchema = t.Object(
  {
    displayName: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The display name of the geographic region (e.g., "Ontario, Canada").',
        readOnly: true,
      }),
    ),
    geoRegionType: t.ReadonlyOptional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'Output only. The type of geographic region targeting.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    negative: t.Optional(
      t.Boolean({ description: 'Indicates if this option is being negatively targeted.' }),
    ),
    targetingOptionId: t.Optional(
      t.String({
        description:
          'Required. The targeting_option_id of a TargetingOption of type `TARGETING_TYPE_GEO_REGION`.',
      }),
    ),
  },
  {
    description:
      'Details for assigned geographic region targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_GEO_REGION`.',
  },
)

export const HouseholdIncomeAssignedTargetingOptionDetailsSchema = t.Object(
  {
    householdIncome: t.Optional(
      t.UnionEnum(
        [
          'HOUSEHOLD_INCOME_UNSPECIFIED',
          'HOUSEHOLD_INCOME_UNKNOWN',
          'HOUSEHOLD_INCOME_LOWER_50_PERCENT',
          'HOUSEHOLD_INCOME_TOP_41_TO_50_PERCENT',
          'HOUSEHOLD_INCOME_TOP_31_TO_40_PERCENT',
          'HOUSEHOLD_INCOME_TOP_21_TO_30_PERCENT',
          'HOUSEHOLD_INCOME_TOP_11_TO_20_PERCENT',
          'HOUSEHOLD_INCOME_TOP_10_PERCENT',
        ],
        {
          description: 'The household income of the audience. Output only in v1. Required in v2.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Details for assigned household income targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_HOUSEHOLD_INCOME`.',
  },
)

export const InventorySourceAssignedTargetingOptionDetailsSchema = t.Object(
  {
    inventorySourceId: t.Optional(
      t.String({
        description:
          'Required. ID of the inventory source. Should refer to the inventory_source_id field of an InventorySource resource.',
      }),
    ),
  },
  {
    description:
      'Targeting details for inventory source. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_INVENTORY_SOURCE`.',
  },
)

export const InventorySourceGroupAssignedTargetingOptionDetailsSchema = t.Object(
  {
    inventorySourceGroupId: t.Optional(
      t.String({
        description:
          'Required. ID of the inventory source group. Should refer to the inventory_source_group_id field of an InventorySourceGroup resource.',
      }),
    ),
  },
  {
    description:
      'Targeting details for inventory source group. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_INVENTORY_SOURCE_GROUP`.',
  },
)

export const KeywordAssignedTargetingOptionDetailsSchema = t.Object(
  {
    keyword: t.Optional(
      t.String({
        description:
          'Required. The keyword, for example `car insurance`. Positive keyword cannot be offensive word. Must be UTF-8 encoded with a maximum size of 255 bytes. Maximum number of characters is 80. Maximum number of words is 10.',
      }),
    ),
    negative: t.Optional(
      t.Boolean({ description: 'Indicates if this option is being negatively targeted.' }),
    ),
  },
  {
    description:
      'Details for assigned keyword targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_KEYWORD`.',
  },
)

export const LanguageAssignedTargetingOptionDetailsSchema = t.Object(
  {
    displayName: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The display name of the language (e.g., "French").',
        readOnly: true,
      }),
    ),
    negative: t.Optional(
      t.Boolean({
        description:
          'Indicates if this option is being negatively targeted. All assigned language targeting options on the same resource must have the same value for this field.',
      }),
    ),
    targetingOptionId: t.Optional(
      t.String({
        description:
          'Required. The targeting_option_id of a TargetingOption of type `TARGETING_TYPE_LANGUAGE`.',
      }),
    ),
  },
  {
    description:
      'Details for assigned language targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_LANGUAGE`.',
  },
)

export const NativeContentPositionAssignedTargetingOptionDetailsSchema = t.Object(
  {
    contentPosition: t.Optional(
      t.UnionEnum(
        [
          'NATIVE_CONTENT_POSITION_UNSPECIFIED',
          'NATIVE_CONTENT_POSITION_UNKNOWN',
          'NATIVE_CONTENT_POSITION_IN_ARTICLE',
          'NATIVE_CONTENT_POSITION_IN_FEED',
          'NATIVE_CONTENT_POSITION_PERIPHERAL',
          'NATIVE_CONTENT_POSITION_RECOMMENDATION',
        ],
        {
          description: 'The content position. Output only in v1. Required in v2.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Details for native content position assigned targeting option. This will be populated in the native_content_position_details field when targeting_type is `TARGETING_TYPE_NATIVE_CONTENT_POSITION`. Explicitly targeting all options is not supported. Remove all native content position targeting options to achieve this effect.',
  },
)

export const NegativeKeywordListAssignedTargetingOptionDetailsSchema = t.Object(
  {
    negativeKeywordListId: t.Optional(
      t.String({
        description:
          'Required. ID of the negative keyword list. Should refer to the negative_keyword_list_id field of a NegativeKeywordList resource.',
      }),
    ),
  },
  {
    description:
      'Targeting details for negative keyword list. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_NEGATIVE_KEYWORD_LIST`.',
  },
)

export const OmidAssignedTargetingOptionDetailsSchema = t.Object(
  {
    omid: t.Optional(
      t.UnionEnum(['OMID_UNSPECIFIED', 'OMID_FOR_MOBILE_DISPLAY_ADS'], {
        description:
          'The type of Open Measurement enabled inventory. Output only in v1. Required in v2.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Represents a targetable Open Measurement enabled inventory type. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_OMID`.',
  },
)

export const OnScreenPositionAssignedTargetingOptionDetailsSchema = t.Object(
  {
    adType: t.ReadonlyOptional(
      t.UnionEnum(['AD_TYPE_UNSPECIFIED', 'AD_TYPE_DISPLAY', 'AD_TYPE_VIDEO', 'AD_TYPE_AUDIO'], {
        description:
          'Output only. The ad type to target. Only applicable to insertion order targeting and new line items supporting the specified ad type will inherit this targeting option by default. Possible values are: * `AD_TYPE_DISPLAY`, the setting will be inherited by new line item when line_item_type is `LINE_ITEM_TYPE_DISPLAY_DEFAULT`. * `AD_TYPE_VIDEO`, the setting will be inherited by new line item when line_item_type is `LINE_ITEM_TYPE_VIDEO_DEFAULT`.',
        readOnly: true,
        default: undefined,
      }),
    ),
    onScreenPosition: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'ON_SCREEN_POSITION_UNSPECIFIED',
          'ON_SCREEN_POSITION_UNKNOWN',
          'ON_SCREEN_POSITION_ABOVE_THE_FOLD',
          'ON_SCREEN_POSITION_BELOW_THE_FOLD',
        ],
        { description: 'Output only. The on screen position.', readOnly: true, default: undefined },
      ),
    ),
    targetingOptionId: t.Optional(
      t.String({
        description:
          'Required. The targeting_option_id field when targeting_type is `TARGETING_TYPE_ON_SCREEN_POSITION`.',
      }),
    ),
  },
  {
    description:
      'On screen position targeting option details. This will be populated in the on_screen_position_details field when targeting_type is `TARGETING_TYPE_ON_SCREEN_POSITION`.',
  },
)

export const OperatingSystemAssignedTargetingOptionDetailsSchema = t.Object(
  {
    displayName: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The display name of the operating system.',
        readOnly: true,
      }),
    ),
    negative: t.Optional(
      t.Boolean({ description: 'Indicates if this option is being negatively targeted.' }),
    ),
    targetingOptionId: t.Optional(
      t.String({
        description:
          'Required. The targeting option ID populated in targeting_option_id field when targeting_type is `TARGETING_TYPE_OPERATING_SYSTEM`.',
      }),
    ),
  },
  {
    description:
      'Assigned operating system targeting option details. This will be populated in the operating_system_details field when targeting_type is `TARGETING_TYPE_OPERATING_SYSTEM`.',
  },
)

export const ParentalStatusAssignedTargetingOptionDetailsSchema = t.Object(
  {
    parentalStatus: t.Optional(
      t.UnionEnum(
        [
          'PARENTAL_STATUS_UNSPECIFIED',
          'PARENTAL_STATUS_PARENT',
          'PARENTAL_STATUS_NOT_A_PARENT',
          'PARENTAL_STATUS_UNKNOWN',
        ],
        {
          description: 'The parental status of the audience. Output only in v1. Required in v2.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Details for assigned parental status targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_PARENTAL_STATUS`.',
  },
)

export const PoiAssignedTargetingOptionDetailsSchema = t.Object(
  {
    displayName: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The display name of a POI, e.g. "Times Square", "Space Needle", followed by its full address if available.',
        readOnly: true,
      }),
    ),
    latitude: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description: 'Output only. Latitude of the POI rounding to 6th decimal place.',
        readOnly: true,
      }),
    ),
    longitude: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description: 'Output only. Longitude of the POI rounding to 6th decimal place.',
        readOnly: true,
      }),
    ),
    proximityRadiusAmount: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Required. The radius of the area around the POI that will be targeted. The units of the radius are specified by proximity_radius_unit. Must be 1 to 800 if unit is `DISTANCE_UNIT_KILOMETERS` and 1 to 500 if unit is `DISTANCE_UNIT_MILES`.',
      }),
    ),
    proximityRadiusUnit: t.Optional(
      t.UnionEnum(
        ['DISTANCE_UNIT_UNSPECIFIED', 'DISTANCE_UNIT_MILES', 'DISTANCE_UNIT_KILOMETERS'],
        {
          description: 'Required. The unit of distance by which the targeting radius is measured.',
          default: undefined,
        },
      ),
    ),
    targetingOptionId: t.Optional(
      t.String({
        description:
          'Required. The targeting_option_id of a TargetingOption of type `TARGETING_TYPE_POI`. Accepted POI targeting option IDs can be retrieved using SearchTargetingOptions. If targeting a specific latitude/longitude coordinate removed from an address or POI name, you can generate the necessary targeting option ID by rounding the desired coordinate values to the 6th decimal place, removing the decimals, and concatenating the string values separated by a semicolon. For example, you can target the latitude/longitude pair of 40.7414691, -74.003387 using the targeting option ID "40741469;-74003387".',
      }),
    ),
  },
  {
    description:
      'Details for assigned POI targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_POI`.',
  },
)

export const ProximityLocationListAssignedTargetingOptionDetailsSchema = t.Object(
  {
    proximityLocationListId: t.Optional(
      t.String({
        description:
          'Required. ID of the proximity location list. Should refer to the location_list_id field of a LocationList resource whose type is `TARGETING_LOCATION_TYPE_PROXIMITY`.',
      }),
    ),
    proximityRadius: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Required. Radius expressed in the distance units set in proximity_radius_unit. This represents the size of the area around a chosen location that will be targeted. Radius should be between 1 and 500 miles or 800 kilometers.',
      }),
    ),
    proximityRadiusUnit: t.Optional(
      t.UnionEnum(
        [
          'PROXIMITY_RADIUS_UNIT_UNSPECIFIED',
          'PROXIMITY_RADIUS_UNIT_MILES',
          'PROXIMITY_RADIUS_UNIT_KILOMETERS',
        ],
        { description: 'Required. Radius distance units.', default: undefined },
      ),
    ),
  },
  {
    description:
      'Targeting details for proximity location list. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_PROXIMITY_LOCATION_LIST`.',
  },
)

export const RegionalLocationListAssignedTargetingOptionDetailsSchema = t.Object(
  {
    negative: t.Optional(
      t.Boolean({ description: 'Indicates if this option is being negatively targeted.' }),
    ),
    regionalLocationListId: t.Optional(
      t.String({
        description:
          'Required. ID of the regional location list. Should refer to the location_list_id field of a LocationList resource whose type is `TARGETING_LOCATION_TYPE_REGIONAL`.',
      }),
    ),
  },
  {
    description:
      'Targeting details for regional location list. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_REGIONAL_LOCATION_LIST`.',
  },
)

export const SensitiveCategoryAssignedTargetingOptionDetailsSchema = t.Object(
  {
    excludedSensitiveCategory: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Required. An enum for the DV360 Sensitive category content classified to be EXCLUDED.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Targeting details for sensitive category. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION`.',
  },
)

export const SessionPositionAssignedTargetingOptionDetailsSchema = t.Object(
  {
    sessionPosition: t.Optional(
      t.UnionEnum(['SESSION_POSITION_UNSPECIFIED', 'SESSION_POSITION_FIRST_IMPRESSION'], {
        description: 'The position where the ad will show in a session.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Details for session position assigned targeting option. This will be populated in the session_position_details field when targeting_type is `TARGETING_TYPE_SESSION_POSITION`.',
  },
)

export const SubExchangeAssignedTargetingOptionDetailsSchema = t.Object(
  {
    targetingOptionId: t.Optional(
      t.String({
        description:
          'Required. The targeting_option_id of a TargetingOption of type `TARGETING_TYPE_SUB_EXCHANGE`.',
      }),
    ),
  },
  {
    description:
      'Details for assigned sub-exchange targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_SUB_EXCHANGE`.',
  },
)

export const DoubleVerifyAppStarRatingSchema = t.Object(
  {
    avoidInsufficientStarRating: t.Optional(
      t.Boolean({ description: 'Avoid bidding on apps with insufficient star ratings.' }),
    ),
    avoidedStarRating: t.Optional(
      t.UnionEnum(
        [
          'APP_STAR_RATE_UNSPECIFIED',
          'APP_STAR_RATE_1_POINT_5_LESS',
          'APP_STAR_RATE_2_LESS',
          'APP_STAR_RATE_2_POINT_5_LESS',
          'APP_STAR_RATE_3_LESS',
          'APP_STAR_RATE_3_POINT_5_LESS',
          'APP_STAR_RATE_4_LESS',
          'APP_STAR_RATE_4_POINT_5_LESS',
        ],
        { description: 'Avoid bidding on apps with the star ratings.', default: undefined },
      ),
    ),
  },
  { description: 'Details of DoubleVerify star ratings settings.' },
)

export const DoubleVerifyBrandSafetyCategoriesSchema = t.Object(
  {
    avoidUnknownBrandSafetyCategory: t.Optional(
      t.Boolean({ description: 'Unknown or unrateable.' }),
    ),
    avoidedHighSeverityCategories: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'HIGHER_SEVERITY_UNSPECIFIED',
            'ADULT_CONTENT_PORNOGRAPHY',
            'COPYRIGHT_INFRINGEMENT',
            'SUBSTANCE_ABUSE',
            'GRAPHIC_VIOLENCE_WEAPONS',
            'HATE_PROFANITY',
            'CRIMINAL_SKILLS',
            'NUISANCE_INCENTIVIZED_MALWARE_CLUTTER',
          ],
          { default: undefined },
        ),
        { description: 'Brand safety high severity avoidance categories.' },
      ),
    ),
    avoidedMediumSeverityCategories: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        { description: 'Brand safety medium severity avoidance categories.' },
      ),
    ),
  },
  { description: 'Settings for brand safety controls.' },
)

export const DoubleVerifyDisplayViewabilitySchema = t.Object(
  {
    iab: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'Target web and app inventory to maximize IAB viewable rate.',
          default: undefined,
        },
      ),
    ),
    viewableDuring: t.Optional(
      t.UnionEnum(
        [
          'AVERAGE_VIEW_DURATION_UNSPECIFIED',
          'AVERAGE_VIEW_DURATION_5_SEC',
          'AVERAGE_VIEW_DURATION_10_SEC',
          'AVERAGE_VIEW_DURATION_15_SEC',
        ],
        {
          description: 'Target web and app inventory to maximize 100% viewable duration.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Details of DoubleVerify display viewability settings.' },
)

export const DoubleVerifyFraudInvalidTrafficSchema = t.Object(
  {
    avoidInsufficientOption: t.Optional(
      t.Boolean({ description: 'Insufficient Historical Fraud & IVT Stats.' }),
    ),
    avoidedFraudOption: t.Optional(
      t.UnionEnum(
        [
          'FRAUD_UNSPECIFIED',
          'AD_IMPRESSION_FRAUD_100',
          'AD_IMPRESSION_FRAUD_50',
          'AD_IMPRESSION_FRAUD_25',
          'AD_IMPRESSION_FRAUD_10',
          'AD_IMPRESSION_FRAUD_8',
          'AD_IMPRESSION_FRAUD_6',
          'AD_IMPRESSION_FRAUD_4',
          'AD_IMPRESSION_FRAUD_2',
        ],
        { description: 'Avoid Sites and Apps with historical Fraud & IVT.', default: undefined },
      ),
    ),
  },
  { description: 'DoubleVerify Fraud & Invalid Traffic settings.' },
)

export const DoubleVerifyVideoViewabilitySchema = t.Object(
  {
    playerImpressionRate: t.Optional(
      t.UnionEnum(
        [
          'PLAYER_SIZE_400X300_UNSPECIFIED',
          'PLAYER_SIZE_400X300_95',
          'PLAYER_SIZE_400X300_70',
          'PLAYER_SIZE_400X300_25',
          'PLAYER_SIZE_400X300_5',
        ],
        {
          description:
            'Target inventory to maximize impressions with 400x300 or greater player size.',
          default: undefined,
        },
      ),
    ),
    videoIab: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Target web inventory to maximize IAB viewable rate.', default: undefined },
      ),
    ),
    videoViewableRate: t.Optional(
      t.UnionEnum(
        [
          'VIDEO_VIEWABLE_RATE_UNSPECIFIED',
          'VIEWED_PERFORMANCE_40_PERCENT_HIGHER',
          'VIEWED_PERFORMANCE_35_PERCENT_HIGHER',
          'VIEWED_PERFORMANCE_30_PERCENT_HIGHER',
          'VIEWED_PERFORMANCE_25_PERCENT_HIGHER',
          'VIEWED_PERFORMANCE_20_PERCENT_HIGHER',
          'VIEWED_PERFORMANCE_10_PERCENT_HIGHER',
        ],
        {
          description: 'Target web inventory to maximize fully viewable rate.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Details of DoubleVerify video viewability settings.' },
)

export const DoubleVerifySchema = t.Object(
  {
    appStarRating: t.Optional(DoubleVerifyAppStarRatingSchema),
    avoidedAgeRatings: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'AGE_RATING_UNSPECIFIED',
            'APP_AGE_RATE_UNKNOWN',
            'APP_AGE_RATE_4_PLUS',
            'APP_AGE_RATE_9_PLUS',
            'APP_AGE_RATE_12_PLUS',
            'APP_AGE_RATE_17_PLUS',
            'APP_AGE_RATE_18_PLUS',
          ],
          { default: undefined },
        ),
        { description: 'Avoid bidding on apps with the age rating.' },
      ),
    ),
    brandSafetyCategories: t.Optional(DoubleVerifyBrandSafetyCategoriesSchema),
    customSegmentId: t.Optional(
      t.String({
        description:
          'The custom segment ID provided by DoubleVerify. The ID must start with "51" and consist of eight digits. Custom segment ID cannot be specified along with any of the following fields: * brand_safety_categories * avoided_age_ratings * app_star_rating * fraud_invalid_traffic',
      }),
    ),
    displayViewability: t.Optional(DoubleVerifyDisplayViewabilitySchema),
    fraudInvalidTraffic: t.Optional(DoubleVerifyFraudInvalidTrafficSchema),
    videoViewability: t.Optional(DoubleVerifyVideoViewabilitySchema),
  },
  { description: 'Details of DoubleVerify settings.' },
)

export const IntegralAdScienceSchema = t.Object(
  {
    customSegmentId: t.Optional(
      t.Array(t.String(), {
        description:
          'The custom segment ID provided by Integral Ad Science. The ID must be between `1000001` and `1999999`, inclusive.',
      }),
    ),
    displayViewability: t.Optional(
      t.UnionEnum(
        [
          'PERFORMANCE_VIEWABILITY_UNSPECIFIED',
          'PERFORMANCE_VIEWABILITY_40',
          'PERFORMANCE_VIEWABILITY_50',
          'PERFORMANCE_VIEWABILITY_60',
          'PERFORMANCE_VIEWABILITY_70',
        ],
        {
          description: 'Display Viewability section (applicable to display line items only).',
          default: undefined,
        },
      ),
    ),
    excludeUnrateable: t.Optional(t.Boolean({ description: 'Brand Safety - **Unrateable**.' })),
    excludedAdFraudRisk: t.Optional(
      t.UnionEnum(
        ['SUSPICIOUS_ACTIVITY_UNSPECIFIED', 'SUSPICIOUS_ACTIVITY_HR', 'SUSPICIOUS_ACTIVITY_HMR'],
        { description: 'Ad Fraud settings.', default: undefined },
      ),
    ),
    excludedAdultRisk: t.Optional(
      t.UnionEnum(['ADULT_UNSPECIFIED', 'ADULT_HR', 'ADULT_HMR'], {
        description: 'Brand Safety - **Adult content**.',
        default: undefined,
      }),
    ),
    excludedAlcoholRisk: t.Optional(
      t.UnionEnum(['ALCOHOL_UNSPECIFIED', 'ALCOHOL_HR', 'ALCOHOL_HMR'], {
        description: 'Brand Safety - **Alcohol**.',
        default: undefined,
      }),
    ),
    excludedDrugsRisk: t.Optional(
      t.UnionEnum(['DRUGS_UNSPECIFIED', 'DRUGS_HR', 'DRUGS_HMR'], {
        description: 'Brand Safety - **Drugs**.',
        default: undefined,
      }),
    ),
    excludedGamblingRisk: t.Optional(
      t.UnionEnum(['GAMBLING_UNSPECIFIED', 'GAMBLING_HR', 'GAMBLING_HMR'], {
        description: 'Brand Safety - **Gambling**.',
        default: undefined,
      }),
    ),
    excludedHateSpeechRisk: t.Optional(
      t.UnionEnum(['HATE_SPEECH_UNSPECIFIED', 'HATE_SPEECH_HR', 'HATE_SPEECH_HMR'], {
        description: 'Brand Safety - **Hate speech**.',
        default: undefined,
      }),
    ),
    excludedIllegalDownloadsRisk: t.Optional(
      t.UnionEnum(
        ['ILLEGAL_DOWNLOADS_UNSPECIFIED', 'ILLEGAL_DOWNLOADS_HR', 'ILLEGAL_DOWNLOADS_HMR'],
        { description: 'Brand Safety - **Illegal downloads**.', default: undefined },
      ),
    ),
    excludedOffensiveLanguageRisk: t.Optional(
      t.UnionEnum(
        ['OFFENSIVE_LANGUAGE_UNSPECIFIED', 'OFFENSIVE_LANGUAGE_HR', 'OFFENSIVE_LANGUAGE_HMR'],
        { description: 'Brand Safety - **Offensive language**.', default: undefined },
      ),
    ),
    excludedViolenceRisk: t.Optional(
      t.UnionEnum(['VIOLENCE_UNSPECIFIED', 'VIOLENCE_HR', 'VIOLENCE_HMR'], {
        description: 'Brand Safety - **Violence**.',
        default: undefined,
      }),
    ),
    traqScoreOption: t.Optional(
      t.UnionEnum(
        [
          'TRAQ_UNSPECIFIED',
          'TRAQ_250',
          'TRAQ_500',
          'TRAQ_600',
          'TRAQ_700',
          'TRAQ_750',
          'TRAQ_875',
          'TRAQ_1000',
        ],
        {
          description: 'True advertising quality (applicable to Display line items only).',
          default: undefined,
        },
      ),
    ),
    videoViewability: t.Optional(
      t.UnionEnum(
        [
          'VIDEO_VIEWABILITY_UNSPECIFIED',
          'VIDEO_VIEWABILITY_40',
          'VIDEO_VIEWABILITY_50',
          'VIDEO_VIEWABILITY_60',
          'VIDEO_VIEWABILITY_70',
        ],
        {
          description: 'Video Viewability Section (applicable to video line items only).',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Details of Integral Ad Science settings.' },
)

export const ThirdPartyVerifierAssignedTargetingOptionDetailsSchema = t.Object(
  {
    adloox: t.Optional(AdlooxSchema),
    doubleVerify: t.Optional(DoubleVerifySchema),
    integralAdScience: t.Optional(IntegralAdScienceSchema),
  },
  {
    description:
      'Assigned third party verifier targeting option details. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_THIRD_PARTY_VERIFIER`.',
  },
)

export const UrlAssignedTargetingOptionDetailsSchema = t.Object(
  {
    negative: t.Optional(
      t.Boolean({ description: 'Indicates if this option is being negatively targeted.' }),
    ),
    url: t.Optional(
      t.String({
        description:
          'Required. The URL, for example `example.com`. DV360 supports two levels of subdirectory targeting, for example `www.example.com/one-subdirectory-level/second-level`, and five levels of subdomain targeting, for example `five.four.three.two.one.example.com`.',
      }),
    ),
  },
  {
    description:
      'Details for assigned URL targeting option. This will be populated in the details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_URL`.',
  },
)

export const UserRewardedContentAssignedTargetingOptionDetailsSchema = t.Object(
  {
    targetingOptionId: t.Optional(
      t.String({
        description:
          'Required. The targeting_option_id field when targeting_type is `TARGETING_TYPE_USER_REWARDED_CONTENT`.',
      }),
    ),
    userRewardedContent: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'USER_REWARDED_CONTENT_UNSPECIFIED',
          'USER_REWARDED_CONTENT_USER_REWARDED',
          'USER_REWARDED_CONTENT_NOT_USER_REWARDED',
        ],
        {
          description: 'Output only. User rewarded content status for video ads.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'User rewarded content targeting option details. This will be populated in the user_rewarded_content_details field when targeting_type is `TARGETING_TYPE_USER_REWARDED_CONTENT`.',
  },
)

export const VideoPlayerSizeAssignedTargetingOptionDetailsSchema = t.Object(
  {
    videoPlayerSize: t.Optional(
      t.UnionEnum(
        [
          'VIDEO_PLAYER_SIZE_UNSPECIFIED',
          'VIDEO_PLAYER_SIZE_SMALL',
          'VIDEO_PLAYER_SIZE_LARGE',
          'VIDEO_PLAYER_SIZE_HD',
          'VIDEO_PLAYER_SIZE_UNKNOWN',
        ],
        {
          description: 'The video player size. Output only in v1. Required in v2.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Video player size targeting option details. This will be populated in the video_player_size_details field when targeting_type is `TARGETING_TYPE_VIDEO_PLAYER_SIZE`. Explicitly targeting all options is not supported. Remove all video player size targeting options to achieve this effect.',
  },
)

export const ViewabilityAssignedTargetingOptionDetailsSchema = t.Object(
  {
    viewability: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'The predicted viewability percentage. Output only in v1. Required in v2.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Assigned viewability targeting option details. This will be populated in the viewability_details field of an AssignedTargetingOption when targeting_type is `TARGETING_TYPE_VIEWABILITY`.',
  },
)

export const YoutubeChannelAssignedTargetingOptionDetailsSchema = t.Object(
  {
    channelId: t.Optional(
      t.String({
        description: 'The YouTube uploader channel id or the channel code of a YouTube channel.',
      }),
    ),
    negative: t.Optional(
      t.Boolean({ description: 'Indicates if this option is being negatively targeted.' }),
    ),
  },
  {
    description:
      'Details for YouTube channel assigned targeting option. This will be populated in the youtube_channel_details field when targeting_type is `TARGETING_TYPE_YOUTUBE_CHANNEL`.',
  },
)

export const YoutubeVideoAssignedTargetingOptionDetailsSchema = t.Object(
  {
    negative: t.Optional(
      t.Boolean({ description: 'Indicates if this option is being negatively targeted.' }),
    ),
    videoId: t.Optional(
      t.String({ description: 'YouTube video id as it appears on the YouTube watch page.' }),
    ),
  },
  {
    description:
      'Details for YouTube video assigned targeting option. This will be populated in the youtube_video_details field when targeting_type is `TARGETING_TYPE_YOUTUBE_VIDEO`.',
  },
)

export const AssignedTargetingOptionSchema = t.Object(
  {
    ageRangeDetails: t.Optional(AgeRangeAssignedTargetingOptionDetailsSchema),
    appCategoryDetails: t.Optional(AppCategoryAssignedTargetingOptionDetailsSchema),
    appDetails: t.Optional(AppAssignedTargetingOptionDetailsSchema),
    assignedTargetingOptionId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The unique ID of the assigned targeting option. The ID is only unique within a given resource and targeting type. It may be reused in other contexts.',
        readOnly: true,
      }),
    ),
    assignedTargetingOptionIdAlias: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. An alias for the assigned_targeting_option_id. This value can be used in place of `assignedTargetingOptionId` when retrieving or deleting existing targeting. This field will only be supported for all assigned targeting options of the following targeting types: * `TARGETING_TYPE_AGE_RANGE` * `TARGETING_TYPE_DEVICE_TYPE` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_ENVIRONMENT` * `TARGETING_TYPE_EXCHANGE` * `TARGETING_TYPE_GENDER` * `TARGETING_TYPE_HOUSEHOLD_INCOME` * `TARGETING_TYPE_NATIVE_CONTENT_POSITION` * `TARGETING_TYPE_OMID` * `TARGETING_TYPE_PARENTAL_STATUS` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION` * `TARGETING_TYPE_VIDEO_PLAYER_SIZE` * `TARGETING_TYPE_VIEWABILITY` This field is also supported for line item assigned targeting options of the following targeting types: * `TARGETING_TYPE_CONTENT_INSTREAM_POSITION` * `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION`',
        readOnly: true,
      }),
    ),
    audienceGroupDetails: t.Optional(AudienceGroupAssignedTargetingOptionDetailsSchema),
    audioContentTypeDetails: t.Optional(AudioContentTypeAssignedTargetingOptionDetailsSchema),
    authorizedSellerStatusDetails: t.Optional(
      AuthorizedSellerStatusAssignedTargetingOptionDetailsSchema,
    ),
    browserDetails: t.Optional(BrowserAssignedTargetingOptionDetailsSchema),
    businessChainDetails: t.Optional(BusinessChainAssignedTargetingOptionDetailsSchema),
    carrierAndIspDetails: t.Optional(CarrierAndIspAssignedTargetingOptionDetailsSchema),
    categoryDetails: t.Optional(CategoryAssignedTargetingOptionDetailsSchema),
    channelDetails: t.Optional(ChannelAssignedTargetingOptionDetailsSchema),
    contentDurationDetails: t.Optional(ContentDurationAssignedTargetingOptionDetailsSchema),
    contentGenreDetails: t.Optional(ContentGenreAssignedTargetingOptionDetailsSchema),
    contentInstreamPositionDetails: t.Optional(
      ContentInstreamPositionAssignedTargetingOptionDetailsSchema,
    ),
    contentOutstreamPositionDetails: t.Optional(
      ContentOutstreamPositionAssignedTargetingOptionDetailsSchema,
    ),
    contentStreamTypeDetails: t.Optional(ContentStreamTypeAssignedTargetingOptionDetailsSchema),
    dayAndTimeDetails: t.Optional(DayAndTimeAssignedTargetingOptionDetailsSchema),
    deviceMakeModelDetails: t.Optional(DeviceMakeModelAssignedTargetingOptionDetailsSchema),
    deviceTypeDetails: t.Optional(DeviceTypeAssignedTargetingOptionDetailsSchema),
    digitalContentLabelExclusionDetails: t.Optional(
      DigitalContentLabelAssignedTargetingOptionDetailsSchema,
    ),
    environmentDetails: t.Optional(EnvironmentAssignedTargetingOptionDetailsSchema),
    exchangeDetails: t.Optional(ExchangeAssignedTargetingOptionDetailsSchema),
    genderDetails: t.Optional(GenderAssignedTargetingOptionDetailsSchema),
    geoRegionDetails: t.Optional(GeoRegionAssignedTargetingOptionDetailsSchema),
    householdIncomeDetails: t.Optional(HouseholdIncomeAssignedTargetingOptionDetailsSchema),
    inheritance: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'INHERITANCE_UNSPECIFIED',
          'NOT_INHERITED',
          'INHERITED_FROM_PARTNER',
          'INHERITED_FROM_ADVERTISER',
        ],
        {
          description: 'Output only. The inheritance status of the assigned targeting option.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    inventorySourceDetails: t.Optional(InventorySourceAssignedTargetingOptionDetailsSchema),
    inventorySourceGroupDetails: t.Optional(
      InventorySourceGroupAssignedTargetingOptionDetailsSchema,
    ),
    keywordDetails: t.Optional(KeywordAssignedTargetingOptionDetailsSchema),
    languageDetails: t.Optional(LanguageAssignedTargetingOptionDetailsSchema),
    name: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The resource name for this assigned targeting option.',
        readOnly: true,
      }),
    ),
    nativeContentPositionDetails: t.Optional(
      NativeContentPositionAssignedTargetingOptionDetailsSchema,
    ),
    negativeKeywordListDetails: t.Optional(NegativeKeywordListAssignedTargetingOptionDetailsSchema),
    omidDetails: t.Optional(OmidAssignedTargetingOptionDetailsSchema),
    onScreenPositionDetails: t.Optional(OnScreenPositionAssignedTargetingOptionDetailsSchema),
    operatingSystemDetails: t.Optional(OperatingSystemAssignedTargetingOptionDetailsSchema),
    parentalStatusDetails: t.Optional(ParentalStatusAssignedTargetingOptionDetailsSchema),
    poiDetails: t.Optional(PoiAssignedTargetingOptionDetailsSchema),
    proximityLocationListDetails: t.Optional(
      ProximityLocationListAssignedTargetingOptionDetailsSchema,
    ),
    regionalLocationListDetails: t.Optional(
      RegionalLocationListAssignedTargetingOptionDetailsSchema,
    ),
    sensitiveCategoryExclusionDetails: t.Optional(
      SensitiveCategoryAssignedTargetingOptionDetailsSchema,
    ),
    sessionPositionDetails: t.Optional(SessionPositionAssignedTargetingOptionDetailsSchema),
    subExchangeDetails: t.Optional(SubExchangeAssignedTargetingOptionDetailsSchema),
    targetingType: t.ReadonlyOptional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'Output only. Identifies the type of this assigned targeting option.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    thirdPartyVerifierDetails: t.Optional(ThirdPartyVerifierAssignedTargetingOptionDetailsSchema),
    urlDetails: t.Optional(UrlAssignedTargetingOptionDetailsSchema),
    userRewardedContentDetails: t.Optional(UserRewardedContentAssignedTargetingOptionDetailsSchema),
    videoPlayerSizeDetails: t.Optional(VideoPlayerSizeAssignedTargetingOptionDetailsSchema),
    viewabilityDetails: t.Optional(ViewabilityAssignedTargetingOptionDetailsSchema),
    youtubeChannelDetails: t.Optional(YoutubeChannelAssignedTargetingOptionDetailsSchema),
    youtubeVideoDetails: t.Optional(YoutubeVideoAssignedTargetingOptionDetailsSchema),
  },
  {
    description:
      'A single assigned targeting option, which defines the state of a targeting option for an entity with targeting settings.',
  },
)

export const AssignedUserRoleSchema = t.Object(
  {
    advertiserId: t.Optional(
      t.String({ description: 'The ID of the advertiser that the assigend user role applies to.' }),
    ),
    assignedUserRoleId: t.ReadonlyOptional(
      t.String({ description: 'Output only. The ID of the assigned user role.', readOnly: true }),
    ),
    partnerId: t.Optional(
      t.String({ description: 'The ID of the partner that the assigned user role applies to.' }),
    ),
    userRole: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'Required. The user role to assign to a user for the entity.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      "A single assigned user role, which defines a user's authorized interaction with a specified partner or advertiser.",
  },
)

export const YoutubeVideoDetailsSchema = t.Object(
  {
    id: t.Optional(
      t.String({ description: 'The YouTube video ID which can be searched on YouTube webpage.' }),
    ),
    unavailableReason: t.Optional(
      t.UnionEnum(
        [
          'VIDEO_UNAVAILABLE_REASON_UNSPECIFIED',
          'VIDEO_UNAVAILABLE_REASON_PRIVATE',
          'VIDEO_UNAVAILABLE_REASON_DELETED',
        ],
        { description: 'The reason why the video data is not available.', default: undefined },
      ),
    ),
  },
  { description: 'Details of a YouTube video.' },
)

export const AudioAdSchema = t.Object(
  {
    displayUrl: t.Optional(
      t.String({ description: 'The webpage address that appears with the ad.' }),
    ),
    finalUrl: t.Optional(
      t.String({
        description: 'The URL address of the webpage that people reach after they click the ad.',
      }),
    ),
    trackingUrl: t.Optional(
      t.String({ description: 'The URL address loaded in the background for tracking purposes.' }),
    ),
    video: t.Optional(YoutubeVideoDetailsSchema),
  },
  { description: 'Details for an audio ad.' },
)

export const AudioContentTypeTargetingOptionDetailsSchema = t.Object(
  {
    audioContentType: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'AUDIO_CONTENT_TYPE_UNSPECIFIED',
          'AUDIO_CONTENT_TYPE_UNKNOWN',
          'AUDIO_CONTENT_TYPE_MUSIC',
          'AUDIO_CONTENT_TYPE_BROADCAST',
          'AUDIO_CONTENT_TYPE_PODCAST',
        ],
        { description: 'Output only. The audio content type.', readOnly: true, default: undefined },
      ),
    ),
  },
  {
    description:
      'Represents a targetable audio content type. This will be populated in the audio_content_type_details field when targeting_type is `TARGETING_TYPE_AUDIO_CONTENT_TYPE`.',
  },
)

export const AudioVideoOffsetSchema = t.Object(
  {
    percentage: t.Optional(
      t.String({ description: 'The offset in percentage of the audio or video duration.' }),
    ),
    seconds: t.Optional(
      t.String({ description: 'The offset in seconds from the start of the audio or video.' }),
    ),
  },
  { description: 'The length an audio or a video has been played.' },
)

export const AuditAdvertiserResponseSchema = t.Object(
  {
    adGroupCriteriaCount: t.Optional(
      t.String({
        description:
          'The number of individual targeting options from the following targeting types that are assigned to a line item under this advertiser. These individual targeting options count towards the limit of 4500000 ad group targeting options per advertiser. Qualifying Targeting types: * Channels, URLs, apps, and collections * Demographic * Google Audiences, including Affinity, Custom Affinity, and In-market audiences * Inventory source * Keyword * Mobile app category * User lists * Video targeting * Viewability',
      }),
    ),
    campaignCriteriaCount: t.Optional(
      t.String({
        description:
          'The number of individual targeting options from the following targeting types that are assigned to a line item under this advertiser. These individual targeting options count towards the limit of 900000 campaign targeting options per advertiser. Qualifying Targeting types: * Position * Browser * Connection speed * Day and time * Device and operating system * Digital content label * Sensitive categories * Environment * Geography, including business chains and proximity * ISP * Language * Third-party verification',
      }),
    ),
    channelsCount: t.Optional(
      t.String({
        description:
          'The number of channels created under this advertiser. These channels count towards the limit of 1000 channels per advertiser.',
      }),
    ),
    negativeKeywordListsCount: t.Optional(
      t.String({
        description:
          'The number of negative keyword lists created under this advertiser. These negative keyword lists count towards the limit of 20 negative keyword lists per advertiser.',
      }),
    ),
    negativelyTargetedChannelsCount: t.Optional(
      t.String({
        description:
          'The number of negatively targeted channels created under this advertiser. These negatively targeted channels count towards the limit of 5 negatively targeted channels per advertiser.',
      }),
    ),
    usedCampaignsCount: t.Optional(
      t.String({
        description:
          'The number of ACTIVE and PAUSED campaigns under this advertiser. These campaigns count towards the limit of 9999 campaigns per advertiser.',
      }),
    ),
    usedInsertionOrdersCount: t.Optional(
      t.String({
        description:
          'The number of ACTIVE, PAUSED and DRAFT insertion orders under this advertiser. These insertion orders count towards the limit of 9999 insertion orders per advertiser.',
      }),
    ),
    usedLineItemsCount: t.Optional(
      t.String({
        description:
          'The number of ACTIVE, PAUSED, and DRAFT line items under this advertiser. These line items count towards the limit of 9999 line items per advertiser.',
      }),
    ),
  },
  { description: 'Response message for AdvertiserService.AuditAdvertiser.' },
)

export const AuthorizedSellerStatusTargetingOptionDetailsSchema = t.Object(
  {
    authorizedSellerStatus: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'AUTHORIZED_SELLER_STATUS_UNSPECIFIED',
          'AUTHORIZED_SELLER_STATUS_AUTHORIZED_DIRECT_SELLERS_ONLY',
          'AUTHORIZED_SELLER_STATUS_AUTHORIZED_AND_NON_PARTICIPATING_PUBLISHERS',
        ],
        {
          description: 'Output only. The authorized seller status.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Represents a targetable authorized seller status. This will be populated in the authorized_seller_status_details field when targeting_type is `TARGETING_TYPE_AUTHORIZED_SELLER_STATUS`.',
  },
)

export const FixedBidStrategySchema = t.Object(
  {
    bidAmountMicros: t.Optional(
      t.String({
        description:
          "The fixed bid amount, in micros of the advertiser's currency. For insertion order entity, bid_amount_micros should be set as 0. For line item entity, bid_amount_micros must be greater than or equal to billable unit of the given currency and smaller than or equal to the upper limit 1000000000. For example, 1500000 represents 1.5 standard units of the currency.",
      }),
    ),
  },
  { description: 'A strategy that uses a fixed bidding price.' },
)

export const MaximizeSpendBidStrategySchema = t.Object(
  {
    customBiddingAlgorithmId: t.Optional(
      t.String({
        description:
          'The ID of the Custom Bidding Algorithm used by this strategy. Only applicable when performance_goal_type is set to `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CUSTOM_ALGO`.',
      }),
    ),
    maxAverageCpmBidAmountMicros: t.Optional(
      t.String({
        description:
          "The maximum average CPM that may be bid, in micros of the advertiser's currency. Must be greater than or equal to a billable unit of the given currency. For example, 1500000 represents 1.5 standard units of the currency.",
      }),
    ),
    performanceGoalType: t.Optional(
      t.UnionEnum(
        [
          'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_UNSPECIFIED',
          'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPA',
          'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPC',
          'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_VIEWABLE_CPM',
          'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CUSTOM_ALGO',
          'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CIVA',
          'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_IVO_TEN',
          'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_AV_VIEWED',
        ],
        {
          description:
            'Required. The type of the performance goal that the bidding strategy tries to minimize while spending the full budget. `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_VIEWABLE_CPM` is not supported for this strategy.',
          default: undefined,
        },
      ),
    ),
    raiseBidForDeals: t.Optional(
      t.Boolean({ description: 'Whether the strategy takes deal floor prices into account.' }),
    ),
  },
  {
    description:
      'A strategy that automatically adjusts the bid to optimize a specified performance goal while spending the full budget.',
  },
)

export const PerformanceGoalBidStrategySchema = t.Object(
  {
    customBiddingAlgorithmId: t.Optional(
      t.String({
        description:
          'The ID of the Custom Bidding Algorithm used by this strategy. Only applicable when performance_goal_type is set to `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CUSTOM_ALGO`.',
      }),
    ),
    maxAverageCpmBidAmountMicros: t.Optional(
      t.String({
        description:
          "The maximum average CPM that may be bid, in micros of the advertiser's currency. Must be greater than or equal to a billable unit of the given currency. Not applicable when performance_goal_type is set to `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_VIEWABLE_CPM`. For example, 1500000 represents 1.5 standard units of the currency.",
      }),
    ),
    performanceGoalAmountMicros: t.Optional(
      t.String({
        description:
          "Required. The performance goal the bidding strategy will attempt to meet or beat, in micros of the advertiser's currency or in micro of the ROAS (Return On Advertising Spend) value which is also based on advertiser's currency. Must be greater than or equal to a billable unit of the given currency and smaller or equal to upper bounds. Each performance_goal_type has its upper bound: * when performance_goal_type is `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPA`, upper bound is 10000.00 USD. * when performance_goal_type is `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPC`, upper bound is 1000.00 USD. * when performance_goal_type is `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_VIEWABLE_CPM`, upper bound is 1000.00 USD. * when performance_goal_type is `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CUSTOM_ALGO`, upper bound is 1000.00 and lower bound is 0.01. Example: If set to `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_VIEWABLE_CPM`, the bid price will be based on the probability that each available impression will be viewable. For example, if viewable CPM target is $2 and an impression is 40% likely to be viewable, the bid price will be $0.80 CPM (40% of $2). For example, 1500000 represents 1.5 standard units of the currency or ROAS value.",
      }),
    ),
    performanceGoalType: t.Optional(
      t.UnionEnum(
        [
          'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_UNSPECIFIED',
          'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPA',
          'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPC',
          'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_VIEWABLE_CPM',
          'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CUSTOM_ALGO',
          'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CIVA',
          'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_IVO_TEN',
          'BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_AV_VIEWED',
        ],
        {
          description:
            'Required. The type of the performance goal that the bidding strategy will try to meet or beat. For line item level usage, the value must be one of: * `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPA` * `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CPC` * `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_VIEWABLE_CPM` * `BIDDING_STRATEGY_PERFORMANCE_GOAL_TYPE_CUSTOM_ALGO`.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'A strategy that automatically adjusts the bid to meet or beat a specified performance goal.',
  },
)

export const BiddingStrategySchema = t.Object(
  {
    fixedBid: t.Optional(FixedBidStrategySchema),
    maximizeSpendAutoBid: t.Optional(MaximizeSpendBidStrategySchema),
    performanceGoalAutoBid: t.Optional(PerformanceGoalBidStrategySchema),
  },
  { description: 'Settings that control the bid strategy. Bid strategy determines the bid price.' },
)

export const BrowserTargetingOptionDetailsSchema = t.Object(
  {
    displayName: t.ReadonlyOptional(
      t.String({ description: 'Output only. The display name of the browser.', readOnly: true }),
    ),
  },
  {
    description:
      'Represents a targetable browser. This will be populated in the browser_details field when targeting_type is `TARGETING_TYPE_BROWSER`.',
  },
)

export const PrismaCpeCodeSchema = t.Object(
  {
    prismaClientCode: t.Optional(t.String({ description: 'The Prisma client code.' })),
    prismaEstimateCode: t.Optional(t.String({ description: 'The Prisma estimate code.' })),
    prismaProductCode: t.Optional(t.String({ description: 'The Prisma product code.' })),
  },
  {
    description:
      'Google Payments Center supports searching and filtering on the component fields of this code.',
  },
)

export const BudgetSummarySchema = t.Object(
  {
    externalBudgetId: t.Optional(
      t.String({
        description:
          'Corresponds to the external_budget_id of a campaign budget. If the value is not set in the campaign budget, this field will be empty.',
      }),
    ),
    preTaxAmountMicros: t.Optional(
      t.String({
        description:
          "The sum of charges made under this budget before taxes, in micros of the invoice's currency. For example, if currency_code is `USD`, then 1000000 represents one US dollar.",
      }),
    ),
    prismaCpeCode: t.Optional(PrismaCpeCodeSchema),
    taxAmountMicros: t.Optional(
      t.String({
        description:
          "The amount of tax applied to charges under this budget, in micros of the invoice's currency. For example, if currency_code is `USD`, then 1000000 represents one US dollar.",
      }),
    ),
    totalAmountMicros: t.Optional(
      t.String({
        description:
          "The total sum of charges made under this budget, including tax, in micros of the invoice's currency. For example, if currency_code is `USD`, then 1000000 represents one US dollar.",
      }),
    ),
  },
  { description: 'Summarized information of an individual campaign budget.' },
)

export const CreateAssignedTargetingOptionsRequestSchema = t.Object(
  {
    assignedTargetingOptions: t.Optional(
      t.Array(AssignedTargetingOptionSchema, {
        description: 'Required. The assigned targeting options to create and add.',
      }),
    ),
    targetingType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'Required. Identifies the type of this assigned targeting option.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'A request listing which assigned targeting options of a given targeting type should be created and added.',
  },
)

export const DeleteAssignedTargetingOptionsRequestSchema = t.Object(
  {
    assignedTargetingOptionIds: t.Optional(
      t.Array(t.String(), {
        description: 'Required. The assigned targeting option IDs to delete.',
      }),
    ),
    targetingType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'Required. Identifies the type of this assigned targeting option.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'A request listing which assigned targeting options of a given targeting type should be deleted.',
  },
)

export const BulkEditAdvertiserAssignedTargetingOptionsRequestSchema = t.Object(
  {
    createRequests: t.Optional(
      t.Array(CreateAssignedTargetingOptionsRequestSchema, {
        description:
          'The assigned targeting options to create in batch, specified as a list of `CreateAssignedTargetingOptionsRequest`. Supported targeting types: * `TARGETING_TYPE_CHANNEL` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_OMID` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION`',
      }),
    ),
    deleteRequests: t.Optional(
      t.Array(DeleteAssignedTargetingOptionsRequestSchema, {
        description:
          'The assigned targeting options to delete in batch, specified as a list of `DeleteAssignedTargetingOptionsRequest`. Supported targeting types: * `TARGETING_TYPE_CHANNEL` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_OMID` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION`',
      }),
    ),
  },
  { description: 'Request message for BulkEditAdvertiserAssignedTargetingOptions.' },
)

export const BulkEditAdvertiserAssignedTargetingOptionsResponseSchema = t.Object({
  createdAssignedTargetingOptions: t.Optional(
    t.Array(AssignedTargetingOptionSchema, {
      description:
        'The list of assigned targeting options that have been successfully created. This list will be absent if empty.',
    }),
  ),
})

export const BulkEditAssignedInventorySourcesRequestSchema = t.Object(
  {
    advertiserId: t.Optional(
      t.String({
        description:
          'The ID of the advertiser that owns the parent inventory source group. The parent partner does not have access to these assigned inventory sources.',
      }),
    ),
    createdAssignedInventorySources: t.Optional(
      t.Array(AssignedInventorySourceSchema, {
        description:
          'The assigned inventory sources to create in bulk, specified as a list of AssignedInventorySources.',
      }),
    ),
    deletedAssignedInventorySources: t.Optional(
      t.Array(t.String(), {
        description:
          'The IDs of the assigned inventory sources to delete in bulk, specified as a list of assigned_inventory_source_ids.',
      }),
    ),
    partnerId: t.Optional(
      t.String({
        description:
          'The ID of the partner that owns the inventory source group. Only this partner has write access to these assigned inventory sources.',
      }),
    ),
  },
  { description: 'Request message for AssignedInventorySourceService.BulkEdit.' },
)

export const BulkEditAssignedInventorySourcesResponseSchema = t.Object(
  {
    assignedInventorySources: t.Optional(
      t.Array(AssignedInventorySourceSchema, {
        description:
          'The list of assigned inventory sources that have been successfully created. This list will be absent if empty.',
      }),
    ),
  },
  { description: 'Response message for AssignedInventorySourceService.BulkEdit.' },
)

export const BulkEditAssignedLocationsRequestSchema = t.Object(
  {
    createdAssignedLocations: t.Optional(
      t.Array(AssignedLocationSchema, {
        description:
          'The assigned locations to create in bulk, specified as a list of AssignedLocations.',
      }),
    ),
    deletedAssignedLocations: t.Optional(
      t.Array(t.String(), {
        description:
          'The IDs of the assigned locations to delete in bulk, specified as a list of assigned_location_ids.',
      }),
    ),
  },
  { description: 'Request message for AssignedLocationService.BulkEditAssignedLocations.' },
)

export const BulkEditAssignedLocationsResponseSchema = t.Object(
  {
    assignedLocations: t.Optional(
      t.Array(AssignedLocationSchema, {
        description:
          'The list of assigned locations that have been successfully created. This list will be absent if empty.',
      }),
    ),
  },
  { description: 'Response message for AssignedLocationService.BulkEditAssignedLocations.' },
)

export const BulkEditAssignedTargetingOptionsRequestSchema = t.Object(
  {
    createRequests: t.Optional(
      t.Array(CreateAssignedTargetingOptionsRequestSchema, {
        description:
          'The assigned targeting options to create in batch, specified as a list of CreateAssignedTargetingOptionsRequest. Supported targeting types include: * `TARGETING_TYPE_AGE_RANGE` * `TARGETING_TYPE_APP` * `TARGETING_TYPE_APP_CATEGORY` * `TARGETING_TYPE_AUDIENCE_GROUP` * `TARGETING_TYPE_AUDIO_CONTENT_TYPE` * `TARGETING_TYPE_AUTHORIZED_SELLER_STATUS` * `TARGETING_TYPE_BROWSER` * `TARGETING_TYPE_BUSINESS_CHAIN` * `TARGETING_TYPE_CARRIER_AND_ISP` * `TARGETING_TYPE_CATEGORY` * `TARGETING_TYPE_CHANNEL` * `TARGETING_TYPE_CONTENT_DURATION` * `TARGETING_TYPE_CONTENT_GENRE` * `TARGETING_TYPE_CONTENT_INSTREAM_POSITION` * `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION` * `TARGETING_TYPE_CONTENT_STREAM_TYPE` * `TARGETING_TYPE_DAY_AND_TIME` * `TARGETING_TYPE_DEVICE_MAKE_MODEL` * `TARGETING_TYPE_DEVICE_TYPE` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_ENVIRONMENT` * `TARGETING_TYPE_EXCHANGE` * `TARGETING_TYPE_GENDER` * `TARGETING_TYPE_GEO_REGION` * `TARGETING_TYPE_HOUSEHOLD_INCOME` * `TARGETING_TYPE_INVENTORY_SOURCE` * `TARGETING_TYPE_INVENTORY_SOURCE_GROUP` * `TARGETING_TYPE_KEYWORD` * `TARGETING_TYPE_LANGUAGE` * `TARGETING_TYPE_NATIVE_CONTENT_POSITION` * `TARGETING_TYPE_NEGATIVE_KEYWORD_LIST` * `TARGETING_TYPE_OMID` * `TARGETING_TYPE_ON_SCREEN_POSITION` * `TARGETING_TYPE_OPERATING_SYSTEM` * `TARGETING_TYPE_PARENTAL_STATUS` * `TARGETING_TYPE_POI` * `TARGETING_TYPE_PROXIMITY_LOCATION_LIST` * `TARGETING_TYPE_REGIONAL_LOCATION_LIST` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION` * `TARGETING_TYPE_SUB_EXCHANGE` * `TARGETING_TYPE_THIRD_PARTY_VERIFIER` * `TARGETING_TYPE_URL` * `TARGETING_TYPE_USER_REWARDED_CONTENT` * `TARGETING_TYPE_VIDEO_PLAYER_SIZE` * `TARGETING_TYPE_VIEWABILITY`',
      }),
    ),
    deleteRequests: t.Optional(
      t.Array(DeleteAssignedTargetingOptionsRequestSchema, {
        description:
          'The assigned targeting options to delete in batch, specified as a list of DeleteAssignedTargetingOptionsRequest. Supported targeting types include: * `TARGETING_TYPE_AGE_RANGE` * `TARGETING_TYPE_APP` * `TARGETING_TYPE_APP_CATEGORY` * `TARGETING_TYPE_AUDIENCE_GROUP` * `TARGETING_TYPE_AUDIO_CONTENT_TYPE` * `TARGETING_TYPE_AUTHORIZED_SELLER_STATUS` * `TARGETING_TYPE_BROWSER` * `TARGETING_TYPE_BUSINESS_CHAIN` * `TARGETING_TYPE_CARRIER_AND_ISP` * `TARGETING_TYPE_CATEGORY` * `TARGETING_TYPE_CHANNEL` * `TARGETING_TYPE_CONTENT_DURATION` * `TARGETING_TYPE_CONTENT_GENRE` * `TARGETING_TYPE_CONTENT_INSTREAM_POSITION` * `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION` * `TARGETING_TYPE_CONTENT_STREAM_TYPE` * `TARGETING_TYPE_DAY_AND_TIME` * `TARGETING_TYPE_DEVICE_MAKE_MODEL` * `TARGETING_TYPE_DEVICE_TYPE` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_ENVIRONMENT` * `TARGETING_TYPE_EXCHANGE` * `TARGETING_TYPE_GENDER` * `TARGETING_TYPE_GEO_REGION` * `TARGETING_TYPE_HOUSEHOLD_INCOME` * `TARGETING_TYPE_INVENTORY_SOURCE` * `TARGETING_TYPE_INVENTORY_SOURCE_GROUP` * `TARGETING_TYPE_KEYWORD` * `TARGETING_TYPE_LANGUAGE` * `TARGETING_TYPE_NATIVE_CONTENT_POSITION` * `TARGETING_TYPE_NEGATIVE_KEYWORD_LIST` * `TARGETING_TYPE_OMID` * `TARGETING_TYPE_ON_SCREEN_POSITION` * `TARGETING_TYPE_OPERATING_SYSTEM` * `TARGETING_TYPE_PARENTAL_STATUS` * `TARGETING_TYPE_POI` * `TARGETING_TYPE_PROXIMITY_LOCATION_LIST` * `TARGETING_TYPE_REGIONAL_LOCATION_LIST` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION` * `TARGETING_TYPE_SUB_EXCHANGE` * `TARGETING_TYPE_THIRD_PARTY_VERIFIER` * `TARGETING_TYPE_URL` * `TARGETING_TYPE_USER_REWARDED_CONTENT` * `TARGETING_TYPE_VIDEO_PLAYER_SIZE` * `TARGETING_TYPE_VIEWABILITY`',
      }),
    ),
    lineItemIds: t.Optional(
      t.Array(t.String(), {
        description: 'Required. The ID of the line items whose targeting is being updated.',
      }),
    ),
  },
  { description: 'Request message for BulkEditLineItemsAssignedTargetingOptions.' },
)

export const StatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export const BulkEditAssignedTargetingOptionsResponseSchema = t.Object({
  errors: t.Optional(
    t.Array(StatusSchema, {
      description: 'The error information for each line item that failed to update.',
    }),
  ),
  failedLineItemIds: t.ReadonlyOptional(
    t.Array(t.String(), {
      description: 'Output only. The IDs of the line items which failed.',
      readOnly: true,
    }),
  ),
  updatedLineItemIds: t.ReadonlyOptional(
    t.Array(t.String(), {
      description: 'Output only. The IDs of the line items which successfully updated.',
      readOnly: true,
    }),
  ),
})

export const BulkEditAssignedUserRolesRequestSchema = t.Object(
  {
    createdAssignedUserRoles: t.Optional(
      t.Array(AssignedUserRoleSchema, {
        description:
          'The assigned user roles to create in batch, specified as a list of AssignedUserRoles.',
      }),
    ),
    deletedAssignedUserRoles: t.Optional(
      t.Array(t.String(), {
        description:
          'The assigned user roles to delete in batch, specified as a list of assigned_user_role_ids. The format of assigned_user_role_id is `entityType-entityid`, for example `partner-123`.',
      }),
    ),
  },
  { description: 'Request message for BulkEditAssignedUserRoles.' },
)

export const BulkEditAssignedUserRolesResponseSchema = t.Object({
  createdAssignedUserRoles: t.Optional(
    t.Array(AssignedUserRoleSchema, {
      description:
        'The list of assigned user roles that have been successfully created. This list will be absent if empty.',
    }),
  ),
})

export const NegativeKeywordSchema = t.Object(
  {
    keywordValue: t.Optional(
      t.String({
        description:
          'Required. Immutable. The negatively targeted keyword, for example `car insurance`. Must be UTF-8 encoded with a maximum size of 255 bytes. Maximum number of characters is 80. Maximum number of words is 10. Valid characters are restricted to ASCII characters only. The only URL-escaping permitted is for representing whitespace between words. Leading or trailing whitespace is ignored.',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The resource name of the negative keyword.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A negatively targeted keyword that belongs to a negative keyword list.' },
)

export const BulkEditNegativeKeywordsRequestSchema = t.Object(
  {
    createdNegativeKeywords: t.Optional(
      t.Array(NegativeKeywordSchema, {
        description:
          'The negative keywords to create in batch, specified as a list of NegativeKeywords.',
      }),
    ),
    deletedNegativeKeywords: t.Optional(
      t.Array(t.String(), {
        description:
          'The negative keywords to delete in batch, specified as a list of keyword_values.',
      }),
    ),
  },
  { description: 'Request message for NegativeKeywordService.BulkEditNegativeKeywords.' },
)

export const BulkEditNegativeKeywordsResponseSchema = t.Object(
  {
    negativeKeywords: t.Optional(
      t.Array(NegativeKeywordSchema, {
        description:
          'The list of negative keywords that have been successfully created. This list will be absent if empty.',
      }),
    ),
  },
  { description: 'Response message for NegativeKeywordService.BulkEditNegativeKeywords.' },
)

export const BulkEditPartnerAssignedTargetingOptionsRequestSchema = t.Object(
  {
    createRequests: t.Optional(
      t.Array(CreateAssignedTargetingOptionsRequestSchema, {
        description:
          'The assigned targeting options to create in batch, specified as a list of `CreateAssignedTargetingOptionsRequest`. Supported targeting types: * `TARGETING_TYPE_CHANNEL`',
      }),
    ),
    deleteRequests: t.Optional(
      t.Array(DeleteAssignedTargetingOptionsRequestSchema, {
        description:
          'The assigned targeting options to delete in batch, specified as a list of `DeleteAssignedTargetingOptionsRequest`. Supported targeting types: * `TARGETING_TYPE_CHANNEL`',
      }),
    ),
  },
  { description: 'Request message for BulkEditPartnerAssignedTargetingOptions.' },
)

export const BulkEditPartnerAssignedTargetingOptionsResponseSchema = t.Object({
  createdAssignedTargetingOptions: t.Optional(
    t.Array(AssignedTargetingOptionSchema, {
      description:
        'The list of assigned targeting options that have been successfully created. This list will be absent if empty.',
    }),
  ),
})

export const SiteSchema = t.Object(
  {
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. The resource name of the site.', readOnly: true }),
    ),
    urlOrAppId: t.Optional(
      t.String({
        description:
          'Required. The app ID or URL of the site. Must be UTF-8 encoded with a maximum length of 240 bytes.',
      }),
    ),
  },
  { description: 'A single site. Sites are apps or websites belonging to a channel.' },
)

export const BulkEditSitesRequestSchema = t.Object(
  {
    advertiserId: t.Optional(
      t.String({ description: 'The ID of the advertiser that owns the parent channel.' }),
    ),
    createdSites: t.Optional(
      t.Array(SiteSchema, {
        description: 'The sites to create in batch, specified as a list of Sites.',
      }),
    ),
    deletedSites: t.Optional(
      t.Array(t.String(), {
        description: 'The sites to delete in batch, specified as a list of site url_or_app_ids.',
      }),
    ),
    partnerId: t.Optional(
      t.String({ description: 'The ID of the partner that owns the parent channel.' }),
    ),
  },
  { description: 'Request message for SiteService.BulkEditSites.' },
)

export const BulkEditSitesResponseSchema = t.Object(
  {
    sites: t.Optional(
      t.Array(SiteSchema, {
        description:
          'The list of sites that have been successfully created. This list will be absent if empty.',
      }),
    ),
  },
  { description: 'Response message for SiteService.BulkEditSites.' },
)

export const YoutubeAdGroupAssignedTargetingOptionSchema = t.Object(
  {
    assignedTargetingOption: t.Optional(AssignedTargetingOptionSchema),
    youtubeAdGroupId: t.Optional(
      t.String({
        description: 'The ID of the youtube ad group the assigned targeting option is assigned to.',
      }),
    ),
  },
  {
    description:
      'Wrapper object associating an assigned_targeting_option resource and the youtube ad group it is assigned to.',
  },
)

export const BulkListAdGroupAssignedTargetingOptionsResponseSchema = t.Object({
  nextPageToken: t.Optional(
    t.String({
      description:
        'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent call to `BulkListAdGroupAssignedTargetingOptions` to fetch the next page of results. This token will be absent if there are no more youtube_ad_group_assigned_targeting_options to return.',
    }),
  ),
  youtubeAdGroupAssignedTargetingOptions: t.Optional(
    t.Array(YoutubeAdGroupAssignedTargetingOptionSchema, {
      description:
        'The list of wrapper objects, each providing an assigned targeting option and the youtube ad group it is assigned to. This list will be absent if empty.',
    }),
  ),
})

export const BulkListAdvertiserAssignedTargetingOptionsResponseSchema = t.Object({
  assignedTargetingOptions: t.Optional(
    t.Array(AssignedTargetingOptionSchema, {
      description: 'The list of assigned targeting options. This list will be absent if empty.',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent BulkListAdvertiserAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
    }),
  ),
})

export const LineItemAssignedTargetingOptionSchema = t.Object(
  {
    assignedTargetingOption: t.Optional(AssignedTargetingOptionSchema),
    lineItemId: t.Optional(
      t.String({
        description: 'The ID of the line item the assigned targeting option is assigned to.',
      }),
    ),
  },
  {
    description:
      'Wrapper object associating an assigned_targeting_option resource and the line item it is assigned to.',
  },
)

export const BulkListAssignedTargetingOptionsResponseSchema = t.Object({
  lineItemAssignedTargetingOptions: t.Optional(
    t.Array(LineItemAssignedTargetingOptionSchema, {
      description:
        'The list of wrapper objects, each providing an assigned targeting option and the line item it is assigned to. This list will be absent if empty.',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent call to `BulkListAssignedTargetingOptions` to fetch the next page of results. This token will be absent if there are no more line_item_assigned_targeting_options to return.',
    }),
  ),
})

export const BulkListCampaignAssignedTargetingOptionsResponseSchema = t.Object(
  {
    assignedTargetingOptions: t.Optional(
      t.Array(AssignedTargetingOptionSchema, {
        description: 'The list of assigned targeting options. This list will be absent if empty.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent BulkListCampaignAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
      }),
    ),
  },
  { description: 'Response message for BulkListCampaignAssignedTargetingOptions.' },
)

export const BulkListInsertionOrderAssignedTargetingOptionsResponseSchema = t.Object(
  {
    assignedTargetingOptions: t.Optional(
      t.Array(AssignedTargetingOptionSchema, {
        description: 'The list of assigned targeting options. This list will be absent if empty.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent BulkListInsertionOrderAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
      }),
    ),
  },
  { description: 'Response message for BulkListInsertionOrderAssignedTargetingOptions.' },
)

export const LineItemBudgetSchema = t.Object(
  {
    budgetAllocationType: t.Optional(
      t.UnionEnum(
        [
          'LINE_ITEM_BUDGET_ALLOCATION_TYPE_UNSPECIFIED',
          'LINE_ITEM_BUDGET_ALLOCATION_TYPE_AUTOMATIC',
          'LINE_ITEM_BUDGET_ALLOCATION_TYPE_FIXED',
          'LINE_ITEM_BUDGET_ALLOCATION_TYPE_UNLIMITED',
        ],
        {
          description:
            'Required. The type of the budget allocation. `LINE_ITEM_BUDGET_ALLOCATION_TYPE_AUTOMATIC` is only applicable when automatic budget allocation is enabled for the parent insertion order.',
          default: undefined,
        },
      ),
    ),
    budgetUnit: t.ReadonlyOptional(
      t.UnionEnum(['BUDGET_UNIT_UNSPECIFIED', 'BUDGET_UNIT_CURRENCY', 'BUDGET_UNIT_IMPRESSIONS'], {
        description:
          'Output only. The budget unit specifies whether the budget is currency based or impression based. This value is inherited from the parent insertion order.',
        readOnly: true,
        default: undefined,
      }),
    ),
    maxAmount: t.Optional(
      t.String({
        description:
          "The maximum budget amount the line item will spend. Must be greater than 0. When budget_allocation_type is: * `LINE_ITEM_BUDGET_ALLOCATION_TYPE_AUTOMATIC`, this field is immutable and is set by the system. * `LINE_ITEM_BUDGET_ALLOCATION_TYPE_FIXED`, if budget_unit is: - `BUDGET_UNIT_CURRENCY`, this field represents maximum budget amount to spend, in micros of the advertiser's currency. For example, 1500000 represents 1.5 standard units of the currency. - `BUDGET_UNIT_IMPRESSIONS`, this field represents the maximum number of impressions to serve. * `LINE_ITEM_BUDGET_ALLOCATION_TYPE_UNLIMITED`, this field is not applicable and will be ignored by the system.",
      }),
    ),
  },
  { description: 'Settings that control how budget is allocated.' },
)

export const TrackingFloodlightActivityConfigSchema = t.Object(
  {
    floodlightActivityId: t.Optional(
      t.String({ description: 'Required. The ID of the Floodlight activity.' }),
    ),
    postClickLookbackWindowDays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Required. The number of days after an ad has been clicked in which a conversion may be counted. Must be between 0 and 90 inclusive.',
      }),
    ),
    postViewLookbackWindowDays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Required. The number of days after an ad has been viewed in which a conversion may be counted. Must be between 0 and 90 inclusive.',
      }),
    ),
  },
  { description: 'Settings that control the behavior of a single Floodlight activity config.' },
)

export const ConversionCountingConfigSchema = t.Object(
  {
    floodlightActivityConfigs: t.Optional(
      t.Array(TrackingFloodlightActivityConfigSchema, {
        description:
          'The Floodlight activity configs used to track conversions. The number of conversions counted is the sum of all of the conversions counted by all of the Floodlight activity IDs specified in this field.',
      }),
    ),
    postViewCountPercentageMillis: t.Optional(
      t.String({
        description:
          'The percentage of post-view conversions to count, in millis (1/1000 of a percent). Must be between 0 and 100000 inclusive. For example, to track 50% of the post-click conversions, set a value of 50000.',
      }),
    ),
  },
  {
    description:
      'Settings that control how conversions are counted. All post-click conversions will be counted. A percentage value can be set for post-view conversions counting.',
  },
)

export const DateSchema = t.Object(
  {
    day: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      }),
    ),
    month: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      }),
    ),
    year: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      }),
    ),
  },
  {
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  },
)

export const DateRangeSchema = t.Object(
  { endDate: t.Optional(DateSchema), startDate: t.Optional(DateSchema) },
  { description: 'A date range.' },
)

export const LineItemFlightSchema = t.Object(
  {
    dateRange: t.Optional(DateRangeSchema),
    flightDateType: t.Optional(
      t.UnionEnum(
        [
          'LINE_ITEM_FLIGHT_DATE_TYPE_UNSPECIFIED',
          'LINE_ITEM_FLIGHT_DATE_TYPE_INHERITED',
          'LINE_ITEM_FLIGHT_DATE_TYPE_CUSTOM',
        ],
        { description: "Required. The type of the line item's flight dates.", default: undefined },
      ),
    ),
  },
  { description: 'Settings that control the active duration of a line item.' },
)

export const FrequencyCapSchema = t.Object(
  {
    maxImpressions: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum number of times a user may be shown the same ad during this period. Must be greater than 0. Required when unlimited is `false` and max_views is not set.',
      }),
    ),
    maxViews: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum number of times a user may click-through or fully view an ad during this period until it is no longer served to them. Must be greater than 0. Only applicable to YouTube and Partners resources. Required when unlimited is `false` and max_impressions is not set.',
      }),
    ),
    timeUnit: t.Optional(
      t.UnionEnum(
        [
          'TIME_UNIT_UNSPECIFIED',
          'TIME_UNIT_LIFETIME',
          'TIME_UNIT_MONTHS',
          'TIME_UNIT_WEEKS',
          'TIME_UNIT_DAYS',
          'TIME_UNIT_HOURS',
          'TIME_UNIT_MINUTES',
        ],
        {
          description:
            'The time unit in which the frequency cap will be applied. Required when unlimited is `false`.',
          default: undefined,
        },
      ),
    ),
    timeUnitCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of time_unit the frequency cap will last. Required when unlimited is `false`. The following restrictions apply based on the value of time_unit: * `TIME_UNIT_LIFETIME` - this field is output only and will default to 1 * `TIME_UNIT_MONTHS` - must be between 1 and 2 * `TIME_UNIT_WEEKS` - must be between 1 and 4 * `TIME_UNIT_DAYS` - must be between 1 and 6 * `TIME_UNIT_HOURS` - must be between 1 and 23 * `TIME_UNIT_MINUTES` - must be between 1 and 59',
      }),
    ),
    unlimited: t.Optional(
      t.Boolean({
        description:
          'Whether unlimited frequency capping is applied. When this field is set to `true`, the remaining frequency cap fields are not applicable.',
      }),
    ),
  },
  {
    description:
      'Settings that control the number of times a user may be shown with the same ad during a given time period.',
  },
)

export const MobileAppSchema = t.Object(
  {
    appId: t.Optional(
      t.String({
        description:
          "Required. The ID of the app provided by the platform store. Android apps are identified by the bundle ID used by Android's Play store, such as `com.google.android.gm`. iOS apps are identified by a nine-digit app ID used by Apple's App store, such as `422689480`.",
      }),
    ),
    displayName: t.ReadonlyOptional(
      t.String({ description: 'Output only. The app name.', readOnly: true }),
    ),
    platform: t.ReadonlyOptional(
      t.UnionEnum(['PLATFORM_UNSPECIFIED', 'IOS', 'ANDROID'], {
        description: 'Output only. The app platform.',
        readOnly: true,
        default: undefined,
      }),
    ),
    publisher: t.ReadonlyOptional(
      t.String({ description: 'Output only. The app publisher.', readOnly: true }),
    ),
  },
  { description: 'A mobile app promoted by a mobile app install line item.' },
)

export const PacingSchema = t.Object(
  {
    dailyMaxImpressions: t.Optional(
      t.String({
        description:
          'Maximum number of impressions to serve every day. Applicable when the budget is impression based. Must be greater than 0.',
      }),
    ),
    dailyMaxMicros: t.Optional(
      t.String({
        description:
          "Maximum currency amount to spend every day in micros of advertiser's currency. Applicable when the budget is currency based. Must be greater than 0. For example, for 1.5 standard unit of the currency, set this field to 1500000. The value assigned will be rounded to whole billable units for the relevant currency by the following rules: any positive value less than a single billable unit will be rounded up to one billable unit and any value larger than a single billable unit will be rounded down to the nearest billable value. For example, if the currency's billable unit is 0.01, and this field is set to 10257770, it will round down to 10250000, a value of 10.25. If set to 505, it will round up to 10000, a value of 0.01.",
      }),
    ),
    pacingPeriod: t.Optional(
      t.UnionEnum(['PACING_PERIOD_UNSPECIFIED', 'PACING_PERIOD_DAILY', 'PACING_PERIOD_FLIGHT'], {
        description:
          'Required. The time period in which the pacing budget will be spent. When automatic budget allocation is enabled at the insertion order via auto_budget_allocation, this field is output only and defaults to `PACING_PERIOD_FLIGHT`.',
        default: undefined,
      }),
    ),
    pacingType: t.Optional(
      t.UnionEnum(
        ['PACING_TYPE_UNSPECIFIED', 'PACING_TYPE_AHEAD', 'PACING_TYPE_ASAP', 'PACING_TYPE_EVEN'],
        {
          description:
            'Required. The type of pacing that defines how the budget amount will be spent across the pacing_period.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Settings that control the rate at which a budget is spent.' },
)

export const PartnerCostSchema = t.Object(
  {
    costType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Required. The type of the partner cost.', default: undefined },
      ),
    ),
    feeAmount: t.Optional(
      t.String({
        description:
          "The CPM fee amount in micros of advertiser's currency. Applicable when the fee_type is `PARTNER_FEE_TYPE_CPM_FEE`. Must be greater than or equal to 0. For example, for 1.5 standard unit of the advertiser's currency, set this field to 1500000.",
      }),
    ),
    feePercentageMillis: t.Optional(
      t.String({
        description:
          'The media fee percentage in millis (1/1000 of a percent). Applicable when the fee_type is `PARTNER_FEE_TYPE_MEDIA_FEE`. Must be greater than or equal to 0. For example: 100 represents 0.1%.',
      }),
    ),
    feeType: t.Optional(
      t.UnionEnum(
        [
          'PARTNER_COST_FEE_TYPE_UNSPECIFIED',
          'PARTNER_COST_FEE_TYPE_CPM_FEE',
          'PARTNER_COST_FEE_TYPE_MEDIA_FEE',
        ],
        { description: 'Required. The fee type for this partner cost.', default: undefined },
      ),
    ),
    invoiceType: t.Optional(
      t.UnionEnum(
        [
          'PARTNER_COST_INVOICE_TYPE_UNSPECIFIED',
          'PARTNER_COST_INVOICE_TYPE_DV360',
          'PARTNER_COST_INVOICE_TYPE_PARTNER',
        ],
        {
          description:
            'The invoice type for this partner cost. * Required when cost_type is one of: - `PARTNER_COST_TYPE_ADLOOX` - `PARTNER_COST_TYPE_DOUBLE_VERIFY` - `PARTNER_COST_TYPE_INTEGRAL_AD_SCIENCE`. * Output only for other types.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Settings that control a partner cost. A partner cost is any type of expense involved in running a campaign, other than the costs of purchasing impressions (which is called the media cost) and using third-party audience segment data (data fee). Some examples of partner costs include the fees for using DV360, a third-party ad server, or a third-party ad serving verification service.',
  },
)

export const PartnerRevenueModelSchema = t.Object(
  {
    markupAmount: t.Optional(
      t.String({
        description:
          "Required. The markup amount of the partner revenue model. Must be greater than or equal to 0. * When the markup_type is set to be `PARTNER_REVENUE_MODEL_MARKUP_TYPE_CPM`, this field represents the CPM markup in micros of advertiser's currency. For example, 1500000 represents 1.5 standard units of the currency. * When the markup_type is set to be `PARTNER_REVENUE_MODEL_MARKUP_TYPE_MEDIA_COST_MARKUP`, this field represents the media cost percent markup in millis. For example, 100 represents 0.1% (decimal 0.001). * When the markup_type is set to be `PARTNER_REVENUE_MODEL_MARKUP_TYPE_TOTAL_MEDIA_COST_MARKUP`, this field represents the total media cost percent markup in millis. For example, 100 represents 0.1% (decimal 0.001).",
      }),
    ),
    markupType: t.Optional(
      t.UnionEnum(
        [
          'PARTNER_REVENUE_MODEL_MARKUP_TYPE_UNSPECIFIED',
          'PARTNER_REVENUE_MODEL_MARKUP_TYPE_CPM',
          'PARTNER_REVENUE_MODEL_MARKUP_TYPE_MEDIA_COST_MARKUP',
          'PARTNER_REVENUE_MODEL_MARKUP_TYPE_TOTAL_MEDIA_COST_MARKUP',
        ],
        {
          description: 'Required. The markup type of the partner revenue model.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Settings that control how partner revenue is calculated.' },
)

export const TargetingExpansionConfigSchema = t.Object(
  {
    excludeFirstPartyAudience: t.Optional(
      t.Boolean({
        description:
          'Required. Whether to exclude first-party audiences from use in targeting expansion or optimized targeting. Similar audiences of the excluded first-party lists will not be excluded. Only applicable when a first-party audience is positively targeted (directly or included in a combined audience), otherwise this selection will be ignored. Beginning **March 25, 2023**, this field may be deprecated with the replacement of targeting expansion with [optimized targeting](//support.google.com/displayvideo/answer/12060859). Upon deprecation, this field will be set to `false`. If this field is set to `true` when deprecated, all positive first-party audience targeting assigned to this line item will be replaced with negative targeting of the same first-party audiences to ensure the continued exclusion of those audiences. This field will be deprecated for all partners by early May 2023.',
      }),
    ),
    targetingExpansionLevel: t.Optional(
      t.UnionEnum(
        [
          'TARGETING_EXPANSION_LEVEL_UNSPECIFIED',
          'NO_EXPANSION',
          'LEAST_EXPANSION',
          'SOME_EXPANSION',
          'BALANCED_EXPANSION',
          'MORE_EXPANSION',
          'MOST_EXPANSION',
        ],
        {
          description:
            'Required. Magnitude of expansion for applicable targeting under this line item. Beginning **March 25, 2023**, the behavior of this field may change in the following ways with the replacement of targeting expansion with [optimized targeting](//support.google.com/displayvideo/answer/12060859): * This field will represent the optimized targeting checkbox, with a `NO_EXPANSION` value representing optimized targeting turned off and a `LEAST_EXPANSION` value representing optimized targeting turned on. * `NO_EXPANSION` will be the default value for the field and will be automatically assigned if you do not set the field. * If you set the field to any value other than `NO_EXPANSION`, it will automatically be set to `LEAST_EXPANSION`. This behavior will be rolled out to all partners by early May 2023.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Settings that control the targeting expansion of the line item. Targeting expansion allows the line item to reach a larger audience based on the original audience list and the targeting expansion level. Beginning **March 25, 2023**, these settings may represent the [optimized targeting feature](//support.google.com/displayvideo/answer/12060859) in place of targeting expansion. This feature will be rolled out to all partners by early May 2023.',
  },
)

export const YoutubeAndPartnersBiddingStrategySchema = t.Object(
  {
    adGroupEffectiveTargetCpaSource: t.ReadonlyOptional(
      t.UnionEnum(
        ['BIDDING_SOURCE_UNSPECIFIED', 'BIDDING_SOURCE_LINE_ITEM', 'BIDDING_SOURCE_AD_GROUP'],
        {
          description: 'Output only. Source of the effective targetCpa value for AdGroup.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    adGroupEffectiveTargetCpaValue: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. The effective targetCpa for AdGroup, in micros of advertiser's currency.",
        readOnly: true,
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_UNSPECIFIED',
          'YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_MANUAL_CPV',
          'YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_MANUAL_CPM',
          'YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_TARGET_CPA',
          'YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_TARGET_CPM',
          'YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_MAXIMIZE_LIFT',
          'YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_MAXIMIZE_CONVERSIONS',
        ],
        { description: 'The type of the bidding strategy.', default: undefined },
      ),
    ),
    value: t.Optional(
      t.String({
        description:
          'The value used by the bidding strategy. When the bidding strategy is assigned at the line item level, this field is only applicable for the following strategy types: * `YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_TARGET_CPA` When the bidding strategy is assigned at the ad group level, this field is only applicable for the following strategy types: * `YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_MANUAL_CPM` * `YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_MANUAL_CPV` * `YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_TARGET_CPA` * `YOUTUBE_AND_PARTNERS_BIDDING_STRATEGY_TYPE_TARGET_CPM` If not using an applicable strategy, the value of this field will be 0.',
      }),
    ),
  },
  { description: 'Settings that control the bid strategy for YouTube and Partners resources.' },
)

export const YoutubeAndPartnersInventorySourceConfigSchema = t.Object(
  {
    includeYoutubeSearch: t.Optional(
      t.Boolean({ description: 'Whether to target inventory on the YouTube search results page.' }),
    ),
    includeYoutubeVideoPartners: t.Optional(
      t.Boolean({
        description:
          'Whether to target inventory on a collection of partner sites and apps that follow the same brand safety standards as YouTube.',
      }),
    ),
    includeYoutubeVideos: t.Optional(
      t.Boolean({
        description:
          'Whether to target inventory of channels and videos on YouTube and YouTube videos embedded on other sites.',
      }),
    ),
  },
  {
    description:
      'Settings that control what YouTube related inventories the YouTube and Partners line item will target.',
  },
)

export const TargetFrequencySchema = t.Object(
  {
    targetCount: t.Optional(
      t.String({
        description:
          'The target number of times, on average, the ads will be shown to the same person in the timespan dictated by time_unit and time_unit_count.',
      }),
    ),
    timeUnit: t.Optional(
      t.UnionEnum(
        [
          'TIME_UNIT_UNSPECIFIED',
          'TIME_UNIT_LIFETIME',
          'TIME_UNIT_MONTHS',
          'TIME_UNIT_WEEKS',
          'TIME_UNIT_DAYS',
          'TIME_UNIT_HOURS',
          'TIME_UNIT_MINUTES',
        ],
        {
          description:
            'The unit of time in which the target frequency will be applied. The following time unit is applicable: * `TIME_UNIT_WEEKS`',
          default: undefined,
        },
      ),
    ),
    timeUnitCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of time_unit the target frequency will last. The following restrictions apply based on the value of time_unit: * `TIME_UNIT_WEEKS` - must be 1',
      }),
    ),
  },
  {
    description:
      'Setting that controls the average number of times the ads will show to the same person over a certain period of time.',
  },
)

export const ThirdPartyVendorConfigSchema = t.Object(
  {
    placementId: t.Optional(
      t.String({
        description:
          'The ID used by the platform of the third-party vendor to identify the line item.',
      }),
    ),
    vendor: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The third-party measurement vendor.', default: undefined },
      ),
    ),
  },
  { description: 'Settings that control how third-party measurement vendors are configured.' },
)

export const YoutubeAndPartnersThirdPartyMeasurementSettingsSchema = t.Object(
  {
    brandLiftVendorConfigs: t.Optional(
      t.Array(ThirdPartyVendorConfigSchema, {
        description:
          'The third-party vendors measuring brand lift. The following third-party vendors are applicable: * `THIRD_PARTY_VENDOR_DYNATA` * `THIRD_PARTY_VENDOR_KANTAR`',
      }),
    ),
    brandSafetyVendorConfigs: t.Optional(
      t.Array(ThirdPartyVendorConfigSchema, {
        description:
          'The third-party vendors measuring brand safety. The following third-party vendors are applicable: * `THIRD_PARTY_VENDOR_ZERF` * `THIRD_PARTY_VENDOR_DOUBLE_VERIFY` * `THIRD_PARTY_VENDOR_INTEGRAL_AD_SCIENCE`',
      }),
    ),
    reachVendorConfigs: t.Optional(
      t.Array(ThirdPartyVendorConfigSchema, {
        description:
          'The third-party vendors measuring reach. The following third-party vendors are applicable: * `THIRD_PARTY_VENDOR_NIELSEN` * `THIRD_PARTY_VENDOR_COMSCORE` * `THIRD_PARTY_VENDOR_KANTAR`',
      }),
    ),
    viewabilityVendorConfigs: t.Optional(
      t.Array(ThirdPartyVendorConfigSchema, {
        description:
          'The third-party vendors measuring viewability. The following third-party vendors are applicable: * `THIRD_PARTY_VENDOR_MOAT` * `THIRD_PARTY_VENDOR_DOUBLE_VERIFY` * `THIRD_PARTY_VENDOR_INTEGRAL_AD_SCIENCE` * `THIRD_PARTY_VENDOR_COMSCORE` * `THIRD_PARTY_VENDOR_TELEMETRY` * `THIRD_PARTY_VENDOR_MEETRICS`',
      }),
    ),
  },
  {
    description:
      'Settings that control what third-party vendors are measuring specific line item metrics.',
  },
)

export const VideoAdSequenceStepSchema = t.Object(
  {
    adGroupId: t.Optional(
      t.String({ description: 'The ID of the corresponding ad group of the step.' }),
    ),
    interactionType: t.Optional(
      t.UnionEnum(
        [
          'INTERACTION_TYPE_UNSPECIFIED',
          'INTERACTION_TYPE_PAID_VIEW',
          'INTERACTION_TYPE_SKIP',
          'INTERACTION_TYPE_IMPRESSION',
          'INTERACTION_TYPE_ENGAGED_IMPRESSION',
        ],
        {
          description:
            'The interaction on the previous step that will lead the viewer to this step. The first step does not have interaction_type.',
          default: undefined,
        },
      ),
    ),
    previousStepId: t.Optional(
      t.String({
        description: 'The ID of the previous step. The first step does not have previous step.',
      }),
    ),
    stepId: t.Optional(t.String({ description: 'The ID of the step.' })),
  },
  { description: 'The detail of a single step in a VideoAdSequence.' },
)

export const VideoAdSequenceSettingsSchema = t.Object(
  {
    minimumDuration: t.Optional(
      t.UnionEnum(
        [
          'VIDEO_AD_SEQUENCE_MINIMUM_DURATION_UNSPECIFIED',
          'VIDEO_AD_SEQUENCE_MINIMUM_DURATION_WEEK',
          'VIDEO_AD_SEQUENCE_MINIMUM_DURATION_MONTH',
        ],
        {
          description: 'The minimum time interval before the same user sees this sequence again.',
          default: undefined,
        },
      ),
    ),
    steps: t.Optional(
      t.Array(VideoAdSequenceStepSchema, {
        description: 'The steps of which the sequence consists.',
      }),
    ),
  },
  { description: 'Settings related to VideoAdSequence.' },
)

export const YoutubeAndPartnersSettingsSchema = t.Object(
  {
    biddingStrategy: t.Optional(YoutubeAndPartnersBiddingStrategySchema),
    contentCategory: t.Optional(
      t.UnionEnum(
        [
          'YOUTUBE_AND_PARTNERS_CONTENT_CATEGORY_UNSPECIFIED',
          'YOUTUBE_AND_PARTNERS_CONTENT_CATEGORY_STANDARD',
          'YOUTUBE_AND_PARTNERS_CONTENT_CATEGORY_EXPANDED',
          'YOUTUBE_AND_PARTNERS_CONTENT_CATEGORY_LIMITED',
        ],
        {
          description: 'The kind of content on which the YouTube and Partners ads will be shown.',
          default: undefined,
        },
      ),
    ),
    inventorySourceSettings: t.Optional(YoutubeAndPartnersInventorySourceConfigSchema),
    leadFormId: t.Optional(t.String({ description: 'The ID of the form to generate leads.' })),
    linkedMerchantId: t.Optional(
      t.String({
        description: 'The ID of the merchant which is linked to the line item for product feed.',
      }),
    ),
    relatedVideoIds: t.Optional(
      t.Array(t.String(), {
        description:
          'The IDs of the videos appear below the primary video ad when the ad is playing in the YouTube app on mobile devices.',
      }),
    ),
    targetFrequency: t.Optional(TargetFrequencySchema),
    thirdPartyMeasurementSettings: t.Optional(
      YoutubeAndPartnersThirdPartyMeasurementSettingsSchema,
    ),
    videoAdSequenceSettings: t.Optional(VideoAdSequenceSettingsSchema),
    viewFrequencyCap: t.Optional(FrequencyCapSchema),
  },
  { description: 'Settings for YouTube and Partners line items.' },
)

export const LineItemSchema = t.Object(
  {
    advertiserId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The unique ID of the advertiser the line item belongs to.',
        readOnly: true,
      }),
    ),
    bidStrategy: t.Optional(BiddingStrategySchema),
    budget: t.Optional(LineItemBudgetSchema),
    campaignId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The unique ID of the campaign that the line item belongs to.',
        readOnly: true,
      }),
    ),
    conversionCounting: t.Optional(ConversionCountingConfigSchema),
    creativeIds: t.Optional(
      t.Array(t.String(), {
        description: 'The IDs of the creatives associated with the line item.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'Required. The display name of the line item. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      }),
    ),
    entityStatus: t.Optional(
      t.UnionEnum(
        [
          'ENTITY_STATUS_UNSPECIFIED',
          'ENTITY_STATUS_ACTIVE',
          'ENTITY_STATUS_ARCHIVED',
          'ENTITY_STATUS_DRAFT',
          'ENTITY_STATUS_PAUSED',
          'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
        ],
        {
          description:
            "Required. Controls whether or not the line item can spend its budget and bid on inventory. * For CreateLineItem method, only `ENTITY_STATUS_DRAFT` is allowed. To activate a line item, use UpdateLineItem method and update the status to `ENTITY_STATUS_ACTIVE` after creation. * A line item cannot be changed back to `ENTITY_STATUS_DRAFT` status from any other status. * If the line item's parent insertion order is not active, the line item can't spend its budget even if its own status is `ENTITY_STATUS_ACTIVE`.",
          default: undefined,
        },
      ),
    ),
    excludeNewExchanges: t.Optional(
      t.Boolean({
        description:
          'Whether to exclude new exchanges from automatically being targeted by the line item. This field is false by default.',
      }),
    ),
    flight: t.Optional(LineItemFlightSchema),
    frequencyCap: t.Optional(FrequencyCapSchema),
    insertionOrderId: t.Optional(
      t.String({
        description:
          'Required. Immutable. The unique ID of the insertion order that the line item belongs to.',
      }),
    ),
    integrationDetails: t.Optional(IntegrationDetailsSchema),
    lineItemId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The unique ID of the line item. Assigned by the system.',
        readOnly: true,
      }),
    ),
    lineItemType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Required. Immutable. The type of the line item.', default: undefined },
      ),
    ),
    mobileApp: t.Optional(MobileAppSchema),
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. The resource name of the line item.', readOnly: true }),
    ),
    pacing: t.Optional(PacingSchema),
    partnerCosts: t.Optional(
      t.Array(PartnerCostSchema, {
        description:
          'The partner costs associated with the line item. If absent or empty in CreateLineItem method, the newly created line item will inherit partner costs from its parent insertion order.',
      }),
    ),
    partnerRevenueModel: t.Optional(PartnerRevenueModelSchema),
    reservationType: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'RESERVATION_TYPE_UNSPECIFIED',
          'RESERVATION_TYPE_NOT_GUARANTEED',
          'RESERVATION_TYPE_PROGRAMMATIC_GUARANTEED',
          'RESERVATION_TYPE_TAG_GUARANTEED',
          'RESERVATION_TYPE_PETRA_VIRAL',
          'RESERVATION_TYPE_INSTANT_RESERVE',
        ],
        {
          description: 'Output only. The reservation type of the line item.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    targetingExpansion: t.Optional(TargetingExpansionConfigSchema),
    updateTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The timestamp when the line item was last updated. Assigned by the system.',
        readOnly: true,
      }),
    ),
    warningMessages: t.ReadonlyOptional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        {
          description:
            'Output only. The warning messages generated by the line item. These warnings do not block saving the line item, but some may block the line item from running.',
          readOnly: true,
        },
      ),
    ),
    youtubeAndPartnersSettings: t.ReadonlyOptional(YoutubeAndPartnersSettingsSchema),
  },
  { description: 'A single line item.' },
)

export const BulkUpdateLineItemsRequestSchema = t.Object(
  {
    lineItemIds: t.Optional(
      t.Array(t.String(), { description: 'Required. IDs of line items to update.' }),
    ),
    targetLineItem: t.Optional(LineItemSchema),
    updateMask: t.Optional(
      t.String({
        description:
          'Required. A field mask identifying which fields to update. Only the following fields are currently supported: * entityStatus',
      }),
    ),
  },
  { description: 'Request message for LineItemService.BulkUpdateLineItems.' },
)

export const BulkUpdateLineItemsResponseSchema = t.Object(
  {
    errors: t.Optional(
      t.Array(StatusSchema, {
        description: 'Errors returned by line items that failed to update.',
      }),
    ),
    failedLineItemIds: t.Optional(
      t.Array(t.String(), { description: 'The IDs of line items that failed to update.' }),
    ),
    skippedLineItemIds: t.Optional(
      t.Array(t.String(), {
        description:
          'The IDs of line items that are skipped for updates. For example, unnecessary mutates that will result in effectively no changes to line items will be skipped and corresponding line item IDs can be tracked here.',
      }),
    ),
    updatedLineItemIds: t.Optional(
      t.Array(t.String(), { description: 'The IDs of successfully updated line items.' }),
    ),
  },
  { description: 'Response message for LineItemService.BulkUpdateLineItems.' },
)

export const DimensionsSchema = t.Object(
  {
    heightPixels: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The height in pixels.',
      }),
    ),
    widthPixels: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The width in pixels.',
      }),
    ),
  },
  { description: 'Dimensions.' },
)

export const ImageAssetSchema = t.Object(
  {
    fileSize: t.Optional(t.String({ description: 'File size of the image asset in bytes.' })),
    fullSize: t.Optional(DimensionsSchema),
    mimeType: t.Optional(t.String({ description: 'MIME type of the image asset.' })),
  },
  { description: 'Meta data of an image asset.' },
)

export const CommonInStreamAttributeSchema = t.Object(
  {
    actionButtonLabel: t.Optional(
      t.String({ description: 'The text on the call-to-action button.' }),
    ),
    actionHeadline: t.Optional(
      t.String({ description: 'The headline of the call-to-action banner.' }),
    ),
    companionBanner: t.Optional(ImageAssetSchema),
    displayUrl: t.Optional(
      t.String({ description: 'The webpage address that appears with the ad.' }),
    ),
    finalUrl: t.Optional(
      t.String({
        description: 'The URL address of the webpage that people reach after they click the ad.',
      }),
    ),
    trackingUrl: t.Optional(
      t.String({ description: 'The URL address loaded in the background for tracking purposes.' }),
    ),
    video: t.Optional(YoutubeVideoDetailsSchema),
  },
  { description: 'Common attributes for in-stream, non-skippable and bumper ads.' },
)

export const BumperAdSchema = t.Object(
  { commonInStreamAttribute: t.Optional(CommonInStreamAttributeSchema) },
  { description: 'Details for a bumper ad.' },
)

export const BusinessChainSearchTermsSchema = t.Object(
  {
    businessChainQuery: t.Optional(
      t.String({
        description:
          'The search query for the desired business chain. The query must be the full name of the business, e.g. "KFC", "mercedes-benz".',
      }),
    ),
    regionQuery: t.Optional(
      t.String({
        description: 'The search query for the desired geo region, e.g. "Seattle", "United State".',
      }),
    ),
  },
  {
    description:
      'Search terms for Business Chain targeting options. At least one of the field should be populated.',
  },
)

export const BusinessChainTargetingOptionDetailsSchema = t.Object(
  {
    businessChain: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The display name of the business chain, e.g. "KFC", "Chase Bank".',
        readOnly: true,
      }),
    ),
    geoRegion: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The display name of the geographic region, e.g. "Ontario, Canada".',
        readOnly: true,
      }),
    ),
    geoRegionType: t.ReadonlyOptional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'Output only. The type of the geographic region.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Represents a targetable business chain within a geo region. This will be populated in the business_chain_details field when targeting_type is `TARGETING_TYPE_BUSINESS_CHAIN`.',
  },
)

export const PrismaConfigSchema = t.Object(
  {
    prismaCpeCode: t.Optional(PrismaCpeCodeSchema),
    prismaType: t.Optional(
      t.UnionEnum(
        [
          'PRISMA_TYPE_UNSPECIFIED',
          'PRISMA_TYPE_DISPLAY',
          'PRISMA_TYPE_SEARCH',
          'PRISMA_TYPE_VIDEO',
          'PRISMA_TYPE_AUDIO',
          'PRISMA_TYPE_SOCIAL',
          'PRISMA_TYPE_FEE',
        ],
        { description: 'Required. The Prisma type.', default: undefined },
      ),
    ),
    supplier: t.Optional(
      t.String({ description: 'Required. The entity allocated this budget (DSP, site, etc.).' }),
    ),
  },
  { description: 'Settings specific to the Mediaocean Prisma tool.' },
)

export const CampaignBudgetSchema = t.Object(
  {
    budgetAmountMicros: t.Optional(
      t.String({
        description:
          'Required. The total amount the linked insertion order segments can budget. The amount is in micros. Must be greater than 0. For example, 500000000 represents 500 standard units of the currency.',
      }),
    ),
    budgetId: t.Optional(
      t.String({
        description:
          'The unique ID of the campaign budget. Assigned by the system. Do not set for new budgets. Must be included when updating or adding budgets to campaign_budgets. Otherwise, a new ID will be generated and assigned.',
      }),
    ),
    budgetUnit: t.Optional(
      t.UnionEnum(['BUDGET_UNIT_UNSPECIFIED', 'BUDGET_UNIT_CURRENCY', 'BUDGET_UNIT_IMPRESSIONS'], {
        description:
          'Required. Immutable. Specifies whether the budget is measured in currency or impressions.',
        default: undefined,
      }),
    ),
    dateRange: t.Optional(DateRangeSchema),
    displayName: t.Optional(
      t.String({
        description:
          'Required. The display name of the budget. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      }),
    ),
    externalBudgetId: t.Optional(
      t.String({
        description:
          'Immutable. The ID identifying this budget to the external source. If this field is set and the invoice detail level of the corresponding billing profile is set to "Budget level PO", all impressions served against this budget will include this ID on the invoice. Must be unique under the campaign.',
      }),
    ),
    externalBudgetSource: t.Optional(
      t.UnionEnum(
        [
          'EXTERNAL_BUDGET_SOURCE_UNSPECIFIED',
          'EXTERNAL_BUDGET_SOURCE_NONE',
          'EXTERNAL_BUDGET_SOURCE_MEDIA_OCEAN',
        ],
        { description: 'Required. The external source of the budget.', default: undefined },
      ),
    ),
    invoiceGroupingId: t.Optional(
      t.String({
        description:
          'Immutable. The ID used to group budgets to be included the same invoice. If this field is set and the invoice level of the corresponding billing profile is set to "Budget invoice grouping ID", all external_budget_id sharing the same invoice_grouping_id will be grouped in the same invoice.',
      }),
    ),
    prismaConfig: t.Optional(PrismaConfigSchema),
  },
  { description: 'Settings that control how the campaign budget is allocated.' },
)

export const CampaignFlightSchema = t.Object(
  {
    plannedDates: t.Optional(DateRangeSchema),
    plannedSpendAmountMicros: t.Optional(
      t.String({
        description:
          'The amount the campaign is expected to spend for its given planned_dates. This will not limit serving, but will be used for tracking spend in the DV360 UI. The amount is in micros. Must be greater than or equal to 0. For example, 500000000 represents 500 standard units of the currency.',
      }),
    ),
  },
  { description: 'Settings that track the planned spend and duration of a campaign.' },
)

export const PerformanceGoalSchema = t.Object(
  {
    performanceGoalAmountMicros: t.Optional(
      t.String({
        description:
          "The goal amount, in micros of the advertiser's currency. Applicable when performance_goal_type is one of: * `PERFORMANCE_GOAL_TYPE_CPM` * `PERFORMANCE_GOAL_TYPE_CPC` * `PERFORMANCE_GOAL_TYPE_CPA` * `PERFORMANCE_GOAL_TYPE_CPIAVC` * `PERFORMANCE_GOAL_TYPE_VCPM` For example 1500000 represents 1.5 standard units of the currency.",
      }),
    ),
    performanceGoalPercentageMicros: t.Optional(
      t.String({
        description:
          'The decimal representation of the goal percentage in micros. Applicable when performance_goal_type is one of: * `PERFORMANCE_GOAL_TYPE_CTR` * `PERFORMANCE_GOAL_TYPE_VIEWABILITY` * `PERFORMANCE_GOAL_TYPE_CLICK_CVR` * `PERFORMANCE_GOAL_TYPE_IMPRESSION_CVR` * `PERFORMANCE_GOAL_TYPE_VTR` * `PERFORMANCE_GOAL_TYPE_AUDIO_COMPLETION_RATE` * `PERFORMANCE_GOAL_TYPE_VIDEO_COMPLETION_RATE` For example, 70000 represents 7% (decimal 0.07).',
      }),
    ),
    performanceGoalString: t.Optional(
      t.String({
        description:
          'A key performance indicator (KPI) string, which can be empty. Must be UTF-8 encoded with a length of no more than 100 characters. Applicable when performance_goal_type is set to `PERFORMANCE_GOAL_TYPE_OTHER`.',
      }),
    ),
    performanceGoalType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Required. The type of the performance goal.', default: undefined },
      ),
    ),
  },
  { description: 'Settings that control the performance goal of a campaign or insertion order.' },
)

export const CampaignGoalSchema = t.Object(
  {
    campaignGoalType: t.Optional(
      t.UnionEnum(
        [
          'CAMPAIGN_GOAL_TYPE_UNSPECIFIED',
          'CAMPAIGN_GOAL_TYPE_APP_INSTALL',
          'CAMPAIGN_GOAL_TYPE_BRAND_AWARENESS',
          'CAMPAIGN_GOAL_TYPE_OFFLINE_ACTION',
          'CAMPAIGN_GOAL_TYPE_ONLINE_ACTION',
        ],
        { description: 'Required. The type of the campaign goal.', default: undefined },
      ),
    ),
    performanceGoal: t.Optional(PerformanceGoalSchema),
  },
  { description: 'Settings that control the goal of a campaign.' },
)

export const CampaignSchema = t.Object(
  {
    advertiserId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The unique ID of the advertiser the campaign belongs to.',
        readOnly: true,
      }),
    ),
    campaignBudgets: t.Optional(
      t.Array(CampaignBudgetSchema, {
        description:
          'The list of budgets available to this campaign. If this field is not set, the campaign uses an unlimited budget.',
      }),
    ),
    campaignFlight: t.Optional(CampaignFlightSchema),
    campaignGoal: t.Optional(CampaignGoalSchema),
    campaignId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The unique ID of the campaign. Assigned by the system.',
        readOnly: true,
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'Required. The display name of the campaign. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      }),
    ),
    entityStatus: t.Optional(
      t.UnionEnum(
        [
          'ENTITY_STATUS_UNSPECIFIED',
          'ENTITY_STATUS_ACTIVE',
          'ENTITY_STATUS_ARCHIVED',
          'ENTITY_STATUS_DRAFT',
          'ENTITY_STATUS_PAUSED',
          'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
        ],
        {
          description:
            'Required. Controls whether or not the insertion orders under this campaign can spend their budgets and bid on inventory. * Accepted values are `ENTITY_STATUS_ACTIVE`, `ENTITY_STATUS_ARCHIVED`, and `ENTITY_STATUS_PAUSED`. * For CreateCampaign method, `ENTITY_STATUS_ARCHIVED` is not allowed.',
          default: undefined,
        },
      ),
    ),
    frequencyCap: t.Optional(FrequencyCapSchema),
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. The resource name of the campaign.', readOnly: true }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The timestamp when the campaign was last updated. Assigned by the system.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A single campaign.' },
)

export const CarrierAndIspTargetingOptionDetailsSchema = t.Object(
  {
    displayName: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The display name of the carrier or ISP.',
        readOnly: true,
      }),
    ),
    type: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'CARRIER_AND_ISP_TYPE_UNSPECIFIED',
          'CARRIER_AND_ISP_TYPE_ISP',
          'CARRIER_AND_ISP_TYPE_CARRIER',
        ],
        {
          description: "Output only. The type indicating if it's carrier or ISP.",
          readOnly: true,
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Represents a targetable carrier or ISP. This will be populated in the carrier_and_isp_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_CARRIER_AND_ISP`.',
  },
)

export const CategoryTargetingOptionDetailsSchema = t.Object(
  {
    displayName: t.ReadonlyOptional(
      t.String({ description: 'Output only. The display name of the category.', readOnly: true }),
    ),
  },
  {
    description:
      'Represents a targetable category. This will be populated in the category_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_CATEGORY`.',
  },
)

export const ChannelSchema = t.Object(
  {
    advertiserId: t.Optional(
      t.String({ description: 'The ID of the advertiser that owns the channel.' }),
    ),
    channelId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The unique ID of the channel. Assigned by the system.',
        readOnly: true,
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'Required. The display name of the channel. Must be UTF-8 encoded with a maximum length of 240 bytes.',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. The resource name of the channel.', readOnly: true }),
    ),
    negativelyTargetedLineItemCount: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Number of line items that are directly targeting this channel negatively.',
        readOnly: true,
      }),
    ),
    partnerId: t.Optional(
      t.String({ description: 'The ID of the partner that owns the channel.' }),
    ),
    positivelyTargetedLineItemCount: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Number of line items that are directly targeting this channel positively.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A single channel. Channels are custom groups of related websites and apps.' },
)

export const CmTrackingAdSchema = t.Object(
  {
    cmAdId: t.Optional(
      t.String({ description: 'The ad ID of the campaign manager 360 tracking Ad.' }),
    ),
    cmCreativeId: t.Optional(
      t.String({ description: 'The creative ID of the campaign manager 360 tracking Ad.' }),
    ),
    cmPlacementId: t.Optional(
      t.String({ description: 'The placement ID of the campaign manager 360 tracking Ad.' }),
    ),
  },
  { description: 'A Campaign Manager 360 tracking ad.' },
)

export const CombinedAudienceSchema = t.Object(
  {
    combinedAudienceId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The unique ID of the combined audience. Assigned by the system.',
        readOnly: true,
      }),
    ),
    displayName: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The display name of the combined audience. .',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The resource name of the combined audience.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Describes a combined audience resource.' },
)

export const ContactInfoSchema = t.Object(
  {
    countryCode: t.Optional(
      t.String({
        description:
          'Country code of the member. Must also be set with the following fields: * hashed_first_name * hashed_last_name * zip_codes',
      }),
    ),
    hashedEmails: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of SHA256 hashed email of the member. Before hashing, remove all whitespace and make sure the string is all lowercase.',
      }),
    ),
    hashedFirstName: t.Optional(
      t.String({
        description:
          'SHA256 hashed first name of the member. Before hashing, remove all whitespace and make sure the string is all lowercase. Must also be set with the following fields: * country_code * hashed_last_name * zip_codes',
      }),
    ),
    hashedLastName: t.Optional(
      t.String({
        description:
          'SHA256 hashed last name of the member. Before hashing, remove all whitespace and make sure the string is all lowercase. Must also be set with the following fields: * country_code * hashed_first_name * zip_codes',
      }),
    ),
    hashedPhoneNumbers: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of SHA256 hashed phone numbers of the member. Before hashing, all phone numbers must be formatted using the [E.164 format](//en.wikipedia.org/wiki/E.164) and include the country calling code.',
      }),
    ),
    zipCodes: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of zip codes of the member. Must also be set with the following fields: * country_code * hashed_first_name * hashed_last_name',
      }),
    ),
  },
  { description: 'Contact information defining a Customer Match audience member.' },
)

export const ContactInfoListSchema = t.Object(
  {
    contactInfos: t.Optional(
      t.Array(ContactInfoSchema, {
        description:
          "A list of ContactInfo objects defining Customer Match audience members. The size of members after splitting the contact_infos mustn't be greater than 500,000.",
      }),
    ),
  },
  {
    description:
      'Wrapper message for a list of contact information defining Customer Match audience members.',
  },
)

export const ContentDurationTargetingOptionDetailsSchema = t.Object(
  {
    contentDuration: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'CONTENT_DURATION_UNSPECIFIED',
          'CONTENT_DURATION_UNKNOWN',
          'CONTENT_DURATION_0_TO_1_MIN',
          'CONTENT_DURATION_1_TO_5_MIN',
          'CONTENT_DURATION_5_TO_15_MIN',
          'CONTENT_DURATION_15_TO_30_MIN',
          'CONTENT_DURATION_30_TO_60_MIN',
          'CONTENT_DURATION_OVER_60_MIN',
        ],
        { description: 'Output only. The content duration.', readOnly: true, default: undefined },
      ),
    ),
  },
  {
    description:
      'Represents a targetable content duration. This will be populated in the content_duration_details field when targeting_type is `TARGETING_TYPE_CONTENT_DURATION`.',
  },
)

export const ContentGenreTargetingOptionDetailsSchema = t.Object(
  {
    displayName: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The display name of the content genre',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Represents a targetable content genre. This will be populated in the content_genre_details field when targeting_type is `TARGETING_TYPE_CONTENT_GENRE`.',
  },
)

export const ContentInstreamPositionTargetingOptionDetailsSchema = t.Object(
  {
    contentInstreamPosition: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'CONTENT_INSTREAM_POSITION_UNSPECIFIED',
          'CONTENT_INSTREAM_POSITION_PRE_ROLL',
          'CONTENT_INSTREAM_POSITION_MID_ROLL',
          'CONTENT_INSTREAM_POSITION_POST_ROLL',
          'CONTENT_INSTREAM_POSITION_UNKNOWN',
        ],
        {
          description: 'Output only. The content instream position.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Represents a targetable content instream position, which could be used by video and audio ads. This will be populated in the content_instream_position_details field when targeting_type is `TARGETING_TYPE_CONTENT_INSTREAM_POSITION`.',
  },
)

export const ContentOutstreamPositionTargetingOptionDetailsSchema = t.Object(
  {
    contentOutstreamPosition: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'CONTENT_OUTSTREAM_POSITION_UNSPECIFIED',
          'CONTENT_OUTSTREAM_POSITION_UNKNOWN',
          'CONTENT_OUTSTREAM_POSITION_IN_ARTICLE',
          'CONTENT_OUTSTREAM_POSITION_IN_BANNER',
          'CONTENT_OUTSTREAM_POSITION_IN_FEED',
          'CONTENT_OUTSTREAM_POSITION_INTERSTITIAL',
        ],
        {
          description: 'Output only. The content outstream position.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Represents a targetable content outstream position, which could be used by display and video ads. This will be populated in the content_outstream_position_details field when targeting_type is `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION`.',
  },
)

export const ContentStreamTypeTargetingOptionDetailsSchema = t.Object(
  {
    contentStreamType: t.ReadonlyOptional(
      t.UnionEnum(['CONTENT_STREAM_TYPE_UNSPECIFIED', 'CONTENT_LIVE_STREAM', 'CONTENT_ON_DEMAND'], {
        description: 'Output only. The content stream type.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Represents a targetable content stream type. This will be populated in the content_stream_type_details field when targeting_type is `TARGETING_TYPE_CONTENT_STREAM_TYPE`.',
  },
)

export const CounterEventSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Required. The name of the counter event.' })),
    reportingName: t.Optional(
      t.String({
        description: 'Required. The name used to identify this counter event in reports.',
      }),
    ),
  },
  { description: 'Counter event of the creative.' },
)

export const CreateAssetRequestSchema = t.Object(
  {
    filename: t.Optional(
      t.String({
        description:
          'Required. The filename of the asset, including the file extension. The filename must be UTF-8 encoded with a maximum size of 240 bytes.',
      }),
    ),
  },
  { description: 'A request message for CreateAsset.' },
)

export const CreateAssetResponseSchema = t.Object(
  { asset: t.Optional(AssetSchema) },
  { description: 'A response message for CreateAsset.' },
)

export const IdFilterSchema = t.Object(
  {
    adGroupAdIds: t.Optional(
      t.Array(t.String(), {
        description:
          'YouTube Ads to download by ID. All IDs must belong to the same Advertiser or Partner specified in CreateSdfDownloadTaskRequest.',
      }),
    ),
    adGroupIds: t.Optional(
      t.Array(t.String(), {
        description:
          'YouTube Ad Groups to download by ID. All IDs must belong to the same Advertiser or Partner specified in CreateSdfDownloadTaskRequest.',
      }),
    ),
    campaignIds: t.Optional(
      t.Array(t.String(), {
        description:
          'Campaigns to download by ID. All IDs must belong to the same Advertiser or Partner specified in CreateSdfDownloadTaskRequest.',
      }),
    ),
    insertionOrderIds: t.Optional(
      t.Array(t.String(), {
        description:
          'Insertion Orders to download by ID. All IDs must belong to the same Advertiser or Partner specified in CreateSdfDownloadTaskRequest.',
      }),
    ),
    lineItemIds: t.Optional(
      t.Array(t.String(), {
        description:
          'Line Items to download by ID. All IDs must belong to the same Advertiser or Partner specified in CreateSdfDownloadTaskRequest.',
      }),
    ),
    mediaProductIds: t.Optional(
      t.Array(t.String(), {
        description:
          'Media Products to download by ID. All IDs must belong to the same Advertiser or Partner specified in CreateSdfDownloadTaskRequest.',
      }),
    ),
  },
  { description: 'A filtering option that filters entities by their entity IDs.' },
)

export const InventorySourceFilterSchema = t.Object(
  {
    inventorySourceIds: t.Optional(
      t.Array(t.String(), {
        description:
          'Inventory Sources to download by ID. All IDs must belong to the same Advertiser or Partner specified in CreateSdfDownloadTaskRequest. Leave empty to download all Inventory Sources for the selected Advertiser or Partner.',
      }),
    ),
  },
  { description: 'A filtering option for filtering on Inventory Source entities.' },
)

export const ParentEntityFilterSchema = t.Object(
  {
    fileType: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'FILE_TYPE_UNSPECIFIED',
            'FILE_TYPE_CAMPAIGN',
            'FILE_TYPE_MEDIA_PRODUCT',
            'FILE_TYPE_INSERTION_ORDER',
            'FILE_TYPE_LINE_ITEM',
            'FILE_TYPE_AD_GROUP',
            'FILE_TYPE_AD',
          ],
          { default: undefined },
        ),
        { description: 'Required. File types that will be returned.' },
      ),
    ),
    filterIds: t.Optional(
      t.Array(t.String(), {
        description:
          'The IDs of the specified filter type. This is used to filter entities to fetch. If filter type is not `FILTER_TYPE_NONE`, at least one ID must be specified.',
      }),
    ),
    filterType: t.Optional(
      t.UnionEnum(
        [
          'FILTER_TYPE_UNSPECIFIED',
          'FILTER_TYPE_NONE',
          'FILTER_TYPE_ADVERTISER_ID',
          'FILTER_TYPE_CAMPAIGN_ID',
          'FILTER_TYPE_MEDIA_PRODUCT_ID',
          'FILTER_TYPE_INSERTION_ORDER_ID',
          'FILTER_TYPE_LINE_ITEM_ID',
        ],
        {
          description: 'Required. Filter type used to filter fetched entities.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'A filtering option that filters on selected file types belonging to a chosen set of filter entities.',
  },
)

export const CreateSdfDownloadTaskRequestSchema = t.Object(
  {
    advertiserId: t.Optional(
      t.String({ description: 'The ID of the advertiser to download SDF for.' }),
    ),
    idFilter: t.Optional(IdFilterSchema),
    inventorySourceFilter: t.Optional(InventorySourceFilterSchema),
    parentEntityFilter: t.Optional(ParentEntityFilterSchema),
    partnerId: t.Optional(t.String({ description: 'The ID of the partner to download SDF for.' })),
    version: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Required. The SDF version of the downloaded file. If set to `SDF_VERSION_UNSPECIFIED`, this will default to the version specified by the advertiser or partner identified by `root_id`. An advertiser inherits its SDF version from its partner unless configured otherwise.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Request message for [SdfDownloadTaskService.CreateSdfDownloadTask].' },
)

export const ExitEventSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'The name of the click tag of the exit event. The name must be unique within one creative. Leave it empty or unset for creatives containing image assets only.',
      }),
    ),
    reportingName: t.Optional(
      t.String({
        description:
          'The name used to identify this event in reports. Leave it empty or unset for creatives containing image assets only.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        ['EXIT_EVENT_TYPE_UNSPECIFIED', 'EXIT_EVENT_TYPE_DEFAULT', 'EXIT_EVENT_TYPE_BACKUP'],
        { description: 'Required. The type of the exit event.', default: undefined },
      ),
    ),
    url: t.Optional(
      t.String({
        description:
          'Required. The click through URL of the exit event. This is required when type is: * `EXIT_EVENT_TYPE_DEFAULT` * `EXIT_EVENT_TYPE_BACKUP`',
      }),
    ),
  },
  { description: 'Exit event of the creative.' },
)

export const ObaIconSchema = t.Object(
  {
    clickTrackingUrl: t.Optional(
      t.String({
        description:
          'Required. The click tracking URL of the OBA icon. Only URLs of the following domains are allowed: * https://info.evidon.com * https://l.betrad.com',
      }),
    ),
    dimensions: t.Optional(DimensionsSchema),
    landingPageUrl: t.Optional(
      t.String({
        description:
          'Required. The landing page URL of the OBA icon. Only URLs of the following domains are allowed: * https://info.evidon.com * https://l.betrad.com',
      }),
    ),
    position: t.Optional(
      t.UnionEnum(
        [
          'OBA_ICON_POSITION_UNSPECIFIED',
          'OBA_ICON_POSITION_UPPER_RIGHT',
          'OBA_ICON_POSITION_UPPER_LEFT',
          'OBA_ICON_POSITION_LOWER_RIGHT',
          'OBA_ICON_POSITION_LOWER_LEFT',
        ],
        { description: 'The position of the OBA icon on the creative.', default: undefined },
      ),
    ),
    program: t.Optional(
      t.String({ description: 'The program of the OBA icon. For example: “AdChoices”.' }),
    ),
    resourceMimeType: t.Optional(
      t.String({ description: 'The MIME type of the OBA icon resource.' }),
    ),
    resourceUrl: t.Optional(t.String({ description: 'The URL of the OBA icon resource.' })),
    viewTrackingUrl: t.Optional(
      t.String({
        description:
          'Required. The view tracking URL of the OBA icon. Only URLs of the following domains are allowed: * https://info.evidon.com * https://l.betrad.com',
      }),
    ),
  },
  { description: 'OBA Icon for a Creative' },
)

export const ExchangeReviewStatusSchema = t.Object(
  {
    exchange: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The exchange reviewing the creative.', default: undefined },
      ),
    ),
    status: t.Optional(
      t.UnionEnum(
        [
          'REVIEW_STATUS_UNSPECIFIED',
          'REVIEW_STATUS_APPROVED',
          'REVIEW_STATUS_REJECTED',
          'REVIEW_STATUS_PENDING',
        ],
        { description: 'Status of the exchange review.', default: undefined },
      ),
    ),
  },
  { description: 'Exchange review status for the creative.' },
)

export const PublisherReviewStatusSchema = t.Object(
  {
    publisherName: t.Optional(t.String({ description: 'The publisher reviewing the creative.' })),
    status: t.Optional(
      t.UnionEnum(
        [
          'REVIEW_STATUS_UNSPECIFIED',
          'REVIEW_STATUS_APPROVED',
          'REVIEW_STATUS_REJECTED',
          'REVIEW_STATUS_PENDING',
        ],
        { description: 'Status of the publisher review.', default: undefined },
      ),
    ),
  },
  { description: 'Publisher review status for the creative.' },
)

export const ReviewStatusInfoSchema = t.Object(
  {
    approvalStatus: t.Optional(
      t.UnionEnum(
        [
          'APPROVAL_STATUS_UNSPECIFIED',
          'APPROVAL_STATUS_PENDING_NOT_SERVABLE',
          'APPROVAL_STATUS_PENDING_SERVABLE',
          'APPROVAL_STATUS_APPROVED_SERVABLE',
          'APPROVAL_STATUS_REJECTED_NOT_SERVABLE',
        ],
        {
          description:
            'Represents the basic approval needed for a creative to begin serving. Summary of creative_and_landing_page_review_status and content_and_policy_review_status.',
          default: undefined,
        },
      ),
    ),
    contentAndPolicyReviewStatus: t.Optional(
      t.UnionEnum(
        [
          'REVIEW_STATUS_UNSPECIFIED',
          'REVIEW_STATUS_APPROVED',
          'REVIEW_STATUS_REJECTED',
          'REVIEW_STATUS_PENDING',
        ],
        { description: 'Content and policy review status for the creative.', default: undefined },
      ),
    ),
    creativeAndLandingPageReviewStatus: t.Optional(
      t.UnionEnum(
        [
          'REVIEW_STATUS_UNSPECIFIED',
          'REVIEW_STATUS_APPROVED',
          'REVIEW_STATUS_REJECTED',
          'REVIEW_STATUS_PENDING',
        ],
        {
          description: 'Creative and landing page review status for the creative.',
          default: undefined,
        },
      ),
    ),
    exchangeReviewStatuses: t.Optional(
      t.Array(ExchangeReviewStatusSchema, {
        description: 'Exchange review statuses for the creative.',
      }),
    ),
    publisherReviewStatuses: t.Optional(
      t.Array(PublisherReviewStatusSchema, {
        description: 'Publisher review statuses for the creative.',
      }),
    ),
  },
  { description: 'Review statuses for the creative.' },
)

export const ThirdPartyUrlSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'The type of interaction needs to be tracked by the tracking URL',
          default: undefined,
        },
      ),
    ),
    url: t.Optional(
      t.String({
        description:
          'Tracking URL used to track the interaction. Provide a URL with optional path or query string, beginning with `https:`. For example, https://www.example.com/path',
      }),
    ),
  },
  {
    description:
      'Tracking URLs from third parties to track interactions with an audio or a video creative.',
  },
)

export const TimerEventSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Required. The name of the timer event.' })),
    reportingName: t.Optional(
      t.String({ description: 'Required. The name used to identify this timer event in reports.' }),
    ),
  },
  { description: 'Timer event of the creative.' },
)

export const TranscodeSchema = t.Object(
  {
    audioBitRateKbps: t.Optional(
      t.String({
        description:
          'The bit rate for the audio stream of the transcoded video, or the bit rate for the transcoded audio, in kilobits per second.',
      }),
    ),
    audioSampleRateHz: t.Optional(
      t.String({
        description:
          'The sample rate for the audio stream of the transcoded video, or the sample rate for the transcoded audio, in hertz.',
      }),
    ),
    bitRateKbps: t.Optional(
      t.String({
        description: 'The transcoding bit rate of the transcoded video, in kilobits per second.',
      }),
    ),
    dimensions: t.Optional(DimensionsSchema),
    fileSizeBytes: t.Optional(
      t.String({ description: 'The size of the transcoded file, in bytes.' }),
    ),
    frameRate: t.Optional(
      t.Number({
        format: 'float',
        description: 'The frame rate of the transcoded video, in frames per second.',
      }),
    ),
    mimeType: t.Optional(t.String({ description: 'The MIME type of the transcoded file.' })),
    name: t.Optional(t.String({ description: 'The name of the transcoded file.' })),
    transcoded: t.Optional(
      t.Boolean({ description: 'Indicates if the transcoding was successful.' }),
    ),
  },
  { description: 'Represents information about the transcoded audio or video file.' },
)

export const UniversalAdIdSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'The unique creative identifier.' })),
    registry: t.Optional(
      t.UnionEnum(
        [
          'UNIVERSAL_AD_REGISTRY_UNSPECIFIED',
          'UNIVERSAL_AD_REGISTRY_OTHER',
          'UNIVERSAL_AD_REGISTRY_AD_ID',
          'UNIVERSAL_AD_REGISTRY_CLEARCAST',
          'UNIVERSAL_AD_REGISTRY_DV360',
          'UNIVERSAL_AD_REGISTRY_CM',
        ],
        { description: 'The registry provides unique creative identifiers.', default: undefined },
      ),
    ),
  },
  {
    description:
      'A creative identifier provided by a registry that is unique across all platforms. This is part of the VAST 4.0 standard.',
  },
)

export const CreativeSchema = t.Object(
  {
    additionalDimensions: t.Optional(
      t.Array(DimensionsSchema, {
        description:
          'Additional dimensions. Applicable when creative_type is one of: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE` * `CREATIVE_TYPE_NATIVE` * `CREATIVE_TYPE_NATIVE_SITE_SQUARE` * `CREATIVE_TYPE_LIGHTBOX` * `CREATIVE_TYPE_PUBLISHER_HOSTED` If this field is specified, width_pixels and height_pixels are both required and must be greater than or equal to 0.',
      }),
    ),
    advertiserId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The unique ID of the advertiser the creative belongs to.',
        readOnly: true,
      }),
    ),
    appendedTag: t.Optional(
      t.String({
        description: 'Third-party HTML tracking tag to be appended to the creative tag.',
      }),
    ),
    assets: t.Optional(
      t.Array(AssetAssociationSchema, {
        description: 'Required. Assets associated to this creative.',
      }),
    ),
    cmPlacementId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The unique ID of the Campaign Manager 360 placement associated with the creative. This field is only applicable for creatives that are synced from Campaign Manager.',
        readOnly: true,
      }),
    ),
    cmTrackingAd: t.Optional(CmTrackingAdSchema),
    companionCreativeIds: t.Optional(
      t.Array(t.String(), {
        description:
          "The IDs of companion creatives for a video creative. You can assign existing display creatives (with image or HTML5 assets) to serve surrounding the publisher's video player. Companions display around the video player while the video is playing and remain after the video has completed. Creatives contain additional dimensions can not be companion creatives. This field is only supported for following creative_type: * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_VIDEO`",
      }),
    ),
    counterEvents: t.Optional(
      t.Array(CounterEventSchema, {
        description:
          'Counter events for a rich media creative. Counters track the number of times that a user interacts with any part of a rich media creative in a specified way (mouse-overs, mouse-outs, clicks, taps, data loading, keyboard entries, etc.). Any event that can be captured in the creative can be recorded as a counter. Leave it empty or unset for creatives containing image assets only.',
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The timestamp when the creative was created. Assigned by the system.',
        readOnly: true,
      }),
    ),
    creativeAttributes: t.ReadonlyOptional(
      t.Array(
        t.UnionEnum(
          [
            'CREATIVE_ATTRIBUTE_UNSPECIFIED',
            'CREATIVE_ATTRIBUTE_VAST',
            'CREATIVE_ATTRIBUTE_VPAID_LINEAR',
            'CREATIVE_ATTRIBUTE_VPAID_NON_LINEAR',
          ],
          { default: undefined },
        ),
        {
          description:
            'Output only. A list of attributes of the creative that is generated by the system.',
          readOnly: true,
        },
      ),
    ),
    creativeId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The unique ID of the creative. Assigned by the system.',
        readOnly: true,
      }),
    ),
    creativeType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Required. Immutable. The type of the creative.', default: undefined },
      ),
    ),
    dimensions: t.Optional(DimensionsSchema),
    displayName: t.Optional(
      t.String({
        description:
          'Required. The display name of the creative. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      }),
    ),
    dynamic: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. Indicates whether the creative is dynamic.',
        readOnly: true,
      }),
    ),
    entityStatus: t.Optional(
      t.UnionEnum(
        [
          'ENTITY_STATUS_UNSPECIFIED',
          'ENTITY_STATUS_ACTIVE',
          'ENTITY_STATUS_ARCHIVED',
          'ENTITY_STATUS_DRAFT',
          'ENTITY_STATUS_PAUSED',
          'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
        ],
        {
          description:
            'Required. Controls whether or not the creative can serve. Accepted values are: * `ENTITY_STATUS_ACTIVE` * `ENTITY_STATUS_ARCHIVED` * `ENTITY_STATUS_PAUSED`',
          default: undefined,
        },
      ),
    ),
    exitEvents: t.Optional(
      t.Array(ExitEventSchema, {
        description:
          'Required. Exit events for this creative. An exit (also known as a click tag) is any area in your creative that someone can click or tap to open an advertiser\'s landing page. Every creative must include at least one exit. You can add an exit to your creative in any of the following ways: * Use Google Web Designer\'s tap area. * Define a JavaScript variable called "clickTag". * Use the Enabler (Enabler.exit()) to track exits in rich media formats.',
      }),
    ),
    expandOnHover: t.Optional(
      t.Boolean({
        description:
          'Optional. Indicates the creative will automatically expand on hover. Optional and only valid for third-party expandable creatives. Third-party expandable creatives are creatives with following hosting source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_EXPANDABLE`',
      }),
    ),
    expandingDirection: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Optional. Specifies the expanding direction of the creative. Required and only valid for third-party expandable creatives. Third-party expandable creatives are creatives with following hosting source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_EXPANDABLE`',
          default: undefined,
        },
      ),
    ),
    hostingSource: t.Optional(
      t.UnionEnum(
        [
          'HOSTING_SOURCE_UNSPECIFIED',
          'HOSTING_SOURCE_CM',
          'HOSTING_SOURCE_THIRD_PARTY',
          'HOSTING_SOURCE_HOSTED',
          'HOSTING_SOURCE_RICH_MEDIA',
        ],
        { description: 'Required. Indicates where the creative is hosted.', default: undefined },
      ),
    ),
    html5Video: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Indicates the third-party VAST tag creative requires HTML5 Video support. Output only and only valid for third-party VAST tag creatives. Third-party VAST tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_VIDEO`',
        readOnly: true,
      }),
    ),
    iasCampaignMonitoring: t.Optional(
      t.Boolean({
        description:
          'Indicates whether Integral Ad Science (IAS) campaign monitoring is enabled. To enable this for the creative, make sure the Advertiser.creative_config.ias_client_id has been set to your IAS client ID.',
      }),
    ),
    integrationCode: t.Optional(
      t.String({
        description:
          'ID information used to link this creative to an external system. Must be UTF-8 encoded with a length of no more than 10,000 characters.',
      }),
    ),
    jsTrackerUrl: t.Optional(
      t.String({
        description:
          'JavaScript measurement URL from supported third-party verification providers (ComScore, DoubleVerify, IAS, Moat). HTML script tags are not supported. This field is only writeable in following creative_type: * `CREATIVE_TYPE_NATIVE` * `CREATIVE_TYPE_NATIVE_SITE_SQUARE` * `CREATIVE_TYPE_NATIVE_VIDEO`',
      }),
    ),
    lineItemIds: t.ReadonlyOptional(
      t.Array(t.String(), {
        description:
          'Output only. The IDs of the line items this creative is associated with. To associate a creative to a line item, use LineItem.creative_ids instead.',
        readOnly: true,
      }),
    ),
    mediaDuration: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Media duration of the creative. Applicable when creative_type is one of: * `CREATIVE_TYPE_VIDEO` * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_NATIVE_VIDEO` * `CREATIVE_TYPE_PUBLISHER_HOSTED`',
        readOnly: true,
      }),
    ),
    mp3Audio: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Indicates the third-party audio creative supports MP3. Output only and only valid for third-party audio creatives. Third-party audio creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_AUDIO`',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. The resource name of the creative.', readOnly: true }),
    ),
    notes: t.Optional(
      t.String({
        description:
          'User notes for this creative. Must be UTF-8 encoded with a length of no more than 20,000 characters.',
      }),
    ),
    obaIcon: t.Optional(ObaIconSchema),
    oggAudio: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Indicates the third-party audio creative supports OGG. Output only and only valid for third-party audio creatives. Third-party audio creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_AUDIO`',
        readOnly: true,
      }),
    ),
    progressOffset: t.Optional(AudioVideoOffsetSchema),
    requireHtml5: t.Optional(
      t.Boolean({
        description:
          'Optional. Indicates that the creative relies on HTML5 to render properly. Optional and only valid for third-party tag creatives. Third-party tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE`',
      }),
    ),
    requireMraid: t.Optional(
      t.Boolean({
        description:
          'Optional. Indicates that the creative requires MRAID (Mobile Rich Media Ad Interface Definitions system). Set this if the creative relies on mobile gestures for interactivity, such as swiping or tapping. Optional and only valid for third-party tag creatives. Third-party tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE`',
      }),
    ),
    requirePingForAttribution: t.Optional(
      t.Boolean({
        description:
          'Optional. Indicates that the creative will wait for a return ping for attribution. Only valid when using a Campaign Manager 360 tracking ad with a third-party ad server parameter and the ${DC_DBM_TOKEN} macro. Optional and only valid for third-party tag creatives or third-party VAST tag creatives. Third-party tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE` Third-party VAST tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_VIDEO`',
      }),
    ),
    reviewStatus: t.ReadonlyOptional(ReviewStatusInfoSchema),
    skipOffset: t.Optional(AudioVideoOffsetSchema),
    skippable: t.Optional(
      t.Boolean({
        description:
          'Whether the user can choose to skip a video creative. This field is only supported for the following creative_type: * `CREATIVE_TYPE_VIDEO`',
      }),
    ),
    thirdPartyTag: t.Optional(
      t.String({
        description:
          'Optional. The original third-party tag used for the creative. Required and only valid for third-party tag creatives. Third-party tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE`',
      }),
    ),
    thirdPartyUrls: t.Optional(
      t.Array(ThirdPartyUrlSchema, {
        description:
          'Tracking URLs from third parties to track interactions with a video creative. This field is only supported for the following creative_type: * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_VIDEO` * `CREATIVE_TYPE_NATIVE_VIDEO`',
      }),
    ),
    timerEvents: t.Optional(
      t.Array(TimerEventSchema, {
        description:
          'Timer custom events for a rich media creative. Timers track the time during which a user views and interacts with a specified part of a rich media creative. A creative can have multiple timer events, each timed independently. Leave it empty or unset for creatives containing image assets only.',
      }),
    ),
    trackerUrls: t.Optional(
      t.Array(t.String(), {
        description:
          "Tracking URLs for analytics providers or third-party ad technology vendors. The URLs must start with https (except on inventory that doesn't require SSL compliance). If using macros in your URL, use only macros supported by Display & Video 360. Standard URLs only, no IMG or SCRIPT tags. This field is only writeable in following creative_type: * `CREATIVE_TYPE_NATIVE` * `CREATIVE_TYPE_NATIVE_SITE_SQUARE` * `CREATIVE_TYPE_NATIVE_VIDEO`",
      }),
    ),
    transcodes: t.ReadonlyOptional(
      t.Array(TranscodeSchema, {
        description:
          "Output only. Audio/Video transcodes. Display & Video 360 transcodes the main asset into a number of alternative versions that use different file formats or have different properties (resolution, audio bit rate, and video bit rate), each designed for specific video players or bandwidths. These transcodes give a publisher's system more options to choose from for each impression on your video and ensures that the appropriate file serves based on the viewer’s connection and screen size. This field is only supported in following creative_type: * `CREATIVE_TYPE_VIDEO` * `CREATIVE_TYPE_NATIVE_VIDEO` * `CREATIVE_TYPE_AUDIO`",
        readOnly: true,
      }),
    ),
    universalAdId: t.Optional(UniversalAdIdSchema),
    updateTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The timestamp when the creative was last updated, either by the user or system (e.g. creative review). Assigned by the system.',
        readOnly: true,
      }),
    ),
    vastTagUrl: t.Optional(
      t.String({
        description:
          'Optional. The URL of the VAST tag for a third-party VAST tag creative. Required and only valid for third-party VAST tag creatives. Third-party VAST tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_VIDEO`',
      }),
    ),
    vpaid: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Indicates the third-party VAST tag creative requires VPAID (Digital Video Player-Ad Interface). Output only and only valid for third-party VAST tag creatives. Third-party VAST tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_VIDEO`',
        readOnly: true,
      }),
    ),
  },
  { description: 'A single Creative.' },
)

export const InventorySourceDisplayCreativeConfigSchema = t.Object(
  { creativeSize: t.Optional(DimensionsSchema) },
  { description: 'The configuration for display creatives.' },
)

export const InventorySourceVideoCreativeConfigSchema = t.Object(
  {
    duration: t.Optional(
      t.String({
        description:
          'The duration requirements for the video creatives that can be assigned to the inventory source.',
      }),
    ),
  },
  { description: 'The configuration for video creatives.' },
)

export const CreativeConfigSchema = t.Object(
  {
    creativeType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'The type of creative that can be assigned to the inventory source. Only the following types are supported: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_VIDEO`',
          default: undefined,
        },
      ),
    ),
    displayCreativeConfig: t.Optional(InventorySourceDisplayCreativeConfigSchema),
    videoCreativeConfig: t.Optional(InventorySourceVideoCreativeConfigSchema),
  },
  { description: 'Creative requirements configuration for the inventory source.' },
)

export const CustomBiddingModelDetailsSchema = t.Object(
  {
    advertiserId: t.Optional(
      t.String({ description: 'The unique ID of the relevant advertiser.' }),
    ),
    readinessState: t.Optional(
      t.UnionEnum(
        [
          'READINESS_STATE_UNSPECIFIED',
          'READINESS_STATE_ACTIVE',
          'READINESS_STATE_INSUFFICIENT_DATA',
          'READINESS_STATE_TRAINING',
          'READINESS_STATE_NO_VALID_SCRIPT',
        ],
        { description: 'The readiness state of custom bidding model.', default: undefined },
      ),
    ),
    suspensionState: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'SUSPENSION_STATE_UNSPECIFIED',
          'SUSPENSION_STATE_ENABLED',
          'SUSPENSION_STATE_DORMANT',
          'SUSPENSION_STATE_SUSPENDED',
        ],
        {
          description: 'Output only. The suspension state of custom bidding model.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
  },
  {
    description: 'The details of a custom bidding algorithm model for a single shared advertiser.',
  },
)

export const CustomBiddingAlgorithmSchema = t.Object(
  {
    advertiserId: t.Optional(
      t.String({
        description:
          'Immutable. The unique ID of the advertiser that owns the custom bidding algorithm.',
      }),
    ),
    customBiddingAlgorithmId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The unique ID of the custom bidding algorithm. Assigned by the system.',
        readOnly: true,
      }),
    ),
    customBiddingAlgorithmType: t.Optional(
      t.UnionEnum(
        [
          'CUSTOM_BIDDING_ALGORITHM_TYPE_UNSPECIFIED',
          'SCRIPT_BASED',
          'ADS_DATA_HUB_BASED',
          'GOAL_BUILDER_BASED',
        ],
        {
          description: 'Required. Immutable. The type of custom bidding algorithm.',
          default: undefined,
        },
      ),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'Required. The display name of the custom bidding algorithm. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      }),
    ),
    entityStatus: t.Optional(
      t.UnionEnum(
        [
          'ENTITY_STATUS_UNSPECIFIED',
          'ENTITY_STATUS_ACTIVE',
          'ENTITY_STATUS_ARCHIVED',
          'ENTITY_STATUS_DRAFT',
          'ENTITY_STATUS_PAUSED',
          'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
        ],
        {
          description:
            'Controls whether or not the custom bidding algorithm can be used as a bidding strategy. Accepted values are: * `ENTITY_STATUS_ACTIVE` * `ENTITY_STATUS_ARCHIVED`',
          default: undefined,
        },
      ),
    ),
    modelDetails: t.ReadonlyOptional(
      t.Array(CustomBiddingModelDetailsSchema, {
        description:
          'Output only. The details of custom bidding models for each advertiser who has access. This field may only include the details of the queried advertiser if the algorithm [`owner`](/display-video/api/reference/rest/v1/customBiddingAlgorithms#CustomBiddingAlgorithm.FIELDS.oneof_owner) is a partner and is being retrieved using an advertiser [`accessor`](/display-video/api/reference/rest/v1/customBiddingAlgorithms/list#body.QUERY_PARAMETERS.oneof_accessor).',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The resource name of the custom bidding algorithm.',
        readOnly: true,
      }),
    ),
    partnerId: t.Optional(
      t.String({
        description:
          'Immutable. The unique ID of the partner that owns the custom bidding algorithm.',
      }),
    ),
    sharedAdvertiserIds: t.Optional(
      t.Array(t.String(), {
        description:
          'The IDs of the advertisers who have access to this algorithm. If advertiser_id is set, this field will only consist of that value. This field will not be set if the algorithm [`owner`](/display-video/api/reference/rest/v1/customBiddingAlgorithms#CustomBiddingAlgorithm.FIELDS.oneof_owner) is a partner and is being retrieved using an advertiser [`accessor`](/display-video/api/reference/rest/v1/customBiddingAlgorithms/list#body.QUERY_PARAMETERS.oneof_accessor).',
      }),
    ),
  },
  { description: 'A single custom bidding algorithm.' },
)

export const ScriptErrorSchema = t.Object(
  {
    column: t.Optional(
      t.String({ description: 'The column number in the script where the error was thrown.' }),
    ),
    errorCode: t.Optional(
      t.UnionEnum(
        ['ERROR_CODE_UNSPECIFIED', 'SYNTAX_ERROR', 'DEPRECATED_SYNTAX', 'INTERNAL_ERROR'],
        { description: 'The type of error.', default: undefined },
      ),
    ),
    errorMessage: t.Optional(t.String({ description: 'The detailed error message.' })),
    line: t.Optional(
      t.String({ description: 'The line number in the script where the error was thrown.' }),
    ),
  },
  { description: 'An error message for a custom bidding script.' },
)

export const CustomBiddingScriptRefSchema = t.Object(
  {
    resourceName: t.Optional(
      t.String({
        description:
          'A resource name to be used in media.download to Download the script files. Or media.upload to Upload the script files. Resource names have the format `customBiddingAlgorithms/{custom_bidding_algorithm_id}/scriptRef/{ref_id}`.',
      }),
    ),
  },
  { description: 'The reference to the uploaded custom bidding script file.' },
)

export const CustomBiddingScriptSchema = t.Object(
  {
    active: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Whether the script is currently being used for scoring by the parent algorithm.',
        readOnly: true,
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time when the script was created.',
        readOnly: true,
      }),
    ),
    customBiddingAlgorithmId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The unique ID of the custom bidding algorithm the script belongs to.',
        readOnly: true,
      }),
    ),
    customBiddingScriptId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The unique ID of the custom bidding script.',
        readOnly: true,
      }),
    ),
    errors: t.ReadonlyOptional(
      t.Array(ScriptErrorSchema, {
        description:
          'Output only. Error details of a rejected custom bidding script. This field will only be populated when Script.state is REJECTED.',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The resource name of the custom bidding script.',
        readOnly: true,
      }),
    ),
    script: t.Optional(CustomBiddingScriptRefSchema),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'ACCEPTED', 'REJECTED', 'PENDING'], {
        description: 'Output only. The state of the custom bidding script.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { description: 'A single custom bidding script.' },
)

export const CustomLabelSchema = t.Object(
  {
    key: t.Optional(
      t.UnionEnum(
        [
          'CUSTOM_LABEL_KEY_UNSPECIFIED',
          'CUSTOM_LABEL_KEY_0',
          'CUSTOM_LABEL_KEY_1',
          'CUSTOM_LABEL_KEY_2',
          'CUSTOM_LABEL_KEY_3',
          'CUSTOM_LABEL_KEY_4',
        ],
        { description: 'The key of the label.', default: undefined },
      ),
    ),
    value: t.Optional(t.String({ description: 'The value of the label.' })),
  },
  { description: 'The key and value of a custom label.' },
)

export const CustomListSchema = t.Object(
  {
    customListId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The unique ID of the custom list. Assigned by the system.',
        readOnly: true,
      }),
    ),
    displayName: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The display name of the custom list. .',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The resource name of the custom list.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Describes a custom list entity, such as a custom affinity or custom intent audience list.',
  },
)

export const DeactivateManualTriggerRequestSchema = t.Object(
  {},
  { description: 'Request message for ManualTriggerService.DeactivateManualTrigger.' },
)

export const DeviceMakeModelTargetingOptionDetailsSchema = t.Object(
  {
    displayName: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The display name of the device make and model.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Represents a targetable device make and model. This will be populated in the device_make_model_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_DEVICE_MAKE_MODEL`.',
  },
)

export const DeviceTypeTargetingOptionDetailsSchema = t.Object(
  {
    deviceType: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'DEVICE_TYPE_UNSPECIFIED',
          'DEVICE_TYPE_COMPUTER',
          'DEVICE_TYPE_CONNECTED_TV',
          'DEVICE_TYPE_SMART_PHONE',
          'DEVICE_TYPE_TABLET',
        ],
        {
          description: 'Output only. The device type that is used to be targeted.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Represents a targetable device type. This will be populated in the device_type_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_DEVICE_TYPE`.',
  },
)

export const DigitalContentLabelTargetingOptionDetailsSchema = t.Object(
  {
    contentRatingTier: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'CONTENT_RATING_TIER_UNSPECIFIED',
          'CONTENT_RATING_TIER_UNRATED',
          'CONTENT_RATING_TIER_GENERAL',
          'CONTENT_RATING_TIER_PARENTAL_GUIDANCE',
          'CONTENT_RATING_TIER_TEENS',
          'CONTENT_RATING_TIER_MATURE',
          'CONTENT_RATING_TIER_FAMILIES',
        ],
        {
          description: 'Output only. An enum for the content label brand safety tiers.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Represents a targetable digital content label rating tier. This will be populated in the digital_content_label_details field of the TargetingOption when targeting_type is `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION`.',
  },
)

export const DisplayVideoSourceAdSchema = t.Object(
  { creativeId: t.Optional(t.String({ description: 'The ID of the source creative.' })) },
  { description: 'The ad sourced from a DV360 creative.' },
)

export const DuplicateLineItemRequestSchema = t.Object(
  {
    targetDisplayName: t.Optional(
      t.String({
        description:
          'The display name of the new line item. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      }),
    ),
  },
  { description: 'Request message for LineItemService.DuplicateLineItem.' },
)

export const DuplicateLineItemResponseSchema = t.Object({
  duplicateLineItemId: t.Optional(t.String({ description: 'The ID of the created line item.' })),
})

export const MobileDeviceIdListSchema = t.Object(
  {
    mobileDeviceIds: t.Optional(
      t.Array(t.String(), {
        description:
          "A list of mobile device IDs defining Customer Match audience members. The size of mobile_device_ids mustn't be greater than 500,000.",
      }),
    ),
  },
  {
    description:
      'Wrapper message for a list of mobile device IDs defining Customer Match audience members.',
  },
)

export const EditCustomerMatchMembersRequestSchema = t.Object(
  {
    addedContactInfoList: t.Optional(ContactInfoListSchema),
    addedMobileDeviceIdList: t.Optional(MobileDeviceIdListSchema),
    advertiserId: t.Optional(
      t.String({
        description:
          'Required. The ID of the owner advertiser of the updated Customer Match FirstAndThirdPartyAudience.',
      }),
    ),
  },
  {
    description: 'Request message for FirstAndThirdPartyAudienceService.EditCustomerMatchMembers.',
  },
)

export const EditCustomerMatchMembersResponseSchema = t.Object(
  {
    firstAndThirdPartyAudienceId: t.Optional(
      t.String({
        description: 'Required. The ID of the updated Customer Match FirstAndThirdPartyAudience.',
      }),
    ),
  },
  { description: 'The response of FirstAndThirdPartyAudienceService.EditCustomerMatchMembers.' },
)

export const EditGuaranteedOrderReadAccessorsRequestSchema = t.Object(
  {
    addedAdvertisers: t.Optional(
      t.Array(t.String(), {
        description: 'The advertisers to add as read accessors to the guaranteed order.',
      }),
    ),
    partnerId: t.Optional(
      t.String({ description: 'Required. The partner context in which the change is being made.' }),
    ),
    readAccessInherited: t.Optional(
      t.Boolean({
        description:
          'Whether to give all advertisers of the read/write accessor partner read access to the guaranteed order. Only applicable if read_write_partner_id is set in the guaranteed order.',
      }),
    ),
    removedAdvertisers: t.Optional(
      t.Array(t.String(), {
        description: 'The advertisers to remove as read accessors to the guaranteed order.',
      }),
    ),
  },
  { description: 'Request message for GuaranteedOrderService.EditGuaranteedOrderReadAccessors.' },
)

export const EditGuaranteedOrderReadAccessorsResponseSchema = t.Object({
  readAccessInherited: t.Optional(
    t.Boolean({
      description:
        'Whether all advertisers of read_write_partner_id have read access to the guaranteed order.',
    }),
  ),
  readAdvertiserIds: t.Optional(
    t.Array(t.String(), {
      description: 'The IDs of advertisers with read access to the guaranteed order.',
    }),
  ),
})

export const EditInventorySourceReadWriteAccessorsRequestAdvertisersUpdateSchema = t.Object(
  {
    addedAdvertisers: t.Optional(t.Array(t.String(), { description: 'The advertisers to add.' })),
    removedAdvertisers: t.Optional(
      t.Array(t.String(), { description: 'The advertisers to remove.' }),
    ),
  },
  {
    description:
      'Update to the list of advertisers with read/write access to the inventory source.',
  },
)

export const EditInventorySourceReadWriteAccessorsRequestSchema = t.Object(
  {
    advertisersUpdate: t.Optional(
      EditInventorySourceReadWriteAccessorsRequestAdvertisersUpdateSchema,
    ),
    assignPartner: t.Optional(
      t.Boolean({
        description:
          'Set the partner context as read/write accessor of the inventory source. This will remove all other current read/write advertiser accessors.',
      }),
    ),
    partnerId: t.Optional(
      t.String({
        description: 'Required. The partner context by which the accessors change is being made.',
      }),
    ),
  },
  {
    description:
      'Request message for InventorySourceService.EditInventorySourceReadWriteAccessors.',
  },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const EnvironmentTargetingOptionDetailsSchema = t.Object(
  {
    environment: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'ENVIRONMENT_UNSPECIFIED',
          'ENVIRONMENT_WEB_OPTIMIZED',
          'ENVIRONMENT_WEB_NOT_OPTIMIZED',
          'ENVIRONMENT_APP',
        ],
        {
          description: 'Output only. The serving environment.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Represents a targetable environment. This will be populated in the environment_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_ENVIRONMENT`.',
  },
)

export const ExchangeConfigEnabledExchangeSchema = t.Object(
  {
    exchange: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The enabled exchange.', default: undefined },
      ),
    ),
    googleAdManagerAgencyId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Agency ID of Google Ad Manager. The field is only relevant when Google Ad Manager is the enabled exchange.',
        readOnly: true,
      }),
    ),
    googleAdManagerBuyerNetworkId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Network ID of Google Ad Manager. The field is only relevant when Google Ad Manager is the enabled exchange.',
        readOnly: true,
      }),
    ),
    seatId: t.ReadonlyOptional(
      t.String({ description: 'Output only. Seat ID of the enabled exchange.', readOnly: true }),
    ),
  },
  { description: 'An enabled exchange in the partner.' },
)

export const ExchangeConfigSchema = t.Object(
  {
    enabledExchanges: t.Optional(
      t.Array(ExchangeConfigEnabledExchangeSchema, {
        description:
          'All enabled exchanges in the partner. Duplicate enabled exchanges will be ignored.',
      }),
    ),
  },
  { description: 'Settings that control which exchanges are enabled for a partner.' },
)

export const ExchangeTargetingOptionDetailsSchema = t.Object(
  {
    exchange: t.ReadonlyOptional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Output only. The type of exchange.', readOnly: true, default: undefined },
      ),
    ),
  },
  {
    description:
      'Represents a targetable exchange. This will be populated in the exchange_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_EXCHANGE`.',
  },
)

export const FirstAndThirdPartyAudienceSchema = t.Object(
  {
    activeDisplayAudienceSize: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The estimated audience size for the Display network in the past month. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only returned in GET request.',
        readOnly: true,
      }),
    ),
    appId: t.Optional(
      t.String({
        description:
          'The app_id matches with the type of the mobile_device_ids being uploaded. Only applicable to audience_type `CUSTOMER_MATCH_DEVICE_ID`',
      }),
    ),
    audienceSource: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'AUDIENCE_SOURCE_UNSPECIFIED',
          'DISPLAY_VIDEO_360',
          'CAMPAIGN_MANAGER',
          'AD_MANAGER',
          'SEARCH_ADS_360',
          'YOUTUBE',
          'ADS_DATA_HUB',
        ],
        {
          description: 'Output only. The source of the audience.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    audienceType: t.Optional(
      t.UnionEnum(
        [
          'AUDIENCE_TYPE_UNSPECIFIED',
          'CUSTOMER_MATCH_CONTACT_INFO',
          'CUSTOMER_MATCH_DEVICE_ID',
          'CUSTOMER_MATCH_USER_ID',
          'ACTIVITY_BASED',
          'FREQUENCY_CAP',
          'TAG_BASED',
          'YOUTUBE_USERS',
          'LICENSED',
        ],
        { description: 'The type of the audience.', default: undefined },
      ),
    ),
    contactInfoList: t.Optional(ContactInfoListSchema),
    description: t.Optional(
      t.String({
        description:
          'The user-provided description of the audience. Only applicable to first party audiences.',
      }),
    ),
    displayAudienceSize: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The estimated audience size for the Display network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only returned in GET request.',
        readOnly: true,
      }),
    ),
    displayDesktopAudienceSize: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The estimated desktop audience size in Display network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
        readOnly: true,
      }),
    ),
    displayMobileAppAudienceSize: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The estimated mobile app audience size in Display network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
        readOnly: true,
      }),
    ),
    displayMobileWebAudienceSize: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The estimated mobile web audience size in Display network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
        readOnly: true,
      }),
    ),
    displayName: t.Optional(
      t.String({ description: 'The display name of the first and third party audience.' }),
    ),
    firstAndThirdPartyAudienceId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The unique ID of the first and third party audience. Assigned by the system.',
        readOnly: true,
      }),
    ),
    firstAndThirdPartyAudienceType: t.Optional(
      t.UnionEnum(
        [
          'FIRST_AND_THIRD_PARTY_AUDIENCE_TYPE_UNSPECIFIED',
          'FIRST_AND_THIRD_PARTY_AUDIENCE_TYPE_FIRST_PARTY',
          'FIRST_AND_THIRD_PARTY_AUDIENCE_TYPE_THIRD_PARTY',
        ],
        {
          description: 'Whether the audience is a first or third party audience.',
          default: undefined,
        },
      ),
    ),
    gmailAudienceSize: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The estimated audience size for Gmail network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
        readOnly: true,
      }),
    ),
    membershipDurationDays: t.Optional(
      t.String({
        description:
          'The duration in days that an entry remains in the audience after the qualifying event. If the audience has no expiration, set the value of this field to 10000. Otherwise, the set value must be greater than 0 and less than or equal to 540. Only applicable to first party audiences. This field is required if one of the following audience_type is used: * `CUSTOMER_MATCH_CONTACT_INFO` * `CUSTOMER_MATCH_DEVICE_ID`',
      }),
    ),
    mobileDeviceIdList: t.Optional(MobileDeviceIdListSchema),
    name: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The resource name of the first and third party audience.',
        readOnly: true,
      }),
    ),
    youtubeAudienceSize: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The estimated audience size for YouTube network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Describes a first or third party audience list used for targeting. First party audiences are created via usage of client data. Third party audiences are provided by Third Party data providers and can only be licensed to customers.',
  },
)

export const LookbackWindowSchema = t.Object(
  {
    clickDays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Lookback window, in days, from the last time a given user clicked on one of your ads.',
      }),
    ),
    impressionDays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Lookback window, in days, from the last time a given user viewed one of your ads.',
      }),
    ),
  },
  {
    description:
      'Specifies how many days into the past to look when determining whether to record a conversion.',
  },
)

export const FloodlightGroupSchema = t.Object(
  {
    activeViewConfig: t.Optional(ActiveViewVideoViewabilityMetricConfigSchema),
    customVariables: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'User-defined custom variables owned by the Floodlight group. Use custom Floodlight variables to create reporting data that is tailored to your unique business needs. Custom Floodlight variables use the keys `U1=`, `U2=`, and so on, and can take any values that you choose to pass to them. You can use them to track virtually any type of data that you collect about your customers, such as the genre of movie that a customer purchases, the country to which the item is shipped, and so on. Custom Floodlight variables may not be used to pass any data that could be used or recognized as personally identifiable information (PII). Example: `custom_variables { fields { "U1": value { number_value: 123.4 }, "U2": value { string_value: "MyVariable2" }, "U3": value { string_value: "MyVariable3" } } }` Acceptable values for keys are "U1" through "U100", inclusive. String values must be less than 64 characters long, and cannot contain the following characters: `"<>`.',
      }),
    ),
    displayName: t.Optional(
      t.String({ description: 'Required. The display name of the Floodlight group.' }),
    ),
    floodlightGroupId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The unique ID of the Floodlight group. Assigned by the system.',
        readOnly: true,
      }),
    ),
    lookbackWindow: t.Optional(LookbackWindowSchema),
    name: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The resource name of the Floodlight group.',
        readOnly: true,
      }),
    ),
    webTagType: t.Optional(
      t.UnionEnum(
        [
          'WEB_TAG_TYPE_UNSPECIFIED',
          'WEB_TAG_TYPE_NONE',
          'WEB_TAG_TYPE_IMAGE',
          'WEB_TAG_TYPE_DYNAMIC',
        ],
        {
          description: 'Required. The web tag type enabled for the Floodlight group.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'A single Floodlight group.' },
)

export const GenderTargetingOptionDetailsSchema = t.Object(
  {
    gender: t.ReadonlyOptional(
      t.UnionEnum(['GENDER_UNSPECIFIED', 'GENDER_MALE', 'GENDER_FEMALE', 'GENDER_UNKNOWN'], {
        description: 'Output only. The gender of an audience.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Represents a targetable gender. This will be populated in the gender_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_GENDER`.',
  },
)

export const GenerateDefaultLineItemRequestSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description:
          'Required. The display name of the line item. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      }),
    ),
    insertionOrderId: t.Optional(
      t.String({
        description:
          'Required. The unique ID of the insertion order that the line item belongs to.',
      }),
    ),
    lineItemType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Required. The type of the line item.', default: undefined },
      ),
    ),
    mobileApp: t.Optional(MobileAppSchema),
  },
  { description: 'Request message for LineItemService.GenerateDefaultLineItem.' },
)

export const GeoRegionSearchTermsSchema = t.Object(
  {
    geoRegionQuery: t.Optional(
      t.String({
        description:
          'The search query for the desired geo region. The query can be a prefix, e.g. "New Yor", "Seattle", "USA", etc.',
      }),
    ),
  },
  { description: 'Search terms for geo region targeting options.' },
)

export const GeoRegionTargetingOptionDetailsSchema = t.Object(
  {
    displayName: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The display name of the geographic region (e.g., "Ontario, Canada").',
        readOnly: true,
      }),
    ),
    geoRegionType: t.ReadonlyOptional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'Output only. The type of geographic region targeting.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Represents a targetable geographic region. This will be populated in the geo_region_details field when targeting_type is `TARGETING_TYPE_GEO_REGION`.',
  },
)

export const GoogleAudienceSchema = t.Object(
  {
    displayName: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The display name of the Google audience. .',
        readOnly: true,
      }),
    ),
    googleAudienceId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The unique ID of the Google audience. Assigned by the system.',
        readOnly: true,
      }),
    ),
    googleAudienceType: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'GOOGLE_AUDIENCE_TYPE_UNSPECIFIED',
          'GOOGLE_AUDIENCE_TYPE_AFFINITY',
          'GOOGLE_AUDIENCE_TYPE_IN_MARKET',
          'GOOGLE_AUDIENCE_TYPE_INSTALLED_APPS',
          'GOOGLE_AUDIENCE_TYPE_NEW_MOBILE_DEVICES',
          'GOOGLE_AUDIENCE_TYPE_LIFE_EVENT',
          'GOOGLE_AUDIENCE_TYPE_EXTENDED_DEMOGRAPHIC',
        ],
        {
          description: 'Output only. The type of Google audience. .',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The resource name of the google audience.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Describes a Google audience resource. Includes Google audience lists.' },
)

export const GoogleBytestreamMediaSchema = t.Object(
  { resourceName: t.Optional(t.String({ description: 'Name of the media resource.' })) },
  { description: 'Media resource.' },
)

export const GuaranteedOrderStatusSchema = t.Object(
  {
    configStatus: t.ReadonlyOptional(
      t.UnionEnum(['GUARANTEED_ORDER_CONFIG_STATUS_UNSPECIFIED', 'PENDING', 'COMPLETED'], {
        description:
          'Output only. The configuration status of the guaranteed order. Acceptable values are `PENDING` and `COMPLETED`. A guaranteed order must be configured (fill in the required fields, choose creatives, and select a default campaign) before it can serve. Currently the configuration action can only be performed via UI.',
        readOnly: true,
        default: undefined,
      }),
    ),
    entityPauseReason: t.Optional(
      t.String({
        description:
          'The user-provided reason for pausing this guaranteed order. Must be UTF-8 encoded with a maximum length of 100 bytes. Only applicable when entity_status is set to `ENTITY_STATUS_PAUSED`.',
      }),
    ),
    entityStatus: t.Optional(
      t.UnionEnum(
        [
          'ENTITY_STATUS_UNSPECIFIED',
          'ENTITY_STATUS_ACTIVE',
          'ENTITY_STATUS_ARCHIVED',
          'ENTITY_STATUS_DRAFT',
          'ENTITY_STATUS_PAUSED',
          'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
        ],
        {
          description:
            'Whether or not the guaranteed order is servable. Acceptable values are `ENTITY_STATUS_ACTIVE`, `ENTITY_STATUS_ARCHIVED`, and `ENTITY_STATUS_PAUSED`. Default value is `ENTITY_STATUS_ACTIVE`.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'The status settings of the guaranteed order.' },
)

export const GuaranteedOrderSchema = t.Object(
  {
    defaultAdvertiserId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The ID of default advertiser of the guaranteed order. The default advertiser is either the read_write_advertiser_id or, if that is not set, the first advertiser listed in read_advertiser_ids. Otherwise, there is no default advertiser.',
        readOnly: true,
      }),
    ),
    defaultCampaignId: t.Optional(
      t.String({
        description:
          'The ID of the default campaign that is assigned to the guaranteed order. The default campaign must belong to the default advertiser.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'Required. The display name of the guaranteed order. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      }),
    ),
    exchange: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'Required. Immutable. The exchange where the guaranteed order originated.',
          default: undefined,
        },
      ),
    ),
    guaranteedOrderId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The unique identifier of the guaranteed order. The guaranteed order IDs have the format `{exchange}-{legacy_guaranteed_order_id}`.',
        readOnly: true,
      }),
    ),
    legacyGuaranteedOrderId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The legacy ID of the guaranteed order. Assigned by the original exchange. The legacy ID is unique within one exchange, but is not guaranteed to be unique across all guaranteed orders. This ID is used in SDF and UI.',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The resource name of the guaranteed order.',
        readOnly: true,
      }),
    ),
    publisherName: t.Optional(
      t.String({
        description:
          'Required. The publisher name of the guaranteed order. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      }),
    ),
    readAccessInherited: t.Optional(
      t.Boolean({
        description:
          'Whether all advertisers of read_write_partner_id have read access to the guaranteed order. Only applicable if read_write_partner_id is set. If True, overrides read_advertiser_ids.',
      }),
    ),
    readAdvertiserIds: t.Optional(
      t.Array(t.String(), {
        description:
          'The IDs of advertisers with read access to the guaranteed order. This field must not include the advertiser assigned to read_write_advertiser_id if it is set. All advertisers in this field must belong to read_write_partner_id or the same partner as read_write_advertiser_id.',
      }),
    ),
    readWriteAdvertiserId: t.Optional(
      t.String({
        description:
          'The advertiser with read/write access to the guaranteed order. This is also the default advertiser of the guaranteed order.',
      }),
    ),
    readWritePartnerId: t.Optional(
      t.String({ description: 'The partner with read/write access to the guaranteed order.' }),
    ),
    status: t.Optional(GuaranteedOrderStatusSchema),
    updateTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The timestamp when the guaranteed order was last updated. Assigned by the system.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'A guaranteed order. Guaranteed orders are parent entity of guaranteed inventory sources. When creating a guaranteed inventory source, a guaranteed order ID must be assigned to the inventory source.',
  },
)

export const HouseholdIncomeTargetingOptionDetailsSchema = t.Object(
  {
    householdIncome: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'HOUSEHOLD_INCOME_UNSPECIFIED',
          'HOUSEHOLD_INCOME_UNKNOWN',
          'HOUSEHOLD_INCOME_LOWER_50_PERCENT',
          'HOUSEHOLD_INCOME_TOP_41_TO_50_PERCENT',
          'HOUSEHOLD_INCOME_TOP_31_TO_40_PERCENT',
          'HOUSEHOLD_INCOME_TOP_21_TO_30_PERCENT',
          'HOUSEHOLD_INCOME_TOP_11_TO_20_PERCENT',
          'HOUSEHOLD_INCOME_TOP_10_PERCENT',
        ],
        {
          description: 'Output only. The household income of an audience.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Represents a targetable household income. This will be populated in the household_income_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_HOUSEHOLD_INCOME`.',
  },
)

export const InStreamAdSchema = t.Object(
  {
    commonInStreamAttribute: t.Optional(CommonInStreamAttributeSchema),
    customParameters: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'The custom parameters to pass custom values to tracking URL template.',
      }),
    ),
  },
  { description: 'Details for an in-stream ad.' },
)

export const InsertionOrderBudgetSegmentSchema = t.Object(
  {
    budgetAmountMicros: t.Optional(
      t.String({
        description:
          'Required. The budget amount the insertion order will spend for the given date_range. The amount is in micros. Must be greater than 0. For example, 500000000 represents 500 standard units of the currency.',
      }),
    ),
    campaignBudgetId: t.Optional(
      t.String({
        description:
          'The budget_id of the campaign budget that this insertion order budget segment is a part of.',
      }),
    ),
    dateRange: t.Optional(DateRangeSchema),
    description: t.Optional(
      t.String({
        description:
          'The budget segment description. It can be used to enter Purchase Order information for each budget segment and have that information printed on the invoices. Must be UTF-8 encoded.',
      }),
    ),
  },
  { description: 'Settings that control the budget of a single budget segment.' },
)

export const InsertionOrderBudgetSchema = t.Object(
  {
    automationType: t.Optional(
      t.UnionEnum(
        [
          'INSERTION_ORDER_AUTOMATION_TYPE_UNSPECIFIED',
          'INSERTION_ORDER_AUTOMATION_TYPE_BUDGET',
          'INSERTION_ORDER_AUTOMATION_TYPE_NONE',
          'INSERTION_ORDER_AUTOMATION_TYPE_BID_BUDGET',
        ],
        {
          description:
            'The type of automation used to manage bid and budget for the insertion order. If this field is unspecified in creation, the value defaults to `INSERTION_ORDER_AUTOMATION_TYPE_NONE`.',
          default: undefined,
        },
      ),
    ),
    budgetSegments: t.Optional(
      t.Array(InsertionOrderBudgetSegmentSchema, {
        description:
          'Required. The list of budget segments. Use a budget segment to specify a specific budget for a given period of time an insertion order is running.',
      }),
    ),
    budgetUnit: t.Optional(
      t.UnionEnum(['BUDGET_UNIT_UNSPECIFIED', 'BUDGET_UNIT_CURRENCY', 'BUDGET_UNIT_IMPRESSIONS'], {
        description:
          'Required. Immutable. The budget unit specifies whether the budget is currency based or impression based.',
        default: undefined,
      }),
    ),
  },
  { description: 'Settings that control how insertion order budget is allocated.' },
)

export const InsertionOrderSchema = t.Object(
  {
    advertiserId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The unique ID of the advertiser the insertion order belongs to.',
        readOnly: true,
      }),
    ),
    bidStrategy: t.Optional(BiddingStrategySchema),
    billableOutcome: t.Optional(
      t.UnionEnum(
        [
          'BILLABLE_OUTCOME_UNSPECIFIED',
          'BILLABLE_OUTCOME_PAY_PER_IMPRESSION',
          'BILLABLE_OUTCOME_PAY_PER_CLICK',
          'BILLABLE_OUTCOME_PAY_PER_VIEWABLE_IMPRESSION',
        ],
        {
          description: 'Immutable. The billable outcome of the insertion order.',
          default: undefined,
        },
      ),
    ),
    budget: t.Optional(InsertionOrderBudgetSchema),
    campaignId: t.Optional(
      t.String({
        description:
          'Required. Immutable. The unique ID of the campaign that the insertion order belongs to.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'Required. The display name of the insertion order. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      }),
    ),
    entityStatus: t.Optional(
      t.UnionEnum(
        [
          'ENTITY_STATUS_UNSPECIFIED',
          'ENTITY_STATUS_ACTIVE',
          'ENTITY_STATUS_ARCHIVED',
          'ENTITY_STATUS_DRAFT',
          'ENTITY_STATUS_PAUSED',
          'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
        ],
        {
          description:
            'Required. Controls whether or not the insertion order can spend its budget and bid on inventory. * For CreateInsertionOrder method, only `ENTITY_STATUS_DRAFT` is allowed. To activate an insertion order, use UpdateInsertionOrder method and update the status to `ENTITY_STATUS_ACTIVE` after creation. * An insertion order cannot be changed back to `ENTITY_STATUS_DRAFT` status from any other status. * An insertion order cannot be set to `ENTITY_STATUS_ACTIVE` if its parent campaign is not active.',
          default: undefined,
        },
      ),
    ),
    frequencyCap: t.Optional(FrequencyCapSchema),
    insertionOrderId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The unique ID of the insertion order. Assigned by the system.',
        readOnly: true,
      }),
    ),
    insertionOrderType: t.Optional(
      t.UnionEnum(['INSERTION_ORDER_TYPE_UNSPECIFIED', 'RTB', 'OVER_THE_TOP'], {
        description:
          'The type of insertion order. If this field is unspecified in creation, the value defaults to `RTB`.',
        default: undefined,
      }),
    ),
    integrationDetails: t.Optional(IntegrationDetailsSchema),
    name: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The resource name of the insertion order.',
        readOnly: true,
      }),
    ),
    pacing: t.Optional(PacingSchema),
    partnerCosts: t.Optional(
      t.Array(PartnerCostSchema, {
        description:
          'The partner costs associated with the insertion order. If absent or empty in CreateInsertionOrder method, the newly created insertion order will inherit partner costs from the partner settings.',
      }),
    ),
    performanceGoal: t.Optional(PerformanceGoalSchema),
    reservationType: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'RESERVATION_TYPE_UNSPECIFIED',
          'RESERVATION_TYPE_NOT_GUARANTEED',
          'RESERVATION_TYPE_PROGRAMMATIC_GUARANTEED',
          'RESERVATION_TYPE_TAG_GUARANTEED',
          'RESERVATION_TYPE_PETRA_VIRAL',
          'RESERVATION_TYPE_INSTANT_RESERVE',
        ],
        {
          description: 'Output only. The reservation type of the insertion order.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The timestamp when the insertion order was last updated. Assigned by the system.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A single insertion order.' },
)

export const MoneySchema = t.Object(
  {
    currencyCode: t.Optional(
      t.String({ description: 'The three-letter currency code defined in ISO 4217.' }),
    ),
    nanos: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
      }),
    ),
    units: t.Optional(
      t.String({
        description:
          'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
      }),
    ),
  },
  { description: 'Represents an amount of money with its currency type.' },
)

export const RateDetailsSchema = t.Object(
  {
    inventorySourceRateType: t.Optional(
      t.UnionEnum(
        [
          'INVENTORY_SOURCE_RATE_TYPE_UNSPECIFIED',
          'INVENTORY_SOURCE_RATE_TYPE_CPM_FIXED',
          'INVENTORY_SOURCE_RATE_TYPE_CPM_FLOOR',
          'INVENTORY_SOURCE_RATE_TYPE_CPD',
          'INVENTORY_SOURCE_RATE_TYPE_FLAT',
        ],
        {
          description:
            'The rate type. Acceptable values are `INVENTORY_SOURCE_RATE_TYPE_CPM_FIXED`, `INVENTORY_SOURCE_RATE_TYPE_CPM_FLOOR`, and `INVENTORY_SOURCE_RATE_TYPE_CPD`.',
          default: undefined,
        },
      ),
    ),
    minimumSpend: t.ReadonlyOptional(MoneySchema),
    rate: t.Optional(MoneySchema),
    unitsPurchased: t.Optional(
      t.String({
        description:
          'Required for guaranteed inventory sources. The number of impressions guaranteed by the seller.',
      }),
    ),
  },
  { description: 'The rate related settings of the inventory source.' },
)

export const InventorySourceAccessorsAdvertiserAccessorsSchema = t.Object(
  {
    advertiserIds: t.Optional(t.Array(t.String(), { description: 'The IDs of the advertisers.' })),
  },
  { description: 'The advertisers with access to the inventory source.' },
)

export const InventorySourceAccessorsPartnerAccessorSchema = t.Object(
  { partnerId: t.Optional(t.String({ description: 'The ID of the partner.' })) },
  { description: 'The partner with access to the inventory source.' },
)

export const InventorySourceAccessorsSchema = t.Object(
  {
    advertisers: t.Optional(InventorySourceAccessorsAdvertiserAccessorsSchema),
    partner: t.Optional(InventorySourceAccessorsPartnerAccessorSchema),
  },
  { description: 'The partner or advertisers with access to the inventory source.' },
)

export const InventorySourceStatusSchema = t.Object(
  {
    configStatus: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'INVENTORY_SOURCE_CONFIG_STATUS_UNSPECIFIED',
          'INVENTORY_SOURCE_CONFIG_STATUS_PENDING',
          'INVENTORY_SOURCE_CONFIG_STATUS_COMPLETED',
        ],
        {
          description:
            'Output only. The configuration status of the inventory source. Only applicable for guaranteed inventory sources. Acceptable values are `INVENTORY_SOURCE_CONFIG_STATUS_PENDING` and `INVENTORY_SOURCE_CONFIG_STATUS_COMPLETED`. An inventory source must be configured (fill in the required fields, choose creatives, and select a default campaign) before it can serve.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    entityPauseReason: t.Optional(
      t.String({
        description:
          'The user-provided reason for pausing this inventory source. Must not exceed 100 characters. Only applicable when entity_status is set to `ENTITY_STATUS_PAUSED`.',
      }),
    ),
    entityStatus: t.Optional(
      t.UnionEnum(
        [
          'ENTITY_STATUS_UNSPECIFIED',
          'ENTITY_STATUS_ACTIVE',
          'ENTITY_STATUS_ARCHIVED',
          'ENTITY_STATUS_DRAFT',
          'ENTITY_STATUS_PAUSED',
          'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
        ],
        {
          description:
            'Whether or not the inventory source is servable. Acceptable values are `ENTITY_STATUS_ACTIVE`, `ENTITY_STATUS_ARCHIVED`, and `ENTITY_STATUS_PAUSED`. Default value is `ENTITY_STATUS_ACTIVE`.',
          default: undefined,
        },
      ),
    ),
    sellerPauseReason: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The seller-provided reason for pausing this inventory source. Only applicable for inventory sources synced directly from the publishers and when seller_status is set to `ENTITY_STATUS_PAUSED`.',
        readOnly: true,
      }),
    ),
    sellerStatus: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'ENTITY_STATUS_UNSPECIFIED',
          'ENTITY_STATUS_ACTIVE',
          'ENTITY_STATUS_ARCHIVED',
          'ENTITY_STATUS_DRAFT',
          'ENTITY_STATUS_PAUSED',
          'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
        ],
        {
          description:
            'Output only. The status set by the seller for the inventory source. Only applicable for inventory sources synced directly from the publishers. Acceptable values are `ENTITY_STATUS_ACTIVE` and `ENTITY_STATUS_PAUSED`.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
  },
  { description: 'The status related settings of the inventory source.' },
)

export const TimeRangeSchema = t.Object(
  {
    endTime: t.Optional(
      t.String({ description: 'Required. The upper bound of a time range, inclusive.' }),
    ),
    startTime: t.Optional(
      t.String({ description: 'Required. The lower bound of a time range, inclusive.' }),
    ),
  },
  { description: 'A time range.' },
)

export const InventorySourceSchema = t.Object(
  {
    commitment: t.Optional(
      t.UnionEnum(
        [
          'INVENTORY_SOURCE_COMMITMENT_UNSPECIFIED',
          'INVENTORY_SOURCE_COMMITMENT_GUARANTEED',
          'INVENTORY_SOURCE_COMMITMENT_NON_GUARANTEED',
        ],
        {
          description: 'Whether the inventory source has a guaranteed or non-guaranteed delivery.',
          default: undefined,
        },
      ),
    ),
    creativeConfigs: t.Optional(
      t.Array(CreativeConfigSchema, {
        description:
          'The creative requirements of the inventory source. Not applicable for auction packages.',
      }),
    ),
    dealId: t.Optional(
      t.String({
        description:
          'The ID in the exchange space that uniquely identifies the inventory source. Must be unique across buyers within each exchange but not necessarily unique across exchanges.',
      }),
    ),
    deliveryMethod: t.Optional(
      t.UnionEnum(
        [
          'INVENTORY_SOURCE_DELIVERY_METHOD_UNSPECIFIED',
          'INVENTORY_SOURCE_DELIVERY_METHOD_PROGRAMMATIC',
          'INVENTORY_SOURCE_DELIVERY_METHOD_TAG',
        ],
        {
          description:
            'The delivery method of the inventory source. * For non-guaranteed inventory sources, the only acceptable value is `INVENTORY_SOURCE_DELIVERY_METHOD_PROGRAMMATIC`. * For guaranteed inventory sources, acceptable values are `INVENTORY_SOURCE_DELIVERY_METHOD_TAG` and `INVENTORY_SOURCE_DELIVERY_METHOD_PROGRAMMATIC`.',
          default: undefined,
        },
      ),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'The display name of the inventory source. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      }),
    ),
    exchange: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The exchange to which the inventory source belongs.', default: undefined },
      ),
    ),
    guaranteedOrderId: t.Optional(
      t.String({
        description:
          'Immutable. The ID of the guaranteed order that this inventory source belongs to. Only applicable when commitment is `INVENTORY_SOURCE_COMMITMENT_GUARANTEED`.',
      }),
    ),
    inventorySourceId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The unique ID of the inventory source. Assigned by the system.',
        readOnly: true,
      }),
    ),
    inventorySourceProductType: t.ReadonlyOptional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Output only. The product type of the inventory source, denoting the way through which it sells inventory.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    inventorySourceType: t.Optional(
      t.UnionEnum(
        [
          'INVENTORY_SOURCE_TYPE_UNSPECIFIED',
          'INVENTORY_SOURCE_TYPE_PRIVATE',
          'INVENTORY_SOURCE_TYPE_AUCTION_PACKAGE',
        ],
        { description: 'Denotes the type of the inventory source.', default: undefined },
      ),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The resource name of the inventory source.',
        readOnly: true,
      }),
    ),
    publisherName: t.Optional(
      t.String({ description: 'The publisher/seller name of the inventory source.' }),
    ),
    rateDetails: t.Optional(RateDetailsSchema),
    readAdvertiserIds: t.ReadonlyOptional(
      t.Array(t.String(), {
        description:
          'Output only. The IDs of advertisers with read-only access to the inventory source.',
        readOnly: true,
      }),
    ),
    readPartnerIds: t.ReadonlyOptional(
      t.Array(t.String(), {
        description:
          'Output only. The IDs of partners with read-only access to the inventory source. All advertisers of partners in this field inherit read-only access to the inventory source.',
        readOnly: true,
      }),
    ),
    readWriteAccessors: t.Optional(InventorySourceAccessorsSchema),
    status: t.Optional(InventorySourceStatusSchema),
    subSitePropertyId: t.Optional(
      t.String({
        description:
          'Immutable. The unique ID of the sub-site property assigned to this inventory source.',
      }),
    ),
    timeRange: t.Optional(TimeRangeSchema),
    updateTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The timestamp when the inventory source was last updated. Assigned by the system.',
        readOnly: true,
      }),
    ),
  },
  { description: 'An inventory source.' },
)

export const InventorySourceGroupSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description:
          'Required. The display name of the inventory source group. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      }),
    ),
    inventorySourceGroupId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The unique ID of the inventory source group. Assigned by the system.',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The resource name of the inventory source group.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A collection of targetable inventory sources.' },
)

export const InvoiceSchema = t.Object(
  {
    budgetInvoiceGroupingId: t.Optional(
      t.String({
        description:
          'The budget grouping ID for this invoice. This field will only be set if the invoice level of the corresponding billing profile was set to "Budget invoice grouping ID".',
      }),
    ),
    budgetSummaries: t.Optional(
      t.Array(BudgetSummarySchema, {
        description:
          'The list of summarized information for each budget associated with this invoice. This field will only be set if the invoice detail level of the corresponding billing profile was set to "Budget level PO".',
      }),
    ),
    correctedInvoiceId: t.Optional(
      t.String({
        description:
          'The ID of the original invoice being adjusted by this invoice, if applicable. May appear on the invoice PDF as `Reference invoice number`. If replaced_invoice_ids is set, this field will be empty.',
      }),
    ),
    currencyCode: t.Optional(
      t.String({ description: 'The currency used in the invoice in ISO 4217 format.' }),
    ),
    displayName: t.Optional(t.String({ description: 'The display name of the invoice.' })),
    dueDate: t.Optional(DateSchema),
    invoiceId: t.Optional(t.String({ description: 'The unique ID of the invoice.' })),
    invoiceType: t.Optional(
      t.UnionEnum(['INVOICE_TYPE_UNSPECIFIED', 'INVOICE_TYPE_CREDIT', 'INVOICE_TYPE_INVOICE'], {
        description: 'The type of invoice document.',
        default: undefined,
      }),
    ),
    issueDate: t.Optional(DateSchema),
    name: t.Optional(t.String({ description: 'The resource name of the invoice.' })),
    nonBudgetMicros: t.Optional(
      t.String({
        description:
          "The total amount of costs or adjustments not tied to a particular budget, in micros of the invoice's currency. For example, if currency_code is `USD`, then 1000000 represents one US dollar.",
      }),
    ),
    paymentsAccountId: t.Optional(
      t.String({
        description:
          'The ID of the payments account the invoice belongs to. Appears on the invoice PDF as `Billing Account Number`.',
      }),
    ),
    paymentsProfileId: t.Optional(
      t.String({
        description:
          'The ID of the payments profile the invoice belongs to. Appears on the invoice PDF as `Billing ID`.',
      }),
    ),
    pdfUrl: t.Optional(
      t.String({
        description:
          'The URL to download a PDF copy of the invoice. This URL is user specific and requires a valid OAuth 2.0 access token to access. The access token must be provided in an `Authorization: Bearer` HTTP header and be authorized for one of the following scopes: * `https://www.googleapis.com/auth/display-video-mediaplanning` * `https://www.googleapis.com/auth/display-video` The URL will be valid for 7 days after retrieval of this invoice object or until this invoice is retrieved again.',
      }),
    ),
    purchaseOrderNumber: t.Optional(
      t.String({ description: 'Purchase order number associated with the invoice.' }),
    ),
    replacedInvoiceIds: t.Optional(
      t.Array(t.String(), {
        description:
          'The ID(s) of any originally issued invoice that is being cancelled by this invoice, if applicable. Multiple invoices may be listed if those invoices are being consolidated into a single invoice. May appear on invoice PDF as `Replaced invoice numbers`. If corrected_invoice_id is set, this field will be empty.',
      }),
    ),
    serviceDateRange: t.Optional(DateRangeSchema),
    subtotalAmountMicros: t.Optional(
      t.String({
        description:
          "The pre-tax subtotal amount, in micros of the invoice's currency. For example, if currency_code is `USD`, then 1000000 represents one US dollar.",
      }),
    ),
    totalAmountMicros: t.Optional(
      t.String({
        description:
          "The invoice total amount, in micros of the invoice's currency. For example, if currency_code is `USD`, then 1000000 represents one US dollar.",
      }),
    ),
    totalTaxAmountMicros: t.Optional(
      t.String({
        description:
          "The sum of all taxes in invoice, in micros of the invoice's currency. For example, if currency_code is `USD`, then 1000000 represents one US dollar.",
      }),
    ),
  },
  { description: 'A single invoice.' },
)

export const LanguageTargetingOptionDetailsSchema = t.Object(
  {
    displayName: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The display name of the language (e.g., "French").',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Represents a targetable language. This will be populated in the language_details field when targeting_type is `TARGETING_TYPE_LANGUAGE`.',
  },
)

export const ListAdvertiserAssignedTargetingOptionsResponseSchema = t.Object(
  {
    assignedTargetingOptions: t.Optional(
      t.Array(AssignedTargetingOptionSchema, {
        description: 'The list of assigned targeting options. This list will be absent if empty.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent ListAdvertiserAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
      }),
    ),
  },
  { description: 'Response message for ListAdvertiserAssignedTargetingOptions.' },
)

export const ListAdvertisersResponseSchema = t.Object({
  advertisers: t.Optional(
    t.Array(AdvertiserSchema, {
      description: 'The list of advertisers. This list will be absent if empty.',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListAdvertisers` method to retrieve the next page of results.',
    }),
  ),
})

export const ListAssignedInventorySourcesResponseSchema = t.Object(
  {
    assignedInventorySources: t.Optional(
      t.Array(AssignedInventorySourceSchema, {
        description: 'The list of assigned inventory sources. This list will be absent if empty.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListAssignedInventorySources` method to retrieve the next page of results.',
      }),
    ),
  },
  {
    description:
      'Response message for AssignedInventorySourceService.ListAssignedInventorySources.',
  },
)

export const ListAssignedLocationsResponseSchema = t.Object(
  {
    assignedLocations: t.Optional(
      t.Array(AssignedLocationSchema, {
        description: 'The list of assigned locations. This list will be absent if empty.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListAssignedLocations` method to retrieve the next page of results.',
      }),
    ),
  },
  { description: 'Response message for AssignedLocationService.ListAssignedLocations.' },
)

export const ListCampaignAssignedTargetingOptionsResponseSchema = t.Object(
  {
    assignedTargetingOptions: t.Optional(
      t.Array(AssignedTargetingOptionSchema, {
        description: 'The list of assigned targeting options. This list will be absent if empty.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent ListCampaignAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
      }),
    ),
  },
  { description: 'Response message for ListCampaignAssignedTargetingOptions.' },
)

export const ListCampaignsResponseSchema = t.Object({
  campaigns: t.Optional(
    t.Array(CampaignSchema, {
      description: 'The list of campaigns. This list will be absent if empty.',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListCampaigns` method to retrieve the next page of results.',
    }),
  ),
})

export const ListChannelsResponseSchema = t.Object({
  channels: t.Optional(
    t.Array(ChannelSchema, {
      description: 'The list of channels. This list will be absent if empty.',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListChannels` method to retrieve the next page of results.',
    }),
  ),
})

export const ListCombinedAudiencesResponseSchema = t.Object({
  combinedAudiences: t.Optional(
    t.Array(CombinedAudienceSchema, {
      description: 'The list of combined audiences. This list will be absent if empty.',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListCombinedAudiences` method to retrieve the next page of results.',
    }),
  ),
})

export const ListCreativesResponseSchema = t.Object({
  creatives: t.Optional(
    t.Array(CreativeSchema, {
      description: 'The list of creatives. This list will be absent if empty.',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListCreativesRequest` method to retrieve the next page of results. If this field is null, it means this is the last page.',
    }),
  ),
})

export const ListCustomBiddingAlgorithmsResponseSchema = t.Object({
  customBiddingAlgorithms: t.Optional(
    t.Array(CustomBiddingAlgorithmSchema, {
      description: 'The list of custom bidding algorithms. This list will be absent if empty.',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListCustomBiddingAlgorithmsRequest` method to retrieve the next page of results. If this field is null, it means this is the last page.',
    }),
  ),
})

export const ListCustomBiddingScriptsResponseSchema = t.Object({
  customBiddingScripts: t.Optional(
    t.Array(CustomBiddingScriptSchema, {
      description: 'The list of custom bidding scripts. This list will be absent if empty.',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListCustomBiddingScriptsRequest` method to retrieve the next page of results. If this field is null, it means this is the last page.',
    }),
  ),
})

export const ListCustomListsResponseSchema = t.Object({
  customLists: t.Optional(
    t.Array(CustomListSchema, {
      description: 'The list of custom lists. This list will be absent if empty.',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListCustomLists` method to retrieve the next page of results.',
    }),
  ),
})

export const ListFirstAndThirdPartyAudiencesResponseSchema = t.Object({
  firstAndThirdPartyAudiences: t.Optional(
    t.Array(FirstAndThirdPartyAudienceSchema, {
      description:
        'The list of first and third party audiences. Audience size properties will not be included. This list will be absent if empty.',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListFirstAndThirdPartyAudiences` method to retrieve the next page of results.',
    }),
  ),
})

export const ListGoogleAudiencesResponseSchema = t.Object({
  googleAudiences: t.Optional(
    t.Array(GoogleAudienceSchema, {
      description: 'The list of Google audiences. This list will be absent if empty.',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListGoogleAudiences` method to retrieve the next page of results.',
    }),
  ),
})

export const ListGuaranteedOrdersResponseSchema = t.Object({
  guaranteedOrders: t.Optional(
    t.Array(GuaranteedOrderSchema, {
      description: 'The list of guaranteed orders. This list will be absent if empty.',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListGuaranteedOrders` method to retrieve the next page of results.',
    }),
  ),
})

export const ListInsertionOrderAssignedTargetingOptionsResponseSchema = t.Object(
  {
    assignedTargetingOptions: t.Optional(
      t.Array(AssignedTargetingOptionSchema, {
        description: 'The list of assigned targeting options. This list will be absent if empty.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent ListInsertionOrderAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
      }),
    ),
  },
  { description: 'Response message for ListInsertionOrderAssignedTargetingOptions.' },
)

export const ListInsertionOrdersResponseSchema = t.Object({
  insertionOrders: t.Optional(
    t.Array(InsertionOrderSchema, {
      description: 'The list of insertion orders. This list will be absent if empty.',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListInsertionOrders` method to retrieve the next page of results.',
    }),
  ),
})

export const ListInventorySourceGroupsResponseSchema = t.Object(
  {
    inventorySourceGroups: t.Optional(
      t.Array(InventorySourceGroupSchema, {
        description: 'The list of inventory source groups. This list will be absent if empty.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListInventorySourceGroups` method to retrieve the next page of results.',
      }),
    ),
  },
  { description: 'Response message for InventorySourceGroupService.ListInventorySourceGroups.' },
)

export const ListInventorySourcesResponseSchema = t.Object({
  inventorySources: t.Optional(
    t.Array(InventorySourceSchema, {
      description: 'The list of inventory sources. This list will be absent if empty.',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListInventorySources` method to retrieve the next page of results.',
    }),
  ),
})

export const ListInvoicesResponseSchema = t.Object({
  invoices: t.Optional(
    t.Array(InvoiceSchema, {
      description: 'The list of invoices. This list will be absent if empty.',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListInvoices` method to retrieve the next page of results. This token will be absent if there are no more invoices to return.',
    }),
  ),
})

export const ListLineItemAssignedTargetingOptionsResponseSchema = t.Object(
  {
    assignedTargetingOptions: t.Optional(
      t.Array(AssignedTargetingOptionSchema, {
        description: 'The list of assigned targeting options. This list will be absent if empty.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent ListLineItemAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
      }),
    ),
  },
  { description: 'Response message for ListLineItemAssignedTargetingOptions.' },
)

export const ListLineItemsResponseSchema = t.Object({
  lineItems: t.Optional(
    t.Array(LineItemSchema, {
      description: 'The list of line items. This list will be absent if empty.',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListLineItems` method to retrieve the next page of results.',
    }),
  ),
})

export const LocationListSchema = t.Object(
  {
    advertiserId: t.Optional(
      t.String({
        description:
          'Required. Immutable. The unique ID of the advertiser the location list belongs to.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'Required. The display name of the location list. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      }),
    ),
    locationListId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The unique ID of the location list. Assigned by the system.',
        readOnly: true,
      }),
    ),
    locationType: t.Optional(
      t.UnionEnum(
        [
          'TARGETING_LOCATION_TYPE_UNSPECIFIED',
          'TARGETING_LOCATION_TYPE_PROXIMITY',
          'TARGETING_LOCATION_TYPE_REGIONAL',
        ],
        {
          description:
            'Required. Immutable. The type of location. All locations in the list will share this type.',
          default: undefined,
        },
      ),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The resource name of the location list.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A list of locations used for targeting.' },
)

export const ListLocationListsResponseSchema = t.Object({
  locationLists: t.Optional(
    t.Array(LocationListSchema, {
      description: 'The list of location lists. This list will be absent if empty.',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListLocationLists` method to retrieve the next page of results.',
    }),
  ),
})

export const ManualTriggerSchema = t.Object(
  {
    activationDurationMinutes: t.Optional(
      t.String({
        description:
          'Required. The maximum duration of each activation in minutes. Must be between 1 and 360 inclusive. After this duration, the trigger will be automatically deactivated.',
      }),
    ),
    advertiserId: t.Optional(
      t.String({
        description:
          'Required. Immutable. The unique ID of the advertiser that the manual trigger belongs to.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'Required. The display name of the manual trigger. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      }),
    ),
    latestActivationTime: t.ReadonlyOptional(
      t.String({
        description: "Output only. The timestamp of the trigger's latest activation.",
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The resource name of the manual trigger.',
        readOnly: true,
      }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'INACTIVE', 'ACTIVE'], {
        description:
          'Output only. The state of the manual trigger. Will be set to the `INACTIVE` state upon creation.',
        readOnly: true,
        default: undefined,
      }),
    ),
    triggerId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The unique ID of the manual trigger.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A single manual trigger in Display & Video 360.' },
)

export const ListManualTriggersResponseSchema = t.Object({
  manualTriggers: t.Optional(
    t.Array(ManualTriggerSchema, {
      description: 'The list of manual triggers. This list will be absent if empty.',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListManualTriggers` method to retrieve the next page of results.',
    }),
  ),
})

export const NegativeKeywordListSchema = t.Object(
  {
    advertiserId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The unique ID of the advertiser the negative keyword list belongs to.',
        readOnly: true,
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'Required. The display name of the negative keyword list. Must be UTF-8 encoded with a maximum size of 255 bytes.',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The resource name of the negative keyword list.',
        readOnly: true,
      }),
    ),
    negativeKeywordListId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The unique ID of the negative keyword list. Assigned by the system.',
        readOnly: true,
      }),
    ),
    targetedLineItemCount: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Number of line items that are directly targeting this negative keyword list.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A list of negative keywords used for targeting.' },
)

export const ListNegativeKeywordListsResponseSchema = t.Object(
  {
    negativeKeywordLists: t.Optional(
      t.Array(NegativeKeywordListSchema, {
        description: 'The list of negative keyword lists. This list will be absent if empty.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListNegativeKeywordLists` method to retrieve the next page of results.',
      }),
    ),
  },
  { description: 'Response message for NegativeKeywordListService.ListNegativeKeywordLists.' },
)

export const ListNegativeKeywordsResponseSchema = t.Object(
  {
    negativeKeywords: t.Optional(
      t.Array(NegativeKeywordSchema, {
        description: 'The list of negative keywords. This list will be absent if empty.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListNegativeKeywords` method to retrieve the next page of results.',
      }),
    ),
  },
  { description: 'Response message for NegativeKeywordService.ListNegativeKeywords.' },
)

export const ListPartnerAssignedTargetingOptionsResponseSchema = t.Object({
  assignedTargetingOptions: t.Optional(
    t.Array(AssignedTargetingOptionSchema, {
      description: 'The list of assigned targeting options. This list will be absent if empty.',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent ListPartnerAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
    }),
  ),
})

export const MeasurementConfigSchema = t.Object(
  {
    dv360ToCmCostReportingEnabled: t.Optional(
      t.Boolean({ description: 'Whether or not to report DV360 cost to CM360.' }),
    ),
    dv360ToCmDataSharingEnabled: t.Optional(
      t.Boolean({
        description: 'Whether or not to include DV360 data in CM360 data transfer reports.',
      }),
    ),
  },
  { description: 'Measurement settings of a partner.' },
)

export const PartnerAdServerConfigSchema = t.Object(
  { measurementConfig: t.Optional(MeasurementConfigSchema) },
  { description: 'Ad server related settings of a partner.' },
)

export const PartnerDataAccessConfigSchema = t.Object(
  { sdfConfig: t.Optional(SdfConfigSchema) },
  { description: 'Settings that control how partner related data may be accessed.' },
)

export const PartnerGeneralConfigSchema = t.Object(
  {
    currencyCode: t.Optional(
      t.String({ description: "Immutable. Partner's currency in ISO 4217 format." }),
    ),
    timeZone: t.Optional(
      t.String({
        description:
          "Immutable. The standard TZ database name of the partner's time zone. For example, `America/New_York`. See more at: https://en.wikipedia.org/wiki/List_of_tz_database_time_zones",
      }),
    ),
  },
  { description: 'General settings of a partner.' },
)

export const PartnerSchema = t.Object(
  {
    adServerConfig: t.Optional(PartnerAdServerConfigSchema),
    dataAccessConfig: t.Optional(PartnerDataAccessConfigSchema),
    displayName: t.Optional(
      t.String({
        description:
          'The display name of the partner. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      }),
    ),
    entityStatus: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'ENTITY_STATUS_UNSPECIFIED',
          'ENTITY_STATUS_ACTIVE',
          'ENTITY_STATUS_ARCHIVED',
          'ENTITY_STATUS_DRAFT',
          'ENTITY_STATUS_PAUSED',
          'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
        ],
        {
          description: 'Output only. The status of the partner.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    exchangeConfig: t.Optional(ExchangeConfigSchema),
    generalConfig: t.Optional(PartnerGeneralConfigSchema),
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. The resource name of the partner.', readOnly: true }),
    ),
    partnerId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The unique ID of the partner. Assigned by the system.',
        readOnly: true,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The timestamp when the partner was last updated. Assigned by the system.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A single partner in Display & Video 360 (DV360).' },
)

export const ListPartnersResponseSchema = t.Object({
  nextPageToken: t.Optional(
    t.String({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListPartners` method to retrieve the next page of results.',
    }),
  ),
  partners: t.Optional(
    t.Array(PartnerSchema, {
      description: 'The list of partners. This list will be absent if empty.',
    }),
  ),
})

export const ListSitesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListSites` method to retrieve the next page of results.',
      }),
    ),
    sites: t.Optional(
      t.Array(SiteSchema, { description: 'The list of sites. This list will be absent if empty.' }),
    ),
  },
  { description: 'Response message for SiteService.ListSites.' },
)

export const NativeContentPositionTargetingOptionDetailsSchema = t.Object(
  {
    contentPosition: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'NATIVE_CONTENT_POSITION_UNSPECIFIED',
          'NATIVE_CONTENT_POSITION_UNKNOWN',
          'NATIVE_CONTENT_POSITION_IN_ARTICLE',
          'NATIVE_CONTENT_POSITION_IN_FEED',
          'NATIVE_CONTENT_POSITION_PERIPHERAL',
          'NATIVE_CONTENT_POSITION_RECOMMENDATION',
        ],
        { description: 'Output only. The content position.', readOnly: true, default: undefined },
      ),
    ),
  },
  {
    description:
      'Represents a targetable native content position. This will be populated in the native_content_position_details field when targeting_type is `TARGETING_TYPE_NATIVE_CONTENT_POSITION`.',
  },
)

export const OmidTargetingOptionDetailsSchema = t.Object(
  {
    omid: t.ReadonlyOptional(
      t.UnionEnum(['OMID_UNSPECIFIED', 'OMID_FOR_MOBILE_DISPLAY_ADS'], {
        description: 'Output only. The type of Open Measurement enabled inventory.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Represents a targetable Open Measurement enabled inventory type. This will be populated in the omid_details field when targeting_type is `TARGETING_TYPE_OMID`.',
  },
)

export const OnScreenPositionTargetingOptionDetailsSchema = t.Object(
  {
    onScreenPosition: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'ON_SCREEN_POSITION_UNSPECIFIED',
          'ON_SCREEN_POSITION_UNKNOWN',
          'ON_SCREEN_POSITION_ABOVE_THE_FOLD',
          'ON_SCREEN_POSITION_BELOW_THE_FOLD',
        ],
        { description: 'Output only. The on screen position.', readOnly: true, default: undefined },
      ),
    ),
  },
  {
    description:
      'Represents a targetable on screen position, which could be used by display and video ads. This will be populated in the on_screen_position_details field when targeting_type is `TARGETING_TYPE_ON_SCREEN_POSITION`.',
  },
)

export const OperatingSystemTargetingOptionDetailsSchema = t.Object(
  {
    displayName: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The display name of the operating system.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Represents a targetable operating system. This will be populated in the operating_system_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_OPERATING_SYSTEM`.',
  },
)

export const ParentalStatusTargetingOptionDetailsSchema = t.Object(
  {
    parentalStatus: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'PARENTAL_STATUS_UNSPECIFIED',
          'PARENTAL_STATUS_PARENT',
          'PARENTAL_STATUS_NOT_A_PARENT',
          'PARENTAL_STATUS_UNKNOWN',
        ],
        {
          description: 'Output only. The parental status of an audience.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Represents a targetable parental status. This will be populated in the parental_status_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_PARENTAL_STATUS`.',
  },
)

export const PoiTargetingOptionDetailsSchema = t.Object(
  {
    displayName: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The display name of a POI(e.g. "Times Square", "Space Needle"), followed by its full address if available.',
        readOnly: true,
      }),
    ),
    latitude: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description: 'Output only. Latitude of the POI rounding to 6th decimal place.',
        readOnly: true,
      }),
    ),
    longitude: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description: 'Output only. Longitude of the POI rounding to 6th decimal place.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Represents a targetable point of interest(POI). This will be populated in the poi_details field when targeting_type is `TARGETING_TYPE_POI`.',
  },
)

export const SensitiveCategoryTargetingOptionDetailsSchema = t.Object(
  {
    sensitiveCategory: t.ReadonlyOptional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'Output only. An enum for the DV360 Sensitive category content classifier.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Represents a targetable sensitive category. This will be populated in the sensitive_category_details field of the TargetingOption when targeting_type is `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION`.',
  },
)

export const SubExchangeTargetingOptionDetailsSchema = t.Object(
  {
    displayName: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The display name of the sub-exchange.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Represents a targetable sub-exchange. This will be populated in the sub_exchange_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_SUB_EXCHANGE`.',
  },
)

export const UserRewardedContentTargetingOptionDetailsSchema = t.Object(
  {
    userRewardedContent: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'USER_REWARDED_CONTENT_UNSPECIFIED',
          'USER_REWARDED_CONTENT_USER_REWARDED',
          'USER_REWARDED_CONTENT_NOT_USER_REWARDED',
        ],
        {
          description: 'Output only. User rewarded content status for video ads.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Represents a targetable user rewarded content status for video ads only. This will be populated in the user_rewarded_content_details field when targeting_type is `TARGETING_TYPE_USER_REWARDED_CONTENT`.',
  },
)

export const VideoPlayerSizeTargetingOptionDetailsSchema = t.Object(
  {
    videoPlayerSize: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'VIDEO_PLAYER_SIZE_UNSPECIFIED',
          'VIDEO_PLAYER_SIZE_SMALL',
          'VIDEO_PLAYER_SIZE_LARGE',
          'VIDEO_PLAYER_SIZE_HD',
          'VIDEO_PLAYER_SIZE_UNKNOWN',
        ],
        { description: 'Output only. The video player size.', readOnly: true, default: undefined },
      ),
    ),
  },
  {
    description:
      'Represents a targetable video player size. This will be populated in the video_player_size_details field when targeting_type is `TARGETING_TYPE_VIDEO_PLAYER_SIZE`.',
  },
)

export const ViewabilityTargetingOptionDetailsSchema = t.Object(
  {
    viewability: t.ReadonlyOptional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'Output only. The predicted viewability percentage.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Represents a targetable viewability. This will be populated in the viewability_details field of a TargetingOption when targeting_type is `TARGETING_TYPE_VIEWABILITY`.',
  },
)

export const TargetingOptionSchema = t.Object(
  {
    ageRangeDetails: t.Optional(AgeRangeTargetingOptionDetailsSchema),
    appCategoryDetails: t.Optional(AppCategoryTargetingOptionDetailsSchema),
    audioContentTypeDetails: t.Optional(AudioContentTypeTargetingOptionDetailsSchema),
    authorizedSellerStatusDetails: t.Optional(AuthorizedSellerStatusTargetingOptionDetailsSchema),
    browserDetails: t.Optional(BrowserTargetingOptionDetailsSchema),
    businessChainDetails: t.Optional(BusinessChainTargetingOptionDetailsSchema),
    carrierAndIspDetails: t.Optional(CarrierAndIspTargetingOptionDetailsSchema),
    categoryDetails: t.Optional(CategoryTargetingOptionDetailsSchema),
    contentDurationDetails: t.Optional(ContentDurationTargetingOptionDetailsSchema),
    contentGenreDetails: t.Optional(ContentGenreTargetingOptionDetailsSchema),
    contentInstreamPositionDetails: t.Optional(ContentInstreamPositionTargetingOptionDetailsSchema),
    contentOutstreamPositionDetails: t.Optional(
      ContentOutstreamPositionTargetingOptionDetailsSchema,
    ),
    contentStreamTypeDetails: t.Optional(ContentStreamTypeTargetingOptionDetailsSchema),
    deviceMakeModelDetails: t.Optional(DeviceMakeModelTargetingOptionDetailsSchema),
    deviceTypeDetails: t.Optional(DeviceTypeTargetingOptionDetailsSchema),
    digitalContentLabelDetails: t.Optional(DigitalContentLabelTargetingOptionDetailsSchema),
    environmentDetails: t.Optional(EnvironmentTargetingOptionDetailsSchema),
    exchangeDetails: t.Optional(ExchangeTargetingOptionDetailsSchema),
    genderDetails: t.Optional(GenderTargetingOptionDetailsSchema),
    geoRegionDetails: t.Optional(GeoRegionTargetingOptionDetailsSchema),
    householdIncomeDetails: t.Optional(HouseholdIncomeTargetingOptionDetailsSchema),
    languageDetails: t.Optional(LanguageTargetingOptionDetailsSchema),
    name: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The resource name for this targeting option.',
        readOnly: true,
      }),
    ),
    nativeContentPositionDetails: t.Optional(NativeContentPositionTargetingOptionDetailsSchema),
    omidDetails: t.Optional(OmidTargetingOptionDetailsSchema),
    onScreenPositionDetails: t.Optional(OnScreenPositionTargetingOptionDetailsSchema),
    operatingSystemDetails: t.Optional(OperatingSystemTargetingOptionDetailsSchema),
    parentalStatusDetails: t.Optional(ParentalStatusTargetingOptionDetailsSchema),
    poiDetails: t.Optional(PoiTargetingOptionDetailsSchema),
    sensitiveCategoryDetails: t.Optional(SensitiveCategoryTargetingOptionDetailsSchema),
    subExchangeDetails: t.Optional(SubExchangeTargetingOptionDetailsSchema),
    targetingOptionId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. A unique identifier for this targeting option. The tuple {`targeting_type`, `targeting_option_id`} will be unique.',
        readOnly: true,
      }),
    ),
    targetingType: t.ReadonlyOptional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'Output only. The type of this targeting option.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    userRewardedContentDetails: t.Optional(UserRewardedContentTargetingOptionDetailsSchema),
    videoPlayerSizeDetails: t.Optional(VideoPlayerSizeTargetingOptionDetailsSchema),
    viewabilityDetails: t.Optional(ViewabilityTargetingOptionDetailsSchema),
  },
  { description: 'Represents a single targeting option, which is a targetable concept in DV360.' },
)

export const ListTargetingOptionsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListTargetingOptions` method to retrieve the next page of results.',
      }),
    ),
    targetingOptions: t.Optional(
      t.Array(TargetingOptionSchema, {
        description: 'The list of targeting options. This list will be absent if empty.',
      }),
    ),
  },
  { description: 'Response message for ListTargetingOptions.' },
)

export const UserSchema = t.Object(
  {
    assignedUserRoles: t.Optional(
      t.Array(AssignedUserRoleSchema, {
        description:
          'The assigned user roles. Required in CreateUser. Output only in UpdateUser. Can only be updated through BulkEditAssignedUserRoles.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'Required. The display name of the user. Must be UTF-8 encoded with a maximum size of 240 bytes.',
      }),
    ),
    email: t.Optional(
      t.String({
        description: 'Required. Immutable. The email address used to identify the user.',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. The resource name of the user.', readOnly: true }),
    ),
    userId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The unique ID of the user. Assigned by the system.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A single user in Display & Video 360.' },
)

export const ListUsersResponseSchema = t.Object({
  nextPageToken: t.Optional(
    t.String({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListUsers` method to retrieve the next page of results. This token will be absent if there are no more results to return.',
    }),
  ),
  users: t.Optional(
    t.Array(UserSchema, { description: 'The list of users. This list will be absent if empty.' }),
  ),
})

export const MastheadAdSchema = t.Object(
  {
    autoplayVideoDuration: t.Optional(
      t.String({ description: 'The duration of time the video will autoplay.' }),
    ),
    autoplayVideoStartMillisecond: t.Optional(
      t.String({
        description: 'The amount of time in milliseconds after which the video will start to play.',
      }),
    ),
    callToActionButtonLabel: t.Optional(
      t.String({ description: 'The text on the call-to-action button.' }),
    ),
    callToActionFinalUrl: t.Optional(
      t.String({ description: 'The destination URL for the call-to-action button.' }),
    ),
    callToActionTrackingUrl: t.Optional(
      t.String({ description: 'The tracking URL for the call-to-action button.' }),
    ),
    companionYoutubeVideos: t.Optional(
      t.Array(YoutubeVideoDetailsSchema, {
        description:
          'The videos that appear next to the Masthead Ad on desktop. Can be no more than two.',
      }),
    ),
    description: t.Optional(t.String({ description: 'The description of the ad.' })),
    headline: t.Optional(t.String({ description: 'The headline of the ad.' })),
    showChannelArt: t.Optional(
      t.Boolean({
        description:
          'Whether to show a background or banner that appears at the top of a YouTube page.',
      }),
    ),
    video: t.Optional(YoutubeVideoDetailsSchema),
    videoAspectRatio: t.Optional(
      t.UnionEnum(
        [
          'VIDEO_ASPECT_RATIO_UNSPECIFIED',
          'VIDEO_ASPECT_RATIO_WIDESCREEN',
          'VIDEO_ASPECT_RATIO_FIXED_16_9',
        ],
        {
          description: 'The aspect ratio of the autoplaying YouTube video on the Masthead.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Details for a Masthead Ad.' },
)

export const NonSkippableAdSchema = t.Object(
  {
    commonInStreamAttribute: t.Optional(CommonInStreamAttributeSchema),
    customParameters: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'The custom parameters to pass custom values to tracking URL template.',
      }),
    ),
  },
  { description: 'Details for a non-skippable ad.' },
)

export const VideoDiscoveryAdSchema = t.Object(
  {
    description1: t.Optional(t.String({ description: 'First text line for the ad.' })),
    description2: t.Optional(t.String({ description: 'Second text line for the ad.' })),
    headline: t.Optional(t.String({ description: 'The headline of ad.' })),
    thumbnail: t.Optional(
      t.UnionEnum(
        ['THUMBNAIL_UNSPECIFIED', 'THUMBNAIL_DEFAULT', 'THUMBNAIL_1', 'THUMBNAIL_2', 'THUMBNAIL_3'],
        { description: 'Thumbnail image used in the ad.', default: undefined },
      ),
    ),
    video: t.Optional(YoutubeVideoDetailsSchema),
  },
  { description: 'Details for a video discovery ad.' },
)

export const VideoPerformanceAdSchema = t.Object(
  {
    actionButtonLabels: t.Optional(
      t.Array(t.String(), {
        description: 'The list of text assets shown on the call-to-action button.',
      }),
    ),
    companionBanners: t.Optional(
      t.Array(ImageAssetSchema, { description: 'The list of companion banners used by this ad.' }),
    ),
    customParameters: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'The custom parameters to pass custom values to tracking URL template.',
      }),
    ),
    descriptions: t.Optional(
      t.Array(t.String(), {
        description: 'The list of descriptions shown on the call-to-action banner.',
      }),
    ),
    displayUrlBreadcrumb1: t.Optional(
      t.String({ description: 'The first piece after the domain in the display URL.' }),
    ),
    displayUrlBreadcrumb2: t.Optional(
      t.String({ description: 'The second piece after the domain in the display URL.' }),
    ),
    domain: t.Optional(t.String({ description: 'The domain of the display URL.' })),
    finalUrl: t.Optional(
      t.String({
        description: 'The URL address of the webpage that people reach after they click the ad.',
      }),
    ),
    headlines: t.Optional(
      t.Array(t.String(), {
        description: 'The list of headlines shown on the call-to-action banner.',
      }),
    ),
    longHeadlines: t.Optional(
      t.Array(t.String(), {
        description: 'The list of lone headlines shown on the call-to-action banner.',
      }),
    ),
    trackingUrl: t.Optional(
      t.String({ description: 'The URL address loaded in the background for tracking purposes.' }),
    ),
    videos: t.Optional(
      t.Array(YoutubeVideoDetailsSchema, {
        description: 'The list of YouTube video assets used by this ad.',
      }),
    ),
  },
  { description: 'Details for a video performance ad.' },
)

export const YoutubeAdGroupAdSchema = t.Object(
  {
    adGroupAdId: t.Optional(
      t.String({ description: 'The unique ID of the ad. Assigned by the system.' }),
    ),
    adGroupId: t.Optional(
      t.String({ description: 'The unique ID of the ad group that the ad belongs to.' }),
    ),
    adUrls: t.Optional(t.Array(AdUrlSchema, { description: 'List of URLs used by the ad.' })),
    advertiserId: t.Optional(
      t.String({ description: 'The unique ID of the advertiser the ad belongs to.' }),
    ),
    audioAd: t.Optional(AudioAdSchema),
    bumperAd: t.Optional(BumperAdSchema),
    displayName: t.Optional(
      t.String({
        description:
          'The display name of the ad. Must be UTF-8 encoded with a maximum size of 255 bytes.',
      }),
    ),
    displayVideoSourceAd: t.Optional(DisplayVideoSourceAdSchema),
    entityStatus: t.Optional(
      t.UnionEnum(
        [
          'ENTITY_STATUS_UNSPECIFIED',
          'ENTITY_STATUS_ACTIVE',
          'ENTITY_STATUS_ARCHIVED',
          'ENTITY_STATUS_DRAFT',
          'ENTITY_STATUS_PAUSED',
          'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
        ],
        { description: 'The entity status of the ad.', default: undefined },
      ),
    ),
    inStreamAd: t.Optional(InStreamAdSchema),
    mastheadAd: t.Optional(MastheadAdSchema),
    name: t.Optional(t.String({ description: 'The resource name of the ad.' })),
    nonSkippableAd: t.Optional(NonSkippableAdSchema),
    videoDiscoverAd: t.Optional(VideoDiscoveryAdSchema),
    videoPerformanceAd: t.Optional(VideoPerformanceAdSchema),
  },
  { description: 'A single ad associated with a YouTube ad group.' },
)

export const ListYoutubeAdGroupAdsResponseSchema = t.Object({
  nextPageToken: t.Optional(
    t.String({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListYoutubeAdGroupAds` method to retrieve the next page of results.',
    }),
  ),
  youtubeAdGroupAds: t.Optional(
    t.Array(YoutubeAdGroupAdSchema, {
      description: 'The list of ad group ads. This list will be absent if empty.',
    }),
  ),
})

export const ListYoutubeAdGroupAssignedTargetingOptionsResponseSchema = t.Object(
  {
    assignedTargetingOptions: t.Optional(
      t.Array(AssignedTargetingOptionSchema, {
        description: 'The list of assigned targeting options. This list will be absent if empty.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token identifying the next page of results. This value should be specified as the pageToken in a subsequent ListYoutubeAdGroupAssignedTargetingOptionsRequest to fetch the next page of results. This token will be absent if there are no more assigned_targeting_options to return.',
      }),
    ),
  },
  { description: 'Response message for ListYoutubeAdGroupAssignedTargetingOptions.' },
)

export const ProductMatchDimensionSchema = t.Object(
  {
    customLabel: t.Optional(CustomLabelSchema),
    productOfferId: t.Optional(
      t.String({
        description: 'The ID of the product offer to match with a product with the same offer ID.',
      }),
    ),
  },
  { description: 'A dimension used to match products.' },
)

export const ProductFeedDataSchema = t.Object(
  {
    isFeedDisabled: t.Optional(
      t.Boolean({ description: 'Whether the product feed has opted-out of showing products.' }),
    ),
    productMatchDimensions: t.Optional(
      t.Array(ProductMatchDimensionSchema, {
        description: 'A list of dimensions used to match products.',
      }),
    ),
    productMatchType: t.Optional(
      t.UnionEnum(
        [
          'PRODUCT_MATCH_TYPE_UNSPECIFIED',
          'PRODUCT_MATCH_TYPE_ALL_PRODUCTS',
          'PRODUCT_MATCH_TYPE_SPECIFIC_PRODUCTS',
          'PRODUCT_MATCH_TYPE_CUSTOM_LABEL',
        ],
        { description: 'How products are selected by the product feed.', default: undefined },
      ),
    ),
  },
  { description: 'The details of product feed.' },
)

export const YoutubeAdGroupSchema = t.Object(
  {
    adGroupFormat: t.Optional(
      t.UnionEnum(
        [
          'YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_UNSPECIFIED',
          'YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_IN_STREAM',
          'YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_VIDEO_DISCOVERY',
          'YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_BUMPER',
          'YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_NON_SKIPPABLE_IN_STREAM',
          'YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_AUDIO',
          'YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_ACTION',
          'YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_REACH',
          'YOUTUBE_AND_PARTNERS_AD_GROUP_FORMAT_MASTHEAD',
        ],
        { description: 'The format of the ads in the ad group.', default: undefined },
      ),
    ),
    adGroupId: t.Optional(
      t.String({ description: 'The unique ID of the ad group. Assigned by the system.' }),
    ),
    advertiserId: t.Optional(
      t.String({ description: 'The unique ID of the advertiser the ad group belongs to.' }),
    ),
    biddingStrategy: t.Optional(YoutubeAndPartnersBiddingStrategySchema),
    displayName: t.Optional(
      t.String({
        description:
          'The display name of the ad group. Must be UTF-8 encoded with a maximum size of 255 bytes.',
      }),
    ),
    entityStatus: t.Optional(
      t.UnionEnum(
        [
          'ENTITY_STATUS_UNSPECIFIED',
          'ENTITY_STATUS_ACTIVE',
          'ENTITY_STATUS_ARCHIVED',
          'ENTITY_STATUS_DRAFT',
          'ENTITY_STATUS_PAUSED',
          'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
        ],
        {
          description:
            "Controls whether or not the ad group can spend its budget and bid on inventory. If the ad group's parent line item is not active, the ad group can't spend its budget even if its own status is `ENTITY_STATUS_ACTIVE`.",
          default: undefined,
        },
      ),
    ),
    lineItemId: t.Optional(
      t.String({ description: 'The unique ID of the line item that the ad group belongs to.' }),
    ),
    name: t.Optional(t.String({ description: 'The resource name of the ad group.' })),
    productFeedData: t.Optional(ProductFeedDataSchema),
    targetingExpansion: t.Optional(TargetingExpansionConfigSchema),
    youtubeAdIds: t.Optional(
      t.Array(t.String(), {
        description: 'The IDs of the youtube_ad_group_ad resources associated with the ad group.',
      }),
    ),
  },
  { description: 'A single YouTube ad group associated with a YouTube and Partners line item.' },
)

export const ListYoutubeAdGroupsResponseSchema = t.Object({
  nextPageToken: t.Optional(
    t.String({
      description:
        'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `ListYoutubeAdGroups` method to retrieve the next page of results.',
    }),
  ),
  youtubeAdGroups: t.Optional(
    t.Array(YoutubeAdGroupSchema, {
      description: 'The list of ad groups. This list will be absent if empty.',
    }),
  ),
})

export const LookupInvoiceCurrencyResponseSchema = t.Object({
  currencyCode: t.Optional(
    t.String({ description: 'Currency used by the advertiser in ISO 4217 format.' }),
  ),
})

export const OperationSchema = t.Object(
  {
    done: t.Optional(
      t.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: t.Optional(StatusSchema),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      }),
    ),
  },
  {
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export const PoiSearchTermsSchema = t.Object(
  {
    poiQuery: t.Optional(
      t.String({
        description:
          'The search query for the desired POI name, street address, or coordinate of the desired POI. The query can be a prefix, e.g. "Times squar", "40.7505045,-73.99562", "315 W 44th St", etc.',
      }),
    ),
  },
  { description: 'Search terms for POI targeting options.' },
)

export const ReplaceNegativeKeywordsRequestSchema = t.Object(
  {
    newNegativeKeywords: t.Optional(
      t.Array(NegativeKeywordSchema, {
        description:
          'The negative keywords that will replace the existing keywords in the negative keyword list, specified as a list of NegativeKeywords.',
      }),
    ),
  },
  { description: 'Request message for NegativeKeywordService.ReplaceNegativeKeywords.' },
)

export const ReplaceNegativeKeywordsResponseSchema = t.Object(
  {
    negativeKeywords: t.Optional(
      t.Array(NegativeKeywordSchema, {
        description: 'The full list of negative keywords now present in the negative keyword list.',
      }),
    ),
  },
  { description: 'Response message for NegativeKeywordService.ReplaceNegativeKeywords.' },
)

export const ReplaceSitesRequestSchema = t.Object(
  {
    advertiserId: t.Optional(
      t.String({ description: 'The ID of the advertiser that owns the parent channel.' }),
    ),
    newSites: t.Optional(
      t.Array(SiteSchema, {
        description:
          'The sites that will replace the existing sites assigned to the channel, specified as a list of Sites.',
      }),
    ),
    partnerId: t.Optional(
      t.String({ description: 'The ID of the partner that owns the parent channel.' }),
    ),
  },
  { description: 'Request message for SiteService.ReplaceSites.' },
)

export const ReplaceSitesResponseSchema = t.Object(
  {
    sites: t.Optional(
      t.Array(SiteSchema, { description: 'The list of sites in the channel after replacing.' }),
    ),
  },
  { description: 'Response message for SiteService.ReplaceSites.' },
)

export const SdfDownloadTaskSchema = t.Object(
  {
    resourceName: t.Optional(
      t.String({
        description:
          'A resource name to be used in media.download to Download the prepared files. Resource names have the format `download/sdfdownloadtasks/media/{media_id}`. `media_id` will be made available by the long running operation service once the task status is done.',
      }),
    ),
  },
  {
    description:
      'Type for the response returned by [SdfDownloadTaskService.CreateSdfDownloadTask].',
  },
)

export const SdfDownloadTaskMetadataSchema = t.Object(
  {
    createTime: t.Optional(t.String({ description: 'The time when the operation was created.' })),
    endTime: t.Optional(t.String({ description: 'The time when execution was completed.' })),
    version: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The SDF version used to execute this download task.', default: undefined },
      ),
    ),
  },
  {
    description:
      'Type for the metadata returned by [SdfDownloadTaskService.CreateSdfDownloadTask].',
  },
)

export const SearchTargetingOptionsRequestSchema = t.Object(
  {
    advertiserId: t.Optional(
      t.String({
        description: 'Required. The Advertiser this request is being made in the context of.',
      }),
    ),
    businessChainSearchTerms: t.Optional(BusinessChainSearchTermsSchema),
    geoRegionSearchTerms: t.Optional(GeoRegionSearchTermsSchema),
    pageSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Requested page size. Must be between `1` and `200`. If unspecified will default to `100`. Returns error code `INVALID_ARGUMENT` if an invalid value is specified.',
      }),
    ),
    pageToken: t.Optional(
      t.String({
        description:
          'A token identifying a page of results the server should return. Typically, this is the value of next_page_token returned from the previous call to `SearchTargetingOptions` method. If not specified, the first page of results will be returned.',
      }),
    ),
    poiSearchTerms: t.Optional(PoiSearchTermsSchema),
  },
  { description: 'Request message for SearchTargetingOptions.' },
)

export const SearchTargetingOptionsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the page_token field in the subsequent call to `SearchTargetingOptions` method to retrieve the next page of results.',
      }),
    ),
    targetingOptions: t.Optional(
      t.Array(TargetingOptionSchema, {
        description:
          'The list of targeting options that match the search criteria. This list will be absent if empty.',
      }),
    ),
  },
  { description: 'Response message for SearchTargetingOptions.' },
)
