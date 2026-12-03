import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const TargetingRuleScopeSchema = Schema.Struct({
  specificSubscriptionInApp: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The scope of the current targeting rule is the subscription with the specified subscription ID. Must be a subscription within the same parent app.',
    }),
  ),
}).annotate({
  description:
    'Defines the scope of subscriptions which a targeting rule can match to target offers to users based on past or current entitlement.',
})

export type TargetingRuleScope = Schema.Schema.Type<typeof TargetingRuleScopeSchema>

export const AcquisitionTargetingRuleSchema = Schema.Struct({
  scope: Schema.optionalKey(
    TargetingRuleScopeSchema.annotate({
      description:
        'Required. The scope of subscriptions this rule considers. Only allows "this subscription" and "any subscription in app".',
    }),
  ),
}).annotate({
  description: 'Represents a targeting rule of the form: User never had {scope} before.',
})

export type AcquisitionTargetingRule = Schema.Schema.Type<typeof AcquisitionTargetingRuleSchema>

export const ActivateBasePlanRequestSchema = Schema.Struct({}).annotate({
  description: 'Request message for ActivateBasePlan.',
})

export type ActivateBasePlanRequest = Schema.Schema.Type<typeof ActivateBasePlanRequestSchema>

export const ActivateSubscriptionOfferRequestSchema = Schema.Struct({}).annotate({
  description: 'Request message for ActivateSubscriptionOffer.',
})

export type ActivateSubscriptionOfferRequest = Schema.Schema.Type<
  typeof ActivateSubscriptionOfferRequestSchema
>

export const ApkBinarySchema = Schema.Struct({
  sha1: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A sha1 hash of the APK payload, encoded as a hex string and matching the output of the sha1sum command.',
    }),
  ),
  sha256: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A sha256 hash of the APK payload, encoded as a hex string and matching the output of the sha256sum command.',
    }),
  ),
}).annotate({ description: 'Represents the binary payload of an APK.' })

export type ApkBinary = Schema.Schema.Type<typeof ApkBinarySchema>

export const ApkSchema = Schema.Struct({
  binary: Schema.optionalKey(
    ApkBinarySchema.annotate({ description: 'Information about the binary payload of this APK.' }),
  ),
  versionCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The version code of the APK, as specified in the manifest file.',
    }),
  ),
}).annotate({ description: 'Information about an APK. The resource for ApksService.' })

export type Apk = Schema.Schema.Type<typeof ApkSchema>

export const UsesPermissionSchema = Schema.Struct({
  maxSdkVersion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Optionally, the maximum SDK version for which the permission is required.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the permission requested.' }),
  ),
}).annotate({ description: 'A permission used by this APK.' })

export type UsesPermission = Schema.Schema.Type<typeof UsesPermissionSchema>

export const ExternallyHostedApkSchema = Schema.Struct({
  applicationLabel: Schema.optionalKey(
    Schema.String.annotate({ description: 'The application label.' }),
  ),
  certificateBase64s: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A certificate (or array of certificates if a certificate-chain is used) used to sign this APK, represented as a base64 encoded byte array.',
    }),
  ),
  externallyHostedUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL at which the APK is hosted. This must be an https URL.',
    }),
  ),
  fileSha1Base64: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The sha1 checksum of this APK, represented as a base64 encoded byte array.',
    }),
  ),
  fileSha256Base64: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The sha256 checksum of this APK, represented as a base64 encoded byte array.',
    }),
  ),
  fileSize: Schema.optionalKey(
    Schema.String.annotate({ description: 'The file size in bytes of this APK.' }),
  ),
  iconBase64: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The icon image from the APK, as a base64 encoded byte array.',
    }),
  ),
  maximumSdk: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The maximum SDK supported by this APK (optional).',
    }),
  ),
  minimumSdk: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The minimum SDK targeted by this APK.',
    }),
  ),
  nativeCodes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The native code environments supported by this APK (optional).',
    }),
  ),
  packageName: Schema.optionalKey(Schema.String.annotate({ description: 'The package name.' })),
  usesFeatures: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The features required by this APK (optional).',
    }),
  ),
  usesPermissions: Schema.optionalKey(
    Schema.Array(UsesPermissionSchema).annotate({
      description: 'The permissions requested by this APK.',
    }),
  ),
  versionCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The version code of this APK.',
    }),
  ),
  versionName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The version name of this APK.' }),
  ),
}).annotate({
  description:
    'Defines an APK available for this application that is hosted externally and not uploaded to Google Play. This function is only available to organizations using Managed Play whose application is configured to restrict distribution to the organizations.',
})

export type ExternallyHostedApk = Schema.Schema.Type<typeof ExternallyHostedApkSchema>

export const ApksAddExternallyHostedRequestSchema = Schema.Struct({
  externallyHostedApk: Schema.optionalKey(
    ExternallyHostedApkSchema.annotate({
      description: 'The definition of the externally-hosted APK and where it is located.',
    }),
  ),
}).annotate({ description: 'Request to create a new externally hosted APK.' })

export type ApksAddExternallyHostedRequest = Schema.Schema.Type<
  typeof ApksAddExternallyHostedRequestSchema
>

export const ApksAddExternallyHostedResponseSchema = Schema.Struct({
  externallyHostedApk: Schema.optionalKey(
    ExternallyHostedApkSchema.annotate({
      description: 'The definition of the externally-hosted APK and where it is located.',
    }),
  ),
}).annotate({ description: 'Response for creating a new externally hosted APK.' })

export type ApksAddExternallyHostedResponse = Schema.Schema.Type<
  typeof ApksAddExternallyHostedResponseSchema
>

export const ApksListResponseSchema = Schema.Struct({
  apks: Schema.optionalKey(Schema.Array(ApkSchema).annotate({ description: 'All APKs.' })),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The kind of this response ("androidpublisher#apksListResponse").',
    }),
  ),
}).annotate({ description: 'Response listing all APKs.' })

export type ApksListResponse = Schema.Schema.Type<typeof ApksListResponseSchema>

export const AppDetailsSchema = Schema.Struct({
  contactEmail: Schema.optionalKey(
    Schema.String.annotate({ description: 'The user-visible support email for this app.' }),
  ),
  contactPhone: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The user-visible support telephone number for this app.',
    }),
  ),
  contactWebsite: Schema.optionalKey(
    Schema.String.annotate({ description: 'The user-visible website for this app.' }),
  ),
  defaultLanguage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Default language code, in BCP 47 format (eg "en-US").',
    }),
  ),
}).annotate({ description: 'The app details. The resource for DetailsService.' })

export type AppDetails = Schema.Schema.Type<typeof AppDetailsSchema>

export const AppEditSchema = Schema.Struct({
  expiryTimeSeconds: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time (as seconds since Epoch) at which the edit will expire and will be no longer valid for use.',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Identifier of the edit. Can be used in subsequent API calls.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'An app edit. The resource for EditsService.' })

export type AppEdit = Schema.Schema.Type<typeof AppEditSchema>

export const ArchiveSubscriptionRequestSchema = Schema.Struct({}).annotate({
  description: 'Request message for ArchiveSubscription.',
})

export type ArchiveSubscriptionRequest = Schema.Schema.Type<typeof ArchiveSubscriptionRequestSchema>

export const AutoRenewingBasePlanTypeSchema = Schema.Struct({
  billingPeriodDuration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Subscription period, specified in ISO 8601 format. For a list of acceptable billing periods, refer to the help center.',
    }),
  ),
  gracePeriodDuration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Grace period of the subscription, specified in ISO 8601 format. Acceptable values are P0D (zero days), P3D (3 days), P7D (7 days), P14D (14 days), and P30D (30 days). If not specified, a default value will be used based on the recurring period duration.',
    }),
  ),
  legacyCompatible: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the renewing base plan is backward compatible. The backward compatible base plan is returned by the Google Play Billing Library deprecated method querySkuDetailsAsync(). Only one renewing base plan can be marked as legacy compatible for a given subscription.',
    }),
  ),
  legacyCompatibleSubscriptionOfferId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Subscription offer id which is legacy compatible. The backward compatible subscription offer is returned by the Google Play Billing Library deprecated method querySkuDetailsAsync(). Only one subscription offer can be marked as legacy compatible for a given renewing base plan. To have no Subscription offer as legacy compatible set this field as empty string.',
    }),
  ),
  prorationMode: Schema.optionalKey(
    Schema.Literals([
      'SUBSCRIPTION_PRORATION_MODE_UNSPECIFIED',
      'SUBSCRIPTION_PRORATION_MODE_CHARGE_ON_NEXT_BILLING_DATE',
      'SUBSCRIPTION_PRORATION_MODE_CHARGE_FULL_PRICE_IMMEDIATELY',
    ]).annotate({
      description:
        'The proration mode for the base plan determines what happens when a user switches to this plan from another base plan. If unspecified, defaults to CHARGE_ON_NEXT_BILLING_DATE.',
    }),
  ),
  resubscribeState: Schema.optionalKey(
    Schema.Literals([
      'RESUBSCRIBE_STATE_UNSPECIFIED',
      'RESUBSCRIBE_STATE_ACTIVE',
      'RESUBSCRIBE_STATE_INACTIVE',
    ]).annotate({
      description:
        'Whether users should be able to resubscribe to this base plan in Google Play surfaces. Defaults to RESUBSCRIBE_STATE_ACTIVE if not specified.',
    }),
  ),
}).annotate({
  description:
    'Represents a base plan that automatically renews at the end of its subscription period.',
})

export type AutoRenewingBasePlanType = Schema.Schema.Type<typeof AutoRenewingBasePlanTypeSchema>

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

export const SubscriptionItemPriceChangeDetailsSchema = Schema.Struct({
  expectedNewPriceChargeTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The renewal time at which the price change will become effective for the user. This is subject to change(to a future time) due to cases where the renewal time shifts like pause.',
    }),
  ),
  newPrice: Schema.optionalKey(
    MoneySchema.annotate({ description: 'New recurring price for the subscription item.' }),
  ),
  priceChangeMode: Schema.optionalKey(
    Schema.Literals(['PRICE_CHANGE_MODE_UNSPECIFIED', 'PRICE_DECREASE', 'PRICE_INCREASE']).annotate(
      { description: 'Price change mode specifies how the subscription item price is changing.' },
    ),
  ),
  priceChangeState: Schema.optionalKey(
    Schema.Literals([
      'PRICE_CHANGE_STATE_UNSPECIFIED',
      'OUTSTANDING',
      'CONFIRMED',
      'APPLIED',
    ]).annotate({ description: 'State the price change is currently in.' }),
  ),
}).annotate({ description: 'Price change related information of a subscription item.' })

export type SubscriptionItemPriceChangeDetails = Schema.Schema.Type<
  typeof SubscriptionItemPriceChangeDetailsSchema
>

export const AutoRenewingPlanSchema = Schema.Struct({
  autoRenewEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the subscription is currently set to auto-renew, e.g. the user has not canceled the subscription',
    }),
  ),
  priceChangeDetails: Schema.optionalKey(
    SubscriptionItemPriceChangeDetailsSchema.annotate({
      description:
        'The information of the last price change for the item since subscription signup.',
    }),
  ),
}).annotate({ description: 'Information related to an auto renewing plan.' })

export type AutoRenewingPlan = Schema.Schema.Type<typeof AutoRenewingPlanSchema>

export const OfferTagSchema = Schema.Struct({
  tag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Must conform with RFC-1034. That is, this string can only contain lower-case letters (a-z), numbers (0-9), and hyphens (-), and be at most 20 characters.',
    }),
  ),
}).annotate({
  description: 'Represents a custom tag specified for base plans and subscription offers.',
})

export type OfferTag = Schema.Schema.Type<typeof OfferTagSchema>

export const OtherRegionsBasePlanConfigSchema = Schema.Struct({
  eurPrice: Schema.optionalKey(
    MoneySchema.annotate({
      description: 'Required. Price in EUR to use for any new locations Play may launch in.',
    }),
  ),
  newSubscriberAvailability: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the base plan is available for new subscribers in any new locations Play may launch in. If not specified, this will default to false.',
    }),
  ),
  usdPrice: Schema.optionalKey(
    MoneySchema.annotate({
      description: 'Required. Price in USD to use for any new locations Play may launch in.',
    }),
  ),
}).annotate({ description: 'Pricing information for any new locations Play may launch in.' })

export type OtherRegionsBasePlanConfig = Schema.Schema.Type<typeof OtherRegionsBasePlanConfigSchema>

export const PrepaidBasePlanTypeSchema = Schema.Struct({
  billingPeriodDuration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Subscription period, specified in ISO 8601 format. For a list of acceptable billing periods, refer to the help center.',
    }),
  ),
  timeExtension: Schema.optionalKey(
    Schema.Literals([
      'TIME_EXTENSION_UNSPECIFIED',
      'TIME_EXTENSION_ACTIVE',
      'TIME_EXTENSION_INACTIVE',
    ]).annotate({
      description:
        'Whether users should be able to extend this prepaid base plan in Google Play surfaces. Defaults to TIME_EXTENSION_ACTIVE if not specified.',
    }),
  ),
}).annotate({
  description:
    'Represents a base plan that does not automatically renew at the end of the base plan, and must be manually renewed by the user.',
})

export type PrepaidBasePlanType = Schema.Schema.Type<typeof PrepaidBasePlanTypeSchema>

export const RegionalBasePlanConfigSchema = Schema.Struct({
  newSubscriberAvailability: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the base plan in the specified region is available for new subscribers. Existing subscribers will not have their subscription canceled if this value is set to false. If not specified, this will default to false.',
    }),
  ),
  price: Schema.optionalKey(
    MoneySchema.annotate({
      description:
        'The price of the base plan in the specified region. Must be set if the base plan is available to new subscribers. Must be set in the currency that is linked to the specified region.',
    }),
  ),
  regionCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Region code this configuration applies to, as defined by ISO 3166-2, e.g. "US".',
    }),
  ),
}).annotate({ description: 'Configuration for a base plan specific to a region.' })

export type RegionalBasePlanConfig = Schema.Schema.Type<typeof RegionalBasePlanConfigSchema>

export const BasePlanSchema = Schema.Struct({
  autoRenewingBasePlanType: Schema.optionalKey(
    AutoRenewingBasePlanTypeSchema.annotate({
      description: 'Set when the base plan automatically renews at a regular interval.',
    }),
  ),
  basePlanId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Immutable. The unique identifier of this base plan. Must be unique within the subscription, and conform with RFC-1034. That is, this ID can only contain lower-case letters (a-z), numbers (0-9), and hyphens (-), and be at most 63 characters.',
    }),
  ),
  offerTags: Schema.optionalKey(
    Schema.Array(OfferTagSchema).annotate({
      description:
        'List of up to 20 custom tags specified for this base plan, and returned to the app through the billing library. Subscription offers for this base plan will also receive these offer tags in the billing library.',
    }),
  ),
  otherRegionsConfig: Schema.optionalKey(
    OtherRegionsBasePlanConfigSchema.annotate({
      description:
        'Pricing information for any new locations Play may launch in the future. If omitted, the BasePlan will not be automatically available any new locations Play may launch in the future.',
    }),
  ),
  prepaidBasePlanType: Schema.optionalKey(
    PrepaidBasePlanTypeSchema.annotate({
      description:
        'Set when the base plan does not automatically renew at the end of the billing period.',
    }),
  ),
  regionalConfigs: Schema.optionalKey(
    Schema.Array(RegionalBasePlanConfigSchema).annotate({
      description: 'Region-specific information for this base plan.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'DRAFT', 'ACTIVE', 'INACTIVE']).annotate({
      description:
        "Output only. The state of the base plan, i.e. whether it's active. Draft and inactive base plans can be activated or deleted. Active base plans can be made inactive. Inactive base plans can be canceled. This field cannot be changed by updating the resource. Use the dedicated endpoints instead.",
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A single base plan for a subscription.' })

export type BasePlan = Schema.Schema.Type<typeof BasePlanSchema>

export const BundleSchema = Schema.Struct({
  sha1: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A sha1 hash of the upload payload, encoded as a hex string and matching the output of the sha1sum command.',
    }),
  ),
  sha256: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A sha256 hash of the upload payload, encoded as a hex string and matching the output of the sha256sum command.',
    }),
  ),
  versionCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "The version code of the Android App Bundle, as specified in the Android App Bundle's base module APK manifest file.",
    }),
  ),
}).annotate({ description: 'Information about an app bundle. The resource for BundlesService.' })

export type Bundle = Schema.Schema.Type<typeof BundleSchema>

export const BundlesListResponseSchema = Schema.Struct({
  bundles: Schema.optionalKey(
    Schema.Array(BundleSchema).annotate({ description: 'All app bundles.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The kind of this response ("androidpublisher#bundlesListResponse").',
    }),
  ),
}).annotate({ description: 'Response listing all app bundles.' })

export type BundlesListResponse = Schema.Schema.Type<typeof BundlesListResponseSchema>

export const CancelSurveyResultSchema = Schema.Struct({
  reason: Schema.optionalKey(
    Schema.Literals([
      'CANCEL_SURVEY_REASON_UNSPECIFIED',
      'CANCEL_SURVEY_REASON_NOT_ENOUGH_USAGE',
      'CANCEL_SURVEY_REASON_TECHNICAL_ISSUES',
      'CANCEL_SURVEY_REASON_COST_RELATED',
      'CANCEL_SURVEY_REASON_FOUND_BETTER_APP',
      'CANCEL_SURVEY_REASON_OTHERS',
    ]).annotate({ description: 'The reason the user selected in the cancel survey.' }),
  ),
  reasonUserInput: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Only set for CANCEL_SURVEY_REASON_OTHERS. This is the user's freeform response to the survey.",
    }),
  ),
}).annotate({
  description: 'Result of the cancel survey when the subscription was canceled by the user.',
})

export type CancelSurveyResult = Schema.Schema.Type<typeof CancelSurveyResultSchema>

export const DeveloperInitiatedCancellationSchema = Schema.Struct({}).annotate({
  description: 'Information specific to cancellations initiated by developers.',
})

export type DeveloperInitiatedCancellation = Schema.Schema.Type<
  typeof DeveloperInitiatedCancellationSchema
>

export const ReplacementCancellationSchema = Schema.Struct({}).annotate({
  description: 'Information specific to cancellations caused by subscription replacement.',
})

export type ReplacementCancellation = Schema.Schema.Type<typeof ReplacementCancellationSchema>

export const SystemInitiatedCancellationSchema = Schema.Struct({}).annotate({
  description: 'Information specific to cancellations initiated by Google system.',
})

export type SystemInitiatedCancellation = Schema.Schema.Type<
  typeof SystemInitiatedCancellationSchema
>

export const UserInitiatedCancellationSchema = Schema.Struct({
  cancelSurveyResult: Schema.optionalKey(
    CancelSurveyResultSchema.annotate({
      description:
        'Information provided by the user when they complete the subscription cancellation flow (cancellation reason survey).',
    }),
  ),
  cancelTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time at which the subscription was canceled by the user. The user might still have access to the subscription after this time. Use line_items.expiry_time to determine if a user still has access.',
    }),
  ),
}).annotate({ description: 'Information specific to cancellations initiated by users.' })

export type UserInitiatedCancellation = Schema.Schema.Type<typeof UserInitiatedCancellationSchema>

export const CanceledStateContextSchema = Schema.Struct({
  developerInitiatedCancellation: Schema.optionalKey(
    DeveloperInitiatedCancellationSchema.annotate({
      description: 'Subscription was canceled by the developer.',
    }),
  ),
  replacementCancellation: Schema.optionalKey(
    ReplacementCancellationSchema.annotate({
      description: 'Subscription was replaced by a new subscription.',
    }),
  ),
  systemInitiatedCancellation: Schema.optionalKey(
    SystemInitiatedCancellationSchema.annotate({
      description:
        'Subscription was canceled by the system, for example because of a billing problem.',
    }),
  ),
  userInitiatedCancellation: Schema.optionalKey(
    UserInitiatedCancellationSchema.annotate({ description: 'Subscription was canceled by user.' }),
  ),
}).annotate({ description: 'Information specific to a subscription in canceled state.' })

export type CanceledStateContext = Schema.Schema.Type<typeof CanceledStateContextSchema>

export const TimestampSchema = Schema.Struct({
  nanos: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Non-negative fractions of a second at nanosecond resolution. Must be from 0 to 999,999,999 inclusive.',
    }),
  ),
  seconds: Schema.optionalKey(
    Schema.String.annotate({ description: 'Represents seconds of UTC time since Unix epoch.' }),
  ),
}).annotate({
  description:
    'A Timestamp represents a point in time independent of any time zone or local calendar, encoded as a count of seconds and fractions of seconds at nanosecond resolution. The count is relative to an epoch at UTC midnight on January 1, 1970.',
})

export type Timestamp = Schema.Schema.Type<typeof TimestampSchema>

export const DeveloperCommentSchema = Schema.Struct({
  lastModified: Schema.optionalKey(
    TimestampSchema.annotate({ description: 'The last time at which this comment was updated.' }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'The content of the comment, i.e. reply body.' }),
  ),
}).annotate({ description: 'Developer entry from conversation between user and developer.' })

export type DeveloperComment = Schema.Schema.Type<typeof DeveloperCommentSchema>

export const DeviceMetadataSchema = Schema.Struct({
  cpuMake: Schema.optionalKey(
    Schema.String.annotate({ description: 'Device CPU make, e.g. "Qualcomm"' }),
  ),
  cpuModel: Schema.optionalKey(
    Schema.String.annotate({ description: 'Device CPU model, e.g. "MSM8974"' }),
  ),
  deviceClass: Schema.optionalKey(
    Schema.String.annotate({ description: 'Device class (e.g. tablet)' }),
  ),
  glEsVersion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'OpenGL version' }),
  ),
  manufacturer: Schema.optionalKey(
    Schema.String.annotate({ description: 'Device manufacturer (e.g. Motorola)' }),
  ),
  nativePlatform: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Comma separated list of native platforms (e.g. "arm", "arm7")',
    }),
  ),
  productName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Device model name (e.g. Droid)' }),
  ),
  ramMb: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Device RAM in Megabytes, e.g. "2048"',
    }),
  ),
  screenDensityDpi: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Screen density in DPI' }),
  ),
  screenHeightPx: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Screen height in pixels' }),
  ),
  screenWidthPx: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Screen width in pixels' }),
  ),
}).annotate({ description: "Characteristics of the user's device." })

export type DeviceMetadata = Schema.Schema.Type<typeof DeviceMetadataSchema>

export const UserCommentSchema = Schema.Struct({
  androidOsVersion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Integer Android SDK version of the user's device at the time the review was written, e.g. 23 is Marshmallow. May be absent.",
    }),
  ),
  appVersionCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Integer version code of the app as installed at the time the review was written. May be absent.',
    }),
  ),
  appVersionName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'String version name of the app as installed at the time the review was written. May be absent.',
    }),
  ),
  device: Schema.optionalKey(
    Schema.String.annotate({
      description: "Codename for the reviewer's device, e.g. klte, flounder. May be absent.",
    }),
  ),
  deviceMetadata: Schema.optionalKey(
    DeviceMetadataSchema.annotate({
      description: "Information about the characteristics of the user's device.",
    }),
  ),
  lastModified: Schema.optionalKey(
    TimestampSchema.annotate({ description: 'The last time at which this comment was updated.' }),
  ),
  originalText: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Untranslated text of the review, where the review was translated. If the review was not translated this is left blank.',
    }),
  ),
  reviewerLanguage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Language code for the reviewer. This is taken from the device settings so is not guaranteed to match the language the review is written in. May be absent.',
    }),
  ),
  starRating: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The star rating associated with the review, from 1 to 5.',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The content of the comment, i.e. review body. In some cases users have been able to write a review with separate title and body; in those cases the title and body are concatenated and separated by a tab character.',
    }),
  ),
  thumbsDownCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of users who have given this review a thumbs down.',
    }),
  ),
  thumbsUpCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of users who have given this review a thumbs up.',
    }),
  ),
}).annotate({ description: 'User entry from conversation between user and developer.' })

export type UserComment = Schema.Schema.Type<typeof UserCommentSchema>

export const CommentSchema = Schema.Struct({
  developerComment: Schema.optionalKey(
    DeveloperCommentSchema.annotate({ description: 'A comment from a developer.' }),
  ),
  userComment: Schema.optionalKey(
    UserCommentSchema.annotate({ description: 'A comment from a user.' }),
  ),
}).annotate({ description: 'An entry of conversation between user and developer.' })

export type Comment = Schema.Schema.Type<typeof CommentSchema>

export const ConvertRegionPricesRequestSchema = Schema.Struct({
  price: Schema.optionalKey(
    MoneySchema.annotate({
      description: 'The intital price to convert other regions from. Tax exclusive.',
    }),
  ),
}).annotate({ description: 'Request message for ConvertRegionPrices.' })

export type ConvertRegionPricesRequest = Schema.Schema.Type<typeof ConvertRegionPricesRequestSchema>

export const ConvertedOtherRegionsPriceSchema = Schema.Struct({
  eurPrice: Schema.optionalKey(
    MoneySchema.annotate({
      description: 'Price in EUR to use for the "Other regions" location exclusive of taxes.',
    }),
  ),
  usdPrice: Schema.optionalKey(
    MoneySchema.annotate({
      description: 'Price in USD to use for the "Other regions" location exclusive of taxes.',
    }),
  ),
}).annotate({ description: 'Converted other regions prices.' })

export type ConvertedOtherRegionsPrice = Schema.Schema.Type<typeof ConvertedOtherRegionsPriceSchema>

export const ConvertedRegionPriceSchema = Schema.Struct({
  price: Schema.optionalKey(
    MoneySchema.annotate({ description: 'The converted price tax inclusive.' }),
  ),
  regionCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The region code of the region.' }),
  ),
  taxAmount: Schema.optionalKey(
    MoneySchema.annotate({ description: 'The tax amount of the converted price.' }),
  ),
}).annotate({ description: 'A converted region price.' })

export type ConvertedRegionPrice = Schema.Schema.Type<typeof ConvertedRegionPriceSchema>

export const ConvertRegionPricesResponseSchema = Schema.Struct({
  convertedOtherRegionsPrice: Schema.optionalKey(
    ConvertedOtherRegionsPriceSchema.annotate({
      description:
        "Converted other regions prices in USD and EUR, to use for countries where Play doesn't support a country's local currency.",
    }),
  ),
  convertedRegionPrices: Schema.optionalKey(
    Schema.Record(Schema.String, ConvertedRegionPriceSchema).annotate({
      description: 'Map from region code to converted region price.',
    }),
  ),
}).annotate({ description: 'Response message for ConvertRegionPrices.' })

export type ConvertRegionPricesResponse = Schema.Schema.Type<
  typeof ConvertRegionPricesResponseSchema
>

export const CountryTargetingSchema = Schema.Struct({
  countries: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Countries to target, specified as two letter [CLDR codes](https://unicode.org/cldr/charts/latest/supplemental/territory_containment_un_m_49.html).',
    }),
  ),
  includeRestOfWorld: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Include "rest of world" as well as explicitly targeted countries.',
    }),
  ),
}).annotate({ description: 'Country targeting specification.' })

export type CountryTargeting = Schema.Schema.Type<typeof CountryTargetingSchema>

export const DeactivateBasePlanRequestSchema = Schema.Struct({}).annotate({
  description: 'Request message for DeactivateBasePlan.',
})

export type DeactivateBasePlanRequest = Schema.Schema.Type<typeof DeactivateBasePlanRequestSchema>

export const DeactivateSubscriptionOfferRequestSchema = Schema.Struct({}).annotate({
  description: 'Request message for DeactivateSubscriptionOffer.',
})

export type DeactivateSubscriptionOfferRequest = Schema.Schema.Type<
  typeof DeactivateSubscriptionOfferRequestSchema
>

export const DeobfuscationFileSchema = Schema.Struct({
  symbolType: Schema.optionalKey(
    Schema.Literals(['deobfuscationFileTypeUnspecified', 'proguard', 'nativeCode']).annotate({
      description: 'The type of the deobfuscation file.',
    }),
  ),
}).annotate({ description: 'Represents a deobfuscation file.' })

export type DeobfuscationFile = Schema.Schema.Type<typeof DeobfuscationFileSchema>

export const DeobfuscationFilesUploadResponseSchema = Schema.Struct({
  deobfuscationFile: Schema.optionalKey(
    DeobfuscationFileSchema.annotate({
      description: 'The uploaded Deobfuscation File configuration.',
    }),
  ),
}).annotate({ description: 'Responses for the upload.' })

export type DeobfuscationFilesUploadResponse = Schema.Schema.Type<
  typeof DeobfuscationFilesUploadResponseSchema
>

export const DeviceRamSchema = Schema.Struct({
  maxBytes: Schema.optionalKey(
    Schema.String.annotate({ description: 'Maximum RAM in bytes (bound excluded).' }),
  ),
  minBytes: Schema.optionalKey(
    Schema.String.annotate({ description: 'Minimum RAM in bytes (bound included).' }),
  ),
}).annotate({ description: "Conditions about a device's RAM capabilities." })

export type DeviceRam = Schema.Schema.Type<typeof DeviceRamSchema>

export const DeviceIdSchema = Schema.Struct({
  buildBrand: Schema.optionalKey(Schema.String.annotate({ description: 'Value of Build.BRAND.' })),
  buildDevice: Schema.optionalKey(
    Schema.String.annotate({ description: 'Value of Build.DEVICE.' }),
  ),
}).annotate({ description: 'Identifier of a device.' })

export type DeviceId = Schema.Schema.Type<typeof DeviceIdSchema>

export const SystemFeatureSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the feature.' })),
}).annotate({ description: 'Representation of a system feature.' })

export type SystemFeature = Schema.Schema.Type<typeof SystemFeatureSchema>

export const DeviceSelectorSchema = Schema.Struct({
  deviceRam: Schema.optionalKey(
    DeviceRamSchema.annotate({ description: "Conditions on the device's RAM." }),
  ),
  excludedDeviceIds: Schema.optionalKey(
    Schema.Array(DeviceIdSchema).annotate({
      description:
        'Device models excluded by this selector, even if they match all other conditions.',
    }),
  ),
  forbiddenSystemFeatures: Schema.optionalKey(
    Schema.Array(SystemFeatureSchema).annotate({
      description:
        'A device that has any of these system features is excluded by this selector, even if it matches all other conditions.',
    }),
  ),
  includedDeviceIds: Schema.optionalKey(
    Schema.Array(DeviceIdSchema).annotate({
      description: 'Device models included by this selector.',
    }),
  ),
  requiredSystemFeatures: Schema.optionalKey(
    Schema.Array(SystemFeatureSchema).annotate({
      description:
        'A device needs to have all these system features to be included by the selector.',
    }),
  ),
}).annotate({
  description:
    "Selector for a device group. A selector consists of a set of conditions on the device that should all match (logical AND) to determine a device group eligibility. For instance, if a selector specifies RAM conditions, device model inclusion and device model exclusion, a device is considered to match if: device matches RAM conditions AND device matches one of the included device models AND device doesn't match excluded device models",
})

export type DeviceSelector = Schema.Schema.Type<typeof DeviceSelectorSchema>

export const DeviceGroupSchema = Schema.Struct({
  deviceSelectors: Schema.optionalKey(
    Schema.Array(DeviceSelectorSchema).annotate({
      description:
        'Device selectors for this group. A device matching any of the selectors is included in this group.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the group.' })),
}).annotate({
  description:
    'A group of devices. A group is defined by a set of device selectors. A device belongs to the group if it matches any selector (logical OR).',
})

export type DeviceGroup = Schema.Schema.Type<typeof DeviceGroupSchema>

export const DeviceSpecSchema = Schema.Struct({
  screenDensity: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({ description: 'Screen dpi.' }),
  ),
  supportedAbis: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Supported ABI architectures in the order of preference. The values should be the string as reported by the platform, e.g. "armeabi-v7a", "x86_64".',
    }),
  ),
  supportedLocales: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'All installed locales represented as BCP-47 strings, e.g. "en-US".',
    }),
  ),
}).annotate({ description: 'The device spec used to generate a system APK.' })

export type DeviceSpec = Schema.Schema.Type<typeof DeviceSpecSchema>

export const DeviceTierSchema = Schema.Struct({
  deviceGroupNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Groups of devices included in this tier. These groups must be defined explicitly under device_groups in this configuration.',
    }),
  ),
  level: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "The priority level of the tier. Tiers are evaluated in descending order of level: the highest level tier has the highest priority. The highest tier matching a given device is selected for that device. You should use a contiguous range of levels for your tiers in a tier set; tier levels in a tier set must be unique. For instance, if your tier set has 4 tiers (including the global fallback), you should define tiers 1, 2 and 3 in this configuration. Note: tier 0 is implicitly defined as a global fallback and selected for devices that don't match any of the tiers explicitly defined here. You mustn't define level 0 explicitly in this configuration.",
    }),
  ),
}).annotate({
  description:
    'A single device tier. Devices matching any of the device groups in device_group_names are considered to match the tier.',
})

export type DeviceTier = Schema.Schema.Type<typeof DeviceTierSchema>

export const DeviceTierSetSchema = Schema.Struct({
  deviceTiers: Schema.optionalKey(
    Schema.Array(DeviceTierSchema).annotate({ description: 'Device tiers belonging to the set.' }),
  ),
}).annotate({
  description:
    'A set of device tiers. A tier set determines what variation of app content gets served to a specific device, for device-targeted content. You should assign a priority level to each tier, which determines the ordering by which they are evaluated by Play. See the documentation of DeviceTier.level for more details.',
})

export type DeviceTierSet = Schema.Schema.Type<typeof DeviceTierSetSchema>

export const UserCountrySetSchema = Schema.Struct({
  countryCodes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of country codes representing countries. A Country code is represented in ISO 3166 alpha-2 format. For Example:- "IT" for Italy, "GE" for Georgia.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Country set name.' })),
}).annotate({
  description:
    'A set of user countries. A country set determines what variation of app content gets served to a specific location.',
})

export type UserCountrySet = Schema.Schema.Type<typeof UserCountrySetSchema>

export const DeviceTierConfigSchema = Schema.Struct({
  deviceGroups: Schema.optionalKey(
    Schema.Array(DeviceGroupSchema).annotate({
      description: 'Definition of device groups for the app.',
    }),
  ),
  deviceTierConfigId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The device tier config ID.',
      readOnly: true,
    }),
  ),
  deviceTierSet: Schema.optionalKey(
    DeviceTierSetSchema.annotate({
      description: 'Definition of the set of device tiers for the app.',
    }),
  ),
  userCountrySets: Schema.optionalKey(
    Schema.Array(UserCountrySetSchema).annotate({
      description: 'Definition of user country sets for the app.',
    }),
  ),
}).annotate({
  description: 'Configuration describing device targeting criteria for the content of an app.',
})

export type DeviceTierConfig = Schema.Schema.Type<typeof DeviceTierConfigSchema>

export const ExpansionFileSchema = Schema.Struct({
  fileSize: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "If set, this field indicates that this APK has an expansion file uploaded to it: this APK does not reference another APK's expansion file. The field's value is the size of the uploaded expansion file in bytes.",
    }),
  ),
  referencesVersion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "If set, this APK's expansion file references another APK's expansion file. The file_size field will not be set.",
    }),
  ),
}).annotate({ description: 'An expansion file. The resource for ExpansionFilesService.' })

export type ExpansionFile = Schema.Schema.Type<typeof ExpansionFileSchema>

export const ExpansionFilesUploadResponseSchema = Schema.Struct({
  expansionFile: Schema.optionalKey(
    ExpansionFileSchema.annotate({ description: 'The uploaded expansion file configuration.' }),
  ),
}).annotate({ description: 'Response for uploading an expansion file.' })

export type ExpansionFilesUploadResponse = Schema.Schema.Type<
  typeof ExpansionFilesUploadResponseSchema
>

export const ExternalAccountIdentifiersSchema = Schema.Struct({
  externalAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'User account identifier in the third-party service. Only present if account linking happened as part of the subscription purchase flow.',
    }),
  ),
  obfuscatedExternalAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An obfuscated version of the id that is uniquely associated with the user's account in your app. Present for the following purchases: * If account linking happened as part of the subscription purchase flow. * It was specified using https://developer.android.com/reference/com/android/billingclient/api/BillingFlowParams.Builder#setobfuscatedaccountid when the purchase was made.",
    }),
  ),
  obfuscatedExternalProfileId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An obfuscated version of the id that is uniquely associated with the user's profile in your app. Only present if specified using https://developer.android.com/reference/com/android/billingclient/api/BillingFlowParams.Builder#setobfuscatedprofileid when the purchase was made.",
    }),
  ),
}).annotate({ description: 'User account identifier in the third-party service.' })

export type ExternalAccountIdentifiers = Schema.Schema.Type<typeof ExternalAccountIdentifiersSchema>

export const ExternalSubscriptionSchema = Schema.Struct({
  subscriptionType: Schema.optionalKey(
    Schema.Literals(['SUBSCRIPTION_TYPE_UNSPECIFIED', 'RECURRING', 'PREPAID']).annotate({
      description: 'Required. The type of the external subscription.',
    }),
  ),
}).annotate({ description: 'Details of an external subscription.' })

export type ExternalSubscription = Schema.Schema.Type<typeof ExternalSubscriptionSchema>

export const PriceSchema = Schema.Struct({
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '3 letter Currency code, as defined by ISO 4217. See java/com/google/common/money/CurrencyCode.java',
    }),
  ),
  priceMicros: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price in 1/million of the currency base unit, represented as a string.',
    }),
  ),
}).annotate({ description: 'Definition of a price, i.e. currency and units.' })

export type Price = Schema.Schema.Type<typeof PriceSchema>

export const OneTimeExternalTransactionSchema = Schema.Struct({
  externalTransactionToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Input only. Provided during the call to Create. Retrieved from the client when the alternative billing flow is launched.',
    }),
  ),
}).annotate({ description: 'Represents a one-time transaction.' })

export type OneTimeExternalTransaction = Schema.Schema.Type<typeof OneTimeExternalTransactionSchema>

export const RecurringExternalTransactionSchema = Schema.Struct({
  externalSubscription: Schema.optionalKey(
    ExternalSubscriptionSchema.annotate({ description: 'Details of an external subscription.' }),
  ),
  externalTransactionToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Input only. Provided during the call to Create. Retrieved from the client when the alternative billing flow is launched. Required only for the initial purchase.',
    }),
  ),
  initialExternalTransactionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The external transaction id of the first transaction of this recurring series of transactions. For example, for a subscription this would be the transaction id of the first payment. Required when creating recurring external transactions.',
    }),
  ),
}).annotate({
  description:
    'Represents a transaction that is part of a recurring series of payments. This can be a subscription or a one-time product with multiple payments (such as preorder).',
})

export type RecurringExternalTransaction = Schema.Schema.Type<
  typeof RecurringExternalTransactionSchema
>

export const ExternalTransactionTestPurchaseSchema = Schema.Struct({}).annotate({
  description:
    'Represents a transaction performed using a test account. These transactions will not be charged by Google.',
})

export type ExternalTransactionTestPurchase = Schema.Schema.Type<
  typeof ExternalTransactionTestPurchaseSchema
>

export const ExternalTransactionAddressSchema = Schema.Struct({
  regionCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Two letter region code based on ISO-3166-1 Alpha-2 (UN region codes).',
    }),
  ),
}).annotate({ description: "User's address for the external transaction." })

export type ExternalTransactionAddress = Schema.Schema.Type<typeof ExternalTransactionAddressSchema>

export const ExternalTransactionSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time when this transaction was created. This is the time when Google was notified of the transaction.',
      readOnly: true,
    }),
  ),
  currentPreTaxAmount: Schema.optionalKey(
    PriceSchema.annotate({
      description:
        'Output only. The current transaction amount before tax. This represents the current pre-tax amount including any refunds that may have been applied to this transaction.',
      readOnly: true,
    }),
  ),
  currentTaxAmount: Schema.optionalKey(
    PriceSchema.annotate({
      description:
        'Output only. The current tax amount. This represents the current tax amount including any refunds that may have been applied to this transaction.',
      readOnly: true,
    }),
  ),
  externalTransactionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The id of this transaction. All transaction ids under the same package name must be unique. Set when creating the external transaction.',
      readOnly: true,
    }),
  ),
  oneTimeTransaction: Schema.optionalKey(
    OneTimeExternalTransactionSchema.annotate({
      description: 'This is a one-time transaction and not part of a subscription.',
    }),
  ),
  originalPreTaxAmount: Schema.optionalKey(
    PriceSchema.annotate({
      description:
        'Required. The original transaction amount before taxes. This represents the pre-tax amount originally notified to Google before any refunds were applied.',
    }),
  ),
  originalTaxAmount: Schema.optionalKey(
    PriceSchema.annotate({
      description:
        'Required. The original tax amount. This represents the tax amount originally notified to Google before any refunds were applied.',
    }),
  ),
  packageName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The resource name of the external transaction. The package name of the application the inapp products were sold (for example, 'com.some.app').",
      readOnly: true,
    }),
  ),
  recurringTransaction: Schema.optionalKey(
    RecurringExternalTransactionSchema.annotate({
      description: 'This transaction is part of a recurring series of transactions.',
    }),
  ),
  testPurchase: Schema.optionalKey(
    ExternalTransactionTestPurchaseSchema.annotate({
      description:
        'Output only. If set, this transaction was a test purchase. Google will not charge for a test transaction.',
      readOnly: true,
    }),
  ),
  transactionState: Schema.optionalKey(
    Schema.Literals([
      'TRANSACTION_STATE_UNSPECIFIED',
      'TRANSACTION_REPORTED',
      'TRANSACTION_CANCELED',
    ]).annotate({
      description: 'Output only. The current state of the transaction.',
      readOnly: true,
    }),
  ),
  transactionTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The time when the transaction was completed.',
    }),
  ),
  userTaxAddress: Schema.optionalKey(
    ExternalTransactionAddressSchema.annotate({
      description: 'Required. User address for tax computation.',
    }),
  ),
}).annotate({ description: 'The details of an external transaction.' })

export type ExternalTransaction = Schema.Schema.Type<typeof ExternalTransactionSchema>

export const FullRefundSchema = Schema.Struct({}).annotate({
  description: 'A full refund of the remaining amount of a transaction.',
})

export type FullRefund = Schema.Schema.Type<typeof FullRefundSchema>

export const GeneratedAssetPackSliceSchema = Schema.Struct({
  downloadId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Download ID, which uniquely identifies the APK to download. Should be supplied to `generatedapks.download` method.',
    }),
  ),
  moduleName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the module that this asset slice belongs to.' }),
  ),
  sliceId: Schema.optionalKey(Schema.String.annotate({ description: 'Asset slice ID.' })),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Asset module version.' })),
}).annotate({ description: 'Download metadata for an asset pack slice.' })

export type GeneratedAssetPackSlice = Schema.Schema.Type<typeof GeneratedAssetPackSliceSchema>

export const GeneratedSplitApkSchema = Schema.Struct({
  downloadId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Download ID, which uniquely identifies the APK to download. Should be supplied to `generatedapks.download` method.',
    }),
  ),
  moduleName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the module that this APK belongs to.' }),
  ),
  splitId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Split ID. Empty for the main split of the base module.',
    }),
  ),
  variantId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'ID of the generated variant.' }),
  ),
}).annotate({ description: 'Download metadata for a split APK.' })

export type GeneratedSplitApk = Schema.Schema.Type<typeof GeneratedSplitApkSchema>

export const GeneratedStandaloneApkSchema = Schema.Struct({
  downloadId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Download ID, which uniquely identifies the APK to download. Should be supplied to `generatedapks.download` method.',
    }),
  ),
  variantId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'ID of the generated variant.' }),
  ),
}).annotate({ description: 'Download metadata for a standalone APK.' })

export type GeneratedStandaloneApk = Schema.Schema.Type<typeof GeneratedStandaloneApkSchema>

export const GeneratedUniversalApkSchema = Schema.Struct({
  downloadId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Download ID, which uniquely identifies the APK to download. Should be supplied to `generatedapks.download` method.',
    }),
  ),
}).annotate({ description: 'Download metadata for a universal APK.' })

export type GeneratedUniversalApk = Schema.Schema.Type<typeof GeneratedUniversalApkSchema>

export const GeneratedApksPerSigningKeySchema = Schema.Struct({
  certificateSha256Hash: Schema.optionalKey(
    Schema.String.annotate({
      description: 'SHA256 hash of the APK signing public key certificate.',
    }),
  ),
  generatedAssetPackSlices: Schema.optionalKey(
    Schema.Array(GeneratedAssetPackSliceSchema).annotate({
      description:
        'List of asset pack slices which will be served for this app bundle, signed with a key corresponding to certificate_sha256_hash.',
    }),
  ),
  generatedSplitApks: Schema.optionalKey(
    Schema.Array(GeneratedSplitApkSchema).annotate({
      description:
        'List of generated split APKs, signed with a key corresponding to certificate_sha256_hash.',
    }),
  ),
  generatedStandaloneApks: Schema.optionalKey(
    Schema.Array(GeneratedStandaloneApkSchema).annotate({
      description:
        'List of generated standalone APKs, signed with a key corresponding to certificate_sha256_hash.',
    }),
  ),
  generatedUniversalApk: Schema.optionalKey(
    GeneratedUniversalApkSchema.annotate({
      description:
        'Generated universal APK, signed with a key corresponding to certificate_sha256_hash. This field is not set if no universal APK was generated for this signing key.',
    }),
  ),
}).annotate({
  description:
    'Download metadata for split, standalone and universal APKs, as well as asset pack slices, signed with a given key.',
})

export type GeneratedApksPerSigningKey = Schema.Schema.Type<typeof GeneratedApksPerSigningKeySchema>

export const GeneratedApksListResponseSchema = Schema.Struct({
  generatedApks: Schema.optionalKey(
    Schema.Array(GeneratedApksPerSigningKeySchema).annotate({
      description: 'All generated APKs, grouped by the APK signing key.',
    }),
  ),
}).annotate({ description: 'Response to list generated APKs.' })

export type GeneratedApksListResponse = Schema.Schema.Type<typeof GeneratedApksListResponseSchema>

export const GrantSchema = Schema.Struct({
  appLevelPermissions: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
      ]),
    ).annotate({ description: 'The permissions granted to the user for this app.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Resource name for this grant, following the pattern "developers/{developer}/users/{email}/grants/{package_name}". If this grant is for a draft app, the app ID will be used in this resource name instead of the package name.',
    }),
  ),
  packageName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Immutable. The package name of the app. This will be empty for draft apps.',
    }),
  ),
}).annotate({ description: 'An access grant resource.' })

export type Grant = Schema.Schema.Type<typeof GrantSchema>

export const ImageSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'A unique id representing this image.' }),
  ),
  sha1: Schema.optionalKey(Schema.String.annotate({ description: 'A sha1 hash of the image.' })),
  sha256: Schema.optionalKey(
    Schema.String.annotate({ description: 'A sha256 hash of the image.' }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'A URL that will serve a preview of the image.' }),
  ),
}).annotate({ description: 'An uploaded image. The resource for ImagesService.' })

export type Image = Schema.Schema.Type<typeof ImageSchema>

export const ImagesDeleteAllResponseSchema = Schema.Struct({
  deleted: Schema.optionalKey(
    Schema.Array(ImageSchema).annotate({ description: 'The deleted images.' }),
  ),
}).annotate({ description: 'Response for deleting all images.' })

export type ImagesDeleteAllResponse = Schema.Schema.Type<typeof ImagesDeleteAllResponseSchema>

export const ImagesListResponseSchema = Schema.Struct({
  images: Schema.optionalKey(
    Schema.Array(ImageSchema).annotate({ description: 'All listed Images.' }),
  ),
}).annotate({ description: 'Response listing all images.' })

export type ImagesListResponse = Schema.Schema.Type<typeof ImagesListResponseSchema>

export const ImagesUploadResponseSchema = Schema.Struct({
  image: Schema.optionalKey(ImageSchema.annotate({ description: 'The uploaded image.' })),
}).annotate({ description: 'Response for uploading an image.' })

export type ImagesUploadResponse = Schema.Schema.Type<typeof ImagesUploadResponseSchema>

export const InAppProductListingSchema = Schema.Struct({
  benefits: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Localized entitlement benefits for a subscription.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description for the store listing.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title for the store listing.' }),
  ),
}).annotate({ description: 'Store listing of a single in-app product.' })

export type InAppProductListing = Schema.Schema.Type<typeof InAppProductListingSchema>

export const RegionalTaxRateInfoSchema = Schema.Struct({
  eligibleForStreamingServiceTaxRate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'You must tell us if your app contains streaming products to correctly charge US state and local sales tax. Field only supported in United States.',
    }),
  ),
  streamingTaxType: Schema.optionalKey(
    Schema.Literals([
      'STREAMING_TAX_TYPE_UNSPECIFIED',
      'STREAMING_TAX_TYPE_TELCO_VIDEO_RENTAL',
      'STREAMING_TAX_TYPE_TELCO_VIDEO_SALES',
      'STREAMING_TAX_TYPE_TELCO_VIDEO_MULTI_CHANNEL',
      'STREAMING_TAX_TYPE_TELCO_AUDIO_RENTAL',
      'STREAMING_TAX_TYPE_TELCO_AUDIO_SALES',
      'STREAMING_TAX_TYPE_TELCO_AUDIO_MULTI_CHANNEL',
    ]).annotate({
      description:
        'To collect communications or amusement taxes in the United States, choose the appropriate tax category. [Learn more](https://support.google.com/googleplay/android-developer/answer/10463498#streaming_tax).',
    }),
  ),
  taxTier: Schema.optionalKey(
    Schema.Literals([
      'TAX_TIER_UNSPECIFIED',
      'TAX_TIER_BOOKS_1',
      'TAX_TIER_NEWS_1',
      'TAX_TIER_NEWS_2',
      'TAX_TIER_MUSIC_OR_AUDIO_1',
      'TAX_TIER_LIVE_OR_BROADCAST_1',
    ]).annotate({
      description:
        'Tax tier to specify reduced tax rate. Developers who sell digital news, magazines, newspapers, books, or audiobooks in various regions may be eligible for reduced tax rates. [Learn more](https://support.google.com/googleplay/android-developer/answer/10463498).',
    }),
  ),
}).annotate({ description: 'Specified details about taxation in a given geographical region.' })

export type RegionalTaxRateInfo = Schema.Schema.Type<typeof RegionalTaxRateInfoSchema>

export const ManagedProductTaxAndComplianceSettingsSchema = Schema.Struct({
  eeaWithdrawalRightType: Schema.optionalKey(
    Schema.Literals([
      'WITHDRAWAL_RIGHT_TYPE_UNSPECIFIED',
      'WITHDRAWAL_RIGHT_DIGITAL_CONTENT',
      'WITHDRAWAL_RIGHT_SERVICE',
    ]).annotate({
      description:
        'Digital content or service classification for products distributed to users in the European Economic Area (EEA). The withdrawal regime under EEA consumer laws depends on this classification. Refer to the [Help Center article](https://support.google.com/googleplay/android-developer/answer/10463498) for more information.',
    }),
  ),
  taxRateInfoByRegionCode: Schema.optionalKey(
    Schema.Record(Schema.String, RegionalTaxRateInfoSchema).annotate({
      description:
        'A mapping from region code to tax rate details. The keys are region codes as defined by Unicode\'s "CLDR".',
    }),
  ),
}).annotate({ description: 'Details about taxation and legal compliance for managed products.' })

export type ManagedProductTaxAndComplianceSettings = Schema.Schema.Type<
  typeof ManagedProductTaxAndComplianceSettingsSchema
>

export const SubscriptionTaxAndComplianceSettingsSchema = Schema.Struct({
  eeaWithdrawalRightType: Schema.optionalKey(
    Schema.Literals([
      'WITHDRAWAL_RIGHT_TYPE_UNSPECIFIED',
      'WITHDRAWAL_RIGHT_DIGITAL_CONTENT',
      'WITHDRAWAL_RIGHT_SERVICE',
    ]).annotate({
      description:
        'Digital content or service classification for products distributed to users in the European Economic Area (EEA). The withdrawal regime under EEA consumer laws depends on this classification. Refer to the [Help Center article](https://support.google.com/googleplay/android-developer/answer/10463498) for more information.',
    }),
  ),
  taxRateInfoByRegionCode: Schema.optionalKey(
    Schema.Record(Schema.String, RegionalTaxRateInfoSchema).annotate({
      description:
        'A mapping from region code to tax rate details. The keys are region codes as defined by Unicode\'s "CLDR".',
    }),
  ),
}).annotate({
  description:
    'Details about taxation, Google Play policy and legal compliance for subscription products.',
})

export type SubscriptionTaxAndComplianceSettings = Schema.Schema.Type<
  typeof SubscriptionTaxAndComplianceSettingsSchema
>

export const InAppProductSchema = Schema.Struct({
  defaultLanguage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Default language of the localized data, as defined by BCP-47. e.g. "en-US".',
    }),
  ),
  defaultPrice: Schema.optionalKey(
    PriceSchema.annotate({
      description:
        "Default price. Cannot be zero, as in-app products are never free. Always in the developer's Checkout merchant currency.",
    }),
  ),
  gracePeriod: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Grace period of the subscription, specified in ISO 8601 format. Allows developers to give their subscribers a grace period when the payment for the new recurrence period is declined. Acceptable values are P0D (zero days), P3D (three days), P7D (seven days), P14D (14 days), and P30D (30 days).',
    }),
  ),
  listings: Schema.optionalKey(
    Schema.Record(Schema.String, InAppProductListingSchema).annotate({
      description:
        'List of localized title and description data. Map key is the language of the localized data, as defined by BCP-47, e.g. "en-US".',
    }),
  ),
  managedProductTaxesAndComplianceSettings: Schema.optionalKey(
    ManagedProductTaxAndComplianceSettingsSchema.annotate({
      description: 'Details about taxes and legal compliance. Only applicable to managed products.',
    }),
  ),
  packageName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Package name of the parent app.' }),
  ),
  prices: Schema.optionalKey(
    Schema.Record(Schema.String, PriceSchema).annotate({
      description:
        'Prices per buyer region. None of these can be zero, as in-app products are never free. Map key is region code, as defined by ISO 3166-2.',
    }),
  ),
  purchaseType: Schema.optionalKey(
    Schema.Literals(['purchaseTypeUnspecified', 'managedUser', 'subscription']).annotate({
      description: 'The type of the product, e.g. a recurring subscription.',
    }),
  ),
  sku: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Stock-keeping-unit (SKU) of the product, unique within an app.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['statusUnspecified', 'active', 'inactive']).annotate({
      description: "The status of the product, e.g. whether it's active.",
    }),
  ),
  subscriptionPeriod: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Subscription period, specified in ISO 8601 format. Acceptable values are P1W (one week), P1M (one month), P3M (three months), P6M (six months), and P1Y (one year).',
    }),
  ),
  subscriptionTaxesAndComplianceSettings: Schema.optionalKey(
    SubscriptionTaxAndComplianceSettingsSchema.annotate({
      description:
        'Details about taxes and legal compliance. Only applicable to subscription products.',
    }),
  ),
  trialPeriod: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trial period, specified in ISO 8601 format. Acceptable values are anything between P7D (seven days) and P999D (999 days).',
    }),
  ),
}).annotate({ description: 'An in-app product. The resource for InappproductsService.' })

export type InAppProduct = Schema.Schema.Type<typeof InAppProductSchema>

export const PageInfoSchema = Schema.Struct({
  resultPerPage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Maximum number of results returned in one page. ! The number of results included in the API response.',
    }),
  ),
  startIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Index of the first result returned in the current page.',
    }),
  ),
  totalResults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Total number of results available on the backend ! The total number of results in the result set.',
    }),
  ),
}).annotate({
  description:
    'Information about the current page. List operations that supports paging return only one "page" of results. This protocol buffer message describes the page that has been returned.',
})

export type PageInfo = Schema.Schema.Type<typeof PageInfoSchema>

export const TokenPaginationSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Tokens to pass to the standard list field 'page_token'. Whenever available, tokens are preferred over manipulating start_index.",
    }),
  ),
  previousPageToken: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'Pagination information returned by a List operation when token pagination is enabled. List operations that supports paging return only one "page" of results. This protocol buffer message describes the page that has been returned. When using token pagination, clients should use the next/previous token to get another page of the result. The presence or absence of next/previous token indicates whether a next/previous page is available and provides a mean of accessing this page. ListRequest.page_token should be set to either next_page_token or previous_page_token to access another page.',
})

export type TokenPagination = Schema.Schema.Type<typeof TokenPaginationSchema>

export const InappproductsListResponseSchema = Schema.Struct({
  inappproduct: Schema.optionalKey(
    Schema.Array(InAppProductSchema).annotate({ description: 'All in-app products.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The kind of this response ("androidpublisher#inappproductsListResponse").',
    }),
  ),
  pageInfo: Schema.optionalKey(PageInfoSchema.annotate({ description: 'Deprecated and unset.' })),
  tokenPagination: Schema.optionalKey(
    TokenPaginationSchema.annotate({
      description: 'Pagination token, to handle a number of products that is over one page.',
    }),
  ),
}).annotate({ description: 'Response listing all in-app products.' })

export type InappproductsListResponse = Schema.Schema.Type<typeof InappproductsListResponseSchema>

export const InternalAppSharingArtifactSchema = Schema.Struct({
  certificateFingerprint: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The sha256 fingerprint of the certificate used to sign the generated artifact.',
    }),
  ),
  downloadUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The download URL generated for the uploaded artifact. Users that are authorized to download can follow the link to the Play Store app to install it.',
    }),
  ),
  sha256: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The sha256 hash of the artifact represented as a lowercase hexadecimal number, matching the output of the sha256sum command.',
    }),
  ),
}).annotate({
  description:
    'An artifact resource which gets created when uploading an APK or Android App Bundle through internal app sharing.',
})

export type InternalAppSharingArtifact = Schema.Schema.Type<typeof InternalAppSharingArtifactSchema>

export const IntroductoryPriceInfoSchema = Schema.Struct({
  introductoryPriceAmountMicros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Introductory price of the subscription, not including tax. The currency is the same as price_currency_code. Price is expressed in micro-units, where 1,000,000 micro-units represents one unit of the currency. For example, if the subscription price is €1.99, price_amount_micros is 1990000.',
    }),
  ),
  introductoryPriceCurrencyCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ISO 4217 currency code for the introductory subscription price. For example, if the price is specified in British pounds sterling, price_currency_code is "GBP".',
    }),
  ),
  introductoryPriceCycles: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of billing period to offer introductory pricing.',
    }),
  ),
  introductoryPricePeriod: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Introductory price period, specified in ISO 8601 format. Common values are (but not limited to) "P1W" (one week), "P1M" (one month), "P3M" (three months), "P6M" (six months), and "P1Y" (one year).',
    }),
  ),
}).annotate({ description: 'Contains the introductory price information for a subscription.' })

export type IntroductoryPriceInfo = Schema.Schema.Type<typeof IntroductoryPriceInfoSchema>

export const ListDeviceTierConfigsResponseSchema = Schema.Struct({
  deviceTierConfigs: Schema.optionalKey(
    Schema.Array(DeviceTierConfigSchema).annotate({
      description: 'Device tier configs created by the developer.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
}).annotate({ description: 'Response listing existing device tier configs.' })

export type ListDeviceTierConfigsResponse = Schema.Schema.Type<
  typeof ListDeviceTierConfigsResponseSchema
>

export const OtherRegionsSubscriptionOfferConfigSchema = Schema.Struct({
  otherRegionsNewSubscriberAvailability: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the subscription offer in any new locations Play may launch in the future. If not specified, this will default to false.',
    }),
  ),
}).annotate({
  description:
    'Configuration for any new locations Play may launch in specified on a subscription offer.',
})

export type OtherRegionsSubscriptionOfferConfig = Schema.Schema.Type<
  typeof OtherRegionsSubscriptionOfferConfigSchema
>

export const OtherRegionsSubscriptionOfferPhasePricesSchema = Schema.Struct({
  eurPrice: Schema.optionalKey(
    MoneySchema.annotate({
      description: 'Required. Price in EUR to use for any new locations Play may launch in.',
    }),
  ),
  usdPrice: Schema.optionalKey(
    MoneySchema.annotate({
      description: 'Required. Price in USD to use for any new locations Play may launch in.',
    }),
  ),
}).annotate({ description: 'Pricing information for any new locations Play may launch in.' })

export type OtherRegionsSubscriptionOfferPhasePrices = Schema.Schema.Type<
  typeof OtherRegionsSubscriptionOfferPhasePricesSchema
>

export const OtherRegionsSubscriptionOfferPhaseConfigSchema = Schema.Struct({
  absoluteDiscounts: Schema.optionalKey(
    OtherRegionsSubscriptionOfferPhasePricesSchema.annotate({
      description:
        'The absolute amount of money subtracted from the base plan price prorated over the phase duration that the user pays for this offer phase. For example, if the base plan price for this region is $12 for a period of 1 year, then a $1 absolute discount for a phase of a duration of 3 months would correspond to a price of $2. The resulting price may not be smaller than the minimum price allowed for any new locations Play may launch in.',
    }),
  ),
  otherRegionsPrices: Schema.optionalKey(
    OtherRegionsSubscriptionOfferPhasePricesSchema.annotate({
      description:
        'The absolute price the user pays for this offer phase. The price must not be smaller than the minimum price allowed for any new locations Play may launch in.',
    }),
  ),
  relativeDiscount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The fraction of the base plan price prorated over the phase duration that the user pays for this offer phase. For example, if the base plan price for this region is $12 for a period of 1 year, then a 50% discount for a phase of a duration of 3 months would correspond to a price of $1.50. The discount must be specified as a fraction strictly larger than 0 and strictly smaller than 1. The resulting price will be rounded to the nearest billable unit (e.g. cents for USD). The relative discount is considered invalid if the discounted price ends up being smaller than the minimum price allowed in any new locations Play may launch in.',
    }),
  ),
}).annotate({
  description: 'Configuration for any new locations Play may launch in for a single offer phase.',
})

export type OtherRegionsSubscriptionOfferPhaseConfig = Schema.Schema.Type<
  typeof OtherRegionsSubscriptionOfferPhaseConfigSchema
>

export const RegionalSubscriptionOfferPhaseConfigSchema = Schema.Struct({
  absoluteDiscount: Schema.optionalKey(
    MoneySchema.annotate({
      description:
        'The absolute amount of money subtracted from the base plan price prorated over the phase duration that the user pays for this offer phase. For example, if the base plan price for this region is $12 for a period of 1 year, then a $1 absolute discount for a phase of a duration of 3 months would correspond to a price of $2. The resulting price may not be smaller than the minimum price allowed for this region.',
    }),
  ),
  price: Schema.optionalKey(
    MoneySchema.annotate({
      description:
        'The absolute price the user pays for this offer phase. The price must not be smaller than the minimum price allowed for this region.',
    }),
  ),
  regionCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Immutable. The region to which this config applies.',
    }),
  ),
  relativeDiscount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The fraction of the base plan price prorated over the phase duration that the user pays for this offer phase. For example, if the base plan price for this region is $12 for a period of 1 year, then a 50% discount for a phase of a duration of 3 months would correspond to a price of $1.50. The discount must be specified as a fraction strictly larger than 0 and strictly smaller than 1. The resulting price will be rounded to the nearest billable unit (e.g. cents for USD). The relative discount is considered invalid if the discounted price ends up being smaller than the minimum price allowed in this region.',
    }),
  ),
}).annotate({
  description: 'Configuration for a single phase of a subscription offer in a single region.',
})

export type RegionalSubscriptionOfferPhaseConfig = Schema.Schema.Type<
  typeof RegionalSubscriptionOfferPhaseConfigSchema
>

export const SubscriptionOfferPhaseSchema = Schema.Struct({
  duration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The duration of a single recurrence of this phase. Specified in ISO 8601 format.',
    }),
  ),
  otherRegionsConfig: Schema.optionalKey(
    OtherRegionsSubscriptionOfferPhaseConfigSchema.annotate({
      description: 'Pricing information for any new locations Play may launch in.',
    }),
  ),
  recurrenceCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Required. The number of times this phase repeats. If this offer phase is not free, each recurrence charges the user the price of this offer phase.',
    }),
  ),
  regionalConfigs: Schema.optionalKey(
    Schema.Array(RegionalSubscriptionOfferPhaseConfigSchema).annotate({
      description:
        'Required. The region-specific configuration of this offer phase. This list must contain exactly one entry for each region for which the subscription offer has a regional config.',
    }),
  ),
}).annotate({ description: 'A single phase of a subscription offer.' })

export type SubscriptionOfferPhase = Schema.Schema.Type<typeof SubscriptionOfferPhaseSchema>

export const RegionalSubscriptionOfferConfigSchema = Schema.Struct({
  newSubscriberAvailability: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the subscription offer in the specified region is available for new subscribers. Existing subscribers will not have their subscription cancelled if this value is set to false. If not specified, this will default to false.',
    }),
  ),
  regionCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Immutable. Region code this configuration applies to, as defined by ISO 3166-2, e.g. "US".',
    }),
  ),
}).annotate({ description: 'Configuration for a subscription offer in a single region.' })

export type RegionalSubscriptionOfferConfig = Schema.Schema.Type<
  typeof RegionalSubscriptionOfferConfigSchema
>

export const UpgradeTargetingRuleSchema = Schema.Struct({
  billingPeriodDuration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The specific billing period duration, specified in ISO 8601 format, that a user must be currently subscribed to to be eligible for this rule. If not specified, users subscribed to any billing period are matched.',
    }),
  ),
  oncePerUser: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Limit this offer to only once per user. If set to true, a user can never be eligible for this offer again if they ever subscribed to this offer.',
    }),
  ),
  scope: Schema.optionalKey(
    TargetingRuleScopeSchema.annotate({
      description:
        'Required. The scope of subscriptions this rule considers. Only allows "this subscription" and "specific subscription in app".',
    }),
  ),
}).annotate({
  description:
    'Represents a targeting rule of the form: User currently has {scope} [with billing period {billing_period}].',
})

export type UpgradeTargetingRule = Schema.Schema.Type<typeof UpgradeTargetingRuleSchema>

export const SubscriptionOfferTargetingSchema = Schema.Struct({
  acquisitionRule: Schema.optionalKey(
    AcquisitionTargetingRuleSchema.annotate({
      description: 'Offer targeting rule for new user acquisition.',
    }),
  ),
  upgradeRule: Schema.optionalKey(
    UpgradeTargetingRuleSchema.annotate({
      description: "Offer targeting rule for upgrading users' existing plans.",
    }),
  ),
}).annotate({ description: 'Defines the rule a user needs to satisfy to receive this offer.' })

export type SubscriptionOfferTargeting = Schema.Schema.Type<typeof SubscriptionOfferTargetingSchema>

export const SubscriptionOfferSchema = Schema.Struct({
  basePlanId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Immutable. The ID of the base plan to which this offer is an extension.',
    }),
  ),
  offerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Immutable. Unique ID of this subscription offer. Must be unique within the base plan.',
    }),
  ),
  offerTags: Schema.optionalKey(
    Schema.Array(OfferTagSchema).annotate({
      description:
        'List of up to 20 custom tags specified for this offer, and returned to the app through the billing library.',
    }),
  ),
  otherRegionsConfig: Schema.optionalKey(
    OtherRegionsSubscriptionOfferConfigSchema.annotate({
      description: 'The configuration for any new locations Play may launch in the future.',
    }),
  ),
  packageName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Immutable. The package name of the app the parent subscription belongs to.',
    }),
  ),
  phases: Schema.optionalKey(
    Schema.Array(SubscriptionOfferPhaseSchema).annotate({
      description:
        'Required. The phases of this subscription offer. Must contain at least one entry, and may contain at most five. Users will always receive all these phases in the specified order. Phases may not be added, removed, or reordered after initial creation.',
    }),
  ),
  productId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Immutable. The ID of the parent subscription this offer belongs to.',
    }),
  ),
  regionalConfigs: Schema.optionalKey(
    Schema.Array(RegionalSubscriptionOfferConfigSchema).annotate({
      description:
        'Required. The region-specific configuration of this offer. Must contain at least one entry.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'DRAFT', 'ACTIVE', 'INACTIVE']).annotate({
      description:
        'Output only. The current state of this offer. Can be changed using Activate and Deactivate actions. NB: the base plan state supersedes this state, so an active offer may not be available if the base plan is not active.',
      readOnly: true,
    }),
  ),
  targeting: Schema.optionalKey(
    SubscriptionOfferTargetingSchema.annotate({
      description:
        'The requirements that users need to fulfil to be eligible for this offer. Represents the requirements that Play will evaluate to decide whether an offer should be returned. Developers may further filter these offers themselves.',
    }),
  ),
}).annotate({ description: 'A single, temporary offer' })

export type SubscriptionOffer = Schema.Schema.Type<typeof SubscriptionOfferSchema>

export const ListSubscriptionOffersResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  subscriptionOffers: Schema.optionalKey(
    Schema.Array(SubscriptionOfferSchema).annotate({
      description: 'The subscription offers from the specified subscription.',
    }),
  ),
}).annotate({ description: 'Response message for ListSubscriptionOffers.' })

export type ListSubscriptionOffersResponse = Schema.Schema.Type<
  typeof ListSubscriptionOffersResponseSchema
>

export const SubscriptionListingSchema = Schema.Struct({
  benefits: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of benefits shown to the user on platforms such as the Play Store and in restoration flows in the language of this listing. Plain text. Ordered list of at most four benefits.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The description of this subscription in the language of this listing. Maximum length - 80 characters. Plain text.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The language of this listing, as defined by BCP-47, e.g. "en-US".',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The title of this subscription in the language of this listing. Plain text.',
    }),
  ),
}).annotate({ description: 'The consumer-visible metadata of a subscription.' })

export type SubscriptionListing = Schema.Schema.Type<typeof SubscriptionListingSchema>

export const SubscriptionSchema = Schema.Struct({
  archived: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Whether this subscription is archived. Archived subscriptions are not available to any subscriber any longer, cannot be updated, and are not returned in list requests unless the show archived flag is passed in.',
      readOnly: true,
    }),
  ),
  basePlans: Schema.optionalKey(
    Schema.Array(BasePlanSchema).annotate({
      description:
        'The set of base plans for this subscription. Represents the prices and duration of the subscription if no other offers apply.',
    }),
  ),
  listings: Schema.optionalKey(
    Schema.Array(SubscriptionListingSchema).annotate({
      description:
        'Required. List of localized listings for this subscription. Must contain at least an entry for the default language of the parent app.',
    }),
  ),
  packageName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Immutable. Package name of the parent app.' }),
  ),
  productId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. Unique product ID of the product. Unique within the parent app. Product IDs must be composed of lower-case letters (a-z), numbers (0-9), underscores (_) and dots (.). It must start with a lower-case letter or number, and be between 1 and 40 (inclusive) characters in length.',
    }),
  ),
  taxAndComplianceSettings: Schema.optionalKey(
    SubscriptionTaxAndComplianceSettingsSchema.annotate({
      description: 'Details about taxes and legal compliance.',
    }),
  ),
}).annotate({ description: 'A single subscription for an app.' })

export type Subscription = Schema.Schema.Type<typeof SubscriptionSchema>

export const ListSubscriptionsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  subscriptions: Schema.optionalKey(
    Schema.Array(SubscriptionSchema).annotate({
      description: 'The subscriptions from the specified app.',
    }),
  ),
}).annotate({ description: 'Response message for ListSubscriptions.' })

export type ListSubscriptionsResponse = Schema.Schema.Type<typeof ListSubscriptionsResponseSchema>

export const UserSchema = Schema.Struct({
  accessState: Schema.optionalKey(
    Schema.Literals([
      'ACCESS_STATE_UNSPECIFIED',
      'INVITED',
      'INVITATION_EXPIRED',
      'ACCESS_GRANTED',
      'ACCESS_EXPIRED',
    ]).annotate({
      description: "Output only. The state of the user's access to the Play Console.",
      readOnly: true,
    }),
  ),
  developerAccountPermissions: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
      ]),
    ).annotate({
      description: 'Permissions for the user which apply across the developer account.',
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({ description: "Immutable. The user's email address." }),
  ),
  expirationTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The time at which the user's access expires, if set. When setting this value, it must always be in the future.",
    }),
  ),
  grants: Schema.optionalKey(
    Schema.Array(GrantSchema).annotate({
      description: 'Output only. Per-app permissions for the user.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Resource name for this user, following the pattern "developers/{developer}/users/{email}".',
    }),
  ),
  partial: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Output only. Whether there are more permissions for the user that are not represented here. This can happen if the caller does not have permission to manage all apps in the account. This is also `true` if this user is the account owner. If this field is `true`, it should be taken as a signal that this user cannot be fully managed via the API. That is, the API caller is not be able to manage all of the permissions this user holds, either because it doesn't know about them or because the user is the account owner.",
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A user resource.' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const ListUsersResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to pass to subsequent calls in order to retrieve subsequent results. This will not be set if there are no more results to return.',
    }),
  ),
  users: Schema.optionalKey(
    Schema.Array(UserSchema).annotate({ description: 'The resulting users.' }),
  ),
}).annotate({ description: 'A response containing one or more users with access to an account.' })

export type ListUsersResponse = Schema.Schema.Type<typeof ListUsersResponseSchema>

export const ListingSchema = Schema.Struct({
  fullDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'Full description of the app.' }),
  ),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Language localization code (a BCP-47 language tag; for example, "de-AT" for Austrian German).',
    }),
  ),
  shortDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'Short description of the app.' }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Localized title of the app.' })),
  video: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL of a promotional YouTube video for the app.' }),
  ),
}).annotate({ description: 'A localized store listing. The resource for ListingsService.' })

export type Listing = Schema.Schema.Type<typeof ListingSchema>

export const ListingsListResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The kind of this response ("androidpublisher#listingsListResponse").',
    }),
  ),
  listings: Schema.optionalKey(
    Schema.Array(ListingSchema).annotate({ description: 'All localized listings.' }),
  ),
}).annotate({ description: 'Response listing all localized listings.' })

export type ListingsListResponse = Schema.Schema.Type<typeof ListingsListResponseSchema>

export const LocalizedTextSchema = Schema.Struct({
  language: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Language localization code (a BCP-47 language tag; for example, "de-AT" for Austrian German).',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'The text in the given language.' }),
  ),
}).annotate({ description: 'Localized text in given language.' })

export type LocalizedText = Schema.Schema.Type<typeof LocalizedTextSchema>

export const RegionalPriceMigrationConfigSchema = Schema.Struct({
  oldestAllowedPriceVersionTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The cutoff time for historical prices that subscribers can remain paying. Subscribers who are on a price that was created before this cutoff time will be migrated to the currently-offered price. These subscribers will receive a notification that they will be paying a different price. Subscribers who do not agree to the new price will have their subscription ended at the next renewal.',
    }),
  ),
  regionCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Region code this configuration applies to, as defined by ISO 3166-2, e.g. "US".',
    }),
  ),
}).annotate({ description: 'Configuration for a price migration.' })

export type RegionalPriceMigrationConfig = Schema.Schema.Type<
  typeof RegionalPriceMigrationConfigSchema
>

export const RegionsVersionSchema = Schema.Struct({
  version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. A string representing version of the available regions being used for the specified resource. The current version is 2022/02.',
    }),
  ),
}).annotate({
  description: 'The version of the available regions being used for the specified resource.',
})

export type RegionsVersion = Schema.Schema.Type<typeof RegionsVersionSchema>

export const MigrateBasePlanPricesRequestSchema = Schema.Struct({
  regionalPriceMigrations: Schema.optionalKey(
    Schema.Array(RegionalPriceMigrationConfigSchema).annotate({
      description: 'Required. The regional prices to update.',
    }),
  ),
  regionsVersion: Schema.optionalKey(
    RegionsVersionSchema.annotate({
      description:
        'Required. The version of the available regions being used for the regional_price_migrations.',
    }),
  ),
}).annotate({ description: 'Request message for MigrateBasePlanPrices.' })

export type MigrateBasePlanPricesRequest = Schema.Schema.Type<
  typeof MigrateBasePlanPricesRequestSchema
>

export const MigrateBasePlanPricesResponseSchema = Schema.Struct({}).annotate({
  description: 'Response message for MigrateBasePlanPrices.',
})

export type MigrateBasePlanPricesResponse = Schema.Schema.Type<
  typeof MigrateBasePlanPricesResponseSchema
>

export const OfferDetailsSchema = Schema.Struct({
  basePlanId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base plan ID. Present for all base plan and offers.',
    }),
  ),
  offerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The offer ID. Only present for discounted offers.' }),
  ),
  offerTags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The latest offer tags associated with the offer. It includes tags inherited from the base plan.',
    }),
  ),
}).annotate({ description: 'Offer details information related to a purchase line item.' })

export type OfferDetails = Schema.Schema.Type<typeof OfferDetailsSchema>

export const PartialRefundSchema = Schema.Struct({
  refundId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. A unique id distinguishing this partial refund. If the refund is successful, subsequent refunds with the same id will fail. Must be unique across refunds for one individual transaction.',
    }),
  ),
  refundPreTaxAmount: Schema.optionalKey(
    PriceSchema.annotate({
      description:
        'Required. The pre-tax amount of the partial refund. Should be less than the remaining pre-tax amount of the transaction.',
    }),
  ),
}).annotate({ description: 'A partial refund of a transaction.' })

export type PartialRefund = Schema.Schema.Type<typeof PartialRefundSchema>

export const PausedStateContextSchema = Schema.Struct({
  autoResumeTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Time at which the subscription will be automatically resumed.',
    }),
  ),
}).annotate({ description: 'Information specific to a subscription in paused state.' })

export type PausedStateContext = Schema.Schema.Type<typeof PausedStateContextSchema>

export const PrepaidPlanSchema = Schema.Struct({
  allowExtendAfterTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If present, this is the time after which top up purchases are allowed for the prepaid plan. Will not be present for expired prepaid plans.',
    }),
  ),
}).annotate({ description: 'Information related to a prepaid plan.' })

export type PrepaidPlan = Schema.Schema.Type<typeof PrepaidPlanSchema>

export const ProductPurchaseSchema = Schema.Struct({
  acknowledgementState: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The acknowledgement state of the inapp product. Possible values are: 0. Yet to be acknowledged 1. Acknowledged',
    }),
  ),
  consumptionState: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The consumption state of the inapp product. Possible values are: 0. Yet to be consumed 1. Consumed',
    }),
  ),
  developerPayload: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-specified string that contains supplemental information about an order.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This kind represents an inappPurchase object in the androidpublisher service.',
    }),
  ),
  obfuscatedExternalAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An obfuscated version of the id that is uniquely associated with the user's account in your app. Only present if specified using https://developer.android.com/reference/com/android/billingclient/api/BillingFlowParams.Builder#setobfuscatedaccountid when the purchase was made.",
    }),
  ),
  obfuscatedExternalProfileId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An obfuscated version of the id that is uniquely associated with the user's profile in your app. Only present if specified using https://developer.android.com/reference/com/android/billingclient/api/BillingFlowParams.Builder#setobfuscatedprofileid when the purchase was made.",
    }),
  ),
  orderId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The order id associated with the purchase of the inapp product.',
    }),
  ),
  productId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The inapp product SKU. May not be present.' }),
  ),
  purchaseState: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The purchase state of the order. Possible values are: 0. Purchased 1. Canceled 2. Pending',
    }),
  ),
  purchaseTimeMillis: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time the product was purchased, in milliseconds since the epoch (Jan 1, 1970).',
    }),
  ),
  purchaseToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The purchase token generated to identify this purchase. May not be present.',
    }),
  ),
  purchaseType: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The type of purchase of the inapp product. This field is only set if this purchase was not made using the standard in-app billing flow. Possible values are: 0. Test (i.e. purchased from a license testing account) 1. Promo (i.e. purchased using a promo code) 2. Rewarded (i.e. from watching a video ad instead of paying)',
    }),
  ),
  quantity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The quantity associated with the purchase of the inapp product. If not present, the quantity is 1.',
    }),
  ),
  regionCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ISO 3166-1 alpha-2 billing region code of the user at the time the product was granted.',
    }),
  ),
}).annotate({
  description:
    "A ProductPurchase resource indicates the status of a user's inapp product purchase.",
})

export type ProductPurchase = Schema.Schema.Type<typeof ProductPurchaseSchema>

export const ProductPurchasesAcknowledgeRequestSchema = Schema.Struct({
  developerPayload: Schema.optionalKey(
    Schema.String.annotate({ description: 'Payload to attach to the purchase.' }),
  ),
}).annotate({ description: 'Request for the product.purchases.acknowledge API.' })

export type ProductPurchasesAcknowledgeRequest = Schema.Schema.Type<
  typeof ProductPurchasesAcknowledgeRequestSchema
>

export const RefundExternalTransactionRequestSchema = Schema.Struct({
  fullRefund: Schema.optionalKey(
    FullRefundSchema.annotate({ description: 'A full-amount refund.' }),
  ),
  partialRefund: Schema.optionalKey(
    PartialRefundSchema.annotate({ description: 'A partial refund.' }),
  ),
  refundTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The time that the transaction was refunded.',
    }),
  ),
}).annotate({ description: 'A request to refund an existing external transaction.' })

export type RefundExternalTransactionRequest = Schema.Schema.Type<
  typeof RefundExternalTransactionRequestSchema
>

export const ReviewSchema = Schema.Struct({
  authorName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the user who wrote the review.' }),
  ),
  comments: Schema.optionalKey(
    Schema.Array(CommentSchema).annotate({
      description: 'A repeated field containing comments for the review.',
    }),
  ),
  reviewId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier for this review.' }),
  ),
}).annotate({ description: 'An Android app review.' })

export type Review = Schema.Schema.Type<typeof ReviewSchema>

export const ReviewReplyResultSchema = Schema.Struct({
  lastEdited: Schema.optionalKey(
    TimestampSchema.annotate({ description: 'The time at which the reply took effect.' }),
  ),
  replyText: Schema.optionalKey(
    Schema.String.annotate({ description: 'The reply text that was applied.' }),
  ),
}).annotate({ description: 'The result of replying/updating a reply to review.' })

export type ReviewReplyResult = Schema.Schema.Type<typeof ReviewReplyResultSchema>

export const ReviewsListResponseSchema = Schema.Struct({
  pageInfo: Schema.optionalKey(
    PageInfoSchema.annotate({ description: 'Information about the current page.' }),
  ),
  reviews: Schema.optionalKey(
    Schema.Array(ReviewSchema).annotate({ description: 'List of reviews.' }),
  ),
  tokenPagination: Schema.optionalKey(
    TokenPaginationSchema.annotate({
      description: 'Pagination token, to handle a number of products that is over one page.',
    }),
  ),
}).annotate({ description: 'Response listing reviews.' })

export type ReviewsListResponse = Schema.Schema.Type<typeof ReviewsListResponseSchema>

export const ReviewsReplyRequestSchema = Schema.Struct({
  replyText: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The text to set as the reply. Replies of more than approximately 350 characters will be rejected. HTML tags will be stripped.',
    }),
  ),
}).annotate({ description: 'Request to reply to review or update existing reply.' })

export type ReviewsReplyRequest = Schema.Schema.Type<typeof ReviewsReplyRequestSchema>

export const ReviewsReplyResponseSchema = Schema.Struct({
  result: Schema.optionalKey(
    ReviewReplyResultSchema.annotate({
      description: 'The result of replying/updating a reply to review.',
    }),
  ),
}).annotate({ description: 'Response on status of replying to a review.' })

export type ReviewsReplyResponse = Schema.Schema.Type<typeof ReviewsReplyResponseSchema>

export const SubscribeWithGoogleInfoSchema = Schema.Struct({
  emailAddress: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email address of the user when the subscription was purchased.',
    }),
  ),
  familyName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The family name of the user when the subscription was purchased.',
    }),
  ),
  givenName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The given name of the user when the subscription was purchased.',
    }),
  ),
  profileId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Google profile id of the user when the subscription was purchased.',
    }),
  ),
  profileName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The profile name of the user when the subscription was purchased.',
    }),
  ),
}).annotate({
  description: "Information associated with purchases made with 'Subscribe with Google'.",
})

export type SubscribeWithGoogleInfo = Schema.Schema.Type<typeof SubscribeWithGoogleInfoSchema>

export const SubscriptionCancelSurveyResultSchema = Schema.Struct({
  cancelSurveyReason: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "The cancellation reason the user chose in the survey. Possible values are: 0. Other 1. I don't use this service enough 2. Technical issues 3. Cost-related reasons 4. I found a better app",
    }),
  ),
  userInputCancelReason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The customized input cancel reason from the user. Only present when cancelReason is 0.',
    }),
  ),
}).annotate({
  description:
    'Information provided by the user when they complete the subscription cancellation flow (cancellation reason survey).',
})

export type SubscriptionCancelSurveyResult = Schema.Schema.Type<
  typeof SubscriptionCancelSurveyResultSchema
>

export const SubscriptionDeferralInfoSchema = Schema.Struct({
  desiredExpiryTimeMillis: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The desired next expiry time to assign to the subscription, in milliseconds since the Epoch. The given time must be later/greater than the current expiry time for the subscription.',
    }),
  ),
  expectedExpiryTimeMillis: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The expected expiry time for the subscription. If the current expiry time for the subscription is not the value specified here, the deferral will not occur.',
    }),
  ),
}).annotate({
  description:
    'A SubscriptionDeferralInfo contains the data needed to defer a subscription purchase to a future expiry time.',
})

export type SubscriptionDeferralInfo = Schema.Schema.Type<typeof SubscriptionDeferralInfoSchema>

export const SubscriptionPriceChangeSchema = Schema.Struct({
  newPrice: Schema.optionalKey(
    PriceSchema.annotate({
      description:
        'The new price the subscription will renew with if the price change is accepted by the user.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "The current state of the price change. Possible values are: 0. Outstanding: State for a pending price change waiting for the user to agree. In this state, you can optionally seek confirmation from the user using the In-App API. 1. Accepted: State for an accepted price change that the subscription will renew with unless it's canceled. The price change takes effect on a future date when the subscription renews. Note that the change might not occur when the subscription is renewed next.",
    }),
  ),
}).annotate({
  description:
    'Contains the price change information for a subscription that can be used to control the user journey for the price change in the app. This can be in the form of seeking confirmation from the user or tailoring the experience for a successful conversion.',
})

export type SubscriptionPriceChange = Schema.Schema.Type<typeof SubscriptionPriceChangeSchema>

export const SubscriptionPurchaseSchema = Schema.Struct({
  acknowledgementState: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The acknowledgement state of the subscription product. Possible values are: 0. Yet to be acknowledged 1. Acknowledged',
    }),
  ),
  autoRenewing: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the subscription will automatically be renewed when it reaches its current expiry time.',
    }),
  ),
  autoResumeTimeMillis: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time at which the subscription will be automatically resumed, in milliseconds since the Epoch. Only present if the user has requested to pause the subscription.',
    }),
  ),
  cancelReason: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The reason why a subscription was canceled or is not auto-renewing. Possible values are: 0. User canceled the subscription 1. Subscription was canceled by the system, for example because of a billing problem 2. Subscription was replaced with a new subscription 3. Subscription was canceled by the developer',
    }),
  ),
  cancelSurveyResult: Schema.optionalKey(
    SubscriptionCancelSurveyResultSchema.annotate({
      description:
        'Information provided by the user when they complete the subscription cancellation flow (cancellation reason survey).',
    }),
  ),
  countryCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ISO 3166-1 alpha-2 billing country/region code of the user at the time the subscription was granted.',
    }),
  ),
  developerPayload: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-specified string that contains supplemental information about an order.',
    }),
  ),
  emailAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The email address of the user when the subscription was purchased. Only present for purchases made with 'Subscribe with Google'.",
    }),
  ),
  expiryTimeMillis: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Time at which the subscription will expire, in milliseconds since the Epoch.',
    }),
  ),
  externalAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'User account identifier in the third-party service. Only present if account linking happened as part of the subscription purchase flow.',
    }),
  ),
  familyName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The family name of the user when the subscription was purchased. Only present for purchases made with 'Subscribe with Google'.",
    }),
  ),
  givenName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The given name of the user when the subscription was purchased. Only present for purchases made with 'Subscribe with Google'.",
    }),
  ),
  introductoryPriceInfo: Schema.optionalKey(
    IntroductoryPriceInfoSchema.annotate({
      description:
        'Introductory price information of the subscription. This is only present when the subscription was purchased with an introductory price. This field does not indicate the subscription is currently in introductory price period.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This kind represents a subscriptionPurchase object in the androidpublisher service.',
    }),
  ),
  linkedPurchaseToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The purchase token of the originating purchase if this subscription is one of the following: 0. Re-signup of a canceled but non-lapsed subscription 1. Upgrade/downgrade from a previous subscription For example, suppose a user originally signs up and you receive purchase token X, then the user cancels and goes through the resignup flow (before their subscription lapses) and you receive purchase token Y, and finally the user upgrades their subscription and you receive purchase token Z. If you call this API with purchase token Z, this field will be set to Y. If you call this API with purchase token Y, this field will be set to X. If you call this API with purchase token X, this field will not be set.',
    }),
  ),
  obfuscatedExternalAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An obfuscated version of the id that is uniquely associated with the user's account in your app. Present for the following purchases: * If account linking happened as part of the subscription purchase flow. * It was specified using https://developer.android.com/reference/com/android/billingclient/api/BillingFlowParams.Builder#setobfuscatedaccountid when the purchase was made.",
    }),
  ),
  obfuscatedExternalProfileId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An obfuscated version of the id that is uniquely associated with the user's profile in your app. Only present if specified using https://developer.android.com/reference/com/android/billingclient/api/BillingFlowParams.Builder#setobfuscatedprofileid when the purchase was made.",
    }),
  ),
  orderId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The order id of the latest recurring order associated with the purchase of the subscription. If the subscription was canceled because payment was declined, this will be the order id from the payment declined order.',
    }),
  ),
  paymentState: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The payment state of the subscription. Possible values are: 0. Payment pending 1. Payment received 2. Free trial 3. Pending deferred upgrade/downgrade Not present for canceled, expired subscriptions.',
    }),
  ),
  priceAmountMicros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Price of the subscription, For tax exclusive countries, the price doesn't include tax. For tax inclusive countries, the price includes tax. Price is expressed in micro-units, where 1,000,000 micro-units represents one unit of the currency. For example, if the subscription price is €1.99, price_amount_micros is 1990000.",
    }),
  ),
  priceChange: Schema.optionalKey(
    SubscriptionPriceChangeSchema.annotate({
      description:
        'The latest price change information available. This is present only when there is an upcoming price change for the subscription yet to be applied. Once the subscription renews with the new price or the subscription is canceled, no price change information will be returned.',
    }),
  ),
  priceCurrencyCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ISO 4217 currency code for the subscription price. For example, if the price is specified in British pounds sterling, price_currency_code is "GBP".',
    }),
  ),
  profileId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Google profile id of the user when the subscription was purchased. Only present for purchases made with 'Subscribe with Google'.",
    }),
  ),
  profileName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The profile name of the user when the subscription was purchased. Only present for purchases made with 'Subscribe with Google'.",
    }),
  ),
  promotionCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The promotion code applied on this purchase. This field is only set if a vanity code promotion is applied when the subscription was purchased.',
    }),
  ),
  promotionType: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The type of promotion applied on this purchase. This field is only set if a promotion is applied when the subscription was purchased. Possible values are: 0. One time code 1. Vanity code',
    }),
  ),
  purchaseType: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The type of purchase of the subscription. This field is only set if this purchase was not made using the standard in-app billing flow. Possible values are: 0. Test (i.e. purchased from a license testing account) 1. Promo (i.e. purchased using a promo code)',
    }),
  ),
  startTimeMillis: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Time at which the subscription was granted, in milliseconds since the Epoch.',
    }),
  ),
  userCancellationTimeMillis: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time at which the subscription was canceled by the user, in milliseconds since the epoch. Only present if cancelReason is 0.',
    }),
  ),
}).annotate({
  description:
    "A SubscriptionPurchase resource indicates the status of a user's subscription purchase.",
})

export type SubscriptionPurchase = Schema.Schema.Type<typeof SubscriptionPurchaseSchema>

export const SubscriptionPurchaseLineItemSchema = Schema.Struct({
  autoRenewingPlan: Schema.optionalKey(
    AutoRenewingPlanSchema.annotate({ description: 'The item is auto renewing.' }),
  ),
  expiryTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time at which the subscription expired or will expire unless the access is extended (ex. renews).',
    }),
  ),
  offerDetails: Schema.optionalKey(
    OfferDetailsSchema.annotate({ description: 'The offer details for this item.' }),
  ),
  prepaidPlan: Schema.optionalKey(
    PrepaidPlanSchema.annotate({ description: 'The item is prepaid.' }),
  ),
  productId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The purchased product ID (for example, 'monthly001').",
    }),
  ),
}).annotate({ description: 'Item-level info for a subscription purchase.' })

export type SubscriptionPurchaseLineItem = Schema.Schema.Type<
  typeof SubscriptionPurchaseLineItemSchema
>

export const TestPurchaseSchema = Schema.Struct({}).annotate({
  description: 'Whether this subscription purchase is a test purchase.',
})

export type TestPurchase = Schema.Schema.Type<typeof TestPurchaseSchema>

export const SubscriptionPurchaseV2Schema = Schema.Struct({
  acknowledgementState: Schema.optionalKey(
    Schema.Literals([
      'ACKNOWLEDGEMENT_STATE_UNSPECIFIED',
      'ACKNOWLEDGEMENT_STATE_PENDING',
      'ACKNOWLEDGEMENT_STATE_ACKNOWLEDGED',
    ]).annotate({ description: 'The acknowledgement state of the subscription.' }),
  ),
  canceledStateContext: Schema.optionalKey(
    CanceledStateContextSchema.annotate({
      description:
        'Additional context around canceled subscriptions. Only present if the subscription currently has subscription_state SUBSCRIPTION_STATE_CANCELED.',
    }),
  ),
  externalAccountIdentifiers: Schema.optionalKey(
    ExternalAccountIdentifiersSchema.annotate({
      description: 'User account identifier in the third-party service.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This kind represents a SubscriptionPurchaseV2 object in the androidpublisher service.',
    }),
  ),
  latestOrderId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The order id of the latest order associated with the purchase of the subscription. For autoRenewing subscription, this is the order id of signup order if it is not renewed yet, or the last recurring order id (success, pending, or declined order). For prepaid subscription, this is the order id associated with the queried purchase token.',
    }),
  ),
  lineItems: Schema.optionalKey(
    Schema.Array(SubscriptionPurchaseLineItemSchema).annotate({
      description:
        'Item-level info for a subscription purchase. The items in the same purchase should be either all with AutoRenewingPlan or all with PrepaidPlan.',
    }),
  ),
  linkedPurchaseToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The purchase token of the old subscription if this subscription is one of the following: * Re-signup of a canceled but non-lapsed subscription * Upgrade/downgrade from a previous subscription. * Convert from prepaid to auto renewing subscription. * Convert from an auto renewing subscription to prepaid. * Topup a prepaid subscription.',
    }),
  ),
  pausedStateContext: Schema.optionalKey(
    PausedStateContextSchema.annotate({
      description:
        'Additional context around paused subscriptions. Only present if the subscription currently has subscription_state SUBSCRIPTION_STATE_PAUSED.',
    }),
  ),
  regionCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ISO 3166-1 alpha-2 billing country/region code of the user at the time the subscription was granted.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time at which the subscription was granted. Not set for pending subscriptions (subscription was created but awaiting payment during signup).',
    }),
  ),
  subscribeWithGoogleInfo: Schema.optionalKey(
    SubscribeWithGoogleInfoSchema.annotate({
      description: "User profile associated with purchases made with 'Subscribe with Google'.",
    }),
  ),
  subscriptionState: Schema.optionalKey(
    Schema.Literals([
      'SUBSCRIPTION_STATE_UNSPECIFIED',
      'SUBSCRIPTION_STATE_PENDING',
      'SUBSCRIPTION_STATE_ACTIVE',
      'SUBSCRIPTION_STATE_PAUSED',
      'SUBSCRIPTION_STATE_IN_GRACE_PERIOD',
      'SUBSCRIPTION_STATE_ON_HOLD',
      'SUBSCRIPTION_STATE_CANCELED',
      'SUBSCRIPTION_STATE_EXPIRED',
    ]).annotate({ description: 'The current state of the subscription.' }),
  ),
  testPurchase: Schema.optionalKey(
    TestPurchaseSchema.annotate({
      description: 'Only present if this subscription purchase is a test purchase.',
    }),
  ),
}).annotate({ description: "Indicates the status of a user's subscription purchase." })

export type SubscriptionPurchaseV2 = Schema.Schema.Type<typeof SubscriptionPurchaseV2Schema>

export const SubscriptionPurchasesAcknowledgeRequestSchema = Schema.Struct({
  developerPayload: Schema.optionalKey(
    Schema.String.annotate({ description: 'Payload to attach to the purchase.' }),
  ),
}).annotate({ description: 'Request for the purchases.subscriptions.acknowledge API.' })

export type SubscriptionPurchasesAcknowledgeRequest = Schema.Schema.Type<
  typeof SubscriptionPurchasesAcknowledgeRequestSchema
>

export const SubscriptionPurchasesDeferRequestSchema = Schema.Struct({
  deferralInfo: Schema.optionalKey(
    SubscriptionDeferralInfoSchema.annotate({
      description: 'The information about the new desired expiry time for the subscription.',
    }),
  ),
}).annotate({ description: 'Request for the purchases.subscriptions.defer API.' })

export type SubscriptionPurchasesDeferRequest = Schema.Schema.Type<
  typeof SubscriptionPurchasesDeferRequestSchema
>

export const SubscriptionPurchasesDeferResponseSchema = Schema.Struct({
  newExpiryTimeMillis: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The new expiry time for the subscription in milliseconds since the Epoch.',
    }),
  ),
}).annotate({ description: 'Response for the purchases.subscriptions.defer API.' })

export type SubscriptionPurchasesDeferResponse = Schema.Schema.Type<
  typeof SubscriptionPurchasesDeferResponseSchema
>

export const VariantSchema = Schema.Struct({
  deviceSpec: Schema.optionalKey(
    DeviceSpecSchema.annotate({ description: 'The device spec used to generate the APK.' }),
  ),
  variantId: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'Output only. The ID of a previously created system APK variant.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'APK that is suitable for inclusion in a system image. The resource of SystemApksService.',
})

export type Variant = Schema.Schema.Type<typeof VariantSchema>

export const SystemApksListResponseSchema = Schema.Struct({
  variants: Schema.optionalKey(
    Schema.Array(VariantSchema).annotate({ description: 'All system APK variants created.' }),
  ),
}).annotate({ description: 'Response to list previously created system APK variants.' })

export type SystemApksListResponse = Schema.Schema.Type<typeof SystemApksListResponseSchema>

export const TestersSchema = Schema.Struct({
  googleGroups: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'All testing Google Groups, as email addresses.',
    }),
  ),
}).annotate({
  description:
    'The testers of an app. The resource for TestersService. Note: while it is possible in the Play Console UI to add testers via email lists, email lists are not supported by this resource.',
})

export type Testers = Schema.Schema.Type<typeof TestersSchema>

export const TrackReleaseSchema = Schema.Struct({
  countryTargeting: Schema.optionalKey(
    CountryTargetingSchema.annotate({
      description: 'Restricts a release to a specific set of countries.',
    }),
  ),
  inAppUpdatePriority: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'In-app update priority of the release. All newly added APKs in the release will be considered at this priority. Can take values in the range [0, 5], with 5 the highest priority. Defaults to 0. in_app_update_priority can not be updated once the release is rolled out. See https://developer.android.com/guide/playcore/in-app-updates.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The release name. Not required to be unique. If not set, the name is generated from the APK's version_name. If the release contains multiple APKs, the name is generated from the date.",
    }),
  ),
  releaseNotes: Schema.optionalKey(
    Schema.Array(LocalizedTextSchema).annotate({
      description: 'A description of what is new in this release.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['statusUnspecified', 'draft', 'inProgress', 'halted', 'completed']).annotate({
      description: 'The status of the release.',
    }),
  ),
  userFraction: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Fraction of users who are eligible for a staged release. 0 < fraction < 1. Can only be set when status is "inProgress" or "halted".',
    }),
  ),
  versionCodes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Version codes of all APKs in the release. Must include version codes to retain from previous releases.',
    }),
  ),
}).annotate({ description: 'A release within a track.' })

export type TrackRelease = Schema.Schema.Type<typeof TrackReleaseSchema>

export const TrackSchema = Schema.Struct({
  releases: Schema.optionalKey(
    Schema.Array(TrackReleaseSchema).annotate({
      description:
        'In a read request, represents all active releases in the track. In an update request, represents desired changes.',
    }),
  ),
  track: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifier of the track. Form factor tracks have a special prefix as an identifier, for example `wear:production`, `automotive:production`. [More on track name](https://developers.google.com/android-publisher/tracks#ff-track-name)',
    }),
  ),
}).annotate({ description: 'A track configuration. The resource for TracksService.' })

export type Track = Schema.Schema.Type<typeof TrackSchema>

export const TrackTargetedCountrySchema = Schema.Struct({
  countryCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The country to target, as a two-letter CLDR code.' }),
  ),
}).annotate({
  description: 'Representation of a single country where the contents of a track are available.',
})

export type TrackTargetedCountry = Schema.Schema.Type<typeof TrackTargetedCountrySchema>

export const TrackCountryAvailabilitySchema = Schema.Struct({
  countries: Schema.optionalKey(
    Schema.Array(TrackTargetedCountrySchema).annotate({
      description:
        'A list of one or more countries where artifacts in this track are available. This list includes all countries that are targeted by the track, even if only specific carriers are targeted in that country.',
    }),
  ),
  restOfWorld: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether artifacts in this track are available to "rest of the world" countries.',
    }),
  ),
  syncWithProduction: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this track\'s availability is synced with the default production track. See https://support.google.com/googleplay/android-developer/answer/7550024 for more information on syncing country availability with production. Note that if this is true, the returned "countries" and "rest_of_world" fields will reflect the values for the default production track.',
    }),
  ),
}).annotate({ description: 'Resource for per-track country availability information.' })

export type TrackCountryAvailability = Schema.Schema.Type<typeof TrackCountryAvailabilitySchema>

export const TracksListResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The kind of this response ("androidpublisher#tracksListResponse").',
    }),
  ),
  tracks: Schema.optionalKey(Schema.Array(TrackSchema).annotate({ description: 'All tracks.' })),
}).annotate({ description: 'Response listing all tracks.' })

export type TracksListResponse = Schema.Schema.Type<typeof TracksListResponseSchema>

export const VoidedPurchaseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This kind represents a voided purchase object in the androidpublisher service.',
    }),
  ),
  orderId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The order id which uniquely identifies a one-time purchase, subscription purchase, or subscription renewal.',
    }),
  ),
  purchaseTimeMillis: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time at which the purchase was made, in milliseconds since the epoch (Jan 1, 1970).',
    }),
  ),
  purchaseToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token which uniquely identifies a one-time purchase or subscription. To uniquely identify subscription renewals use order_id (available starting from version 3 of the API).',
    }),
  ),
  voidedReason: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The reason why the purchase was voided, possible values are: 0. Other 1. Remorse 2. Not_received 3. Defective 4. Accidental_purchase 5. Fraud 6. Friendly_fraud 7. Chargeback',
    }),
  ),
  voidedSource: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The initiator of voided purchase, possible values are: 0. User 1. Developer 2. Google',
    }),
  ),
  voidedTimeMillis: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time at which the purchase was canceled/refunded/charged-back, in milliseconds since the epoch (Jan 1, 1970).',
    }),
  ),
}).annotate({
  description:
    'A VoidedPurchase resource indicates a purchase that was either canceled/refunded/charged-back.',
})

export type VoidedPurchase = Schema.Schema.Type<typeof VoidedPurchaseSchema>

export const VoidedPurchasesListResponseSchema = Schema.Struct({
  pageInfo: Schema.optionalKey(
    PageInfoSchema.annotate({ description: 'General pagination information.' }),
  ),
  tokenPagination: Schema.optionalKey(
    TokenPaginationSchema.annotate({ description: 'Pagination information for token pagination.' }),
  ),
  voidedPurchases: Schema.optionalKey(Schema.Array(VoidedPurchaseSchema)),
}).annotate({ description: 'Response for the voidedpurchases.list API.' })

export type VoidedPurchasesListResponse = Schema.Schema.Type<
  typeof VoidedPurchasesListResponseSchema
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
    param: Schema.toStandardSchemaV1(Schema.Struct({ packageName: Schema.String })),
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
    response: Schema.toStandardSchemaV1(InternalAppSharingArtifactSchema),
  })

export const postAndroidpublisherV3ApplicationsInternalappsharingPackageNameArtifactsBundleHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ packageName: Schema.String })),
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
    response: Schema.toStandardSchemaV1(InternalAppSharingArtifactSchema),
  })

export const getAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ packageName: Schema.String })),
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
  response: Schema.toStandardSchemaV1(ListDeviceTierConfigsResponseSchema),
})

export const postAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ packageName: Schema.String })),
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
      allowUnknownDevices: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(DeviceTierConfigSchema),
  response: Schema.toStandardSchemaV1(DeviceTierConfigSchema),
})

export const getAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsDeviceTierConfigIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ packageName: Schema.String, deviceTierConfigId: Schema.String }),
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
    response: Schema.toStandardSchemaV1(DeviceTierConfigSchema),
  })

export const postAndroidpublisherV3ApplicationsPackageNameEditsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ packageName: Schema.String })),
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
  json: Schema.toStandardSchemaV1(AppEditSchema),
  response: Schema.toStandardSchemaV1(AppEditSchema),
})

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ packageName: Schema.String, editId: Schema.String }),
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
  response: Schema.toStandardSchemaV1(AppEditSchema),
})

export const deleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ packageName: Schema.String, editId: Schema.String }),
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
})

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ packageName: Schema.String, editId: Schema.String }),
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
  response: Schema.toStandardSchemaV1(ApksListResponseSchema),
})

export const postAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ packageName: Schema.String, editId: Schema.String }),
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
  response: Schema.toStandardSchemaV1(ApkSchema),
})

export const postAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksExternallyHostedHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ packageName: Schema.String, editId: Schema.String }),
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
    json: Schema.toStandardSchemaV1(ApksAddExternallyHostedRequestSchema),
    response: Schema.toStandardSchemaV1(ApksAddExternallyHostedResponseSchema),
  })

export const postAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeDeobfuscationFilesDeobfuscationFileTypeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        packageName: Schema.String,
        editId: Schema.String,
        apkVersionCode: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        deobfuscationFileType: Schema.Literals([
          'deobfuscationFileTypeUnspecified',
          'proguard',
          'nativeCode',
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
    response: Schema.toStandardSchemaV1(DeobfuscationFilesUploadResponseSchema),
  })

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        packageName: Schema.String,
        editId: Schema.String,
        apkVersionCode: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        expansionFileType: Schema.Literals(['expansionFileTypeUnspecified', 'main', 'patch']),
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
    response: Schema.toStandardSchemaV1(ExpansionFileSchema),
  })

export const putAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        packageName: Schema.String,
        editId: Schema.String,
        apkVersionCode: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        expansionFileType: Schema.Literals(['expansionFileTypeUnspecified', 'main', 'patch']),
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
    json: Schema.toStandardSchemaV1(ExpansionFileSchema),
    response: Schema.toStandardSchemaV1(ExpansionFileSchema),
  })

export const postAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        packageName: Schema.String,
        editId: Schema.String,
        apkVersionCode: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        expansionFileType: Schema.Literals(['expansionFileTypeUnspecified', 'main', 'patch']),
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
    response: Schema.toStandardSchemaV1(ExpansionFilesUploadResponseSchema),
  })

export const patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        packageName: Schema.String,
        editId: Schema.String,
        apkVersionCode: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        expansionFileType: Schema.Literals(['expansionFileTypeUnspecified', 'main', 'patch']),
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
    json: Schema.toStandardSchemaV1(ExpansionFileSchema),
    response: Schema.toStandardSchemaV1(ExpansionFileSchema),
  })

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdBundlesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ packageName: Schema.String, editId: Schema.String }),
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
  response: Schema.toStandardSchemaV1(BundlesListResponseSchema),
})

export const postAndroidpublisherV3ApplicationsPackageNameEditsEditIdBundlesHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ packageName: Schema.String, editId: Schema.String }),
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
        ackBundleInstallationWarning: Schema.optionalKey(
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
        deviceTierConfigId: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(BundleSchema),
  },
)

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdCountryAvailabilityTrackHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ packageName: Schema.String, editId: Schema.String, track: Schema.String }),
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
    response: Schema.toStandardSchemaV1(TrackCountryAvailabilitySchema),
  })

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetailsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ packageName: Schema.String, editId: Schema.String }),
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
  response: Schema.toStandardSchemaV1(AppDetailsSchema),
})

export const putAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetailsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ packageName: Schema.String, editId: Schema.String }),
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
  json: Schema.toStandardSchemaV1(AppDetailsSchema),
  response: Schema.toStandardSchemaV1(AppDetailsSchema),
})

export const patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetailsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ packageName: Schema.String, editId: Schema.String }),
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
    json: Schema.toStandardSchemaV1(AppDetailsSchema),
    response: Schema.toStandardSchemaV1(AppDetailsSchema),
  })

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ packageName: Schema.String, editId: Schema.String }),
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
    response: Schema.toStandardSchemaV1(ListingsListResponseSchema),
  },
)

export const deleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ packageName: Schema.String, editId: Schema.String }),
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
  })

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ packageName: Schema.String, editId: Schema.String, language: Schema.String }),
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
    response: Schema.toStandardSchemaV1(ListingSchema),
  })

export const putAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ packageName: Schema.String, editId: Schema.String, language: Schema.String }),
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
    json: Schema.toStandardSchemaV1(ListingSchema),
    response: Schema.toStandardSchemaV1(ListingSchema),
  })

export const deleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ packageName: Schema.String, editId: Schema.String, language: Schema.String }),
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
  })

export const patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ packageName: Schema.String, editId: Schema.String, language: Schema.String }),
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
    json: Schema.toStandardSchemaV1(ListingSchema),
    response: Schema.toStandardSchemaV1(ListingSchema),
  })

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        packageName: Schema.String,
        editId: Schema.String,
        language: Schema.String,
        imageType: Schema.Literals([
          'appImageTypeUnspecified',
          'phoneScreenshots',
          'sevenInchScreenshots',
          'tenInchScreenshots',
          'tvScreenshots',
          'wearScreenshots',
          'icon',
          'featureGraphic',
          'tvBanner',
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
    response: Schema.toStandardSchemaV1(ImagesListResponseSchema),
  })

export const postAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        packageName: Schema.String,
        editId: Schema.String,
        language: Schema.String,
        imageType: Schema.Literals([
          'appImageTypeUnspecified',
          'phoneScreenshots',
          'sevenInchScreenshots',
          'tenInchScreenshots',
          'tvScreenshots',
          'wearScreenshots',
          'icon',
          'featureGraphic',
          'tvBanner',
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
    response: Schema.toStandardSchemaV1(ImagesUploadResponseSchema),
  })

export const deleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        packageName: Schema.String,
        editId: Schema.String,
        language: Schema.String,
        imageType: Schema.Literals([
          'appImageTypeUnspecified',
          'phoneScreenshots',
          'sevenInchScreenshots',
          'tenInchScreenshots',
          'tvScreenshots',
          'wearScreenshots',
          'icon',
          'featureGraphic',
          'tvBanner',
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
    response: Schema.toStandardSchemaV1(ImagesDeleteAllResponseSchema),
  })

export const deleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeImageIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        packageName: Schema.String,
        editId: Schema.String,
        language: Schema.String,
        imageType: Schema.Literals([
          'appImageTypeUnspecified',
          'phoneScreenshots',
          'sevenInchScreenshots',
          'tenInchScreenshots',
          'tvScreenshots',
          'wearScreenshots',
          'icon',
          'featureGraphic',
          'tvBanner',
        ]),
        imageId: Schema.String,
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
  })

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrackHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ packageName: Schema.String, editId: Schema.String, track: Schema.String }),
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
    response: Schema.toStandardSchemaV1(TestersSchema),
  })

export const putAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrackHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ packageName: Schema.String, editId: Schema.String, track: Schema.String }),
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
    json: Schema.toStandardSchemaV1(TestersSchema),
    response: Schema.toStandardSchemaV1(TestersSchema),
  })

export const patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrackHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ packageName: Schema.String, editId: Schema.String, track: Schema.String }),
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
    json: Schema.toStandardSchemaV1(TestersSchema),
    response: Schema.toStandardSchemaV1(TestersSchema),
  })

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ packageName: Schema.String, editId: Schema.String }),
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
  response: Schema.toStandardSchemaV1(TracksListResponseSchema),
})

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrackHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ packageName: Schema.String, editId: Schema.String, track: Schema.String }),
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
    response: Schema.toStandardSchemaV1(TrackSchema),
  })

export const putAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrackHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ packageName: Schema.String, editId: Schema.String, track: Schema.String }),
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
    json: Schema.toStandardSchemaV1(TrackSchema),
    response: Schema.toStandardSchemaV1(TrackSchema),
  })

export const patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrackHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ packageName: Schema.String, editId: Schema.String, track: Schema.String }),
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
    json: Schema.toStandardSchemaV1(TrackSchema),
    response: Schema.toStandardSchemaV1(TrackSchema),
  })

export const postAndroidpublisherV3ApplicationsPackageNameEditsEditIdCommitHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ packageName: Schema.String, editId: Schema.String }),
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
      changesNotSentForReview: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(AppEditSchema),
})

export const postAndroidpublisherV3ApplicationsPackageNameEditsEditIdValidateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ packageName: Schema.String, editId: Schema.String }),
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
    response: Schema.toStandardSchemaV1(AppEditSchema),
  })

export const getAndroidpublisherV3ApplicationsPackageNameGeneratedApksVersionCodeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        packageName: Schema.String,
        versionCode: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    response: Schema.toStandardSchemaV1(GeneratedApksListResponseSchema),
  })

export const getAndroidpublisherV3ApplicationsPackageNameGeneratedApksVersionCodeDownloadsDownloadIdDownloadHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        packageName: Schema.String,
        versionCode: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        downloadId: Schema.String,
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
  })

export const getAndroidpublisherV3ApplicationsPackageNameInappproductsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ packageName: Schema.String })),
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
      maxResults: Schema.optionalKey(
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
      startIndex: Schema.optionalKey(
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
      token: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(InappproductsListResponseSchema),
})

export const postAndroidpublisherV3ApplicationsPackageNameInappproductsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ packageName: Schema.String })),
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
      autoConvertMissingPrices: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(InAppProductSchema),
  response: Schema.toStandardSchemaV1(InAppProductSchema),
})

export const getAndroidpublisherV3ApplicationsPackageNameInappproductsSkuHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ packageName: Schema.String, sku: Schema.String }),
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
  response: Schema.toStandardSchemaV1(InAppProductSchema),
})

export const putAndroidpublisherV3ApplicationsPackageNameInappproductsSkuHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ packageName: Schema.String, sku: Schema.String }),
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
      allowMissing: Schema.optionalKey(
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
      autoConvertMissingPrices: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(InAppProductSchema),
  response: Schema.toStandardSchemaV1(InAppProductSchema),
})

export const deleteAndroidpublisherV3ApplicationsPackageNameInappproductsSkuHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ packageName: Schema.String, sku: Schema.String }),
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
  },
)

export const patchAndroidpublisherV3ApplicationsPackageNameInappproductsSkuHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ packageName: Schema.String, sku: Schema.String }),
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
      autoConvertMissingPrices: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(InAppProductSchema),
  response: Schema.toStandardSchemaV1(InAppProductSchema),
})

export const postAndroidpublisherV3ApplicationsPackageNameOrdersOrderIdRefundHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ packageName: Schema.String, orderId: Schema.String }),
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
        revoke: Schema.optionalKey(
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
      }),
    ),
  })

export const postAndroidpublisherV3ApplicationsPackageNamePricingConvertRegionPricesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ packageName: Schema.String })),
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
    json: Schema.toStandardSchemaV1(ConvertRegionPricesRequestSchema),
    response: Schema.toStandardSchemaV1(ConvertRegionPricesResponseSchema),
  })

export const getAndroidpublisherV3ApplicationsPackageNamePurchasesProductsProductIdTokensTokenHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ packageName: Schema.String, productId: Schema.String, token: Schema.String }),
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
    response: Schema.toStandardSchemaV1(ProductPurchaseSchema),
  })

export const postAndroidpublisherV3ApplicationsPackageNamePurchasesProductsProductIdTokensTokenAcknowledgeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ packageName: Schema.String, productId: Schema.String, token: Schema.String }),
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
    json: Schema.toStandardSchemaV1(ProductPurchasesAcknowledgeRequestSchema),
  })

export const postAndroidpublisherV3ApplicationsPackageNamePurchasesProductsProductIdTokensTokenConsumeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ packageName: Schema.String, productId: Schema.String, token: Schema.String }),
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
  })

export const getAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        packageName: Schema.String,
        subscriptionId: Schema.String,
        token: Schema.String,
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
    response: Schema.toStandardSchemaV1(SubscriptionPurchaseSchema),
  })

export const postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenAcknowledgeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        packageName: Schema.String,
        subscriptionId: Schema.String,
        token: Schema.String,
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
    json: Schema.toStandardSchemaV1(SubscriptionPurchasesAcknowledgeRequestSchema),
  })

export const postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenCancelHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        packageName: Schema.String,
        subscriptionId: Schema.String,
        token: Schema.String,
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
  })

export const postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenDeferHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        packageName: Schema.String,
        subscriptionId: Schema.String,
        token: Schema.String,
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
    json: Schema.toStandardSchemaV1(SubscriptionPurchasesDeferRequestSchema),
    response: Schema.toStandardSchemaV1(SubscriptionPurchasesDeferResponseSchema),
  })

export const postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenRefundHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        packageName: Schema.String,
        subscriptionId: Schema.String,
        token: Schema.String,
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
  })

export const postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenRevokeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        packageName: Schema.String,
        subscriptionId: Schema.String,
        token: Schema.String,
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
  })

export const getAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsv2TokensTokenHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ packageName: Schema.String, token: Schema.String }),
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
    response: Schema.toStandardSchemaV1(SubscriptionPurchaseV2Schema),
  })

export const getAndroidpublisherV3ApplicationsPackageNamePurchasesVoidedpurchasesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ packageName: Schema.String })),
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
        endTime: Schema.optionalKey(Schema.String),
        maxResults: Schema.optionalKey(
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
        startIndex: Schema.optionalKey(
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
        startTime: Schema.optionalKey(Schema.String),
        token: Schema.optionalKey(Schema.String),
        type: Schema.optionalKey(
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
      }),
    ),
    response: Schema.toStandardSchemaV1(VoidedPurchasesListResponseSchema),
  })

export const getAndroidpublisherV3ApplicationsPackageNameReviewsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ packageName: Schema.String })),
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
      maxResults: Schema.optionalKey(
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
      startIndex: Schema.optionalKey(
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
      token: Schema.optionalKey(Schema.String),
      translationLanguage: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReviewsListResponseSchema),
})

export const getAndroidpublisherV3ApplicationsPackageNameReviewsReviewIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ packageName: Schema.String, reviewId: Schema.String }),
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
      translationLanguage: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReviewSchema),
})

export const postAndroidpublisherV3ApplicationsPackageNameReviewsReviewIdReplyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ packageName: Schema.String, reviewId: Schema.String }),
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
    json: Schema.toStandardSchemaV1(ReviewsReplyRequestSchema),
    response: Schema.toStandardSchemaV1(ReviewsReplyResponseSchema),
  })

export const getAndroidpublisherV3ApplicationsPackageNameSubscriptionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ packageName: Schema.String })),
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
      showArchived: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(ListSubscriptionsResponseSchema),
})

export const postAndroidpublisherV3ApplicationsPackageNameSubscriptionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ packageName: Schema.String })),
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
      productId: Schema.optionalKey(Schema.String),
      'regionsVersion.version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SubscriptionSchema),
  response: Schema.toStandardSchemaV1(SubscriptionSchema),
})

export const getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ packageName: Schema.String, productId: Schema.String }),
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
    response: Schema.toStandardSchemaV1(SubscriptionSchema),
  })

export const deleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ packageName: Schema.String, productId: Schema.String }),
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
  })

export const patchAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ packageName: Schema.String, productId: Schema.String }),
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
        'regionsVersion.version': Schema.optionalKey(Schema.String),
        updateMask: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(SubscriptionSchema),
    response: Schema.toStandardSchemaV1(SubscriptionSchema),
  })

export const deleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        packageName: Schema.String,
        productId: Schema.String,
        basePlanId: Schema.String,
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
  })

export const getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        packageName: Schema.String,
        productId: Schema.String,
        basePlanId: Schema.String,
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
    response: Schema.toStandardSchemaV1(ListSubscriptionOffersResponseSchema),
  })

export const postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        packageName: Schema.String,
        productId: Schema.String,
        basePlanId: Schema.String,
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
        offerId: Schema.optionalKey(Schema.String),
        'regionsVersion.version': Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(SubscriptionOfferSchema),
    response: Schema.toStandardSchemaV1(SubscriptionOfferSchema),
  })

export const getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        packageName: Schema.String,
        productId: Schema.String,
        basePlanId: Schema.String,
        offerId: Schema.String,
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
    response: Schema.toStandardSchemaV1(SubscriptionOfferSchema),
  })

export const deleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        packageName: Schema.String,
        productId: Schema.String,
        basePlanId: Schema.String,
        offerId: Schema.String,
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
  })

export const patchAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        packageName: Schema.String,
        productId: Schema.String,
        basePlanId: Schema.String,
        offerId: Schema.String,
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
        'regionsVersion.version': Schema.optionalKey(Schema.String),
        updateMask: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(SubscriptionOfferSchema),
    response: Schema.toStandardSchemaV1(SubscriptionOfferSchema),
  })

export const postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdActivateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        packageName: Schema.String,
        productId: Schema.String,
        basePlanId: Schema.String,
        offerId: Schema.String,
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
    json: Schema.toStandardSchemaV1(ActivateSubscriptionOfferRequestSchema),
    response: Schema.toStandardSchemaV1(SubscriptionOfferSchema),
  })

export const postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdDeactivateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        packageName: Schema.String,
        productId: Schema.String,
        basePlanId: Schema.String,
        offerId: Schema.String,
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
    json: Schema.toStandardSchemaV1(DeactivateSubscriptionOfferRequestSchema),
    response: Schema.toStandardSchemaV1(SubscriptionOfferSchema),
  })

export const postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdActivateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        packageName: Schema.String,
        productId: Schema.String,
        basePlanId: Schema.String,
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
    json: Schema.toStandardSchemaV1(ActivateBasePlanRequestSchema),
    response: Schema.toStandardSchemaV1(SubscriptionSchema),
  })

export const postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdDeactivateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        packageName: Schema.String,
        productId: Schema.String,
        basePlanId: Schema.String,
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
    json: Schema.toStandardSchemaV1(DeactivateBasePlanRequestSchema),
    response: Schema.toStandardSchemaV1(SubscriptionSchema),
  })

export const postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdMigratePricesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        packageName: Schema.String,
        productId: Schema.String,
        basePlanId: Schema.String,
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
    json: Schema.toStandardSchemaV1(MigrateBasePlanPricesRequestSchema),
    response: Schema.toStandardSchemaV1(MigrateBasePlanPricesResponseSchema),
  })

export const postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdArchiveHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ packageName: Schema.String, productId: Schema.String }),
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
    json: Schema.toStandardSchemaV1(ArchiveSubscriptionRequestSchema),
    response: Schema.toStandardSchemaV1(SubscriptionSchema),
  })

export const getAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ packageName: Schema.String, versionCode: Schema.String }),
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
    response: Schema.toStandardSchemaV1(SystemApksListResponseSchema),
  })

export const postAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ packageName: Schema.String, versionCode: Schema.String }),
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
    json: Schema.toStandardSchemaV1(VariantSchema),
    response: Schema.toStandardSchemaV1(VariantSchema),
  })

export const getAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsVariantIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        packageName: Schema.String,
        versionCode: Schema.String,
        variantId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    response: Schema.toStandardSchemaV1(VariantSchema),
  })

export const getAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsVariantIdDownloadHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        packageName: Schema.String,
        versionCode: Schema.String,
        variantId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  })

export const getAndroidpublisherV3NameHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(ExternalTransactionSchema),
})

export const deleteAndroidpublisherV3NameHandler = defineHandler({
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
})

export const patchAndroidpublisherV3NameHandler = defineHandler({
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
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(UserSchema),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const postAndroidpublisherV3NameRefundHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(RefundExternalTransactionRequestSchema),
  response: Schema.toStandardSchemaV1(ExternalTransactionSchema),
})

export const postAndroidpublisherV3ParentExternalTransactionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      externalTransactionId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ExternalTransactionSchema),
  response: Schema.toStandardSchemaV1(ExternalTransactionSchema),
})

export const postAndroidpublisherV3ParentGrantsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
  json: Schema.toStandardSchemaV1(GrantSchema),
  response: Schema.toStandardSchemaV1(GrantSchema),
})

export const getAndroidpublisherV3ParentUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
  response: Schema.toStandardSchemaV1(ListUsersResponseSchema),
})

export const postAndroidpublisherV3ParentUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
