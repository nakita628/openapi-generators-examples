import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const TargetingRuleScopeSchema = type({
  'specificSubscriptionInApp?': type('string').describe(
    'The scope of the current targeting rule is the subscription with the specified subscription ID. Must be a subscription within the same parent app.',
  ),
}).describe(
  'Defines the scope of subscriptions which a targeting rule can match to target offers to users based on past or current entitlement.',
)

export type TargetingRuleScope = typeof TargetingRuleScopeSchema.infer

export const AcquisitionTargetingRuleSchema = type({
  'scope?': TargetingRuleScopeSchema.describe(
    'Required. The scope of subscriptions this rule considers. Only allows "this subscription" and "any subscription in app".',
  ),
}).describe('Represents a targeting rule of the form: User never had {scope} before.')

export type AcquisitionTargetingRule = typeof AcquisitionTargetingRuleSchema.infer

export const ActivateBasePlanRequestSchema = type({}).describe(
  'Request message for ActivateBasePlan.',
)

export type ActivateBasePlanRequest = typeof ActivateBasePlanRequestSchema.infer

export const ActivateSubscriptionOfferRequestSchema = type({}).describe(
  'Request message for ActivateSubscriptionOffer.',
)

export type ActivateSubscriptionOfferRequest = typeof ActivateSubscriptionOfferRequestSchema.infer

export const ApkBinarySchema = type({
  'sha1?': type('string').describe(
    'A sha1 hash of the APK payload, encoded as a hex string and matching the output of the sha1sum command.',
  ),
  'sha256?': type('string').describe(
    'A sha256 hash of the APK payload, encoded as a hex string and matching the output of the sha256sum command.',
  ),
}).describe('Represents the binary payload of an APK.')

export type ApkBinary = typeof ApkBinarySchema.infer

export const ApkSchema = type({
  'binary?': ApkBinarySchema.describe('Information about the binary payload of this APK.'),
  'versionCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The version code of the APK, as specified in the manifest file.',
  ),
}).describe('Information about an APK. The resource for ApksService.')

export type Apk = typeof ApkSchema.infer

export const UsesPermissionSchema = type({
  'maxSdkVersion?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optionally, the maximum SDK version for which the permission is required.',
  ),
  'name?': type('string').describe('The name of the permission requested.'),
}).describe('A permission used by this APK.')

export type UsesPermission = typeof UsesPermissionSchema.infer

export const ExternallyHostedApkSchema = type({
  'applicationLabel?': type('string').describe('The application label.'),
  'certificateBase64s?': type('string[]').describe(
    'A certificate (or array of certificates if a certificate-chain is used) used to sign this APK, represented as a base64 encoded byte array.',
  ),
  'externallyHostedUrl?': type('string').describe(
    'The URL at which the APK is hosted. This must be an https URL.',
  ),
  'fileSha1Base64?': type('string').describe(
    'The sha1 checksum of this APK, represented as a base64 encoded byte array.',
  ),
  'fileSha256Base64?': type('string').describe(
    'The sha256 checksum of this APK, represented as a base64 encoded byte array.',
  ),
  'fileSize?': type('string').describe('The file size in bytes of this APK.'),
  'iconBase64?': type('string').describe(
    'The icon image from the APK, as a base64 encoded byte array.',
  ),
  'maximumSdk?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum SDK supported by this APK (optional).',
  ),
  'minimumSdk?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The minimum SDK targeted by this APK.',
  ),
  'nativeCodes?': type('string[]').describe(
    'The native code environments supported by this APK (optional).',
  ),
  'packageName?': type('string').describe('The package name.'),
  'usesFeatures?': type('string[]').describe('The features required by this APK (optional).'),
  'usesPermissions?': type(UsesPermissionSchema)
    .array()
    .describe('The permissions requested by this APK.'),
  'versionCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The version code of this APK.',
  ),
  'versionName?': type('string').describe('The version name of this APK.'),
}).describe(
  'Defines an APK available for this application that is hosted externally and not uploaded to Google Play. This function is only available to organizations using Managed Play whose application is configured to restrict distribution to the organizations.',
)

export type ExternallyHostedApk = typeof ExternallyHostedApkSchema.infer

export const ApksAddExternallyHostedRequestSchema = type({
  'externallyHostedApk?': ExternallyHostedApkSchema.describe(
    'The definition of the externally-hosted APK and where it is located.',
  ),
}).describe('Request to create a new externally hosted APK.')

export type ApksAddExternallyHostedRequest = typeof ApksAddExternallyHostedRequestSchema.infer

export const ApksAddExternallyHostedResponseSchema = type({
  'externallyHostedApk?': ExternallyHostedApkSchema.describe(
    'The definition of the externally-hosted APK and where it is located.',
  ),
}).describe('Response for creating a new externally hosted APK.')

export type ApksAddExternallyHostedResponse = typeof ApksAddExternallyHostedResponseSchema.infer

export const ApksListResponseSchema = type({
  'apks?': type(ApkSchema).array().describe('All APKs.'),
  'kind?': type('string').describe(
    'The kind of this response ("androidpublisher#apksListResponse").',
  ),
}).describe('Response listing all APKs.')

export type ApksListResponse = typeof ApksListResponseSchema.infer

export const AppDetailsSchema = type({
  'contactEmail?': type('string').describe('The user-visible support email for this app.'),
  'contactPhone?': type('string').describe(
    'The user-visible support telephone number for this app.',
  ),
  'contactWebsite?': type('string').describe('The user-visible website for this app.'),
  'defaultLanguage?': type('string').describe(
    'Default language code, in BCP 47 format (eg "en-US").',
  ),
}).describe('The app details. The resource for DetailsService.')

export type AppDetails = typeof AppDetailsSchema.infer

export const AppEditSchema = type({
  'expiryTimeSeconds?': type('string').describe(
    'Output only. The time (as seconds since Epoch) at which the edit will expire and will be no longer valid for use.',
  ),
  'id?': type('string').describe(
    'Output only. Identifier of the edit. Can be used in subsequent API calls.',
  ),
}).describe('An app edit. The resource for EditsService.')

export type AppEdit = typeof AppEditSchema.infer

export const ArchiveSubscriptionRequestSchema = type({}).describe(
  'Request message for ArchiveSubscription.',
)

export type ArchiveSubscriptionRequest = typeof ArchiveSubscriptionRequestSchema.infer

export const AutoRenewingBasePlanTypeSchema = type({
  'billingPeriodDuration?': type('string').describe(
    'Required. Subscription period, specified in ISO 8601 format. For a list of acceptable billing periods, refer to the help center.',
  ),
  'gracePeriodDuration?': type('string').describe(
    'Grace period of the subscription, specified in ISO 8601 format. Acceptable values are P0D (zero days), P3D (3 days), P7D (7 days), P14D (14 days), and P30D (30 days). If not specified, a default value will be used based on the recurring period duration.',
  ),
  'legacyCompatible?': type('boolean').describe(
    'Whether the renewing base plan is backward compatible. The backward compatible base plan is returned by the Google Play Billing Library deprecated method querySkuDetailsAsync(). Only one renewing base plan can be marked as legacy compatible for a given subscription.',
  ),
  'legacyCompatibleSubscriptionOfferId?': type('string').describe(
    'Subscription offer id which is legacy compatible. The backward compatible subscription offer is returned by the Google Play Billing Library deprecated method querySkuDetailsAsync(). Only one subscription offer can be marked as legacy compatible for a given renewing base plan. To have no Subscription offer as legacy compatible set this field as empty string.',
  ),
  'prorationMode?': type(
    "'SUBSCRIPTION_PRORATION_MODE_UNSPECIFIED' | 'SUBSCRIPTION_PRORATION_MODE_CHARGE_ON_NEXT_BILLING_DATE' | 'SUBSCRIPTION_PRORATION_MODE_CHARGE_FULL_PRICE_IMMEDIATELY'",
  ).describe(
    'The proration mode for the base plan determines what happens when a user switches to this plan from another base plan. If unspecified, defaults to CHARGE_ON_NEXT_BILLING_DATE.',
  ),
  'resubscribeState?': type(
    "'RESUBSCRIBE_STATE_UNSPECIFIED' | 'RESUBSCRIBE_STATE_ACTIVE' | 'RESUBSCRIBE_STATE_INACTIVE'",
  ).describe(
    'Whether users should be able to resubscribe to this base plan in Google Play surfaces. Defaults to RESUBSCRIBE_STATE_ACTIVE if not specified.',
  ),
}).describe(
  'Represents a base plan that automatically renews at the end of its subscription period.',
)

export type AutoRenewingBasePlanType = typeof AutoRenewingBasePlanTypeSchema.infer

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

export const SubscriptionItemPriceChangeDetailsSchema = type({
  'expectedNewPriceChargeTime?': type('string').describe(
    'The renewal time at which the price change will become effective for the user. This is subject to change(to a future time) due to cases where the renewal time shifts like pause.',
  ),
  'newPrice?': MoneySchema.describe('New recurring price for the subscription item.'),
  'priceChangeMode?': type(
    "'PRICE_CHANGE_MODE_UNSPECIFIED' | 'PRICE_DECREASE' | 'PRICE_INCREASE'",
  ).describe('Price change mode specifies how the subscription item price is changing.'),
  'priceChangeState?': type(
    "'PRICE_CHANGE_STATE_UNSPECIFIED' | 'OUTSTANDING' | 'CONFIRMED' | 'APPLIED'",
  ).describe('State the price change is currently in.'),
}).describe('Price change related information of a subscription item.')

export type SubscriptionItemPriceChangeDetails =
  typeof SubscriptionItemPriceChangeDetailsSchema.infer

export const AutoRenewingPlanSchema = type({
  'autoRenewEnabled?': type('boolean').describe(
    'If the subscription is currently set to auto-renew, e.g. the user has not canceled the subscription',
  ),
  'priceChangeDetails?': SubscriptionItemPriceChangeDetailsSchema.describe(
    'The information of the last price change for the item since subscription signup.',
  ),
}).describe('Information related to an auto renewing plan.')

export type AutoRenewingPlan = typeof AutoRenewingPlanSchema.infer

export const OfferTagSchema = type({
  'tag?': type('string').describe(
    'Must conform with RFC-1034. That is, this string can only contain lower-case letters (a-z), numbers (0-9), and hyphens (-), and be at most 20 characters.',
  ),
}).describe('Represents a custom tag specified for base plans and subscription offers.')

export type OfferTag = typeof OfferTagSchema.infer

export const OtherRegionsBasePlanConfigSchema = type({
  'eurPrice?': MoneySchema.describe(
    'Required. Price in EUR to use for any new locations Play may launch in.',
  ),
  'newSubscriberAvailability?': type('boolean').describe(
    'Whether the base plan is available for new subscribers in any new locations Play may launch in. If not specified, this will default to false.',
  ),
  'usdPrice?': MoneySchema.describe(
    'Required. Price in USD to use for any new locations Play may launch in.',
  ),
}).describe('Pricing information for any new locations Play may launch in.')

export type OtherRegionsBasePlanConfig = typeof OtherRegionsBasePlanConfigSchema.infer

export const PrepaidBasePlanTypeSchema = type({
  'billingPeriodDuration?': type('string').describe(
    'Required. Subscription period, specified in ISO 8601 format. For a list of acceptable billing periods, refer to the help center.',
  ),
  'timeExtension?': type(
    "'TIME_EXTENSION_UNSPECIFIED' | 'TIME_EXTENSION_ACTIVE' | 'TIME_EXTENSION_INACTIVE'",
  ).describe(
    'Whether users should be able to extend this prepaid base plan in Google Play surfaces. Defaults to TIME_EXTENSION_ACTIVE if not specified.',
  ),
}).describe(
  'Represents a base plan that does not automatically renew at the end of the base plan, and must be manually renewed by the user.',
)

export type PrepaidBasePlanType = typeof PrepaidBasePlanTypeSchema.infer

export const RegionalBasePlanConfigSchema = type({
  'newSubscriberAvailability?': type('boolean').describe(
    'Whether the base plan in the specified region is available for new subscribers. Existing subscribers will not have their subscription canceled if this value is set to false. If not specified, this will default to false.',
  ),
  'price?': MoneySchema.describe(
    'The price of the base plan in the specified region. Must be set if the base plan is available to new subscribers. Must be set in the currency that is linked to the specified region.',
  ),
  'regionCode?': type('string').describe(
    'Required. Region code this configuration applies to, as defined by ISO 3166-2, e.g. "US".',
  ),
}).describe('Configuration for a base plan specific to a region.')

export type RegionalBasePlanConfig = typeof RegionalBasePlanConfigSchema.infer

export const BasePlanSchema = type({
  'autoRenewingBasePlanType?': AutoRenewingBasePlanTypeSchema.describe(
    'Set when the base plan automatically renews at a regular interval.',
  ),
  'basePlanId?': type('string').describe(
    'Required. Immutable. The unique identifier of this base plan. Must be unique within the subscription, and conform with RFC-1034. That is, this ID can only contain lower-case letters (a-z), numbers (0-9), and hyphens (-), and be at most 63 characters.',
  ),
  'offerTags?': type(OfferTagSchema)
    .array()
    .describe(
      'List of up to 20 custom tags specified for this base plan, and returned to the app through the billing library. Subscription offers for this base plan will also receive these offer tags in the billing library.',
    ),
  'otherRegionsConfig?': OtherRegionsBasePlanConfigSchema.describe(
    'Pricing information for any new locations Play may launch in the future. If omitted, the BasePlan will not be automatically available any new locations Play may launch in the future.',
  ),
  'prepaidBasePlanType?': PrepaidBasePlanTypeSchema.describe(
    'Set when the base plan does not automatically renew at the end of the billing period.',
  ),
  'regionalConfigs?': type(RegionalBasePlanConfigSchema)
    .array()
    .describe('Region-specific information for this base plan.'),
  'state?': type("'STATE_UNSPECIFIED' | 'DRAFT' | 'ACTIVE' | 'INACTIVE'").describe(
    "Output only. The state of the base plan, i.e. whether it's active. Draft and inactive base plans can be activated or deleted. Active base plans can be made inactive. Inactive base plans can be canceled. This field cannot be changed by updating the resource. Use the dedicated endpoints instead.",
  ),
}).describe('A single base plan for a subscription.')

export type BasePlan = typeof BasePlanSchema.infer

export const BundleSchema = type({
  'sha1?': type('string').describe(
    'A sha1 hash of the upload payload, encoded as a hex string and matching the output of the sha1sum command.',
  ),
  'sha256?': type('string').describe(
    'A sha256 hash of the upload payload, encoded as a hex string and matching the output of the sha256sum command.',
  ),
  'versionCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "The version code of the Android App Bundle, as specified in the Android App Bundle's base module APK manifest file.",
  ),
}).describe('Information about an app bundle. The resource for BundlesService.')

export type Bundle = typeof BundleSchema.infer

export const BundlesListResponseSchema = type({
  'bundles?': type(BundleSchema).array().describe('All app bundles.'),
  'kind?': type('string').describe(
    'The kind of this response ("androidpublisher#bundlesListResponse").',
  ),
}).describe('Response listing all app bundles.')

export type BundlesListResponse = typeof BundlesListResponseSchema.infer

export const CancelSurveyResultSchema = type({
  'reason?': type(
    "'CANCEL_SURVEY_REASON_UNSPECIFIED' | 'CANCEL_SURVEY_REASON_NOT_ENOUGH_USAGE' | 'CANCEL_SURVEY_REASON_TECHNICAL_ISSUES' | 'CANCEL_SURVEY_REASON_COST_RELATED' | 'CANCEL_SURVEY_REASON_FOUND_BETTER_APP' | 'CANCEL_SURVEY_REASON_OTHERS'",
  ).describe('The reason the user selected in the cancel survey.'),
  'reasonUserInput?': type('string').describe(
    "Only set for CANCEL_SURVEY_REASON_OTHERS. This is the user's freeform response to the survey.",
  ),
}).describe('Result of the cancel survey when the subscription was canceled by the user.')

export type CancelSurveyResult = typeof CancelSurveyResultSchema.infer

export const DeveloperInitiatedCancellationSchema = type({}).describe(
  'Information specific to cancellations initiated by developers.',
)

export type DeveloperInitiatedCancellation = typeof DeveloperInitiatedCancellationSchema.infer

export const ReplacementCancellationSchema = type({}).describe(
  'Information specific to cancellations caused by subscription replacement.',
)

export type ReplacementCancellation = typeof ReplacementCancellationSchema.infer

export const SystemInitiatedCancellationSchema = type({}).describe(
  'Information specific to cancellations initiated by Google system.',
)

export type SystemInitiatedCancellation = typeof SystemInitiatedCancellationSchema.infer

export const UserInitiatedCancellationSchema = type({
  'cancelSurveyResult?': CancelSurveyResultSchema.describe(
    'Information provided by the user when they complete the subscription cancellation flow (cancellation reason survey).',
  ),
  'cancelTime?': type('string').describe(
    'The time at which the subscription was canceled by the user. The user might still have access to the subscription after this time. Use line_items.expiry_time to determine if a user still has access.',
  ),
}).describe('Information specific to cancellations initiated by users.')

export type UserInitiatedCancellation = typeof UserInitiatedCancellationSchema.infer

export const CanceledStateContextSchema = type({
  'developerInitiatedCancellation?': DeveloperInitiatedCancellationSchema.describe(
    'Subscription was canceled by the developer.',
  ),
  'replacementCancellation?': ReplacementCancellationSchema.describe(
    'Subscription was replaced by a new subscription.',
  ),
  'systemInitiatedCancellation?': SystemInitiatedCancellationSchema.describe(
    'Subscription was canceled by the system, for example because of a billing problem.',
  ),
  'userInitiatedCancellation?': UserInitiatedCancellationSchema.describe(
    'Subscription was canceled by user.',
  ),
}).describe('Information specific to a subscription in canceled state.')

export type CanceledStateContext = typeof CanceledStateContextSchema.infer

export const TimestampSchema = type({
  'nanos?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Non-negative fractions of a second at nanosecond resolution. Must be from 0 to 999,999,999 inclusive.',
  ),
  'seconds?': type('string').describe('Represents seconds of UTC time since Unix epoch.'),
}).describe(
  'A Timestamp represents a point in time independent of any time zone or local calendar, encoded as a count of seconds and fractions of seconds at nanosecond resolution. The count is relative to an epoch at UTC midnight on January 1, 1970.',
)

export type Timestamp = typeof TimestampSchema.infer

export const DeveloperCommentSchema = type({
  'lastModified?': TimestampSchema.describe('The last time at which this comment was updated.'),
  'text?': type('string').describe('The content of the comment, i.e. reply body.'),
}).describe('Developer entry from conversation between user and developer.')

export type DeveloperComment = typeof DeveloperCommentSchema.infer

export const DeviceMetadataSchema = type({
  'cpuMake?': type('string').describe('Device CPU make, e.g. "Qualcomm"'),
  'cpuModel?': type('string').describe('Device CPU model, e.g. "MSM8974"'),
  'deviceClass?': type('string').describe('Device class (e.g. tablet)'),
  'glEsVersion?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'OpenGL version',
  ),
  'manufacturer?': type('string').describe('Device manufacturer (e.g. Motorola)'),
  'nativePlatform?': type('string').describe(
    'Comma separated list of native platforms (e.g. "arm", "arm7")',
  ),
  'productName?': type('string').describe('Device model name (e.g. Droid)'),
  'ramMb?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Device RAM in Megabytes, e.g. "2048"',
  ),
  'screenDensityDpi?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Screen density in DPI'),
  'screenHeightPx?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Screen height in pixels',
  ),
  'screenWidthPx?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Screen width in pixels',
  ),
}).describe("Characteristics of the user's device.")

export type DeviceMetadata = typeof DeviceMetadataSchema.infer

export const UserCommentSchema = type({
  'androidOsVersion?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "Integer Android SDK version of the user's device at the time the review was written, e.g. 23 is Marshmallow. May be absent.",
  ),
  'appVersionCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Integer version code of the app as installed at the time the review was written. May be absent.',
  ),
  'appVersionName?': type('string').describe(
    'String version name of the app as installed at the time the review was written. May be absent.',
  ),
  'device?': type('string').describe(
    "Codename for the reviewer's device, e.g. klte, flounder. May be absent.",
  ),
  'deviceMetadata?': DeviceMetadataSchema.describe(
    "Information about the characteristics of the user's device.",
  ),
  'lastModified?': TimestampSchema.describe('The last time at which this comment was updated.'),
  'originalText?': type('string').describe(
    'Untranslated text of the review, where the review was translated. If the review was not translated this is left blank.',
  ),
  'reviewerLanguage?': type('string').describe(
    'Language code for the reviewer. This is taken from the device settings so is not guaranteed to match the language the review is written in. May be absent.',
  ),
  'starRating?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The star rating associated with the review, from 1 to 5.',
  ),
  'text?': type('string').describe(
    'The content of the comment, i.e. review body. In some cases users have been able to write a review with separate title and body; in those cases the title and body are concatenated and separated by a tab character.',
  ),
  'thumbsDownCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of users who have given this review a thumbs down.',
  ),
  'thumbsUpCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of users who have given this review a thumbs up.',
  ),
}).describe('User entry from conversation between user and developer.')

export type UserComment = typeof UserCommentSchema.infer

export const CommentSchema = type({
  'developerComment?': DeveloperCommentSchema.describe('A comment from a developer.'),
  'userComment?': UserCommentSchema.describe('A comment from a user.'),
}).describe('An entry of conversation between user and developer.')

export type Comment = typeof CommentSchema.infer

export const ConvertRegionPricesRequestSchema = type({
  'price?': MoneySchema.describe('The intital price to convert other regions from. Tax exclusive.'),
}).describe('Request message for ConvertRegionPrices.')

export type ConvertRegionPricesRequest = typeof ConvertRegionPricesRequestSchema.infer

export const ConvertedOtherRegionsPriceSchema = type({
  'eurPrice?': MoneySchema.describe(
    'Price in EUR to use for the "Other regions" location exclusive of taxes.',
  ),
  'usdPrice?': MoneySchema.describe(
    'Price in USD to use for the "Other regions" location exclusive of taxes.',
  ),
}).describe('Converted other regions prices.')

export type ConvertedOtherRegionsPrice = typeof ConvertedOtherRegionsPriceSchema.infer

export const ConvertedRegionPriceSchema = type({
  'price?': MoneySchema.describe('The converted price tax inclusive.'),
  'regionCode?': type('string').describe('The region code of the region.'),
  'taxAmount?': MoneySchema.describe('The tax amount of the converted price.'),
}).describe('A converted region price.')

export type ConvertedRegionPrice = typeof ConvertedRegionPriceSchema.infer

export const ConvertRegionPricesResponseSchema = type({
  'convertedOtherRegionsPrice?': ConvertedOtherRegionsPriceSchema.describe(
    "Converted other regions prices in USD and EUR, to use for countries where Play doesn't support a country's local currency.",
  ),
  'convertedRegionPrices?': type({ '[string]': ConvertedRegionPriceSchema }).describe(
    'Map from region code to converted region price.',
  ),
}).describe('Response message for ConvertRegionPrices.')

export type ConvertRegionPricesResponse = typeof ConvertRegionPricesResponseSchema.infer

export const CountryTargetingSchema = type({
  'countries?': type('string[]').describe(
    'Countries to target, specified as two letter [CLDR codes](https://unicode.org/cldr/charts/latest/supplemental/territory_containment_un_m_49.html).',
  ),
  'includeRestOfWorld?': type('boolean').describe(
    'Include "rest of world" as well as explicitly targeted countries.',
  ),
}).describe('Country targeting specification.')

export type CountryTargeting = typeof CountryTargetingSchema.infer

export const DeactivateBasePlanRequestSchema = type({}).describe(
  'Request message for DeactivateBasePlan.',
)

export type DeactivateBasePlanRequest = typeof DeactivateBasePlanRequestSchema.infer

export const DeactivateSubscriptionOfferRequestSchema = type({}).describe(
  'Request message for DeactivateSubscriptionOffer.',
)

export type DeactivateSubscriptionOfferRequest =
  typeof DeactivateSubscriptionOfferRequestSchema.infer

export const DeobfuscationFileSchema = type({
  'symbolType?': type("'deobfuscationFileTypeUnspecified' | 'proguard' | 'nativeCode'").describe(
    'The type of the deobfuscation file.',
  ),
}).describe('Represents a deobfuscation file.')

export type DeobfuscationFile = typeof DeobfuscationFileSchema.infer

export const DeobfuscationFilesUploadResponseSchema = type({
  'deobfuscationFile?': DeobfuscationFileSchema.describe(
    'The uploaded Deobfuscation File configuration.',
  ),
}).describe('Responses for the upload.')

export type DeobfuscationFilesUploadResponse = typeof DeobfuscationFilesUploadResponseSchema.infer

export const DeviceRamSchema = type({
  'maxBytes?': type('string').describe('Maximum RAM in bytes (bound excluded).'),
  'minBytes?': type('string').describe('Minimum RAM in bytes (bound included).'),
}).describe("Conditions about a device's RAM capabilities.")

export type DeviceRam = typeof DeviceRamSchema.infer

export const DeviceIdSchema = type({
  'buildBrand?': type('string').describe('Value of Build.BRAND.'),
  'buildDevice?': type('string').describe('Value of Build.DEVICE.'),
}).describe('Identifier of a device.')

export type DeviceId = typeof DeviceIdSchema.infer

export const SystemFeatureSchema = type({
  'name?': type('string').describe('The name of the feature.'),
}).describe('Representation of a system feature.')

export type SystemFeature = typeof SystemFeatureSchema.infer

export const DeviceSelectorSchema = type({
  'deviceRam?': DeviceRamSchema.describe("Conditions on the device's RAM."),
  'excludedDeviceIds?': type(DeviceIdSchema)
    .array()
    .describe('Device models excluded by this selector, even if they match all other conditions.'),
  'forbiddenSystemFeatures?': type(SystemFeatureSchema)
    .array()
    .describe(
      'A device that has any of these system features is excluded by this selector, even if it matches all other conditions.',
    ),
  'includedDeviceIds?': type(DeviceIdSchema)
    .array()
    .describe('Device models included by this selector.'),
  'requiredSystemFeatures?': type(SystemFeatureSchema)
    .array()
    .describe('A device needs to have all these system features to be included by the selector.'),
}).describe(
  "Selector for a device group. A selector consists of a set of conditions on the device that should all match (logical AND) to determine a device group eligibility. For instance, if a selector specifies RAM conditions, device model inclusion and device model exclusion, a device is considered to match if: device matches RAM conditions AND device matches one of the included device models AND device doesn't match excluded device models",
)

export type DeviceSelector = typeof DeviceSelectorSchema.infer

export const DeviceGroupSchema = type({
  'deviceSelectors?': type(DeviceSelectorSchema)
    .array()
    .describe(
      'Device selectors for this group. A device matching any of the selectors is included in this group.',
    ),
  'name?': type('string').describe('The name of the group.'),
}).describe(
  'A group of devices. A group is defined by a set of device selectors. A device belongs to the group if it matches any selector (logical OR).',
)

export type DeviceGroup = typeof DeviceGroupSchema.infer

export const DeviceSpecSchema = type({
  'screenDensity?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'Screen dpi.',
  ),
  'supportedAbis?': type('string[]').describe(
    'Supported ABI architectures in the order of preference. The values should be the string as reported by the platform, e.g. "armeabi-v7a", "x86_64".',
  ),
  'supportedLocales?': type('string[]').describe(
    'All installed locales represented as BCP-47 strings, e.g. "en-US".',
  ),
}).describe('The device spec used to generate a system APK.')

export type DeviceSpec = typeof DeviceSpecSchema.infer

export const DeviceTierSchema = type({
  'deviceGroupNames?': type('string[]').describe(
    'Groups of devices included in this tier. These groups must be defined explicitly under device_groups in this configuration.',
  ),
  'level?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "The priority level of the tier. Tiers are evaluated in descending order of level: the highest level tier has the highest priority. The highest tier matching a given device is selected for that device. You should use a contiguous range of levels for your tiers in a tier set; tier levels in a tier set must be unique. For instance, if your tier set has 4 tiers (including the global fallback), you should define tiers 1, 2 and 3 in this configuration. Note: tier 0 is implicitly defined as a global fallback and selected for devices that don't match any of the tiers explicitly defined here. You mustn't define level 0 explicitly in this configuration.",
  ),
}).describe(
  'A single device tier. Devices matching any of the device groups in device_group_names are considered to match the tier.',
)

export type DeviceTier = typeof DeviceTierSchema.infer

export const DeviceTierSetSchema = type({
  'deviceTiers?': type(DeviceTierSchema).array().describe('Device tiers belonging to the set.'),
}).describe(
  'A set of device tiers. A tier set determines what variation of app content gets served to a specific device, for device-targeted content. You should assign a priority level to each tier, which determines the ordering by which they are evaluated by Play. See the documentation of DeviceTier.level for more details.',
)

export type DeviceTierSet = typeof DeviceTierSetSchema.infer

export const UserCountrySetSchema = type({
  'countryCodes?': type('string[]').describe(
    'List of country codes representing countries. A Country code is represented in ISO 3166 alpha-2 format. For Example:- "IT" for Italy, "GE" for Georgia.',
  ),
  'name?': type('string').describe('Country set name.'),
}).describe(
  'A set of user countries. A country set determines what variation of app content gets served to a specific location.',
)

export type UserCountrySet = typeof UserCountrySetSchema.infer

export const DeviceTierConfigSchema = type({
  'deviceGroups?': type(DeviceGroupSchema)
    .array()
    .describe('Definition of device groups for the app.'),
  'deviceTierConfigId?': type('string').describe('Output only. The device tier config ID.'),
  'deviceTierSet?': DeviceTierSetSchema.describe(
    'Definition of the set of device tiers for the app.',
  ),
  'userCountrySets?': type(UserCountrySetSchema)
    .array()
    .describe('Definition of user country sets for the app.'),
}).describe('Configuration describing device targeting criteria for the content of an app.')

export type DeviceTierConfig = typeof DeviceTierConfigSchema.infer

export const ExpansionFileSchema = type({
  'fileSize?': type('string').describe(
    "If set, this field indicates that this APK has an expansion file uploaded to it: this APK does not reference another APK's expansion file. The field's value is the size of the uploaded expansion file in bytes.",
  ),
  'referencesVersion?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "If set, this APK's expansion file references another APK's expansion file. The file_size field will not be set.",
  ),
}).describe('An expansion file. The resource for ExpansionFilesService.')

export type ExpansionFile = typeof ExpansionFileSchema.infer

export const ExpansionFilesUploadResponseSchema = type({
  'expansionFile?': ExpansionFileSchema.describe('The uploaded expansion file configuration.'),
}).describe('Response for uploading an expansion file.')

export type ExpansionFilesUploadResponse = typeof ExpansionFilesUploadResponseSchema.infer

export const ExternalAccountIdentifiersSchema = type({
  'externalAccountId?': type('string').describe(
    'User account identifier in the third-party service. Only present if account linking happened as part of the subscription purchase flow.',
  ),
  'obfuscatedExternalAccountId?': type('string').describe(
    "An obfuscated version of the id that is uniquely associated with the user's account in your app. Present for the following purchases: * If account linking happened as part of the subscription purchase flow. * It was specified using https://developer.android.com/reference/com/android/billingclient/api/BillingFlowParams.Builder#setobfuscatedaccountid when the purchase was made.",
  ),
  'obfuscatedExternalProfileId?': type('string').describe(
    "An obfuscated version of the id that is uniquely associated with the user's profile in your app. Only present if specified using https://developer.android.com/reference/com/android/billingclient/api/BillingFlowParams.Builder#setobfuscatedprofileid when the purchase was made.",
  ),
}).describe('User account identifier in the third-party service.')

export type ExternalAccountIdentifiers = typeof ExternalAccountIdentifiersSchema.infer

export const ExternalSubscriptionSchema = type({
  'subscriptionType?': type("'SUBSCRIPTION_TYPE_UNSPECIFIED' | 'RECURRING' | 'PREPAID'").describe(
    'Required. The type of the external subscription.',
  ),
}).describe('Details of an external subscription.')

export type ExternalSubscription = typeof ExternalSubscriptionSchema.infer

export const PriceSchema = type({
  'currency?': type('string').describe(
    '3 letter Currency code, as defined by ISO 4217. See java/com/google/common/money/CurrencyCode.java',
  ),
  'priceMicros?': type('string').describe(
    'Price in 1/million of the currency base unit, represented as a string.',
  ),
}).describe('Definition of a price, i.e. currency and units.')

export type Price = typeof PriceSchema.infer

export const OneTimeExternalTransactionSchema = type({
  'externalTransactionToken?': type('string').describe(
    'Input only. Provided during the call to Create. Retrieved from the client when the alternative billing flow is launched.',
  ),
}).describe('Represents a one-time transaction.')

export type OneTimeExternalTransaction = typeof OneTimeExternalTransactionSchema.infer

export const RecurringExternalTransactionSchema = type({
  'externalSubscription?': ExternalSubscriptionSchema.describe(
    'Details of an external subscription.',
  ),
  'externalTransactionToken?': type('string').describe(
    'Input only. Provided during the call to Create. Retrieved from the client when the alternative billing flow is launched. Required only for the initial purchase.',
  ),
  'initialExternalTransactionId?': type('string').describe(
    'The external transaction id of the first transaction of this recurring series of transactions. For example, for a subscription this would be the transaction id of the first payment. Required when creating recurring external transactions.',
  ),
}).describe(
  'Represents a transaction that is part of a recurring series of payments. This can be a subscription or a one-time product with multiple payments (such as preorder).',
)

export type RecurringExternalTransaction = typeof RecurringExternalTransactionSchema.infer

export const ExternalTransactionTestPurchaseSchema = type({}).describe(
  'Represents a transaction performed using a test account. These transactions will not be charged by Google.',
)

export type ExternalTransactionTestPurchase = typeof ExternalTransactionTestPurchaseSchema.infer

export const ExternalTransactionAddressSchema = type({
  'regionCode?': type('string').describe(
    'Required. Two letter region code based on ISO-3166-1 Alpha-2 (UN region codes).',
  ),
}).describe("User's address for the external transaction.")

export type ExternalTransactionAddress = typeof ExternalTransactionAddressSchema.infer

export const ExternalTransactionSchema = type({
  'createTime?': type('string').describe(
    'Output only. The time when this transaction was created. This is the time when Google was notified of the transaction.',
  ),
  'currentPreTaxAmount?': PriceSchema.describe(
    'Output only. The current transaction amount before tax. This represents the current pre-tax amount including any refunds that may have been applied to this transaction.',
  ),
  'currentTaxAmount?': PriceSchema.describe(
    'Output only. The current tax amount. This represents the current tax amount including any refunds that may have been applied to this transaction.',
  ),
  'externalTransactionId?': type('string').describe(
    'Output only. The id of this transaction. All transaction ids under the same package name must be unique. Set when creating the external transaction.',
  ),
  'oneTimeTransaction?': OneTimeExternalTransactionSchema.describe(
    'This is a one-time transaction and not part of a subscription.',
  ),
  'originalPreTaxAmount?': PriceSchema.describe(
    'Required. The original transaction amount before taxes. This represents the pre-tax amount originally notified to Google before any refunds were applied.',
  ),
  'originalTaxAmount?': PriceSchema.describe(
    'Required. The original tax amount. This represents the tax amount originally notified to Google before any refunds were applied.',
  ),
  'packageName?': type('string').describe(
    "Output only. The resource name of the external transaction. The package name of the application the inapp products were sold (for example, 'com.some.app').",
  ),
  'recurringTransaction?': RecurringExternalTransactionSchema.describe(
    'This transaction is part of a recurring series of transactions.',
  ),
  'testPurchase?': ExternalTransactionTestPurchaseSchema.describe(
    'Output only. If set, this transaction was a test purchase. Google will not charge for a test transaction.',
  ),
  'transactionState?': type(
    "'TRANSACTION_STATE_UNSPECIFIED' | 'TRANSACTION_REPORTED' | 'TRANSACTION_CANCELED'",
  ).describe('Output only. The current state of the transaction.'),
  'transactionTime?': type('string').describe(
    'Required. The time when the transaction was completed.',
  ),
  'userTaxAddress?': ExternalTransactionAddressSchema.describe(
    'Required. User address for tax computation.',
  ),
}).describe('The details of an external transaction.')

export type ExternalTransaction = typeof ExternalTransactionSchema.infer

export const FullRefundSchema = type({}).describe(
  'A full refund of the remaining amount of a transaction.',
)

export type FullRefund = typeof FullRefundSchema.infer

export const GeneratedAssetPackSliceSchema = type({
  'downloadId?': type('string').describe(
    'Download ID, which uniquely identifies the APK to download. Should be supplied to `generatedapks.download` method.',
  ),
  'moduleName?': type('string').describe('Name of the module that this asset slice belongs to.'),
  'sliceId?': type('string').describe('Asset slice ID.'),
  'version?': type('string').describe('Asset module version.'),
}).describe('Download metadata for an asset pack slice.')

export type GeneratedAssetPackSlice = typeof GeneratedAssetPackSliceSchema.infer

export const GeneratedSplitApkSchema = type({
  'downloadId?': type('string').describe(
    'Download ID, which uniquely identifies the APK to download. Should be supplied to `generatedapks.download` method.',
  ),
  'moduleName?': type('string').describe('Name of the module that this APK belongs to.'),
  'splitId?': type('string').describe('Split ID. Empty for the main split of the base module.'),
  'variantId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'ID of the generated variant.',
  ),
}).describe('Download metadata for a split APK.')

export type GeneratedSplitApk = typeof GeneratedSplitApkSchema.infer

export const GeneratedStandaloneApkSchema = type({
  'downloadId?': type('string').describe(
    'Download ID, which uniquely identifies the APK to download. Should be supplied to `generatedapks.download` method.',
  ),
  'variantId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'ID of the generated variant.',
  ),
}).describe('Download metadata for a standalone APK.')

export type GeneratedStandaloneApk = typeof GeneratedStandaloneApkSchema.infer

export const GeneratedUniversalApkSchema = type({
  'downloadId?': type('string').describe(
    'Download ID, which uniquely identifies the APK to download. Should be supplied to `generatedapks.download` method.',
  ),
}).describe('Download metadata for a universal APK.')

export type GeneratedUniversalApk = typeof GeneratedUniversalApkSchema.infer

export const GeneratedApksPerSigningKeySchema = type({
  'certificateSha256Hash?': type('string').describe(
    'SHA256 hash of the APK signing public key certificate.',
  ),
  'generatedAssetPackSlices?': type(GeneratedAssetPackSliceSchema)
    .array()
    .describe(
      'List of asset pack slices which will be served for this app bundle, signed with a key corresponding to certificate_sha256_hash.',
    ),
  'generatedSplitApks?': type(GeneratedSplitApkSchema)
    .array()
    .describe(
      'List of generated split APKs, signed with a key corresponding to certificate_sha256_hash.',
    ),
  'generatedStandaloneApks?': type(GeneratedStandaloneApkSchema)
    .array()
    .describe(
      'List of generated standalone APKs, signed with a key corresponding to certificate_sha256_hash.',
    ),
  'generatedUniversalApk?': GeneratedUniversalApkSchema.describe(
    'Generated universal APK, signed with a key corresponding to certificate_sha256_hash. This field is not set if no universal APK was generated for this signing key.',
  ),
}).describe(
  'Download metadata for split, standalone and universal APKs, as well as asset pack slices, signed with a given key.',
)

export type GeneratedApksPerSigningKey = typeof GeneratedApksPerSigningKeySchema.infer

export const GeneratedApksListResponseSchema = type({
  'generatedApks?': type(GeneratedApksPerSigningKeySchema)
    .array()
    .describe('All generated APKs, grouped by the APK signing key.'),
}).describe('Response to list generated APKs.')

export type GeneratedApksListResponse = typeof GeneratedApksListResponseSchema.infer

export const GrantSchema = type({
  'appLevelPermissions?': type(
    "'APP_LEVEL_PERMISSION_UNSPECIFIED' | 'CAN_ACCESS_APP' | 'CAN_VIEW_FINANCIAL_DATA' | 'CAN_MANAGE_PERMISSIONS' | 'CAN_REPLY_TO_REVIEWS' | 'CAN_MANAGE_PUBLIC_APKS' | 'CAN_MANAGE_TRACK_APKS' | 'CAN_MANAGE_TRACK_USERS' | 'CAN_MANAGE_PUBLIC_LISTING' | 'CAN_MANAGE_DRAFT_APPS' | 'CAN_MANAGE_ORDERS' | 'CAN_MANAGE_APP_CONTENT'",
  )
    .array()
    .describe('The permissions granted to the user for this app.'),
  'name?': type('string').describe(
    'Required. Resource name for this grant, following the pattern "developers/{developer}/users/{email}/grants/{package_name}". If this grant is for a draft app, the app ID will be used in this resource name instead of the package name.',
  ),
  'packageName?': type('string').describe(
    'Immutable. The package name of the app. This will be empty for draft apps.',
  ),
}).describe('An access grant resource.')

export type Grant = typeof GrantSchema.infer

export const ImageSchema = type({
  'id?': type('string').describe('A unique id representing this image.'),
  'sha1?': type('string').describe('A sha1 hash of the image.'),
  'sha256?': type('string').describe('A sha256 hash of the image.'),
  'url?': type('string').describe('A URL that will serve a preview of the image.'),
}).describe('An uploaded image. The resource for ImagesService.')

export type Image = typeof ImageSchema.infer

export const ImagesDeleteAllResponseSchema = type({
  'deleted?': type(ImageSchema).array().describe('The deleted images.'),
}).describe('Response for deleting all images.')

export type ImagesDeleteAllResponse = typeof ImagesDeleteAllResponseSchema.infer

export const ImagesListResponseSchema = type({
  'images?': type(ImageSchema).array().describe('All listed Images.'),
}).describe('Response listing all images.')

export type ImagesListResponse = typeof ImagesListResponseSchema.infer

export const ImagesUploadResponseSchema = type({
  'image?': ImageSchema.describe('The uploaded image.'),
}).describe('Response for uploading an image.')

export type ImagesUploadResponse = typeof ImagesUploadResponseSchema.infer

export const InAppProductListingSchema = type({
  'benefits?': type('string[]').describe('Localized entitlement benefits for a subscription.'),
  'description?': type('string').describe('Description for the store listing.'),
  'title?': type('string').describe('Title for the store listing.'),
}).describe('Store listing of a single in-app product.')

export type InAppProductListing = typeof InAppProductListingSchema.infer

export const RegionalTaxRateInfoSchema = type({
  'eligibleForStreamingServiceTaxRate?': type('boolean').describe(
    'You must tell us if your app contains streaming products to correctly charge US state and local sales tax. Field only supported in United States.',
  ),
  'streamingTaxType?': type(
    "'STREAMING_TAX_TYPE_UNSPECIFIED' | 'STREAMING_TAX_TYPE_TELCO_VIDEO_RENTAL' | 'STREAMING_TAX_TYPE_TELCO_VIDEO_SALES' | 'STREAMING_TAX_TYPE_TELCO_VIDEO_MULTI_CHANNEL' | 'STREAMING_TAX_TYPE_TELCO_AUDIO_RENTAL' | 'STREAMING_TAX_TYPE_TELCO_AUDIO_SALES' | 'STREAMING_TAX_TYPE_TELCO_AUDIO_MULTI_CHANNEL'",
  ).describe(
    'To collect communications or amusement taxes in the United States, choose the appropriate tax category. [Learn more](https://support.google.com/googleplay/android-developer/answer/10463498#streaming_tax).',
  ),
  'taxTier?': type(
    "'TAX_TIER_UNSPECIFIED' | 'TAX_TIER_BOOKS_1' | 'TAX_TIER_NEWS_1' | 'TAX_TIER_NEWS_2' | 'TAX_TIER_MUSIC_OR_AUDIO_1' | 'TAX_TIER_LIVE_OR_BROADCAST_1'",
  ).describe(
    'Tax tier to specify reduced tax rate. Developers who sell digital news, magazines, newspapers, books, or audiobooks in various regions may be eligible for reduced tax rates. [Learn more](https://support.google.com/googleplay/android-developer/answer/10463498).',
  ),
}).describe('Specified details about taxation in a given geographical region.')

export type RegionalTaxRateInfo = typeof RegionalTaxRateInfoSchema.infer

export const ManagedProductTaxAndComplianceSettingsSchema = type({
  'eeaWithdrawalRightType?': type(
    "'WITHDRAWAL_RIGHT_TYPE_UNSPECIFIED' | 'WITHDRAWAL_RIGHT_DIGITAL_CONTENT' | 'WITHDRAWAL_RIGHT_SERVICE'",
  ).describe(
    'Digital content or service classification for products distributed to users in the European Economic Area (EEA). The withdrawal regime under EEA consumer laws depends on this classification. Refer to the [Help Center article](https://support.google.com/googleplay/android-developer/answer/10463498) for more information.',
  ),
  'taxRateInfoByRegionCode?': type({ '[string]': RegionalTaxRateInfoSchema }).describe(
    'A mapping from region code to tax rate details. The keys are region codes as defined by Unicode\'s "CLDR".',
  ),
}).describe('Details about taxation and legal compliance for managed products.')

export type ManagedProductTaxAndComplianceSettings =
  typeof ManagedProductTaxAndComplianceSettingsSchema.infer

export const SubscriptionTaxAndComplianceSettingsSchema = type({
  'eeaWithdrawalRightType?': type(
    "'WITHDRAWAL_RIGHT_TYPE_UNSPECIFIED' | 'WITHDRAWAL_RIGHT_DIGITAL_CONTENT' | 'WITHDRAWAL_RIGHT_SERVICE'",
  ).describe(
    'Digital content or service classification for products distributed to users in the European Economic Area (EEA). The withdrawal regime under EEA consumer laws depends on this classification. Refer to the [Help Center article](https://support.google.com/googleplay/android-developer/answer/10463498) for more information.',
  ),
  'taxRateInfoByRegionCode?': type({ '[string]': RegionalTaxRateInfoSchema }).describe(
    'A mapping from region code to tax rate details. The keys are region codes as defined by Unicode\'s "CLDR".',
  ),
}).describe(
  'Details about taxation, Google Play policy and legal compliance for subscription products.',
)

export type SubscriptionTaxAndComplianceSettings =
  typeof SubscriptionTaxAndComplianceSettingsSchema.infer

export const InAppProductSchema = type({
  'defaultLanguage?': type('string').describe(
    'Default language of the localized data, as defined by BCP-47. e.g. "en-US".',
  ),
  'defaultPrice?': PriceSchema.describe(
    "Default price. Cannot be zero, as in-app products are never free. Always in the developer's Checkout merchant currency.",
  ),
  'gracePeriod?': type('string').describe(
    'Grace period of the subscription, specified in ISO 8601 format. Allows developers to give their subscribers a grace period when the payment for the new recurrence period is declined. Acceptable values are P0D (zero days), P3D (three days), P7D (seven days), P14D (14 days), and P30D (30 days).',
  ),
  'listings?': type({ '[string]': InAppProductListingSchema }).describe(
    'List of localized title and description data. Map key is the language of the localized data, as defined by BCP-47, e.g. "en-US".',
  ),
  'managedProductTaxesAndComplianceSettings?':
    ManagedProductTaxAndComplianceSettingsSchema.describe(
      'Details about taxes and legal compliance. Only applicable to managed products.',
    ),
  'packageName?': type('string').describe('Package name of the parent app.'),
  'prices?': type({ '[string]': PriceSchema }).describe(
    'Prices per buyer region. None of these can be zero, as in-app products are never free. Map key is region code, as defined by ISO 3166-2.',
  ),
  'purchaseType?': type("'purchaseTypeUnspecified' | 'managedUser' | 'subscription'").describe(
    'The type of the product, e.g. a recurring subscription.',
  ),
  'sku?': type('string').describe('Stock-keeping-unit (SKU) of the product, unique within an app.'),
  'status?': type("'statusUnspecified' | 'active' | 'inactive'").describe(
    "The status of the product, e.g. whether it's active.",
  ),
  'subscriptionPeriod?': type('string').describe(
    'Subscription period, specified in ISO 8601 format. Acceptable values are P1W (one week), P1M (one month), P3M (three months), P6M (six months), and P1Y (one year).',
  ),
  'subscriptionTaxesAndComplianceSettings?': SubscriptionTaxAndComplianceSettingsSchema.describe(
    'Details about taxes and legal compliance. Only applicable to subscription products.',
  ),
  'trialPeriod?': type('string').describe(
    'Trial period, specified in ISO 8601 format. Acceptable values are anything between P7D (seven days) and P999D (999 days).',
  ),
}).describe('An in-app product. The resource for InappproductsService.')

export type InAppProduct = typeof InAppProductSchema.infer

export const PageInfoSchema = type({
  'resultPerPage?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximum number of results returned in one page. ! The number of results included in the API response.',
  ),
  'startIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Index of the first result returned in the current page.',
  ),
  'totalResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of results available on the backend ! The total number of results in the result set.',
  ),
}).describe(
  'Information about the current page. List operations that supports paging return only one "page" of results. This protocol buffer message describes the page that has been returned.',
)

export type PageInfo = typeof PageInfoSchema.infer

export const TokenPaginationSchema = type({
  'nextPageToken?': type('string').describe(
    "Tokens to pass to the standard list field 'page_token'. Whenever available, tokens are preferred over manipulating start_index.",
  ),
  'previousPageToken?': 'string',
}).describe(
  'Pagination information returned by a List operation when token pagination is enabled. List operations that supports paging return only one "page" of results. This protocol buffer message describes the page that has been returned. When using token pagination, clients should use the next/previous token to get another page of the result. The presence or absence of next/previous token indicates whether a next/previous page is available and provides a mean of accessing this page. ListRequest.page_token should be set to either next_page_token or previous_page_token to access another page.',
)

export type TokenPagination = typeof TokenPaginationSchema.infer

export const InappproductsListResponseSchema = type({
  'inappproduct?': type(InAppProductSchema).array().describe('All in-app products.'),
  'kind?': type('string').describe(
    'The kind of this response ("androidpublisher#inappproductsListResponse").',
  ),
  'pageInfo?': PageInfoSchema.describe('Deprecated and unset.'),
  'tokenPagination?': TokenPaginationSchema.describe(
    'Pagination token, to handle a number of products that is over one page.',
  ),
}).describe('Response listing all in-app products.')

export type InappproductsListResponse = typeof InappproductsListResponseSchema.infer

export const InternalAppSharingArtifactSchema = type({
  'certificateFingerprint?': type('string').describe(
    'The sha256 fingerprint of the certificate used to sign the generated artifact.',
  ),
  'downloadUrl?': type('string').describe(
    'The download URL generated for the uploaded artifact. Users that are authorized to download can follow the link to the Play Store app to install it.',
  ),
  'sha256?': type('string').describe(
    'The sha256 hash of the artifact represented as a lowercase hexadecimal number, matching the output of the sha256sum command.',
  ),
}).describe(
  'An artifact resource which gets created when uploading an APK or Android App Bundle through internal app sharing.',
)

export type InternalAppSharingArtifact = typeof InternalAppSharingArtifactSchema.infer

export const IntroductoryPriceInfoSchema = type({
  'introductoryPriceAmountMicros?': type('string').describe(
    'Introductory price of the subscription, not including tax. The currency is the same as price_currency_code. Price is expressed in micro-units, where 1,000,000 micro-units represents one unit of the currency. For example, if the subscription price is €1.99, price_amount_micros is 1990000.',
  ),
  'introductoryPriceCurrencyCode?': type('string').describe(
    'ISO 4217 currency code for the introductory subscription price. For example, if the price is specified in British pounds sterling, price_currency_code is "GBP".',
  ),
  'introductoryPriceCycles?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The number of billing period to offer introductory pricing.'),
  'introductoryPricePeriod?': type('string').describe(
    'Introductory price period, specified in ISO 8601 format. Common values are (but not limited to) "P1W" (one week), "P1M" (one month), "P3M" (three months), "P6M" (six months), and "P1Y" (one year).',
  ),
}).describe('Contains the introductory price information for a subscription.')

export type IntroductoryPriceInfo = typeof IntroductoryPriceInfoSchema.infer

export const ListDeviceTierConfigsResponseSchema = type({
  'deviceTierConfigs?': type(DeviceTierConfigSchema)
    .array()
    .describe('Device tier configs created by the developer.'),
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
}).describe('Response listing existing device tier configs.')

export type ListDeviceTierConfigsResponse = typeof ListDeviceTierConfigsResponseSchema.infer

export const OtherRegionsSubscriptionOfferConfigSchema = type({
  'otherRegionsNewSubscriberAvailability?': type('boolean').describe(
    'Whether the subscription offer in any new locations Play may launch in the future. If not specified, this will default to false.',
  ),
}).describe(
  'Configuration for any new locations Play may launch in specified on a subscription offer.',
)

export type OtherRegionsSubscriptionOfferConfig =
  typeof OtherRegionsSubscriptionOfferConfigSchema.infer

export const OtherRegionsSubscriptionOfferPhasePricesSchema = type({
  'eurPrice?': MoneySchema.describe(
    'Required. Price in EUR to use for any new locations Play may launch in.',
  ),
  'usdPrice?': MoneySchema.describe(
    'Required. Price in USD to use for any new locations Play may launch in.',
  ),
}).describe('Pricing information for any new locations Play may launch in.')

export type OtherRegionsSubscriptionOfferPhasePrices =
  typeof OtherRegionsSubscriptionOfferPhasePricesSchema.infer

export const OtherRegionsSubscriptionOfferPhaseConfigSchema = type({
  'absoluteDiscounts?': OtherRegionsSubscriptionOfferPhasePricesSchema.describe(
    'The absolute amount of money subtracted from the base plan price prorated over the phase duration that the user pays for this offer phase. For example, if the base plan price for this region is $12 for a period of 1 year, then a $1 absolute discount for a phase of a duration of 3 months would correspond to a price of $2. The resulting price may not be smaller than the minimum price allowed for any new locations Play may launch in.',
  ),
  'otherRegionsPrices?': OtherRegionsSubscriptionOfferPhasePricesSchema.describe(
    'The absolute price the user pays for this offer phase. The price must not be smaller than the minimum price allowed for any new locations Play may launch in.',
  ),
  'relativeDiscount?': type('number').describe(
    'The fraction of the base plan price prorated over the phase duration that the user pays for this offer phase. For example, if the base plan price for this region is $12 for a period of 1 year, then a 50% discount for a phase of a duration of 3 months would correspond to a price of $1.50. The discount must be specified as a fraction strictly larger than 0 and strictly smaller than 1. The resulting price will be rounded to the nearest billable unit (e.g. cents for USD). The relative discount is considered invalid if the discounted price ends up being smaller than the minimum price allowed in any new locations Play may launch in.',
  ),
}).describe('Configuration for any new locations Play may launch in for a single offer phase.')

export type OtherRegionsSubscriptionOfferPhaseConfig =
  typeof OtherRegionsSubscriptionOfferPhaseConfigSchema.infer

export const RegionalSubscriptionOfferPhaseConfigSchema = type({
  'absoluteDiscount?': MoneySchema.describe(
    'The absolute amount of money subtracted from the base plan price prorated over the phase duration that the user pays for this offer phase. For example, if the base plan price for this region is $12 for a period of 1 year, then a $1 absolute discount for a phase of a duration of 3 months would correspond to a price of $2. The resulting price may not be smaller than the minimum price allowed for this region.',
  ),
  'price?': MoneySchema.describe(
    'The absolute price the user pays for this offer phase. The price must not be smaller than the minimum price allowed for this region.',
  ),
  'regionCode?': type('string').describe(
    'Required. Immutable. The region to which this config applies.',
  ),
  'relativeDiscount?': type('number').describe(
    'The fraction of the base plan price prorated over the phase duration that the user pays for this offer phase. For example, if the base plan price for this region is $12 for a period of 1 year, then a 50% discount for a phase of a duration of 3 months would correspond to a price of $1.50. The discount must be specified as a fraction strictly larger than 0 and strictly smaller than 1. The resulting price will be rounded to the nearest billable unit (e.g. cents for USD). The relative discount is considered invalid if the discounted price ends up being smaller than the minimum price allowed in this region.',
  ),
}).describe('Configuration for a single phase of a subscription offer in a single region.')

export type RegionalSubscriptionOfferPhaseConfig =
  typeof RegionalSubscriptionOfferPhaseConfigSchema.infer

export const SubscriptionOfferPhaseSchema = type({
  'duration?': type('string').describe(
    'Required. The duration of a single recurrence of this phase. Specified in ISO 8601 format.',
  ),
  'otherRegionsConfig?': OtherRegionsSubscriptionOfferPhaseConfigSchema.describe(
    'Pricing information for any new locations Play may launch in.',
  ),
  'recurrenceCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Required. The number of times this phase repeats. If this offer phase is not free, each recurrence charges the user the price of this offer phase.',
  ),
  'regionalConfigs?': type(RegionalSubscriptionOfferPhaseConfigSchema)
    .array()
    .describe(
      'Required. The region-specific configuration of this offer phase. This list must contain exactly one entry for each region for which the subscription offer has a regional config.',
    ),
}).describe('A single phase of a subscription offer.')

export type SubscriptionOfferPhase = typeof SubscriptionOfferPhaseSchema.infer

export const RegionalSubscriptionOfferConfigSchema = type({
  'newSubscriberAvailability?': type('boolean').describe(
    'Whether the subscription offer in the specified region is available for new subscribers. Existing subscribers will not have their subscription cancelled if this value is set to false. If not specified, this will default to false.',
  ),
  'regionCode?': type('string').describe(
    'Required. Immutable. Region code this configuration applies to, as defined by ISO 3166-2, e.g. "US".',
  ),
}).describe('Configuration for a subscription offer in a single region.')

export type RegionalSubscriptionOfferConfig = typeof RegionalSubscriptionOfferConfigSchema.infer

export const UpgradeTargetingRuleSchema = type({
  'billingPeriodDuration?': type('string').describe(
    'The specific billing period duration, specified in ISO 8601 format, that a user must be currently subscribed to to be eligible for this rule. If not specified, users subscribed to any billing period are matched.',
  ),
  'oncePerUser?': type('boolean').describe(
    'Limit this offer to only once per user. If set to true, a user can never be eligible for this offer again if they ever subscribed to this offer.',
  ),
  'scope?': TargetingRuleScopeSchema.describe(
    'Required. The scope of subscriptions this rule considers. Only allows "this subscription" and "specific subscription in app".',
  ),
}).describe(
  'Represents a targeting rule of the form: User currently has {scope} [with billing period {billing_period}].',
)

export type UpgradeTargetingRule = typeof UpgradeTargetingRuleSchema.infer

export const SubscriptionOfferTargetingSchema = type({
  'acquisitionRule?': AcquisitionTargetingRuleSchema.describe(
    'Offer targeting rule for new user acquisition.',
  ),
  'upgradeRule?': UpgradeTargetingRuleSchema.describe(
    "Offer targeting rule for upgrading users' existing plans.",
  ),
}).describe('Defines the rule a user needs to satisfy to receive this offer.')

export type SubscriptionOfferTargeting = typeof SubscriptionOfferTargetingSchema.infer

export const SubscriptionOfferSchema = type({
  'basePlanId?': type('string').describe(
    'Required. Immutable. The ID of the base plan to which this offer is an extension.',
  ),
  'offerId?': type('string').describe(
    'Required. Immutable. Unique ID of this subscription offer. Must be unique within the base plan.',
  ),
  'offerTags?': type(OfferTagSchema)
    .array()
    .describe(
      'List of up to 20 custom tags specified for this offer, and returned to the app through the billing library.',
    ),
  'otherRegionsConfig?': OtherRegionsSubscriptionOfferConfigSchema.describe(
    'The configuration for any new locations Play may launch in the future.',
  ),
  'packageName?': type('string').describe(
    'Required. Immutable. The package name of the app the parent subscription belongs to.',
  ),
  'phases?': type(SubscriptionOfferPhaseSchema)
    .array()
    .describe(
      'Required. The phases of this subscription offer. Must contain at least one entry, and may contain at most five. Users will always receive all these phases in the specified order. Phases may not be added, removed, or reordered after initial creation.',
    ),
  'productId?': type('string').describe(
    'Required. Immutable. The ID of the parent subscription this offer belongs to.',
  ),
  'regionalConfigs?': type(RegionalSubscriptionOfferConfigSchema)
    .array()
    .describe(
      'Required. The region-specific configuration of this offer. Must contain at least one entry.',
    ),
  'state?': type("'STATE_UNSPECIFIED' | 'DRAFT' | 'ACTIVE' | 'INACTIVE'").describe(
    'Output only. The current state of this offer. Can be changed using Activate and Deactivate actions. NB: the base plan state supersedes this state, so an active offer may not be available if the base plan is not active.',
  ),
  'targeting?': SubscriptionOfferTargetingSchema.describe(
    'The requirements that users need to fulfil to be eligible for this offer. Represents the requirements that Play will evaluate to decide whether an offer should be returned. Developers may further filter these offers themselves.',
  ),
}).describe('A single, temporary offer')

export type SubscriptionOffer = typeof SubscriptionOfferSchema.infer

export const ListSubscriptionOffersResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'subscriptionOffers?': type(SubscriptionOfferSchema)
    .array()
    .describe('The subscription offers from the specified subscription.'),
}).describe('Response message for ListSubscriptionOffers.')

export type ListSubscriptionOffersResponse = typeof ListSubscriptionOffersResponseSchema.infer

export const SubscriptionListingSchema = type({
  'benefits?': type('string[]').describe(
    'A list of benefits shown to the user on platforms such as the Play Store and in restoration flows in the language of this listing. Plain text. Ordered list of at most four benefits.',
  ),
  'description?': type('string').describe(
    'The description of this subscription in the language of this listing. Maximum length - 80 characters. Plain text.',
  ),
  'languageCode?': type('string').describe(
    'Required. The language of this listing, as defined by BCP-47, e.g. "en-US".',
  ),
  'title?': type('string').describe(
    'Required. The title of this subscription in the language of this listing. Plain text.',
  ),
}).describe('The consumer-visible metadata of a subscription.')

export type SubscriptionListing = typeof SubscriptionListingSchema.infer

export const SubscriptionSchema = type({
  'archived?': type('boolean').describe(
    'Output only. Whether this subscription is archived. Archived subscriptions are not available to any subscriber any longer, cannot be updated, and are not returned in list requests unless the show archived flag is passed in.',
  ),
  'basePlans?': type(BasePlanSchema)
    .array()
    .describe(
      'The set of base plans for this subscription. Represents the prices and duration of the subscription if no other offers apply.',
    ),
  'listings?': type(SubscriptionListingSchema)
    .array()
    .describe(
      'Required. List of localized listings for this subscription. Must contain at least an entry for the default language of the parent app.',
    ),
  'packageName?': type('string').describe('Immutable. Package name of the parent app.'),
  'productId?': type('string').describe(
    'Immutable. Unique product ID of the product. Unique within the parent app. Product IDs must be composed of lower-case letters (a-z), numbers (0-9), underscores (_) and dots (.). It must start with a lower-case letter or number, and be between 1 and 40 (inclusive) characters in length.',
  ),
  'taxAndComplianceSettings?': SubscriptionTaxAndComplianceSettingsSchema.describe(
    'Details about taxes and legal compliance.',
  ),
}).describe('A single subscription for an app.')

export type Subscription = typeof SubscriptionSchema.infer

export const ListSubscriptionsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'subscriptions?': type(SubscriptionSchema)
    .array()
    .describe('The subscriptions from the specified app.'),
}).describe('Response message for ListSubscriptions.')

export type ListSubscriptionsResponse = typeof ListSubscriptionsResponseSchema.infer

export const UserSchema = type({
  'accessState?': type(
    "'ACCESS_STATE_UNSPECIFIED' | 'INVITED' | 'INVITATION_EXPIRED' | 'ACCESS_GRANTED' | 'ACCESS_EXPIRED'",
  ).describe("Output only. The state of the user's access to the Play Console."),
  'developerAccountPermissions?': type(
    "'DEVELOPER_LEVEL_PERMISSION_UNSPECIFIED' | 'CAN_SEE_ALL_APPS' | 'CAN_VIEW_FINANCIAL_DATA_GLOBAL' | 'CAN_MANAGE_PERMISSIONS_GLOBAL' | 'CAN_EDIT_GAMES_GLOBAL' | 'CAN_PUBLISH_GAMES_GLOBAL' | 'CAN_REPLY_TO_REVIEWS_GLOBAL' | 'CAN_MANAGE_PUBLIC_APKS_GLOBAL' | 'CAN_MANAGE_TRACK_APKS_GLOBAL' | 'CAN_MANAGE_TRACK_USERS_GLOBAL' | 'CAN_MANAGE_PUBLIC_LISTING_GLOBAL' | 'CAN_MANAGE_DRAFT_APPS_GLOBAL' | 'CAN_CREATE_MANAGED_PLAY_APPS_GLOBAL' | 'CAN_CHANGE_MANAGED_PLAY_SETTING_GLOBAL' | 'CAN_MANAGE_ORDERS_GLOBAL' | 'CAN_MANAGE_APP_CONTENT_GLOBAL'",
  )
    .array()
    .describe('Permissions for the user which apply across the developer account.'),
  'email?': type('string').describe("Immutable. The user's email address."),
  'expirationTime?': type('string').describe(
    "The time at which the user's access expires, if set. When setting this value, it must always be in the future.",
  ),
  'grants?': type(GrantSchema).array().describe('Output only. Per-app permissions for the user.'),
  'name?': type('string').describe(
    'Required. Resource name for this user, following the pattern "developers/{developer}/users/{email}".',
  ),
  'partial?': type('boolean').describe(
    "Output only. Whether there are more permissions for the user that are not represented here. This can happen if the caller does not have permission to manage all apps in the account. This is also `true` if this user is the account owner. If this field is `true`, it should be taken as a signal that this user cannot be fully managed via the API. That is, the API caller is not be able to manage all of the permissions this user holds, either because it doesn't know about them or because the user is the account owner.",
  ),
}).describe('A user resource.')

export type User = typeof UserSchema.infer

export const ListUsersResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token to pass to subsequent calls in order to retrieve subsequent results. This will not be set if there are no more results to return.',
  ),
  'users?': type(UserSchema).array().describe('The resulting users.'),
}).describe('A response containing one or more users with access to an account.')

export type ListUsersResponse = typeof ListUsersResponseSchema.infer

export const ListingSchema = type({
  'fullDescription?': type('string').describe('Full description of the app.'),
  'language?': type('string').describe(
    'Language localization code (a BCP-47 language tag; for example, "de-AT" for Austrian German).',
  ),
  'shortDescription?': type('string').describe('Short description of the app.'),
  'title?': type('string').describe('Localized title of the app.'),
  'video?': type('string').describe('URL of a promotional YouTube video for the app.'),
}).describe('A localized store listing. The resource for ListingsService.')

export type Listing = typeof ListingSchema.infer

export const ListingsListResponseSchema = type({
  'kind?': type('string').describe(
    'The kind of this response ("androidpublisher#listingsListResponse").',
  ),
  'listings?': type(ListingSchema).array().describe('All localized listings.'),
}).describe('Response listing all localized listings.')

export type ListingsListResponse = typeof ListingsListResponseSchema.infer

export const LocalizedTextSchema = type({
  'language?': type('string').describe(
    'Language localization code (a BCP-47 language tag; for example, "de-AT" for Austrian German).',
  ),
  'text?': type('string').describe('The text in the given language.'),
}).describe('Localized text in given language.')

export type LocalizedText = typeof LocalizedTextSchema.infer

export const RegionalPriceMigrationConfigSchema = type({
  'oldestAllowedPriceVersionTime?': type('string').describe(
    'Required. The cutoff time for historical prices that subscribers can remain paying. Subscribers who are on a price that was created before this cutoff time will be migrated to the currently-offered price. These subscribers will receive a notification that they will be paying a different price. Subscribers who do not agree to the new price will have their subscription ended at the next renewal.',
  ),
  'regionCode?': type('string').describe(
    'Required. Region code this configuration applies to, as defined by ISO 3166-2, e.g. "US".',
  ),
}).describe('Configuration for a price migration.')

export type RegionalPriceMigrationConfig = typeof RegionalPriceMigrationConfigSchema.infer

export const RegionsVersionSchema = type({
  'version?': type('string').describe(
    'Required. A string representing version of the available regions being used for the specified resource. The current version is 2022/02.',
  ),
}).describe('The version of the available regions being used for the specified resource.')

export type RegionsVersion = typeof RegionsVersionSchema.infer

export const MigrateBasePlanPricesRequestSchema = type({
  'regionalPriceMigrations?': type(RegionalPriceMigrationConfigSchema)
    .array()
    .describe('Required. The regional prices to update.'),
  'regionsVersion?': RegionsVersionSchema.describe(
    'Required. The version of the available regions being used for the regional_price_migrations.',
  ),
}).describe('Request message for MigrateBasePlanPrices.')

export type MigrateBasePlanPricesRequest = typeof MigrateBasePlanPricesRequestSchema.infer

export const MigrateBasePlanPricesResponseSchema = type({}).describe(
  'Response message for MigrateBasePlanPrices.',
)

export type MigrateBasePlanPricesResponse = typeof MigrateBasePlanPricesResponseSchema.infer

export const OfferDetailsSchema = type({
  'basePlanId?': type('string').describe('The base plan ID. Present for all base plan and offers.'),
  'offerId?': type('string').describe('The offer ID. Only present for discounted offers.'),
  'offerTags?': type('string[]').describe(
    'The latest offer tags associated with the offer. It includes tags inherited from the base plan.',
  ),
}).describe('Offer details information related to a purchase line item.')

export type OfferDetails = typeof OfferDetailsSchema.infer

export const PartialRefundSchema = type({
  'refundId?': type('string').describe(
    'Required. A unique id distinguishing this partial refund. If the refund is successful, subsequent refunds with the same id will fail. Must be unique across refunds for one individual transaction.',
  ),
  'refundPreTaxAmount?': PriceSchema.describe(
    'Required. The pre-tax amount of the partial refund. Should be less than the remaining pre-tax amount of the transaction.',
  ),
}).describe('A partial refund of a transaction.')

export type PartialRefund = typeof PartialRefundSchema.infer

export const PausedStateContextSchema = type({
  'autoResumeTime?': type('string').describe(
    'Time at which the subscription will be automatically resumed.',
  ),
}).describe('Information specific to a subscription in paused state.')

export type PausedStateContext = typeof PausedStateContextSchema.infer

export const PrepaidPlanSchema = type({
  'allowExtendAfterTime?': type('string').describe(
    'If present, this is the time after which top up purchases are allowed for the prepaid plan. Will not be present for expired prepaid plans.',
  ),
}).describe('Information related to a prepaid plan.')

export type PrepaidPlan = typeof PrepaidPlanSchema.infer

export const ProductPurchaseSchema = type({
  'acknowledgementState?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The acknowledgement state of the inapp product. Possible values are: 0. Yet to be acknowledged 1. Acknowledged',
  ),
  'consumptionState?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The consumption state of the inapp product. Possible values are: 0. Yet to be consumed 1. Consumed',
  ),
  'developerPayload?': type('string').describe(
    'A developer-specified string that contains supplemental information about an order.',
  ),
  'kind?': type('string').describe(
    'This kind represents an inappPurchase object in the androidpublisher service.',
  ),
  'obfuscatedExternalAccountId?': type('string').describe(
    "An obfuscated version of the id that is uniquely associated with the user's account in your app. Only present if specified using https://developer.android.com/reference/com/android/billingclient/api/BillingFlowParams.Builder#setobfuscatedaccountid when the purchase was made.",
  ),
  'obfuscatedExternalProfileId?': type('string').describe(
    "An obfuscated version of the id that is uniquely associated with the user's profile in your app. Only present if specified using https://developer.android.com/reference/com/android/billingclient/api/BillingFlowParams.Builder#setobfuscatedprofileid when the purchase was made.",
  ),
  'orderId?': type('string').describe(
    'The order id associated with the purchase of the inapp product.',
  ),
  'productId?': type('string').describe('The inapp product SKU. May not be present.'),
  'purchaseState?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The purchase state of the order. Possible values are: 0. Purchased 1. Canceled 2. Pending',
  ),
  'purchaseTimeMillis?': type('string').describe(
    'The time the product was purchased, in milliseconds since the epoch (Jan 1, 1970).',
  ),
  'purchaseToken?': type('string').describe(
    'The purchase token generated to identify this purchase. May not be present.',
  ),
  'purchaseType?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The type of purchase of the inapp product. This field is only set if this purchase was not made using the standard in-app billing flow. Possible values are: 0. Test (i.e. purchased from a license testing account) 1. Promo (i.e. purchased using a promo code) 2. Rewarded (i.e. from watching a video ad instead of paying)',
  ),
  'quantity?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The quantity associated with the purchase of the inapp product. If not present, the quantity is 1.',
  ),
  'regionCode?': type('string').describe(
    'ISO 3166-1 alpha-2 billing region code of the user at the time the product was granted.',
  ),
}).describe("A ProductPurchase resource indicates the status of a user's inapp product purchase.")

export type ProductPurchase = typeof ProductPurchaseSchema.infer

export const ProductPurchasesAcknowledgeRequestSchema = type({
  'developerPayload?': type('string').describe('Payload to attach to the purchase.'),
}).describe('Request for the product.purchases.acknowledge API.')

export type ProductPurchasesAcknowledgeRequest =
  typeof ProductPurchasesAcknowledgeRequestSchema.infer

export const RefundExternalTransactionRequestSchema = type({
  'fullRefund?': FullRefundSchema.describe('A full-amount refund.'),
  'partialRefund?': PartialRefundSchema.describe('A partial refund.'),
  'refundTime?': type('string').describe('Required. The time that the transaction was refunded.'),
}).describe('A request to refund an existing external transaction.')

export type RefundExternalTransactionRequest = typeof RefundExternalTransactionRequestSchema.infer

export const ReviewSchema = type({
  'authorName?': type('string').describe('The name of the user who wrote the review.'),
  'comments?': type(CommentSchema)
    .array()
    .describe('A repeated field containing comments for the review.'),
  'reviewId?': type('string').describe('Unique identifier for this review.'),
}).describe('An Android app review.')

export type Review = typeof ReviewSchema.infer

export const ReviewReplyResultSchema = type({
  'lastEdited?': TimestampSchema.describe('The time at which the reply took effect.'),
  'replyText?': type('string').describe('The reply text that was applied.'),
}).describe('The result of replying/updating a reply to review.')

export type ReviewReplyResult = typeof ReviewReplyResultSchema.infer

export const ReviewsListResponseSchema = type({
  'pageInfo?': PageInfoSchema.describe('Information about the current page.'),
  'reviews?': type(ReviewSchema).array().describe('List of reviews.'),
  'tokenPagination?': TokenPaginationSchema.describe(
    'Pagination token, to handle a number of products that is over one page.',
  ),
}).describe('Response listing reviews.')

export type ReviewsListResponse = typeof ReviewsListResponseSchema.infer

export const ReviewsReplyRequestSchema = type({
  'replyText?': type('string').describe(
    'The text to set as the reply. Replies of more than approximately 350 characters will be rejected. HTML tags will be stripped.',
  ),
}).describe('Request to reply to review or update existing reply.')

export type ReviewsReplyRequest = typeof ReviewsReplyRequestSchema.infer

export const ReviewsReplyResponseSchema = type({
  'result?': ReviewReplyResultSchema.describe('The result of replying/updating a reply to review.'),
}).describe('Response on status of replying to a review.')

export type ReviewsReplyResponse = typeof ReviewsReplyResponseSchema.infer

export const SubscribeWithGoogleInfoSchema = type({
  'emailAddress?': type('string').describe(
    'The email address of the user when the subscription was purchased.',
  ),
  'familyName?': type('string').describe(
    'The family name of the user when the subscription was purchased.',
  ),
  'givenName?': type('string').describe(
    'The given name of the user when the subscription was purchased.',
  ),
  'profileId?': type('string').describe(
    'The Google profile id of the user when the subscription was purchased.',
  ),
  'profileName?': type('string').describe(
    'The profile name of the user when the subscription was purchased.',
  ),
}).describe("Information associated with purchases made with 'Subscribe with Google'.")

export type SubscribeWithGoogleInfo = typeof SubscribeWithGoogleInfoSchema.infer

export const SubscriptionCancelSurveyResultSchema = type({
  'cancelSurveyReason?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "The cancellation reason the user chose in the survey. Possible values are: 0. Other 1. I don't use this service enough 2. Technical issues 3. Cost-related reasons 4. I found a better app",
  ),
  'userInputCancelReason?': type('string').describe(
    'The customized input cancel reason from the user. Only present when cancelReason is 0.',
  ),
}).describe(
  'Information provided by the user when they complete the subscription cancellation flow (cancellation reason survey).',
)

export type SubscriptionCancelSurveyResult = typeof SubscriptionCancelSurveyResultSchema.infer

export const SubscriptionDeferralInfoSchema = type({
  'desiredExpiryTimeMillis?': type('string').describe(
    'The desired next expiry time to assign to the subscription, in milliseconds since the Epoch. The given time must be later/greater than the current expiry time for the subscription.',
  ),
  'expectedExpiryTimeMillis?': type('string').describe(
    'The expected expiry time for the subscription. If the current expiry time for the subscription is not the value specified here, the deferral will not occur.',
  ),
}).describe(
  'A SubscriptionDeferralInfo contains the data needed to defer a subscription purchase to a future expiry time.',
)

export type SubscriptionDeferralInfo = typeof SubscriptionDeferralInfoSchema.infer

export const SubscriptionPriceChangeSchema = type({
  'newPrice?': PriceSchema.describe(
    'The new price the subscription will renew with if the price change is accepted by the user.',
  ),
  'state?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "The current state of the price change. Possible values are: 0. Outstanding: State for a pending price change waiting for the user to agree. In this state, you can optionally seek confirmation from the user using the In-App API. 1. Accepted: State for an accepted price change that the subscription will renew with unless it's canceled. The price change takes effect on a future date when the subscription renews. Note that the change might not occur when the subscription is renewed next.",
  ),
}).describe(
  'Contains the price change information for a subscription that can be used to control the user journey for the price change in the app. This can be in the form of seeking confirmation from the user or tailoring the experience for a successful conversion.',
)

export type SubscriptionPriceChange = typeof SubscriptionPriceChangeSchema.infer

export const SubscriptionPurchaseSchema = type({
  'acknowledgementState?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The acknowledgement state of the subscription product. Possible values are: 0. Yet to be acknowledged 1. Acknowledged',
  ),
  'autoRenewing?': type('boolean').describe(
    'Whether the subscription will automatically be renewed when it reaches its current expiry time.',
  ),
  'autoResumeTimeMillis?': type('string').describe(
    'Time at which the subscription will be automatically resumed, in milliseconds since the Epoch. Only present if the user has requested to pause the subscription.',
  ),
  'cancelReason?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The reason why a subscription was canceled or is not auto-renewing. Possible values are: 0. User canceled the subscription 1. Subscription was canceled by the system, for example because of a billing problem 2. Subscription was replaced with a new subscription 3. Subscription was canceled by the developer',
  ),
  'cancelSurveyResult?': SubscriptionCancelSurveyResultSchema.describe(
    'Information provided by the user when they complete the subscription cancellation flow (cancellation reason survey).',
  ),
  'countryCode?': type('string').describe(
    'ISO 3166-1 alpha-2 billing country/region code of the user at the time the subscription was granted.',
  ),
  'developerPayload?': type('string').describe(
    'A developer-specified string that contains supplemental information about an order.',
  ),
  'emailAddress?': type('string').describe(
    "The email address of the user when the subscription was purchased. Only present for purchases made with 'Subscribe with Google'.",
  ),
  'expiryTimeMillis?': type('string').describe(
    'Time at which the subscription will expire, in milliseconds since the Epoch.',
  ),
  'externalAccountId?': type('string').describe(
    'User account identifier in the third-party service. Only present if account linking happened as part of the subscription purchase flow.',
  ),
  'familyName?': type('string').describe(
    "The family name of the user when the subscription was purchased. Only present for purchases made with 'Subscribe with Google'.",
  ),
  'givenName?': type('string').describe(
    "The given name of the user when the subscription was purchased. Only present for purchases made with 'Subscribe with Google'.",
  ),
  'introductoryPriceInfo?': IntroductoryPriceInfoSchema.describe(
    'Introductory price information of the subscription. This is only present when the subscription was purchased with an introductory price. This field does not indicate the subscription is currently in introductory price period.',
  ),
  'kind?': type('string').describe(
    'This kind represents a subscriptionPurchase object in the androidpublisher service.',
  ),
  'linkedPurchaseToken?': type('string').describe(
    'The purchase token of the originating purchase if this subscription is one of the following: 0. Re-signup of a canceled but non-lapsed subscription 1. Upgrade/downgrade from a previous subscription For example, suppose a user originally signs up and you receive purchase token X, then the user cancels and goes through the resignup flow (before their subscription lapses) and you receive purchase token Y, and finally the user upgrades their subscription and you receive purchase token Z. If you call this API with purchase token Z, this field will be set to Y. If you call this API with purchase token Y, this field will be set to X. If you call this API with purchase token X, this field will not be set.',
  ),
  'obfuscatedExternalAccountId?': type('string').describe(
    "An obfuscated version of the id that is uniquely associated with the user's account in your app. Present for the following purchases: * If account linking happened as part of the subscription purchase flow. * It was specified using https://developer.android.com/reference/com/android/billingclient/api/BillingFlowParams.Builder#setobfuscatedaccountid when the purchase was made.",
  ),
  'obfuscatedExternalProfileId?': type('string').describe(
    "An obfuscated version of the id that is uniquely associated with the user's profile in your app. Only present if specified using https://developer.android.com/reference/com/android/billingclient/api/BillingFlowParams.Builder#setobfuscatedprofileid when the purchase was made.",
  ),
  'orderId?': type('string').describe(
    'The order id of the latest recurring order associated with the purchase of the subscription. If the subscription was canceled because payment was declined, this will be the order id from the payment declined order.',
  ),
  'paymentState?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The payment state of the subscription. Possible values are: 0. Payment pending 1. Payment received 2. Free trial 3. Pending deferred upgrade/downgrade Not present for canceled, expired subscriptions.',
  ),
  'priceAmountMicros?': type('string').describe(
    "Price of the subscription, For tax exclusive countries, the price doesn't include tax. For tax inclusive countries, the price includes tax. Price is expressed in micro-units, where 1,000,000 micro-units represents one unit of the currency. For example, if the subscription price is €1.99, price_amount_micros is 1990000.",
  ),
  'priceChange?': SubscriptionPriceChangeSchema.describe(
    'The latest price change information available. This is present only when there is an upcoming price change for the subscription yet to be applied. Once the subscription renews with the new price or the subscription is canceled, no price change information will be returned.',
  ),
  'priceCurrencyCode?': type('string').describe(
    'ISO 4217 currency code for the subscription price. For example, if the price is specified in British pounds sterling, price_currency_code is "GBP".',
  ),
  'profileId?': type('string').describe(
    "The Google profile id of the user when the subscription was purchased. Only present for purchases made with 'Subscribe with Google'.",
  ),
  'profileName?': type('string').describe(
    "The profile name of the user when the subscription was purchased. Only present for purchases made with 'Subscribe with Google'.",
  ),
  'promotionCode?': type('string').describe(
    'The promotion code applied on this purchase. This field is only set if a vanity code promotion is applied when the subscription was purchased.',
  ),
  'promotionType?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The type of promotion applied on this purchase. This field is only set if a promotion is applied when the subscription was purchased. Possible values are: 0. One time code 1. Vanity code',
  ),
  'purchaseType?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The type of purchase of the subscription. This field is only set if this purchase was not made using the standard in-app billing flow. Possible values are: 0. Test (i.e. purchased from a license testing account) 1. Promo (i.e. purchased using a promo code)',
  ),
  'startTimeMillis?': type('string').describe(
    'Time at which the subscription was granted, in milliseconds since the Epoch.',
  ),
  'userCancellationTimeMillis?': type('string').describe(
    'The time at which the subscription was canceled by the user, in milliseconds since the epoch. Only present if cancelReason is 0.',
  ),
}).describe(
  "A SubscriptionPurchase resource indicates the status of a user's subscription purchase.",
)

export type SubscriptionPurchase = typeof SubscriptionPurchaseSchema.infer

export const SubscriptionPurchaseLineItemSchema = type({
  'autoRenewingPlan?': AutoRenewingPlanSchema.describe('The item is auto renewing.'),
  'expiryTime?': type('string').describe(
    'Time at which the subscription expired or will expire unless the access is extended (ex. renews).',
  ),
  'offerDetails?': OfferDetailsSchema.describe('The offer details for this item.'),
  'prepaidPlan?': PrepaidPlanSchema.describe('The item is prepaid.'),
  'productId?': type('string').describe("The purchased product ID (for example, 'monthly001')."),
}).describe('Item-level info for a subscription purchase.')

export type SubscriptionPurchaseLineItem = typeof SubscriptionPurchaseLineItemSchema.infer

export const TestPurchaseSchema = type({}).describe(
  'Whether this subscription purchase is a test purchase.',
)

export type TestPurchase = typeof TestPurchaseSchema.infer

export const SubscriptionPurchaseV2Schema = type({
  'acknowledgementState?': type(
    "'ACKNOWLEDGEMENT_STATE_UNSPECIFIED' | 'ACKNOWLEDGEMENT_STATE_PENDING' | 'ACKNOWLEDGEMENT_STATE_ACKNOWLEDGED'",
  ).describe('The acknowledgement state of the subscription.'),
  'canceledStateContext?': CanceledStateContextSchema.describe(
    'Additional context around canceled subscriptions. Only present if the subscription currently has subscription_state SUBSCRIPTION_STATE_CANCELED.',
  ),
  'externalAccountIdentifiers?': ExternalAccountIdentifiersSchema.describe(
    'User account identifier in the third-party service.',
  ),
  'kind?': type('string').describe(
    'This kind represents a SubscriptionPurchaseV2 object in the androidpublisher service.',
  ),
  'latestOrderId?': type('string').describe(
    'The order id of the latest order associated with the purchase of the subscription. For autoRenewing subscription, this is the order id of signup order if it is not renewed yet, or the last recurring order id (success, pending, or declined order). For prepaid subscription, this is the order id associated with the queried purchase token.',
  ),
  'lineItems?': type(SubscriptionPurchaseLineItemSchema)
    .array()
    .describe(
      'Item-level info for a subscription purchase. The items in the same purchase should be either all with AutoRenewingPlan or all with PrepaidPlan.',
    ),
  'linkedPurchaseToken?': type('string').describe(
    'The purchase token of the old subscription if this subscription is one of the following: * Re-signup of a canceled but non-lapsed subscription * Upgrade/downgrade from a previous subscription. * Convert from prepaid to auto renewing subscription. * Convert from an auto renewing subscription to prepaid. * Topup a prepaid subscription.',
  ),
  'pausedStateContext?': PausedStateContextSchema.describe(
    'Additional context around paused subscriptions. Only present if the subscription currently has subscription_state SUBSCRIPTION_STATE_PAUSED.',
  ),
  'regionCode?': type('string').describe(
    'ISO 3166-1 alpha-2 billing country/region code of the user at the time the subscription was granted.',
  ),
  'startTime?': type('string').describe(
    'Time at which the subscription was granted. Not set for pending subscriptions (subscription was created but awaiting payment during signup).',
  ),
  'subscribeWithGoogleInfo?': SubscribeWithGoogleInfoSchema.describe(
    "User profile associated with purchases made with 'Subscribe with Google'.",
  ),
  'subscriptionState?': type(
    "'SUBSCRIPTION_STATE_UNSPECIFIED' | 'SUBSCRIPTION_STATE_PENDING' | 'SUBSCRIPTION_STATE_ACTIVE' | 'SUBSCRIPTION_STATE_PAUSED' | 'SUBSCRIPTION_STATE_IN_GRACE_PERIOD' | 'SUBSCRIPTION_STATE_ON_HOLD' | 'SUBSCRIPTION_STATE_CANCELED' | 'SUBSCRIPTION_STATE_EXPIRED'",
  ).describe('The current state of the subscription.'),
  'testPurchase?': TestPurchaseSchema.describe(
    'Only present if this subscription purchase is a test purchase.',
  ),
}).describe("Indicates the status of a user's subscription purchase.")

export type SubscriptionPurchaseV2 = typeof SubscriptionPurchaseV2Schema.infer

export const SubscriptionPurchasesAcknowledgeRequestSchema = type({
  'developerPayload?': type('string').describe('Payload to attach to the purchase.'),
}).describe('Request for the purchases.subscriptions.acknowledge API.')

export type SubscriptionPurchasesAcknowledgeRequest =
  typeof SubscriptionPurchasesAcknowledgeRequestSchema.infer

export const SubscriptionPurchasesDeferRequestSchema = type({
  'deferralInfo?': SubscriptionDeferralInfoSchema.describe(
    'The information about the new desired expiry time for the subscription.',
  ),
}).describe('Request for the purchases.subscriptions.defer API.')

export type SubscriptionPurchasesDeferRequest = typeof SubscriptionPurchasesDeferRequestSchema.infer

export const SubscriptionPurchasesDeferResponseSchema = type({
  'newExpiryTimeMillis?': type('string').describe(
    'The new expiry time for the subscription in milliseconds since the Epoch.',
  ),
}).describe('Response for the purchases.subscriptions.defer API.')

export type SubscriptionPurchasesDeferResponse =
  typeof SubscriptionPurchasesDeferResponseSchema.infer

export const VariantSchema = type({
  'deviceSpec?': DeviceSpecSchema.describe('The device spec used to generate the APK.'),
  'variantId?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'Output only. The ID of a previously created system APK variant.',
  ),
}).describe(
  'APK that is suitable for inclusion in a system image. The resource of SystemApksService.',
)

export type Variant = typeof VariantSchema.infer

export const SystemApksListResponseSchema = type({
  'variants?': type(VariantSchema).array().describe('All system APK variants created.'),
}).describe('Response to list previously created system APK variants.')

export type SystemApksListResponse = typeof SystemApksListResponseSchema.infer

export const TestersSchema = type({
  'googleGroups?': type('string[]').describe('All testing Google Groups, as email addresses.'),
}).describe(
  'The testers of an app. The resource for TestersService. Note: while it is possible in the Play Console UI to add testers via email lists, email lists are not supported by this resource.',
)

export type Testers = typeof TestersSchema.infer

export const TrackReleaseSchema = type({
  'countryTargeting?': CountryTargetingSchema.describe(
    'Restricts a release to a specific set of countries.',
  ),
  'inAppUpdatePriority?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'In-app update priority of the release. All newly added APKs in the release will be considered at this priority. Can take values in the range [0, 5], with 5 the highest priority. Defaults to 0. in_app_update_priority can not be updated once the release is rolled out. See https://developer.android.com/guide/playcore/in-app-updates.',
  ),
  'name?': type('string').describe(
    "The release name. Not required to be unique. If not set, the name is generated from the APK's version_name. If the release contains multiple APKs, the name is generated from the date.",
  ),
  'releaseNotes?': type(LocalizedTextSchema)
    .array()
    .describe('A description of what is new in this release.'),
  'status?': type("'statusUnspecified' | 'draft' | 'inProgress' | 'halted' | 'completed'").describe(
    'The status of the release.',
  ),
  'userFraction?': type('number').describe(
    'Fraction of users who are eligible for a staged release. 0 < fraction < 1. Can only be set when status is "inProgress" or "halted".',
  ),
  'versionCodes?': type('string[]').describe(
    'Version codes of all APKs in the release. Must include version codes to retain from previous releases.',
  ),
}).describe('A release within a track.')

export type TrackRelease = typeof TrackReleaseSchema.infer

export const TrackSchema = type({
  'releases?': type(TrackReleaseSchema)
    .array()
    .describe(
      'In a read request, represents all active releases in the track. In an update request, represents desired changes.',
    ),
  'track?': type('string').describe(
    'Identifier of the track. Form factor tracks have a special prefix as an identifier, for example `wear:production`, `automotive:production`. [More on track name](https://developers.google.com/android-publisher/tracks#ff-track-name)',
  ),
}).describe('A track configuration. The resource for TracksService.')

export type Track = typeof TrackSchema.infer

export const TrackTargetedCountrySchema = type({
  'countryCode?': type('string').describe('The country to target, as a two-letter CLDR code.'),
}).describe('Representation of a single country where the contents of a track are available.')

export type TrackTargetedCountry = typeof TrackTargetedCountrySchema.infer

export const TrackCountryAvailabilitySchema = type({
  'countries?': type(TrackTargetedCountrySchema)
    .array()
    .describe(
      'A list of one or more countries where artifacts in this track are available. This list includes all countries that are targeted by the track, even if only specific carriers are targeted in that country.',
    ),
  'restOfWorld?': type('boolean').describe(
    'Whether artifacts in this track are available to "rest of the world" countries.',
  ),
  'syncWithProduction?': type('boolean').describe(
    'Whether this track\'s availability is synced with the default production track. See https://support.google.com/googleplay/android-developer/answer/7550024 for more information on syncing country availability with production. Note that if this is true, the returned "countries" and "rest_of_world" fields will reflect the values for the default production track.',
  ),
}).describe('Resource for per-track country availability information.')

export type TrackCountryAvailability = typeof TrackCountryAvailabilitySchema.infer

export const TracksListResponseSchema = type({
  'kind?': type('string').describe(
    'The kind of this response ("androidpublisher#tracksListResponse").',
  ),
  'tracks?': type(TrackSchema).array().describe('All tracks.'),
}).describe('Response listing all tracks.')

export type TracksListResponse = typeof TracksListResponseSchema.infer

export const VoidedPurchaseSchema = type({
  'kind?': type('string').describe(
    'This kind represents a voided purchase object in the androidpublisher service.',
  ),
  'orderId?': type('string').describe(
    'The order id which uniquely identifies a one-time purchase, subscription purchase, or subscription renewal.',
  ),
  'purchaseTimeMillis?': type('string').describe(
    'The time at which the purchase was made, in milliseconds since the epoch (Jan 1, 1970).',
  ),
  'purchaseToken?': type('string').describe(
    'The token which uniquely identifies a one-time purchase or subscription. To uniquely identify subscription renewals use order_id (available starting from version 3 of the API).',
  ),
  'voidedReason?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The reason why the purchase was voided, possible values are: 0. Other 1. Remorse 2. Not_received 3. Defective 4. Accidental_purchase 5. Fraud 6. Friendly_fraud 7. Chargeback',
  ),
  'voidedSource?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The initiator of voided purchase, possible values are: 0. User 1. Developer 2. Google',
  ),
  'voidedTimeMillis?': type('string').describe(
    'The time at which the purchase was canceled/refunded/charged-back, in milliseconds since the epoch (Jan 1, 1970).',
  ),
}).describe(
  'A VoidedPurchase resource indicates a purchase that was either canceled/refunded/charged-back.',
)

export type VoidedPurchase = typeof VoidedPurchaseSchema.infer

export const VoidedPurchasesListResponseSchema = type({
  'pageInfo?': PageInfoSchema.describe('General pagination information.'),
  'tokenPagination?': TokenPaginationSchema.describe(
    'Pagination information for token pagination.',
  ),
  'voidedPurchases?': type(VoidedPurchaseSchema).array(),
}).describe('Response for the voidedpurchases.list API.')

export type VoidedPurchasesListResponse = typeof VoidedPurchasesListResponseSchema.infer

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
        'https://www.googleapis.com/auth/androidpublisher':
          'View and manage your Google Play Developer account',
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
        'https://www.googleapis.com/auth/androidpublisher':
          'View and manage your Google Play Developer account',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const postAndroidpublisherV3ApplicationsInternalappsharingPackageNameArtifactsApkHandler =
  defineHandler({
    param: { '~standard': type({ packageName: 'string' })['~standard'] },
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
    response: { '~standard': InternalAppSharingArtifactSchema['~standard'] },
  })

export const postAndroidpublisherV3ApplicationsInternalappsharingPackageNameArtifactsBundleHandler =
  defineHandler({
    param: { '~standard': type({ packageName: 'string' })['~standard'] },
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
    response: { '~standard': InternalAppSharingArtifactSchema['~standard'] },
  })

export const getAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsHandler = defineHandler({
  param: { '~standard': type({ packageName: 'string' })['~standard'] },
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
  response: { '~standard': ListDeviceTierConfigsResponseSchema['~standard'] },
})

export const postAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsHandler = defineHandler({
  param: { '~standard': type({ packageName: 'string' })['~standard'] },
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
      'allowUnknownDevices?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': DeviceTierConfigSchema['~standard'] },
  response: { '~standard': DeviceTierConfigSchema['~standard'] },
})

export const getAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsDeviceTierConfigIdHandler =
  defineHandler({
    param: {
      '~standard': type({ packageName: 'string', deviceTierConfigId: 'string' })['~standard'],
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
    response: { '~standard': DeviceTierConfigSchema['~standard'] },
  })

export const postAndroidpublisherV3ApplicationsPackageNameEditsHandler = defineHandler({
  param: { '~standard': type({ packageName: 'string' })['~standard'] },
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
  json: { '~standard': AppEditSchema['~standard'] },
  response: { '~standard': AppEditSchema['~standard'] },
})

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdHandler = defineHandler({
  param: { '~standard': type({ packageName: 'string', editId: 'string' })['~standard'] },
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
  response: { '~standard': AppEditSchema['~standard'] },
})

export const deleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdHandler = defineHandler({
  param: { '~standard': type({ packageName: 'string', editId: 'string' })['~standard'] },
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
})

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksHandler = defineHandler({
  param: { '~standard': type({ packageName: 'string', editId: 'string' })['~standard'] },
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
  response: { '~standard': ApksListResponseSchema['~standard'] },
})

export const postAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksHandler = defineHandler({
  param: { '~standard': type({ packageName: 'string', editId: 'string' })['~standard'] },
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
  response: { '~standard': ApkSchema['~standard'] },
})

export const postAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksExternallyHostedHandler =
  defineHandler({
    param: { '~standard': type({ packageName: 'string', editId: 'string' })['~standard'] },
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
    json: { '~standard': ApksAddExternallyHostedRequestSchema['~standard'] },
    response: { '~standard': ApksAddExternallyHostedResponseSchema['~standard'] },
  })

export const postAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeDeobfuscationFilesDeobfuscationFileTypeHandler =
  defineHandler({
    param: {
      '~standard': type({
        packageName: 'string',
        editId: 'string',
        apkVersionCode: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        deobfuscationFileType: "'deobfuscationFileTypeUnspecified' | 'proguard' | 'nativeCode'",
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
    response: { '~standard': DeobfuscationFilesUploadResponseSchema['~standard'] },
  })

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeHandler =
  defineHandler({
    param: {
      '~standard': type({
        packageName: 'string',
        editId: 'string',
        apkVersionCode: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        expansionFileType: "'expansionFileTypeUnspecified' | 'main' | 'patch'",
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
    response: { '~standard': ExpansionFileSchema['~standard'] },
  })

export const putAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeHandler =
  defineHandler({
    param: {
      '~standard': type({
        packageName: 'string',
        editId: 'string',
        apkVersionCode: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        expansionFileType: "'expansionFileTypeUnspecified' | 'main' | 'patch'",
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
    json: { '~standard': ExpansionFileSchema['~standard'] },
    response: { '~standard': ExpansionFileSchema['~standard'] },
  })

export const postAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeHandler =
  defineHandler({
    param: {
      '~standard': type({
        packageName: 'string',
        editId: 'string',
        apkVersionCode: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        expansionFileType: "'expansionFileTypeUnspecified' | 'main' | 'patch'",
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
    response: { '~standard': ExpansionFilesUploadResponseSchema['~standard'] },
  })

export const patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeHandler =
  defineHandler({
    param: {
      '~standard': type({
        packageName: 'string',
        editId: 'string',
        apkVersionCode: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        expansionFileType: "'expansionFileTypeUnspecified' | 'main' | 'patch'",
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
    json: { '~standard': ExpansionFileSchema['~standard'] },
    response: { '~standard': ExpansionFileSchema['~standard'] },
  })

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdBundlesHandler = defineHandler({
  param: { '~standard': type({ packageName: 'string', editId: 'string' })['~standard'] },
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
  response: { '~standard': BundlesListResponseSchema['~standard'] },
})

export const postAndroidpublisherV3ApplicationsPackageNameEditsEditIdBundlesHandler = defineHandler(
  {
    param: { '~standard': type({ packageName: 'string', editId: 'string' })['~standard'] },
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
        'ackBundleInstallationWarning?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'deviceTierConfigId?': 'string',
      })['~standard'],
    },
    response: { '~standard': BundleSchema['~standard'] },
  },
)

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdCountryAvailabilityTrackHandler =
  defineHandler({
    param: {
      '~standard': type({ packageName: 'string', editId: 'string', track: 'string' })['~standard'],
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
    response: { '~standard': TrackCountryAvailabilitySchema['~standard'] },
  })

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetailsHandler = defineHandler({
  param: { '~standard': type({ packageName: 'string', editId: 'string' })['~standard'] },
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
  response: { '~standard': AppDetailsSchema['~standard'] },
})

export const putAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetailsHandler = defineHandler({
  param: { '~standard': type({ packageName: 'string', editId: 'string' })['~standard'] },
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
  json: { '~standard': AppDetailsSchema['~standard'] },
  response: { '~standard': AppDetailsSchema['~standard'] },
})

export const patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetailsHandler =
  defineHandler({
    param: { '~standard': type({ packageName: 'string', editId: 'string' })['~standard'] },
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
    json: { '~standard': AppDetailsSchema['~standard'] },
    response: { '~standard': AppDetailsSchema['~standard'] },
  })

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsHandler = defineHandler(
  {
    param: { '~standard': type({ packageName: 'string', editId: 'string' })['~standard'] },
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
    response: { '~standard': ListingsListResponseSchema['~standard'] },
  },
)

export const deleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsHandler =
  defineHandler({
    param: { '~standard': type({ packageName: 'string', editId: 'string' })['~standard'] },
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
  })

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageHandler =
  defineHandler({
    param: {
      '~standard': type({ packageName: 'string', editId: 'string', language: 'string' })[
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
      })['~standard'],
    },
    response: { '~standard': ListingSchema['~standard'] },
  })

export const putAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageHandler =
  defineHandler({
    param: {
      '~standard': type({ packageName: 'string', editId: 'string', language: 'string' })[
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
      })['~standard'],
    },
    json: { '~standard': ListingSchema['~standard'] },
    response: { '~standard': ListingSchema['~standard'] },
  })

export const deleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageHandler =
  defineHandler({
    param: {
      '~standard': type({ packageName: 'string', editId: 'string', language: 'string' })[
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
      })['~standard'],
    },
  })

export const patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageHandler =
  defineHandler({
    param: {
      '~standard': type({ packageName: 'string', editId: 'string', language: 'string' })[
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
      })['~standard'],
    },
    json: { '~standard': ListingSchema['~standard'] },
    response: { '~standard': ListingSchema['~standard'] },
  })

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeHandler =
  defineHandler({
    param: {
      '~standard': type({
        packageName: 'string',
        editId: 'string',
        language: 'string',
        imageType:
          "'appImageTypeUnspecified' | 'phoneScreenshots' | 'sevenInchScreenshots' | 'tenInchScreenshots' | 'tvScreenshots' | 'wearScreenshots' | 'icon' | 'featureGraphic' | 'tvBanner'",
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
    response: { '~standard': ImagesListResponseSchema['~standard'] },
  })

export const postAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeHandler =
  defineHandler({
    param: {
      '~standard': type({
        packageName: 'string',
        editId: 'string',
        language: 'string',
        imageType:
          "'appImageTypeUnspecified' | 'phoneScreenshots' | 'sevenInchScreenshots' | 'tenInchScreenshots' | 'tvScreenshots' | 'wearScreenshots' | 'icon' | 'featureGraphic' | 'tvBanner'",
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
    response: { '~standard': ImagesUploadResponseSchema['~standard'] },
  })

export const deleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeHandler =
  defineHandler({
    param: {
      '~standard': type({
        packageName: 'string',
        editId: 'string',
        language: 'string',
        imageType:
          "'appImageTypeUnspecified' | 'phoneScreenshots' | 'sevenInchScreenshots' | 'tenInchScreenshots' | 'tvScreenshots' | 'wearScreenshots' | 'icon' | 'featureGraphic' | 'tvBanner'",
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
    response: { '~standard': ImagesDeleteAllResponseSchema['~standard'] },
  })

export const deleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeImageIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        packageName: 'string',
        editId: 'string',
        language: 'string',
        imageType:
          "'appImageTypeUnspecified' | 'phoneScreenshots' | 'sevenInchScreenshots' | 'tenInchScreenshots' | 'tvScreenshots' | 'wearScreenshots' | 'icon' | 'featureGraphic' | 'tvBanner'",
        imageId: 'string',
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
  })

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrackHandler =
  defineHandler({
    param: {
      '~standard': type({ packageName: 'string', editId: 'string', track: 'string' })['~standard'],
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
    response: { '~standard': TestersSchema['~standard'] },
  })

export const putAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrackHandler =
  defineHandler({
    param: {
      '~standard': type({ packageName: 'string', editId: 'string', track: 'string' })['~standard'],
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
    json: { '~standard': TestersSchema['~standard'] },
    response: { '~standard': TestersSchema['~standard'] },
  })

export const patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrackHandler =
  defineHandler({
    param: {
      '~standard': type({ packageName: 'string', editId: 'string', track: 'string' })['~standard'],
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
    json: { '~standard': TestersSchema['~standard'] },
    response: { '~standard': TestersSchema['~standard'] },
  })

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksHandler = defineHandler({
  param: { '~standard': type({ packageName: 'string', editId: 'string' })['~standard'] },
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
  response: { '~standard': TracksListResponseSchema['~standard'] },
})

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrackHandler =
  defineHandler({
    param: {
      '~standard': type({ packageName: 'string', editId: 'string', track: 'string' })['~standard'],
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
    response: { '~standard': TrackSchema['~standard'] },
  })

export const putAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrackHandler =
  defineHandler({
    param: {
      '~standard': type({ packageName: 'string', editId: 'string', track: 'string' })['~standard'],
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
    json: { '~standard': TrackSchema['~standard'] },
    response: { '~standard': TrackSchema['~standard'] },
  })

export const patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrackHandler =
  defineHandler({
    param: {
      '~standard': type({ packageName: 'string', editId: 'string', track: 'string' })['~standard'],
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
    json: { '~standard': TrackSchema['~standard'] },
    response: { '~standard': TrackSchema['~standard'] },
  })

export const postAndroidpublisherV3ApplicationsPackageNameEditsEditIdCommitHandler = defineHandler({
  param: { '~standard': type({ packageName: 'string', editId: 'string' })['~standard'] },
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
      'changesNotSentForReview?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': AppEditSchema['~standard'] },
})

export const postAndroidpublisherV3ApplicationsPackageNameEditsEditIdValidateHandler =
  defineHandler({
    param: { '~standard': type({ packageName: 'string', editId: 'string' })['~standard'] },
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
    response: { '~standard': AppEditSchema['~standard'] },
  })

export const getAndroidpublisherV3ApplicationsPackageNameGeneratedApksVersionCodeHandler =
  defineHandler({
    param: {
      '~standard': type({
        packageName: 'string',
        versionCode: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    response: { '~standard': GeneratedApksListResponseSchema['~standard'] },
  })

export const getAndroidpublisherV3ApplicationsPackageNameGeneratedApksVersionCodeDownloadsDownloadIdDownloadHandler =
  defineHandler({
    param: {
      '~standard': type({
        packageName: 'string',
        versionCode: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        downloadId: 'string',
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
  })

export const getAndroidpublisherV3ApplicationsPackageNameInappproductsHandler = defineHandler({
  param: { '~standard': type({ packageName: 'string' })['~standard'] },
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
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startIndex?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'token?': 'string',
    })['~standard'],
  },
  response: { '~standard': InappproductsListResponseSchema['~standard'] },
})

export const postAndroidpublisherV3ApplicationsPackageNameInappproductsHandler = defineHandler({
  param: { '~standard': type({ packageName: 'string' })['~standard'] },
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
      'autoConvertMissingPrices?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  json: { '~standard': InAppProductSchema['~standard'] },
  response: { '~standard': InAppProductSchema['~standard'] },
})

export const getAndroidpublisherV3ApplicationsPackageNameInappproductsSkuHandler = defineHandler({
  param: { '~standard': type({ packageName: 'string', sku: 'string' })['~standard'] },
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
  response: { '~standard': InAppProductSchema['~standard'] },
})

export const putAndroidpublisherV3ApplicationsPackageNameInappproductsSkuHandler = defineHandler({
  param: { '~standard': type({ packageName: 'string', sku: 'string' })['~standard'] },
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
      'allowMissing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'autoConvertMissingPrices?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  json: { '~standard': InAppProductSchema['~standard'] },
  response: { '~standard': InAppProductSchema['~standard'] },
})

export const deleteAndroidpublisherV3ApplicationsPackageNameInappproductsSkuHandler = defineHandler(
  {
    param: { '~standard': type({ packageName: 'string', sku: 'string' })['~standard'] },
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
  },
)

export const patchAndroidpublisherV3ApplicationsPackageNameInappproductsSkuHandler = defineHandler({
  param: { '~standard': type({ packageName: 'string', sku: 'string' })['~standard'] },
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
      'autoConvertMissingPrices?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  json: { '~standard': InAppProductSchema['~standard'] },
  response: { '~standard': InAppProductSchema['~standard'] },
})

export const postAndroidpublisherV3ApplicationsPackageNameOrdersOrderIdRefundHandler =
  defineHandler({
    param: { '~standard': type({ packageName: 'string', orderId: 'string' })['~standard'] },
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
        'revoke?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
  })

export const postAndroidpublisherV3ApplicationsPackageNamePricingConvertRegionPricesHandler =
  defineHandler({
    param: { '~standard': type({ packageName: 'string' })['~standard'] },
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
    json: { '~standard': ConvertRegionPricesRequestSchema['~standard'] },
    response: { '~standard': ConvertRegionPricesResponseSchema['~standard'] },
  })

export const getAndroidpublisherV3ApplicationsPackageNamePurchasesProductsProductIdTokensTokenHandler =
  defineHandler({
    param: {
      '~standard': type({ packageName: 'string', productId: 'string', token: 'string' })[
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
      })['~standard'],
    },
    response: { '~standard': ProductPurchaseSchema['~standard'] },
  })

export const postAndroidpublisherV3ApplicationsPackageNamePurchasesProductsProductIdTokensTokenAcknowledgeHandler =
  defineHandler({
    param: {
      '~standard': type({ packageName: 'string', productId: 'string', token: 'string' })[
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
      })['~standard'],
    },
    json: { '~standard': ProductPurchasesAcknowledgeRequestSchema['~standard'] },
  })

export const postAndroidpublisherV3ApplicationsPackageNamePurchasesProductsProductIdTokensTokenConsumeHandler =
  defineHandler({
    param: {
      '~standard': type({ packageName: 'string', productId: 'string', token: 'string' })[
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
      })['~standard'],
    },
  })

export const getAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenHandler =
  defineHandler({
    param: {
      '~standard': type({ packageName: 'string', subscriptionId: 'string', token: 'string' })[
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
      })['~standard'],
    },
    response: { '~standard': SubscriptionPurchaseSchema['~standard'] },
  })

export const postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenAcknowledgeHandler =
  defineHandler({
    param: {
      '~standard': type({ packageName: 'string', subscriptionId: 'string', token: 'string' })[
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
      })['~standard'],
    },
    json: { '~standard': SubscriptionPurchasesAcknowledgeRequestSchema['~standard'] },
  })

export const postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenCancelHandler =
  defineHandler({
    param: {
      '~standard': type({ packageName: 'string', subscriptionId: 'string', token: 'string' })[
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
      })['~standard'],
    },
  })

export const postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenDeferHandler =
  defineHandler({
    param: {
      '~standard': type({ packageName: 'string', subscriptionId: 'string', token: 'string' })[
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
      })['~standard'],
    },
    json: { '~standard': SubscriptionPurchasesDeferRequestSchema['~standard'] },
    response: { '~standard': SubscriptionPurchasesDeferResponseSchema['~standard'] },
  })

export const postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenRefundHandler =
  defineHandler({
    param: {
      '~standard': type({ packageName: 'string', subscriptionId: 'string', token: 'string' })[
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
      })['~standard'],
    },
  })

export const postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenRevokeHandler =
  defineHandler({
    param: {
      '~standard': type({ packageName: 'string', subscriptionId: 'string', token: 'string' })[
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
      })['~standard'],
    },
  })

export const getAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsv2TokensTokenHandler =
  defineHandler({
    param: { '~standard': type({ packageName: 'string', token: 'string' })['~standard'] },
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
    response: { '~standard': SubscriptionPurchaseV2Schema['~standard'] },
  })

export const getAndroidpublisherV3ApplicationsPackageNamePurchasesVoidedpurchasesHandler =
  defineHandler({
    param: { '~standard': type({ packageName: 'string' })['~standard'] },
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
        'endTime?': 'string',
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startIndex?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startTime?': 'string',
        'token?': 'string',
        'type?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    response: { '~standard': VoidedPurchasesListResponseSchema['~standard'] },
  })

export const getAndroidpublisherV3ApplicationsPackageNameReviewsHandler = defineHandler({
  param: { '~standard': type({ packageName: 'string' })['~standard'] },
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
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startIndex?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'token?': 'string',
      'translationLanguage?': 'string',
    })['~standard'],
  },
  response: { '~standard': ReviewsListResponseSchema['~standard'] },
})

export const getAndroidpublisherV3ApplicationsPackageNameReviewsReviewIdHandler = defineHandler({
  param: { '~standard': type({ packageName: 'string', reviewId: 'string' })['~standard'] },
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
      'translationLanguage?': 'string',
    })['~standard'],
  },
  response: { '~standard': ReviewSchema['~standard'] },
})

export const postAndroidpublisherV3ApplicationsPackageNameReviewsReviewIdReplyHandler =
  defineHandler({
    param: { '~standard': type({ packageName: 'string', reviewId: 'string' })['~standard'] },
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
    json: { '~standard': ReviewsReplyRequestSchema['~standard'] },
    response: { '~standard': ReviewsReplyResponseSchema['~standard'] },
  })

export const getAndroidpublisherV3ApplicationsPackageNameSubscriptionsHandler = defineHandler({
  param: { '~standard': type({ packageName: 'string' })['~standard'] },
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
      'showArchived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ListSubscriptionsResponseSchema['~standard'] },
})

export const postAndroidpublisherV3ApplicationsPackageNameSubscriptionsHandler = defineHandler({
  param: { '~standard': type({ packageName: 'string' })['~standard'] },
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
      'productId?': 'string',
      'regionsVersion.version?': 'string',
    })['~standard'],
  },
  json: { '~standard': SubscriptionSchema['~standard'] },
  response: { '~standard': SubscriptionSchema['~standard'] },
})

export const getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdHandler =
  defineHandler({
    param: { '~standard': type({ packageName: 'string', productId: 'string' })['~standard'] },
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
    response: { '~standard': SubscriptionSchema['~standard'] },
  })

export const deleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdHandler =
  defineHandler({
    param: { '~standard': type({ packageName: 'string', productId: 'string' })['~standard'] },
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
  })

export const patchAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdHandler =
  defineHandler({
    param: { '~standard': type({ packageName: 'string', productId: 'string' })['~standard'] },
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
        'regionsVersion.version?': 'string',
        'updateMask?': 'string',
      })['~standard'],
    },
    json: { '~standard': SubscriptionSchema['~standard'] },
    response: { '~standard': SubscriptionSchema['~standard'] },
  })

export const deleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdHandler =
  defineHandler({
    param: {
      '~standard': type({ packageName: 'string', productId: 'string', basePlanId: 'string' })[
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
      })['~standard'],
    },
  })

export const getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersHandler =
  defineHandler({
    param: {
      '~standard': type({ packageName: 'string', productId: 'string', basePlanId: 'string' })[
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
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      })['~standard'],
    },
    response: { '~standard': ListSubscriptionOffersResponseSchema['~standard'] },
  })

export const postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersHandler =
  defineHandler({
    param: {
      '~standard': type({ packageName: 'string', productId: 'string', basePlanId: 'string' })[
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
        'offerId?': 'string',
        'regionsVersion.version?': 'string',
      })['~standard'],
    },
    json: { '~standard': SubscriptionOfferSchema['~standard'] },
    response: { '~standard': SubscriptionOfferSchema['~standard'] },
  })

export const getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        packageName: 'string',
        productId: 'string',
        basePlanId: 'string',
        offerId: 'string',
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
    response: { '~standard': SubscriptionOfferSchema['~standard'] },
  })

export const deleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        packageName: 'string',
        productId: 'string',
        basePlanId: 'string',
        offerId: 'string',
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
  })

export const patchAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        packageName: 'string',
        productId: 'string',
        basePlanId: 'string',
        offerId: 'string',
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
        'regionsVersion.version?': 'string',
        'updateMask?': 'string',
      })['~standard'],
    },
    json: { '~standard': SubscriptionOfferSchema['~standard'] },
    response: { '~standard': SubscriptionOfferSchema['~standard'] },
  })

export const postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdActivateHandler =
  defineHandler({
    param: {
      '~standard': type({
        packageName: 'string',
        productId: 'string',
        basePlanId: 'string',
        offerId: 'string',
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
    json: { '~standard': ActivateSubscriptionOfferRequestSchema['~standard'] },
    response: { '~standard': SubscriptionOfferSchema['~standard'] },
  })

export const postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdDeactivateHandler =
  defineHandler({
    param: {
      '~standard': type({
        packageName: 'string',
        productId: 'string',
        basePlanId: 'string',
        offerId: 'string',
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
    json: { '~standard': DeactivateSubscriptionOfferRequestSchema['~standard'] },
    response: { '~standard': SubscriptionOfferSchema['~standard'] },
  })

export const postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdActivateHandler =
  defineHandler({
    param: {
      '~standard': type({ packageName: 'string', productId: 'string', basePlanId: 'string' })[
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
      })['~standard'],
    },
    json: { '~standard': ActivateBasePlanRequestSchema['~standard'] },
    response: { '~standard': SubscriptionSchema['~standard'] },
  })

export const postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdDeactivateHandler =
  defineHandler({
    param: {
      '~standard': type({ packageName: 'string', productId: 'string', basePlanId: 'string' })[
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
      })['~standard'],
    },
    json: { '~standard': DeactivateBasePlanRequestSchema['~standard'] },
    response: { '~standard': SubscriptionSchema['~standard'] },
  })

export const postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdMigratePricesHandler =
  defineHandler({
    param: {
      '~standard': type({ packageName: 'string', productId: 'string', basePlanId: 'string' })[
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
      })['~standard'],
    },
    json: { '~standard': MigrateBasePlanPricesRequestSchema['~standard'] },
    response: { '~standard': MigrateBasePlanPricesResponseSchema['~standard'] },
  })

export const postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdArchiveHandler =
  defineHandler({
    param: { '~standard': type({ packageName: 'string', productId: 'string' })['~standard'] },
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
    json: { '~standard': ArchiveSubscriptionRequestSchema['~standard'] },
    response: { '~standard': SubscriptionSchema['~standard'] },
  })

export const getAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsHandler =
  defineHandler({
    param: { '~standard': type({ packageName: 'string', versionCode: 'string' })['~standard'] },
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
    response: { '~standard': SystemApksListResponseSchema['~standard'] },
  })

export const postAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsHandler =
  defineHandler({
    param: { '~standard': type({ packageName: 'string', versionCode: 'string' })['~standard'] },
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
    json: { '~standard': VariantSchema['~standard'] },
    response: { '~standard': VariantSchema['~standard'] },
  })

export const getAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsVariantIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        packageName: 'string',
        versionCode: 'string',
        variantId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    response: { '~standard': VariantSchema['~standard'] },
  })

export const getAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsVariantIdDownloadHandler =
  defineHandler({
    param: {
      '~standard': type({
        packageName: 'string',
        versionCode: 'string',
        variantId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
  })

export const getAndroidpublisherV3NameHandler = defineHandler({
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
  response: { '~standard': ExternalTransactionSchema['~standard'] },
})

export const deleteAndroidpublisherV3NameHandler = defineHandler({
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
})

export const patchAndroidpublisherV3NameHandler = defineHandler({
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
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': UserSchema['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const postAndroidpublisherV3NameRefundHandler = defineHandler({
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
  json: { '~standard': RefundExternalTransactionRequestSchema['~standard'] },
  response: { '~standard': ExternalTransactionSchema['~standard'] },
})

export const postAndroidpublisherV3ParentExternalTransactionsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
      'externalTransactionId?': 'string',
    })['~standard'],
  },
  json: { '~standard': ExternalTransactionSchema['~standard'] },
  response: { '~standard': ExternalTransactionSchema['~standard'] },
})

export const postAndroidpublisherV3ParentGrantsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
  json: { '~standard': GrantSchema['~standard'] },
  response: { '~standard': GrantSchema['~standard'] },
})

export const getAndroidpublisherV3ParentUsersHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
  response: { '~standard': ListUsersResponseSchema['~standard'] },
})

export const postAndroidpublisherV3ParentUsersHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
