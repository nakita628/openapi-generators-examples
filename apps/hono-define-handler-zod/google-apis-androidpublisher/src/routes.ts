import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const TargetingRuleScopeSchema = z
  .object({
    specificSubscriptionInApp: z
      .string()
      .meta({
        description:
          'The scope of the current targeting rule is the subscription with the specified subscription ID. Must be a subscription within the same parent app.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Defines the scope of subscriptions which a targeting rule can match to target offers to users based on past or current entitlement.',
  })

export type TargetingRuleScope = z.infer<typeof TargetingRuleScopeSchema>

export const AcquisitionTargetingRuleSchema = z
  .object({
    scope: TargetingRuleScopeSchema.meta({
      description:
        'Required. The scope of subscriptions this rule considers. Only allows "this subscription" and "any subscription in app".',
    }).exactOptional(),
  })
  .meta({ description: 'Represents a targeting rule of the form: User never had {scope} before.' })

export type AcquisitionTargetingRule = z.infer<typeof AcquisitionTargetingRuleSchema>

export const ActivateBasePlanRequestSchema = z
  .object({})
  .meta({ description: 'Request message for ActivateBasePlan.' })

export type ActivateBasePlanRequest = z.infer<typeof ActivateBasePlanRequestSchema>

export const ActivateSubscriptionOfferRequestSchema = z
  .object({})
  .meta({ description: 'Request message for ActivateSubscriptionOffer.' })

export type ActivateSubscriptionOfferRequest = z.infer<
  typeof ActivateSubscriptionOfferRequestSchema
>

export const ApkBinarySchema = z
  .object({
    sha1: z
      .string()
      .meta({
        description:
          'A sha1 hash of the APK payload, encoded as a hex string and matching the output of the sha1sum command.',
      })
      .exactOptional(),
    sha256: z
      .string()
      .meta({
        description:
          'A sha256 hash of the APK payload, encoded as a hex string and matching the output of the sha256sum command.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents the binary payload of an APK.' })

export type ApkBinary = z.infer<typeof ApkBinarySchema>

export const ApkSchema = z
  .object({
    binary: ApkBinarySchema.meta({
      description: 'Information about the binary payload of this APK.',
    }).exactOptional(),
    versionCode: z
      .int32()
      .meta({ description: 'The version code of the APK, as specified in the manifest file.' })
      .exactOptional(),
  })
  .meta({ description: 'Information about an APK. The resource for ApksService.' })

export type Apk = z.infer<typeof ApkSchema>

export const UsesPermissionSchema = z
  .object({
    maxSdkVersion: z
      .int32()
      .meta({
        description: 'Optionally, the maximum SDK version for which the permission is required.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the permission requested.' }).exactOptional(),
  })
  .meta({ description: 'A permission used by this APK.' })

export type UsesPermission = z.infer<typeof UsesPermissionSchema>

export const ExternallyHostedApkSchema = z
  .object({
    applicationLabel: z.string().meta({ description: 'The application label.' }).exactOptional(),
    certificateBase64s: z
      .array(z.string())
      .meta({
        description:
          'A certificate (or array of certificates if a certificate-chain is used) used to sign this APK, represented as a base64 encoded byte array.',
      })
      .exactOptional(),
    externallyHostedUrl: z
      .string()
      .meta({ description: 'The URL at which the APK is hosted. This must be an https URL.' })
      .exactOptional(),
    fileSha1Base64: z
      .string()
      .meta({
        description: 'The sha1 checksum of this APK, represented as a base64 encoded byte array.',
      })
      .exactOptional(),
    fileSha256Base64: z
      .string()
      .meta({
        description: 'The sha256 checksum of this APK, represented as a base64 encoded byte array.',
      })
      .exactOptional(),
    fileSize: z
      .string()
      .meta({ description: 'The file size in bytes of this APK.' })
      .exactOptional(),
    iconBase64: z
      .string()
      .meta({ description: 'The icon image from the APK, as a base64 encoded byte array.' })
      .exactOptional(),
    maximumSdk: z
      .int32()
      .meta({ description: 'The maximum SDK supported by this APK (optional).' })
      .exactOptional(),
    minimumSdk: z
      .int32()
      .meta({ description: 'The minimum SDK targeted by this APK.' })
      .exactOptional(),
    nativeCodes: z
      .array(z.string())
      .meta({ description: 'The native code environments supported by this APK (optional).' })
      .exactOptional(),
    packageName: z.string().meta({ description: 'The package name.' }).exactOptional(),
    usesFeatures: z
      .array(z.string())
      .meta({ description: 'The features required by this APK (optional).' })
      .exactOptional(),
    usesPermissions: z
      .array(UsesPermissionSchema)
      .meta({ description: 'The permissions requested by this APK.' })
      .exactOptional(),
    versionCode: z.int32().meta({ description: 'The version code of this APK.' }).exactOptional(),
    versionName: z.string().meta({ description: 'The version name of this APK.' }).exactOptional(),
  })
  .meta({
    description:
      'Defines an APK available for this application that is hosted externally and not uploaded to Google Play. This function is only available to organizations using Managed Play whose application is configured to restrict distribution to the organizations.',
  })

export type ExternallyHostedApk = z.infer<typeof ExternallyHostedApkSchema>

export const ApksAddExternallyHostedRequestSchema = z
  .object({
    externallyHostedApk: ExternallyHostedApkSchema.meta({
      description: 'The definition of the externally-hosted APK and where it is located.',
    }).exactOptional(),
  })
  .meta({ description: 'Request to create a new externally hosted APK.' })

export type ApksAddExternallyHostedRequest = z.infer<typeof ApksAddExternallyHostedRequestSchema>

export const ApksAddExternallyHostedResponseSchema = z
  .object({
    externallyHostedApk: ExternallyHostedApkSchema.meta({
      description: 'The definition of the externally-hosted APK and where it is located.',
    }).exactOptional(),
  })
  .meta({ description: 'Response for creating a new externally hosted APK.' })

export type ApksAddExternallyHostedResponse = z.infer<typeof ApksAddExternallyHostedResponseSchema>

export const ApksListResponseSchema = z
  .object({
    apks: z.array(ApkSchema).meta({ description: 'All APKs.' }).exactOptional(),
    kind: z
      .string()
      .meta({ description: 'The kind of this response ("androidpublisher#apksListResponse").' })
      .exactOptional(),
  })
  .meta({ description: 'Response listing all APKs.' })

export type ApksListResponse = z.infer<typeof ApksListResponseSchema>

export const AppDetailsSchema = z
  .object({
    contactEmail: z
      .string()
      .meta({ description: 'The user-visible support email for this app.' })
      .exactOptional(),
    contactPhone: z
      .string()
      .meta({ description: 'The user-visible support telephone number for this app.' })
      .exactOptional(),
    contactWebsite: z
      .string()
      .meta({ description: 'The user-visible website for this app.' })
      .exactOptional(),
    defaultLanguage: z
      .string()
      .meta({ description: 'Default language code, in BCP 47 format (eg "en-US").' })
      .exactOptional(),
  })
  .meta({ description: 'The app details. The resource for DetailsService.' })

export type AppDetails = z.infer<typeof AppDetailsSchema>

export const AppEditSchema = z
  .object({
    expiryTimeSeconds: z
      .string()
      .meta({
        description:
          'Output only. The time (as seconds since Epoch) at which the edit will expire and will be no longer valid for use.',
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'Output only. Identifier of the edit. Can be used in subsequent API calls.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'An app edit. The resource for EditsService.' })

export type AppEdit = z.infer<typeof AppEditSchema>

export const ArchiveSubscriptionRequestSchema = z
  .object({})
  .meta({ description: 'Request message for ArchiveSubscription.' })

export type ArchiveSubscriptionRequest = z.infer<typeof ArchiveSubscriptionRequestSchema>

export const AutoRenewingBasePlanTypeSchema = z
  .object({
    billingPeriodDuration: z
      .string()
      .meta({
        description:
          'Required. Subscription period, specified in ISO 8601 format. For a list of acceptable billing periods, refer to the help center.',
      })
      .exactOptional(),
    gracePeriodDuration: z
      .string()
      .meta({
        description:
          'Grace period of the subscription, specified in ISO 8601 format. Acceptable values are P0D (zero days), P3D (3 days), P7D (7 days), P14D (14 days), and P30D (30 days). If not specified, a default value will be used based on the recurring period duration.',
      })
      .exactOptional(),
    legacyCompatible: z
      .boolean()
      .meta({
        description:
          'Whether the renewing base plan is backward compatible. The backward compatible base plan is returned by the Google Play Billing Library deprecated method querySkuDetailsAsync(). Only one renewing base plan can be marked as legacy compatible for a given subscription.',
      })
      .exactOptional(),
    legacyCompatibleSubscriptionOfferId: z
      .string()
      .meta({
        description:
          'Subscription offer id which is legacy compatible. The backward compatible subscription offer is returned by the Google Play Billing Library deprecated method querySkuDetailsAsync(). Only one subscription offer can be marked as legacy compatible for a given renewing base plan. To have no Subscription offer as legacy compatible set this field as empty string.',
      })
      .exactOptional(),
    prorationMode: z
      .enum([
        'SUBSCRIPTION_PRORATION_MODE_UNSPECIFIED',
        'SUBSCRIPTION_PRORATION_MODE_CHARGE_ON_NEXT_BILLING_DATE',
        'SUBSCRIPTION_PRORATION_MODE_CHARGE_FULL_PRICE_IMMEDIATELY',
      ])
      .meta({
        description:
          'The proration mode for the base plan determines what happens when a user switches to this plan from another base plan. If unspecified, defaults to CHARGE_ON_NEXT_BILLING_DATE.',
      })
      .exactOptional(),
    resubscribeState: z
      .enum([
        'RESUBSCRIBE_STATE_UNSPECIFIED',
        'RESUBSCRIBE_STATE_ACTIVE',
        'RESUBSCRIBE_STATE_INACTIVE',
      ])
      .meta({
        description:
          'Whether users should be able to resubscribe to this base plan in Google Play surfaces. Defaults to RESUBSCRIBE_STATE_ACTIVE if not specified.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a base plan that automatically renews at the end of its subscription period.',
  })

export type AutoRenewingBasePlanType = z.infer<typeof AutoRenewingBasePlanTypeSchema>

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

export const SubscriptionItemPriceChangeDetailsSchema = z
  .object({
    expectedNewPriceChargeTime: z
      .string()
      .meta({
        description:
          'The renewal time at which the price change will become effective for the user. This is subject to change(to a future time) due to cases where the renewal time shifts like pause.',
      })
      .exactOptional(),
    newPrice: MoneySchema.meta({
      description: 'New recurring price for the subscription item.',
    }).exactOptional(),
    priceChangeMode: z
      .enum(['PRICE_CHANGE_MODE_UNSPECIFIED', 'PRICE_DECREASE', 'PRICE_INCREASE'])
      .meta({
        description: 'Price change mode specifies how the subscription item price is changing.',
      })
      .exactOptional(),
    priceChangeState: z
      .enum(['PRICE_CHANGE_STATE_UNSPECIFIED', 'OUTSTANDING', 'CONFIRMED', 'APPLIED'])
      .meta({ description: 'State the price change is currently in.' })
      .exactOptional(),
  })
  .meta({ description: 'Price change related information of a subscription item.' })

export type SubscriptionItemPriceChangeDetails = z.infer<
  typeof SubscriptionItemPriceChangeDetailsSchema
>

export const AutoRenewingPlanSchema = z
  .object({
    autoRenewEnabled: z
      .boolean()
      .meta({
        description:
          'If the subscription is currently set to auto-renew, e.g. the user has not canceled the subscription',
      })
      .exactOptional(),
    priceChangeDetails: SubscriptionItemPriceChangeDetailsSchema.meta({
      description:
        'The information of the last price change for the item since subscription signup.',
    }).exactOptional(),
  })
  .meta({ description: 'Information related to an auto renewing plan.' })

export type AutoRenewingPlan = z.infer<typeof AutoRenewingPlanSchema>

export const OfferTagSchema = z
  .object({
    tag: z
      .string()
      .meta({
        description:
          'Must conform with RFC-1034. That is, this string can only contain lower-case letters (a-z), numbers (0-9), and hyphens (-), and be at most 20 characters.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Represents a custom tag specified for base plans and subscription offers.',
  })

export type OfferTag = z.infer<typeof OfferTagSchema>

export const OtherRegionsBasePlanConfigSchema = z
  .object({
    eurPrice: MoneySchema.meta({
      description: 'Required. Price in EUR to use for any new locations Play may launch in.',
    }).exactOptional(),
    newSubscriberAvailability: z
      .boolean()
      .meta({
        description:
          'Whether the base plan is available for new subscribers in any new locations Play may launch in. If not specified, this will default to false.',
      })
      .exactOptional(),
    usdPrice: MoneySchema.meta({
      description: 'Required. Price in USD to use for any new locations Play may launch in.',
    }).exactOptional(),
  })
  .meta({ description: 'Pricing information for any new locations Play may launch in.' })

export type OtherRegionsBasePlanConfig = z.infer<typeof OtherRegionsBasePlanConfigSchema>

export const PrepaidBasePlanTypeSchema = z
  .object({
    billingPeriodDuration: z
      .string()
      .meta({
        description:
          'Required. Subscription period, specified in ISO 8601 format. For a list of acceptable billing periods, refer to the help center.',
      })
      .exactOptional(),
    timeExtension: z
      .enum(['TIME_EXTENSION_UNSPECIFIED', 'TIME_EXTENSION_ACTIVE', 'TIME_EXTENSION_INACTIVE'])
      .meta({
        description:
          'Whether users should be able to extend this prepaid base plan in Google Play surfaces. Defaults to TIME_EXTENSION_ACTIVE if not specified.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a base plan that does not automatically renew at the end of the base plan, and must be manually renewed by the user.',
  })

export type PrepaidBasePlanType = z.infer<typeof PrepaidBasePlanTypeSchema>

export const RegionalBasePlanConfigSchema = z
  .object({
    newSubscriberAvailability: z
      .boolean()
      .meta({
        description:
          'Whether the base plan in the specified region is available for new subscribers. Existing subscribers will not have their subscription canceled if this value is set to false. If not specified, this will default to false.',
      })
      .exactOptional(),
    price: MoneySchema.meta({
      description:
        'The price of the base plan in the specified region. Must be set if the base plan is available to new subscribers. Must be set in the currency that is linked to the specified region.',
    }).exactOptional(),
    regionCode: z
      .string()
      .meta({
        description:
          'Required. Region code this configuration applies to, as defined by ISO 3166-2, e.g. "US".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for a base plan specific to a region.' })

export type RegionalBasePlanConfig = z.infer<typeof RegionalBasePlanConfigSchema>

export const BasePlanSchema = z
  .object({
    autoRenewingBasePlanType: AutoRenewingBasePlanTypeSchema.meta({
      description: 'Set when the base plan automatically renews at a regular interval.',
    }).exactOptional(),
    basePlanId: z
      .string()
      .meta({
        description:
          'Required. Immutable. The unique identifier of this base plan. Must be unique within the subscription, and conform with RFC-1034. That is, this ID can only contain lower-case letters (a-z), numbers (0-9), and hyphens (-), and be at most 63 characters.',
      })
      .exactOptional(),
    offerTags: z
      .array(OfferTagSchema)
      .meta({
        description:
          'List of up to 20 custom tags specified for this base plan, and returned to the app through the billing library. Subscription offers for this base plan will also receive these offer tags in the billing library.',
      })
      .exactOptional(),
    otherRegionsConfig: OtherRegionsBasePlanConfigSchema.meta({
      description:
        'Pricing information for any new locations Play may launch in the future. If omitted, the BasePlan will not be automatically available any new locations Play may launch in the future.',
    }).exactOptional(),
    prepaidBasePlanType: PrepaidBasePlanTypeSchema.meta({
      description:
        'Set when the base plan does not automatically renew at the end of the billing period.',
    }).exactOptional(),
    regionalConfigs: z
      .array(RegionalBasePlanConfigSchema)
      .meta({ description: 'Region-specific information for this base plan.' })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'DRAFT', 'ACTIVE', 'INACTIVE'])
      .meta({
        description:
          "Output only. The state of the base plan, i.e. whether it's active. Draft and inactive base plans can be activated or deleted. Active base plans can be made inactive. Inactive base plans can be canceled. This field cannot be changed by updating the resource. Use the dedicated endpoints instead.",
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A single base plan for a subscription.' })

export type BasePlan = z.infer<typeof BasePlanSchema>

export const BundleSchema = z
  .object({
    sha1: z
      .string()
      .meta({
        description:
          'A sha1 hash of the upload payload, encoded as a hex string and matching the output of the sha1sum command.',
      })
      .exactOptional(),
    sha256: z
      .string()
      .meta({
        description:
          'A sha256 hash of the upload payload, encoded as a hex string and matching the output of the sha256sum command.',
      })
      .exactOptional(),
    versionCode: z
      .int32()
      .meta({
        description:
          "The version code of the Android App Bundle, as specified in the Android App Bundle's base module APK manifest file.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Information about an app bundle. The resource for BundlesService.' })

export type Bundle = z.infer<typeof BundleSchema>

export const BundlesListResponseSchema = z
  .object({
    bundles: z.array(BundleSchema).meta({ description: 'All app bundles.' }).exactOptional(),
    kind: z
      .string()
      .meta({ description: 'The kind of this response ("androidpublisher#bundlesListResponse").' })
      .exactOptional(),
  })
  .meta({ description: 'Response listing all app bundles.' })

export type BundlesListResponse = z.infer<typeof BundlesListResponseSchema>

export const CancelSurveyResultSchema = z
  .object({
    reason: z
      .enum([
        'CANCEL_SURVEY_REASON_UNSPECIFIED',
        'CANCEL_SURVEY_REASON_NOT_ENOUGH_USAGE',
        'CANCEL_SURVEY_REASON_TECHNICAL_ISSUES',
        'CANCEL_SURVEY_REASON_COST_RELATED',
        'CANCEL_SURVEY_REASON_FOUND_BETTER_APP',
        'CANCEL_SURVEY_REASON_OTHERS',
      ])
      .meta({ description: 'The reason the user selected in the cancel survey.' })
      .exactOptional(),
    reasonUserInput: z
      .string()
      .meta({
        description:
          "Only set for CANCEL_SURVEY_REASON_OTHERS. This is the user's freeform response to the survey.",
      })
      .exactOptional(),
  })
  .meta({
    description: 'Result of the cancel survey when the subscription was canceled by the user.',
  })

export type CancelSurveyResult = z.infer<typeof CancelSurveyResultSchema>

export const DeveloperInitiatedCancellationSchema = z
  .object({})
  .meta({ description: 'Information specific to cancellations initiated by developers.' })

export type DeveloperInitiatedCancellation = z.infer<typeof DeveloperInitiatedCancellationSchema>

export const ReplacementCancellationSchema = z
  .object({})
  .meta({
    description: 'Information specific to cancellations caused by subscription replacement.',
  })

export type ReplacementCancellation = z.infer<typeof ReplacementCancellationSchema>

export const SystemInitiatedCancellationSchema = z
  .object({})
  .meta({ description: 'Information specific to cancellations initiated by Google system.' })

export type SystemInitiatedCancellation = z.infer<typeof SystemInitiatedCancellationSchema>

export const UserInitiatedCancellationSchema = z
  .object({
    cancelSurveyResult: CancelSurveyResultSchema.meta({
      description:
        'Information provided by the user when they complete the subscription cancellation flow (cancellation reason survey).',
    }).exactOptional(),
    cancelTime: z
      .string()
      .meta({
        description:
          'The time at which the subscription was canceled by the user. The user might still have access to the subscription after this time. Use line_items.expiry_time to determine if a user still has access.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information specific to cancellations initiated by users.' })

export type UserInitiatedCancellation = z.infer<typeof UserInitiatedCancellationSchema>

export const CanceledStateContextSchema = z
  .object({
    developerInitiatedCancellation: DeveloperInitiatedCancellationSchema.meta({
      description: 'Subscription was canceled by the developer.',
    }).exactOptional(),
    replacementCancellation: ReplacementCancellationSchema.meta({
      description: 'Subscription was replaced by a new subscription.',
    }).exactOptional(),
    systemInitiatedCancellation: SystemInitiatedCancellationSchema.meta({
      description:
        'Subscription was canceled by the system, for example because of a billing problem.',
    }).exactOptional(),
    userInitiatedCancellation: UserInitiatedCancellationSchema.meta({
      description: 'Subscription was canceled by user.',
    }).exactOptional(),
  })
  .meta({ description: 'Information specific to a subscription in canceled state.' })

export type CanceledStateContext = z.infer<typeof CanceledStateContextSchema>

export const TimestampSchema = z
  .object({
    nanos: z
      .int32()
      .meta({
        description:
          'Non-negative fractions of a second at nanosecond resolution. Must be from 0 to 999,999,999 inclusive.',
      })
      .exactOptional(),
    seconds: z
      .string()
      .meta({ description: 'Represents seconds of UTC time since Unix epoch.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A Timestamp represents a point in time independent of any time zone or local calendar, encoded as a count of seconds and fractions of seconds at nanosecond resolution. The count is relative to an epoch at UTC midnight on January 1, 1970.',
  })

export type Timestamp = z.infer<typeof TimestampSchema>

export const DeveloperCommentSchema = z
  .object({
    lastModified: TimestampSchema.meta({
      description: 'The last time at which this comment was updated.',
    }).exactOptional(),
    text: z
      .string()
      .meta({ description: 'The content of the comment, i.e. reply body.' })
      .exactOptional(),
  })
  .meta({ description: 'Developer entry from conversation between user and developer.' })

export type DeveloperComment = z.infer<typeof DeveloperCommentSchema>

export const DeviceMetadataSchema = z
  .object({
    cpuMake: z.string().meta({ description: 'Device CPU make, e.g. "Qualcomm"' }).exactOptional(),
    cpuModel: z.string().meta({ description: 'Device CPU model, e.g. "MSM8974"' }).exactOptional(),
    deviceClass: z.string().meta({ description: 'Device class (e.g. tablet)' }).exactOptional(),
    glEsVersion: z.int32().meta({ description: 'OpenGL version' }).exactOptional(),
    manufacturer: z
      .string()
      .meta({ description: 'Device manufacturer (e.g. Motorola)' })
      .exactOptional(),
    nativePlatform: z
      .string()
      .meta({ description: 'Comma separated list of native platforms (e.g. "arm", "arm7")' })
      .exactOptional(),
    productName: z.string().meta({ description: 'Device model name (e.g. Droid)' }).exactOptional(),
    ramMb: z.int32().meta({ description: 'Device RAM in Megabytes, e.g. "2048"' }).exactOptional(),
    screenDensityDpi: z.int32().meta({ description: 'Screen density in DPI' }).exactOptional(),
    screenHeightPx: z.int32().meta({ description: 'Screen height in pixels' }).exactOptional(),
    screenWidthPx: z.int32().meta({ description: 'Screen width in pixels' }).exactOptional(),
  })
  .meta({ description: "Characteristics of the user's device." })

export type DeviceMetadata = z.infer<typeof DeviceMetadataSchema>

export const UserCommentSchema = z
  .object({
    androidOsVersion: z
      .int32()
      .meta({
        description:
          "Integer Android SDK version of the user's device at the time the review was written, e.g. 23 is Marshmallow. May be absent.",
      })
      .exactOptional(),
    appVersionCode: z
      .int32()
      .meta({
        description:
          'Integer version code of the app as installed at the time the review was written. May be absent.',
      })
      .exactOptional(),
    appVersionName: z
      .string()
      .meta({
        description:
          'String version name of the app as installed at the time the review was written. May be absent.',
      })
      .exactOptional(),
    device: z
      .string()
      .meta({
        description: "Codename for the reviewer's device, e.g. klte, flounder. May be absent.",
      })
      .exactOptional(),
    deviceMetadata: DeviceMetadataSchema.meta({
      description: "Information about the characteristics of the user's device.",
    }).exactOptional(),
    lastModified: TimestampSchema.meta({
      description: 'The last time at which this comment was updated.',
    }).exactOptional(),
    originalText: z
      .string()
      .meta({
        description:
          'Untranslated text of the review, where the review was translated. If the review was not translated this is left blank.',
      })
      .exactOptional(),
    reviewerLanguage: z
      .string()
      .meta({
        description:
          'Language code for the reviewer. This is taken from the device settings so is not guaranteed to match the language the review is written in. May be absent.',
      })
      .exactOptional(),
    starRating: z
      .int32()
      .meta({ description: 'The star rating associated with the review, from 1 to 5.' })
      .exactOptional(),
    text: z
      .string()
      .meta({
        description:
          'The content of the comment, i.e. review body. In some cases users have been able to write a review with separate title and body; in those cases the title and body are concatenated and separated by a tab character.',
      })
      .exactOptional(),
    thumbsDownCount: z
      .int32()
      .meta({ description: 'Number of users who have given this review a thumbs down.' })
      .exactOptional(),
    thumbsUpCount: z
      .int32()
      .meta({ description: 'Number of users who have given this review a thumbs up.' })
      .exactOptional(),
  })
  .meta({ description: 'User entry from conversation between user and developer.' })

export type UserComment = z.infer<typeof UserCommentSchema>

export const CommentSchema = z
  .object({
    developerComment: DeveloperCommentSchema.meta({
      description: 'A comment from a developer.',
    }).exactOptional(),
    userComment: UserCommentSchema.meta({ description: 'A comment from a user.' }).exactOptional(),
  })
  .meta({ description: 'An entry of conversation between user and developer.' })

export type Comment = z.infer<typeof CommentSchema>

export const ConvertRegionPricesRequestSchema = z
  .object({
    price: MoneySchema.meta({
      description: 'The intital price to convert other regions from. Tax exclusive.',
    }).exactOptional(),
  })
  .meta({ description: 'Request message for ConvertRegionPrices.' })

export type ConvertRegionPricesRequest = z.infer<typeof ConvertRegionPricesRequestSchema>

export const ConvertedOtherRegionsPriceSchema = z
  .object({
    eurPrice: MoneySchema.meta({
      description: 'Price in EUR to use for the "Other regions" location exclusive of taxes.',
    }).exactOptional(),
    usdPrice: MoneySchema.meta({
      description: 'Price in USD to use for the "Other regions" location exclusive of taxes.',
    }).exactOptional(),
  })
  .meta({ description: 'Converted other regions prices.' })

export type ConvertedOtherRegionsPrice = z.infer<typeof ConvertedOtherRegionsPriceSchema>

export const ConvertedRegionPriceSchema = z
  .object({
    price: MoneySchema.meta({ description: 'The converted price tax inclusive.' }).exactOptional(),
    regionCode: z.string().meta({ description: 'The region code of the region.' }).exactOptional(),
    taxAmount: MoneySchema.meta({
      description: 'The tax amount of the converted price.',
    }).exactOptional(),
  })
  .meta({ description: 'A converted region price.' })

export type ConvertedRegionPrice = z.infer<typeof ConvertedRegionPriceSchema>

export const ConvertRegionPricesResponseSchema = z
  .object({
    convertedOtherRegionsPrice: ConvertedOtherRegionsPriceSchema.meta({
      description:
        "Converted other regions prices in USD and EUR, to use for countries where Play doesn't support a country's local currency.",
    }).exactOptional(),
    convertedRegionPrices: z
      .record(z.string(), ConvertedRegionPriceSchema)
      .meta({ description: 'Map from region code to converted region price.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ConvertRegionPrices.' })

export type ConvertRegionPricesResponse = z.infer<typeof ConvertRegionPricesResponseSchema>

export const CountryTargetingSchema = z
  .object({
    countries: z
      .array(z.string())
      .meta({
        description:
          'Countries to target, specified as two letter [CLDR codes](https://unicode.org/cldr/charts/latest/supplemental/territory_containment_un_m_49.html).',
      })
      .exactOptional(),
    includeRestOfWorld: z
      .boolean()
      .meta({ description: 'Include "rest of world" as well as explicitly targeted countries.' })
      .exactOptional(),
  })
  .meta({ description: 'Country targeting specification.' })

export type CountryTargeting = z.infer<typeof CountryTargetingSchema>

export const DeactivateBasePlanRequestSchema = z
  .object({})
  .meta({ description: 'Request message for DeactivateBasePlan.' })

export type DeactivateBasePlanRequest = z.infer<typeof DeactivateBasePlanRequestSchema>

export const DeactivateSubscriptionOfferRequestSchema = z
  .object({})
  .meta({ description: 'Request message for DeactivateSubscriptionOffer.' })

export type DeactivateSubscriptionOfferRequest = z.infer<
  typeof DeactivateSubscriptionOfferRequestSchema
>

export const DeobfuscationFileSchema = z
  .object({
    symbolType: z
      .enum(['deobfuscationFileTypeUnspecified', 'proguard', 'nativeCode'])
      .meta({ description: 'The type of the deobfuscation file.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a deobfuscation file.' })

export type DeobfuscationFile = z.infer<typeof DeobfuscationFileSchema>

export const DeobfuscationFilesUploadResponseSchema = z
  .object({
    deobfuscationFile: DeobfuscationFileSchema.meta({
      description: 'The uploaded Deobfuscation File configuration.',
    }).exactOptional(),
  })
  .meta({ description: 'Responses for the upload.' })

export type DeobfuscationFilesUploadResponse = z.infer<
  typeof DeobfuscationFilesUploadResponseSchema
>

export const DeviceRamSchema = z
  .object({
    maxBytes: z
      .string()
      .meta({ description: 'Maximum RAM in bytes (bound excluded).' })
      .exactOptional(),
    minBytes: z
      .string()
      .meta({ description: 'Minimum RAM in bytes (bound included).' })
      .exactOptional(),
  })
  .meta({ description: "Conditions about a device's RAM capabilities." })

export type DeviceRam = z.infer<typeof DeviceRamSchema>

export const DeviceIdSchema = z
  .object({
    buildBrand: z.string().meta({ description: 'Value of Build.BRAND.' }).exactOptional(),
    buildDevice: z.string().meta({ description: 'Value of Build.DEVICE.' }).exactOptional(),
  })
  .meta({ description: 'Identifier of a device.' })

export type DeviceId = z.infer<typeof DeviceIdSchema>

export const SystemFeatureSchema = z
  .object({ name: z.string().meta({ description: 'The name of the feature.' }).exactOptional() })
  .meta({ description: 'Representation of a system feature.' })

export type SystemFeature = z.infer<typeof SystemFeatureSchema>

export const DeviceSelectorSchema = z
  .object({
    deviceRam: DeviceRamSchema.meta({
      description: "Conditions on the device's RAM.",
    }).exactOptional(),
    excludedDeviceIds: z
      .array(DeviceIdSchema)
      .meta({
        description:
          'Device models excluded by this selector, even if they match all other conditions.',
      })
      .exactOptional(),
    forbiddenSystemFeatures: z
      .array(SystemFeatureSchema)
      .meta({
        description:
          'A device that has any of these system features is excluded by this selector, even if it matches all other conditions.',
      })
      .exactOptional(),
    includedDeviceIds: z
      .array(DeviceIdSchema)
      .meta({ description: 'Device models included by this selector.' })
      .exactOptional(),
    requiredSystemFeatures: z
      .array(SystemFeatureSchema)
      .meta({
        description:
          'A device needs to have all these system features to be included by the selector.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Selector for a device group. A selector consists of a set of conditions on the device that should all match (logical AND) to determine a device group eligibility. For instance, if a selector specifies RAM conditions, device model inclusion and device model exclusion, a device is considered to match if: device matches RAM conditions AND device matches one of the included device models AND device doesn't match excluded device models",
  })

export type DeviceSelector = z.infer<typeof DeviceSelectorSchema>

export const DeviceGroupSchema = z
  .object({
    deviceSelectors: z
      .array(DeviceSelectorSchema)
      .meta({
        description:
          'Device selectors for this group. A device matching any of the selectors is included in this group.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the group.' }).exactOptional(),
  })
  .meta({
    description:
      'A group of devices. A group is defined by a set of device selectors. A device belongs to the group if it matches any selector (logical OR).',
  })

export type DeviceGroup = z.infer<typeof DeviceGroupSchema>

export const DeviceSpecSchema = z
  .object({
    screenDensity: z.uint32().meta({ description: 'Screen dpi.' }).exactOptional(),
    supportedAbis: z
      .array(z.string())
      .meta({
        description:
          'Supported ABI architectures in the order of preference. The values should be the string as reported by the platform, e.g. "armeabi-v7a", "x86_64".',
      })
      .exactOptional(),
    supportedLocales: z
      .array(z.string())
      .meta({ description: 'All installed locales represented as BCP-47 strings, e.g. "en-US".' })
      .exactOptional(),
  })
  .meta({ description: 'The device spec used to generate a system APK.' })

export type DeviceSpec = z.infer<typeof DeviceSpecSchema>

export const DeviceTierSchema = z
  .object({
    deviceGroupNames: z
      .array(z.string())
      .meta({
        description:
          'Groups of devices included in this tier. These groups must be defined explicitly under device_groups in this configuration.',
      })
      .exactOptional(),
    level: z
      .int32()
      .meta({
        description:
          "The priority level of the tier. Tiers are evaluated in descending order of level: the highest level tier has the highest priority. The highest tier matching a given device is selected for that device. You should use a contiguous range of levels for your tiers in a tier set; tier levels in a tier set must be unique. For instance, if your tier set has 4 tiers (including the global fallback), you should define tiers 1, 2 and 3 in this configuration. Note: tier 0 is implicitly defined as a global fallback and selected for devices that don't match any of the tiers explicitly defined here. You mustn't define level 0 explicitly in this configuration.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A single device tier. Devices matching any of the device groups in device_group_names are considered to match the tier.',
  })

export type DeviceTier = z.infer<typeof DeviceTierSchema>

export const DeviceTierSetSchema = z
  .object({
    deviceTiers: z
      .array(DeviceTierSchema)
      .meta({ description: 'Device tiers belonging to the set.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A set of device tiers. A tier set determines what variation of app content gets served to a specific device, for device-targeted content. You should assign a priority level to each tier, which determines the ordering by which they are evaluated by Play. See the documentation of DeviceTier.level for more details.',
  })

export type DeviceTierSet = z.infer<typeof DeviceTierSetSchema>

export const UserCountrySetSchema = z
  .object({
    countryCodes: z
      .array(z.string())
      .meta({
        description:
          'List of country codes representing countries. A Country code is represented in ISO 3166 alpha-2 format. For Example:- "IT" for Italy, "GE" for Georgia.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Country set name.' }).exactOptional(),
  })
  .meta({
    description:
      'A set of user countries. A country set determines what variation of app content gets served to a specific location.',
  })

export type UserCountrySet = z.infer<typeof UserCountrySetSchema>

export const DeviceTierConfigSchema = z
  .object({
    deviceGroups: z
      .array(DeviceGroupSchema)
      .meta({ description: 'Definition of device groups for the app.' })
      .exactOptional(),
    deviceTierConfigId: z
      .string()
      .meta({ description: 'Output only. The device tier config ID.', readOnly: true })
      .exactOptional(),
    deviceTierSet: DeviceTierSetSchema.meta({
      description: 'Definition of the set of device tiers for the app.',
    }).exactOptional(),
    userCountrySets: z
      .array(UserCountrySetSchema)
      .meta({ description: 'Definition of user country sets for the app.' })
      .exactOptional(),
  })
  .meta({
    description: 'Configuration describing device targeting criteria for the content of an app.',
  })

export type DeviceTierConfig = z.infer<typeof DeviceTierConfigSchema>

export const ExpansionFileSchema = z
  .object({
    fileSize: z
      .string()
      .meta({
        description:
          "If set, this field indicates that this APK has an expansion file uploaded to it: this APK does not reference another APK's expansion file. The field's value is the size of the uploaded expansion file in bytes.",
      })
      .exactOptional(),
    referencesVersion: z
      .int32()
      .meta({
        description:
          "If set, this APK's expansion file references another APK's expansion file. The file_size field will not be set.",
      })
      .exactOptional(),
  })
  .meta({ description: 'An expansion file. The resource for ExpansionFilesService.' })

export type ExpansionFile = z.infer<typeof ExpansionFileSchema>

export const ExpansionFilesUploadResponseSchema = z
  .object({
    expansionFile: ExpansionFileSchema.meta({
      description: 'The uploaded expansion file configuration.',
    }).exactOptional(),
  })
  .meta({ description: 'Response for uploading an expansion file.' })

export type ExpansionFilesUploadResponse = z.infer<typeof ExpansionFilesUploadResponseSchema>

export const ExternalAccountIdentifiersSchema = z
  .object({
    externalAccountId: z
      .string()
      .meta({
        description:
          'User account identifier in the third-party service. Only present if account linking happened as part of the subscription purchase flow.',
      })
      .exactOptional(),
    obfuscatedExternalAccountId: z
      .string()
      .meta({
        description:
          "An obfuscated version of the id that is uniquely associated with the user's account in your app. Present for the following purchases: * If account linking happened as part of the subscription purchase flow. * It was specified using https://developer.android.com/reference/com/android/billingclient/api/BillingFlowParams.Builder#setobfuscatedaccountid when the purchase was made.",
      })
      .exactOptional(),
    obfuscatedExternalProfileId: z
      .string()
      .meta({
        description:
          "An obfuscated version of the id that is uniquely associated with the user's profile in your app. Only present if specified using https://developer.android.com/reference/com/android/billingclient/api/BillingFlowParams.Builder#setobfuscatedprofileid when the purchase was made.",
      })
      .exactOptional(),
  })
  .meta({ description: 'User account identifier in the third-party service.' })

export type ExternalAccountIdentifiers = z.infer<typeof ExternalAccountIdentifiersSchema>

export const ExternalSubscriptionSchema = z
  .object({
    subscriptionType: z
      .enum(['SUBSCRIPTION_TYPE_UNSPECIFIED', 'RECURRING', 'PREPAID'])
      .meta({ description: 'Required. The type of the external subscription.' })
      .exactOptional(),
  })
  .meta({ description: 'Details of an external subscription.' })

export type ExternalSubscription = z.infer<typeof ExternalSubscriptionSchema>

export const PriceSchema = z
  .object({
    currency: z
      .string()
      .meta({
        description:
          '3 letter Currency code, as defined by ISO 4217. See java/com/google/common/money/CurrencyCode.java',
      })
      .exactOptional(),
    priceMicros: z
      .string()
      .meta({
        description: 'Price in 1/million of the currency base unit, represented as a string.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Definition of a price, i.e. currency and units.' })

export type Price = z.infer<typeof PriceSchema>

export const OneTimeExternalTransactionSchema = z
  .object({
    externalTransactionToken: z
      .string()
      .meta({
        description:
          'Input only. Provided during the call to Create. Retrieved from the client when the alternative billing flow is launched.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a one-time transaction.' })

export type OneTimeExternalTransaction = z.infer<typeof OneTimeExternalTransactionSchema>

export const RecurringExternalTransactionSchema = z
  .object({
    externalSubscription: ExternalSubscriptionSchema.meta({
      description: 'Details of an external subscription.',
    }).exactOptional(),
    externalTransactionToken: z
      .string()
      .meta({
        description:
          'Input only. Provided during the call to Create. Retrieved from the client when the alternative billing flow is launched. Required only for the initial purchase.',
      })
      .exactOptional(),
    initialExternalTransactionId: z
      .string()
      .meta({
        description:
          'The external transaction id of the first transaction of this recurring series of transactions. For example, for a subscription this would be the transaction id of the first payment. Required when creating recurring external transactions.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a transaction that is part of a recurring series of payments. This can be a subscription or a one-time product with multiple payments (such as preorder).',
  })

export type RecurringExternalTransaction = z.infer<typeof RecurringExternalTransactionSchema>

export const ExternalTransactionTestPurchaseSchema = z
  .object({})
  .meta({
    description:
      'Represents a transaction performed using a test account. These transactions will not be charged by Google.',
  })

export type ExternalTransactionTestPurchase = z.infer<typeof ExternalTransactionTestPurchaseSchema>

export const ExternalTransactionAddressSchema = z
  .object({
    regionCode: z
      .string()
      .meta({
        description:
          'Required. Two letter region code based on ISO-3166-1 Alpha-2 (UN region codes).',
      })
      .exactOptional(),
  })
  .meta({ description: "User's address for the external transaction." })

export type ExternalTransactionAddress = z.infer<typeof ExternalTransactionAddressSchema>

export const ExternalTransactionSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description:
          'Output only. The time when this transaction was created. This is the time when Google was notified of the transaction.',
        readOnly: true,
      })
      .exactOptional(),
    currentPreTaxAmount: PriceSchema.meta({
      description:
        'Output only. The current transaction amount before tax. This represents the current pre-tax amount including any refunds that may have been applied to this transaction.',
      readOnly: true,
    }).exactOptional(),
    currentTaxAmount: PriceSchema.meta({
      description:
        'Output only. The current tax amount. This represents the current tax amount including any refunds that may have been applied to this transaction.',
      readOnly: true,
    }).exactOptional(),
    externalTransactionId: z
      .string()
      .meta({
        description:
          'Output only. The id of this transaction. All transaction ids under the same package name must be unique. Set when creating the external transaction.',
        readOnly: true,
      })
      .exactOptional(),
    oneTimeTransaction: OneTimeExternalTransactionSchema.meta({
      description: 'This is a one-time transaction and not part of a subscription.',
    }).exactOptional(),
    originalPreTaxAmount: PriceSchema.meta({
      description:
        'Required. The original transaction amount before taxes. This represents the pre-tax amount originally notified to Google before any refunds were applied.',
    }).exactOptional(),
    originalTaxAmount: PriceSchema.meta({
      description:
        'Required. The original tax amount. This represents the tax amount originally notified to Google before any refunds were applied.',
    }).exactOptional(),
    packageName: z
      .string()
      .meta({
        description:
          "Output only. The resource name of the external transaction. The package name of the application the inapp products were sold (for example, 'com.some.app').",
        readOnly: true,
      })
      .exactOptional(),
    recurringTransaction: RecurringExternalTransactionSchema.meta({
      description: 'This transaction is part of a recurring series of transactions.',
    }).exactOptional(),
    testPurchase: ExternalTransactionTestPurchaseSchema.meta({
      description:
        'Output only. If set, this transaction was a test purchase. Google will not charge for a test transaction.',
      readOnly: true,
    }).exactOptional(),
    transactionState: z
      .enum(['TRANSACTION_STATE_UNSPECIFIED', 'TRANSACTION_REPORTED', 'TRANSACTION_CANCELED'])
      .meta({ description: 'Output only. The current state of the transaction.', readOnly: true })
      .exactOptional(),
    transactionTime: z
      .string()
      .meta({ description: 'Required. The time when the transaction was completed.' })
      .exactOptional(),
    userTaxAddress: ExternalTransactionAddressSchema.meta({
      description: 'Required. User address for tax computation.',
    }).exactOptional(),
  })
  .meta({ description: 'The details of an external transaction.' })

export type ExternalTransaction = z.infer<typeof ExternalTransactionSchema>

export const FullRefundSchema = z
  .object({})
  .meta({ description: 'A full refund of the remaining amount of a transaction.' })

export type FullRefund = z.infer<typeof FullRefundSchema>

export const GeneratedAssetPackSliceSchema = z
  .object({
    downloadId: z
      .string()
      .meta({
        description:
          'Download ID, which uniquely identifies the APK to download. Should be supplied to `generatedapks.download` method.',
      })
      .exactOptional(),
    moduleName: z
      .string()
      .meta({ description: 'Name of the module that this asset slice belongs to.' })
      .exactOptional(),
    sliceId: z.string().meta({ description: 'Asset slice ID.' }).exactOptional(),
    version: z.string().meta({ description: 'Asset module version.' }).exactOptional(),
  })
  .meta({ description: 'Download metadata for an asset pack slice.' })

export type GeneratedAssetPackSlice = z.infer<typeof GeneratedAssetPackSliceSchema>

export const GeneratedSplitApkSchema = z
  .object({
    downloadId: z
      .string()
      .meta({
        description:
          'Download ID, which uniquely identifies the APK to download. Should be supplied to `generatedapks.download` method.',
      })
      .exactOptional(),
    moduleName: z
      .string()
      .meta({ description: 'Name of the module that this APK belongs to.' })
      .exactOptional(),
    splitId: z
      .string()
      .meta({ description: 'Split ID. Empty for the main split of the base module.' })
      .exactOptional(),
    variantId: z.int32().meta({ description: 'ID of the generated variant.' }).exactOptional(),
  })
  .meta({ description: 'Download metadata for a split APK.' })

export type GeneratedSplitApk = z.infer<typeof GeneratedSplitApkSchema>

export const GeneratedStandaloneApkSchema = z
  .object({
    downloadId: z
      .string()
      .meta({
        description:
          'Download ID, which uniquely identifies the APK to download. Should be supplied to `generatedapks.download` method.',
      })
      .exactOptional(),
    variantId: z.int32().meta({ description: 'ID of the generated variant.' }).exactOptional(),
  })
  .meta({ description: 'Download metadata for a standalone APK.' })

export type GeneratedStandaloneApk = z.infer<typeof GeneratedStandaloneApkSchema>

export const GeneratedUniversalApkSchema = z
  .object({
    downloadId: z
      .string()
      .meta({
        description:
          'Download ID, which uniquely identifies the APK to download. Should be supplied to `generatedapks.download` method.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Download metadata for a universal APK.' })

export type GeneratedUniversalApk = z.infer<typeof GeneratedUniversalApkSchema>

export const GeneratedApksPerSigningKeySchema = z
  .object({
    certificateSha256Hash: z
      .string()
      .meta({ description: 'SHA256 hash of the APK signing public key certificate.' })
      .exactOptional(),
    generatedAssetPackSlices: z
      .array(GeneratedAssetPackSliceSchema)
      .meta({
        description:
          'List of asset pack slices which will be served for this app bundle, signed with a key corresponding to certificate_sha256_hash.',
      })
      .exactOptional(),
    generatedSplitApks: z
      .array(GeneratedSplitApkSchema)
      .meta({
        description:
          'List of generated split APKs, signed with a key corresponding to certificate_sha256_hash.',
      })
      .exactOptional(),
    generatedStandaloneApks: z
      .array(GeneratedStandaloneApkSchema)
      .meta({
        description:
          'List of generated standalone APKs, signed with a key corresponding to certificate_sha256_hash.',
      })
      .exactOptional(),
    generatedUniversalApk: GeneratedUniversalApkSchema.meta({
      description:
        'Generated universal APK, signed with a key corresponding to certificate_sha256_hash. This field is not set if no universal APK was generated for this signing key.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Download metadata for split, standalone and universal APKs, as well as asset pack slices, signed with a given key.',
  })

export type GeneratedApksPerSigningKey = z.infer<typeof GeneratedApksPerSigningKeySchema>

export const GeneratedApksListResponseSchema = z
  .object({
    generatedApks: z
      .array(GeneratedApksPerSigningKeySchema)
      .meta({ description: 'All generated APKs, grouped by the APK signing key.' })
      .exactOptional(),
  })
  .meta({ description: 'Response to list generated APKs.' })

export type GeneratedApksListResponse = z.infer<typeof GeneratedApksListResponseSchema>

export const GrantSchema = z
  .object({
    appLevelPermissions: z
      .array(
        z.enum([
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
      )
      .meta({ description: 'The permissions granted to the user for this app.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Required. Resource name for this grant, following the pattern "developers/{developer}/users/{email}/grants/{package_name}". If this grant is for a draft app, the app ID will be used in this resource name instead of the package name.',
      })
      .exactOptional(),
    packageName: z
      .string()
      .meta({
        description: 'Immutable. The package name of the app. This will be empty for draft apps.',
      })
      .exactOptional(),
  })
  .meta({ description: 'An access grant resource.' })

export type Grant = z.infer<typeof GrantSchema>

export const ImageSchema = z
  .object({
    id: z.string().meta({ description: 'A unique id representing this image.' }).exactOptional(),
    sha1: z.string().meta({ description: 'A sha1 hash of the image.' }).exactOptional(),
    sha256: z.string().meta({ description: 'A sha256 hash of the image.' }).exactOptional(),
    url: z
      .string()
      .meta({ description: 'A URL that will serve a preview of the image.' })
      .exactOptional(),
  })
  .meta({ description: 'An uploaded image. The resource for ImagesService.' })

export type Image = z.infer<typeof ImageSchema>

export const ImagesDeleteAllResponseSchema = z
  .object({
    deleted: z.array(ImageSchema).meta({ description: 'The deleted images.' }).exactOptional(),
  })
  .meta({ description: 'Response for deleting all images.' })

export type ImagesDeleteAllResponse = z.infer<typeof ImagesDeleteAllResponseSchema>

export const ImagesListResponseSchema = z
  .object({
    images: z.array(ImageSchema).meta({ description: 'All listed Images.' }).exactOptional(),
  })
  .meta({ description: 'Response listing all images.' })

export type ImagesListResponse = z.infer<typeof ImagesListResponseSchema>

export const ImagesUploadResponseSchema = z
  .object({ image: ImageSchema.meta({ description: 'The uploaded image.' }).exactOptional() })
  .meta({ description: 'Response for uploading an image.' })

export type ImagesUploadResponse = z.infer<typeof ImagesUploadResponseSchema>

export const InAppProductListingSchema = z
  .object({
    benefits: z
      .array(z.string())
      .meta({ description: 'Localized entitlement benefits for a subscription.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Description for the store listing.' })
      .exactOptional(),
    title: z.string().meta({ description: 'Title for the store listing.' }).exactOptional(),
  })
  .meta({ description: 'Store listing of a single in-app product.' })

export type InAppProductListing = z.infer<typeof InAppProductListingSchema>

export const RegionalTaxRateInfoSchema = z
  .object({
    eligibleForStreamingServiceTaxRate: z
      .boolean()
      .meta({
        description:
          'You must tell us if your app contains streaming products to correctly charge US state and local sales tax. Field only supported in United States.',
      })
      .exactOptional(),
    streamingTaxType: z
      .enum([
        'STREAMING_TAX_TYPE_UNSPECIFIED',
        'STREAMING_TAX_TYPE_TELCO_VIDEO_RENTAL',
        'STREAMING_TAX_TYPE_TELCO_VIDEO_SALES',
        'STREAMING_TAX_TYPE_TELCO_VIDEO_MULTI_CHANNEL',
        'STREAMING_TAX_TYPE_TELCO_AUDIO_RENTAL',
        'STREAMING_TAX_TYPE_TELCO_AUDIO_SALES',
        'STREAMING_TAX_TYPE_TELCO_AUDIO_MULTI_CHANNEL',
      ])
      .meta({
        description:
          'To collect communications or amusement taxes in the United States, choose the appropriate tax category. [Learn more](https://support.google.com/googleplay/android-developer/answer/10463498#streaming_tax).',
      })
      .exactOptional(),
    taxTier: z
      .enum([
        'TAX_TIER_UNSPECIFIED',
        'TAX_TIER_BOOKS_1',
        'TAX_TIER_NEWS_1',
        'TAX_TIER_NEWS_2',
        'TAX_TIER_MUSIC_OR_AUDIO_1',
        'TAX_TIER_LIVE_OR_BROADCAST_1',
      ])
      .meta({
        description:
          'Tax tier to specify reduced tax rate. Developers who sell digital news, magazines, newspapers, books, or audiobooks in various regions may be eligible for reduced tax rates. [Learn more](https://support.google.com/googleplay/android-developer/answer/10463498).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Specified details about taxation in a given geographical region.' })

export type RegionalTaxRateInfo = z.infer<typeof RegionalTaxRateInfoSchema>

export const ManagedProductTaxAndComplianceSettingsSchema = z
  .object({
    eeaWithdrawalRightType: z
      .enum([
        'WITHDRAWAL_RIGHT_TYPE_UNSPECIFIED',
        'WITHDRAWAL_RIGHT_DIGITAL_CONTENT',
        'WITHDRAWAL_RIGHT_SERVICE',
      ])
      .meta({
        description:
          'Digital content or service classification for products distributed to users in the European Economic Area (EEA). The withdrawal regime under EEA consumer laws depends on this classification. Refer to the [Help Center article](https://support.google.com/googleplay/android-developer/answer/10463498) for more information.',
      })
      .exactOptional(),
    taxRateInfoByRegionCode: z
      .record(z.string(), RegionalTaxRateInfoSchema)
      .meta({
        description:
          'A mapping from region code to tax rate details. The keys are region codes as defined by Unicode\'s "CLDR".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Details about taxation and legal compliance for managed products.' })

export type ManagedProductTaxAndComplianceSettings = z.infer<
  typeof ManagedProductTaxAndComplianceSettingsSchema
>

export const SubscriptionTaxAndComplianceSettingsSchema = z
  .object({
    eeaWithdrawalRightType: z
      .enum([
        'WITHDRAWAL_RIGHT_TYPE_UNSPECIFIED',
        'WITHDRAWAL_RIGHT_DIGITAL_CONTENT',
        'WITHDRAWAL_RIGHT_SERVICE',
      ])
      .meta({
        description:
          'Digital content or service classification for products distributed to users in the European Economic Area (EEA). The withdrawal regime under EEA consumer laws depends on this classification. Refer to the [Help Center article](https://support.google.com/googleplay/android-developer/answer/10463498) for more information.',
      })
      .exactOptional(),
    taxRateInfoByRegionCode: z
      .record(z.string(), RegionalTaxRateInfoSchema)
      .meta({
        description:
          'A mapping from region code to tax rate details. The keys are region codes as defined by Unicode\'s "CLDR".',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Details about taxation, Google Play policy and legal compliance for subscription products.',
  })

export type SubscriptionTaxAndComplianceSettings = z.infer<
  typeof SubscriptionTaxAndComplianceSettingsSchema
>

export const InAppProductSchema = z
  .object({
    defaultLanguage: z
      .string()
      .meta({
        description: 'Default language of the localized data, as defined by BCP-47. e.g. "en-US".',
      })
      .exactOptional(),
    defaultPrice: PriceSchema.meta({
      description:
        "Default price. Cannot be zero, as in-app products are never free. Always in the developer's Checkout merchant currency.",
    }).exactOptional(),
    gracePeriod: z
      .string()
      .meta({
        description:
          'Grace period of the subscription, specified in ISO 8601 format. Allows developers to give their subscribers a grace period when the payment for the new recurrence period is declined. Acceptable values are P0D (zero days), P3D (three days), P7D (seven days), P14D (14 days), and P30D (30 days).',
      })
      .exactOptional(),
    listings: z
      .record(z.string(), InAppProductListingSchema)
      .meta({
        description:
          'List of localized title and description data. Map key is the language of the localized data, as defined by BCP-47, e.g. "en-US".',
      })
      .exactOptional(),
    managedProductTaxesAndComplianceSettings: ManagedProductTaxAndComplianceSettingsSchema.meta({
      description: 'Details about taxes and legal compliance. Only applicable to managed products.',
    }).exactOptional(),
    packageName: z
      .string()
      .meta({ description: 'Package name of the parent app.' })
      .exactOptional(),
    prices: z
      .record(z.string(), PriceSchema)
      .meta({
        description:
          'Prices per buyer region. None of these can be zero, as in-app products are never free. Map key is region code, as defined by ISO 3166-2.',
      })
      .exactOptional(),
    purchaseType: z
      .enum(['purchaseTypeUnspecified', 'managedUser', 'subscription'])
      .meta({ description: 'The type of the product, e.g. a recurring subscription.' })
      .exactOptional(),
    sku: z
      .string()
      .meta({ description: 'Stock-keeping-unit (SKU) of the product, unique within an app.' })
      .exactOptional(),
    status: z
      .enum(['statusUnspecified', 'active', 'inactive'])
      .meta({ description: "The status of the product, e.g. whether it's active." })
      .exactOptional(),
    subscriptionPeriod: z
      .string()
      .meta({
        description:
          'Subscription period, specified in ISO 8601 format. Acceptable values are P1W (one week), P1M (one month), P3M (three months), P6M (six months), and P1Y (one year).',
      })
      .exactOptional(),
    subscriptionTaxesAndComplianceSettings: SubscriptionTaxAndComplianceSettingsSchema.meta({
      description:
        'Details about taxes and legal compliance. Only applicable to subscription products.',
    }).exactOptional(),
    trialPeriod: z
      .string()
      .meta({
        description:
          'Trial period, specified in ISO 8601 format. Acceptable values are anything between P7D (seven days) and P999D (999 days).',
      })
      .exactOptional(),
  })
  .meta({ description: 'An in-app product. The resource for InappproductsService.' })

export type InAppProduct = z.infer<typeof InAppProductSchema>

export const PageInfoSchema = z
  .object({
    resultPerPage: z
      .int32()
      .meta({
        description:
          'Maximum number of results returned in one page. ! The number of results included in the API response.',
      })
      .exactOptional(),
    startIndex: z
      .int32()
      .meta({ description: 'Index of the first result returned in the current page.' })
      .exactOptional(),
    totalResults: z
      .int32()
      .meta({
        description:
          'Total number of results available on the backend ! The total number of results in the result set.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Information about the current page. List operations that supports paging return only one "page" of results. This protocol buffer message describes the page that has been returned.',
  })

export type PageInfo = z.infer<typeof PageInfoSchema>

export const TokenPaginationSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          "Tokens to pass to the standard list field 'page_token'. Whenever available, tokens are preferred over manipulating start_index.",
      })
      .exactOptional(),
    previousPageToken: z.string().exactOptional(),
  })
  .meta({
    description:
      'Pagination information returned by a List operation when token pagination is enabled. List operations that supports paging return only one "page" of results. This protocol buffer message describes the page that has been returned. When using token pagination, clients should use the next/previous token to get another page of the result. The presence or absence of next/previous token indicates whether a next/previous page is available and provides a mean of accessing this page. ListRequest.page_token should be set to either next_page_token or previous_page_token to access another page.',
  })

export type TokenPagination = z.infer<typeof TokenPaginationSchema>

export const InappproductsListResponseSchema = z
  .object({
    inappproduct: z
      .array(InAppProductSchema)
      .meta({ description: 'All in-app products.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description: 'The kind of this response ("androidpublisher#inappproductsListResponse").',
      })
      .exactOptional(),
    pageInfo: PageInfoSchema.meta({ description: 'Deprecated and unset.' }).exactOptional(),
    tokenPagination: TokenPaginationSchema.meta({
      description: 'Pagination token, to handle a number of products that is over one page.',
    }).exactOptional(),
  })
  .meta({ description: 'Response listing all in-app products.' })

export type InappproductsListResponse = z.infer<typeof InappproductsListResponseSchema>

export const InternalAppSharingArtifactSchema = z
  .object({
    certificateFingerprint: z
      .string()
      .meta({
        description:
          'The sha256 fingerprint of the certificate used to sign the generated artifact.',
      })
      .exactOptional(),
    downloadUrl: z
      .string()
      .meta({
        description:
          'The download URL generated for the uploaded artifact. Users that are authorized to download can follow the link to the Play Store app to install it.',
      })
      .exactOptional(),
    sha256: z
      .string()
      .meta({
        description:
          'The sha256 hash of the artifact represented as a lowercase hexadecimal number, matching the output of the sha256sum command.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An artifact resource which gets created when uploading an APK or Android App Bundle through internal app sharing.',
  })

export type InternalAppSharingArtifact = z.infer<typeof InternalAppSharingArtifactSchema>

export const IntroductoryPriceInfoSchema = z
  .object({
    introductoryPriceAmountMicros: z
      .string()
      .meta({
        description:
          'Introductory price of the subscription, not including tax. The currency is the same as price_currency_code. Price is expressed in micro-units, where 1,000,000 micro-units represents one unit of the currency. For example, if the subscription price is €1.99, price_amount_micros is 1990000.',
      })
      .exactOptional(),
    introductoryPriceCurrencyCode: z
      .string()
      .meta({
        description:
          'ISO 4217 currency code for the introductory subscription price. For example, if the price is specified in British pounds sterling, price_currency_code is "GBP".',
      })
      .exactOptional(),
    introductoryPriceCycles: z
      .int32()
      .meta({ description: 'The number of billing period to offer introductory pricing.' })
      .exactOptional(),
    introductoryPricePeriod: z
      .string()
      .meta({
        description:
          'Introductory price period, specified in ISO 8601 format. Common values are (but not limited to) "P1W" (one week), "P1M" (one month), "P3M" (three months), "P6M" (six months), and "P1Y" (one year).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains the introductory price information for a subscription.' })

export type IntroductoryPriceInfo = z.infer<typeof IntroductoryPriceInfoSchema>

export const ListDeviceTierConfigsResponseSchema = z
  .object({
    deviceTierConfigs: z
      .array(DeviceTierConfigSchema)
      .meta({ description: 'Device tier configs created by the developer.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response listing existing device tier configs.' })

export type ListDeviceTierConfigsResponse = z.infer<typeof ListDeviceTierConfigsResponseSchema>

export const OtherRegionsSubscriptionOfferConfigSchema = z
  .object({
    otherRegionsNewSubscriberAvailability: z
      .boolean()
      .meta({
        description:
          'Whether the subscription offer in any new locations Play may launch in the future. If not specified, this will default to false.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration for any new locations Play may launch in specified on a subscription offer.',
  })

export type OtherRegionsSubscriptionOfferConfig = z.infer<
  typeof OtherRegionsSubscriptionOfferConfigSchema
>

export const OtherRegionsSubscriptionOfferPhasePricesSchema = z
  .object({
    eurPrice: MoneySchema.meta({
      description: 'Required. Price in EUR to use for any new locations Play may launch in.',
    }).exactOptional(),
    usdPrice: MoneySchema.meta({
      description: 'Required. Price in USD to use for any new locations Play may launch in.',
    }).exactOptional(),
  })
  .meta({ description: 'Pricing information for any new locations Play may launch in.' })

export type OtherRegionsSubscriptionOfferPhasePrices = z.infer<
  typeof OtherRegionsSubscriptionOfferPhasePricesSchema
>

export const OtherRegionsSubscriptionOfferPhaseConfigSchema = z
  .object({
    absoluteDiscounts: OtherRegionsSubscriptionOfferPhasePricesSchema.meta({
      description:
        'The absolute amount of money subtracted from the base plan price prorated over the phase duration that the user pays for this offer phase. For example, if the base plan price for this region is $12 for a period of 1 year, then a $1 absolute discount for a phase of a duration of 3 months would correspond to a price of $2. The resulting price may not be smaller than the minimum price allowed for any new locations Play may launch in.',
    }).exactOptional(),
    otherRegionsPrices: OtherRegionsSubscriptionOfferPhasePricesSchema.meta({
      description:
        'The absolute price the user pays for this offer phase. The price must not be smaller than the minimum price allowed for any new locations Play may launch in.',
    }).exactOptional(),
    relativeDiscount: z
      .number()
      .meta({
        description:
          'The fraction of the base plan price prorated over the phase duration that the user pays for this offer phase. For example, if the base plan price for this region is $12 for a period of 1 year, then a 50% discount for a phase of a duration of 3 months would correspond to a price of $1.50. The discount must be specified as a fraction strictly larger than 0 and strictly smaller than 1. The resulting price will be rounded to the nearest billable unit (e.g. cents for USD). The relative discount is considered invalid if the discounted price ends up being smaller than the minimum price allowed in any new locations Play may launch in.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Configuration for any new locations Play may launch in for a single offer phase.',
  })

export type OtherRegionsSubscriptionOfferPhaseConfig = z.infer<
  typeof OtherRegionsSubscriptionOfferPhaseConfigSchema
>

export const RegionalSubscriptionOfferPhaseConfigSchema = z
  .object({
    absoluteDiscount: MoneySchema.meta({
      description:
        'The absolute amount of money subtracted from the base plan price prorated over the phase duration that the user pays for this offer phase. For example, if the base plan price for this region is $12 for a period of 1 year, then a $1 absolute discount for a phase of a duration of 3 months would correspond to a price of $2. The resulting price may not be smaller than the minimum price allowed for this region.',
    }).exactOptional(),
    price: MoneySchema.meta({
      description:
        'The absolute price the user pays for this offer phase. The price must not be smaller than the minimum price allowed for this region.',
    }).exactOptional(),
    regionCode: z
      .string()
      .meta({ description: 'Required. Immutable. The region to which this config applies.' })
      .exactOptional(),
    relativeDiscount: z
      .number()
      .meta({
        description:
          'The fraction of the base plan price prorated over the phase duration that the user pays for this offer phase. For example, if the base plan price for this region is $12 for a period of 1 year, then a 50% discount for a phase of a duration of 3 months would correspond to a price of $1.50. The discount must be specified as a fraction strictly larger than 0 and strictly smaller than 1. The resulting price will be rounded to the nearest billable unit (e.g. cents for USD). The relative discount is considered invalid if the discounted price ends up being smaller than the minimum price allowed in this region.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Configuration for a single phase of a subscription offer in a single region.',
  })

export type RegionalSubscriptionOfferPhaseConfig = z.infer<
  typeof RegionalSubscriptionOfferPhaseConfigSchema
>

export const SubscriptionOfferPhaseSchema = z
  .object({
    duration: z
      .string()
      .meta({
        description:
          'Required. The duration of a single recurrence of this phase. Specified in ISO 8601 format.',
      })
      .exactOptional(),
    otherRegionsConfig: OtherRegionsSubscriptionOfferPhaseConfigSchema.meta({
      description: 'Pricing information for any new locations Play may launch in.',
    }).exactOptional(),
    recurrenceCount: z
      .int32()
      .meta({
        description:
          'Required. The number of times this phase repeats. If this offer phase is not free, each recurrence charges the user the price of this offer phase.',
      })
      .exactOptional(),
    regionalConfigs: z
      .array(RegionalSubscriptionOfferPhaseConfigSchema)
      .meta({
        description:
          'Required. The region-specific configuration of this offer phase. This list must contain exactly one entry for each region for which the subscription offer has a regional config.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A single phase of a subscription offer.' })

export type SubscriptionOfferPhase = z.infer<typeof SubscriptionOfferPhaseSchema>

export const RegionalSubscriptionOfferConfigSchema = z
  .object({
    newSubscriberAvailability: z
      .boolean()
      .meta({
        description:
          'Whether the subscription offer in the specified region is available for new subscribers. Existing subscribers will not have their subscription cancelled if this value is set to false. If not specified, this will default to false.',
      })
      .exactOptional(),
    regionCode: z
      .string()
      .meta({
        description:
          'Required. Immutable. Region code this configuration applies to, as defined by ISO 3166-2, e.g. "US".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for a subscription offer in a single region.' })

export type RegionalSubscriptionOfferConfig = z.infer<typeof RegionalSubscriptionOfferConfigSchema>

export const UpgradeTargetingRuleSchema = z
  .object({
    billingPeriodDuration: z
      .string()
      .meta({
        description:
          'The specific billing period duration, specified in ISO 8601 format, that a user must be currently subscribed to to be eligible for this rule. If not specified, users subscribed to any billing period are matched.',
      })
      .exactOptional(),
    oncePerUser: z
      .boolean()
      .meta({
        description:
          'Limit this offer to only once per user. If set to true, a user can never be eligible for this offer again if they ever subscribed to this offer.',
      })
      .exactOptional(),
    scope: TargetingRuleScopeSchema.meta({
      description:
        'Required. The scope of subscriptions this rule considers. Only allows "this subscription" and "specific subscription in app".',
    }).exactOptional(),
  })
  .meta({
    description:
      'Represents a targeting rule of the form: User currently has {scope} [with billing period {billing_period}].',
  })

export type UpgradeTargetingRule = z.infer<typeof UpgradeTargetingRuleSchema>

export const SubscriptionOfferTargetingSchema = z
  .object({
    acquisitionRule: AcquisitionTargetingRuleSchema.meta({
      description: 'Offer targeting rule for new user acquisition.',
    }).exactOptional(),
    upgradeRule: UpgradeTargetingRuleSchema.meta({
      description: "Offer targeting rule for upgrading users' existing plans.",
    }).exactOptional(),
  })
  .meta({ description: 'Defines the rule a user needs to satisfy to receive this offer.' })

export type SubscriptionOfferTargeting = z.infer<typeof SubscriptionOfferTargetingSchema>

export const SubscriptionOfferSchema = z
  .object({
    basePlanId: z
      .string()
      .meta({
        description:
          'Required. Immutable. The ID of the base plan to which this offer is an extension.',
      })
      .exactOptional(),
    offerId: z
      .string()
      .meta({
        description:
          'Required. Immutable. Unique ID of this subscription offer. Must be unique within the base plan.',
      })
      .exactOptional(),
    offerTags: z
      .array(OfferTagSchema)
      .meta({
        description:
          'List of up to 20 custom tags specified for this offer, and returned to the app through the billing library.',
      })
      .exactOptional(),
    otherRegionsConfig: OtherRegionsSubscriptionOfferConfigSchema.meta({
      description: 'The configuration for any new locations Play may launch in the future.',
    }).exactOptional(),
    packageName: z
      .string()
      .meta({
        description:
          'Required. Immutable. The package name of the app the parent subscription belongs to.',
      })
      .exactOptional(),
    phases: z
      .array(SubscriptionOfferPhaseSchema)
      .meta({
        description:
          'Required. The phases of this subscription offer. Must contain at least one entry, and may contain at most five. Users will always receive all these phases in the specified order. Phases may not be added, removed, or reordered after initial creation.',
      })
      .exactOptional(),
    productId: z
      .string()
      .meta({
        description:
          'Required. Immutable. The ID of the parent subscription this offer belongs to.',
      })
      .exactOptional(),
    regionalConfigs: z
      .array(RegionalSubscriptionOfferConfigSchema)
      .meta({
        description:
          'Required. The region-specific configuration of this offer. Must contain at least one entry.',
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'DRAFT', 'ACTIVE', 'INACTIVE'])
      .meta({
        description:
          'Output only. The current state of this offer. Can be changed using Activate and Deactivate actions. NB: the base plan state supersedes this state, so an active offer may not be available if the base plan is not active.',
        readOnly: true,
      })
      .exactOptional(),
    targeting: SubscriptionOfferTargetingSchema.meta({
      description:
        'The requirements that users need to fulfil to be eligible for this offer. Represents the requirements that Play will evaluate to decide whether an offer should be returned. Developers may further filter these offers themselves.',
    }).exactOptional(),
  })
  .meta({ description: 'A single, temporary offer' })

export type SubscriptionOffer = z.infer<typeof SubscriptionOfferSchema>

export const ListSubscriptionOffersResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    subscriptionOffers: z
      .array(SubscriptionOfferSchema)
      .meta({ description: 'The subscription offers from the specified subscription.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListSubscriptionOffers.' })

export type ListSubscriptionOffersResponse = z.infer<typeof ListSubscriptionOffersResponseSchema>

export const SubscriptionListingSchema = z
  .object({
    benefits: z
      .array(z.string())
      .meta({
        description:
          'A list of benefits shown to the user on platforms such as the Play Store and in restoration flows in the language of this listing. Plain text. Ordered list of at most four benefits.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'The description of this subscription in the language of this listing. Maximum length - 80 characters. Plain text.',
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description: 'Required. The language of this listing, as defined by BCP-47, e.g. "en-US".',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'Required. The title of this subscription in the language of this listing. Plain text.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The consumer-visible metadata of a subscription.' })

export type SubscriptionListing = z.infer<typeof SubscriptionListingSchema>

export const SubscriptionSchema = z
  .object({
    archived: z
      .boolean()
      .meta({
        description:
          'Output only. Whether this subscription is archived. Archived subscriptions are not available to any subscriber any longer, cannot be updated, and are not returned in list requests unless the show archived flag is passed in.',
        readOnly: true,
      })
      .exactOptional(),
    basePlans: z
      .array(BasePlanSchema)
      .meta({
        description:
          'The set of base plans for this subscription. Represents the prices and duration of the subscription if no other offers apply.',
      })
      .exactOptional(),
    listings: z
      .array(SubscriptionListingSchema)
      .meta({
        description:
          'Required. List of localized listings for this subscription. Must contain at least an entry for the default language of the parent app.',
      })
      .exactOptional(),
    packageName: z
      .string()
      .meta({ description: 'Immutable. Package name of the parent app.' })
      .exactOptional(),
    productId: z
      .string()
      .meta({
        description:
          'Immutable. Unique product ID of the product. Unique within the parent app. Product IDs must be composed of lower-case letters (a-z), numbers (0-9), underscores (_) and dots (.). It must start with a lower-case letter or number, and be between 1 and 40 (inclusive) characters in length.',
      })
      .exactOptional(),
    taxAndComplianceSettings: SubscriptionTaxAndComplianceSettingsSchema.meta({
      description: 'Details about taxes and legal compliance.',
    }).exactOptional(),
  })
  .meta({ description: 'A single subscription for an app.' })

export type Subscription = z.infer<typeof SubscriptionSchema>

export const ListSubscriptionsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    subscriptions: z
      .array(SubscriptionSchema)
      .meta({ description: 'The subscriptions from the specified app.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListSubscriptions.' })

export type ListSubscriptionsResponse = z.infer<typeof ListSubscriptionsResponseSchema>

export const UserSchema = z
  .object({
    accessState: z
      .enum([
        'ACCESS_STATE_UNSPECIFIED',
        'INVITED',
        'INVITATION_EXPIRED',
        'ACCESS_GRANTED',
        'ACCESS_EXPIRED',
      ])
      .meta({
        description: "Output only. The state of the user's access to the Play Console.",
        readOnly: true,
      })
      .exactOptional(),
    developerAccountPermissions: z
      .array(
        z.enum([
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
      )
      .meta({ description: 'Permissions for the user which apply across the developer account.' })
      .exactOptional(),
    email: z.string().meta({ description: "Immutable. The user's email address." }).exactOptional(),
    expirationTime: z
      .string()
      .meta({
        description:
          "The time at which the user's access expires, if set. When setting this value, it must always be in the future.",
      })
      .exactOptional(),
    grants: z
      .array(GrantSchema)
      .meta({ description: 'Output only. Per-app permissions for the user.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Required. Resource name for this user, following the pattern "developers/{developer}/users/{email}".',
      })
      .exactOptional(),
    partial: z
      .boolean()
      .meta({
        description:
          "Output only. Whether there are more permissions for the user that are not represented here. This can happen if the caller does not have permission to manage all apps in the account. This is also `true` if this user is the account owner. If this field is `true`, it should be taken as a signal that this user cannot be fully managed via the API. That is, the API caller is not be able to manage all of the permissions this user holds, either because it doesn't know about them or because the user is the account owner.",
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A user resource.' })

export type User = z.infer<typeof UserSchema>

export const ListUsersResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to pass to subsequent calls in order to retrieve subsequent results. This will not be set if there are no more results to return.',
      })
      .exactOptional(),
    users: z.array(UserSchema).meta({ description: 'The resulting users.' }).exactOptional(),
  })
  .meta({ description: 'A response containing one or more users with access to an account.' })

export type ListUsersResponse = z.infer<typeof ListUsersResponseSchema>

export const ListingSchema = z
  .object({
    fullDescription: z
      .string()
      .meta({ description: 'Full description of the app.' })
      .exactOptional(),
    language: z
      .string()
      .meta({
        description:
          'Language localization code (a BCP-47 language tag; for example, "de-AT" for Austrian German).',
      })
      .exactOptional(),
    shortDescription: z
      .string()
      .meta({ description: 'Short description of the app.' })
      .exactOptional(),
    title: z.string().meta({ description: 'Localized title of the app.' }).exactOptional(),
    video: z
      .string()
      .meta({ description: 'URL of a promotional YouTube video for the app.' })
      .exactOptional(),
  })
  .meta({ description: 'A localized store listing. The resource for ListingsService.' })

export type Listing = z.infer<typeof ListingSchema>

export const ListingsListResponseSchema = z
  .object({
    kind: z
      .string()
      .meta({ description: 'The kind of this response ("androidpublisher#listingsListResponse").' })
      .exactOptional(),
    listings: z
      .array(ListingSchema)
      .meta({ description: 'All localized listings.' })
      .exactOptional(),
  })
  .meta({ description: 'Response listing all localized listings.' })

export type ListingsListResponse = z.infer<typeof ListingsListResponseSchema>

export const LocalizedTextSchema = z
  .object({
    language: z
      .string()
      .meta({
        description:
          'Language localization code (a BCP-47 language tag; for example, "de-AT" for Austrian German).',
      })
      .exactOptional(),
    text: z.string().meta({ description: 'The text in the given language.' }).exactOptional(),
  })
  .meta({ description: 'Localized text in given language.' })

export type LocalizedText = z.infer<typeof LocalizedTextSchema>

export const RegionalPriceMigrationConfigSchema = z
  .object({
    oldestAllowedPriceVersionTime: z
      .string()
      .meta({
        description:
          'Required. The cutoff time for historical prices that subscribers can remain paying. Subscribers who are on a price that was created before this cutoff time will be migrated to the currently-offered price. These subscribers will receive a notification that they will be paying a different price. Subscribers who do not agree to the new price will have their subscription ended at the next renewal.',
      })
      .exactOptional(),
    regionCode: z
      .string()
      .meta({
        description:
          'Required. Region code this configuration applies to, as defined by ISO 3166-2, e.g. "US".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for a price migration.' })

export type RegionalPriceMigrationConfig = z.infer<typeof RegionalPriceMigrationConfigSchema>

export const RegionsVersionSchema = z
  .object({
    version: z
      .string()
      .meta({
        description:
          'Required. A string representing version of the available regions being used for the specified resource. The current version is 2022/02.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'The version of the available regions being used for the specified resource.',
  })

export type RegionsVersion = z.infer<typeof RegionsVersionSchema>

export const MigrateBasePlanPricesRequestSchema = z
  .object({
    regionalPriceMigrations: z
      .array(RegionalPriceMigrationConfigSchema)
      .meta({ description: 'Required. The regional prices to update.' })
      .exactOptional(),
    regionsVersion: RegionsVersionSchema.meta({
      description:
        'Required. The version of the available regions being used for the regional_price_migrations.',
    }).exactOptional(),
  })
  .meta({ description: 'Request message for MigrateBasePlanPrices.' })

export type MigrateBasePlanPricesRequest = z.infer<typeof MigrateBasePlanPricesRequestSchema>

export const MigrateBasePlanPricesResponseSchema = z
  .object({})
  .meta({ description: 'Response message for MigrateBasePlanPrices.' })

export type MigrateBasePlanPricesResponse = z.infer<typeof MigrateBasePlanPricesResponseSchema>

export const OfferDetailsSchema = z
  .object({
    basePlanId: z
      .string()
      .meta({ description: 'The base plan ID. Present for all base plan and offers.' })
      .exactOptional(),
    offerId: z
      .string()
      .meta({ description: 'The offer ID. Only present for discounted offers.' })
      .exactOptional(),
    offerTags: z
      .array(z.string())
      .meta({
        description:
          'The latest offer tags associated with the offer. It includes tags inherited from the base plan.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Offer details information related to a purchase line item.' })

export type OfferDetails = z.infer<typeof OfferDetailsSchema>

export const PartialRefundSchema = z
  .object({
    refundId: z
      .string()
      .meta({
        description:
          'Required. A unique id distinguishing this partial refund. If the refund is successful, subsequent refunds with the same id will fail. Must be unique across refunds for one individual transaction.',
      })
      .exactOptional(),
    refundPreTaxAmount: PriceSchema.meta({
      description:
        'Required. The pre-tax amount of the partial refund. Should be less than the remaining pre-tax amount of the transaction.',
    }).exactOptional(),
  })
  .meta({ description: 'A partial refund of a transaction.' })

export type PartialRefund = z.infer<typeof PartialRefundSchema>

export const PausedStateContextSchema = z
  .object({
    autoResumeTime: z
      .string()
      .meta({ description: 'Time at which the subscription will be automatically resumed.' })
      .exactOptional(),
  })
  .meta({ description: 'Information specific to a subscription in paused state.' })

export type PausedStateContext = z.infer<typeof PausedStateContextSchema>

export const PrepaidPlanSchema = z
  .object({
    allowExtendAfterTime: z
      .string()
      .meta({
        description:
          'If present, this is the time after which top up purchases are allowed for the prepaid plan. Will not be present for expired prepaid plans.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information related to a prepaid plan.' })

export type PrepaidPlan = z.infer<typeof PrepaidPlanSchema>

export const ProductPurchaseSchema = z
  .object({
    acknowledgementState: z
      .int32()
      .meta({
        description:
          'The acknowledgement state of the inapp product. Possible values are: 0. Yet to be acknowledged 1. Acknowledged',
      })
      .exactOptional(),
    consumptionState: z
      .int32()
      .meta({
        description:
          'The consumption state of the inapp product. Possible values are: 0. Yet to be consumed 1. Consumed',
      })
      .exactOptional(),
    developerPayload: z
      .string()
      .meta({
        description:
          'A developer-specified string that contains supplemental information about an order.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'This kind represents an inappPurchase object in the androidpublisher service.',
      })
      .exactOptional(),
    obfuscatedExternalAccountId: z
      .string()
      .meta({
        description:
          "An obfuscated version of the id that is uniquely associated with the user's account in your app. Only present if specified using https://developer.android.com/reference/com/android/billingclient/api/BillingFlowParams.Builder#setobfuscatedaccountid when the purchase was made.",
      })
      .exactOptional(),
    obfuscatedExternalProfileId: z
      .string()
      .meta({
        description:
          "An obfuscated version of the id that is uniquely associated with the user's profile in your app. Only present if specified using https://developer.android.com/reference/com/android/billingclient/api/BillingFlowParams.Builder#setobfuscatedprofileid when the purchase was made.",
      })
      .exactOptional(),
    orderId: z
      .string()
      .meta({ description: 'The order id associated with the purchase of the inapp product.' })
      .exactOptional(),
    productId: z
      .string()
      .meta({ description: 'The inapp product SKU. May not be present.' })
      .exactOptional(),
    purchaseState: z
      .int32()
      .meta({
        description:
          'The purchase state of the order. Possible values are: 0. Purchased 1. Canceled 2. Pending',
      })
      .exactOptional(),
    purchaseTimeMillis: z
      .string()
      .meta({
        description:
          'The time the product was purchased, in milliseconds since the epoch (Jan 1, 1970).',
      })
      .exactOptional(),
    purchaseToken: z
      .string()
      .meta({
        description: 'The purchase token generated to identify this purchase. May not be present.',
      })
      .exactOptional(),
    purchaseType: z
      .int32()
      .meta({
        description:
          'The type of purchase of the inapp product. This field is only set if this purchase was not made using the standard in-app billing flow. Possible values are: 0. Test (i.e. purchased from a license testing account) 1. Promo (i.e. purchased using a promo code) 2. Rewarded (i.e. from watching a video ad instead of paying)',
      })
      .exactOptional(),
    quantity: z
      .int32()
      .meta({
        description:
          'The quantity associated with the purchase of the inapp product. If not present, the quantity is 1.',
      })
      .exactOptional(),
    regionCode: z
      .string()
      .meta({
        description:
          'ISO 3166-1 alpha-2 billing region code of the user at the time the product was granted.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A ProductPurchase resource indicates the status of a user's inapp product purchase.",
  })

export type ProductPurchase = z.infer<typeof ProductPurchaseSchema>

export const ProductPurchasesAcknowledgeRequestSchema = z
  .object({
    developerPayload: z
      .string()
      .meta({ description: 'Payload to attach to the purchase.' })
      .exactOptional(),
  })
  .meta({ description: 'Request for the product.purchases.acknowledge API.' })

export type ProductPurchasesAcknowledgeRequest = z.infer<
  typeof ProductPurchasesAcknowledgeRequestSchema
>

export const RefundExternalTransactionRequestSchema = z
  .object({
    fullRefund: FullRefundSchema.meta({ description: 'A full-amount refund.' }).exactOptional(),
    partialRefund: PartialRefundSchema.meta({ description: 'A partial refund.' }).exactOptional(),
    refundTime: z
      .string()
      .meta({ description: 'Required. The time that the transaction was refunded.' })
      .exactOptional(),
  })
  .meta({ description: 'A request to refund an existing external transaction.' })

export type RefundExternalTransactionRequest = z.infer<
  typeof RefundExternalTransactionRequestSchema
>

export const ReviewSchema = z
  .object({
    authorName: z
      .string()
      .meta({ description: 'The name of the user who wrote the review.' })
      .exactOptional(),
    comments: z
      .array(CommentSchema)
      .meta({ description: 'A repeated field containing comments for the review.' })
      .exactOptional(),
    reviewId: z
      .string()
      .meta({ description: 'Unique identifier for this review.' })
      .exactOptional(),
  })
  .meta({ description: 'An Android app review.' })

export type Review = z.infer<typeof ReviewSchema>

export const ReviewReplyResultSchema = z
  .object({
    lastEdited: TimestampSchema.meta({
      description: 'The time at which the reply took effect.',
    }).exactOptional(),
    replyText: z.string().meta({ description: 'The reply text that was applied.' }).exactOptional(),
  })
  .meta({ description: 'The result of replying/updating a reply to review.' })

export type ReviewReplyResult = z.infer<typeof ReviewReplyResultSchema>

export const ReviewsListResponseSchema = z
  .object({
    pageInfo: PageInfoSchema.meta({
      description: 'Information about the current page.',
    }).exactOptional(),
    reviews: z.array(ReviewSchema).meta({ description: 'List of reviews.' }).exactOptional(),
    tokenPagination: TokenPaginationSchema.meta({
      description: 'Pagination token, to handle a number of products that is over one page.',
    }).exactOptional(),
  })
  .meta({ description: 'Response listing reviews.' })

export type ReviewsListResponse = z.infer<typeof ReviewsListResponseSchema>

export const ReviewsReplyRequestSchema = z
  .object({
    replyText: z
      .string()
      .meta({
        description:
          'The text to set as the reply. Replies of more than approximately 350 characters will be rejected. HTML tags will be stripped.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request to reply to review or update existing reply.' })

export type ReviewsReplyRequest = z.infer<typeof ReviewsReplyRequestSchema>

export const ReviewsReplyResponseSchema = z
  .object({
    result: ReviewReplyResultSchema.meta({
      description: 'The result of replying/updating a reply to review.',
    }).exactOptional(),
  })
  .meta({ description: 'Response on status of replying to a review.' })

export type ReviewsReplyResponse = z.infer<typeof ReviewsReplyResponseSchema>

export const SubscribeWithGoogleInfoSchema = z
  .object({
    emailAddress: z
      .string()
      .meta({ description: 'The email address of the user when the subscription was purchased.' })
      .exactOptional(),
    familyName: z
      .string()
      .meta({ description: 'The family name of the user when the subscription was purchased.' })
      .exactOptional(),
    givenName: z
      .string()
      .meta({ description: 'The given name of the user when the subscription was purchased.' })
      .exactOptional(),
    profileId: z
      .string()
      .meta({
        description: 'The Google profile id of the user when the subscription was purchased.',
      })
      .exactOptional(),
    profileName: z
      .string()
      .meta({ description: 'The profile name of the user when the subscription was purchased.' })
      .exactOptional(),
  })
  .meta({ description: "Information associated with purchases made with 'Subscribe with Google'." })

export type SubscribeWithGoogleInfo = z.infer<typeof SubscribeWithGoogleInfoSchema>

export const SubscriptionCancelSurveyResultSchema = z
  .object({
    cancelSurveyReason: z
      .int32()
      .meta({
        description:
          "The cancellation reason the user chose in the survey. Possible values are: 0. Other 1. I don't use this service enough 2. Technical issues 3. Cost-related reasons 4. I found a better app",
      })
      .exactOptional(),
    userInputCancelReason: z
      .string()
      .meta({
        description:
          'The customized input cancel reason from the user. Only present when cancelReason is 0.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Information provided by the user when they complete the subscription cancellation flow (cancellation reason survey).',
  })

export type SubscriptionCancelSurveyResult = z.infer<typeof SubscriptionCancelSurveyResultSchema>

export const SubscriptionDeferralInfoSchema = z
  .object({
    desiredExpiryTimeMillis: z
      .string()
      .meta({
        description:
          'The desired next expiry time to assign to the subscription, in milliseconds since the Epoch. The given time must be later/greater than the current expiry time for the subscription.',
      })
      .exactOptional(),
    expectedExpiryTimeMillis: z
      .string()
      .meta({
        description:
          'The expected expiry time for the subscription. If the current expiry time for the subscription is not the value specified here, the deferral will not occur.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A SubscriptionDeferralInfo contains the data needed to defer a subscription purchase to a future expiry time.',
  })

export type SubscriptionDeferralInfo = z.infer<typeof SubscriptionDeferralInfoSchema>

export const SubscriptionPriceChangeSchema = z
  .object({
    newPrice: PriceSchema.meta({
      description:
        'The new price the subscription will renew with if the price change is accepted by the user.',
    }).exactOptional(),
    state: z
      .int32()
      .meta({
        description:
          "The current state of the price change. Possible values are: 0. Outstanding: State for a pending price change waiting for the user to agree. In this state, you can optionally seek confirmation from the user using the In-App API. 1. Accepted: State for an accepted price change that the subscription will renew with unless it's canceled. The price change takes effect on a future date when the subscription renews. Note that the change might not occur when the subscription is renewed next.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the price change information for a subscription that can be used to control the user journey for the price change in the app. This can be in the form of seeking confirmation from the user or tailoring the experience for a successful conversion.',
  })

export type SubscriptionPriceChange = z.infer<typeof SubscriptionPriceChangeSchema>

export const SubscriptionPurchaseSchema = z
  .object({
    acknowledgementState: z
      .int32()
      .meta({
        description:
          'The acknowledgement state of the subscription product. Possible values are: 0. Yet to be acknowledged 1. Acknowledged',
      })
      .exactOptional(),
    autoRenewing: z
      .boolean()
      .meta({
        description:
          'Whether the subscription will automatically be renewed when it reaches its current expiry time.',
      })
      .exactOptional(),
    autoResumeTimeMillis: z
      .string()
      .meta({
        description:
          'Time at which the subscription will be automatically resumed, in milliseconds since the Epoch. Only present if the user has requested to pause the subscription.',
      })
      .exactOptional(),
    cancelReason: z
      .int32()
      .meta({
        description:
          'The reason why a subscription was canceled or is not auto-renewing. Possible values are: 0. User canceled the subscription 1. Subscription was canceled by the system, for example because of a billing problem 2. Subscription was replaced with a new subscription 3. Subscription was canceled by the developer',
      })
      .exactOptional(),
    cancelSurveyResult: SubscriptionCancelSurveyResultSchema.meta({
      description:
        'Information provided by the user when they complete the subscription cancellation flow (cancellation reason survey).',
    }).exactOptional(),
    countryCode: z
      .string()
      .meta({
        description:
          'ISO 3166-1 alpha-2 billing country/region code of the user at the time the subscription was granted.',
      })
      .exactOptional(),
    developerPayload: z
      .string()
      .meta({
        description:
          'A developer-specified string that contains supplemental information about an order.',
      })
      .exactOptional(),
    emailAddress: z
      .string()
      .meta({
        description:
          "The email address of the user when the subscription was purchased. Only present for purchases made with 'Subscribe with Google'.",
      })
      .exactOptional(),
    expiryTimeMillis: z
      .string()
      .meta({
        description: 'Time at which the subscription will expire, in milliseconds since the Epoch.',
      })
      .exactOptional(),
    externalAccountId: z
      .string()
      .meta({
        description:
          'User account identifier in the third-party service. Only present if account linking happened as part of the subscription purchase flow.',
      })
      .exactOptional(),
    familyName: z
      .string()
      .meta({
        description:
          "The family name of the user when the subscription was purchased. Only present for purchases made with 'Subscribe with Google'.",
      })
      .exactOptional(),
    givenName: z
      .string()
      .meta({
        description:
          "The given name of the user when the subscription was purchased. Only present for purchases made with 'Subscribe with Google'.",
      })
      .exactOptional(),
    introductoryPriceInfo: IntroductoryPriceInfoSchema.meta({
      description:
        'Introductory price information of the subscription. This is only present when the subscription was purchased with an introductory price. This field does not indicate the subscription is currently in introductory price period.',
    }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'This kind represents a subscriptionPurchase object in the androidpublisher service.',
      })
      .exactOptional(),
    linkedPurchaseToken: z
      .string()
      .meta({
        description:
          'The purchase token of the originating purchase if this subscription is one of the following: 0. Re-signup of a canceled but non-lapsed subscription 1. Upgrade/downgrade from a previous subscription For example, suppose a user originally signs up and you receive purchase token X, then the user cancels and goes through the resignup flow (before their subscription lapses) and you receive purchase token Y, and finally the user upgrades their subscription and you receive purchase token Z. If you call this API with purchase token Z, this field will be set to Y. If you call this API with purchase token Y, this field will be set to X. If you call this API with purchase token X, this field will not be set.',
      })
      .exactOptional(),
    obfuscatedExternalAccountId: z
      .string()
      .meta({
        description:
          "An obfuscated version of the id that is uniquely associated with the user's account in your app. Present for the following purchases: * If account linking happened as part of the subscription purchase flow. * It was specified using https://developer.android.com/reference/com/android/billingclient/api/BillingFlowParams.Builder#setobfuscatedaccountid when the purchase was made.",
      })
      .exactOptional(),
    obfuscatedExternalProfileId: z
      .string()
      .meta({
        description:
          "An obfuscated version of the id that is uniquely associated with the user's profile in your app. Only present if specified using https://developer.android.com/reference/com/android/billingclient/api/BillingFlowParams.Builder#setobfuscatedprofileid when the purchase was made.",
      })
      .exactOptional(),
    orderId: z
      .string()
      .meta({
        description:
          'The order id of the latest recurring order associated with the purchase of the subscription. If the subscription was canceled because payment was declined, this will be the order id from the payment declined order.',
      })
      .exactOptional(),
    paymentState: z
      .int32()
      .meta({
        description:
          'The payment state of the subscription. Possible values are: 0. Payment pending 1. Payment received 2. Free trial 3. Pending deferred upgrade/downgrade Not present for canceled, expired subscriptions.',
      })
      .exactOptional(),
    priceAmountMicros: z
      .string()
      .meta({
        description:
          "Price of the subscription, For tax exclusive countries, the price doesn't include tax. For tax inclusive countries, the price includes tax. Price is expressed in micro-units, where 1,000,000 micro-units represents one unit of the currency. For example, if the subscription price is €1.99, price_amount_micros is 1990000.",
      })
      .exactOptional(),
    priceChange: SubscriptionPriceChangeSchema.meta({
      description:
        'The latest price change information available. This is present only when there is an upcoming price change for the subscription yet to be applied. Once the subscription renews with the new price or the subscription is canceled, no price change information will be returned.',
    }).exactOptional(),
    priceCurrencyCode: z
      .string()
      .meta({
        description:
          'ISO 4217 currency code for the subscription price. For example, if the price is specified in British pounds sterling, price_currency_code is "GBP".',
      })
      .exactOptional(),
    profileId: z
      .string()
      .meta({
        description:
          "The Google profile id of the user when the subscription was purchased. Only present for purchases made with 'Subscribe with Google'.",
      })
      .exactOptional(),
    profileName: z
      .string()
      .meta({
        description:
          "The profile name of the user when the subscription was purchased. Only present for purchases made with 'Subscribe with Google'.",
      })
      .exactOptional(),
    promotionCode: z
      .string()
      .meta({
        description:
          'The promotion code applied on this purchase. This field is only set if a vanity code promotion is applied when the subscription was purchased.',
      })
      .exactOptional(),
    promotionType: z
      .int32()
      .meta({
        description:
          'The type of promotion applied on this purchase. This field is only set if a promotion is applied when the subscription was purchased. Possible values are: 0. One time code 1. Vanity code',
      })
      .exactOptional(),
    purchaseType: z
      .int32()
      .meta({
        description:
          'The type of purchase of the subscription. This field is only set if this purchase was not made using the standard in-app billing flow. Possible values are: 0. Test (i.e. purchased from a license testing account) 1. Promo (i.e. purchased using a promo code)',
      })
      .exactOptional(),
    startTimeMillis: z
      .string()
      .meta({
        description: 'Time at which the subscription was granted, in milliseconds since the Epoch.',
      })
      .exactOptional(),
    userCancellationTimeMillis: z
      .string()
      .meta({
        description:
          'The time at which the subscription was canceled by the user, in milliseconds since the epoch. Only present if cancelReason is 0.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A SubscriptionPurchase resource indicates the status of a user's subscription purchase.",
  })

export type SubscriptionPurchase = z.infer<typeof SubscriptionPurchaseSchema>

export const SubscriptionPurchaseLineItemSchema = z
  .object({
    autoRenewingPlan: AutoRenewingPlanSchema.meta({
      description: 'The item is auto renewing.',
    }).exactOptional(),
    expiryTime: z
      .string()
      .meta({
        description:
          'Time at which the subscription expired or will expire unless the access is extended (ex. renews).',
      })
      .exactOptional(),
    offerDetails: OfferDetailsSchema.meta({
      description: 'The offer details for this item.',
    }).exactOptional(),
    prepaidPlan: PrepaidPlanSchema.meta({ description: 'The item is prepaid.' }).exactOptional(),
    productId: z
      .string()
      .meta({ description: "The purchased product ID (for example, 'monthly001')." })
      .exactOptional(),
  })
  .meta({ description: 'Item-level info for a subscription purchase.' })

export type SubscriptionPurchaseLineItem = z.infer<typeof SubscriptionPurchaseLineItemSchema>

export const TestPurchaseSchema = z
  .object({})
  .meta({ description: 'Whether this subscription purchase is a test purchase.' })

export type TestPurchase = z.infer<typeof TestPurchaseSchema>

export const SubscriptionPurchaseV2Schema = z
  .object({
    acknowledgementState: z
      .enum([
        'ACKNOWLEDGEMENT_STATE_UNSPECIFIED',
        'ACKNOWLEDGEMENT_STATE_PENDING',
        'ACKNOWLEDGEMENT_STATE_ACKNOWLEDGED',
      ])
      .meta({ description: 'The acknowledgement state of the subscription.' })
      .exactOptional(),
    canceledStateContext: CanceledStateContextSchema.meta({
      description:
        'Additional context around canceled subscriptions. Only present if the subscription currently has subscription_state SUBSCRIPTION_STATE_CANCELED.',
    }).exactOptional(),
    externalAccountIdentifiers: ExternalAccountIdentifiersSchema.meta({
      description: 'User account identifier in the third-party service.',
    }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'This kind represents a SubscriptionPurchaseV2 object in the androidpublisher service.',
      })
      .exactOptional(),
    latestOrderId: z
      .string()
      .meta({
        description:
          'The order id of the latest order associated with the purchase of the subscription. For autoRenewing subscription, this is the order id of signup order if it is not renewed yet, or the last recurring order id (success, pending, or declined order). For prepaid subscription, this is the order id associated with the queried purchase token.',
      })
      .exactOptional(),
    lineItems: z
      .array(SubscriptionPurchaseLineItemSchema)
      .meta({
        description:
          'Item-level info for a subscription purchase. The items in the same purchase should be either all with AutoRenewingPlan or all with PrepaidPlan.',
      })
      .exactOptional(),
    linkedPurchaseToken: z
      .string()
      .meta({
        description:
          'The purchase token of the old subscription if this subscription is one of the following: * Re-signup of a canceled but non-lapsed subscription * Upgrade/downgrade from a previous subscription. * Convert from prepaid to auto renewing subscription. * Convert from an auto renewing subscription to prepaid. * Topup a prepaid subscription.',
      })
      .exactOptional(),
    pausedStateContext: PausedStateContextSchema.meta({
      description:
        'Additional context around paused subscriptions. Only present if the subscription currently has subscription_state SUBSCRIPTION_STATE_PAUSED.',
    }).exactOptional(),
    regionCode: z
      .string()
      .meta({
        description:
          'ISO 3166-1 alpha-2 billing country/region code of the user at the time the subscription was granted.',
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          'Time at which the subscription was granted. Not set for pending subscriptions (subscription was created but awaiting payment during signup).',
      })
      .exactOptional(),
    subscribeWithGoogleInfo: SubscribeWithGoogleInfoSchema.meta({
      description: "User profile associated with purchases made with 'Subscribe with Google'.",
    }).exactOptional(),
    subscriptionState: z
      .enum([
        'SUBSCRIPTION_STATE_UNSPECIFIED',
        'SUBSCRIPTION_STATE_PENDING',
        'SUBSCRIPTION_STATE_ACTIVE',
        'SUBSCRIPTION_STATE_PAUSED',
        'SUBSCRIPTION_STATE_IN_GRACE_PERIOD',
        'SUBSCRIPTION_STATE_ON_HOLD',
        'SUBSCRIPTION_STATE_CANCELED',
        'SUBSCRIPTION_STATE_EXPIRED',
      ])
      .meta({ description: 'The current state of the subscription.' })
      .exactOptional(),
    testPurchase: TestPurchaseSchema.meta({
      description: 'Only present if this subscription purchase is a test purchase.',
    }).exactOptional(),
  })
  .meta({ description: "Indicates the status of a user's subscription purchase." })

export type SubscriptionPurchaseV2 = z.infer<typeof SubscriptionPurchaseV2Schema>

export const SubscriptionPurchasesAcknowledgeRequestSchema = z
  .object({
    developerPayload: z
      .string()
      .meta({ description: 'Payload to attach to the purchase.' })
      .exactOptional(),
  })
  .meta({ description: 'Request for the purchases.subscriptions.acknowledge API.' })

export type SubscriptionPurchasesAcknowledgeRequest = z.infer<
  typeof SubscriptionPurchasesAcknowledgeRequestSchema
>

export const SubscriptionPurchasesDeferRequestSchema = z
  .object({
    deferralInfo: SubscriptionDeferralInfoSchema.meta({
      description: 'The information about the new desired expiry time for the subscription.',
    }).exactOptional(),
  })
  .meta({ description: 'Request for the purchases.subscriptions.defer API.' })

export type SubscriptionPurchasesDeferRequest = z.infer<
  typeof SubscriptionPurchasesDeferRequestSchema
>

export const SubscriptionPurchasesDeferResponseSchema = z
  .object({
    newExpiryTimeMillis: z
      .string()
      .meta({
        description: 'The new expiry time for the subscription in milliseconds since the Epoch.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for the purchases.subscriptions.defer API.' })

export type SubscriptionPurchasesDeferResponse = z.infer<
  typeof SubscriptionPurchasesDeferResponseSchema
>

export const VariantSchema = z
  .object({
    deviceSpec: DeviceSpecSchema.meta({
      description: 'The device spec used to generate the APK.',
    }).exactOptional(),
    variantId: z
      .uint32()
      .meta({
        description: 'Output only. The ID of a previously created system APK variant.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'APK that is suitable for inclusion in a system image. The resource of SystemApksService.',
  })

export type Variant = z.infer<typeof VariantSchema>

export const SystemApksListResponseSchema = z
  .object({
    variants: z
      .array(VariantSchema)
      .meta({ description: 'All system APK variants created.' })
      .exactOptional(),
  })
  .meta({ description: 'Response to list previously created system APK variants.' })

export type SystemApksListResponse = z.infer<typeof SystemApksListResponseSchema>

export const TestersSchema = z
  .object({
    googleGroups: z
      .array(z.string())
      .meta({ description: 'All testing Google Groups, as email addresses.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The testers of an app. The resource for TestersService. Note: while it is possible in the Play Console UI to add testers via email lists, email lists are not supported by this resource.',
  })

export type Testers = z.infer<typeof TestersSchema>

export const TrackReleaseSchema = z
  .object({
    countryTargeting: CountryTargetingSchema.meta({
      description: 'Restricts a release to a specific set of countries.',
    }).exactOptional(),
    inAppUpdatePriority: z
      .int32()
      .meta({
        description:
          'In-app update priority of the release. All newly added APKs in the release will be considered at this priority. Can take values in the range [0, 5], with 5 the highest priority. Defaults to 0. in_app_update_priority can not be updated once the release is rolled out. See https://developer.android.com/guide/playcore/in-app-updates.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "The release name. Not required to be unique. If not set, the name is generated from the APK's version_name. If the release contains multiple APKs, the name is generated from the date.",
      })
      .exactOptional(),
    releaseNotes: z
      .array(LocalizedTextSchema)
      .meta({ description: 'A description of what is new in this release.' })
      .exactOptional(),
    status: z
      .enum(['statusUnspecified', 'draft', 'inProgress', 'halted', 'completed'])
      .meta({ description: 'The status of the release.' })
      .exactOptional(),
    userFraction: z
      .number()
      .meta({
        description:
          'Fraction of users who are eligible for a staged release. 0 < fraction < 1. Can only be set when status is "inProgress" or "halted".',
      })
      .exactOptional(),
    versionCodes: z
      .array(z.string())
      .meta({
        description:
          'Version codes of all APKs in the release. Must include version codes to retain from previous releases.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A release within a track.' })

export type TrackRelease = z.infer<typeof TrackReleaseSchema>

export const TrackSchema = z
  .object({
    releases: z
      .array(TrackReleaseSchema)
      .meta({
        description:
          'In a read request, represents all active releases in the track. In an update request, represents desired changes.',
      })
      .exactOptional(),
    track: z
      .string()
      .meta({
        description:
          'Identifier of the track. Form factor tracks have a special prefix as an identifier, for example `wear:production`, `automotive:production`. [More on track name](https://developers.google.com/android-publisher/tracks#ff-track-name)',
      })
      .exactOptional(),
  })
  .meta({ description: 'A track configuration. The resource for TracksService.' })

export type Track = z.infer<typeof TrackSchema>

export const TrackTargetedCountrySchema = z
  .object({
    countryCode: z
      .string()
      .meta({ description: 'The country to target, as a two-letter CLDR code.' })
      .exactOptional(),
  })
  .meta({
    description: 'Representation of a single country where the contents of a track are available.',
  })

export type TrackTargetedCountry = z.infer<typeof TrackTargetedCountrySchema>

export const TrackCountryAvailabilitySchema = z
  .object({
    countries: z
      .array(TrackTargetedCountrySchema)
      .meta({
        description:
          'A list of one or more countries where artifacts in this track are available. This list includes all countries that are targeted by the track, even if only specific carriers are targeted in that country.',
      })
      .exactOptional(),
    restOfWorld: z
      .boolean()
      .meta({
        description:
          'Whether artifacts in this track are available to "rest of the world" countries.',
      })
      .exactOptional(),
    syncWithProduction: z
      .boolean()
      .meta({
        description:
          'Whether this track\'s availability is synced with the default production track. See https://support.google.com/googleplay/android-developer/answer/7550024 for more information on syncing country availability with production. Note that if this is true, the returned "countries" and "rest_of_world" fields will reflect the values for the default production track.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Resource for per-track country availability information.' })

export type TrackCountryAvailability = z.infer<typeof TrackCountryAvailabilitySchema>

export const TracksListResponseSchema = z
  .object({
    kind: z
      .string()
      .meta({ description: 'The kind of this response ("androidpublisher#tracksListResponse").' })
      .exactOptional(),
    tracks: z.array(TrackSchema).meta({ description: 'All tracks.' }).exactOptional(),
  })
  .meta({ description: 'Response listing all tracks.' })

export type TracksListResponse = z.infer<typeof TracksListResponseSchema>

export const VoidedPurchaseSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'This kind represents a voided purchase object in the androidpublisher service.',
      })
      .exactOptional(),
    orderId: z
      .string()
      .meta({
        description:
          'The order id which uniquely identifies a one-time purchase, subscription purchase, or subscription renewal.',
      })
      .exactOptional(),
    purchaseTimeMillis: z
      .string()
      .meta({
        description:
          'The time at which the purchase was made, in milliseconds since the epoch (Jan 1, 1970).',
      })
      .exactOptional(),
    purchaseToken: z
      .string()
      .meta({
        description:
          'The token which uniquely identifies a one-time purchase or subscription. To uniquely identify subscription renewals use order_id (available starting from version 3 of the API).',
      })
      .exactOptional(),
    voidedReason: z
      .int32()
      .meta({
        description:
          'The reason why the purchase was voided, possible values are: 0. Other 1. Remorse 2. Not_received 3. Defective 4. Accidental_purchase 5. Fraud 6. Friendly_fraud 7. Chargeback',
      })
      .exactOptional(),
    voidedSource: z
      .int32()
      .meta({
        description:
          'The initiator of voided purchase, possible values are: 0. User 1. Developer 2. Google',
      })
      .exactOptional(),
    voidedTimeMillis: z
      .string()
      .meta({
        description:
          'The time at which the purchase was canceled/refunded/charged-back, in milliseconds since the epoch (Jan 1, 1970).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A VoidedPurchase resource indicates a purchase that was either canceled/refunded/charged-back.',
  })

export type VoidedPurchase = z.infer<typeof VoidedPurchaseSchema>

export const VoidedPurchasesListResponseSchema = z
  .object({
    pageInfo: PageInfoSchema.meta({
      description: 'General pagination information.',
    }).exactOptional(),
    tokenPagination: TokenPaginationSchema.meta({
      description: 'Pagination information for token pagination.',
    }).exactOptional(),
    voidedPurchases: z.array(VoidedPurchaseSchema).exactOptional(),
  })
  .meta({ description: 'Response for the voidedpurchases.list API.' })

export type VoidedPurchasesListResponse = z.infer<typeof VoidedPurchasesListResponseSchema>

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
    param: z.object({ packageName: z.string() }),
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
    response: InternalAppSharingArtifactSchema,
  })

export const postAndroidpublisherV3ApplicationsInternalappsharingPackageNameArtifactsBundleHandler =
  defineHandler({
    param: z.object({ packageName: z.string() }),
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
    response: InternalAppSharingArtifactSchema,
  })

export const getAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsHandler = defineHandler({
  param: z.object({ packageName: z.string() }),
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
  response: ListDeviceTierConfigsResponseSchema,
})

export const postAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsHandler = defineHandler({
  param: z.object({ packageName: z.string() }),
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
    allowUnknownDevices: z.stringbool().exactOptional(),
  }),
  json: DeviceTierConfigSchema,
  response: DeviceTierConfigSchema,
})

export const getAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsDeviceTierConfigIdHandler =
  defineHandler({
    param: z.object({ packageName: z.string(), deviceTierConfigId: z.string() }),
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
    response: DeviceTierConfigSchema,
  })

export const postAndroidpublisherV3ApplicationsPackageNameEditsHandler = defineHandler({
  param: z.object({ packageName: z.string() }),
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
  json: AppEditSchema,
  response: AppEditSchema,
})

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdHandler = defineHandler({
  param: z.object({ packageName: z.string(), editId: z.string() }),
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
  response: AppEditSchema,
})

export const deleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdHandler = defineHandler({
  param: z.object({ packageName: z.string(), editId: z.string() }),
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
})

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksHandler = defineHandler({
  param: z.object({ packageName: z.string(), editId: z.string() }),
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
  response: ApksListResponseSchema,
})

export const postAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksHandler = defineHandler({
  param: z.object({ packageName: z.string(), editId: z.string() }),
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
  response: ApkSchema,
})

export const postAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksExternallyHostedHandler =
  defineHandler({
    param: z.object({ packageName: z.string(), editId: z.string() }),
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
    json: ApksAddExternallyHostedRequestSchema,
    response: ApksAddExternallyHostedResponseSchema,
  })

export const postAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeDeobfuscationFilesDeobfuscationFileTypeHandler =
  defineHandler({
    param: z.object({
      packageName: z.string(),
      editId: z.string(),
      apkVersionCode: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      deobfuscationFileType: z.enum(['deobfuscationFileTypeUnspecified', 'proguard', 'nativeCode']),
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
    response: DeobfuscationFilesUploadResponseSchema,
  })

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeHandler =
  defineHandler({
    param: z.object({
      packageName: z.string(),
      editId: z.string(),
      apkVersionCode: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      expansionFileType: z.enum(['expansionFileTypeUnspecified', 'main', 'patch']),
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
    response: ExpansionFileSchema,
  })

export const putAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeHandler =
  defineHandler({
    param: z.object({
      packageName: z.string(),
      editId: z.string(),
      apkVersionCode: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      expansionFileType: z.enum(['expansionFileTypeUnspecified', 'main', 'patch']),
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
    json: ExpansionFileSchema,
    response: ExpansionFileSchema,
  })

export const postAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeHandler =
  defineHandler({
    param: z.object({
      packageName: z.string(),
      editId: z.string(),
      apkVersionCode: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      expansionFileType: z.enum(['expansionFileTypeUnspecified', 'main', 'patch']),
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
    response: ExpansionFilesUploadResponseSchema,
  })

export const patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeHandler =
  defineHandler({
    param: z.object({
      packageName: z.string(),
      editId: z.string(),
      apkVersionCode: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      expansionFileType: z.enum(['expansionFileTypeUnspecified', 'main', 'patch']),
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
    json: ExpansionFileSchema,
    response: ExpansionFileSchema,
  })

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdBundlesHandler = defineHandler({
  param: z.object({ packageName: z.string(), editId: z.string() }),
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
  response: BundlesListResponseSchema,
})

export const postAndroidpublisherV3ApplicationsPackageNameEditsEditIdBundlesHandler = defineHandler(
  {
    param: z.object({ packageName: z.string(), editId: z.string() }),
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
      ackBundleInstallationWarning: z.stringbool().exactOptional(),
      deviceTierConfigId: z.string().exactOptional(),
    }),
    response: BundleSchema,
  },
)

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdCountryAvailabilityTrackHandler =
  defineHandler({
    param: z.object({ packageName: z.string(), editId: z.string(), track: z.string() }),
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
    response: TrackCountryAvailabilitySchema,
  })

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetailsHandler = defineHandler({
  param: z.object({ packageName: z.string(), editId: z.string() }),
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
  response: AppDetailsSchema,
})

export const putAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetailsHandler = defineHandler({
  param: z.object({ packageName: z.string(), editId: z.string() }),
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
  json: AppDetailsSchema,
  response: AppDetailsSchema,
})

export const patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetailsHandler =
  defineHandler({
    param: z.object({ packageName: z.string(), editId: z.string() }),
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
    json: AppDetailsSchema,
    response: AppDetailsSchema,
  })

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsHandler = defineHandler(
  {
    param: z.object({ packageName: z.string(), editId: z.string() }),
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
    response: ListingsListResponseSchema,
  },
)

export const deleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsHandler =
  defineHandler({
    param: z.object({ packageName: z.string(), editId: z.string() }),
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
  })

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageHandler =
  defineHandler({
    param: z.object({ packageName: z.string(), editId: z.string(), language: z.string() }),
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
    response: ListingSchema,
  })

export const putAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageHandler =
  defineHandler({
    param: z.object({ packageName: z.string(), editId: z.string(), language: z.string() }),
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
    json: ListingSchema,
    response: ListingSchema,
  })

export const deleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageHandler =
  defineHandler({
    param: z.object({ packageName: z.string(), editId: z.string(), language: z.string() }),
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
  })

export const patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageHandler =
  defineHandler({
    param: z.object({ packageName: z.string(), editId: z.string(), language: z.string() }),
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
    json: ListingSchema,
    response: ListingSchema,
  })

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeHandler =
  defineHandler({
    param: z.object({
      packageName: z.string(),
      editId: z.string(),
      language: z.string(),
      imageType: z.enum([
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
    response: ImagesListResponseSchema,
  })

export const postAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeHandler =
  defineHandler({
    param: z.object({
      packageName: z.string(),
      editId: z.string(),
      language: z.string(),
      imageType: z.enum([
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
    response: ImagesUploadResponseSchema,
  })

export const deleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeHandler =
  defineHandler({
    param: z.object({
      packageName: z.string(),
      editId: z.string(),
      language: z.string(),
      imageType: z.enum([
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
    response: ImagesDeleteAllResponseSchema,
  })

export const deleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeImageIdHandler =
  defineHandler({
    param: z.object({
      packageName: z.string(),
      editId: z.string(),
      language: z.string(),
      imageType: z.enum([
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
      imageId: z.string(),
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
  })

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrackHandler =
  defineHandler({
    param: z.object({ packageName: z.string(), editId: z.string(), track: z.string() }),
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
    response: TestersSchema,
  })

export const putAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrackHandler =
  defineHandler({
    param: z.object({ packageName: z.string(), editId: z.string(), track: z.string() }),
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
    json: TestersSchema,
    response: TestersSchema,
  })

export const patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrackHandler =
  defineHandler({
    param: z.object({ packageName: z.string(), editId: z.string(), track: z.string() }),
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
    json: TestersSchema,
    response: TestersSchema,
  })

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksHandler = defineHandler({
  param: z.object({ packageName: z.string(), editId: z.string() }),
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
  response: TracksListResponseSchema,
})

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrackHandler =
  defineHandler({
    param: z.object({ packageName: z.string(), editId: z.string(), track: z.string() }),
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
    response: TrackSchema,
  })

export const putAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrackHandler =
  defineHandler({
    param: z.object({ packageName: z.string(), editId: z.string(), track: z.string() }),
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
    json: TrackSchema,
    response: TrackSchema,
  })

export const patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrackHandler =
  defineHandler({
    param: z.object({ packageName: z.string(), editId: z.string(), track: z.string() }),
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
    json: TrackSchema,
    response: TrackSchema,
  })

export const postAndroidpublisherV3ApplicationsPackageNameEditsEditIdCommitHandler = defineHandler({
  param: z.object({ packageName: z.string(), editId: z.string() }),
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
    changesNotSentForReview: z.stringbool().exactOptional(),
  }),
  response: AppEditSchema,
})

export const postAndroidpublisherV3ApplicationsPackageNameEditsEditIdValidateHandler =
  defineHandler({
    param: z.object({ packageName: z.string(), editId: z.string() }),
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
    response: AppEditSchema,
  })

export const getAndroidpublisherV3ApplicationsPackageNameGeneratedApksVersionCodeHandler =
  defineHandler({
    param: z.object({
      packageName: z.string(),
      versionCode: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    response: GeneratedApksListResponseSchema,
  })

export const getAndroidpublisherV3ApplicationsPackageNameGeneratedApksVersionCodeDownloadsDownloadIdDownloadHandler =
  defineHandler({
    param: z.object({
      packageName: z.string(),
      versionCode: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      downloadId: z.string(),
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
  })

export const getAndroidpublisherV3ApplicationsPackageNameInappproductsHandler = defineHandler({
  param: z.object({ packageName: z.string() }),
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
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    startIndex: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    token: z.string().exactOptional(),
  }),
  response: InappproductsListResponseSchema,
})

export const postAndroidpublisherV3ApplicationsPackageNameInappproductsHandler = defineHandler({
  param: z.object({ packageName: z.string() }),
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
    autoConvertMissingPrices: z.stringbool().exactOptional(),
  }),
  json: InAppProductSchema,
  response: InAppProductSchema,
})

export const getAndroidpublisherV3ApplicationsPackageNameInappproductsSkuHandler = defineHandler({
  param: z.object({ packageName: z.string(), sku: z.string() }),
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
  response: InAppProductSchema,
})

export const putAndroidpublisherV3ApplicationsPackageNameInappproductsSkuHandler = defineHandler({
  param: z.object({ packageName: z.string(), sku: z.string() }),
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
    allowMissing: z.stringbool().exactOptional(),
    autoConvertMissingPrices: z.stringbool().exactOptional(),
  }),
  json: InAppProductSchema,
  response: InAppProductSchema,
})

export const deleteAndroidpublisherV3ApplicationsPackageNameInappproductsSkuHandler = defineHandler(
  {
    param: z.object({ packageName: z.string(), sku: z.string() }),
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
  },
)

export const patchAndroidpublisherV3ApplicationsPackageNameInappproductsSkuHandler = defineHandler({
  param: z.object({ packageName: z.string(), sku: z.string() }),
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
    autoConvertMissingPrices: z.stringbool().exactOptional(),
  }),
  json: InAppProductSchema,
  response: InAppProductSchema,
})

export const postAndroidpublisherV3ApplicationsPackageNameOrdersOrderIdRefundHandler =
  defineHandler({
    param: z.object({ packageName: z.string(), orderId: z.string() }),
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
      revoke: z.stringbool().exactOptional(),
    }),
  })

export const postAndroidpublisherV3ApplicationsPackageNamePricingConvertRegionPricesHandler =
  defineHandler({
    param: z.object({ packageName: z.string() }),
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
    json: ConvertRegionPricesRequestSchema,
    response: ConvertRegionPricesResponseSchema,
  })

export const getAndroidpublisherV3ApplicationsPackageNamePurchasesProductsProductIdTokensTokenHandler =
  defineHandler({
    param: z.object({ packageName: z.string(), productId: z.string(), token: z.string() }),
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
    response: ProductPurchaseSchema,
  })

export const postAndroidpublisherV3ApplicationsPackageNamePurchasesProductsProductIdTokensTokenAcknowledgeHandler =
  defineHandler({
    param: z.object({ packageName: z.string(), productId: z.string(), token: z.string() }),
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
    json: ProductPurchasesAcknowledgeRequestSchema,
  })

export const postAndroidpublisherV3ApplicationsPackageNamePurchasesProductsProductIdTokensTokenConsumeHandler =
  defineHandler({
    param: z.object({ packageName: z.string(), productId: z.string(), token: z.string() }),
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
  })

export const getAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenHandler =
  defineHandler({
    param: z.object({ packageName: z.string(), subscriptionId: z.string(), token: z.string() }),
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
    response: SubscriptionPurchaseSchema,
  })

export const postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenAcknowledgeHandler =
  defineHandler({
    param: z.object({ packageName: z.string(), subscriptionId: z.string(), token: z.string() }),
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
    json: SubscriptionPurchasesAcknowledgeRequestSchema,
  })

export const postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenCancelHandler =
  defineHandler({
    param: z.object({ packageName: z.string(), subscriptionId: z.string(), token: z.string() }),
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
  })

export const postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenDeferHandler =
  defineHandler({
    param: z.object({ packageName: z.string(), subscriptionId: z.string(), token: z.string() }),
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
    json: SubscriptionPurchasesDeferRequestSchema,
    response: SubscriptionPurchasesDeferResponseSchema,
  })

export const postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenRefundHandler =
  defineHandler({
    param: z.object({ packageName: z.string(), subscriptionId: z.string(), token: z.string() }),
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
  })

export const postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenRevokeHandler =
  defineHandler({
    param: z.object({ packageName: z.string(), subscriptionId: z.string(), token: z.string() }),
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
  })

export const getAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsv2TokensTokenHandler =
  defineHandler({
    param: z.object({ packageName: z.string(), token: z.string() }),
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
    response: SubscriptionPurchaseV2Schema,
  })

export const getAndroidpublisherV3ApplicationsPackageNamePurchasesVoidedpurchasesHandler =
  defineHandler({
    param: z.object({ packageName: z.string() }),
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
      endTime: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      startIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      startTime: z.string().exactOptional(),
      token: z.string().exactOptional(),
      type: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
    response: VoidedPurchasesListResponseSchema,
  })

export const getAndroidpublisherV3ApplicationsPackageNameReviewsHandler = defineHandler({
  param: z.object({ packageName: z.string() }),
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
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    startIndex: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    token: z.string().exactOptional(),
    translationLanguage: z.string().exactOptional(),
  }),
  response: ReviewsListResponseSchema,
})

export const getAndroidpublisherV3ApplicationsPackageNameReviewsReviewIdHandler = defineHandler({
  param: z.object({ packageName: z.string(), reviewId: z.string() }),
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
    translationLanguage: z.string().exactOptional(),
  }),
  response: ReviewSchema,
})

export const postAndroidpublisherV3ApplicationsPackageNameReviewsReviewIdReplyHandler =
  defineHandler({
    param: z.object({ packageName: z.string(), reviewId: z.string() }),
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
    json: ReviewsReplyRequestSchema,
    response: ReviewsReplyResponseSchema,
  })

export const getAndroidpublisherV3ApplicationsPackageNameSubscriptionsHandler = defineHandler({
  param: z.object({ packageName: z.string() }),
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
    showArchived: z.stringbool().exactOptional(),
  }),
  response: ListSubscriptionsResponseSchema,
})

export const postAndroidpublisherV3ApplicationsPackageNameSubscriptionsHandler = defineHandler({
  param: z.object({ packageName: z.string() }),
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
    productId: z.string().exactOptional(),
    'regionsVersion.version': z.string().exactOptional(),
  }),
  json: SubscriptionSchema,
  response: SubscriptionSchema,
})

export const getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdHandler =
  defineHandler({
    param: z.object({ packageName: z.string(), productId: z.string() }),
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
    response: SubscriptionSchema,
  })

export const deleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdHandler =
  defineHandler({
    param: z.object({ packageName: z.string(), productId: z.string() }),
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
  })

export const patchAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdHandler =
  defineHandler({
    param: z.object({ packageName: z.string(), productId: z.string() }),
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
      'regionsVersion.version': z.string().exactOptional(),
      updateMask: z.string().exactOptional(),
    }),
    json: SubscriptionSchema,
    response: SubscriptionSchema,
  })

export const deleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdHandler =
  defineHandler({
    param: z.object({ packageName: z.string(), productId: z.string(), basePlanId: z.string() }),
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
  })

export const getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersHandler =
  defineHandler({
    param: z.object({ packageName: z.string(), productId: z.string(), basePlanId: z.string() }),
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
    response: ListSubscriptionOffersResponseSchema,
  })

export const postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersHandler =
  defineHandler({
    param: z.object({ packageName: z.string(), productId: z.string(), basePlanId: z.string() }),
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
      offerId: z.string().exactOptional(),
      'regionsVersion.version': z.string().exactOptional(),
    }),
    json: SubscriptionOfferSchema,
    response: SubscriptionOfferSchema,
  })

export const getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdHandler =
  defineHandler({
    param: z.object({
      packageName: z.string(),
      productId: z.string(),
      basePlanId: z.string(),
      offerId: z.string(),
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
    response: SubscriptionOfferSchema,
  })

export const deleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdHandler =
  defineHandler({
    param: z.object({
      packageName: z.string(),
      productId: z.string(),
      basePlanId: z.string(),
      offerId: z.string(),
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
  })

export const patchAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdHandler =
  defineHandler({
    param: z.object({
      packageName: z.string(),
      productId: z.string(),
      basePlanId: z.string(),
      offerId: z.string(),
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
      'regionsVersion.version': z.string().exactOptional(),
      updateMask: z.string().exactOptional(),
    }),
    json: SubscriptionOfferSchema,
    response: SubscriptionOfferSchema,
  })

export const postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdActivateHandler =
  defineHandler({
    param: z.object({
      packageName: z.string(),
      productId: z.string(),
      basePlanId: z.string(),
      offerId: z.string(),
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
    json: ActivateSubscriptionOfferRequestSchema,
    response: SubscriptionOfferSchema,
  })

export const postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdDeactivateHandler =
  defineHandler({
    param: z.object({
      packageName: z.string(),
      productId: z.string(),
      basePlanId: z.string(),
      offerId: z.string(),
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
    json: DeactivateSubscriptionOfferRequestSchema,
    response: SubscriptionOfferSchema,
  })

export const postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdActivateHandler =
  defineHandler({
    param: z.object({ packageName: z.string(), productId: z.string(), basePlanId: z.string() }),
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
    json: ActivateBasePlanRequestSchema,
    response: SubscriptionSchema,
  })

export const postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdDeactivateHandler =
  defineHandler({
    param: z.object({ packageName: z.string(), productId: z.string(), basePlanId: z.string() }),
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
    json: DeactivateBasePlanRequestSchema,
    response: SubscriptionSchema,
  })

export const postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdMigratePricesHandler =
  defineHandler({
    param: z.object({ packageName: z.string(), productId: z.string(), basePlanId: z.string() }),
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
    json: MigrateBasePlanPricesRequestSchema,
    response: MigrateBasePlanPricesResponseSchema,
  })

export const postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdArchiveHandler =
  defineHandler({
    param: z.object({ packageName: z.string(), productId: z.string() }),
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
    json: ArchiveSubscriptionRequestSchema,
    response: SubscriptionSchema,
  })

export const getAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsHandler =
  defineHandler({
    param: z.object({ packageName: z.string(), versionCode: z.string() }),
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
    response: SystemApksListResponseSchema,
  })

export const postAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsHandler =
  defineHandler({
    param: z.object({ packageName: z.string(), versionCode: z.string() }),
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
    json: VariantSchema,
    response: VariantSchema,
  })

export const getAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsVariantIdHandler =
  defineHandler({
    param: z.object({
      packageName: z.string(),
      versionCode: z.string(),
      variantId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    response: VariantSchema,
  })

export const getAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsVariantIdDownloadHandler =
  defineHandler({
    param: z.object({
      packageName: z.string(),
      versionCode: z.string(),
      variantId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
  })

export const getAndroidpublisherV3NameHandler = defineHandler({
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
  response: ExternalTransactionSchema,
})

export const deleteAndroidpublisherV3NameHandler = defineHandler({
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
})

export const patchAndroidpublisherV3NameHandler = defineHandler({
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
    updateMask: z.string().exactOptional(),
  }),
  json: UserSchema,
  response: UserSchema,
})

export const postAndroidpublisherV3NameRefundHandler = defineHandler({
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
  json: RefundExternalTransactionRequestSchema,
  response: ExternalTransactionSchema,
})

export const postAndroidpublisherV3ParentExternalTransactionsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
    externalTransactionId: z.string().exactOptional(),
  }),
  json: ExternalTransactionSchema,
  response: ExternalTransactionSchema,
})

export const postAndroidpublisherV3ParentGrantsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
  json: GrantSchema,
  response: GrantSchema,
})

export const getAndroidpublisherV3ParentUsersHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
  response: ListUsersResponseSchema,
})

export const postAndroidpublisherV3ParentUsersHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
