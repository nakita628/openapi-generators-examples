import { t } from 'elysia'

export const TargetingRuleScopeSchema = t.Object(
  {
    specificSubscriptionInApp: t.Optional(
      t.String({
        description:
          'The scope of the current targeting rule is the subscription with the specified subscription ID. Must be a subscription within the same parent app.',
      }),
    ),
  },
  {
    description:
      'Defines the scope of subscriptions which a targeting rule can match to target offers to users based on past or current entitlement.',
  },
)

export const AcquisitionTargetingRuleSchema = t.Object(
  { scope: t.Optional(TargetingRuleScopeSchema) },
  { description: 'Represents a targeting rule of the form: User never had {scope} before.' },
)

export const ActivateBasePlanRequestSchema = t.Object(
  {},
  { description: 'Request message for ActivateBasePlan.' },
)

export const ActivateSubscriptionOfferRequestSchema = t.Object(
  {},
  { description: 'Request message for ActivateSubscriptionOffer.' },
)

export const ApkBinarySchema = t.Object(
  {
    sha1: t.Optional(
      t.String({
        description:
          'A sha1 hash of the APK payload, encoded as a hex string and matching the output of the sha1sum command.',
      }),
    ),
    sha256: t.Optional(
      t.String({
        description:
          'A sha256 hash of the APK payload, encoded as a hex string and matching the output of the sha256sum command.',
      }),
    ),
  },
  { description: 'Represents the binary payload of an APK.' },
)

export const ApkSchema = t.Object(
  {
    binary: t.Optional(ApkBinarySchema),
    versionCode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The version code of the APK, as specified in the manifest file.',
      }),
    ),
  },
  { description: 'Information about an APK. The resource for ApksService.' },
)

export const UsesPermissionSchema = t.Object(
  {
    maxSdkVersion: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Optionally, the maximum SDK version for which the permission is required.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the permission requested.' })),
  },
  { description: 'A permission used by this APK.' },
)

export const ExternallyHostedApkSchema = t.Object(
  {
    applicationLabel: t.Optional(t.String({ description: 'The application label.' })),
    certificateBase64s: t.Optional(
      t.Array(t.String(), {
        description:
          'A certificate (or array of certificates if a certificate-chain is used) used to sign this APK, represented as a base64 encoded byte array.',
      }),
    ),
    externallyHostedUrl: t.Optional(
      t.String({ description: 'The URL at which the APK is hosted. This must be an https URL.' }),
    ),
    fileSha1Base64: t.Optional(
      t.String({
        description: 'The sha1 checksum of this APK, represented as a base64 encoded byte array.',
      }),
    ),
    fileSha256Base64: t.Optional(
      t.String({
        description: 'The sha256 checksum of this APK, represented as a base64 encoded byte array.',
      }),
    ),
    fileSize: t.Optional(t.String({ description: 'The file size in bytes of this APK.' })),
    iconBase64: t.Optional(
      t.String({ description: 'The icon image from the APK, as a base64 encoded byte array.' }),
    ),
    maximumSdk: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum SDK supported by this APK (optional).',
      }),
    ),
    minimumSdk: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The minimum SDK targeted by this APK.',
      }),
    ),
    nativeCodes: t.Optional(
      t.Array(t.String(), {
        description: 'The native code environments supported by this APK (optional).',
      }),
    ),
    packageName: t.Optional(t.String({ description: 'The package name.' })),
    usesFeatures: t.Optional(
      t.Array(t.String(), { description: 'The features required by this APK (optional).' }),
    ),
    usesPermissions: t.Optional(
      t.Array(UsesPermissionSchema, { description: 'The permissions requested by this APK.' }),
    ),
    versionCode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The version code of this APK.',
      }),
    ),
    versionName: t.Optional(t.String({ description: 'The version name of this APK.' })),
  },
  {
    description:
      'Defines an APK available for this application that is hosted externally and not uploaded to Google Play. This function is only available to organizations using Managed Play whose application is configured to restrict distribution to the organizations.',
  },
)

export const ApksAddExternallyHostedRequestSchema = t.Object(
  { externallyHostedApk: t.Optional(ExternallyHostedApkSchema) },
  { description: 'Request to create a new externally hosted APK.' },
)

export const ApksAddExternallyHostedResponseSchema = t.Object(
  { externallyHostedApk: t.Optional(ExternallyHostedApkSchema) },
  { description: 'Response for creating a new externally hosted APK.' },
)

export const ApksListResponseSchema = t.Object(
  {
    apks: t.Optional(t.Array(ApkSchema, { description: 'All APKs.' })),
    kind: t.Optional(
      t.String({ description: 'The kind of this response ("androidpublisher#apksListResponse").' }),
    ),
  },
  { description: 'Response listing all APKs.' },
)

export const AppDetailsSchema = t.Object(
  {
    contactEmail: t.Optional(
      t.String({ description: 'The user-visible support email for this app.' }),
    ),
    contactPhone: t.Optional(
      t.String({ description: 'The user-visible support telephone number for this app.' }),
    ),
    contactWebsite: t.Optional(t.String({ description: 'The user-visible website for this app.' })),
    defaultLanguage: t.Optional(
      t.String({ description: 'Default language code, in BCP 47 format (eg "en-US").' }),
    ),
  },
  { description: 'The app details. The resource for DetailsService.' },
)

export const AppEditSchema = t.Object(
  {
    expiryTimeSeconds: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The time (as seconds since Epoch) at which the edit will expire and will be no longer valid for use.',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Identifier of the edit. Can be used in subsequent API calls.',
        readOnly: true,
      }),
    ),
  },
  { description: 'An app edit. The resource for EditsService.' },
)

export const ArchiveSubscriptionRequestSchema = t.Object(
  {},
  { description: 'Request message for ArchiveSubscription.' },
)

export const AutoRenewingBasePlanTypeSchema = t.Object(
  {
    billingPeriodDuration: t.Optional(
      t.String({
        description:
          'Required. Subscription period, specified in ISO 8601 format. For a list of acceptable billing periods, refer to the help center.',
      }),
    ),
    gracePeriodDuration: t.Optional(
      t.String({
        description:
          'Grace period of the subscription, specified in ISO 8601 format. Acceptable values are P0D (zero days), P3D (3 days), P7D (7 days), P14D (14 days), and P30D (30 days). If not specified, a default value will be used based on the recurring period duration.',
      }),
    ),
    legacyCompatible: t.Optional(
      t.Boolean({
        description:
          'Whether the renewing base plan is backward compatible. The backward compatible base plan is returned by the Google Play Billing Library deprecated method querySkuDetailsAsync(). Only one renewing base plan can be marked as legacy compatible for a given subscription.',
      }),
    ),
    legacyCompatibleSubscriptionOfferId: t.Optional(
      t.String({
        description:
          'Subscription offer id which is legacy compatible. The backward compatible subscription offer is returned by the Google Play Billing Library deprecated method querySkuDetailsAsync(). Only one subscription offer can be marked as legacy compatible for a given renewing base plan. To have no Subscription offer as legacy compatible set this field as empty string.',
      }),
    ),
    prorationMode: t.Optional(
      t.UnionEnum(
        [
          'SUBSCRIPTION_PRORATION_MODE_UNSPECIFIED',
          'SUBSCRIPTION_PRORATION_MODE_CHARGE_ON_NEXT_BILLING_DATE',
          'SUBSCRIPTION_PRORATION_MODE_CHARGE_FULL_PRICE_IMMEDIATELY',
        ],
        {
          description:
            'The proration mode for the base plan determines what happens when a user switches to this plan from another base plan. If unspecified, defaults to CHARGE_ON_NEXT_BILLING_DATE.',
          default: undefined,
        },
      ),
    ),
    resubscribeState: t.Optional(
      t.UnionEnum(
        ['RESUBSCRIBE_STATE_UNSPECIFIED', 'RESUBSCRIBE_STATE_ACTIVE', 'RESUBSCRIBE_STATE_INACTIVE'],
        {
          description:
            'Whether users should be able to resubscribe to this base plan in Google Play surfaces. Defaults to RESUBSCRIBE_STATE_ACTIVE if not specified.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Represents a base plan that automatically renews at the end of its subscription period.',
  },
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

export const SubscriptionItemPriceChangeDetailsSchema = t.Object(
  {
    expectedNewPriceChargeTime: t.Optional(
      t.String({
        description:
          'The renewal time at which the price change will become effective for the user. This is subject to change(to a future time) due to cases where the renewal time shifts like pause.',
      }),
    ),
    newPrice: t.Optional(MoneySchema),
    priceChangeMode: t.Optional(
      t.UnionEnum(['PRICE_CHANGE_MODE_UNSPECIFIED', 'PRICE_DECREASE', 'PRICE_INCREASE'], {
        description: 'Price change mode specifies how the subscription item price is changing.',
        default: undefined,
      }),
    ),
    priceChangeState: t.Optional(
      t.UnionEnum(['PRICE_CHANGE_STATE_UNSPECIFIED', 'OUTSTANDING', 'CONFIRMED', 'APPLIED'], {
        description: 'State the price change is currently in.',
        default: undefined,
      }),
    ),
  },
  { description: 'Price change related information of a subscription item.' },
)

export const AutoRenewingPlanSchema = t.Object(
  {
    autoRenewEnabled: t.Optional(
      t.Boolean({
        description:
          'If the subscription is currently set to auto-renew, e.g. the user has not canceled the subscription',
      }),
    ),
    priceChangeDetails: t.Optional(SubscriptionItemPriceChangeDetailsSchema),
  },
  { description: 'Information related to an auto renewing plan.' },
)

export const OfferTagSchema = t.Object(
  {
    tag: t.Optional(
      t.String({
        description:
          'Must conform with RFC-1034. That is, this string can only contain lower-case letters (a-z), numbers (0-9), and hyphens (-), and be at most 20 characters.',
      }),
    ),
  },
  { description: 'Represents a custom tag specified for base plans and subscription offers.' },
)

export const OtherRegionsBasePlanConfigSchema = t.Object(
  {
    eurPrice: t.Optional(MoneySchema),
    newSubscriberAvailability: t.Optional(
      t.Boolean({
        description:
          'Whether the base plan is available for new subscribers in any new locations Play may launch in. If not specified, this will default to false.',
      }),
    ),
    usdPrice: t.Optional(MoneySchema),
  },
  { description: 'Pricing information for any new locations Play may launch in.' },
)

export const PrepaidBasePlanTypeSchema = t.Object(
  {
    billingPeriodDuration: t.Optional(
      t.String({
        description:
          'Required. Subscription period, specified in ISO 8601 format. For a list of acceptable billing periods, refer to the help center.',
      }),
    ),
    timeExtension: t.Optional(
      t.UnionEnum(
        ['TIME_EXTENSION_UNSPECIFIED', 'TIME_EXTENSION_ACTIVE', 'TIME_EXTENSION_INACTIVE'],
        {
          description:
            'Whether users should be able to extend this prepaid base plan in Google Play surfaces. Defaults to TIME_EXTENSION_ACTIVE if not specified.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Represents a base plan that does not automatically renew at the end of the base plan, and must be manually renewed by the user.',
  },
)

export const RegionalBasePlanConfigSchema = t.Object(
  {
    newSubscriberAvailability: t.Optional(
      t.Boolean({
        description:
          'Whether the base plan in the specified region is available for new subscribers. Existing subscribers will not have their subscription canceled if this value is set to false. If not specified, this will default to false.',
      }),
    ),
    price: t.Optional(MoneySchema),
    regionCode: t.Optional(
      t.String({
        description:
          'Required. Region code this configuration applies to, as defined by ISO 3166-2, e.g. "US".',
      }),
    ),
  },
  { description: 'Configuration for a base plan specific to a region.' },
)

export const BasePlanSchema = t.Object(
  {
    autoRenewingBasePlanType: t.Optional(AutoRenewingBasePlanTypeSchema),
    basePlanId: t.Optional(
      t.String({
        description:
          'Required. Immutable. The unique identifier of this base plan. Must be unique within the subscription, and conform with RFC-1034. That is, this ID can only contain lower-case letters (a-z), numbers (0-9), and hyphens (-), and be at most 63 characters.',
      }),
    ),
    offerTags: t.Optional(
      t.Array(OfferTagSchema, {
        description:
          'List of up to 20 custom tags specified for this base plan, and returned to the app through the billing library. Subscription offers for this base plan will also receive these offer tags in the billing library.',
      }),
    ),
    otherRegionsConfig: t.Optional(OtherRegionsBasePlanConfigSchema),
    prepaidBasePlanType: t.Optional(PrepaidBasePlanTypeSchema),
    regionalConfigs: t.Optional(
      t.Array(RegionalBasePlanConfigSchema, {
        description: 'Region-specific information for this base plan.',
      }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'DRAFT', 'ACTIVE', 'INACTIVE'], {
        description:
          "Output only. The state of the base plan, i.e. whether it's active. Draft and inactive base plans can be activated or deleted. Active base plans can be made inactive. Inactive base plans can be canceled. This field cannot be changed by updating the resource. Use the dedicated endpoints instead.",
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { description: 'A single base plan for a subscription.' },
)

export const BundleSchema = t.Object(
  {
    sha1: t.Optional(
      t.String({
        description:
          'A sha1 hash of the upload payload, encoded as a hex string and matching the output of the sha1sum command.',
      }),
    ),
    sha256: t.Optional(
      t.String({
        description:
          'A sha256 hash of the upload payload, encoded as a hex string and matching the output of the sha256sum command.',
      }),
    ),
    versionCode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The version code of the Android App Bundle, as specified in the Android App Bundle's base module APK manifest file.",
      }),
    ),
  },
  { description: 'Information about an app bundle. The resource for BundlesService.' },
)

export const BundlesListResponseSchema = t.Object(
  {
    bundles: t.Optional(t.Array(BundleSchema, { description: 'All app bundles.' })),
    kind: t.Optional(
      t.String({
        description: 'The kind of this response ("androidpublisher#bundlesListResponse").',
      }),
    ),
  },
  { description: 'Response listing all app bundles.' },
)

export const CancelSurveyResultSchema = t.Object(
  {
    reason: t.Optional(
      t.UnionEnum(
        [
          'CANCEL_SURVEY_REASON_UNSPECIFIED',
          'CANCEL_SURVEY_REASON_NOT_ENOUGH_USAGE',
          'CANCEL_SURVEY_REASON_TECHNICAL_ISSUES',
          'CANCEL_SURVEY_REASON_COST_RELATED',
          'CANCEL_SURVEY_REASON_FOUND_BETTER_APP',
          'CANCEL_SURVEY_REASON_OTHERS',
        ],
        { description: 'The reason the user selected in the cancel survey.', default: undefined },
      ),
    ),
    reasonUserInput: t.Optional(
      t.String({
        description:
          "Only set for CANCEL_SURVEY_REASON_OTHERS. This is the user's freeform response to the survey.",
      }),
    ),
  },
  { description: 'Result of the cancel survey when the subscription was canceled by the user.' },
)

export const DeveloperInitiatedCancellationSchema = t.Object(
  {},
  { description: 'Information specific to cancellations initiated by developers.' },
)

export const ReplacementCancellationSchema = t.Object(
  {},
  { description: 'Information specific to cancellations caused by subscription replacement.' },
)

export const SystemInitiatedCancellationSchema = t.Object(
  {},
  { description: 'Information specific to cancellations initiated by Google system.' },
)

export const UserInitiatedCancellationSchema = t.Object(
  {
    cancelSurveyResult: t.Optional(CancelSurveyResultSchema),
    cancelTime: t.Optional(
      t.String({
        description:
          'The time at which the subscription was canceled by the user. The user might still have access to the subscription after this time. Use line_items.expiry_time to determine if a user still has access.',
      }),
    ),
  },
  { description: 'Information specific to cancellations initiated by users.' },
)

export const CanceledStateContextSchema = t.Object(
  {
    developerInitiatedCancellation: t.Optional(DeveloperInitiatedCancellationSchema),
    replacementCancellation: t.Optional(ReplacementCancellationSchema),
    systemInitiatedCancellation: t.Optional(SystemInitiatedCancellationSchema),
    userInitiatedCancellation: t.Optional(UserInitiatedCancellationSchema),
  },
  { description: 'Information specific to a subscription in canceled state.' },
)

export const TimestampSchema = t.Object(
  {
    nanos: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Non-negative fractions of a second at nanosecond resolution. Must be from 0 to 999,999,999 inclusive.',
      }),
    ),
    seconds: t.Optional(
      t.String({ description: 'Represents seconds of UTC time since Unix epoch.' }),
    ),
  },
  {
    description:
      'A Timestamp represents a point in time independent of any time zone or local calendar, encoded as a count of seconds and fractions of seconds at nanosecond resolution. The count is relative to an epoch at UTC midnight on January 1, 1970.',
  },
)

export const DeveloperCommentSchema = t.Object(
  {
    lastModified: t.Optional(TimestampSchema),
    text: t.Optional(t.String({ description: 'The content of the comment, i.e. reply body.' })),
  },
  { description: 'Developer entry from conversation between user and developer.' },
)

export const DeviceMetadataSchema = t.Object(
  {
    cpuMake: t.Optional(t.String({ description: 'Device CPU make, e.g. "Qualcomm"' })),
    cpuModel: t.Optional(t.String({ description: 'Device CPU model, e.g. "MSM8974"' })),
    deviceClass: t.Optional(t.String({ description: 'Device class (e.g. tablet)' })),
    glEsVersion: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'OpenGL version',
      }),
    ),
    manufacturer: t.Optional(t.String({ description: 'Device manufacturer (e.g. Motorola)' })),
    nativePlatform: t.Optional(
      t.String({ description: 'Comma separated list of native platforms (e.g. "arm", "arm7")' }),
    ),
    productName: t.Optional(t.String({ description: 'Device model name (e.g. Droid)' })),
    ramMb: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Device RAM in Megabytes, e.g. "2048"',
      }),
    ),
    screenDensityDpi: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Screen density in DPI',
      }),
    ),
    screenHeightPx: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Screen height in pixels',
      }),
    ),
    screenWidthPx: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Screen width in pixels',
      }),
    ),
  },
  { description: "Characteristics of the user's device." },
)

export const UserCommentSchema = t.Object(
  {
    androidOsVersion: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Integer Android SDK version of the user's device at the time the review was written, e.g. 23 is Marshmallow. May be absent.",
      }),
    ),
    appVersionCode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Integer version code of the app as installed at the time the review was written. May be absent.',
      }),
    ),
    appVersionName: t.Optional(
      t.String({
        description:
          'String version name of the app as installed at the time the review was written. May be absent.',
      }),
    ),
    device: t.Optional(
      t.String({
        description: "Codename for the reviewer's device, e.g. klte, flounder. May be absent.",
      }),
    ),
    deviceMetadata: t.Optional(DeviceMetadataSchema),
    lastModified: t.Optional(TimestampSchema),
    originalText: t.Optional(
      t.String({
        description:
          'Untranslated text of the review, where the review was translated. If the review was not translated this is left blank.',
      }),
    ),
    reviewerLanguage: t.Optional(
      t.String({
        description:
          'Language code for the reviewer. This is taken from the device settings so is not guaranteed to match the language the review is written in. May be absent.',
      }),
    ),
    starRating: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The star rating associated with the review, from 1 to 5.',
      }),
    ),
    text: t.Optional(
      t.String({
        description:
          'The content of the comment, i.e. review body. In some cases users have been able to write a review with separate title and body; in those cases the title and body are concatenated and separated by a tab character.',
      }),
    ),
    thumbsDownCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of users who have given this review a thumbs down.',
      }),
    ),
    thumbsUpCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of users who have given this review a thumbs up.',
      }),
    ),
  },
  { description: 'User entry from conversation between user and developer.' },
)

export const CommentSchema = t.Object(
  {
    developerComment: t.Optional(DeveloperCommentSchema),
    userComment: t.Optional(UserCommentSchema),
  },
  { description: 'An entry of conversation between user and developer.' },
)

export const ConvertRegionPricesRequestSchema = t.Object(
  { price: t.Optional(MoneySchema) },
  { description: 'Request message for ConvertRegionPrices.' },
)

export const ConvertedOtherRegionsPriceSchema = t.Object(
  { eurPrice: t.Optional(MoneySchema), usdPrice: t.Optional(MoneySchema) },
  { description: 'Converted other regions prices.' },
)

export const ConvertedRegionPriceSchema = t.Object(
  {
    price: t.Optional(MoneySchema),
    regionCode: t.Optional(t.String({ description: 'The region code of the region.' })),
    taxAmount: t.Optional(MoneySchema),
  },
  { description: 'A converted region price.' },
)

export const ConvertRegionPricesResponseSchema = t.Object(
  {
    convertedOtherRegionsPrice: t.Optional(ConvertedOtherRegionsPriceSchema),
    convertedRegionPrices: t.Optional(
      t.Record(t.String(), ConvertedRegionPriceSchema, {
        description: 'Map from region code to converted region price.',
      }),
    ),
  },
  { description: 'Response message for ConvertRegionPrices.' },
)

export const CountryTargetingSchema = t.Object(
  {
    countries: t.Optional(
      t.Array(t.String(), {
        description:
          'Countries to target, specified as two letter [CLDR codes](https://unicode.org/cldr/charts/latest/supplemental/territory_containment_un_m_49.html).',
      }),
    ),
    includeRestOfWorld: t.Optional(
      t.Boolean({
        description: 'Include "rest of world" as well as explicitly targeted countries.',
      }),
    ),
  },
  { description: 'Country targeting specification.' },
)

export const DeactivateBasePlanRequestSchema = t.Object(
  {},
  { description: 'Request message for DeactivateBasePlan.' },
)

export const DeactivateSubscriptionOfferRequestSchema = t.Object(
  {},
  { description: 'Request message for DeactivateSubscriptionOffer.' },
)

export const DeobfuscationFileSchema = t.Object(
  {
    symbolType: t.Optional(
      t.UnionEnum(['deobfuscationFileTypeUnspecified', 'proguard', 'nativeCode'], {
        description: 'The type of the deobfuscation file.',
        default: undefined,
      }),
    ),
  },
  { description: 'Represents a deobfuscation file.' },
)

export const DeobfuscationFilesUploadResponseSchema = t.Object(
  { deobfuscationFile: t.Optional(DeobfuscationFileSchema) },
  { description: 'Responses for the upload.' },
)

export const DeviceRamSchema = t.Object(
  {
    maxBytes: t.Optional(t.String({ description: 'Maximum RAM in bytes (bound excluded).' })),
    minBytes: t.Optional(t.String({ description: 'Minimum RAM in bytes (bound included).' })),
  },
  { description: "Conditions about a device's RAM capabilities." },
)

export const DeviceIdSchema = t.Object(
  {
    buildBrand: t.Optional(t.String({ description: 'Value of Build.BRAND.' })),
    buildDevice: t.Optional(t.String({ description: 'Value of Build.DEVICE.' })),
  },
  { description: 'Identifier of a device.' },
)

export const SystemFeatureSchema = t.Object(
  { name: t.Optional(t.String({ description: 'The name of the feature.' })) },
  { description: 'Representation of a system feature.' },
)

export const DeviceSelectorSchema = t.Object(
  {
    deviceRam: t.Optional(DeviceRamSchema),
    excludedDeviceIds: t.Optional(
      t.Array(DeviceIdSchema, {
        description:
          'Device models excluded by this selector, even if they match all other conditions.',
      }),
    ),
    forbiddenSystemFeatures: t.Optional(
      t.Array(SystemFeatureSchema, {
        description:
          'A device that has any of these system features is excluded by this selector, even if it matches all other conditions.',
      }),
    ),
    includedDeviceIds: t.Optional(
      t.Array(DeviceIdSchema, { description: 'Device models included by this selector.' }),
    ),
    requiredSystemFeatures: t.Optional(
      t.Array(SystemFeatureSchema, {
        description:
          'A device needs to have all these system features to be included by the selector.',
      }),
    ),
  },
  {
    description:
      "Selector for a device group. A selector consists of a set of conditions on the device that should all match (logical AND) to determine a device group eligibility. For instance, if a selector specifies RAM conditions, device model inclusion and device model exclusion, a device is considered to match if: device matches RAM conditions AND device matches one of the included device models AND device doesn't match excluded device models",
  },
)

export const DeviceGroupSchema = t.Object(
  {
    deviceSelectors: t.Optional(
      t.Array(DeviceSelectorSchema, {
        description:
          'Device selectors for this group. A device matching any of the selectors is included in this group.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the group.' })),
  },
  {
    description:
      'A group of devices. A group is defined by a set of device selectors. A device belongs to the group if it matches any selector (logical OR).',
  },
)

export const DeviceSpecSchema = t.Object(
  {
    screenDensity: t.Optional(
      t.Integer({ format: 'uint32', maximum: 9007199254740991, description: 'Screen dpi.' }),
    ),
    supportedAbis: t.Optional(
      t.Array(t.String(), {
        description:
          'Supported ABI architectures in the order of preference. The values should be the string as reported by the platform, e.g. "armeabi-v7a", "x86_64".',
      }),
    ),
    supportedLocales: t.Optional(
      t.Array(t.String(), {
        description: 'All installed locales represented as BCP-47 strings, e.g. "en-US".',
      }),
    ),
  },
  { description: 'The device spec used to generate a system APK.' },
)

export const DeviceTierSchema = t.Object(
  {
    deviceGroupNames: t.Optional(
      t.Array(t.String(), {
        description:
          'Groups of devices included in this tier. These groups must be defined explicitly under device_groups in this configuration.',
      }),
    ),
    level: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The priority level of the tier. Tiers are evaluated in descending order of level: the highest level tier has the highest priority. The highest tier matching a given device is selected for that device. You should use a contiguous range of levels for your tiers in a tier set; tier levels in a tier set must be unique. For instance, if your tier set has 4 tiers (including the global fallback), you should define tiers 1, 2 and 3 in this configuration. Note: tier 0 is implicitly defined as a global fallback and selected for devices that don't match any of the tiers explicitly defined here. You mustn't define level 0 explicitly in this configuration.",
      }),
    ),
  },
  {
    description:
      'A single device tier. Devices matching any of the device groups in device_group_names are considered to match the tier.',
  },
)

export const DeviceTierSetSchema = t.Object(
  {
    deviceTiers: t.Optional(
      t.Array(DeviceTierSchema, { description: 'Device tiers belonging to the set.' }),
    ),
  },
  {
    description:
      'A set of device tiers. A tier set determines what variation of app content gets served to a specific device, for device-targeted content. You should assign a priority level to each tier, which determines the ordering by which they are evaluated by Play. See the documentation of DeviceTier.level for more details.',
  },
)

export const UserCountrySetSchema = t.Object(
  {
    countryCodes: t.Optional(
      t.Array(t.String(), {
        description:
          'List of country codes representing countries. A Country code is represented in ISO 3166 alpha-2 format. For Example:- "IT" for Italy, "GE" for Georgia.',
      }),
    ),
    name: t.Optional(t.String({ description: 'Country set name.' })),
  },
  {
    description:
      'A set of user countries. A country set determines what variation of app content gets served to a specific location.',
  },
)

export const DeviceTierConfigSchema = t.Object(
  {
    deviceGroups: t.Optional(
      t.Array(DeviceGroupSchema, { description: 'Definition of device groups for the app.' }),
    ),
    deviceTierConfigId: t.ReadonlyOptional(
      t.String({ description: 'Output only. The device tier config ID.', readOnly: true }),
    ),
    deviceTierSet: t.Optional(DeviceTierSetSchema),
    userCountrySets: t.Optional(
      t.Array(UserCountrySetSchema, {
        description: 'Definition of user country sets for the app.',
      }),
    ),
  },
  { description: 'Configuration describing device targeting criteria for the content of an app.' },
)

export const ExpansionFileSchema = t.Object(
  {
    fileSize: t.Optional(
      t.String({
        description:
          "If set, this field indicates that this APK has an expansion file uploaded to it: this APK does not reference another APK's expansion file. The field's value is the size of the uploaded expansion file in bytes.",
      }),
    ),
    referencesVersion: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "If set, this APK's expansion file references another APK's expansion file. The file_size field will not be set.",
      }),
    ),
  },
  { description: 'An expansion file. The resource for ExpansionFilesService.' },
)

export const ExpansionFilesUploadResponseSchema = t.Object(
  { expansionFile: t.Optional(ExpansionFileSchema) },
  { description: 'Response for uploading an expansion file.' },
)

export const ExternalAccountIdentifiersSchema = t.Object(
  {
    externalAccountId: t.Optional(
      t.String({
        description:
          'User account identifier in the third-party service. Only present if account linking happened as part of the subscription purchase flow.',
      }),
    ),
    obfuscatedExternalAccountId: t.Optional(
      t.String({
        description:
          "An obfuscated version of the id that is uniquely associated with the user's account in your app. Present for the following purchases: * If account linking happened as part of the subscription purchase flow. * It was specified using https://developer.android.com/reference/com/android/billingclient/api/BillingFlowParams.Builder#setobfuscatedaccountid when the purchase was made.",
      }),
    ),
    obfuscatedExternalProfileId: t.Optional(
      t.String({
        description:
          "An obfuscated version of the id that is uniquely associated with the user's profile in your app. Only present if specified using https://developer.android.com/reference/com/android/billingclient/api/BillingFlowParams.Builder#setobfuscatedprofileid when the purchase was made.",
      }),
    ),
  },
  { description: 'User account identifier in the third-party service.' },
)

export const ExternalSubscriptionSchema = t.Object(
  {
    subscriptionType: t.Optional(
      t.UnionEnum(['SUBSCRIPTION_TYPE_UNSPECIFIED', 'RECURRING', 'PREPAID'], {
        description: 'Required. The type of the external subscription.',
        default: undefined,
      }),
    ),
  },
  { description: 'Details of an external subscription.' },
)

export const PriceSchema = t.Object(
  {
    currency: t.Optional(
      t.String({
        description:
          '3 letter Currency code, as defined by ISO 4217. See java/com/google/common/money/CurrencyCode.java',
      }),
    ),
    priceMicros: t.Optional(
      t.String({
        description: 'Price in 1/million of the currency base unit, represented as a string.',
      }),
    ),
  },
  { description: 'Definition of a price, i.e. currency and units.' },
)

export const OneTimeExternalTransactionSchema = t.Object(
  {
    externalTransactionToken: t.Optional(
      t.String({
        description:
          'Input only. Provided during the call to Create. Retrieved from the client when the alternative billing flow is launched.',
      }),
    ),
  },
  { description: 'Represents a one-time transaction.' },
)

export const RecurringExternalTransactionSchema = t.Object(
  {
    externalSubscription: t.Optional(ExternalSubscriptionSchema),
    externalTransactionToken: t.Optional(
      t.String({
        description:
          'Input only. Provided during the call to Create. Retrieved from the client when the alternative billing flow is launched. Required only for the initial purchase.',
      }),
    ),
    initialExternalTransactionId: t.Optional(
      t.String({
        description:
          'The external transaction id of the first transaction of this recurring series of transactions. For example, for a subscription this would be the transaction id of the first payment. Required when creating recurring external transactions.',
      }),
    ),
  },
  {
    description:
      'Represents a transaction that is part of a recurring series of payments. This can be a subscription or a one-time product with multiple payments (such as preorder).',
  },
)

export const ExternalTransactionTestPurchaseSchema = t.Object(
  {},
  {
    description:
      'Represents a transaction performed using a test account. These transactions will not be charged by Google.',
  },
)

export const ExternalTransactionAddressSchema = t.Object(
  {
    regionCode: t.Optional(
      t.String({
        description:
          'Required. Two letter region code based on ISO-3166-1 Alpha-2 (UN region codes).',
      }),
    ),
  },
  { description: "User's address for the external transaction." },
)

export const ExternalTransactionSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The time when this transaction was created. This is the time when Google was notified of the transaction.',
        readOnly: true,
      }),
    ),
    currentPreTaxAmount: t.ReadonlyOptional(PriceSchema),
    currentTaxAmount: t.ReadonlyOptional(PriceSchema),
    externalTransactionId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The id of this transaction. All transaction ids under the same package name must be unique. Set when creating the external transaction.',
        readOnly: true,
      }),
    ),
    oneTimeTransaction: t.Optional(OneTimeExternalTransactionSchema),
    originalPreTaxAmount: t.Optional(PriceSchema),
    originalTaxAmount: t.Optional(PriceSchema),
    packageName: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. The resource name of the external transaction. The package name of the application the inapp products were sold (for example, 'com.some.app').",
        readOnly: true,
      }),
    ),
    recurringTransaction: t.Optional(RecurringExternalTransactionSchema),
    testPurchase: t.ReadonlyOptional(ExternalTransactionTestPurchaseSchema),
    transactionState: t.ReadonlyOptional(
      t.UnionEnum(
        ['TRANSACTION_STATE_UNSPECIFIED', 'TRANSACTION_REPORTED', 'TRANSACTION_CANCELED'],
        {
          description: 'Output only. The current state of the transaction.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    transactionTime: t.Optional(
      t.String({ description: 'Required. The time when the transaction was completed.' }),
    ),
    userTaxAddress: t.Optional(ExternalTransactionAddressSchema),
  },
  { description: 'The details of an external transaction.' },
)

export const FullRefundSchema = t.Object(
  {},
  { description: 'A full refund of the remaining amount of a transaction.' },
)

export const GeneratedAssetPackSliceSchema = t.Object(
  {
    downloadId: t.Optional(
      t.String({
        description:
          'Download ID, which uniquely identifies the APK to download. Should be supplied to `generatedapks.download` method.',
      }),
    ),
    moduleName: t.Optional(
      t.String({ description: 'Name of the module that this asset slice belongs to.' }),
    ),
    sliceId: t.Optional(t.String({ description: 'Asset slice ID.' })),
    version: t.Optional(t.String({ description: 'Asset module version.' })),
  },
  { description: 'Download metadata for an asset pack slice.' },
)

export const GeneratedSplitApkSchema = t.Object(
  {
    downloadId: t.Optional(
      t.String({
        description:
          'Download ID, which uniquely identifies the APK to download. Should be supplied to `generatedapks.download` method.',
      }),
    ),
    moduleName: t.Optional(
      t.String({ description: 'Name of the module that this APK belongs to.' }),
    ),
    splitId: t.Optional(
      t.String({ description: 'Split ID. Empty for the main split of the base module.' }),
    ),
    variantId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'ID of the generated variant.',
      }),
    ),
  },
  { description: 'Download metadata for a split APK.' },
)

export const GeneratedStandaloneApkSchema = t.Object(
  {
    downloadId: t.Optional(
      t.String({
        description:
          'Download ID, which uniquely identifies the APK to download. Should be supplied to `generatedapks.download` method.',
      }),
    ),
    variantId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'ID of the generated variant.',
      }),
    ),
  },
  { description: 'Download metadata for a standalone APK.' },
)

export const GeneratedUniversalApkSchema = t.Object(
  {
    downloadId: t.Optional(
      t.String({
        description:
          'Download ID, which uniquely identifies the APK to download. Should be supplied to `generatedapks.download` method.',
      }),
    ),
  },
  { description: 'Download metadata for a universal APK.' },
)

export const GeneratedApksPerSigningKeySchema = t.Object(
  {
    certificateSha256Hash: t.Optional(
      t.String({ description: 'SHA256 hash of the APK signing public key certificate.' }),
    ),
    generatedAssetPackSlices: t.Optional(
      t.Array(GeneratedAssetPackSliceSchema, {
        description:
          'List of asset pack slices which will be served for this app bundle, signed with a key corresponding to certificate_sha256_hash.',
      }),
    ),
    generatedSplitApks: t.Optional(
      t.Array(GeneratedSplitApkSchema, {
        description:
          'List of generated split APKs, signed with a key corresponding to certificate_sha256_hash.',
      }),
    ),
    generatedStandaloneApks: t.Optional(
      t.Array(GeneratedStandaloneApkSchema, {
        description:
          'List of generated standalone APKs, signed with a key corresponding to certificate_sha256_hash.',
      }),
    ),
    generatedUniversalApk: t.Optional(GeneratedUniversalApkSchema),
  },
  {
    description:
      'Download metadata for split, standalone and universal APKs, as well as asset pack slices, signed with a given key.',
  },
)

export const GeneratedApksListResponseSchema = t.Object(
  {
    generatedApks: t.Optional(
      t.Array(GeneratedApksPerSigningKeySchema, {
        description: 'All generated APKs, grouped by the APK signing key.',
      }),
    ),
  },
  { description: 'Response to list generated APKs.' },
)

export const GrantSchema = t.Object(
  {
    appLevelPermissions: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'APP_LEVEL_PERMISSION_UNSPECIFIED',
            'CAN_ACCESS_APP',
            'CAN_VIEW_FINANCIAL_DATA',
            'CAN_MANAGE_PERMISSIONS',
            'CAN_REPLY_TO_REVIEWS',
            'CAN_MANAGE_PUBLIC_APKS',
            'CAN_MANAGE_TRACK_APKS',
            'CAN_MANAGE_TRACK_USERS',
            'CAN_MANAGE_PUBLIC_LISTING',
            'CAN_MANAGE_DRAFT_APPS',
            'CAN_MANAGE_ORDERS',
            'CAN_MANAGE_APP_CONTENT',
          ],
          { default: undefined },
        ),
        { description: 'The permissions granted to the user for this app.' },
      ),
    ),
    name: t.Optional(
      t.String({
        description:
          'Required. Resource name for this grant, following the pattern "developers/{developer}/users/{email}/grants/{package_name}". If this grant is for a draft app, the app ID will be used in this resource name instead of the package name.',
      }),
    ),
    packageName: t.Optional(
      t.String({
        description: 'Immutable. The package name of the app. This will be empty for draft apps.',
      }),
    ),
  },
  { description: 'An access grant resource.' },
)

export const ImageSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'A unique id representing this image.' })),
    sha1: t.Optional(t.String({ description: 'A sha1 hash of the image.' })),
    sha256: t.Optional(t.String({ description: 'A sha256 hash of the image.' })),
    url: t.Optional(t.String({ description: 'A URL that will serve a preview of the image.' })),
  },
  { description: 'An uploaded image. The resource for ImagesService.' },
)

export const ImagesDeleteAllResponseSchema = t.Object(
  { deleted: t.Optional(t.Array(ImageSchema, { description: 'The deleted images.' })) },
  { description: 'Response for deleting all images.' },
)

export const ImagesListResponseSchema = t.Object(
  { images: t.Optional(t.Array(ImageSchema, { description: 'All listed Images.' })) },
  { description: 'Response listing all images.' },
)

export const ImagesUploadResponseSchema = t.Object(
  { image: t.Optional(ImageSchema) },
  { description: 'Response for uploading an image.' },
)

export const InAppProductListingSchema = t.Object(
  {
    benefits: t.Optional(
      t.Array(t.String(), { description: 'Localized entitlement benefits for a subscription.' }),
    ),
    description: t.Optional(t.String({ description: 'Description for the store listing.' })),
    title: t.Optional(t.String({ description: 'Title for the store listing.' })),
  },
  { description: 'Store listing of a single in-app product.' },
)

export const RegionalTaxRateInfoSchema = t.Object(
  {
    eligibleForStreamingServiceTaxRate: t.Optional(
      t.Boolean({
        description:
          'You must tell us if your app contains streaming products to correctly charge US state and local sales tax. Field only supported in United States.',
      }),
    ),
    streamingTaxType: t.Optional(
      t.UnionEnum(
        [
          'STREAMING_TAX_TYPE_UNSPECIFIED',
          'STREAMING_TAX_TYPE_TELCO_VIDEO_RENTAL',
          'STREAMING_TAX_TYPE_TELCO_VIDEO_SALES',
          'STREAMING_TAX_TYPE_TELCO_VIDEO_MULTI_CHANNEL',
          'STREAMING_TAX_TYPE_TELCO_AUDIO_RENTAL',
          'STREAMING_TAX_TYPE_TELCO_AUDIO_SALES',
          'STREAMING_TAX_TYPE_TELCO_AUDIO_MULTI_CHANNEL',
        ],
        {
          description:
            'To collect communications or amusement taxes in the United States, choose the appropriate tax category. [Learn more](https://support.google.com/googleplay/android-developer/answer/10463498#streaming_tax).',
          default: undefined,
        },
      ),
    ),
    taxTier: t.Optional(
      t.UnionEnum(
        [
          'TAX_TIER_UNSPECIFIED',
          'TAX_TIER_BOOKS_1',
          'TAX_TIER_NEWS_1',
          'TAX_TIER_NEWS_2',
          'TAX_TIER_MUSIC_OR_AUDIO_1',
          'TAX_TIER_LIVE_OR_BROADCAST_1',
        ],
        {
          description:
            'Tax tier to specify reduced tax rate. Developers who sell digital news, magazines, newspapers, books, or audiobooks in various regions may be eligible for reduced tax rates. [Learn more](https://support.google.com/googleplay/android-developer/answer/10463498).',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Specified details about taxation in a given geographical region.' },
)

export const ManagedProductTaxAndComplianceSettingsSchema = t.Object(
  {
    eeaWithdrawalRightType: t.Optional(
      t.UnionEnum(
        [
          'WITHDRAWAL_RIGHT_TYPE_UNSPECIFIED',
          'WITHDRAWAL_RIGHT_DIGITAL_CONTENT',
          'WITHDRAWAL_RIGHT_SERVICE',
        ],
        {
          description:
            'Digital content or service classification for products distributed to users in the European Economic Area (EEA). The withdrawal regime under EEA consumer laws depends on this classification. Refer to the [Help Center article](https://support.google.com/googleplay/android-developer/answer/10463498) for more information.',
          default: undefined,
        },
      ),
    ),
    taxRateInfoByRegionCode: t.Optional(
      t.Record(t.String(), RegionalTaxRateInfoSchema, {
        description:
          'A mapping from region code to tax rate details. The keys are region codes as defined by Unicode\'s "CLDR".',
      }),
    ),
  },
  { description: 'Details about taxation and legal compliance for managed products.' },
)

export const SubscriptionTaxAndComplianceSettingsSchema = t.Object(
  {
    eeaWithdrawalRightType: t.Optional(
      t.UnionEnum(
        [
          'WITHDRAWAL_RIGHT_TYPE_UNSPECIFIED',
          'WITHDRAWAL_RIGHT_DIGITAL_CONTENT',
          'WITHDRAWAL_RIGHT_SERVICE',
        ],
        {
          description:
            'Digital content or service classification for products distributed to users in the European Economic Area (EEA). The withdrawal regime under EEA consumer laws depends on this classification. Refer to the [Help Center article](https://support.google.com/googleplay/android-developer/answer/10463498) for more information.',
          default: undefined,
        },
      ),
    ),
    taxRateInfoByRegionCode: t.Optional(
      t.Record(t.String(), RegionalTaxRateInfoSchema, {
        description:
          'A mapping from region code to tax rate details. The keys are region codes as defined by Unicode\'s "CLDR".',
      }),
    ),
  },
  {
    description:
      'Details about taxation, Google Play policy and legal compliance for subscription products.',
  },
)

export const InAppProductSchema = t.Object(
  {
    defaultLanguage: t.Optional(
      t.String({
        description: 'Default language of the localized data, as defined by BCP-47. e.g. "en-US".',
      }),
    ),
    defaultPrice: t.Optional(PriceSchema),
    gracePeriod: t.Optional(
      t.String({
        description:
          'Grace period of the subscription, specified in ISO 8601 format. Allows developers to give their subscribers a grace period when the payment for the new recurrence period is declined. Acceptable values are P0D (zero days), P3D (three days), P7D (seven days), P14D (14 days), and P30D (30 days).',
      }),
    ),
    listings: t.Optional(
      t.Record(t.String(), InAppProductListingSchema, {
        description:
          'List of localized title and description data. Map key is the language of the localized data, as defined by BCP-47, e.g. "en-US".',
      }),
    ),
    managedProductTaxesAndComplianceSettings: t.Optional(
      ManagedProductTaxAndComplianceSettingsSchema,
    ),
    packageName: t.Optional(t.String({ description: 'Package name of the parent app.' })),
    prices: t.Optional(
      t.Record(t.String(), PriceSchema, {
        description:
          'Prices per buyer region. None of these can be zero, as in-app products are never free. Map key is region code, as defined by ISO 3166-2.',
      }),
    ),
    purchaseType: t.Optional(
      t.UnionEnum(['purchaseTypeUnspecified', 'managedUser', 'subscription'], {
        description: 'The type of the product, e.g. a recurring subscription.',
        default: undefined,
      }),
    ),
    sku: t.Optional(
      t.String({ description: 'Stock-keeping-unit (SKU) of the product, unique within an app.' }),
    ),
    status: t.Optional(
      t.UnionEnum(['statusUnspecified', 'active', 'inactive'], {
        description: "The status of the product, e.g. whether it's active.",
        default: undefined,
      }),
    ),
    subscriptionPeriod: t.Optional(
      t.String({
        description:
          'Subscription period, specified in ISO 8601 format. Acceptable values are P1W (one week), P1M (one month), P3M (three months), P6M (six months), and P1Y (one year).',
      }),
    ),
    subscriptionTaxesAndComplianceSettings: t.Optional(SubscriptionTaxAndComplianceSettingsSchema),
    trialPeriod: t.Optional(
      t.String({
        description:
          'Trial period, specified in ISO 8601 format. Acceptable values are anything between P7D (seven days) and P999D (999 days).',
      }),
    ),
  },
  { description: 'An in-app product. The resource for InappproductsService.' },
)

export const PageInfoSchema = t.Object(
  {
    resultPerPage: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Maximum number of results returned in one page. ! The number of results included in the API response.',
      }),
    ),
    startIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Index of the first result returned in the current page.',
      }),
    ),
    totalResults: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Total number of results available on the backend ! The total number of results in the result set.',
      }),
    ),
  },
  {
    description:
      'Information about the current page. List operations that supports paging return only one "page" of results. This protocol buffer message describes the page that has been returned.',
  },
)

export const TokenPaginationSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          "Tokens to pass to the standard list field 'page_token'. Whenever available, tokens are preferred over manipulating start_index.",
      }),
    ),
    previousPageToken: t.Optional(t.String()),
  },
  {
    description:
      'Pagination information returned by a List operation when token pagination is enabled. List operations that supports paging return only one "page" of results. This protocol buffer message describes the page that has been returned. When using token pagination, clients should use the next/previous token to get another page of the result. The presence or absence of next/previous token indicates whether a next/previous page is available and provides a mean of accessing this page. ListRequest.page_token should be set to either next_page_token or previous_page_token to access another page.',
  },
)

export const InappproductsListResponseSchema = t.Object(
  {
    inappproduct: t.Optional(t.Array(InAppProductSchema, { description: 'All in-app products.' })),
    kind: t.Optional(
      t.String({
        description: 'The kind of this response ("androidpublisher#inappproductsListResponse").',
      }),
    ),
    pageInfo: t.Optional(PageInfoSchema),
    tokenPagination: t.Optional(TokenPaginationSchema),
  },
  { description: 'Response listing all in-app products.' },
)

export const InternalAppSharingArtifactSchema = t.Object(
  {
    certificateFingerprint: t.Optional(
      t.String({
        description:
          'The sha256 fingerprint of the certificate used to sign the generated artifact.',
      }),
    ),
    downloadUrl: t.Optional(
      t.String({
        description:
          'The download URL generated for the uploaded artifact. Users that are authorized to download can follow the link to the Play Store app to install it.',
      }),
    ),
    sha256: t.Optional(
      t.String({
        description:
          'The sha256 hash of the artifact represented as a lowercase hexadecimal number, matching the output of the sha256sum command.',
      }),
    ),
  },
  {
    description:
      'An artifact resource which gets created when uploading an APK or Android App Bundle through internal app sharing.',
  },
)

export const IntroductoryPriceInfoSchema = t.Object(
  {
    introductoryPriceAmountMicros: t.Optional(
      t.String({
        description:
          'Introductory price of the subscription, not including tax. The currency is the same as price_currency_code. Price is expressed in micro-units, where 1,000,000 micro-units represents one unit of the currency. For example, if the subscription price is €1.99, price_amount_micros is 1990000.',
      }),
    ),
    introductoryPriceCurrencyCode: t.Optional(
      t.String({
        description:
          'ISO 4217 currency code for the introductory subscription price. For example, if the price is specified in British pounds sterling, price_currency_code is "GBP".',
      }),
    ),
    introductoryPriceCycles: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of billing period to offer introductory pricing.',
      }),
    ),
    introductoryPricePeriod: t.Optional(
      t.String({
        description:
          'Introductory price period, specified in ISO 8601 format. Common values are (but not limited to) "P1W" (one week), "P1M" (one month), "P3M" (three months), "P6M" (six months), and "P1Y" (one year).',
      }),
    ),
  },
  { description: 'Contains the introductory price information for a subscription.' },
)

export const ListDeviceTierConfigsResponseSchema = t.Object(
  {
    deviceTierConfigs: t.Optional(
      t.Array(DeviceTierConfigSchema, {
        description: 'Device tier configs created by the developer.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  { description: 'Response listing existing device tier configs.' },
)

export const OtherRegionsSubscriptionOfferConfigSchema = t.Object(
  {
    otherRegionsNewSubscriberAvailability: t.Optional(
      t.Boolean({
        description:
          'Whether the subscription offer in any new locations Play may launch in the future. If not specified, this will default to false.',
      }),
    ),
  },
  {
    description:
      'Configuration for any new locations Play may launch in specified on a subscription offer.',
  },
)

export const OtherRegionsSubscriptionOfferPhasePricesSchema = t.Object(
  { eurPrice: t.Optional(MoneySchema), usdPrice: t.Optional(MoneySchema) },
  { description: 'Pricing information for any new locations Play may launch in.' },
)

export const OtherRegionsSubscriptionOfferPhaseConfigSchema = t.Object(
  {
    absoluteDiscounts: t.Optional(OtherRegionsSubscriptionOfferPhasePricesSchema),
    otherRegionsPrices: t.Optional(OtherRegionsSubscriptionOfferPhasePricesSchema),
    relativeDiscount: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The fraction of the base plan price prorated over the phase duration that the user pays for this offer phase. For example, if the base plan price for this region is $12 for a period of 1 year, then a 50% discount for a phase of a duration of 3 months would correspond to a price of $1.50. The discount must be specified as a fraction strictly larger than 0 and strictly smaller than 1. The resulting price will be rounded to the nearest billable unit (e.g. cents for USD). The relative discount is considered invalid if the discounted price ends up being smaller than the minimum price allowed in any new locations Play may launch in.',
      }),
    ),
  },
  {
    description: 'Configuration for any new locations Play may launch in for a single offer phase.',
  },
)

export const RegionalSubscriptionOfferPhaseConfigSchema = t.Object(
  {
    absoluteDiscount: t.Optional(MoneySchema),
    price: t.Optional(MoneySchema),
    regionCode: t.Optional(
      t.String({ description: 'Required. Immutable. The region to which this config applies.' }),
    ),
    relativeDiscount: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The fraction of the base plan price prorated over the phase duration that the user pays for this offer phase. For example, if the base plan price for this region is $12 for a period of 1 year, then a 50% discount for a phase of a duration of 3 months would correspond to a price of $1.50. The discount must be specified as a fraction strictly larger than 0 and strictly smaller than 1. The resulting price will be rounded to the nearest billable unit (e.g. cents for USD). The relative discount is considered invalid if the discounted price ends up being smaller than the minimum price allowed in this region.',
      }),
    ),
  },
  { description: 'Configuration for a single phase of a subscription offer in a single region.' },
)

export const SubscriptionOfferPhaseSchema = t.Object(
  {
    duration: t.Optional(
      t.String({
        description:
          'Required. The duration of a single recurrence of this phase. Specified in ISO 8601 format.',
      }),
    ),
    otherRegionsConfig: t.Optional(OtherRegionsSubscriptionOfferPhaseConfigSchema),
    recurrenceCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Required. The number of times this phase repeats. If this offer phase is not free, each recurrence charges the user the price of this offer phase.',
      }),
    ),
    regionalConfigs: t.Optional(
      t.Array(RegionalSubscriptionOfferPhaseConfigSchema, {
        description:
          'Required. The region-specific configuration of this offer phase. This list must contain exactly one entry for each region for which the subscription offer has a regional config.',
      }),
    ),
  },
  { description: 'A single phase of a subscription offer.' },
)

export const RegionalSubscriptionOfferConfigSchema = t.Object(
  {
    newSubscriberAvailability: t.Optional(
      t.Boolean({
        description:
          'Whether the subscription offer in the specified region is available for new subscribers. Existing subscribers will not have their subscription cancelled if this value is set to false. If not specified, this will default to false.',
      }),
    ),
    regionCode: t.Optional(
      t.String({
        description:
          'Required. Immutable. Region code this configuration applies to, as defined by ISO 3166-2, e.g. "US".',
      }),
    ),
  },
  { description: 'Configuration for a subscription offer in a single region.' },
)

export const UpgradeTargetingRuleSchema = t.Object(
  {
    billingPeriodDuration: t.Optional(
      t.String({
        description:
          'The specific billing period duration, specified in ISO 8601 format, that a user must be currently subscribed to to be eligible for this rule. If not specified, users subscribed to any billing period are matched.',
      }),
    ),
    oncePerUser: t.Optional(
      t.Boolean({
        description:
          'Limit this offer to only once per user. If set to true, a user can never be eligible for this offer again if they ever subscribed to this offer.',
      }),
    ),
    scope: t.Optional(TargetingRuleScopeSchema),
  },
  {
    description:
      'Represents a targeting rule of the form: User currently has {scope} [with billing period {billing_period}].',
  },
)

export const SubscriptionOfferTargetingSchema = t.Object(
  {
    acquisitionRule: t.Optional(AcquisitionTargetingRuleSchema),
    upgradeRule: t.Optional(UpgradeTargetingRuleSchema),
  },
  { description: 'Defines the rule a user needs to satisfy to receive this offer.' },
)

export const SubscriptionOfferSchema = t.Object(
  {
    basePlanId: t.Optional(
      t.String({
        description:
          'Required. Immutable. The ID of the base plan to which this offer is an extension.',
      }),
    ),
    offerId: t.Optional(
      t.String({
        description:
          'Required. Immutable. Unique ID of this subscription offer. Must be unique within the base plan.',
      }),
    ),
    offerTags: t.Optional(
      t.Array(OfferTagSchema, {
        description:
          'List of up to 20 custom tags specified for this offer, and returned to the app through the billing library.',
      }),
    ),
    otherRegionsConfig: t.Optional(OtherRegionsSubscriptionOfferConfigSchema),
    packageName: t.Optional(
      t.String({
        description:
          'Required. Immutable. The package name of the app the parent subscription belongs to.',
      }),
    ),
    phases: t.Optional(
      t.Array(SubscriptionOfferPhaseSchema, {
        description:
          'Required. The phases of this subscription offer. Must contain at least one entry, and may contain at most five. Users will always receive all these phases in the specified order. Phases may not be added, removed, or reordered after initial creation.',
      }),
    ),
    productId: t.Optional(
      t.String({
        description:
          'Required. Immutable. The ID of the parent subscription this offer belongs to.',
      }),
    ),
    regionalConfigs: t.Optional(
      t.Array(RegionalSubscriptionOfferConfigSchema, {
        description:
          'Required. The region-specific configuration of this offer. Must contain at least one entry.',
      }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'DRAFT', 'ACTIVE', 'INACTIVE'], {
        description:
          'Output only. The current state of this offer. Can be changed using Activate and Deactivate actions. NB: the base plan state supersedes this state, so an active offer may not be available if the base plan is not active.',
        readOnly: true,
        default: undefined,
      }),
    ),
    targeting: t.Optional(SubscriptionOfferTargetingSchema),
  },
  { description: 'A single, temporary offer' },
)

export const ListSubscriptionOffersResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    subscriptionOffers: t.Optional(
      t.Array(SubscriptionOfferSchema, {
        description: 'The subscription offers from the specified subscription.',
      }),
    ),
  },
  { description: 'Response message for ListSubscriptionOffers.' },
)

export const SubscriptionListingSchema = t.Object(
  {
    benefits: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of benefits shown to the user on platforms such as the Play Store and in restoration flows in the language of this listing. Plain text. Ordered list of at most four benefits.',
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'The description of this subscription in the language of this listing. Maximum length - 80 characters. Plain text.',
      }),
    ),
    languageCode: t.Optional(
      t.String({
        description: 'Required. The language of this listing, as defined by BCP-47, e.g. "en-US".',
      }),
    ),
    title: t.Optional(
      t.String({
        description:
          'Required. The title of this subscription in the language of this listing. Plain text.',
      }),
    ),
  },
  { description: 'The consumer-visible metadata of a subscription.' },
)

export const SubscriptionSchema = t.Object(
  {
    archived: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Whether this subscription is archived. Archived subscriptions are not available to any subscriber any longer, cannot be updated, and are not returned in list requests unless the show archived flag is passed in.',
        readOnly: true,
      }),
    ),
    basePlans: t.Optional(
      t.Array(BasePlanSchema, {
        description:
          'The set of base plans for this subscription. Represents the prices and duration of the subscription if no other offers apply.',
      }),
    ),
    listings: t.Optional(
      t.Array(SubscriptionListingSchema, {
        description:
          'Required. List of localized listings for this subscription. Must contain at least an entry for the default language of the parent app.',
      }),
    ),
    packageName: t.Optional(
      t.String({ description: 'Immutable. Package name of the parent app.' }),
    ),
    productId: t.Optional(
      t.String({
        description:
          'Immutable. Unique product ID of the product. Unique within the parent app. Product IDs must be composed of lower-case letters (a-z), numbers (0-9), underscores (_) and dots (.). It must start with a lower-case letter or number, and be between 1 and 40 (inclusive) characters in length.',
      }),
    ),
    taxAndComplianceSettings: t.Optional(SubscriptionTaxAndComplianceSettingsSchema),
  },
  { description: 'A single subscription for an app.' },
)

export const ListSubscriptionsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    subscriptions: t.Optional(
      t.Array(SubscriptionSchema, { description: 'The subscriptions from the specified app.' }),
    ),
  },
  { description: 'Response message for ListSubscriptions.' },
)

export const UserSchema = t.Object(
  {
    accessState: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'ACCESS_STATE_UNSPECIFIED',
          'INVITED',
          'INVITATION_EXPIRED',
          'ACCESS_GRANTED',
          'ACCESS_EXPIRED',
        ],
        {
          description: "Output only. The state of the user's access to the Play Console.",
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    developerAccountPermissions: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'DEVELOPER_LEVEL_PERMISSION_UNSPECIFIED',
            'CAN_SEE_ALL_APPS',
            'CAN_VIEW_FINANCIAL_DATA_GLOBAL',
            'CAN_MANAGE_PERMISSIONS_GLOBAL',
            'CAN_EDIT_GAMES_GLOBAL',
            'CAN_PUBLISH_GAMES_GLOBAL',
            'CAN_REPLY_TO_REVIEWS_GLOBAL',
            'CAN_MANAGE_PUBLIC_APKS_GLOBAL',
            'CAN_MANAGE_TRACK_APKS_GLOBAL',
            'CAN_MANAGE_TRACK_USERS_GLOBAL',
            'CAN_MANAGE_PUBLIC_LISTING_GLOBAL',
            'CAN_MANAGE_DRAFT_APPS_GLOBAL',
            'CAN_CREATE_MANAGED_PLAY_APPS_GLOBAL',
            'CAN_CHANGE_MANAGED_PLAY_SETTING_GLOBAL',
            'CAN_MANAGE_ORDERS_GLOBAL',
            'CAN_MANAGE_APP_CONTENT_GLOBAL',
          ],
          { default: undefined },
        ),
        { description: 'Permissions for the user which apply across the developer account.' },
      ),
    ),
    email: t.Optional(t.String({ description: "Immutable. The user's email address." })),
    expirationTime: t.Optional(
      t.String({
        description:
          "The time at which the user's access expires, if set. When setting this value, it must always be in the future.",
      }),
    ),
    grants: t.ReadonlyOptional(
      t.Array(GrantSchema, {
        description: 'Output only. Per-app permissions for the user.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Required. Resource name for this user, following the pattern "developers/{developer}/users/{email}".',
      }),
    ),
    partial: t.ReadonlyOptional(
      t.Boolean({
        description:
          "Output only. Whether there are more permissions for the user that are not represented here. This can happen if the caller does not have permission to manage all apps in the account. This is also `true` if this user is the account owner. If this field is `true`, it should be taken as a signal that this user cannot be fully managed via the API. That is, the API caller is not be able to manage all of the permissions this user holds, either because it doesn't know about them or because the user is the account owner.",
        readOnly: true,
      }),
    ),
  },
  { description: 'A user resource.' },
)

export const ListUsersResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to pass to subsequent calls in order to retrieve subsequent results. This will not be set if there are no more results to return.',
      }),
    ),
    users: t.Optional(t.Array(UserSchema, { description: 'The resulting users.' })),
  },
  { description: 'A response containing one or more users with access to an account.' },
)

export const ListingSchema = t.Object(
  {
    fullDescription: t.Optional(t.String({ description: 'Full description of the app.' })),
    language: t.Optional(
      t.String({
        description:
          'Language localization code (a BCP-47 language tag; for example, "de-AT" for Austrian German).',
      }),
    ),
    shortDescription: t.Optional(t.String({ description: 'Short description of the app.' })),
    title: t.Optional(t.String({ description: 'Localized title of the app.' })),
    video: t.Optional(t.String({ description: 'URL of a promotional YouTube video for the app.' })),
  },
  { description: 'A localized store listing. The resource for ListingsService.' },
)

export const ListingsListResponseSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description: 'The kind of this response ("androidpublisher#listingsListResponse").',
      }),
    ),
    listings: t.Optional(t.Array(ListingSchema, { description: 'All localized listings.' })),
  },
  { description: 'Response listing all localized listings.' },
)

export const LocalizedTextSchema = t.Object(
  {
    language: t.Optional(
      t.String({
        description:
          'Language localization code (a BCP-47 language tag; for example, "de-AT" for Austrian German).',
      }),
    ),
    text: t.Optional(t.String({ description: 'The text in the given language.' })),
  },
  { description: 'Localized text in given language.' },
)

export const RegionalPriceMigrationConfigSchema = t.Object(
  {
    oldestAllowedPriceVersionTime: t.Optional(
      t.String({
        description:
          'Required. The cutoff time for historical prices that subscribers can remain paying. Subscribers who are on a price that was created before this cutoff time will be migrated to the currently-offered price. These subscribers will receive a notification that they will be paying a different price. Subscribers who do not agree to the new price will have their subscription ended at the next renewal.',
      }),
    ),
    regionCode: t.Optional(
      t.String({
        description:
          'Required. Region code this configuration applies to, as defined by ISO 3166-2, e.g. "US".',
      }),
    ),
  },
  { description: 'Configuration for a price migration.' },
)

export const RegionsVersionSchema = t.Object(
  {
    version: t.Optional(
      t.String({
        description:
          'Required. A string representing version of the available regions being used for the specified resource. The current version is 2022/02.',
      }),
    ),
  },
  { description: 'The version of the available regions being used for the specified resource.' },
)

export const MigrateBasePlanPricesRequestSchema = t.Object(
  {
    regionalPriceMigrations: t.Optional(
      t.Array(RegionalPriceMigrationConfigSchema, {
        description: 'Required. The regional prices to update.',
      }),
    ),
    regionsVersion: t.Optional(RegionsVersionSchema),
  },
  { description: 'Request message for MigrateBasePlanPrices.' },
)

export const MigrateBasePlanPricesResponseSchema = t.Object(
  {},
  { description: 'Response message for MigrateBasePlanPrices.' },
)

export const OfferDetailsSchema = t.Object(
  {
    basePlanId: t.Optional(
      t.String({ description: 'The base plan ID. Present for all base plan and offers.' }),
    ),
    offerId: t.Optional(
      t.String({ description: 'The offer ID. Only present for discounted offers.' }),
    ),
    offerTags: t.Optional(
      t.Array(t.String(), {
        description:
          'The latest offer tags associated with the offer. It includes tags inherited from the base plan.',
      }),
    ),
  },
  { description: 'Offer details information related to a purchase line item.' },
)

export const PartialRefundSchema = t.Object(
  {
    refundId: t.Optional(
      t.String({
        description:
          'Required. A unique id distinguishing this partial refund. If the refund is successful, subsequent refunds with the same id will fail. Must be unique across refunds for one individual transaction.',
      }),
    ),
    refundPreTaxAmount: t.Optional(PriceSchema),
  },
  { description: 'A partial refund of a transaction.' },
)

export const PausedStateContextSchema = t.Object(
  {
    autoResumeTime: t.Optional(
      t.String({ description: 'Time at which the subscription will be automatically resumed.' }),
    ),
  },
  { description: 'Information specific to a subscription in paused state.' },
)

export const PrepaidPlanSchema = t.Object(
  {
    allowExtendAfterTime: t.Optional(
      t.String({
        description:
          'If present, this is the time after which top up purchases are allowed for the prepaid plan. Will not be present for expired prepaid plans.',
      }),
    ),
  },
  { description: 'Information related to a prepaid plan.' },
)

export const ProductPurchaseSchema = t.Object(
  {
    acknowledgementState: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The acknowledgement state of the inapp product. Possible values are: 0. Yet to be acknowledged 1. Acknowledged',
      }),
    ),
    consumptionState: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The consumption state of the inapp product. Possible values are: 0. Yet to be consumed 1. Consumed',
      }),
    ),
    developerPayload: t.Optional(
      t.String({
        description:
          'A developer-specified string that contains supplemental information about an order.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'This kind represents an inappPurchase object in the androidpublisher service.',
      }),
    ),
    obfuscatedExternalAccountId: t.Optional(
      t.String({
        description:
          "An obfuscated version of the id that is uniquely associated with the user's account in your app. Only present if specified using https://developer.android.com/reference/com/android/billingclient/api/BillingFlowParams.Builder#setobfuscatedaccountid when the purchase was made.",
      }),
    ),
    obfuscatedExternalProfileId: t.Optional(
      t.String({
        description:
          "An obfuscated version of the id that is uniquely associated with the user's profile in your app. Only present if specified using https://developer.android.com/reference/com/android/billingclient/api/BillingFlowParams.Builder#setobfuscatedprofileid when the purchase was made.",
      }),
    ),
    orderId: t.Optional(
      t.String({ description: 'The order id associated with the purchase of the inapp product.' }),
    ),
    productId: t.Optional(t.String({ description: 'The inapp product SKU. May not be present.' })),
    purchaseState: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The purchase state of the order. Possible values are: 0. Purchased 1. Canceled 2. Pending',
      }),
    ),
    purchaseTimeMillis: t.Optional(
      t.String({
        description:
          'The time the product was purchased, in milliseconds since the epoch (Jan 1, 1970).',
      }),
    ),
    purchaseToken: t.Optional(
      t.String({
        description: 'The purchase token generated to identify this purchase. May not be present.',
      }),
    ),
    purchaseType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The type of purchase of the inapp product. This field is only set if this purchase was not made using the standard in-app billing flow. Possible values are: 0. Test (i.e. purchased from a license testing account) 1. Promo (i.e. purchased using a promo code) 2. Rewarded (i.e. from watching a video ad instead of paying)',
      }),
    ),
    quantity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The quantity associated with the purchase of the inapp product. If not present, the quantity is 1.',
      }),
    ),
    regionCode: t.Optional(
      t.String({
        description:
          'ISO 3166-1 alpha-2 billing region code of the user at the time the product was granted.',
      }),
    ),
  },
  {
    description:
      "A ProductPurchase resource indicates the status of a user's inapp product purchase.",
  },
)

export const ProductPurchasesAcknowledgeRequestSchema = t.Object(
  { developerPayload: t.Optional(t.String({ description: 'Payload to attach to the purchase.' })) },
  { description: 'Request for the product.purchases.acknowledge API.' },
)

export const RefundExternalTransactionRequestSchema = t.Object(
  {
    fullRefund: t.Optional(FullRefundSchema),
    partialRefund: t.Optional(PartialRefundSchema),
    refundTime: t.Optional(
      t.String({ description: 'Required. The time that the transaction was refunded.' }),
    ),
  },
  { description: 'A request to refund an existing external transaction.' },
)

export const ReviewSchema = t.Object(
  {
    authorName: t.Optional(t.String({ description: 'The name of the user who wrote the review.' })),
    comments: t.Optional(
      t.Array(CommentSchema, {
        description: 'A repeated field containing comments for the review.',
      }),
    ),
    reviewId: t.Optional(t.String({ description: 'Unique identifier for this review.' })),
  },
  { description: 'An Android app review.' },
)

export const ReviewReplyResultSchema = t.Object(
  {
    lastEdited: t.Optional(TimestampSchema),
    replyText: t.Optional(t.String({ description: 'The reply text that was applied.' })),
  },
  { description: 'The result of replying/updating a reply to review.' },
)

export const ReviewsListResponseSchema = t.Object(
  {
    pageInfo: t.Optional(PageInfoSchema),
    reviews: t.Optional(t.Array(ReviewSchema, { description: 'List of reviews.' })),
    tokenPagination: t.Optional(TokenPaginationSchema),
  },
  { description: 'Response listing reviews.' },
)

export const ReviewsReplyRequestSchema = t.Object(
  {
    replyText: t.Optional(
      t.String({
        description:
          'The text to set as the reply. Replies of more than approximately 350 characters will be rejected. HTML tags will be stripped.',
      }),
    ),
  },
  { description: 'Request to reply to review or update existing reply.' },
)

export const ReviewsReplyResponseSchema = t.Object(
  { result: t.Optional(ReviewReplyResultSchema) },
  { description: 'Response on status of replying to a review.' },
)

export const SubscribeWithGoogleInfoSchema = t.Object(
  {
    emailAddress: t.Optional(
      t.String({
        description: 'The email address of the user when the subscription was purchased.',
      }),
    ),
    familyName: t.Optional(
      t.String({ description: 'The family name of the user when the subscription was purchased.' }),
    ),
    givenName: t.Optional(
      t.String({ description: 'The given name of the user when the subscription was purchased.' }),
    ),
    profileId: t.Optional(
      t.String({
        description: 'The Google profile id of the user when the subscription was purchased.',
      }),
    ),
    profileName: t.Optional(
      t.String({
        description: 'The profile name of the user when the subscription was purchased.',
      }),
    ),
  },
  { description: "Information associated with purchases made with 'Subscribe with Google'." },
)

export const SubscriptionCancelSurveyResultSchema = t.Object(
  {
    cancelSurveyReason: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The cancellation reason the user chose in the survey. Possible values are: 0. Other 1. I don't use this service enough 2. Technical issues 3. Cost-related reasons 4. I found a better app",
      }),
    ),
    userInputCancelReason: t.Optional(
      t.String({
        description:
          'The customized input cancel reason from the user. Only present when cancelReason is 0.',
      }),
    ),
  },
  {
    description:
      'Information provided by the user when they complete the subscription cancellation flow (cancellation reason survey).',
  },
)

export const SubscriptionDeferralInfoSchema = t.Object(
  {
    desiredExpiryTimeMillis: t.Optional(
      t.String({
        description:
          'The desired next expiry time to assign to the subscription, in milliseconds since the Epoch. The given time must be later/greater than the current expiry time for the subscription.',
      }),
    ),
    expectedExpiryTimeMillis: t.Optional(
      t.String({
        description:
          'The expected expiry time for the subscription. If the current expiry time for the subscription is not the value specified here, the deferral will not occur.',
      }),
    ),
  },
  {
    description:
      'A SubscriptionDeferralInfo contains the data needed to defer a subscription purchase to a future expiry time.',
  },
)

export const SubscriptionPriceChangeSchema = t.Object(
  {
    newPrice: t.Optional(PriceSchema),
    state: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The current state of the price change. Possible values are: 0. Outstanding: State for a pending price change waiting for the user to agree. In this state, you can optionally seek confirmation from the user using the In-App API. 1. Accepted: State for an accepted price change that the subscription will renew with unless it's canceled. The price change takes effect on a future date when the subscription renews. Note that the change might not occur when the subscription is renewed next.",
      }),
    ),
  },
  {
    description:
      'Contains the price change information for a subscription that can be used to control the user journey for the price change in the app. This can be in the form of seeking confirmation from the user or tailoring the experience for a successful conversion.',
  },
)

export const SubscriptionPurchaseSchema = t.Object(
  {
    acknowledgementState: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The acknowledgement state of the subscription product. Possible values are: 0. Yet to be acknowledged 1. Acknowledged',
      }),
    ),
    autoRenewing: t.Optional(
      t.Boolean({
        description:
          'Whether the subscription will automatically be renewed when it reaches its current expiry time.',
      }),
    ),
    autoResumeTimeMillis: t.Optional(
      t.String({
        description:
          'Time at which the subscription will be automatically resumed, in milliseconds since the Epoch. Only present if the user has requested to pause the subscription.',
      }),
    ),
    cancelReason: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The reason why a subscription was canceled or is not auto-renewing. Possible values are: 0. User canceled the subscription 1. Subscription was canceled by the system, for example because of a billing problem 2. Subscription was replaced with a new subscription 3. Subscription was canceled by the developer',
      }),
    ),
    cancelSurveyResult: t.Optional(SubscriptionCancelSurveyResultSchema),
    countryCode: t.Optional(
      t.String({
        description:
          'ISO 3166-1 alpha-2 billing country/region code of the user at the time the subscription was granted.',
      }),
    ),
    developerPayload: t.Optional(
      t.String({
        description:
          'A developer-specified string that contains supplemental information about an order.',
      }),
    ),
    emailAddress: t.Optional(
      t.String({
        description:
          "The email address of the user when the subscription was purchased. Only present for purchases made with 'Subscribe with Google'.",
      }),
    ),
    expiryTimeMillis: t.Optional(
      t.String({
        description: 'Time at which the subscription will expire, in milliseconds since the Epoch.',
      }),
    ),
    externalAccountId: t.Optional(
      t.String({
        description:
          'User account identifier in the third-party service. Only present if account linking happened as part of the subscription purchase flow.',
      }),
    ),
    familyName: t.Optional(
      t.String({
        description:
          "The family name of the user when the subscription was purchased. Only present for purchases made with 'Subscribe with Google'.",
      }),
    ),
    givenName: t.Optional(
      t.String({
        description:
          "The given name of the user when the subscription was purchased. Only present for purchases made with 'Subscribe with Google'.",
      }),
    ),
    introductoryPriceInfo: t.Optional(IntroductoryPriceInfoSchema),
    kind: t.Optional(
      t.String({
        description:
          'This kind represents a subscriptionPurchase object in the androidpublisher service.',
      }),
    ),
    linkedPurchaseToken: t.Optional(
      t.String({
        description:
          'The purchase token of the originating purchase if this subscription is one of the following: 0. Re-signup of a canceled but non-lapsed subscription 1. Upgrade/downgrade from a previous subscription For example, suppose a user originally signs up and you receive purchase token X, then the user cancels and goes through the resignup flow (before their subscription lapses) and you receive purchase token Y, and finally the user upgrades their subscription and you receive purchase token Z. If you call this API with purchase token Z, this field will be set to Y. If you call this API with purchase token Y, this field will be set to X. If you call this API with purchase token X, this field will not be set.',
      }),
    ),
    obfuscatedExternalAccountId: t.Optional(
      t.String({
        description:
          "An obfuscated version of the id that is uniquely associated with the user's account in your app. Present for the following purchases: * If account linking happened as part of the subscription purchase flow. * It was specified using https://developer.android.com/reference/com/android/billingclient/api/BillingFlowParams.Builder#setobfuscatedaccountid when the purchase was made.",
      }),
    ),
    obfuscatedExternalProfileId: t.Optional(
      t.String({
        description:
          "An obfuscated version of the id that is uniquely associated with the user's profile in your app. Only present if specified using https://developer.android.com/reference/com/android/billingclient/api/BillingFlowParams.Builder#setobfuscatedprofileid when the purchase was made.",
      }),
    ),
    orderId: t.Optional(
      t.String({
        description:
          'The order id of the latest recurring order associated with the purchase of the subscription. If the subscription was canceled because payment was declined, this will be the order id from the payment declined order.',
      }),
    ),
    paymentState: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The payment state of the subscription. Possible values are: 0. Payment pending 1. Payment received 2. Free trial 3. Pending deferred upgrade/downgrade Not present for canceled, expired subscriptions.',
      }),
    ),
    priceAmountMicros: t.Optional(
      t.String({
        description:
          "Price of the subscription, For tax exclusive countries, the price doesn't include tax. For tax inclusive countries, the price includes tax. Price is expressed in micro-units, where 1,000,000 micro-units represents one unit of the currency. For example, if the subscription price is €1.99, price_amount_micros is 1990000.",
      }),
    ),
    priceChange: t.Optional(SubscriptionPriceChangeSchema),
    priceCurrencyCode: t.Optional(
      t.String({
        description:
          'ISO 4217 currency code for the subscription price. For example, if the price is specified in British pounds sterling, price_currency_code is "GBP".',
      }),
    ),
    profileId: t.Optional(
      t.String({
        description:
          "The Google profile id of the user when the subscription was purchased. Only present for purchases made with 'Subscribe with Google'.",
      }),
    ),
    profileName: t.Optional(
      t.String({
        description:
          "The profile name of the user when the subscription was purchased. Only present for purchases made with 'Subscribe with Google'.",
      }),
    ),
    promotionCode: t.Optional(
      t.String({
        description:
          'The promotion code applied on this purchase. This field is only set if a vanity code promotion is applied when the subscription was purchased.',
      }),
    ),
    promotionType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The type of promotion applied on this purchase. This field is only set if a promotion is applied when the subscription was purchased. Possible values are: 0. One time code 1. Vanity code',
      }),
    ),
    purchaseType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The type of purchase of the subscription. This field is only set if this purchase was not made using the standard in-app billing flow. Possible values are: 0. Test (i.e. purchased from a license testing account) 1. Promo (i.e. purchased using a promo code)',
      }),
    ),
    startTimeMillis: t.Optional(
      t.String({
        description: 'Time at which the subscription was granted, in milliseconds since the Epoch.',
      }),
    ),
    userCancellationTimeMillis: t.Optional(
      t.String({
        description:
          'The time at which the subscription was canceled by the user, in milliseconds since the epoch. Only present if cancelReason is 0.',
      }),
    ),
  },
  {
    description:
      "A SubscriptionPurchase resource indicates the status of a user's subscription purchase.",
  },
)

export const SubscriptionPurchaseLineItemSchema = t.Object(
  {
    autoRenewingPlan: t.Optional(AutoRenewingPlanSchema),
    expiryTime: t.Optional(
      t.String({
        description:
          'Time at which the subscription expired or will expire unless the access is extended (ex. renews).',
      }),
    ),
    offerDetails: t.Optional(OfferDetailsSchema),
    prepaidPlan: t.Optional(PrepaidPlanSchema),
    productId: t.Optional(
      t.String({ description: "The purchased product ID (for example, 'monthly001')." }),
    ),
  },
  { description: 'Item-level info for a subscription purchase.' },
)

export const TestPurchaseSchema = t.Object(
  {},
  { description: 'Whether this subscription purchase is a test purchase.' },
)

export const SubscriptionPurchaseV2Schema = t.Object(
  {
    acknowledgementState: t.Optional(
      t.UnionEnum(
        [
          'ACKNOWLEDGEMENT_STATE_UNSPECIFIED',
          'ACKNOWLEDGEMENT_STATE_PENDING',
          'ACKNOWLEDGEMENT_STATE_ACKNOWLEDGED',
        ],
        { description: 'The acknowledgement state of the subscription.', default: undefined },
      ),
    ),
    canceledStateContext: t.Optional(CanceledStateContextSchema),
    externalAccountIdentifiers: t.Optional(ExternalAccountIdentifiersSchema),
    kind: t.Optional(
      t.String({
        description:
          'This kind represents a SubscriptionPurchaseV2 object in the androidpublisher service.',
      }),
    ),
    latestOrderId: t.Optional(
      t.String({
        description:
          'The order id of the latest order associated with the purchase of the subscription. For autoRenewing subscription, this is the order id of signup order if it is not renewed yet, or the last recurring order id (success, pending, or declined order). For prepaid subscription, this is the order id associated with the queried purchase token.',
      }),
    ),
    lineItems: t.Optional(
      t.Array(SubscriptionPurchaseLineItemSchema, {
        description:
          'Item-level info for a subscription purchase. The items in the same purchase should be either all with AutoRenewingPlan or all with PrepaidPlan.',
      }),
    ),
    linkedPurchaseToken: t.Optional(
      t.String({
        description:
          'The purchase token of the old subscription if this subscription is one of the following: * Re-signup of a canceled but non-lapsed subscription * Upgrade/downgrade from a previous subscription. * Convert from prepaid to auto renewing subscription. * Convert from an auto renewing subscription to prepaid. * Topup a prepaid subscription.',
      }),
    ),
    pausedStateContext: t.Optional(PausedStateContextSchema),
    regionCode: t.Optional(
      t.String({
        description:
          'ISO 3166-1 alpha-2 billing country/region code of the user at the time the subscription was granted.',
      }),
    ),
    startTime: t.Optional(
      t.String({
        description:
          'Time at which the subscription was granted. Not set for pending subscriptions (subscription was created but awaiting payment during signup).',
      }),
    ),
    subscribeWithGoogleInfo: t.Optional(SubscribeWithGoogleInfoSchema),
    subscriptionState: t.Optional(
      t.UnionEnum(
        [
          'SUBSCRIPTION_STATE_UNSPECIFIED',
          'SUBSCRIPTION_STATE_PENDING',
          'SUBSCRIPTION_STATE_ACTIVE',
          'SUBSCRIPTION_STATE_PAUSED',
          'SUBSCRIPTION_STATE_IN_GRACE_PERIOD',
          'SUBSCRIPTION_STATE_ON_HOLD',
          'SUBSCRIPTION_STATE_CANCELED',
          'SUBSCRIPTION_STATE_EXPIRED',
        ],
        { description: 'The current state of the subscription.', default: undefined },
      ),
    ),
    testPurchase: t.Optional(TestPurchaseSchema),
  },
  { description: "Indicates the status of a user's subscription purchase." },
)

export const SubscriptionPurchasesAcknowledgeRequestSchema = t.Object(
  { developerPayload: t.Optional(t.String({ description: 'Payload to attach to the purchase.' })) },
  { description: 'Request for the purchases.subscriptions.acknowledge API.' },
)

export const SubscriptionPurchasesDeferRequestSchema = t.Object(
  { deferralInfo: t.Optional(SubscriptionDeferralInfoSchema) },
  { description: 'Request for the purchases.subscriptions.defer API.' },
)

export const SubscriptionPurchasesDeferResponseSchema = t.Object(
  {
    newExpiryTimeMillis: t.Optional(
      t.String({
        description: 'The new expiry time for the subscription in milliseconds since the Epoch.',
      }),
    ),
  },
  { description: 'Response for the purchases.subscriptions.defer API.' },
)

export const VariantSchema = t.Object(
  {
    deviceSpec: t.Optional(DeviceSpecSchema),
    variantId: t.ReadonlyOptional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'Output only. The ID of a previously created system APK variant.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'APK that is suitable for inclusion in a system image. The resource of SystemApksService.',
  },
)

export const SystemApksListResponseSchema = t.Object(
  {
    variants: t.Optional(
      t.Array(VariantSchema, { description: 'All system APK variants created.' }),
    ),
  },
  { description: 'Response to list previously created system APK variants.' },
)

export const TestersSchema = t.Object(
  {
    googleGroups: t.Optional(
      t.Array(t.String(), { description: 'All testing Google Groups, as email addresses.' }),
    ),
  },
  {
    description:
      'The testers of an app. The resource for TestersService. Note: while it is possible in the Play Console UI to add testers via email lists, email lists are not supported by this resource.',
  },
)

export const TrackReleaseSchema = t.Object(
  {
    countryTargeting: t.Optional(CountryTargetingSchema),
    inAppUpdatePriority: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'In-app update priority of the release. All newly added APKs in the release will be considered at this priority. Can take values in the range [0, 5], with 5 the highest priority. Defaults to 0. in_app_update_priority can not be updated once the release is rolled out. See https://developer.android.com/guide/playcore/in-app-updates.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          "The release name. Not required to be unique. If not set, the name is generated from the APK's version_name. If the release contains multiple APKs, the name is generated from the date.",
      }),
    ),
    releaseNotes: t.Optional(
      t.Array(LocalizedTextSchema, {
        description: 'A description of what is new in this release.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['statusUnspecified', 'draft', 'inProgress', 'halted', 'completed'], {
        description: 'The status of the release.',
        default: undefined,
      }),
    ),
    userFraction: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Fraction of users who are eligible for a staged release. 0 < fraction < 1. Can only be set when status is "inProgress" or "halted".',
      }),
    ),
    versionCodes: t.Optional(
      t.Array(t.String(), {
        description:
          'Version codes of all APKs in the release. Must include version codes to retain from previous releases.',
      }),
    ),
  },
  { description: 'A release within a track.' },
)

export const TrackSchema = t.Object(
  {
    releases: t.Optional(
      t.Array(TrackReleaseSchema, {
        description:
          'In a read request, represents all active releases in the track. In an update request, represents desired changes.',
      }),
    ),
    track: t.Optional(
      t.String({
        description:
          'Identifier of the track. Form factor tracks have a special prefix as an identifier, for example `wear:production`, `automotive:production`. [More on track name](https://developers.google.com/android-publisher/tracks#ff-track-name)',
      }),
    ),
  },
  { description: 'A track configuration. The resource for TracksService.' },
)

export const TrackTargetedCountrySchema = t.Object(
  {
    countryCode: t.Optional(
      t.String({ description: 'The country to target, as a two-letter CLDR code.' }),
    ),
  },
  {
    description: 'Representation of a single country where the contents of a track are available.',
  },
)

export const TrackCountryAvailabilitySchema = t.Object(
  {
    countries: t.Optional(
      t.Array(TrackTargetedCountrySchema, {
        description:
          'A list of one or more countries where artifacts in this track are available. This list includes all countries that are targeted by the track, even if only specific carriers are targeted in that country.',
      }),
    ),
    restOfWorld: t.Optional(
      t.Boolean({
        description:
          'Whether artifacts in this track are available to "rest of the world" countries.',
      }),
    ),
    syncWithProduction: t.Optional(
      t.Boolean({
        description:
          'Whether this track\'s availability is synced with the default production track. See https://support.google.com/googleplay/android-developer/answer/7550024 for more information on syncing country availability with production. Note that if this is true, the returned "countries" and "rest_of_world" fields will reflect the values for the default production track.',
      }),
    ),
  },
  { description: 'Resource for per-track country availability information.' },
)

export const TracksListResponseSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description: 'The kind of this response ("androidpublisher#tracksListResponse").',
      }),
    ),
    tracks: t.Optional(t.Array(TrackSchema, { description: 'All tracks.' })),
  },
  { description: 'Response listing all tracks.' },
)

export const VoidedPurchaseSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'This kind represents a voided purchase object in the androidpublisher service.',
      }),
    ),
    orderId: t.Optional(
      t.String({
        description:
          'The order id which uniquely identifies a one-time purchase, subscription purchase, or subscription renewal.',
      }),
    ),
    purchaseTimeMillis: t.Optional(
      t.String({
        description:
          'The time at which the purchase was made, in milliseconds since the epoch (Jan 1, 1970).',
      }),
    ),
    purchaseToken: t.Optional(
      t.String({
        description:
          'The token which uniquely identifies a one-time purchase or subscription. To uniquely identify subscription renewals use order_id (available starting from version 3 of the API).',
      }),
    ),
    voidedReason: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The reason why the purchase was voided, possible values are: 0. Other 1. Remorse 2. Not_received 3. Defective 4. Accidental_purchase 5. Fraud 6. Friendly_fraud 7. Chargeback',
      }),
    ),
    voidedSource: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The initiator of voided purchase, possible values are: 0. User 1. Developer 2. Google',
      }),
    ),
    voidedTimeMillis: t.Optional(
      t.String({
        description:
          'The time at which the purchase was canceled/refunded/charged-back, in milliseconds since the epoch (Jan 1, 1970).',
      }),
    ),
  },
  {
    description:
      'A VoidedPurchase resource indicates a purchase that was either canceled/refunded/charged-back.',
  },
)

export const VoidedPurchasesListResponseSchema = t.Object(
  {
    pageInfo: t.Optional(PageInfoSchema),
    tokenPagination: t.Optional(TokenPaginationSchema),
    voidedPurchases: t.Optional(t.Array(VoidedPurchaseSchema)),
  },
  { description: 'Response for the voidedpurchases.list API.' },
)
