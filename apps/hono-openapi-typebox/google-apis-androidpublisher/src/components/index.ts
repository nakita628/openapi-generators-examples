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

export const TargetingRuleScopeSchema = Type.Object(
  {
    specificSubscriptionInApp: Type.Optional(
      Type.String({
        description:
          'The scope of the current targeting rule is the subscription with the specified subscription ID. Must be a subscription within the same parent app.',
      }),
    ),
  },
  {
    ref: 'TargetingRuleScope',
    description:
      'Defines the scope of subscriptions which a targeting rule can match to target offers to users based on past or current entitlement.',
  },
)

export type TargetingRuleScope = Static<typeof TargetingRuleScopeSchema>

export const AcquisitionTargetingRuleSchema = Type.Object(
  { scope: Type.Optional(TargetingRuleScopeSchema) },
  {
    ref: 'AcquisitionTargetingRule',
    description: 'Represents a targeting rule of the form: User never had {scope} before.',
  },
)

export type AcquisitionTargetingRule = Static<typeof AcquisitionTargetingRuleSchema>

export const ActivateBasePlanRequestSchema = Type.Object(
  {},
  { ref: 'ActivateBasePlanRequest', description: 'Request message for ActivateBasePlan.' },
)

export type ActivateBasePlanRequest = Static<typeof ActivateBasePlanRequestSchema>

export const ActivateSubscriptionOfferRequestSchema = Type.Object(
  {},
  {
    ref: 'ActivateSubscriptionOfferRequest',
    description: 'Request message for ActivateSubscriptionOffer.',
  },
)

export type ActivateSubscriptionOfferRequest = Static<typeof ActivateSubscriptionOfferRequestSchema>

export const ApkBinarySchema = Type.Object(
  {
    sha1: Type.Optional(
      Type.String({
        description:
          'A sha1 hash of the APK payload, encoded as a hex string and matching the output of the sha1sum command.',
      }),
    ),
    sha256: Type.Optional(
      Type.String({
        description:
          'A sha256 hash of the APK payload, encoded as a hex string and matching the output of the sha256sum command.',
      }),
    ),
  },
  { ref: 'ApkBinary', description: 'Represents the binary payload of an APK.' },
)

export type ApkBinary = Static<typeof ApkBinarySchema>

export const ApkSchema = Type.Object(
  {
    binary: Type.Optional(ApkBinarySchema),
    versionCode: Type.Optional(
      Type.Integer({
        description: 'The version code of the APK, as specified in the manifest file.',
      }),
    ),
  },
  { ref: 'Apk', description: 'Information about an APK. The resource for ApksService.' },
)

export type Apk = Static<typeof ApkSchema>

export const UsesPermissionSchema = Type.Object(
  {
    maxSdkVersion: Type.Optional(
      Type.Integer({
        description: 'Optionally, the maximum SDK version for which the permission is required.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the permission requested.' })),
  },
  { ref: 'UsesPermission', description: 'A permission used by this APK.' },
)

export type UsesPermission = Static<typeof UsesPermissionSchema>

export const ExternallyHostedApkSchema = Type.Object(
  {
    applicationLabel: Type.Optional(Type.String({ description: 'The application label.' })),
    certificateBase64s: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A certificate (or array of certificates if a certificate-chain is used) used to sign this APK, represented as a base64 encoded byte array.',
      }),
    ),
    externallyHostedUrl: Type.Optional(
      Type.String({
        description: 'The URL at which the APK is hosted. This must be an https URL.',
      }),
    ),
    fileSha1Base64: Type.Optional(
      Type.String({
        description: 'The sha1 checksum of this APK, represented as a base64 encoded byte array.',
      }),
    ),
    fileSha256Base64: Type.Optional(
      Type.String({
        description: 'The sha256 checksum of this APK, represented as a base64 encoded byte array.',
      }),
    ),
    fileSize: Type.Optional(Type.String({ description: 'The file size in bytes of this APK.' })),
    iconBase64: Type.Optional(
      Type.String({ description: 'The icon image from the APK, as a base64 encoded byte array.' }),
    ),
    maximumSdk: Type.Optional(
      Type.Integer({ description: 'The maximum SDK supported by this APK (optional).' }),
    ),
    minimumSdk: Type.Optional(
      Type.Integer({ description: 'The minimum SDK targeted by this APK.' }),
    ),
    nativeCodes: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The native code environments supported by this APK (optional).',
      }),
    ),
    packageName: Type.Optional(Type.String({ description: 'The package name.' })),
    usesFeatures: Type.Optional(
      Type.Array(Type.String(), { description: 'The features required by this APK (optional).' }),
    ),
    usesPermissions: Type.Optional(
      Type.Array(UsesPermissionSchema, { description: 'The permissions requested by this APK.' }),
    ),
    versionCode: Type.Optional(Type.Integer({ description: 'The version code of this APK.' })),
    versionName: Type.Optional(Type.String({ description: 'The version name of this APK.' })),
  },
  {
    ref: 'ExternallyHostedApk',
    description:
      'Defines an APK available for this application that is hosted externally and not uploaded to Google Play. This function is only available to organizations using Managed Play whose application is configured to restrict distribution to the organizations.',
  },
)

export type ExternallyHostedApk = Static<typeof ExternallyHostedApkSchema>

export const ApksAddExternallyHostedRequestSchema = Type.Object(
  { externallyHostedApk: Type.Optional(ExternallyHostedApkSchema) },
  {
    ref: 'ApksAddExternallyHostedRequest',
    description: 'Request to create a new externally hosted APK.',
  },
)

export type ApksAddExternallyHostedRequest = Static<typeof ApksAddExternallyHostedRequestSchema>

export const ApksAddExternallyHostedResponseSchema = Type.Object(
  { externallyHostedApk: Type.Optional(ExternallyHostedApkSchema) },
  {
    ref: 'ApksAddExternallyHostedResponse',
    description: 'Response for creating a new externally hosted APK.',
  },
)

export type ApksAddExternallyHostedResponse = Static<typeof ApksAddExternallyHostedResponseSchema>

export const ApksListResponseSchema = Type.Object(
  {
    apks: Type.Optional(Type.Array(ApkSchema, { description: 'All APKs.' })),
    kind: Type.Optional(
      Type.String({
        description: 'The kind of this response ("androidpublisher#apksListResponse").',
      }),
    ),
  },
  { ref: 'ApksListResponse', description: 'Response listing all APKs.' },
)

export type ApksListResponse = Static<typeof ApksListResponseSchema>

export const AppDetailsSchema = Type.Object(
  {
    contactEmail: Type.Optional(
      Type.String({ description: 'The user-visible support email for this app.' }),
    ),
    contactPhone: Type.Optional(
      Type.String({ description: 'The user-visible support telephone number for this app.' }),
    ),
    contactWebsite: Type.Optional(
      Type.String({ description: 'The user-visible website for this app.' }),
    ),
    defaultLanguage: Type.Optional(
      Type.String({ description: 'Default language code, in BCP 47 format (eg "en-US").' }),
    ),
  },
  { ref: 'AppDetails', description: 'The app details. The resource for DetailsService.' },
)

export type AppDetails = Static<typeof AppDetailsSchema>

export const AppEditSchema = Type.Object(
  {
    expiryTimeSeconds: Type.Optional(
      Type.String({
        description:
          'Output only. The time (as seconds since Epoch) at which the edit will expire and will be no longer valid for use.',
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'Output only. Identifier of the edit. Can be used in subsequent API calls.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'AppEdit', description: 'An app edit. The resource for EditsService.' },
)

export type AppEdit = Static<typeof AppEditSchema>

export const ArchiveSubscriptionRequestSchema = Type.Object(
  {},
  { ref: 'ArchiveSubscriptionRequest', description: 'Request message for ArchiveSubscription.' },
)

export type ArchiveSubscriptionRequest = Static<typeof ArchiveSubscriptionRequestSchema>

export const AutoRenewingBasePlanTypeSchema = Type.Object(
  {
    billingPeriodDuration: Type.Optional(
      Type.String({
        description:
          'Required. Subscription period, specified in ISO 8601 format. For a list of acceptable billing periods, refer to the help center.',
      }),
    ),
    gracePeriodDuration: Type.Optional(
      Type.String({
        description:
          'Grace period of the subscription, specified in ISO 8601 format. Acceptable values are P0D (zero days), P3D (3 days), P7D (7 days), P14D (14 days), and P30D (30 days). If not specified, a default value will be used based on the recurring period duration.',
      }),
    ),
    legacyCompatible: Type.Optional(
      Type.Boolean({
        description:
          'Whether the renewing base plan is backward compatible. The backward compatible base plan is returned by the Google Play Billing Library deprecated method querySkuDetailsAsync(). Only one renewing base plan can be marked as legacy compatible for a given subscription.',
      }),
    ),
    legacyCompatibleSubscriptionOfferId: Type.Optional(
      Type.String({
        description:
          'Subscription offer id which is legacy compatible. The backward compatible subscription offer is returned by the Google Play Billing Library deprecated method querySkuDetailsAsync(). Only one subscription offer can be marked as legacy compatible for a given renewing base plan. To have no Subscription offer as legacy compatible set this field as empty string.',
      }),
    ),
    prorationMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('SUBSCRIPTION_PRORATION_MODE_UNSPECIFIED'),
          Type.Literal('SUBSCRIPTION_PRORATION_MODE_CHARGE_ON_NEXT_BILLING_DATE'),
          Type.Literal('SUBSCRIPTION_PRORATION_MODE_CHARGE_FULL_PRICE_IMMEDIATELY'),
        ],
        {
          description:
            'The proration mode for the base plan determines what happens when a user switches to this plan from another base plan. If unspecified, defaults to CHARGE_ON_NEXT_BILLING_DATE.',
        },
      ),
    ),
    resubscribeState: Type.Optional(
      Type.Union(
        [
          Type.Literal('RESUBSCRIBE_STATE_UNSPECIFIED'),
          Type.Literal('RESUBSCRIBE_STATE_ACTIVE'),
          Type.Literal('RESUBSCRIBE_STATE_INACTIVE'),
        ],
        {
          description:
            'Whether users should be able to resubscribe to this base plan in Google Play surfaces. Defaults to RESUBSCRIBE_STATE_ACTIVE if not specified.',
        },
      ),
    ),
  },
  {
    ref: 'AutoRenewingBasePlanType',
    description:
      'Represents a base plan that automatically renews at the end of its subscription period.',
  },
)

export type AutoRenewingBasePlanType = Static<typeof AutoRenewingBasePlanTypeSchema>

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

export const SubscriptionItemPriceChangeDetailsSchema = Type.Object(
  {
    expectedNewPriceChargeTime: Type.Optional(
      Type.String({
        description:
          'The renewal time at which the price change will become effective for the user. This is subject to change(to a future time) due to cases where the renewal time shifts like pause.',
      }),
    ),
    newPrice: Type.Optional(MoneySchema),
    priceChangeMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('PRICE_CHANGE_MODE_UNSPECIFIED'),
          Type.Literal('PRICE_DECREASE'),
          Type.Literal('PRICE_INCREASE'),
        ],
        { description: 'Price change mode specifies how the subscription item price is changing.' },
      ),
    ),
    priceChangeState: Type.Optional(
      Type.Union(
        [
          Type.Literal('PRICE_CHANGE_STATE_UNSPECIFIED'),
          Type.Literal('OUTSTANDING'),
          Type.Literal('CONFIRMED'),
          Type.Literal('APPLIED'),
        ],
        { description: 'State the price change is currently in.' },
      ),
    ),
  },
  {
    ref: 'SubscriptionItemPriceChangeDetails',
    description: 'Price change related information of a subscription item.',
  },
)

export type SubscriptionItemPriceChangeDetails = Static<
  typeof SubscriptionItemPriceChangeDetailsSchema
>

export const AutoRenewingPlanSchema = Type.Object(
  {
    autoRenewEnabled: Type.Optional(
      Type.Boolean({
        description:
          'If the subscription is currently set to auto-renew, e.g. the user has not canceled the subscription',
      }),
    ),
    priceChangeDetails: Type.Optional(SubscriptionItemPriceChangeDetailsSchema),
  },
  { ref: 'AutoRenewingPlan', description: 'Information related to an auto renewing plan.' },
)

export type AutoRenewingPlan = Static<typeof AutoRenewingPlanSchema>

export const OfferTagSchema = Type.Object(
  {
    tag: Type.Optional(
      Type.String({
        description:
          'Must conform with RFC-1034. That is, this string can only contain lower-case letters (a-z), numbers (0-9), and hyphens (-), and be at most 20 characters.',
      }),
    ),
  },
  {
    ref: 'OfferTag',
    description: 'Represents a custom tag specified for base plans and subscription offers.',
  },
)

export type OfferTag = Static<typeof OfferTagSchema>

export const OtherRegionsBasePlanConfigSchema = Type.Object(
  {
    eurPrice: Type.Optional(MoneySchema),
    newSubscriberAvailability: Type.Optional(
      Type.Boolean({
        description:
          'Whether the base plan is available for new subscribers in any new locations Play may launch in. If not specified, this will default to false.',
      }),
    ),
    usdPrice: Type.Optional(MoneySchema),
  },
  {
    ref: 'OtherRegionsBasePlanConfig',
    description: 'Pricing information for any new locations Play may launch in.',
  },
)

export type OtherRegionsBasePlanConfig = Static<typeof OtherRegionsBasePlanConfigSchema>

export const PrepaidBasePlanTypeSchema = Type.Object(
  {
    billingPeriodDuration: Type.Optional(
      Type.String({
        description:
          'Required. Subscription period, specified in ISO 8601 format. For a list of acceptable billing periods, refer to the help center.',
      }),
    ),
    timeExtension: Type.Optional(
      Type.Union(
        [
          Type.Literal('TIME_EXTENSION_UNSPECIFIED'),
          Type.Literal('TIME_EXTENSION_ACTIVE'),
          Type.Literal('TIME_EXTENSION_INACTIVE'),
        ],
        {
          description:
            'Whether users should be able to extend this prepaid base plan in Google Play surfaces. Defaults to TIME_EXTENSION_ACTIVE if not specified.',
        },
      ),
    ),
  },
  {
    ref: 'PrepaidBasePlanType',
    description:
      'Represents a base plan that does not automatically renew at the end of the base plan, and must be manually renewed by the user.',
  },
)

export type PrepaidBasePlanType = Static<typeof PrepaidBasePlanTypeSchema>

export const RegionalBasePlanConfigSchema = Type.Object(
  {
    newSubscriberAvailability: Type.Optional(
      Type.Boolean({
        description:
          'Whether the base plan in the specified region is available for new subscribers. Existing subscribers will not have their subscription canceled if this value is set to false. If not specified, this will default to false.',
      }),
    ),
    price: Type.Optional(MoneySchema),
    regionCode: Type.Optional(
      Type.String({
        description:
          'Required. Region code this configuration applies to, as defined by ISO 3166-2, e.g. "US".',
      }),
    ),
  },
  {
    ref: 'RegionalBasePlanConfig',
    description: 'Configuration for a base plan specific to a region.',
  },
)

export type RegionalBasePlanConfig = Static<typeof RegionalBasePlanConfigSchema>

export const BasePlanSchema = Type.Object(
  {
    autoRenewingBasePlanType: Type.Optional(AutoRenewingBasePlanTypeSchema),
    basePlanId: Type.Optional(
      Type.String({
        description:
          'Required. Immutable. The unique identifier of this base plan. Must be unique within the subscription, and conform with RFC-1034. That is, this ID can only contain lower-case letters (a-z), numbers (0-9), and hyphens (-), and be at most 63 characters.',
      }),
    ),
    offerTags: Type.Optional(
      Type.Array(OfferTagSchema, {
        description:
          'List of up to 20 custom tags specified for this base plan, and returned to the app through the billing library. Subscription offers for this base plan will also receive these offer tags in the billing library.',
      }),
    ),
    otherRegionsConfig: Type.Optional(OtherRegionsBasePlanConfigSchema),
    prepaidBasePlanType: Type.Optional(PrepaidBasePlanTypeSchema),
    regionalConfigs: Type.Optional(
      Type.Array(RegionalBasePlanConfigSchema, {
        description: 'Region-specific information for this base plan.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('DRAFT'),
          Type.Literal('ACTIVE'),
          Type.Literal('INACTIVE'),
        ],
        {
          description:
            "Output only. The state of the base plan, i.e. whether it's active. Draft and inactive base plans can be activated or deleted. Active base plans can be made inactive. Inactive base plans can be canceled. This field cannot be changed by updating the resource. Use the dedicated endpoints instead.",
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'BasePlan', description: 'A single base plan for a subscription.' },
)

export type BasePlan = Static<typeof BasePlanSchema>

export const BundleSchema = Type.Object(
  {
    sha1: Type.Optional(
      Type.String({
        description:
          'A sha1 hash of the upload payload, encoded as a hex string and matching the output of the sha1sum command.',
      }),
    ),
    sha256: Type.Optional(
      Type.String({
        description:
          'A sha256 hash of the upload payload, encoded as a hex string and matching the output of the sha256sum command.',
      }),
    ),
    versionCode: Type.Optional(
      Type.Integer({
        description:
          "The version code of the Android App Bundle, as specified in the Android App Bundle's base module APK manifest file.",
      }),
    ),
  },
  {
    ref: 'Bundle',
    description: 'Information about an app bundle. The resource for BundlesService.',
  },
)

export type Bundle = Static<typeof BundleSchema>

export const BundlesListResponseSchema = Type.Object(
  {
    bundles: Type.Optional(Type.Array(BundleSchema, { description: 'All app bundles.' })),
    kind: Type.Optional(
      Type.String({
        description: 'The kind of this response ("androidpublisher#bundlesListResponse").',
      }),
    ),
  },
  { ref: 'BundlesListResponse', description: 'Response listing all app bundles.' },
)

export type BundlesListResponse = Static<typeof BundlesListResponseSchema>

export const CancelSurveyResultSchema = Type.Object(
  {
    reason: Type.Optional(
      Type.Union(
        [
          Type.Literal('CANCEL_SURVEY_REASON_UNSPECIFIED'),
          Type.Literal('CANCEL_SURVEY_REASON_NOT_ENOUGH_USAGE'),
          Type.Literal('CANCEL_SURVEY_REASON_TECHNICAL_ISSUES'),
          Type.Literal('CANCEL_SURVEY_REASON_COST_RELATED'),
          Type.Literal('CANCEL_SURVEY_REASON_FOUND_BETTER_APP'),
          Type.Literal('CANCEL_SURVEY_REASON_OTHERS'),
        ],
        { description: 'The reason the user selected in the cancel survey.' },
      ),
    ),
    reasonUserInput: Type.Optional(
      Type.String({
        description:
          "Only set for CANCEL_SURVEY_REASON_OTHERS. This is the user's freeform response to the survey.",
      }),
    ),
  },
  {
    ref: 'CancelSurveyResult',
    description: 'Result of the cancel survey when the subscription was canceled by the user.',
  },
)

export type CancelSurveyResult = Static<typeof CancelSurveyResultSchema>

export const DeveloperInitiatedCancellationSchema = Type.Object(
  {},
  {
    ref: 'DeveloperInitiatedCancellation',
    description: 'Information specific to cancellations initiated by developers.',
  },
)

export type DeveloperInitiatedCancellation = Static<typeof DeveloperInitiatedCancellationSchema>

export const ReplacementCancellationSchema = Type.Object(
  {},
  {
    ref: 'ReplacementCancellation',
    description: 'Information specific to cancellations caused by subscription replacement.',
  },
)

export type ReplacementCancellation = Static<typeof ReplacementCancellationSchema>

export const SystemInitiatedCancellationSchema = Type.Object(
  {},
  {
    ref: 'SystemInitiatedCancellation',
    description: 'Information specific to cancellations initiated by Google system.',
  },
)

export type SystemInitiatedCancellation = Static<typeof SystemInitiatedCancellationSchema>

export const UserInitiatedCancellationSchema = Type.Object(
  {
    cancelSurveyResult: Type.Optional(CancelSurveyResultSchema),
    cancelTime: Type.Optional(
      Type.String({
        description:
          'The time at which the subscription was canceled by the user. The user might still have access to the subscription after this time. Use line_items.expiry_time to determine if a user still has access.',
      }),
    ),
  },
  {
    ref: 'UserInitiatedCancellation',
    description: 'Information specific to cancellations initiated by users.',
  },
)

export type UserInitiatedCancellation = Static<typeof UserInitiatedCancellationSchema>

export const CanceledStateContextSchema = Type.Object(
  {
    developerInitiatedCancellation: Type.Optional(DeveloperInitiatedCancellationSchema),
    replacementCancellation: Type.Optional(ReplacementCancellationSchema),
    systemInitiatedCancellation: Type.Optional(SystemInitiatedCancellationSchema),
    userInitiatedCancellation: Type.Optional(UserInitiatedCancellationSchema),
  },
  {
    ref: 'CanceledStateContext',
    description: 'Information specific to a subscription in canceled state.',
  },
)

export type CanceledStateContext = Static<typeof CanceledStateContextSchema>

export const TimestampSchema = Type.Object(
  {
    nanos: Type.Optional(
      Type.Integer({
        description:
          'Non-negative fractions of a second at nanosecond resolution. Must be from 0 to 999,999,999 inclusive.',
      }),
    ),
    seconds: Type.Optional(
      Type.String({ description: 'Represents seconds of UTC time since Unix epoch.' }),
    ),
  },
  {
    ref: 'Timestamp',
    description:
      'A Timestamp represents a point in time independent of any time zone or local calendar, encoded as a count of seconds and fractions of seconds at nanosecond resolution. The count is relative to an epoch at UTC midnight on January 1, 1970.',
  },
)

export type Timestamp = Static<typeof TimestampSchema>

export const DeveloperCommentSchema = Type.Object(
  {
    lastModified: Type.Optional(TimestampSchema),
    text: Type.Optional(
      Type.String({ description: 'The content of the comment, i.e. reply body.' }),
    ),
  },
  {
    ref: 'DeveloperComment',
    description: 'Developer entry from conversation between user and developer.',
  },
)

export type DeveloperComment = Static<typeof DeveloperCommentSchema>

export const DeviceMetadataSchema = Type.Object(
  {
    cpuMake: Type.Optional(Type.String({ description: 'Device CPU make, e.g. "Qualcomm"' })),
    cpuModel: Type.Optional(Type.String({ description: 'Device CPU model, e.g. "MSM8974"' })),
    deviceClass: Type.Optional(Type.String({ description: 'Device class (e.g. tablet)' })),
    glEsVersion: Type.Optional(Type.Integer({ description: 'OpenGL version' })),
    manufacturer: Type.Optional(
      Type.String({ description: 'Device manufacturer (e.g. Motorola)' }),
    ),
    nativePlatform: Type.Optional(
      Type.String({ description: 'Comma separated list of native platforms (e.g. "arm", "arm7")' }),
    ),
    productName: Type.Optional(Type.String({ description: 'Device model name (e.g. Droid)' })),
    ramMb: Type.Optional(Type.Integer({ description: 'Device RAM in Megabytes, e.g. "2048"' })),
    screenDensityDpi: Type.Optional(Type.Integer({ description: 'Screen density in DPI' })),
    screenHeightPx: Type.Optional(Type.Integer({ description: 'Screen height in pixels' })),
    screenWidthPx: Type.Optional(Type.Integer({ description: 'Screen width in pixels' })),
  },
  { ref: 'DeviceMetadata', description: "Characteristics of the user's device." },
)

export type DeviceMetadata = Static<typeof DeviceMetadataSchema>

export const UserCommentSchema = Type.Object(
  {
    androidOsVersion: Type.Optional(
      Type.Integer({
        description:
          "Integer Android SDK version of the user's device at the time the review was written, e.g. 23 is Marshmallow. May be absent.",
      }),
    ),
    appVersionCode: Type.Optional(
      Type.Integer({
        description:
          'Integer version code of the app as installed at the time the review was written. May be absent.',
      }),
    ),
    appVersionName: Type.Optional(
      Type.String({
        description:
          'String version name of the app as installed at the time the review was written. May be absent.',
      }),
    ),
    device: Type.Optional(
      Type.String({
        description: "Codename for the reviewer's device, e.g. klte, flounder. May be absent.",
      }),
    ),
    deviceMetadata: Type.Optional(DeviceMetadataSchema),
    lastModified: Type.Optional(TimestampSchema),
    originalText: Type.Optional(
      Type.String({
        description:
          'Untranslated text of the review, where the review was translated. If the review was not translated this is left blank.',
      }),
    ),
    reviewerLanguage: Type.Optional(
      Type.String({
        description:
          'Language code for the reviewer. This is taken from the device settings so is not guaranteed to match the language the review is written in. May be absent.',
      }),
    ),
    starRating: Type.Optional(
      Type.Integer({ description: 'The star rating associated with the review, from 1 to 5.' }),
    ),
    text: Type.Optional(
      Type.String({
        description:
          'The content of the comment, i.e. review body. In some cases users have been able to write a review with separate title and body; in those cases the title and body are concatenated and separated by a tab character.',
      }),
    ),
    thumbsDownCount: Type.Optional(
      Type.Integer({ description: 'Number of users who have given this review a thumbs down.' }),
    ),
    thumbsUpCount: Type.Optional(
      Type.Integer({ description: 'Number of users who have given this review a thumbs up.' }),
    ),
  },
  { ref: 'UserComment', description: 'User entry from conversation between user and developer.' },
)

export type UserComment = Static<typeof UserCommentSchema>

export const CommentSchema = Type.Object(
  {
    developerComment: Type.Optional(DeveloperCommentSchema),
    userComment: Type.Optional(UserCommentSchema),
  },
  { ref: 'Comment', description: 'An entry of conversation between user and developer.' },
)

export type Comment = Static<typeof CommentSchema>

export const ConvertRegionPricesRequestSchema = Type.Object(
  { price: Type.Optional(MoneySchema) },
  { ref: 'ConvertRegionPricesRequest', description: 'Request message for ConvertRegionPrices.' },
)

export type ConvertRegionPricesRequest = Static<typeof ConvertRegionPricesRequestSchema>

export const ConvertedOtherRegionsPriceSchema = Type.Object(
  { eurPrice: Type.Optional(MoneySchema), usdPrice: Type.Optional(MoneySchema) },
  { ref: 'ConvertedOtherRegionsPrice', description: 'Converted other regions prices.' },
)

export type ConvertedOtherRegionsPrice = Static<typeof ConvertedOtherRegionsPriceSchema>

export const ConvertedRegionPriceSchema = Type.Object(
  {
    price: Type.Optional(MoneySchema),
    regionCode: Type.Optional(Type.String({ description: 'The region code of the region.' })),
    taxAmount: Type.Optional(MoneySchema),
  },
  { ref: 'ConvertedRegionPrice', description: 'A converted region price.' },
)

export type ConvertedRegionPrice = Static<typeof ConvertedRegionPriceSchema>

export const ConvertRegionPricesResponseSchema = Type.Object(
  {
    convertedOtherRegionsPrice: Type.Optional(ConvertedOtherRegionsPriceSchema),
    convertedRegionPrices: Type.Optional(
      Type.Record(Type.String(), ConvertedRegionPriceSchema, {
        description: 'Map from region code to converted region price.',
      }),
    ),
  },
  { ref: 'ConvertRegionPricesResponse', description: 'Response message for ConvertRegionPrices.' },
)

export type ConvertRegionPricesResponse = Static<typeof ConvertRegionPricesResponseSchema>

export const CountryTargetingSchema = Type.Object(
  {
    countries: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Countries to target, specified as two letter [CLDR codes](https://unicode.org/cldr/charts/latest/supplemental/territory_containment_un_m_49.html).',
      }),
    ),
    includeRestOfWorld: Type.Optional(
      Type.Boolean({
        description: 'Include "rest of world" as well as explicitly targeted countries.',
      }),
    ),
  },
  { ref: 'CountryTargeting', description: 'Country targeting specification.' },
)

export type CountryTargeting = Static<typeof CountryTargetingSchema>

export const DeactivateBasePlanRequestSchema = Type.Object(
  {},
  { ref: 'DeactivateBasePlanRequest', description: 'Request message for DeactivateBasePlan.' },
)

export type DeactivateBasePlanRequest = Static<typeof DeactivateBasePlanRequestSchema>

export const DeactivateSubscriptionOfferRequestSchema = Type.Object(
  {},
  {
    ref: 'DeactivateSubscriptionOfferRequest',
    description: 'Request message for DeactivateSubscriptionOffer.',
  },
)

export type DeactivateSubscriptionOfferRequest = Static<
  typeof DeactivateSubscriptionOfferRequestSchema
>

export const DeobfuscationFileSchema = Type.Object(
  {
    symbolType: Type.Optional(
      Type.Union(
        [
          Type.Literal('deobfuscationFileTypeUnspecified'),
          Type.Literal('proguard'),
          Type.Literal('nativeCode'),
        ],
        { description: 'The type of the deobfuscation file.' },
      ),
    ),
  },
  { ref: 'DeobfuscationFile', description: 'Represents a deobfuscation file.' },
)

export type DeobfuscationFile = Static<typeof DeobfuscationFileSchema>

export const DeobfuscationFilesUploadResponseSchema = Type.Object(
  { deobfuscationFile: Type.Optional(DeobfuscationFileSchema) },
  { ref: 'DeobfuscationFilesUploadResponse', description: 'Responses for the upload.' },
)

export type DeobfuscationFilesUploadResponse = Static<typeof DeobfuscationFilesUploadResponseSchema>

export const DeviceRamSchema = Type.Object(
  {
    maxBytes: Type.Optional(Type.String({ description: 'Maximum RAM in bytes (bound excluded).' })),
    minBytes: Type.Optional(Type.String({ description: 'Minimum RAM in bytes (bound included).' })),
  },
  { ref: 'DeviceRam', description: "Conditions about a device's RAM capabilities." },
)

export type DeviceRam = Static<typeof DeviceRamSchema>

export const DeviceIdSchema = Type.Object(
  {
    buildBrand: Type.Optional(Type.String({ description: 'Value of Build.BRAND.' })),
    buildDevice: Type.Optional(Type.String({ description: 'Value of Build.DEVICE.' })),
  },
  { ref: 'DeviceId', description: 'Identifier of a device.' },
)

export type DeviceId = Static<typeof DeviceIdSchema>

export const SystemFeatureSchema = Type.Object(
  { name: Type.Optional(Type.String({ description: 'The name of the feature.' })) },
  { ref: 'SystemFeature', description: 'Representation of a system feature.' },
)

export type SystemFeature = Static<typeof SystemFeatureSchema>

export const DeviceSelectorSchema = Type.Object(
  {
    deviceRam: Type.Optional(DeviceRamSchema),
    excludedDeviceIds: Type.Optional(
      Type.Array(DeviceIdSchema, {
        description:
          'Device models excluded by this selector, even if they match all other conditions.',
      }),
    ),
    forbiddenSystemFeatures: Type.Optional(
      Type.Array(SystemFeatureSchema, {
        description:
          'A device that has any of these system features is excluded by this selector, even if it matches all other conditions.',
      }),
    ),
    includedDeviceIds: Type.Optional(
      Type.Array(DeviceIdSchema, { description: 'Device models included by this selector.' }),
    ),
    requiredSystemFeatures: Type.Optional(
      Type.Array(SystemFeatureSchema, {
        description:
          'A device needs to have all these system features to be included by the selector.',
      }),
    ),
  },
  {
    ref: 'DeviceSelector',
    description:
      "Selector for a device group. A selector consists of a set of conditions on the device that should all match (logical AND) to determine a device group eligibility. For instance, if a selector specifies RAM conditions, device model inclusion and device model exclusion, a device is considered to match if: device matches RAM conditions AND device matches one of the included device models AND device doesn't match excluded device models",
  },
)

export type DeviceSelector = Static<typeof DeviceSelectorSchema>

export const DeviceGroupSchema = Type.Object(
  {
    deviceSelectors: Type.Optional(
      Type.Array(DeviceSelectorSchema, {
        description:
          'Device selectors for this group. A device matching any of the selectors is included in this group.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the group.' })),
  },
  {
    ref: 'DeviceGroup',
    description:
      'A group of devices. A group is defined by a set of device selectors. A device belongs to the group if it matches any selector (logical OR).',
  },
)

export type DeviceGroup = Static<typeof DeviceGroupSchema>

export const DeviceSpecSchema = Type.Object(
  {
    screenDensity: Type.Optional(Type.Integer({ description: 'Screen dpi.' })),
    supportedAbis: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Supported ABI architectures in the order of preference. The values should be the string as reported by the platform, e.g. "armeabi-v7a", "x86_64".',
      }),
    ),
    supportedLocales: Type.Optional(
      Type.Array(Type.String(), {
        description: 'All installed locales represented as BCP-47 strings, e.g. "en-US".',
      }),
    ),
  },
  { ref: 'DeviceSpec', description: 'The device spec used to generate a system APK.' },
)

export type DeviceSpec = Static<typeof DeviceSpecSchema>

export const DeviceTierSchema = Type.Object(
  {
    deviceGroupNames: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Groups of devices included in this tier. These groups must be defined explicitly under device_groups in this configuration.',
      }),
    ),
    level: Type.Optional(
      Type.Integer({
        description:
          "The priority level of the tier. Tiers are evaluated in descending order of level: the highest level tier has the highest priority. The highest tier matching a given device is selected for that device. You should use a contiguous range of levels for your tiers in a tier set; tier levels in a tier set must be unique. For instance, if your tier set has 4 tiers (including the global fallback), you should define tiers 1, 2 and 3 in this configuration. Note: tier 0 is implicitly defined as a global fallback and selected for devices that don't match any of the tiers explicitly defined here. You mustn't define level 0 explicitly in this configuration.",
      }),
    ),
  },
  {
    ref: 'DeviceTier',
    description:
      'A single device tier. Devices matching any of the device groups in device_group_names are considered to match the tier.',
  },
)

export type DeviceTier = Static<typeof DeviceTierSchema>

export const DeviceTierSetSchema = Type.Object(
  {
    deviceTiers: Type.Optional(
      Type.Array(DeviceTierSchema, { description: 'Device tiers belonging to the set.' }),
    ),
  },
  {
    ref: 'DeviceTierSet',
    description:
      'A set of device tiers. A tier set determines what variation of app content gets served to a specific device, for device-targeted content. You should assign a priority level to each tier, which determines the ordering by which they are evaluated by Play. See the documentation of DeviceTier.level for more details.',
  },
)

export type DeviceTierSet = Static<typeof DeviceTierSetSchema>

export const UserCountrySetSchema = Type.Object(
  {
    countryCodes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of country codes representing countries. A Country code is represented in ISO 3166 alpha-2 format. For Example:- "IT" for Italy, "GE" for Georgia.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Country set name.' })),
  },
  {
    ref: 'UserCountrySet',
    description:
      'A set of user countries. A country set determines what variation of app content gets served to a specific location.',
  },
)

export type UserCountrySet = Static<typeof UserCountrySetSchema>

export const DeviceTierConfigSchema = Type.Object(
  {
    deviceGroups: Type.Optional(
      Type.Array(DeviceGroupSchema, { description: 'Definition of device groups for the app.' }),
    ),
    deviceTierConfigId: Type.Optional(
      Type.String({ description: 'Output only. The device tier config ID.', readOnly: true }),
    ),
    deviceTierSet: Type.Optional(DeviceTierSetSchema),
    userCountrySets: Type.Optional(
      Type.Array(UserCountrySetSchema, {
        description: 'Definition of user country sets for the app.',
      }),
    ),
  },
  {
    ref: 'DeviceTierConfig',
    description: 'Configuration describing device targeting criteria for the content of an app.',
  },
)

export type DeviceTierConfig = Static<typeof DeviceTierConfigSchema>

export const ExpansionFileSchema = Type.Object(
  {
    fileSize: Type.Optional(
      Type.String({
        description:
          "If set, this field indicates that this APK has an expansion file uploaded to it: this APK does not reference another APK's expansion file. The field's value is the size of the uploaded expansion file in bytes.",
      }),
    ),
    referencesVersion: Type.Optional(
      Type.Integer({
        description:
          "If set, this APK's expansion file references another APK's expansion file. The file_size field will not be set.",
      }),
    ),
  },
  {
    ref: 'ExpansionFile',
    description: 'An expansion file. The resource for ExpansionFilesService.',
  },
)

export type ExpansionFile = Static<typeof ExpansionFileSchema>

export const ExpansionFilesUploadResponseSchema = Type.Object(
  { expansionFile: Type.Optional(ExpansionFileSchema) },
  { ref: 'ExpansionFilesUploadResponse', description: 'Response for uploading an expansion file.' },
)

export type ExpansionFilesUploadResponse = Static<typeof ExpansionFilesUploadResponseSchema>

export const ExternalAccountIdentifiersSchema = Type.Object(
  {
    externalAccountId: Type.Optional(
      Type.String({
        description:
          'User account identifier in the third-party service. Only present if account linking happened as part of the subscription purchase flow.',
      }),
    ),
    obfuscatedExternalAccountId: Type.Optional(
      Type.String({
        description:
          "An obfuscated version of the id that is uniquely associated with the user's account in your app. Present for the following purchases: * If account linking happened as part of the subscription purchase flow. * It was specified using https://developer.android.com/reference/com/android/billingclient/api/BillingFlowParams.Builder#setobfuscatedaccountid when the purchase was made.",
      }),
    ),
    obfuscatedExternalProfileId: Type.Optional(
      Type.String({
        description:
          "An obfuscated version of the id that is uniquely associated with the user's profile in your app. Only present if specified using https://developer.android.com/reference/com/android/billingclient/api/BillingFlowParams.Builder#setobfuscatedprofileid when the purchase was made.",
      }),
    ),
  },
  {
    ref: 'ExternalAccountIdentifiers',
    description: 'User account identifier in the third-party service.',
  },
)

export type ExternalAccountIdentifiers = Static<typeof ExternalAccountIdentifiersSchema>

export const ExternalSubscriptionSchema = Type.Object(
  {
    subscriptionType: Type.Optional(
      Type.Union(
        [
          Type.Literal('SUBSCRIPTION_TYPE_UNSPECIFIED'),
          Type.Literal('RECURRING'),
          Type.Literal('PREPAID'),
        ],
        { description: 'Required. The type of the external subscription.' },
      ),
    ),
  },
  { ref: 'ExternalSubscription', description: 'Details of an external subscription.' },
)

export type ExternalSubscription = Static<typeof ExternalSubscriptionSchema>

export const PriceSchema = Type.Object(
  {
    currency: Type.Optional(
      Type.String({
        description:
          '3 letter Currency code, as defined by ISO 4217. See java/com/google/common/money/CurrencyCode.java',
      }),
    ),
    priceMicros: Type.Optional(
      Type.String({
        description: 'Price in 1/million of the currency base unit, represented as a string.',
      }),
    ),
  },
  { ref: 'Price', description: 'Definition of a price, i.e. currency and units.' },
)

export type Price = Static<typeof PriceSchema>

export const OneTimeExternalTransactionSchema = Type.Object(
  {
    externalTransactionToken: Type.Optional(
      Type.String({
        description:
          'Input only. Provided during the call to Create. Retrieved from the client when the alternative billing flow is launched.',
      }),
    ),
  },
  { ref: 'OneTimeExternalTransaction', description: 'Represents a one-time transaction.' },
)

export type OneTimeExternalTransaction = Static<typeof OneTimeExternalTransactionSchema>

export const RecurringExternalTransactionSchema = Type.Object(
  {
    externalSubscription: Type.Optional(ExternalSubscriptionSchema),
    externalTransactionToken: Type.Optional(
      Type.String({
        description:
          'Input only. Provided during the call to Create. Retrieved from the client when the alternative billing flow is launched. Required only for the initial purchase.',
      }),
    ),
    initialExternalTransactionId: Type.Optional(
      Type.String({
        description:
          'The external transaction id of the first transaction of this recurring series of transactions. For example, for a subscription this would be the transaction id of the first payment. Required when creating recurring external transactions.',
      }),
    ),
  },
  {
    ref: 'RecurringExternalTransaction',
    description:
      'Represents a transaction that is part of a recurring series of payments. This can be a subscription or a one-time product with multiple payments (such as preorder).',
  },
)

export type RecurringExternalTransaction = Static<typeof RecurringExternalTransactionSchema>

export const ExternalTransactionTestPurchaseSchema = Type.Object(
  {},
  {
    ref: 'ExternalTransactionTestPurchase',
    description:
      'Represents a transaction performed using a test account. These transactions will not be charged by Google.',
  },
)

export type ExternalTransactionTestPurchase = Static<typeof ExternalTransactionTestPurchaseSchema>

export const ExternalTransactionAddressSchema = Type.Object(
  {
    regionCode: Type.Optional(
      Type.String({
        description:
          'Required. Two letter region code based on ISO-3166-1 Alpha-2 (UN region codes).',
      }),
    ),
  },
  {
    ref: 'ExternalTransactionAddress',
    description: "User's address for the external transaction.",
  },
)

export type ExternalTransactionAddress = Static<typeof ExternalTransactionAddressSchema>

export const ExternalTransactionSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time when this transaction was created. This is the time when Google was notified of the transaction.',
        readOnly: true,
      }),
    ),
    currentPreTaxAmount: Type.Optional(PriceSchema),
    currentTaxAmount: Type.Optional(PriceSchema),
    externalTransactionId: Type.Optional(
      Type.String({
        description:
          'Output only. The id of this transaction. All transaction ids under the same package name must be unique. Set when creating the external transaction.',
        readOnly: true,
      }),
    ),
    oneTimeTransaction: Type.Optional(OneTimeExternalTransactionSchema),
    originalPreTaxAmount: Type.Optional(PriceSchema),
    originalTaxAmount: Type.Optional(PriceSchema),
    packageName: Type.Optional(
      Type.String({
        description:
          "Output only. The resource name of the external transaction. The package name of the application the inapp products were sold (for example, 'com.some.app').",
        readOnly: true,
      }),
    ),
    recurringTransaction: Type.Optional(RecurringExternalTransactionSchema),
    testPurchase: Type.Optional(ExternalTransactionTestPurchaseSchema),
    transactionState: Type.Optional(
      Type.Union(
        [
          Type.Literal('TRANSACTION_STATE_UNSPECIFIED'),
          Type.Literal('TRANSACTION_REPORTED'),
          Type.Literal('TRANSACTION_CANCELED'),
        ],
        { description: 'Output only. The current state of the transaction.', readOnly: true },
      ),
    ),
    transactionTime: Type.Optional(
      Type.String({ description: 'Required. The time when the transaction was completed.' }),
    ),
    userTaxAddress: Type.Optional(ExternalTransactionAddressSchema),
  },
  { ref: 'ExternalTransaction', description: 'The details of an external transaction.' },
)

export type ExternalTransaction = Static<typeof ExternalTransactionSchema>

export const FullRefundSchema = Type.Object(
  {},
  { ref: 'FullRefund', description: 'A full refund of the remaining amount of a transaction.' },
)

export type FullRefund = Static<typeof FullRefundSchema>

export const GeneratedAssetPackSliceSchema = Type.Object(
  {
    downloadId: Type.Optional(
      Type.String({
        description:
          'Download ID, which uniquely identifies the APK to download. Should be supplied to `generatedapks.download` method.',
      }),
    ),
    moduleName: Type.Optional(
      Type.String({ description: 'Name of the module that this asset slice belongs to.' }),
    ),
    sliceId: Type.Optional(Type.String({ description: 'Asset slice ID.' })),
    version: Type.Optional(Type.String({ description: 'Asset module version.' })),
  },
  { ref: 'GeneratedAssetPackSlice', description: 'Download metadata for an asset pack slice.' },
)

export type GeneratedAssetPackSlice = Static<typeof GeneratedAssetPackSliceSchema>

export const GeneratedSplitApkSchema = Type.Object(
  {
    downloadId: Type.Optional(
      Type.String({
        description:
          'Download ID, which uniquely identifies the APK to download. Should be supplied to `generatedapks.download` method.',
      }),
    ),
    moduleName: Type.Optional(
      Type.String({ description: 'Name of the module that this APK belongs to.' }),
    ),
    splitId: Type.Optional(
      Type.String({ description: 'Split ID. Empty for the main split of the base module.' }),
    ),
    variantId: Type.Optional(Type.Integer({ description: 'ID of the generated variant.' })),
  },
  { ref: 'GeneratedSplitApk', description: 'Download metadata for a split APK.' },
)

export type GeneratedSplitApk = Static<typeof GeneratedSplitApkSchema>

export const GeneratedStandaloneApkSchema = Type.Object(
  {
    downloadId: Type.Optional(
      Type.String({
        description:
          'Download ID, which uniquely identifies the APK to download. Should be supplied to `generatedapks.download` method.',
      }),
    ),
    variantId: Type.Optional(Type.Integer({ description: 'ID of the generated variant.' })),
  },
  { ref: 'GeneratedStandaloneApk', description: 'Download metadata for a standalone APK.' },
)

export type GeneratedStandaloneApk = Static<typeof GeneratedStandaloneApkSchema>

export const GeneratedUniversalApkSchema = Type.Object(
  {
    downloadId: Type.Optional(
      Type.String({
        description:
          'Download ID, which uniquely identifies the APK to download. Should be supplied to `generatedapks.download` method.',
      }),
    ),
  },
  { ref: 'GeneratedUniversalApk', description: 'Download metadata for a universal APK.' },
)

export type GeneratedUniversalApk = Static<typeof GeneratedUniversalApkSchema>

export const GeneratedApksPerSigningKeySchema = Type.Object(
  {
    certificateSha256Hash: Type.Optional(
      Type.String({ description: 'SHA256 hash of the APK signing public key certificate.' }),
    ),
    generatedAssetPackSlices: Type.Optional(
      Type.Array(GeneratedAssetPackSliceSchema, {
        description:
          'List of asset pack slices which will be served for this app bundle, signed with a key corresponding to certificate_sha256_hash.',
      }),
    ),
    generatedSplitApks: Type.Optional(
      Type.Array(GeneratedSplitApkSchema, {
        description:
          'List of generated split APKs, signed with a key corresponding to certificate_sha256_hash.',
      }),
    ),
    generatedStandaloneApks: Type.Optional(
      Type.Array(GeneratedStandaloneApkSchema, {
        description:
          'List of generated standalone APKs, signed with a key corresponding to certificate_sha256_hash.',
      }),
    ),
    generatedUniversalApk: Type.Optional(GeneratedUniversalApkSchema),
  },
  {
    ref: 'GeneratedApksPerSigningKey',
    description:
      'Download metadata for split, standalone and universal APKs, as well as asset pack slices, signed with a given key.',
  },
)

export type GeneratedApksPerSigningKey = Static<typeof GeneratedApksPerSigningKeySchema>

export const GeneratedApksListResponseSchema = Type.Object(
  {
    generatedApks: Type.Optional(
      Type.Array(GeneratedApksPerSigningKeySchema, {
        description: 'All generated APKs, grouped by the APK signing key.',
      }),
    ),
  },
  { ref: 'GeneratedApksListResponse', description: 'Response to list generated APKs.' },
)

export type GeneratedApksListResponse = Static<typeof GeneratedApksListResponseSchema>

export const GrantSchema = Type.Object(
  {
    appLevelPermissions: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('APP_LEVEL_PERMISSION_UNSPECIFIED'),
          Type.Literal('CAN_ACCESS_APP'),
          Type.Literal('CAN_VIEW_FINANCIAL_DATA'),
          Type.Literal('CAN_MANAGE_PERMISSIONS'),
          Type.Literal('CAN_REPLY_TO_REVIEWS'),
          Type.Literal('CAN_MANAGE_PUBLIC_APKS'),
          Type.Literal('CAN_MANAGE_TRACK_APKS'),
          Type.Literal('CAN_MANAGE_TRACK_USERS'),
          Type.Literal('CAN_MANAGE_PUBLIC_LISTING'),
          Type.Literal('CAN_MANAGE_DRAFT_APPS'),
          Type.Literal('CAN_MANAGE_ORDERS'),
          Type.Literal('CAN_MANAGE_APP_CONTENT'),
        ]),
        { description: 'The permissions granted to the user for this app.' },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Required. Resource name for this grant, following the pattern "developers/{developer}/users/{email}/grants/{package_name}". If this grant is for a draft app, the app ID will be used in this resource name instead of the package name.',
      }),
    ),
    packageName: Type.Optional(
      Type.String({
        description: 'Immutable. The package name of the app. This will be empty for draft apps.',
      }),
    ),
  },
  { ref: 'Grant', description: 'An access grant resource.' },
)

export type Grant = Static<typeof GrantSchema>

export const ImageSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'A unique id representing this image.' })),
    sha1: Type.Optional(Type.String({ description: 'A sha1 hash of the image.' })),
    sha256: Type.Optional(Type.String({ description: 'A sha256 hash of the image.' })),
    url: Type.Optional(
      Type.String({ description: 'A URL that will serve a preview of the image.' }),
    ),
  },
  { ref: 'Image', description: 'An uploaded image. The resource for ImagesService.' },
)

export type Image = Static<typeof ImageSchema>

export const ImagesDeleteAllResponseSchema = Type.Object(
  { deleted: Type.Optional(Type.Array(ImageSchema, { description: 'The deleted images.' })) },
  { ref: 'ImagesDeleteAllResponse', description: 'Response for deleting all images.' },
)

export type ImagesDeleteAllResponse = Static<typeof ImagesDeleteAllResponseSchema>

export const ImagesListResponseSchema = Type.Object(
  { images: Type.Optional(Type.Array(ImageSchema, { description: 'All listed Images.' })) },
  { ref: 'ImagesListResponse', description: 'Response listing all images.' },
)

export type ImagesListResponse = Static<typeof ImagesListResponseSchema>

export const ImagesUploadResponseSchema = Type.Object(
  { image: Type.Optional(ImageSchema) },
  { ref: 'ImagesUploadResponse', description: 'Response for uploading an image.' },
)

export type ImagesUploadResponse = Static<typeof ImagesUploadResponseSchema>

export const InAppProductListingSchema = Type.Object(
  {
    benefits: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Localized entitlement benefits for a subscription.',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'Description for the store listing.' })),
    title: Type.Optional(Type.String({ description: 'Title for the store listing.' })),
  },
  { ref: 'InAppProductListing', description: 'Store listing of a single in-app product.' },
)

export type InAppProductListing = Static<typeof InAppProductListingSchema>

export const RegionalTaxRateInfoSchema = Type.Object(
  {
    eligibleForStreamingServiceTaxRate: Type.Optional(
      Type.Boolean({
        description:
          'You must tell us if your app contains streaming products to correctly charge US state and local sales tax. Field only supported in United States.',
      }),
    ),
    streamingTaxType: Type.Optional(
      Type.Union(
        [
          Type.Literal('STREAMING_TAX_TYPE_UNSPECIFIED'),
          Type.Literal('STREAMING_TAX_TYPE_TELCO_VIDEO_RENTAL'),
          Type.Literal('STREAMING_TAX_TYPE_TELCO_VIDEO_SALES'),
          Type.Literal('STREAMING_TAX_TYPE_TELCO_VIDEO_MULTI_CHANNEL'),
          Type.Literal('STREAMING_TAX_TYPE_TELCO_AUDIO_RENTAL'),
          Type.Literal('STREAMING_TAX_TYPE_TELCO_AUDIO_SALES'),
          Type.Literal('STREAMING_TAX_TYPE_TELCO_AUDIO_MULTI_CHANNEL'),
        ],
        {
          description:
            'To collect communications or amusement taxes in the United States, choose the appropriate tax category. [Learn more](https://support.google.com/googleplay/android-developer/answer/10463498#streaming_tax).',
        },
      ),
    ),
    taxTier: Type.Optional(
      Type.Union(
        [
          Type.Literal('TAX_TIER_UNSPECIFIED'),
          Type.Literal('TAX_TIER_BOOKS_1'),
          Type.Literal('TAX_TIER_NEWS_1'),
          Type.Literal('TAX_TIER_NEWS_2'),
          Type.Literal('TAX_TIER_MUSIC_OR_AUDIO_1'),
          Type.Literal('TAX_TIER_LIVE_OR_BROADCAST_1'),
        ],
        {
          description:
            'Tax tier to specify reduced tax rate. Developers who sell digital news, magazines, newspapers, books, or audiobooks in various regions may be eligible for reduced tax rates. [Learn more](https://support.google.com/googleplay/android-developer/answer/10463498).',
        },
      ),
    ),
  },
  {
    ref: 'RegionalTaxRateInfo',
    description: 'Specified details about taxation in a given geographical region.',
  },
)

export type RegionalTaxRateInfo = Static<typeof RegionalTaxRateInfoSchema>

export const ManagedProductTaxAndComplianceSettingsSchema = Type.Object(
  {
    eeaWithdrawalRightType: Type.Optional(
      Type.Union(
        [
          Type.Literal('WITHDRAWAL_RIGHT_TYPE_UNSPECIFIED'),
          Type.Literal('WITHDRAWAL_RIGHT_DIGITAL_CONTENT'),
          Type.Literal('WITHDRAWAL_RIGHT_SERVICE'),
        ],
        {
          description:
            'Digital content or service classification for products distributed to users in the European Economic Area (EEA). The withdrawal regime under EEA consumer laws depends on this classification. Refer to the [Help Center article](https://support.google.com/googleplay/android-developer/answer/10463498) for more information.',
        },
      ),
    ),
    taxRateInfoByRegionCode: Type.Optional(
      Type.Record(Type.String(), RegionalTaxRateInfoSchema, {
        description:
          'A mapping from region code to tax rate details. The keys are region codes as defined by Unicode\'s "CLDR".',
      }),
    ),
  },
  {
    ref: 'ManagedProductTaxAndComplianceSettings',
    description: 'Details about taxation and legal compliance for managed products.',
  },
)

export type ManagedProductTaxAndComplianceSettings = Static<
  typeof ManagedProductTaxAndComplianceSettingsSchema
>

export const SubscriptionTaxAndComplianceSettingsSchema = Type.Object(
  {
    eeaWithdrawalRightType: Type.Optional(
      Type.Union(
        [
          Type.Literal('WITHDRAWAL_RIGHT_TYPE_UNSPECIFIED'),
          Type.Literal('WITHDRAWAL_RIGHT_DIGITAL_CONTENT'),
          Type.Literal('WITHDRAWAL_RIGHT_SERVICE'),
        ],
        {
          description:
            'Digital content or service classification for products distributed to users in the European Economic Area (EEA). The withdrawal regime under EEA consumer laws depends on this classification. Refer to the [Help Center article](https://support.google.com/googleplay/android-developer/answer/10463498) for more information.',
        },
      ),
    ),
    taxRateInfoByRegionCode: Type.Optional(
      Type.Record(Type.String(), RegionalTaxRateInfoSchema, {
        description:
          'A mapping from region code to tax rate details. The keys are region codes as defined by Unicode\'s "CLDR".',
      }),
    ),
  },
  {
    ref: 'SubscriptionTaxAndComplianceSettings',
    description:
      'Details about taxation, Google Play policy and legal compliance for subscription products.',
  },
)

export type SubscriptionTaxAndComplianceSettings = Static<
  typeof SubscriptionTaxAndComplianceSettingsSchema
>

export const InAppProductSchema = Type.Object(
  {
    defaultLanguage: Type.Optional(
      Type.String({
        description: 'Default language of the localized data, as defined by BCP-47. e.g. "en-US".',
      }),
    ),
    defaultPrice: Type.Optional(PriceSchema),
    gracePeriod: Type.Optional(
      Type.String({
        description:
          'Grace period of the subscription, specified in ISO 8601 format. Allows developers to give their subscribers a grace period when the payment for the new recurrence period is declined. Acceptable values are P0D (zero days), P3D (three days), P7D (seven days), P14D (14 days), and P30D (30 days).',
      }),
    ),
    listings: Type.Optional(
      Type.Record(Type.String(), InAppProductListingSchema, {
        description:
          'List of localized title and description data. Map key is the language of the localized data, as defined by BCP-47, e.g. "en-US".',
      }),
    ),
    managedProductTaxesAndComplianceSettings: Type.Optional(
      ManagedProductTaxAndComplianceSettingsSchema,
    ),
    packageName: Type.Optional(Type.String({ description: 'Package name of the parent app.' })),
    prices: Type.Optional(
      Type.Record(Type.String(), PriceSchema, {
        description:
          'Prices per buyer region. None of these can be zero, as in-app products are never free. Map key is region code, as defined by ISO 3166-2.',
      }),
    ),
    purchaseType: Type.Optional(
      Type.Union(
        [
          Type.Literal('purchaseTypeUnspecified'),
          Type.Literal('managedUser'),
          Type.Literal('subscription'),
        ],
        { description: 'The type of the product, e.g. a recurring subscription.' },
      ),
    ),
    sku: Type.Optional(
      Type.String({
        description: 'Stock-keeping-unit (SKU) of the product, unique within an app.',
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [Type.Literal('statusUnspecified'), Type.Literal('active'), Type.Literal('inactive')],
        { description: "The status of the product, e.g. whether it's active." },
      ),
    ),
    subscriptionPeriod: Type.Optional(
      Type.String({
        description:
          'Subscription period, specified in ISO 8601 format. Acceptable values are P1W (one week), P1M (one month), P3M (three months), P6M (six months), and P1Y (one year).',
      }),
    ),
    subscriptionTaxesAndComplianceSettings: Type.Optional(
      SubscriptionTaxAndComplianceSettingsSchema,
    ),
    trialPeriod: Type.Optional(
      Type.String({
        description:
          'Trial period, specified in ISO 8601 format. Acceptable values are anything between P7D (seven days) and P999D (999 days).',
      }),
    ),
  },
  { ref: 'InAppProduct', description: 'An in-app product. The resource for InappproductsService.' },
)

export type InAppProduct = Static<typeof InAppProductSchema>

export const PageInfoSchema = Type.Object(
  {
    resultPerPage: Type.Optional(
      Type.Integer({
        description:
          'Maximum number of results returned in one page. ! The number of results included in the API response.',
      }),
    ),
    startIndex: Type.Optional(
      Type.Integer({ description: 'Index of the first result returned in the current page.' }),
    ),
    totalResults: Type.Optional(
      Type.Integer({
        description:
          'Total number of results available on the backend ! The total number of results in the result set.',
      }),
    ),
  },
  {
    ref: 'PageInfo',
    description:
      'Information about the current page. List operations that supports paging return only one "page" of results. This protocol buffer message describes the page that has been returned.',
  },
)

export type PageInfo = Static<typeof PageInfoSchema>

export const TokenPaginationSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          "Tokens to pass to the standard list field 'page_token'. Whenever available, tokens are preferred over manipulating start_index.",
      }),
    ),
    previousPageToken: Type.Optional(Type.String()),
  },
  {
    ref: 'TokenPagination',
    description:
      'Pagination information returned by a List operation when token pagination is enabled. List operations that supports paging return only one "page" of results. This protocol buffer message describes the page that has been returned. When using token pagination, clients should use the next/previous token to get another page of the result. The presence or absence of next/previous token indicates whether a next/previous page is available and provides a mean of accessing this page. ListRequest.page_token should be set to either next_page_token or previous_page_token to access another page.',
  },
)

export type TokenPagination = Static<typeof TokenPaginationSchema>

export const InappproductsListResponseSchema = Type.Object(
  {
    inappproduct: Type.Optional(
      Type.Array(InAppProductSchema, { description: 'All in-app products.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'The kind of this response ("androidpublisher#inappproductsListResponse").',
      }),
    ),
    pageInfo: Type.Optional(PageInfoSchema),
    tokenPagination: Type.Optional(TokenPaginationSchema),
  },
  { ref: 'InappproductsListResponse', description: 'Response listing all in-app products.' },
)

export type InappproductsListResponse = Static<typeof InappproductsListResponseSchema>

export const InternalAppSharingArtifactSchema = Type.Object(
  {
    certificateFingerprint: Type.Optional(
      Type.String({
        description:
          'The sha256 fingerprint of the certificate used to sign the generated artifact.',
      }),
    ),
    downloadUrl: Type.Optional(
      Type.String({
        description:
          'The download URL generated for the uploaded artifact. Users that are authorized to download can follow the link to the Play Store app to install it.',
      }),
    ),
    sha256: Type.Optional(
      Type.String({
        description:
          'The sha256 hash of the artifact represented as a lowercase hexadecimal number, matching the output of the sha256sum command.',
      }),
    ),
  },
  {
    ref: 'InternalAppSharingArtifact',
    description:
      'An artifact resource which gets created when uploading an APK or Android App Bundle through internal app sharing.',
  },
)

export type InternalAppSharingArtifact = Static<typeof InternalAppSharingArtifactSchema>

export const IntroductoryPriceInfoSchema = Type.Object(
  {
    introductoryPriceAmountMicros: Type.Optional(
      Type.String({
        description:
          'Introductory price of the subscription, not including tax. The currency is the same as price_currency_code. Price is expressed in micro-units, where 1,000,000 micro-units represents one unit of the currency. For example, if the subscription price is €1.99, price_amount_micros is 1990000.',
      }),
    ),
    introductoryPriceCurrencyCode: Type.Optional(
      Type.String({
        description:
          'ISO 4217 currency code for the introductory subscription price. For example, if the price is specified in British pounds sterling, price_currency_code is "GBP".',
      }),
    ),
    introductoryPriceCycles: Type.Optional(
      Type.Integer({ description: 'The number of billing period to offer introductory pricing.' }),
    ),
    introductoryPricePeriod: Type.Optional(
      Type.String({
        description:
          'Introductory price period, specified in ISO 8601 format. Common values are (but not limited to) "P1W" (one week), "P1M" (one month), "P3M" (three months), "P6M" (six months), and "P1Y" (one year).',
      }),
    ),
  },
  {
    ref: 'IntroductoryPriceInfo',
    description: 'Contains the introductory price information for a subscription.',
  },
)

export type IntroductoryPriceInfo = Static<typeof IntroductoryPriceInfoSchema>

export const ListDeviceTierConfigsResponseSchema = Type.Object(
  {
    deviceTierConfigs: Type.Optional(
      Type.Array(DeviceTierConfigSchema, {
        description: 'Device tier configs created by the developer.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  {
    ref: 'ListDeviceTierConfigsResponse',
    description: 'Response listing existing device tier configs.',
  },
)

export type ListDeviceTierConfigsResponse = Static<typeof ListDeviceTierConfigsResponseSchema>

export const OtherRegionsSubscriptionOfferConfigSchema = Type.Object(
  {
    otherRegionsNewSubscriberAvailability: Type.Optional(
      Type.Boolean({
        description:
          'Whether the subscription offer in any new locations Play may launch in the future. If not specified, this will default to false.',
      }),
    ),
  },
  {
    ref: 'OtherRegionsSubscriptionOfferConfig',
    description:
      'Configuration for any new locations Play may launch in specified on a subscription offer.',
  },
)

export type OtherRegionsSubscriptionOfferConfig = Static<
  typeof OtherRegionsSubscriptionOfferConfigSchema
>

export const OtherRegionsSubscriptionOfferPhasePricesSchema = Type.Object(
  { eurPrice: Type.Optional(MoneySchema), usdPrice: Type.Optional(MoneySchema) },
  {
    ref: 'OtherRegionsSubscriptionOfferPhasePrices',
    description: 'Pricing information for any new locations Play may launch in.',
  },
)

export type OtherRegionsSubscriptionOfferPhasePrices = Static<
  typeof OtherRegionsSubscriptionOfferPhasePricesSchema
>

export const OtherRegionsSubscriptionOfferPhaseConfigSchema = Type.Object(
  {
    absoluteDiscounts: Type.Optional(OtherRegionsSubscriptionOfferPhasePricesSchema),
    otherRegionsPrices: Type.Optional(OtherRegionsSubscriptionOfferPhasePricesSchema),
    relativeDiscount: Type.Optional(
      Type.Number({
        description:
          'The fraction of the base plan price prorated over the phase duration that the user pays for this offer phase. For example, if the base plan price for this region is $12 for a period of 1 year, then a 50% discount for a phase of a duration of 3 months would correspond to a price of $1.50. The discount must be specified as a fraction strictly larger than 0 and strictly smaller than 1. The resulting price will be rounded to the nearest billable unit (e.g. cents for USD). The relative discount is considered invalid if the discounted price ends up being smaller than the minimum price allowed in any new locations Play may launch in.',
      }),
    ),
  },
  {
    ref: 'OtherRegionsSubscriptionOfferPhaseConfig',
    description: 'Configuration for any new locations Play may launch in for a single offer phase.',
  },
)

export type OtherRegionsSubscriptionOfferPhaseConfig = Static<
  typeof OtherRegionsSubscriptionOfferPhaseConfigSchema
>

export const RegionalSubscriptionOfferPhaseConfigSchema = Type.Object(
  {
    absoluteDiscount: Type.Optional(MoneySchema),
    price: Type.Optional(MoneySchema),
    regionCode: Type.Optional(
      Type.String({ description: 'Required. Immutable. The region to which this config applies.' }),
    ),
    relativeDiscount: Type.Optional(
      Type.Number({
        description:
          'The fraction of the base plan price prorated over the phase duration that the user pays for this offer phase. For example, if the base plan price for this region is $12 for a period of 1 year, then a 50% discount for a phase of a duration of 3 months would correspond to a price of $1.50. The discount must be specified as a fraction strictly larger than 0 and strictly smaller than 1. The resulting price will be rounded to the nearest billable unit (e.g. cents for USD). The relative discount is considered invalid if the discounted price ends up being smaller than the minimum price allowed in this region.',
      }),
    ),
  },
  {
    ref: 'RegionalSubscriptionOfferPhaseConfig',
    description: 'Configuration for a single phase of a subscription offer in a single region.',
  },
)

export type RegionalSubscriptionOfferPhaseConfig = Static<
  typeof RegionalSubscriptionOfferPhaseConfigSchema
>

export const SubscriptionOfferPhaseSchema = Type.Object(
  {
    duration: Type.Optional(
      Type.String({
        description:
          'Required. The duration of a single recurrence of this phase. Specified in ISO 8601 format.',
      }),
    ),
    otherRegionsConfig: Type.Optional(OtherRegionsSubscriptionOfferPhaseConfigSchema),
    recurrenceCount: Type.Optional(
      Type.Integer({
        description:
          'Required. The number of times this phase repeats. If this offer phase is not free, each recurrence charges the user the price of this offer phase.',
      }),
    ),
    regionalConfigs: Type.Optional(
      Type.Array(RegionalSubscriptionOfferPhaseConfigSchema, {
        description:
          'Required. The region-specific configuration of this offer phase. This list must contain exactly one entry for each region for which the subscription offer has a regional config.',
      }),
    ),
  },
  { ref: 'SubscriptionOfferPhase', description: 'A single phase of a subscription offer.' },
)

export type SubscriptionOfferPhase = Static<typeof SubscriptionOfferPhaseSchema>

export const RegionalSubscriptionOfferConfigSchema = Type.Object(
  {
    newSubscriberAvailability: Type.Optional(
      Type.Boolean({
        description:
          'Whether the subscription offer in the specified region is available for new subscribers. Existing subscribers will not have their subscription cancelled if this value is set to false. If not specified, this will default to false.',
      }),
    ),
    regionCode: Type.Optional(
      Type.String({
        description:
          'Required. Immutable. Region code this configuration applies to, as defined by ISO 3166-2, e.g. "US".',
      }),
    ),
  },
  {
    ref: 'RegionalSubscriptionOfferConfig',
    description: 'Configuration for a subscription offer in a single region.',
  },
)

export type RegionalSubscriptionOfferConfig = Static<typeof RegionalSubscriptionOfferConfigSchema>

export const UpgradeTargetingRuleSchema = Type.Object(
  {
    billingPeriodDuration: Type.Optional(
      Type.String({
        description:
          'The specific billing period duration, specified in ISO 8601 format, that a user must be currently subscribed to to be eligible for this rule. If not specified, users subscribed to any billing period are matched.',
      }),
    ),
    oncePerUser: Type.Optional(
      Type.Boolean({
        description:
          'Limit this offer to only once per user. If set to true, a user can never be eligible for this offer again if they ever subscribed to this offer.',
      }),
    ),
    scope: Type.Optional(TargetingRuleScopeSchema),
  },
  {
    ref: 'UpgradeTargetingRule',
    description:
      'Represents a targeting rule of the form: User currently has {scope} [with billing period {billing_period}].',
  },
)

export type UpgradeTargetingRule = Static<typeof UpgradeTargetingRuleSchema>

export const SubscriptionOfferTargetingSchema = Type.Object(
  {
    acquisitionRule: Type.Optional(AcquisitionTargetingRuleSchema),
    upgradeRule: Type.Optional(UpgradeTargetingRuleSchema),
  },
  {
    ref: 'SubscriptionOfferTargeting',
    description: 'Defines the rule a user needs to satisfy to receive this offer.',
  },
)

export type SubscriptionOfferTargeting = Static<typeof SubscriptionOfferTargetingSchema>

export const SubscriptionOfferSchema = Type.Object(
  {
    basePlanId: Type.Optional(
      Type.String({
        description:
          'Required. Immutable. The ID of the base plan to which this offer is an extension.',
      }),
    ),
    offerId: Type.Optional(
      Type.String({
        description:
          'Required. Immutable. Unique ID of this subscription offer. Must be unique within the base plan.',
      }),
    ),
    offerTags: Type.Optional(
      Type.Array(OfferTagSchema, {
        description:
          'List of up to 20 custom tags specified for this offer, and returned to the app through the billing library.',
      }),
    ),
    otherRegionsConfig: Type.Optional(OtherRegionsSubscriptionOfferConfigSchema),
    packageName: Type.Optional(
      Type.String({
        description:
          'Required. Immutable. The package name of the app the parent subscription belongs to.',
      }),
    ),
    phases: Type.Optional(
      Type.Array(SubscriptionOfferPhaseSchema, {
        description:
          'Required. The phases of this subscription offer. Must contain at least one entry, and may contain at most five. Users will always receive all these phases in the specified order. Phases may not be added, removed, or reordered after initial creation.',
      }),
    ),
    productId: Type.Optional(
      Type.String({
        description:
          'Required. Immutable. The ID of the parent subscription this offer belongs to.',
      }),
    ),
    regionalConfigs: Type.Optional(
      Type.Array(RegionalSubscriptionOfferConfigSchema, {
        description:
          'Required. The region-specific configuration of this offer. Must contain at least one entry.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('DRAFT'),
          Type.Literal('ACTIVE'),
          Type.Literal('INACTIVE'),
        ],
        {
          description:
            'Output only. The current state of this offer. Can be changed using Activate and Deactivate actions. NB: the base plan state supersedes this state, so an active offer may not be available if the base plan is not active.',
          readOnly: true,
        },
      ),
    ),
    targeting: Type.Optional(SubscriptionOfferTargetingSchema),
  },
  { ref: 'SubscriptionOffer', description: 'A single, temporary offer' },
)

export type SubscriptionOffer = Static<typeof SubscriptionOfferSchema>

export const ListSubscriptionOffersResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    subscriptionOffers: Type.Optional(
      Type.Array(SubscriptionOfferSchema, {
        description: 'The subscription offers from the specified subscription.',
      }),
    ),
  },
  {
    ref: 'ListSubscriptionOffersResponse',
    description: 'Response message for ListSubscriptionOffers.',
  },
)

export type ListSubscriptionOffersResponse = Static<typeof ListSubscriptionOffersResponseSchema>

export const SubscriptionListingSchema = Type.Object(
  {
    benefits: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of benefits shown to the user on platforms such as the Play Store and in restoration flows in the language of this listing. Plain text. Ordered list of at most four benefits.',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'The description of this subscription in the language of this listing. Maximum length - 80 characters. Plain text.',
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description: 'Required. The language of this listing, as defined by BCP-47, e.g. "en-US".',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'Required. The title of this subscription in the language of this listing. Plain text.',
      }),
    ),
  },
  { ref: 'SubscriptionListing', description: 'The consumer-visible metadata of a subscription.' },
)

export type SubscriptionListing = Static<typeof SubscriptionListingSchema>

export const SubscriptionSchema = Type.Object(
  {
    archived: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Whether this subscription is archived. Archived subscriptions are not available to any subscriber any longer, cannot be updated, and are not returned in list requests unless the show archived flag is passed in.',
        readOnly: true,
      }),
    ),
    basePlans: Type.Optional(
      Type.Array(BasePlanSchema, {
        description:
          'The set of base plans for this subscription. Represents the prices and duration of the subscription if no other offers apply.',
      }),
    ),
    listings: Type.Optional(
      Type.Array(SubscriptionListingSchema, {
        description:
          'Required. List of localized listings for this subscription. Must contain at least an entry for the default language of the parent app.',
      }),
    ),
    packageName: Type.Optional(
      Type.String({ description: 'Immutable. Package name of the parent app.' }),
    ),
    productId: Type.Optional(
      Type.String({
        description:
          'Immutable. Unique product ID of the product. Unique within the parent app. Product IDs must be composed of lower-case letters (a-z), numbers (0-9), underscores (_) and dots (.). It must start with a lower-case letter or number, and be between 1 and 40 (inclusive) characters in length.',
      }),
    ),
    taxAndComplianceSettings: Type.Optional(SubscriptionTaxAndComplianceSettingsSchema),
  },
  { ref: 'Subscription', description: 'A single subscription for an app.' },
)

export type Subscription = Static<typeof SubscriptionSchema>

export const ListSubscriptionsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    subscriptions: Type.Optional(
      Type.Array(SubscriptionSchema, { description: 'The subscriptions from the specified app.' }),
    ),
  },
  { ref: 'ListSubscriptionsResponse', description: 'Response message for ListSubscriptions.' },
)

export type ListSubscriptionsResponse = Static<typeof ListSubscriptionsResponseSchema>

export const UserSchema = Type.Object(
  {
    accessState: Type.Optional(
      Type.Union(
        [
          Type.Literal('ACCESS_STATE_UNSPECIFIED'),
          Type.Literal('INVITED'),
          Type.Literal('INVITATION_EXPIRED'),
          Type.Literal('ACCESS_GRANTED'),
          Type.Literal('ACCESS_EXPIRED'),
        ],
        {
          description: "Output only. The state of the user's access to the Play Console.",
          readOnly: true,
        },
      ),
    ),
    developerAccountPermissions: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('DEVELOPER_LEVEL_PERMISSION_UNSPECIFIED'),
          Type.Literal('CAN_SEE_ALL_APPS'),
          Type.Literal('CAN_VIEW_FINANCIAL_DATA_GLOBAL'),
          Type.Literal('CAN_MANAGE_PERMISSIONS_GLOBAL'),
          Type.Literal('CAN_EDIT_GAMES_GLOBAL'),
          Type.Literal('CAN_PUBLISH_GAMES_GLOBAL'),
          Type.Literal('CAN_REPLY_TO_REVIEWS_GLOBAL'),
          Type.Literal('CAN_MANAGE_PUBLIC_APKS_GLOBAL'),
          Type.Literal('CAN_MANAGE_TRACK_APKS_GLOBAL'),
          Type.Literal('CAN_MANAGE_TRACK_USERS_GLOBAL'),
          Type.Literal('CAN_MANAGE_PUBLIC_LISTING_GLOBAL'),
          Type.Literal('CAN_MANAGE_DRAFT_APPS_GLOBAL'),
          Type.Literal('CAN_CREATE_MANAGED_PLAY_APPS_GLOBAL'),
          Type.Literal('CAN_CHANGE_MANAGED_PLAY_SETTING_GLOBAL'),
          Type.Literal('CAN_MANAGE_ORDERS_GLOBAL'),
          Type.Literal('CAN_MANAGE_APP_CONTENT_GLOBAL'),
        ]),
        { description: 'Permissions for the user which apply across the developer account.' },
      ),
    ),
    email: Type.Optional(Type.String({ description: "Immutable. The user's email address." })),
    expirationTime: Type.Optional(
      Type.String({
        description:
          "The time at which the user's access expires, if set. When setting this value, it must always be in the future.",
      }),
    ),
    grants: Type.Optional(
      Type.Array(GrantSchema, {
        description: 'Output only. Per-app permissions for the user.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Required. Resource name for this user, following the pattern "developers/{developer}/users/{email}".',
      }),
    ),
    partial: Type.Optional(
      Type.Boolean({
        description:
          "Output only. Whether there are more permissions for the user that are not represented here. This can happen if the caller does not have permission to manage all apps in the account. This is also `true` if this user is the account owner. If this field is `true`, it should be taken as a signal that this user cannot be fully managed via the API. That is, the API caller is not be able to manage all of the permissions this user holds, either because it doesn't know about them or because the user is the account owner.",
        readOnly: true,
      }),
    ),
  },
  { ref: 'User', description: 'A user resource.' },
)

export type User = Static<typeof UserSchema>

export const ListUsersResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to pass to subsequent calls in order to retrieve subsequent results. This will not be set if there are no more results to return.',
      }),
    ),
    users: Type.Optional(Type.Array(UserSchema, { description: 'The resulting users.' })),
  },
  {
    ref: 'ListUsersResponse',
    description: 'A response containing one or more users with access to an account.',
  },
)

export type ListUsersResponse = Static<typeof ListUsersResponseSchema>

export const ListingSchema = Type.Object(
  {
    fullDescription: Type.Optional(Type.String({ description: 'Full description of the app.' })),
    language: Type.Optional(
      Type.String({
        description:
          'Language localization code (a BCP-47 language tag; for example, "de-AT" for Austrian German).',
      }),
    ),
    shortDescription: Type.Optional(Type.String({ description: 'Short description of the app.' })),
    title: Type.Optional(Type.String({ description: 'Localized title of the app.' })),
    video: Type.Optional(
      Type.String({ description: 'URL of a promotional YouTube video for the app.' }),
    ),
  },
  { ref: 'Listing', description: 'A localized store listing. The resource for ListingsService.' },
)

export type Listing = Static<typeof ListingSchema>

export const ListingsListResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description: 'The kind of this response ("androidpublisher#listingsListResponse").',
      }),
    ),
    listings: Type.Optional(Type.Array(ListingSchema, { description: 'All localized listings.' })),
  },
  { ref: 'ListingsListResponse', description: 'Response listing all localized listings.' },
)

export type ListingsListResponse = Static<typeof ListingsListResponseSchema>

export const LocalizedTextSchema = Type.Object(
  {
    language: Type.Optional(
      Type.String({
        description:
          'Language localization code (a BCP-47 language tag; for example, "de-AT" for Austrian German).',
      }),
    ),
    text: Type.Optional(Type.String({ description: 'The text in the given language.' })),
  },
  { ref: 'LocalizedText', description: 'Localized text in given language.' },
)

export type LocalizedText = Static<typeof LocalizedTextSchema>

export const RegionalPriceMigrationConfigSchema = Type.Object(
  {
    oldestAllowedPriceVersionTime: Type.Optional(
      Type.String({
        description:
          'Required. The cutoff time for historical prices that subscribers can remain paying. Subscribers who are on a price that was created before this cutoff time will be migrated to the currently-offered price. These subscribers will receive a notification that they will be paying a different price. Subscribers who do not agree to the new price will have their subscription ended at the next renewal.',
      }),
    ),
    regionCode: Type.Optional(
      Type.String({
        description:
          'Required. Region code this configuration applies to, as defined by ISO 3166-2, e.g. "US".',
      }),
    ),
  },
  { ref: 'RegionalPriceMigrationConfig', description: 'Configuration for a price migration.' },
)

export type RegionalPriceMigrationConfig = Static<typeof RegionalPriceMigrationConfigSchema>

export const RegionsVersionSchema = Type.Object(
  {
    version: Type.Optional(
      Type.String({
        description:
          'Required. A string representing version of the available regions being used for the specified resource. The current version is 2022/02.',
      }),
    ),
  },
  {
    ref: 'RegionsVersion',
    description: 'The version of the available regions being used for the specified resource.',
  },
)

export type RegionsVersion = Static<typeof RegionsVersionSchema>

export const MigrateBasePlanPricesRequestSchema = Type.Object(
  {
    regionalPriceMigrations: Type.Optional(
      Type.Array(RegionalPriceMigrationConfigSchema, {
        description: 'Required. The regional prices to update.',
      }),
    ),
    regionsVersion: Type.Optional(RegionsVersionSchema),
  },
  {
    ref: 'MigrateBasePlanPricesRequest',
    description: 'Request message for MigrateBasePlanPrices.',
  },
)

export type MigrateBasePlanPricesRequest = Static<typeof MigrateBasePlanPricesRequestSchema>

export const MigrateBasePlanPricesResponseSchema = Type.Object(
  {},
  {
    ref: 'MigrateBasePlanPricesResponse',
    description: 'Response message for MigrateBasePlanPrices.',
  },
)

export type MigrateBasePlanPricesResponse = Static<typeof MigrateBasePlanPricesResponseSchema>

export const OfferDetailsSchema = Type.Object(
  {
    basePlanId: Type.Optional(
      Type.String({ description: 'The base plan ID. Present for all base plan and offers.' }),
    ),
    offerId: Type.Optional(
      Type.String({ description: 'The offer ID. Only present for discounted offers.' }),
    ),
    offerTags: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The latest offer tags associated with the offer. It includes tags inherited from the base plan.',
      }),
    ),
  },
  {
    ref: 'OfferDetails',
    description: 'Offer details information related to a purchase line item.',
  },
)

export type OfferDetails = Static<typeof OfferDetailsSchema>

export const PartialRefundSchema = Type.Object(
  {
    refundId: Type.Optional(
      Type.String({
        description:
          'Required. A unique id distinguishing this partial refund. If the refund is successful, subsequent refunds with the same id will fail. Must be unique across refunds for one individual transaction.',
      }),
    ),
    refundPreTaxAmount: Type.Optional(PriceSchema),
  },
  { ref: 'PartialRefund', description: 'A partial refund of a transaction.' },
)

export type PartialRefund = Static<typeof PartialRefundSchema>

export const PausedStateContextSchema = Type.Object(
  {
    autoResumeTime: Type.Optional(
      Type.String({ description: 'Time at which the subscription will be automatically resumed.' }),
    ),
  },
  {
    ref: 'PausedStateContext',
    description: 'Information specific to a subscription in paused state.',
  },
)

export type PausedStateContext = Static<typeof PausedStateContextSchema>

export const PrepaidPlanSchema = Type.Object(
  {
    allowExtendAfterTime: Type.Optional(
      Type.String({
        description:
          'If present, this is the time after which top up purchases are allowed for the prepaid plan. Will not be present for expired prepaid plans.',
      }),
    ),
  },
  { ref: 'PrepaidPlan', description: 'Information related to a prepaid plan.' },
)

export type PrepaidPlan = Static<typeof PrepaidPlanSchema>

export const ProductPurchaseSchema = Type.Object(
  {
    acknowledgementState: Type.Optional(
      Type.Integer({
        description:
          'The acknowledgement state of the inapp product. Possible values are: 0. Yet to be acknowledged 1. Acknowledged',
      }),
    ),
    consumptionState: Type.Optional(
      Type.Integer({
        description:
          'The consumption state of the inapp product. Possible values are: 0. Yet to be consumed 1. Consumed',
      }),
    ),
    developerPayload: Type.Optional(
      Type.String({
        description:
          'A developer-specified string that contains supplemental information about an order.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'This kind represents an inappPurchase object in the androidpublisher service.',
      }),
    ),
    obfuscatedExternalAccountId: Type.Optional(
      Type.String({
        description:
          "An obfuscated version of the id that is uniquely associated with the user's account in your app. Only present if specified using https://developer.android.com/reference/com/android/billingclient/api/BillingFlowParams.Builder#setobfuscatedaccountid when the purchase was made.",
      }),
    ),
    obfuscatedExternalProfileId: Type.Optional(
      Type.String({
        description:
          "An obfuscated version of the id that is uniquely associated with the user's profile in your app. Only present if specified using https://developer.android.com/reference/com/android/billingclient/api/BillingFlowParams.Builder#setobfuscatedprofileid when the purchase was made.",
      }),
    ),
    orderId: Type.Optional(
      Type.String({
        description: 'The order id associated with the purchase of the inapp product.',
      }),
    ),
    productId: Type.Optional(
      Type.String({ description: 'The inapp product SKU. May not be present.' }),
    ),
    purchaseState: Type.Optional(
      Type.Integer({
        description:
          'The purchase state of the order. Possible values are: 0. Purchased 1. Canceled 2. Pending',
      }),
    ),
    purchaseTimeMillis: Type.Optional(
      Type.String({
        description:
          'The time the product was purchased, in milliseconds since the epoch (Jan 1, 1970).',
      }),
    ),
    purchaseToken: Type.Optional(
      Type.String({
        description: 'The purchase token generated to identify this purchase. May not be present.',
      }),
    ),
    purchaseType: Type.Optional(
      Type.Integer({
        description:
          'The type of purchase of the inapp product. This field is only set if this purchase was not made using the standard in-app billing flow. Possible values are: 0. Test (i.e. purchased from a license testing account) 1. Promo (i.e. purchased using a promo code) 2. Rewarded (i.e. from watching a video ad instead of paying)',
      }),
    ),
    quantity: Type.Optional(
      Type.Integer({
        description:
          'The quantity associated with the purchase of the inapp product. If not present, the quantity is 1.',
      }),
    ),
    regionCode: Type.Optional(
      Type.String({
        description:
          'ISO 3166-1 alpha-2 billing region code of the user at the time the product was granted.',
      }),
    ),
  },
  {
    ref: 'ProductPurchase',
    description:
      "A ProductPurchase resource indicates the status of a user's inapp product purchase.",
  },
)

export type ProductPurchase = Static<typeof ProductPurchaseSchema>

export const ProductPurchasesAcknowledgeRequestSchema = Type.Object(
  {
    developerPayload: Type.Optional(
      Type.String({ description: 'Payload to attach to the purchase.' }),
    ),
  },
  {
    ref: 'ProductPurchasesAcknowledgeRequest',
    description: 'Request for the product.purchases.acknowledge API.',
  },
)

export type ProductPurchasesAcknowledgeRequest = Static<
  typeof ProductPurchasesAcknowledgeRequestSchema
>

export const RefundExternalTransactionRequestSchema = Type.Object(
  {
    fullRefund: Type.Optional(FullRefundSchema),
    partialRefund: Type.Optional(PartialRefundSchema),
    refundTime: Type.Optional(
      Type.String({ description: 'Required. The time that the transaction was refunded.' }),
    ),
  },
  {
    ref: 'RefundExternalTransactionRequest',
    description: 'A request to refund an existing external transaction.',
  },
)

export type RefundExternalTransactionRequest = Static<typeof RefundExternalTransactionRequestSchema>

export const ReviewSchema = Type.Object(
  {
    authorName: Type.Optional(
      Type.String({ description: 'The name of the user who wrote the review.' }),
    ),
    comments: Type.Optional(
      Type.Array(CommentSchema, {
        description: 'A repeated field containing comments for the review.',
      }),
    ),
    reviewId: Type.Optional(Type.String({ description: 'Unique identifier for this review.' })),
  },
  { ref: 'Review', description: 'An Android app review.' },
)

export type Review = Static<typeof ReviewSchema>

export const ReviewReplyResultSchema = Type.Object(
  {
    lastEdited: Type.Optional(TimestampSchema),
    replyText: Type.Optional(Type.String({ description: 'The reply text that was applied.' })),
  },
  { ref: 'ReviewReplyResult', description: 'The result of replying/updating a reply to review.' },
)

export type ReviewReplyResult = Static<typeof ReviewReplyResultSchema>

export const ReviewsListResponseSchema = Type.Object(
  {
    pageInfo: Type.Optional(PageInfoSchema),
    reviews: Type.Optional(Type.Array(ReviewSchema, { description: 'List of reviews.' })),
    tokenPagination: Type.Optional(TokenPaginationSchema),
  },
  { ref: 'ReviewsListResponse', description: 'Response listing reviews.' },
)

export type ReviewsListResponse = Static<typeof ReviewsListResponseSchema>

export const ReviewsReplyRequestSchema = Type.Object(
  {
    replyText: Type.Optional(
      Type.String({
        description:
          'The text to set as the reply. Replies of more than approximately 350 characters will be rejected. HTML tags will be stripped.',
      }),
    ),
  },
  {
    ref: 'ReviewsReplyRequest',
    description: 'Request to reply to review or update existing reply.',
  },
)

export type ReviewsReplyRequest = Static<typeof ReviewsReplyRequestSchema>

export const ReviewsReplyResponseSchema = Type.Object(
  { result: Type.Optional(ReviewReplyResultSchema) },
  { ref: 'ReviewsReplyResponse', description: 'Response on status of replying to a review.' },
)

export type ReviewsReplyResponse = Static<typeof ReviewsReplyResponseSchema>

export const SubscribeWithGoogleInfoSchema = Type.Object(
  {
    emailAddress: Type.Optional(
      Type.String({
        description: 'The email address of the user when the subscription was purchased.',
      }),
    ),
    familyName: Type.Optional(
      Type.String({
        description: 'The family name of the user when the subscription was purchased.',
      }),
    ),
    givenName: Type.Optional(
      Type.String({
        description: 'The given name of the user when the subscription was purchased.',
      }),
    ),
    profileId: Type.Optional(
      Type.String({
        description: 'The Google profile id of the user when the subscription was purchased.',
      }),
    ),
    profileName: Type.Optional(
      Type.String({
        description: 'The profile name of the user when the subscription was purchased.',
      }),
    ),
  },
  {
    ref: 'SubscribeWithGoogleInfo',
    description: "Information associated with purchases made with 'Subscribe with Google'.",
  },
)

export type SubscribeWithGoogleInfo = Static<typeof SubscribeWithGoogleInfoSchema>

export const SubscriptionCancelSurveyResultSchema = Type.Object(
  {
    cancelSurveyReason: Type.Optional(
      Type.Integer({
        description:
          "The cancellation reason the user chose in the survey. Possible values are: 0. Other 1. I don't use this service enough 2. Technical issues 3. Cost-related reasons 4. I found a better app",
      }),
    ),
    userInputCancelReason: Type.Optional(
      Type.String({
        description:
          'The customized input cancel reason from the user. Only present when cancelReason is 0.',
      }),
    ),
  },
  {
    ref: 'SubscriptionCancelSurveyResult',
    description:
      'Information provided by the user when they complete the subscription cancellation flow (cancellation reason survey).',
  },
)

export type SubscriptionCancelSurveyResult = Static<typeof SubscriptionCancelSurveyResultSchema>

export const SubscriptionDeferralInfoSchema = Type.Object(
  {
    desiredExpiryTimeMillis: Type.Optional(
      Type.String({
        description:
          'The desired next expiry time to assign to the subscription, in milliseconds since the Epoch. The given time must be later/greater than the current expiry time for the subscription.',
      }),
    ),
    expectedExpiryTimeMillis: Type.Optional(
      Type.String({
        description:
          'The expected expiry time for the subscription. If the current expiry time for the subscription is not the value specified here, the deferral will not occur.',
      }),
    ),
  },
  {
    ref: 'SubscriptionDeferralInfo',
    description:
      'A SubscriptionDeferralInfo contains the data needed to defer a subscription purchase to a future expiry time.',
  },
)

export type SubscriptionDeferralInfo = Static<typeof SubscriptionDeferralInfoSchema>

export const SubscriptionPriceChangeSchema = Type.Object(
  {
    newPrice: Type.Optional(PriceSchema),
    state: Type.Optional(
      Type.Integer({
        description:
          "The current state of the price change. Possible values are: 0. Outstanding: State for a pending price change waiting for the user to agree. In this state, you can optionally seek confirmation from the user using the In-App API. 1. Accepted: State for an accepted price change that the subscription will renew with unless it's canceled. The price change takes effect on a future date when the subscription renews. Note that the change might not occur when the subscription is renewed next.",
      }),
    ),
  },
  {
    ref: 'SubscriptionPriceChange',
    description:
      'Contains the price change information for a subscription that can be used to control the user journey for the price change in the app. This can be in the form of seeking confirmation from the user or tailoring the experience for a successful conversion.',
  },
)

export type SubscriptionPriceChange = Static<typeof SubscriptionPriceChangeSchema>

export const SubscriptionPurchaseSchema = Type.Object(
  {
    acknowledgementState: Type.Optional(
      Type.Integer({
        description:
          'The acknowledgement state of the subscription product. Possible values are: 0. Yet to be acknowledged 1. Acknowledged',
      }),
    ),
    autoRenewing: Type.Optional(
      Type.Boolean({
        description:
          'Whether the subscription will automatically be renewed when it reaches its current expiry time.',
      }),
    ),
    autoResumeTimeMillis: Type.Optional(
      Type.String({
        description:
          'Time at which the subscription will be automatically resumed, in milliseconds since the Epoch. Only present if the user has requested to pause the subscription.',
      }),
    ),
    cancelReason: Type.Optional(
      Type.Integer({
        description:
          'The reason why a subscription was canceled or is not auto-renewing. Possible values are: 0. User canceled the subscription 1. Subscription was canceled by the system, for example because of a billing problem 2. Subscription was replaced with a new subscription 3. Subscription was canceled by the developer',
      }),
    ),
    cancelSurveyResult: Type.Optional(SubscriptionCancelSurveyResultSchema),
    countryCode: Type.Optional(
      Type.String({
        description:
          'ISO 3166-1 alpha-2 billing country/region code of the user at the time the subscription was granted.',
      }),
    ),
    developerPayload: Type.Optional(
      Type.String({
        description:
          'A developer-specified string that contains supplemental information about an order.',
      }),
    ),
    emailAddress: Type.Optional(
      Type.String({
        description:
          "The email address of the user when the subscription was purchased. Only present for purchases made with 'Subscribe with Google'.",
      }),
    ),
    expiryTimeMillis: Type.Optional(
      Type.String({
        description: 'Time at which the subscription will expire, in milliseconds since the Epoch.',
      }),
    ),
    externalAccountId: Type.Optional(
      Type.String({
        description:
          'User account identifier in the third-party service. Only present if account linking happened as part of the subscription purchase flow.',
      }),
    ),
    familyName: Type.Optional(
      Type.String({
        description:
          "The family name of the user when the subscription was purchased. Only present for purchases made with 'Subscribe with Google'.",
      }),
    ),
    givenName: Type.Optional(
      Type.String({
        description:
          "The given name of the user when the subscription was purchased. Only present for purchases made with 'Subscribe with Google'.",
      }),
    ),
    introductoryPriceInfo: Type.Optional(IntroductoryPriceInfoSchema),
    kind: Type.Optional(
      Type.String({
        description:
          'This kind represents a subscriptionPurchase object in the androidpublisher service.',
      }),
    ),
    linkedPurchaseToken: Type.Optional(
      Type.String({
        description:
          'The purchase token of the originating purchase if this subscription is one of the following: 0. Re-signup of a canceled but non-lapsed subscription 1. Upgrade/downgrade from a previous subscription For example, suppose a user originally signs up and you receive purchase token X, then the user cancels and goes through the resignup flow (before their subscription lapses) and you receive purchase token Y, and finally the user upgrades their subscription and you receive purchase token Z. If you call this API with purchase token Z, this field will be set to Y. If you call this API with purchase token Y, this field will be set to X. If you call this API with purchase token X, this field will not be set.',
      }),
    ),
    obfuscatedExternalAccountId: Type.Optional(
      Type.String({
        description:
          "An obfuscated version of the id that is uniquely associated with the user's account in your app. Present for the following purchases: * If account linking happened as part of the subscription purchase flow. * It was specified using https://developer.android.com/reference/com/android/billingclient/api/BillingFlowParams.Builder#setobfuscatedaccountid when the purchase was made.",
      }),
    ),
    obfuscatedExternalProfileId: Type.Optional(
      Type.String({
        description:
          "An obfuscated version of the id that is uniquely associated with the user's profile in your app. Only present if specified using https://developer.android.com/reference/com/android/billingclient/api/BillingFlowParams.Builder#setobfuscatedprofileid when the purchase was made.",
      }),
    ),
    orderId: Type.Optional(
      Type.String({
        description:
          'The order id of the latest recurring order associated with the purchase of the subscription. If the subscription was canceled because payment was declined, this will be the order id from the payment declined order.',
      }),
    ),
    paymentState: Type.Optional(
      Type.Integer({
        description:
          'The payment state of the subscription. Possible values are: 0. Payment pending 1. Payment received 2. Free trial 3. Pending deferred upgrade/downgrade Not present for canceled, expired subscriptions.',
      }),
    ),
    priceAmountMicros: Type.Optional(
      Type.String({
        description:
          "Price of the subscription, For tax exclusive countries, the price doesn't include tax. For tax inclusive countries, the price includes tax. Price is expressed in micro-units, where 1,000,000 micro-units represents one unit of the currency. For example, if the subscription price is €1.99, price_amount_micros is 1990000.",
      }),
    ),
    priceChange: Type.Optional(SubscriptionPriceChangeSchema),
    priceCurrencyCode: Type.Optional(
      Type.String({
        description:
          'ISO 4217 currency code for the subscription price. For example, if the price is specified in British pounds sterling, price_currency_code is "GBP".',
      }),
    ),
    profileId: Type.Optional(
      Type.String({
        description:
          "The Google profile id of the user when the subscription was purchased. Only present for purchases made with 'Subscribe with Google'.",
      }),
    ),
    profileName: Type.Optional(
      Type.String({
        description:
          "The profile name of the user when the subscription was purchased. Only present for purchases made with 'Subscribe with Google'.",
      }),
    ),
    promotionCode: Type.Optional(
      Type.String({
        description:
          'The promotion code applied on this purchase. This field is only set if a vanity code promotion is applied when the subscription was purchased.',
      }),
    ),
    promotionType: Type.Optional(
      Type.Integer({
        description:
          'The type of promotion applied on this purchase. This field is only set if a promotion is applied when the subscription was purchased. Possible values are: 0. One time code 1. Vanity code',
      }),
    ),
    purchaseType: Type.Optional(
      Type.Integer({
        description:
          'The type of purchase of the subscription. This field is only set if this purchase was not made using the standard in-app billing flow. Possible values are: 0. Test (i.e. purchased from a license testing account) 1. Promo (i.e. purchased using a promo code)',
      }),
    ),
    startTimeMillis: Type.Optional(
      Type.String({
        description: 'Time at which the subscription was granted, in milliseconds since the Epoch.',
      }),
    ),
    userCancellationTimeMillis: Type.Optional(
      Type.String({
        description:
          'The time at which the subscription was canceled by the user, in milliseconds since the epoch. Only present if cancelReason is 0.',
      }),
    ),
  },
  {
    ref: 'SubscriptionPurchase',
    description:
      "A SubscriptionPurchase resource indicates the status of a user's subscription purchase.",
  },
)

export type SubscriptionPurchase = Static<typeof SubscriptionPurchaseSchema>

export const SubscriptionPurchaseLineItemSchema = Type.Object(
  {
    autoRenewingPlan: Type.Optional(AutoRenewingPlanSchema),
    expiryTime: Type.Optional(
      Type.String({
        description:
          'Time at which the subscription expired or will expire unless the access is extended (ex. renews).',
      }),
    ),
    offerDetails: Type.Optional(OfferDetailsSchema),
    prepaidPlan: Type.Optional(PrepaidPlanSchema),
    productId: Type.Optional(
      Type.String({ description: "The purchased product ID (for example, 'monthly001')." }),
    ),
  },
  {
    ref: 'SubscriptionPurchaseLineItem',
    description: 'Item-level info for a subscription purchase.',
  },
)

export type SubscriptionPurchaseLineItem = Static<typeof SubscriptionPurchaseLineItemSchema>

export const TestPurchaseSchema = Type.Object(
  {},
  { ref: 'TestPurchase', description: 'Whether this subscription purchase is a test purchase.' },
)

export type TestPurchase = Static<typeof TestPurchaseSchema>

export const SubscriptionPurchaseV2Schema = Type.Object(
  {
    acknowledgementState: Type.Optional(
      Type.Union(
        [
          Type.Literal('ACKNOWLEDGEMENT_STATE_UNSPECIFIED'),
          Type.Literal('ACKNOWLEDGEMENT_STATE_PENDING'),
          Type.Literal('ACKNOWLEDGEMENT_STATE_ACKNOWLEDGED'),
        ],
        { description: 'The acknowledgement state of the subscription.' },
      ),
    ),
    canceledStateContext: Type.Optional(CanceledStateContextSchema),
    externalAccountIdentifiers: Type.Optional(ExternalAccountIdentifiersSchema),
    kind: Type.Optional(
      Type.String({
        description:
          'This kind represents a SubscriptionPurchaseV2 object in the androidpublisher service.',
      }),
    ),
    latestOrderId: Type.Optional(
      Type.String({
        description:
          'The order id of the latest order associated with the purchase of the subscription. For autoRenewing subscription, this is the order id of signup order if it is not renewed yet, or the last recurring order id (success, pending, or declined order). For prepaid subscription, this is the order id associated with the queried purchase token.',
      }),
    ),
    lineItems: Type.Optional(
      Type.Array(SubscriptionPurchaseLineItemSchema, {
        description:
          'Item-level info for a subscription purchase. The items in the same purchase should be either all with AutoRenewingPlan or all with PrepaidPlan.',
      }),
    ),
    linkedPurchaseToken: Type.Optional(
      Type.String({
        description:
          'The purchase token of the old subscription if this subscription is one of the following: * Re-signup of a canceled but non-lapsed subscription * Upgrade/downgrade from a previous subscription. * Convert from prepaid to auto renewing subscription. * Convert from an auto renewing subscription to prepaid. * Topup a prepaid subscription.',
      }),
    ),
    pausedStateContext: Type.Optional(PausedStateContextSchema),
    regionCode: Type.Optional(
      Type.String({
        description:
          'ISO 3166-1 alpha-2 billing country/region code of the user at the time the subscription was granted.',
      }),
    ),
    startTime: Type.Optional(
      Type.String({
        description:
          'Time at which the subscription was granted. Not set for pending subscriptions (subscription was created but awaiting payment during signup).',
      }),
    ),
    subscribeWithGoogleInfo: Type.Optional(SubscribeWithGoogleInfoSchema),
    subscriptionState: Type.Optional(
      Type.Union(
        [
          Type.Literal('SUBSCRIPTION_STATE_UNSPECIFIED'),
          Type.Literal('SUBSCRIPTION_STATE_PENDING'),
          Type.Literal('SUBSCRIPTION_STATE_ACTIVE'),
          Type.Literal('SUBSCRIPTION_STATE_PAUSED'),
          Type.Literal('SUBSCRIPTION_STATE_IN_GRACE_PERIOD'),
          Type.Literal('SUBSCRIPTION_STATE_ON_HOLD'),
          Type.Literal('SUBSCRIPTION_STATE_CANCELED'),
          Type.Literal('SUBSCRIPTION_STATE_EXPIRED'),
        ],
        { description: 'The current state of the subscription.' },
      ),
    ),
    testPurchase: Type.Optional(TestPurchaseSchema),
  },
  {
    ref: 'SubscriptionPurchaseV2',
    description: "Indicates the status of a user's subscription purchase.",
  },
)

export type SubscriptionPurchaseV2 = Static<typeof SubscriptionPurchaseV2Schema>

export const SubscriptionPurchasesAcknowledgeRequestSchema = Type.Object(
  {
    developerPayload: Type.Optional(
      Type.String({ description: 'Payload to attach to the purchase.' }),
    ),
  },
  {
    ref: 'SubscriptionPurchasesAcknowledgeRequest',
    description: 'Request for the purchases.subscriptions.acknowledge API.',
  },
)

export type SubscriptionPurchasesAcknowledgeRequest = Static<
  typeof SubscriptionPurchasesAcknowledgeRequestSchema
>

export const SubscriptionPurchasesDeferRequestSchema = Type.Object(
  { deferralInfo: Type.Optional(SubscriptionDeferralInfoSchema) },
  {
    ref: 'SubscriptionPurchasesDeferRequest',
    description: 'Request for the purchases.subscriptions.defer API.',
  },
)

export type SubscriptionPurchasesDeferRequest = Static<
  typeof SubscriptionPurchasesDeferRequestSchema
>

export const SubscriptionPurchasesDeferResponseSchema = Type.Object(
  {
    newExpiryTimeMillis: Type.Optional(
      Type.String({
        description: 'The new expiry time for the subscription in milliseconds since the Epoch.',
      }),
    ),
  },
  {
    ref: 'SubscriptionPurchasesDeferResponse',
    description: 'Response for the purchases.subscriptions.defer API.',
  },
)

export type SubscriptionPurchasesDeferResponse = Static<
  typeof SubscriptionPurchasesDeferResponseSchema
>

export const VariantSchema = Type.Object(
  {
    deviceSpec: Type.Optional(DeviceSpecSchema),
    variantId: Type.Optional(
      Type.Integer({
        description: 'Output only. The ID of a previously created system APK variant.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Variant',
    description:
      'APK that is suitable for inclusion in a system image. The resource of SystemApksService.',
  },
)

export type Variant = Static<typeof VariantSchema>

export const SystemApksListResponseSchema = Type.Object(
  {
    variants: Type.Optional(
      Type.Array(VariantSchema, { description: 'All system APK variants created.' }),
    ),
  },
  {
    ref: 'SystemApksListResponse',
    description: 'Response to list previously created system APK variants.',
  },
)

export type SystemApksListResponse = Static<typeof SystemApksListResponseSchema>

export const TestersSchema = Type.Object(
  {
    googleGroups: Type.Optional(
      Type.Array(Type.String(), { description: 'All testing Google Groups, as email addresses.' }),
    ),
  },
  {
    ref: 'Testers',
    description:
      'The testers of an app. The resource for TestersService. Note: while it is possible in the Play Console UI to add testers via email lists, email lists are not supported by this resource.',
  },
)

export type Testers = Static<typeof TestersSchema>

export const TrackReleaseSchema = Type.Object(
  {
    countryTargeting: Type.Optional(CountryTargetingSchema),
    inAppUpdatePriority: Type.Optional(
      Type.Integer({
        description:
          'In-app update priority of the release. All newly added APKs in the release will be considered at this priority. Can take values in the range [0, 5], with 5 the highest priority. Defaults to 0. in_app_update_priority can not be updated once the release is rolled out. See https://developer.android.com/guide/playcore/in-app-updates.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "The release name. Not required to be unique. If not set, the name is generated from the APK's version_name. If the release contains multiple APKs, the name is generated from the date.",
      }),
    ),
    releaseNotes: Type.Optional(
      Type.Array(LocalizedTextSchema, {
        description: 'A description of what is new in this release.',
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('statusUnspecified'),
          Type.Literal('draft'),
          Type.Literal('inProgress'),
          Type.Literal('halted'),
          Type.Literal('completed'),
        ],
        { description: 'The status of the release.' },
      ),
    ),
    userFraction: Type.Optional(
      Type.Number({
        description:
          'Fraction of users who are eligible for a staged release. 0 < fraction < 1. Can only be set when status is "inProgress" or "halted".',
      }),
    ),
    versionCodes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Version codes of all APKs in the release. Must include version codes to retain from previous releases.',
      }),
    ),
  },
  { ref: 'TrackRelease', description: 'A release within a track.' },
)

export type TrackRelease = Static<typeof TrackReleaseSchema>

export const TrackSchema = Type.Object(
  {
    releases: Type.Optional(
      Type.Array(TrackReleaseSchema, {
        description:
          'In a read request, represents all active releases in the track. In an update request, represents desired changes.',
      }),
    ),
    track: Type.Optional(
      Type.String({
        description:
          'Identifier of the track. Form factor tracks have a special prefix as an identifier, for example `wear:production`, `automotive:production`. [More on track name](https://developers.google.com/android-publisher/tracks#ff-track-name)',
      }),
    ),
  },
  { ref: 'Track', description: 'A track configuration. The resource for TracksService.' },
)

export type Track = Static<typeof TrackSchema>

export const TrackTargetedCountrySchema = Type.Object(
  {
    countryCode: Type.Optional(
      Type.String({ description: 'The country to target, as a two-letter CLDR code.' }),
    ),
  },
  {
    ref: 'TrackTargetedCountry',
    description: 'Representation of a single country where the contents of a track are available.',
  },
)

export type TrackTargetedCountry = Static<typeof TrackTargetedCountrySchema>

export const TrackCountryAvailabilitySchema = Type.Object(
  {
    countries: Type.Optional(
      Type.Array(TrackTargetedCountrySchema, {
        description:
          'A list of one or more countries where artifacts in this track are available. This list includes all countries that are targeted by the track, even if only specific carriers are targeted in that country.',
      }),
    ),
    restOfWorld: Type.Optional(
      Type.Boolean({
        description:
          'Whether artifacts in this track are available to "rest of the world" countries.',
      }),
    ),
    syncWithProduction: Type.Optional(
      Type.Boolean({
        description:
          'Whether this track\'s availability is synced with the default production track. See https://support.google.com/googleplay/android-developer/answer/7550024 for more information on syncing country availability with production. Note that if this is true, the returned "countries" and "rest_of_world" fields will reflect the values for the default production track.',
      }),
    ),
  },
  {
    ref: 'TrackCountryAvailability',
    description: 'Resource for per-track country availability information.',
  },
)

export type TrackCountryAvailability = Static<typeof TrackCountryAvailabilitySchema>

export const TracksListResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description: 'The kind of this response ("androidpublisher#tracksListResponse").',
      }),
    ),
    tracks: Type.Optional(Type.Array(TrackSchema, { description: 'All tracks.' })),
  },
  { ref: 'TracksListResponse', description: 'Response listing all tracks.' },
)

export type TracksListResponse = Static<typeof TracksListResponseSchema>

export const VoidedPurchaseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'This kind represents a voided purchase object in the androidpublisher service.',
      }),
    ),
    orderId: Type.Optional(
      Type.String({
        description:
          'The order id which uniquely identifies a one-time purchase, subscription purchase, or subscription renewal.',
      }),
    ),
    purchaseTimeMillis: Type.Optional(
      Type.String({
        description:
          'The time at which the purchase was made, in milliseconds since the epoch (Jan 1, 1970).',
      }),
    ),
    purchaseToken: Type.Optional(
      Type.String({
        description:
          'The token which uniquely identifies a one-time purchase or subscription. To uniquely identify subscription renewals use order_id (available starting from version 3 of the API).',
      }),
    ),
    voidedReason: Type.Optional(
      Type.Integer({
        description:
          'The reason why the purchase was voided, possible values are: 0. Other 1. Remorse 2. Not_received 3. Defective 4. Accidental_purchase 5. Fraud 6. Friendly_fraud 7. Chargeback',
      }),
    ),
    voidedSource: Type.Optional(
      Type.Integer({
        description:
          'The initiator of voided purchase, possible values are: 0. User 1. Developer 2. Google',
      }),
    ),
    voidedTimeMillis: Type.Optional(
      Type.String({
        description:
          'The time at which the purchase was canceled/refunded/charged-back, in milliseconds since the epoch (Jan 1, 1970).',
      }),
    ),
  },
  {
    ref: 'VoidedPurchase',
    description:
      'A VoidedPurchase resource indicates a purchase that was either canceled/refunded/charged-back.',
  },
)

export type VoidedPurchase = Static<typeof VoidedPurchaseSchema>

export const VoidedPurchasesListResponseSchema = Type.Object(
  {
    pageInfo: Type.Optional(PageInfoSchema),
    tokenPagination: Type.Optional(TokenPaginationSchema),
    voidedPurchases: Type.Optional(Type.Array(VoidedPurchaseSchema)),
  },
  { ref: 'VoidedPurchasesListResponse', description: 'Response for the voidedpurchases.list API.' },
)

export type VoidedPurchasesListResponse = Static<typeof VoidedPurchasesListResponseSchema>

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
