import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const TargetingRuleScopeSchema = v.pipe(
  v.partial(
    v.object({
      specificSubscriptionInApp: v.pipe(
        v.string(),
        v.description(
          'The scope of the current targeting rule is the subscription with the specified subscription ID. Must be a subscription within the same parent app.',
        ),
      ),
    }),
  ),
  v.description(
    'Defines the scope of subscriptions which a targeting rule can match to target offers to users based on past or current entitlement.',
  ),
)

export type TargetingRuleScope = v.InferOutput<typeof TargetingRuleScopeSchema>

export const AcquisitionTargetingRuleSchema = v.pipe(
  v.partial(
    v.object({
      scope: v.pipe(
        TargetingRuleScopeSchema,
        v.description(
          'Required. The scope of subscriptions this rule considers. Only allows "this subscription" and "any subscription in app".',
        ),
      ),
    }),
  ),
  v.description('Represents a targeting rule of the form: User never had {scope} before.'),
)

export type AcquisitionTargetingRule = v.InferOutput<typeof AcquisitionTargetingRuleSchema>

export const ActivateBasePlanRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request message for ActivateBasePlan.'),
)

export type ActivateBasePlanRequest = v.InferOutput<typeof ActivateBasePlanRequestSchema>

export const ActivateSubscriptionOfferRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request message for ActivateSubscriptionOffer.'),
)

export type ActivateSubscriptionOfferRequest = v.InferOutput<
  typeof ActivateSubscriptionOfferRequestSchema
>

export const ApkBinarySchema = v.pipe(
  v.partial(
    v.object({
      sha1: v.pipe(
        v.string(),
        v.description(
          'A sha1 hash of the APK payload, encoded as a hex string and matching the output of the sha1sum command.',
        ),
      ),
      sha256: v.pipe(
        v.string(),
        v.description(
          'A sha256 hash of the APK payload, encoded as a hex string and matching the output of the sha256sum command.',
        ),
      ),
    }),
  ),
  v.description('Represents the binary payload of an APK.'),
)

export type ApkBinary = v.InferOutput<typeof ApkBinarySchema>

export const ApkSchema = v.pipe(
  v.partial(
    v.object({
      binary: v.pipe(
        ApkBinarySchema,
        v.description('Information about the binary payload of this APK.'),
      ),
      versionCode: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The version code of the APK, as specified in the manifest file.'),
      ),
    }),
  ),
  v.description('Information about an APK. The resource for ApksService.'),
)

export type Apk = v.InferOutput<typeof ApkSchema>

export const UsesPermissionSchema = v.pipe(
  v.partial(
    v.object({
      maxSdkVersion: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Optionally, the maximum SDK version for which the permission is required.'),
      ),
      name: v.pipe(v.string(), v.description('The name of the permission requested.')),
    }),
  ),
  v.description('A permission used by this APK.'),
)

export type UsesPermission = v.InferOutput<typeof UsesPermissionSchema>

export const ExternallyHostedApkSchema = v.pipe(
  v.partial(
    v.object({
      applicationLabel: v.pipe(v.string(), v.description('The application label.')),
      certificateBase64s: v.pipe(
        v.array(v.string()),
        v.description(
          'A certificate (or array of certificates if a certificate-chain is used) used to sign this APK, represented as a base64 encoded byte array.',
        ),
      ),
      externallyHostedUrl: v.pipe(
        v.string(),
        v.description('The URL at which the APK is hosted. This must be an https URL.'),
      ),
      fileSha1Base64: v.pipe(
        v.string(),
        v.description('The sha1 checksum of this APK, represented as a base64 encoded byte array.'),
      ),
      fileSha256Base64: v.pipe(
        v.string(),
        v.description(
          'The sha256 checksum of this APK, represented as a base64 encoded byte array.',
        ),
      ),
      fileSize: v.pipe(v.string(), v.description('The file size in bytes of this APK.')),
      iconBase64: v.pipe(
        v.string(),
        v.description('The icon image from the APK, as a base64 encoded byte array.'),
      ),
      maximumSdk: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum SDK supported by this APK (optional).'),
      ),
      minimumSdk: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The minimum SDK targeted by this APK.'),
      ),
      nativeCodes: v.pipe(
        v.array(v.string()),
        v.description('The native code environments supported by this APK (optional).'),
      ),
      packageName: v.pipe(v.string(), v.description('The package name.')),
      usesFeatures: v.pipe(
        v.array(v.string()),
        v.description('The features required by this APK (optional).'),
      ),
      usesPermissions: v.pipe(
        v.array(UsesPermissionSchema),
        v.description('The permissions requested by this APK.'),
      ),
      versionCode: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The version code of this APK.'),
      ),
      versionName: v.pipe(v.string(), v.description('The version name of this APK.')),
    }),
  ),
  v.description(
    'Defines an APK available for this application that is hosted externally and not uploaded to Google Play. This function is only available to organizations using Managed Play whose application is configured to restrict distribution to the organizations.',
  ),
)

export type ExternallyHostedApk = v.InferOutput<typeof ExternallyHostedApkSchema>

export const ApksAddExternallyHostedRequestSchema = v.pipe(
  v.partial(
    v.object({
      externallyHostedApk: v.pipe(
        ExternallyHostedApkSchema,
        v.description('The definition of the externally-hosted APK and where it is located.'),
      ),
    }),
  ),
  v.description('Request to create a new externally hosted APK.'),
)

export type ApksAddExternallyHostedRequest = v.InferOutput<
  typeof ApksAddExternallyHostedRequestSchema
>

export const ApksAddExternallyHostedResponseSchema = v.pipe(
  v.partial(
    v.object({
      externallyHostedApk: v.pipe(
        ExternallyHostedApkSchema,
        v.description('The definition of the externally-hosted APK and where it is located.'),
      ),
    }),
  ),
  v.description('Response for creating a new externally hosted APK.'),
)

export type ApksAddExternallyHostedResponse = v.InferOutput<
  typeof ApksAddExternallyHostedResponseSchema
>

export const ApksListResponseSchema = v.pipe(
  v.partial(
    v.object({
      apks: v.pipe(v.array(ApkSchema), v.description('All APKs.')),
      kind: v.pipe(
        v.string(),
        v.description('The kind of this response ("androidpublisher#apksListResponse").'),
      ),
    }),
  ),
  v.description('Response listing all APKs.'),
)

export type ApksListResponse = v.InferOutput<typeof ApksListResponseSchema>

export const AppDetailsSchema = v.pipe(
  v.partial(
    v.object({
      contactEmail: v.pipe(
        v.string(),
        v.description('The user-visible support email for this app.'),
      ),
      contactPhone: v.pipe(
        v.string(),
        v.description('The user-visible support telephone number for this app.'),
      ),
      contactWebsite: v.pipe(v.string(), v.description('The user-visible website for this app.')),
      defaultLanguage: v.pipe(
        v.string(),
        v.description('Default language code, in BCP 47 format (eg "en-US").'),
      ),
    }),
  ),
  v.description('The app details. The resource for DetailsService.'),
)

export type AppDetails = v.InferOutput<typeof AppDetailsSchema>

export const AppEditSchema = v.pipe(
  v.partial(
    v.object({
      expiryTimeSeconds: v.pipe(
        v.string(),
        v.description(
          'Output only. The time (as seconds since Epoch) at which the edit will expire and will be no longer valid for use.',
        ),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.string(),
        v.description('Output only. Identifier of the edit. Can be used in subsequent API calls.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('An app edit. The resource for EditsService.'),
)

export type AppEdit = v.InferOutput<typeof AppEditSchema>

export const ArchiveSubscriptionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request message for ArchiveSubscription.'),
)

export type ArchiveSubscriptionRequest = v.InferOutput<typeof ArchiveSubscriptionRequestSchema>

export const AutoRenewingBasePlanTypeSchema = v.pipe(
  v.partial(
    v.object({
      billingPeriodDuration: v.pipe(
        v.string(),
        v.description(
          'Required. Subscription period, specified in ISO 8601 format. For a list of acceptable billing periods, refer to the help center.',
        ),
      ),
      gracePeriodDuration: v.pipe(
        v.string(),
        v.description(
          'Grace period of the subscription, specified in ISO 8601 format. Acceptable values are P0D (zero days), P3D (3 days), P7D (7 days), P14D (14 days), and P30D (30 days). If not specified, a default value will be used based on the recurring period duration.',
        ),
      ),
      legacyCompatible: v.pipe(
        v.boolean(),
        v.description(
          'Whether the renewing base plan is backward compatible. The backward compatible base plan is returned by the Google Play Billing Library deprecated method querySkuDetailsAsync(). Only one renewing base plan can be marked as legacy compatible for a given subscription.',
        ),
      ),
      legacyCompatibleSubscriptionOfferId: v.pipe(
        v.string(),
        v.description(
          'Subscription offer id which is legacy compatible. The backward compatible subscription offer is returned by the Google Play Billing Library deprecated method querySkuDetailsAsync(). Only one subscription offer can be marked as legacy compatible for a given renewing base plan. To have no Subscription offer as legacy compatible set this field as empty string.',
        ),
      ),
      prorationMode: v.pipe(
        v.picklist([
          'SUBSCRIPTION_PRORATION_MODE_UNSPECIFIED',
          'SUBSCRIPTION_PRORATION_MODE_CHARGE_ON_NEXT_BILLING_DATE',
          'SUBSCRIPTION_PRORATION_MODE_CHARGE_FULL_PRICE_IMMEDIATELY',
        ]),
        v.description(
          'The proration mode for the base plan determines what happens when a user switches to this plan from another base plan. If unspecified, defaults to CHARGE_ON_NEXT_BILLING_DATE.',
        ),
      ),
      resubscribeState: v.pipe(
        v.picklist([
          'RESUBSCRIBE_STATE_UNSPECIFIED',
          'RESUBSCRIBE_STATE_ACTIVE',
          'RESUBSCRIBE_STATE_INACTIVE',
        ]),
        v.description(
          'Whether users should be able to resubscribe to this base plan in Google Play surfaces. Defaults to RESUBSCRIBE_STATE_ACTIVE if not specified.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a base plan that automatically renews at the end of its subscription period.',
  ),
)

export type AutoRenewingBasePlanType = v.InferOutput<typeof AutoRenewingBasePlanTypeSchema>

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

export const SubscriptionItemPriceChangeDetailsSchema = v.pipe(
  v.partial(
    v.object({
      expectedNewPriceChargeTime: v.pipe(
        v.string(),
        v.description(
          'The renewal time at which the price change will become effective for the user. This is subject to change(to a future time) due to cases where the renewal time shifts like pause.',
        ),
      ),
      newPrice: v.pipe(
        MoneySchema,
        v.description('New recurring price for the subscription item.'),
      ),
      priceChangeMode: v.pipe(
        v.picklist(['PRICE_CHANGE_MODE_UNSPECIFIED', 'PRICE_DECREASE', 'PRICE_INCREASE']),
        v.description('Price change mode specifies how the subscription item price is changing.'),
      ),
      priceChangeState: v.pipe(
        v.picklist(['PRICE_CHANGE_STATE_UNSPECIFIED', 'OUTSTANDING', 'CONFIRMED', 'APPLIED']),
        v.description('State the price change is currently in.'),
      ),
    }),
  ),
  v.description('Price change related information of a subscription item.'),
)

export type SubscriptionItemPriceChangeDetails = v.InferOutput<
  typeof SubscriptionItemPriceChangeDetailsSchema
>

export const AutoRenewingPlanSchema = v.pipe(
  v.partial(
    v.object({
      autoRenewEnabled: v.pipe(
        v.boolean(),
        v.description(
          'If the subscription is currently set to auto-renew, e.g. the user has not canceled the subscription',
        ),
      ),
      priceChangeDetails: v.pipe(
        SubscriptionItemPriceChangeDetailsSchema,
        v.description(
          'The information of the last price change for the item since subscription signup.',
        ),
      ),
    }),
  ),
  v.description('Information related to an auto renewing plan.'),
)

export type AutoRenewingPlan = v.InferOutput<typeof AutoRenewingPlanSchema>

export const OfferTagSchema = v.pipe(
  v.partial(
    v.object({
      tag: v.pipe(
        v.string(),
        v.description(
          'Must conform with RFC-1034. That is, this string can only contain lower-case letters (a-z), numbers (0-9), and hyphens (-), and be at most 20 characters.',
        ),
      ),
    }),
  ),
  v.description('Represents a custom tag specified for base plans and subscription offers.'),
)

export type OfferTag = v.InferOutput<typeof OfferTagSchema>

export const OtherRegionsBasePlanConfigSchema = v.pipe(
  v.partial(
    v.object({
      eurPrice: v.pipe(
        MoneySchema,
        v.description('Required. Price in EUR to use for any new locations Play may launch in.'),
      ),
      newSubscriberAvailability: v.pipe(
        v.boolean(),
        v.description(
          'Whether the base plan is available for new subscribers in any new locations Play may launch in. If not specified, this will default to false.',
        ),
      ),
      usdPrice: v.pipe(
        MoneySchema,
        v.description('Required. Price in USD to use for any new locations Play may launch in.'),
      ),
    }),
  ),
  v.description('Pricing information for any new locations Play may launch in.'),
)

export type OtherRegionsBasePlanConfig = v.InferOutput<typeof OtherRegionsBasePlanConfigSchema>

export const PrepaidBasePlanTypeSchema = v.pipe(
  v.partial(
    v.object({
      billingPeriodDuration: v.pipe(
        v.string(),
        v.description(
          'Required. Subscription period, specified in ISO 8601 format. For a list of acceptable billing periods, refer to the help center.',
        ),
      ),
      timeExtension: v.pipe(
        v.picklist([
          'TIME_EXTENSION_UNSPECIFIED',
          'TIME_EXTENSION_ACTIVE',
          'TIME_EXTENSION_INACTIVE',
        ]),
        v.description(
          'Whether users should be able to extend this prepaid base plan in Google Play surfaces. Defaults to TIME_EXTENSION_ACTIVE if not specified.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a base plan that does not automatically renew at the end of the base plan, and must be manually renewed by the user.',
  ),
)

export type PrepaidBasePlanType = v.InferOutput<typeof PrepaidBasePlanTypeSchema>

export const RegionalBasePlanConfigSchema = v.pipe(
  v.partial(
    v.object({
      newSubscriberAvailability: v.pipe(
        v.boolean(),
        v.description(
          'Whether the base plan in the specified region is available for new subscribers. Existing subscribers will not have their subscription canceled if this value is set to false. If not specified, this will default to false.',
        ),
      ),
      price: v.pipe(
        MoneySchema,
        v.description(
          'The price of the base plan in the specified region. Must be set if the base plan is available to new subscribers. Must be set in the currency that is linked to the specified region.',
        ),
      ),
      regionCode: v.pipe(
        v.string(),
        v.description(
          'Required. Region code this configuration applies to, as defined by ISO 3166-2, e.g. "US".',
        ),
      ),
    }),
  ),
  v.description('Configuration for a base plan specific to a region.'),
)

export type RegionalBasePlanConfig = v.InferOutput<typeof RegionalBasePlanConfigSchema>

export const BasePlanSchema = v.pipe(
  v.partial(
    v.object({
      autoRenewingBasePlanType: v.pipe(
        AutoRenewingBasePlanTypeSchema,
        v.description('Set when the base plan automatically renews at a regular interval.'),
      ),
      basePlanId: v.pipe(
        v.string(),
        v.description(
          'Required. Immutable. The unique identifier of this base plan. Must be unique within the subscription, and conform with RFC-1034. That is, this ID can only contain lower-case letters (a-z), numbers (0-9), and hyphens (-), and be at most 63 characters.',
        ),
      ),
      offerTags: v.pipe(
        v.array(OfferTagSchema),
        v.description(
          'List of up to 20 custom tags specified for this base plan, and returned to the app through the billing library. Subscription offers for this base plan will also receive these offer tags in the billing library.',
        ),
      ),
      otherRegionsConfig: v.pipe(
        OtherRegionsBasePlanConfigSchema,
        v.description(
          'Pricing information for any new locations Play may launch in the future. If omitted, the BasePlan will not be automatically available any new locations Play may launch in the future.',
        ),
      ),
      prepaidBasePlanType: v.pipe(
        PrepaidBasePlanTypeSchema,
        v.description(
          'Set when the base plan does not automatically renew at the end of the billing period.',
        ),
      ),
      regionalConfigs: v.pipe(
        v.array(RegionalBasePlanConfigSchema),
        v.description('Region-specific information for this base plan.'),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'DRAFT', 'ACTIVE', 'INACTIVE']),
        v.description(
          "Output only. The state of the base plan, i.e. whether it's active. Draft and inactive base plans can be activated or deleted. Active base plans can be made inactive. Inactive base plans can be canceled. This field cannot be changed by updating the resource. Use the dedicated endpoints instead.",
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A single base plan for a subscription.'),
)

export type BasePlan = v.InferOutput<typeof BasePlanSchema>

export const BundleSchema = v.pipe(
  v.partial(
    v.object({
      sha1: v.pipe(
        v.string(),
        v.description(
          'A sha1 hash of the upload payload, encoded as a hex string and matching the output of the sha1sum command.',
        ),
      ),
      sha256: v.pipe(
        v.string(),
        v.description(
          'A sha256 hash of the upload payload, encoded as a hex string and matching the output of the sha256sum command.',
        ),
      ),
      versionCode: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "The version code of the Android App Bundle, as specified in the Android App Bundle's base module APK manifest file.",
        ),
      ),
    }),
  ),
  v.description('Information about an app bundle. The resource for BundlesService.'),
)

export type Bundle = v.InferOutput<typeof BundleSchema>

export const BundlesListResponseSchema = v.pipe(
  v.partial(
    v.object({
      bundles: v.pipe(v.array(BundleSchema), v.description('All app bundles.')),
      kind: v.pipe(
        v.string(),
        v.description('The kind of this response ("androidpublisher#bundlesListResponse").'),
      ),
    }),
  ),
  v.description('Response listing all app bundles.'),
)

export type BundlesListResponse = v.InferOutput<typeof BundlesListResponseSchema>

export const CancelSurveyResultSchema = v.pipe(
  v.partial(
    v.object({
      reason: v.pipe(
        v.picklist([
          'CANCEL_SURVEY_REASON_UNSPECIFIED',
          'CANCEL_SURVEY_REASON_NOT_ENOUGH_USAGE',
          'CANCEL_SURVEY_REASON_TECHNICAL_ISSUES',
          'CANCEL_SURVEY_REASON_COST_RELATED',
          'CANCEL_SURVEY_REASON_FOUND_BETTER_APP',
          'CANCEL_SURVEY_REASON_OTHERS',
        ]),
        v.description('The reason the user selected in the cancel survey.'),
      ),
      reasonUserInput: v.pipe(
        v.string(),
        v.description(
          "Only set for CANCEL_SURVEY_REASON_OTHERS. This is the user's freeform response to the survey.",
        ),
      ),
    }),
  ),
  v.description('Result of the cancel survey when the subscription was canceled by the user.'),
)

export type CancelSurveyResult = v.InferOutput<typeof CancelSurveyResultSchema>

export const DeveloperInitiatedCancellationSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Information specific to cancellations initiated by developers.'),
)

export type DeveloperInitiatedCancellation = v.InferOutput<
  typeof DeveloperInitiatedCancellationSchema
>

export const ReplacementCancellationSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Information specific to cancellations caused by subscription replacement.'),
)

export type ReplacementCancellation = v.InferOutput<typeof ReplacementCancellationSchema>

export const SystemInitiatedCancellationSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Information specific to cancellations initiated by Google system.'),
)

export type SystemInitiatedCancellation = v.InferOutput<typeof SystemInitiatedCancellationSchema>

export const UserInitiatedCancellationSchema = v.pipe(
  v.partial(
    v.object({
      cancelSurveyResult: v.pipe(
        CancelSurveyResultSchema,
        v.description(
          'Information provided by the user when they complete the subscription cancellation flow (cancellation reason survey).',
        ),
      ),
      cancelTime: v.pipe(
        v.string(),
        v.description(
          'The time at which the subscription was canceled by the user. The user might still have access to the subscription after this time. Use line_items.expiry_time to determine if a user still has access.',
        ),
      ),
    }),
  ),
  v.description('Information specific to cancellations initiated by users.'),
)

export type UserInitiatedCancellation = v.InferOutput<typeof UserInitiatedCancellationSchema>

export const CanceledStateContextSchema = v.pipe(
  v.partial(
    v.object({
      developerInitiatedCancellation: v.pipe(
        DeveloperInitiatedCancellationSchema,
        v.description('Subscription was canceled by the developer.'),
      ),
      replacementCancellation: v.pipe(
        ReplacementCancellationSchema,
        v.description('Subscription was replaced by a new subscription.'),
      ),
      systemInitiatedCancellation: v.pipe(
        SystemInitiatedCancellationSchema,
        v.description(
          'Subscription was canceled by the system, for example because of a billing problem.',
        ),
      ),
      userInitiatedCancellation: v.pipe(
        UserInitiatedCancellationSchema,
        v.description('Subscription was canceled by user.'),
      ),
    }),
  ),
  v.description('Information specific to a subscription in canceled state.'),
)

export type CanceledStateContext = v.InferOutput<typeof CanceledStateContextSchema>

export const TimestampSchema = v.pipe(
  v.partial(
    v.object({
      nanos: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Non-negative fractions of a second at nanosecond resolution. Must be from 0 to 999,999,999 inclusive.',
        ),
      ),
      seconds: v.pipe(
        v.string(),
        v.description('Represents seconds of UTC time since Unix epoch.'),
      ),
    }),
  ),
  v.description(
    'A Timestamp represents a point in time independent of any time zone or local calendar, encoded as a count of seconds and fractions of seconds at nanosecond resolution. The count is relative to an epoch at UTC midnight on January 1, 1970.',
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const DeveloperCommentSchema = v.pipe(
  v.partial(
    v.object({
      lastModified: v.pipe(
        TimestampSchema,
        v.description('The last time at which this comment was updated.'),
      ),
      text: v.pipe(v.string(), v.description('The content of the comment, i.e. reply body.')),
    }),
  ),
  v.description('Developer entry from conversation between user and developer.'),
)

export type DeveloperComment = v.InferOutput<typeof DeveloperCommentSchema>

export const DeviceMetadataSchema = v.pipe(
  v.partial(
    v.object({
      cpuMake: v.pipe(v.string(), v.description('Device CPU make, e.g. "Qualcomm"')),
      cpuModel: v.pipe(v.string(), v.description('Device CPU model, e.g. "MSM8974"')),
      deviceClass: v.pipe(v.string(), v.description('Device class (e.g. tablet)')),
      glEsVersion: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('OpenGL version'),
      ),
      manufacturer: v.pipe(v.string(), v.description('Device manufacturer (e.g. Motorola)')),
      nativePlatform: v.pipe(
        v.string(),
        v.description('Comma separated list of native platforms (e.g. "arm", "arm7")'),
      ),
      productName: v.pipe(v.string(), v.description('Device model name (e.g. Droid)')),
      ramMb: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Device RAM in Megabytes, e.g. "2048"'),
      ),
      screenDensityDpi: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Screen density in DPI'),
      ),
      screenHeightPx: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Screen height in pixels'),
      ),
      screenWidthPx: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Screen width in pixels'),
      ),
    }),
  ),
  v.description("Characteristics of the user's device."),
)

export type DeviceMetadata = v.InferOutput<typeof DeviceMetadataSchema>

export const UserCommentSchema = v.pipe(
  v.partial(
    v.object({
      androidOsVersion: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "Integer Android SDK version of the user's device at the time the review was written, e.g. 23 is Marshmallow. May be absent.",
        ),
      ),
      appVersionCode: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Integer version code of the app as installed at the time the review was written. May be absent.',
        ),
      ),
      appVersionName: v.pipe(
        v.string(),
        v.description(
          'String version name of the app as installed at the time the review was written. May be absent.',
        ),
      ),
      device: v.pipe(
        v.string(),
        v.description("Codename for the reviewer's device, e.g. klte, flounder. May be absent."),
      ),
      deviceMetadata: v.pipe(
        DeviceMetadataSchema,
        v.description("Information about the characteristics of the user's device."),
      ),
      lastModified: v.pipe(
        TimestampSchema,
        v.description('The last time at which this comment was updated.'),
      ),
      originalText: v.pipe(
        v.string(),
        v.description(
          'Untranslated text of the review, where the review was translated. If the review was not translated this is left blank.',
        ),
      ),
      reviewerLanguage: v.pipe(
        v.string(),
        v.description(
          'Language code for the reviewer. This is taken from the device settings so is not guaranteed to match the language the review is written in. May be absent.',
        ),
      ),
      starRating: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The star rating associated with the review, from 1 to 5.'),
      ),
      text: v.pipe(
        v.string(),
        v.description(
          'The content of the comment, i.e. review body. In some cases users have been able to write a review with separate title and body; in those cases the title and body are concatenated and separated by a tab character.',
        ),
      ),
      thumbsDownCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of users who have given this review a thumbs down.'),
      ),
      thumbsUpCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of users who have given this review a thumbs up.'),
      ),
    }),
  ),
  v.description('User entry from conversation between user and developer.'),
)

export type UserComment = v.InferOutput<typeof UserCommentSchema>

export const CommentSchema = v.pipe(
  v.partial(
    v.object({
      developerComment: v.pipe(
        DeveloperCommentSchema,
        v.description('A comment from a developer.'),
      ),
      userComment: v.pipe(UserCommentSchema, v.description('A comment from a user.')),
    }),
  ),
  v.description('An entry of conversation between user and developer.'),
)

export type Comment = v.InferOutput<typeof CommentSchema>

export const ConvertRegionPricesRequestSchema = v.pipe(
  v.partial(
    v.object({
      price: v.pipe(
        MoneySchema,
        v.description('The intital price to convert other regions from. Tax exclusive.'),
      ),
    }),
  ),
  v.description('Request message for ConvertRegionPrices.'),
)

export type ConvertRegionPricesRequest = v.InferOutput<typeof ConvertRegionPricesRequestSchema>

export const ConvertedOtherRegionsPriceSchema = v.pipe(
  v.partial(
    v.object({
      eurPrice: v.pipe(
        MoneySchema,
        v.description('Price in EUR to use for the "Other regions" location exclusive of taxes.'),
      ),
      usdPrice: v.pipe(
        MoneySchema,
        v.description('Price in USD to use for the "Other regions" location exclusive of taxes.'),
      ),
    }),
  ),
  v.description('Converted other regions prices.'),
)

export type ConvertedOtherRegionsPrice = v.InferOutput<typeof ConvertedOtherRegionsPriceSchema>

export const ConvertedRegionPriceSchema = v.pipe(
  v.partial(
    v.object({
      price: v.pipe(MoneySchema, v.description('The converted price tax inclusive.')),
      regionCode: v.pipe(v.string(), v.description('The region code of the region.')),
      taxAmount: v.pipe(MoneySchema, v.description('The tax amount of the converted price.')),
    }),
  ),
  v.description('A converted region price.'),
)

export type ConvertedRegionPrice = v.InferOutput<typeof ConvertedRegionPriceSchema>

export const ConvertRegionPricesResponseSchema = v.pipe(
  v.partial(
    v.object({
      convertedOtherRegionsPrice: v.pipe(
        ConvertedOtherRegionsPriceSchema,
        v.description(
          "Converted other regions prices in USD and EUR, to use for countries where Play doesn't support a country's local currency.",
        ),
      ),
      convertedRegionPrices: v.pipe(
        v.record(v.string(), ConvertedRegionPriceSchema),
        v.description('Map from region code to converted region price.'),
      ),
    }),
  ),
  v.description('Response message for ConvertRegionPrices.'),
)

export type ConvertRegionPricesResponse = v.InferOutput<typeof ConvertRegionPricesResponseSchema>

export const CountryTargetingSchema = v.pipe(
  v.partial(
    v.object({
      countries: v.pipe(
        v.array(v.string()),
        v.description(
          'Countries to target, specified as two letter [CLDR codes](https://unicode.org/cldr/charts/latest/supplemental/territory_containment_un_m_49.html).',
        ),
      ),
      includeRestOfWorld: v.pipe(
        v.boolean(),
        v.description('Include "rest of world" as well as explicitly targeted countries.'),
      ),
    }),
  ),
  v.description('Country targeting specification.'),
)

export type CountryTargeting = v.InferOutput<typeof CountryTargetingSchema>

export const DeactivateBasePlanRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request message for DeactivateBasePlan.'),
)

export type DeactivateBasePlanRequest = v.InferOutput<typeof DeactivateBasePlanRequestSchema>

export const DeactivateSubscriptionOfferRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request message for DeactivateSubscriptionOffer.'),
)

export type DeactivateSubscriptionOfferRequest = v.InferOutput<
  typeof DeactivateSubscriptionOfferRequestSchema
>

export const DeobfuscationFileSchema = v.pipe(
  v.partial(
    v.object({
      symbolType: v.pipe(
        v.picklist(['deobfuscationFileTypeUnspecified', 'proguard', 'nativeCode']),
        v.description('The type of the deobfuscation file.'),
      ),
    }),
  ),
  v.description('Represents a deobfuscation file.'),
)

export type DeobfuscationFile = v.InferOutput<typeof DeobfuscationFileSchema>

export const DeobfuscationFilesUploadResponseSchema = v.pipe(
  v.partial(
    v.object({
      deobfuscationFile: v.pipe(
        DeobfuscationFileSchema,
        v.description('The uploaded Deobfuscation File configuration.'),
      ),
    }),
  ),
  v.description('Responses for the upload.'),
)

export type DeobfuscationFilesUploadResponse = v.InferOutput<
  typeof DeobfuscationFilesUploadResponseSchema
>

export const DeviceRamSchema = v.pipe(
  v.partial(
    v.object({
      maxBytes: v.pipe(v.string(), v.description('Maximum RAM in bytes (bound excluded).')),
      minBytes: v.pipe(v.string(), v.description('Minimum RAM in bytes (bound included).')),
    }),
  ),
  v.description("Conditions about a device's RAM capabilities."),
)

export type DeviceRam = v.InferOutput<typeof DeviceRamSchema>

export const DeviceIdSchema = v.pipe(
  v.partial(
    v.object({
      buildBrand: v.pipe(v.string(), v.description('Value of Build.BRAND.')),
      buildDevice: v.pipe(v.string(), v.description('Value of Build.DEVICE.')),
    }),
  ),
  v.description('Identifier of a device.'),
)

export type DeviceId = v.InferOutput<typeof DeviceIdSchema>

export const SystemFeatureSchema = v.pipe(
  v.partial(v.object({ name: v.pipe(v.string(), v.description('The name of the feature.')) })),
  v.description('Representation of a system feature.'),
)

export type SystemFeature = v.InferOutput<typeof SystemFeatureSchema>

export const DeviceSelectorSchema = v.pipe(
  v.partial(
    v.object({
      deviceRam: v.pipe(DeviceRamSchema, v.description("Conditions on the device's RAM.")),
      excludedDeviceIds: v.pipe(
        v.array(DeviceIdSchema),
        v.description(
          'Device models excluded by this selector, even if they match all other conditions.',
        ),
      ),
      forbiddenSystemFeatures: v.pipe(
        v.array(SystemFeatureSchema),
        v.description(
          'A device that has any of these system features is excluded by this selector, even if it matches all other conditions.',
        ),
      ),
      includedDeviceIds: v.pipe(
        v.array(DeviceIdSchema),
        v.description('Device models included by this selector.'),
      ),
      requiredSystemFeatures: v.pipe(
        v.array(SystemFeatureSchema),
        v.description(
          'A device needs to have all these system features to be included by the selector.',
        ),
      ),
    }),
  ),
  v.description(
    "Selector for a device group. A selector consists of a set of conditions on the device that should all match (logical AND) to determine a device group eligibility. For instance, if a selector specifies RAM conditions, device model inclusion and device model exclusion, a device is considered to match if: device matches RAM conditions AND device matches one of the included device models AND device doesn't match excluded device models",
  ),
)

export type DeviceSelector = v.InferOutput<typeof DeviceSelectorSchema>

export const DeviceGroupSchema = v.pipe(
  v.partial(
    v.object({
      deviceSelectors: v.pipe(
        v.array(DeviceSelectorSchema),
        v.description(
          'Device selectors for this group. A device matching any of the selectors is included in this group.',
        ),
      ),
      name: v.pipe(v.string(), v.description('The name of the group.')),
    }),
  ),
  v.description(
    'A group of devices. A group is defined by a set of device selectors. A device belongs to the group if it matches any selector (logical OR).',
  ),
)

export type DeviceGroup = v.InferOutput<typeof DeviceGroupSchema>

export const DeviceSpecSchema = v.pipe(
  v.partial(
    v.object({
      screenDensity: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description('Screen dpi.'),
      ),
      supportedAbis: v.pipe(
        v.array(v.string()),
        v.description(
          'Supported ABI architectures in the order of preference. The values should be the string as reported by the platform, e.g. "armeabi-v7a", "x86_64".',
        ),
      ),
      supportedLocales: v.pipe(
        v.array(v.string()),
        v.description('All installed locales represented as BCP-47 strings, e.g. "en-US".'),
      ),
    }),
  ),
  v.description('The device spec used to generate a system APK.'),
)

export type DeviceSpec = v.InferOutput<typeof DeviceSpecSchema>

export const DeviceTierSchema = v.pipe(
  v.partial(
    v.object({
      deviceGroupNames: v.pipe(
        v.array(v.string()),
        v.description(
          'Groups of devices included in this tier. These groups must be defined explicitly under device_groups in this configuration.',
        ),
      ),
      level: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "The priority level of the tier. Tiers are evaluated in descending order of level: the highest level tier has the highest priority. The highest tier matching a given device is selected for that device. You should use a contiguous range of levels for your tiers in a tier set; tier levels in a tier set must be unique. For instance, if your tier set has 4 tiers (including the global fallback), you should define tiers 1, 2 and 3 in this configuration. Note: tier 0 is implicitly defined as a global fallback and selected for devices that don't match any of the tiers explicitly defined here. You mustn't define level 0 explicitly in this configuration.",
        ),
      ),
    }),
  ),
  v.description(
    'A single device tier. Devices matching any of the device groups in device_group_names are considered to match the tier.',
  ),
)

export type DeviceTier = v.InferOutput<typeof DeviceTierSchema>

export const DeviceTierSetSchema = v.pipe(
  v.partial(
    v.object({
      deviceTiers: v.pipe(
        v.array(DeviceTierSchema),
        v.description('Device tiers belonging to the set.'),
      ),
    }),
  ),
  v.description(
    'A set of device tiers. A tier set determines what variation of app content gets served to a specific device, for device-targeted content. You should assign a priority level to each tier, which determines the ordering by which they are evaluated by Play. See the documentation of DeviceTier.level for more details.',
  ),
)

export type DeviceTierSet = v.InferOutput<typeof DeviceTierSetSchema>

export const UserCountrySetSchema = v.pipe(
  v.partial(
    v.object({
      countryCodes: v.pipe(
        v.array(v.string()),
        v.description(
          'List of country codes representing countries. A Country code is represented in ISO 3166 alpha-2 format. For Example:- "IT" for Italy, "GE" for Georgia.',
        ),
      ),
      name: v.pipe(v.string(), v.description('Country set name.')),
    }),
  ),
  v.description(
    'A set of user countries. A country set determines what variation of app content gets served to a specific location.',
  ),
)

export type UserCountrySet = v.InferOutput<typeof UserCountrySetSchema>

export const DeviceTierConfigSchema = v.pipe(
  v.partial(
    v.object({
      deviceGroups: v.pipe(
        v.array(DeviceGroupSchema),
        v.description('Definition of device groups for the app.'),
      ),
      deviceTierConfigId: v.pipe(
        v.string(),
        v.description('Output only. The device tier config ID.'),
        v.metadata({ readOnly: true }),
      ),
      deviceTierSet: v.pipe(
        DeviceTierSetSchema,
        v.description('Definition of the set of device tiers for the app.'),
      ),
      userCountrySets: v.pipe(
        v.array(UserCountrySetSchema),
        v.description('Definition of user country sets for the app.'),
      ),
    }),
  ),
  v.description('Configuration describing device targeting criteria for the content of an app.'),
)

export type DeviceTierConfig = v.InferOutput<typeof DeviceTierConfigSchema>

export const ExpansionFileSchema = v.pipe(
  v.partial(
    v.object({
      fileSize: v.pipe(
        v.string(),
        v.description(
          "If set, this field indicates that this APK has an expansion file uploaded to it: this APK does not reference another APK's expansion file. The field's value is the size of the uploaded expansion file in bytes.",
        ),
      ),
      referencesVersion: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "If set, this APK's expansion file references another APK's expansion file. The file_size field will not be set.",
        ),
      ),
    }),
  ),
  v.description('An expansion file. The resource for ExpansionFilesService.'),
)

export type ExpansionFile = v.InferOutput<typeof ExpansionFileSchema>

export const ExpansionFilesUploadResponseSchema = v.pipe(
  v.partial(
    v.object({
      expansionFile: v.pipe(
        ExpansionFileSchema,
        v.description('The uploaded expansion file configuration.'),
      ),
    }),
  ),
  v.description('Response for uploading an expansion file.'),
)

export type ExpansionFilesUploadResponse = v.InferOutput<typeof ExpansionFilesUploadResponseSchema>

export const ExternalAccountIdentifiersSchema = v.pipe(
  v.partial(
    v.object({
      externalAccountId: v.pipe(
        v.string(),
        v.description(
          'User account identifier in the third-party service. Only present if account linking happened as part of the subscription purchase flow.',
        ),
      ),
      obfuscatedExternalAccountId: v.pipe(
        v.string(),
        v.description(
          "An obfuscated version of the id that is uniquely associated with the user's account in your app. Present for the following purchases: * If account linking happened as part of the subscription purchase flow. * It was specified using https://developer.android.com/reference/com/android/billingclient/api/BillingFlowParams.Builder#setobfuscatedaccountid when the purchase was made.",
        ),
      ),
      obfuscatedExternalProfileId: v.pipe(
        v.string(),
        v.description(
          "An obfuscated version of the id that is uniquely associated with the user's profile in your app. Only present if specified using https://developer.android.com/reference/com/android/billingclient/api/BillingFlowParams.Builder#setobfuscatedprofileid when the purchase was made.",
        ),
      ),
    }),
  ),
  v.description('User account identifier in the third-party service.'),
)

export type ExternalAccountIdentifiers = v.InferOutput<typeof ExternalAccountIdentifiersSchema>

export const ExternalSubscriptionSchema = v.pipe(
  v.partial(
    v.object({
      subscriptionType: v.pipe(
        v.picklist(['SUBSCRIPTION_TYPE_UNSPECIFIED', 'RECURRING', 'PREPAID']),
        v.description('Required. The type of the external subscription.'),
      ),
    }),
  ),
  v.description('Details of an external subscription.'),
)

export type ExternalSubscription = v.InferOutput<typeof ExternalSubscriptionSchema>

export const PriceSchema = v.pipe(
  v.partial(
    v.object({
      currency: v.pipe(
        v.string(),
        v.description(
          '3 letter Currency code, as defined by ISO 4217. See java/com/google/common/money/CurrencyCode.java',
        ),
      ),
      priceMicros: v.pipe(
        v.string(),
        v.description('Price in 1/million of the currency base unit, represented as a string.'),
      ),
    }),
  ),
  v.description('Definition of a price, i.e. currency and units.'),
)

export type Price = v.InferOutput<typeof PriceSchema>

export const OneTimeExternalTransactionSchema = v.pipe(
  v.partial(
    v.object({
      externalTransactionToken: v.pipe(
        v.string(),
        v.description(
          'Input only. Provided during the call to Create. Retrieved from the client when the alternative billing flow is launched.',
        ),
      ),
    }),
  ),
  v.description('Represents a one-time transaction.'),
)

export type OneTimeExternalTransaction = v.InferOutput<typeof OneTimeExternalTransactionSchema>

export const RecurringExternalTransactionSchema = v.pipe(
  v.partial(
    v.object({
      externalSubscription: v.pipe(
        ExternalSubscriptionSchema,
        v.description('Details of an external subscription.'),
      ),
      externalTransactionToken: v.pipe(
        v.string(),
        v.description(
          'Input only. Provided during the call to Create. Retrieved from the client when the alternative billing flow is launched. Required only for the initial purchase.',
        ),
      ),
      initialExternalTransactionId: v.pipe(
        v.string(),
        v.description(
          'The external transaction id of the first transaction of this recurring series of transactions. For example, for a subscription this would be the transaction id of the first payment. Required when creating recurring external transactions.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a transaction that is part of a recurring series of payments. This can be a subscription or a one-time product with multiple payments (such as preorder).',
  ),
)

export type RecurringExternalTransaction = v.InferOutput<typeof RecurringExternalTransactionSchema>

export const ExternalTransactionTestPurchaseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Represents a transaction performed using a test account. These transactions will not be charged by Google.',
  ),
)

export type ExternalTransactionTestPurchase = v.InferOutput<
  typeof ExternalTransactionTestPurchaseSchema
>

export const ExternalTransactionAddressSchema = v.pipe(
  v.partial(
    v.object({
      regionCode: v.pipe(
        v.string(),
        v.description(
          'Required. Two letter region code based on ISO-3166-1 Alpha-2 (UN region codes).',
        ),
      ),
    }),
  ),
  v.description("User's address for the external transaction."),
)

export type ExternalTransactionAddress = v.InferOutput<typeof ExternalTransactionAddressSchema>

export const ExternalTransactionSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The time when this transaction was created. This is the time when Google was notified of the transaction.',
        ),
        v.metadata({ readOnly: true }),
      ),
      currentPreTaxAmount: v.pipe(
        PriceSchema,
        v.description(
          'Output only. The current transaction amount before tax. This represents the current pre-tax amount including any refunds that may have been applied to this transaction.',
        ),
        v.metadata({ readOnly: true }),
      ),
      currentTaxAmount: v.pipe(
        PriceSchema,
        v.description(
          'Output only. The current tax amount. This represents the current tax amount including any refunds that may have been applied to this transaction.',
        ),
        v.metadata({ readOnly: true }),
      ),
      externalTransactionId: v.pipe(
        v.string(),
        v.description(
          'Output only. The id of this transaction. All transaction ids under the same package name must be unique. Set when creating the external transaction.',
        ),
        v.metadata({ readOnly: true }),
      ),
      oneTimeTransaction: v.pipe(
        OneTimeExternalTransactionSchema,
        v.description('This is a one-time transaction and not part of a subscription.'),
      ),
      originalPreTaxAmount: v.pipe(
        PriceSchema,
        v.description(
          'Required. The original transaction amount before taxes. This represents the pre-tax amount originally notified to Google before any refunds were applied.',
        ),
      ),
      originalTaxAmount: v.pipe(
        PriceSchema,
        v.description(
          'Required. The original tax amount. This represents the tax amount originally notified to Google before any refunds were applied.',
        ),
      ),
      packageName: v.pipe(
        v.string(),
        v.description(
          "Output only. The resource name of the external transaction. The package name of the application the inapp products were sold (for example, 'com.some.app').",
        ),
        v.metadata({ readOnly: true }),
      ),
      recurringTransaction: v.pipe(
        RecurringExternalTransactionSchema,
        v.description('This transaction is part of a recurring series of transactions.'),
      ),
      testPurchase: v.pipe(
        ExternalTransactionTestPurchaseSchema,
        v.description(
          'Output only. If set, this transaction was a test purchase. Google will not charge for a test transaction.',
        ),
        v.metadata({ readOnly: true }),
      ),
      transactionState: v.pipe(
        v.picklist([
          'TRANSACTION_STATE_UNSPECIFIED',
          'TRANSACTION_REPORTED',
          'TRANSACTION_CANCELED',
        ]),
        v.description('Output only. The current state of the transaction.'),
        v.metadata({ readOnly: true }),
      ),
      transactionTime: v.pipe(
        v.string(),
        v.description('Required. The time when the transaction was completed.'),
      ),
      userTaxAddress: v.pipe(
        ExternalTransactionAddressSchema,
        v.description('Required. User address for tax computation.'),
      ),
    }),
  ),
  v.description('The details of an external transaction.'),
)

export type ExternalTransaction = v.InferOutput<typeof ExternalTransactionSchema>

export const FullRefundSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A full refund of the remaining amount of a transaction.'),
)

export type FullRefund = v.InferOutput<typeof FullRefundSchema>

export const GeneratedAssetPackSliceSchema = v.pipe(
  v.partial(
    v.object({
      downloadId: v.pipe(
        v.string(),
        v.description(
          'Download ID, which uniquely identifies the APK to download. Should be supplied to `generatedapks.download` method.',
        ),
      ),
      moduleName: v.pipe(
        v.string(),
        v.description('Name of the module that this asset slice belongs to.'),
      ),
      sliceId: v.pipe(v.string(), v.description('Asset slice ID.')),
      version: v.pipe(v.string(), v.description('Asset module version.')),
    }),
  ),
  v.description('Download metadata for an asset pack slice.'),
)

export type GeneratedAssetPackSlice = v.InferOutput<typeof GeneratedAssetPackSliceSchema>

export const GeneratedSplitApkSchema = v.pipe(
  v.partial(
    v.object({
      downloadId: v.pipe(
        v.string(),
        v.description(
          'Download ID, which uniquely identifies the APK to download. Should be supplied to `generatedapks.download` method.',
        ),
      ),
      moduleName: v.pipe(v.string(), v.description('Name of the module that this APK belongs to.')),
      splitId: v.pipe(
        v.string(),
        v.description('Split ID. Empty for the main split of the base module.'),
      ),
      variantId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('ID of the generated variant.'),
      ),
    }),
  ),
  v.description('Download metadata for a split APK.'),
)

export type GeneratedSplitApk = v.InferOutput<typeof GeneratedSplitApkSchema>

export const GeneratedStandaloneApkSchema = v.pipe(
  v.partial(
    v.object({
      downloadId: v.pipe(
        v.string(),
        v.description(
          'Download ID, which uniquely identifies the APK to download. Should be supplied to `generatedapks.download` method.',
        ),
      ),
      variantId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('ID of the generated variant.'),
      ),
    }),
  ),
  v.description('Download metadata for a standalone APK.'),
)

export type GeneratedStandaloneApk = v.InferOutput<typeof GeneratedStandaloneApkSchema>

export const GeneratedUniversalApkSchema = v.pipe(
  v.partial(
    v.object({
      downloadId: v.pipe(
        v.string(),
        v.description(
          'Download ID, which uniquely identifies the APK to download. Should be supplied to `generatedapks.download` method.',
        ),
      ),
    }),
  ),
  v.description('Download metadata for a universal APK.'),
)

export type GeneratedUniversalApk = v.InferOutput<typeof GeneratedUniversalApkSchema>

export const GeneratedApksPerSigningKeySchema = v.pipe(
  v.partial(
    v.object({
      certificateSha256Hash: v.pipe(
        v.string(),
        v.description('SHA256 hash of the APK signing public key certificate.'),
      ),
      generatedAssetPackSlices: v.pipe(
        v.array(GeneratedAssetPackSliceSchema),
        v.description(
          'List of asset pack slices which will be served for this app bundle, signed with a key corresponding to certificate_sha256_hash.',
        ),
      ),
      generatedSplitApks: v.pipe(
        v.array(GeneratedSplitApkSchema),
        v.description(
          'List of generated split APKs, signed with a key corresponding to certificate_sha256_hash.',
        ),
      ),
      generatedStandaloneApks: v.pipe(
        v.array(GeneratedStandaloneApkSchema),
        v.description(
          'List of generated standalone APKs, signed with a key corresponding to certificate_sha256_hash.',
        ),
      ),
      generatedUniversalApk: v.pipe(
        GeneratedUniversalApkSchema,
        v.description(
          'Generated universal APK, signed with a key corresponding to certificate_sha256_hash. This field is not set if no universal APK was generated for this signing key.',
        ),
      ),
    }),
  ),
  v.description(
    'Download metadata for split, standalone and universal APKs, as well as asset pack slices, signed with a given key.',
  ),
)

export type GeneratedApksPerSigningKey = v.InferOutput<typeof GeneratedApksPerSigningKeySchema>

export const GeneratedApksListResponseSchema = v.pipe(
  v.partial(
    v.object({
      generatedApks: v.pipe(
        v.array(GeneratedApksPerSigningKeySchema),
        v.description('All generated APKs, grouped by the APK signing key.'),
      ),
    }),
  ),
  v.description('Response to list generated APKs.'),
)

export type GeneratedApksListResponse = v.InferOutput<typeof GeneratedApksListResponseSchema>

export const GrantSchema = v.pipe(
  v.partial(
    v.object({
      appLevelPermissions: v.pipe(
        v.array(
          v.picklist([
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
        ),
        v.description('The permissions granted to the user for this app.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. Resource name for this grant, following the pattern "developers/{developer}/users/{email}/grants/{package_name}". If this grant is for a draft app, the app ID will be used in this resource name instead of the package name.',
        ),
      ),
      packageName: v.pipe(
        v.string(),
        v.description('Immutable. The package name of the app. This will be empty for draft apps.'),
      ),
    }),
  ),
  v.description('An access grant resource.'),
)

export type Grant = v.InferOutput<typeof GrantSchema>

export const ImageSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('A unique id representing this image.')),
      sha1: v.pipe(v.string(), v.description('A sha1 hash of the image.')),
      sha256: v.pipe(v.string(), v.description('A sha256 hash of the image.')),
      url: v.pipe(v.string(), v.description('A URL that will serve a preview of the image.')),
    }),
  ),
  v.description('An uploaded image. The resource for ImagesService.'),
)

export type Image = v.InferOutput<typeof ImageSchema>

export const ImagesDeleteAllResponseSchema = v.pipe(
  v.partial(
    v.object({ deleted: v.pipe(v.array(ImageSchema), v.description('The deleted images.')) }),
  ),
  v.description('Response for deleting all images.'),
)

export type ImagesDeleteAllResponse = v.InferOutput<typeof ImagesDeleteAllResponseSchema>

export const ImagesListResponseSchema = v.pipe(
  v.partial(
    v.object({ images: v.pipe(v.array(ImageSchema), v.description('All listed Images.')) }),
  ),
  v.description('Response listing all images.'),
)

export type ImagesListResponse = v.InferOutput<typeof ImagesListResponseSchema>

export const ImagesUploadResponseSchema = v.pipe(
  v.partial(v.object({ image: v.pipe(ImageSchema, v.description('The uploaded image.')) })),
  v.description('Response for uploading an image.'),
)

export type ImagesUploadResponse = v.InferOutput<typeof ImagesUploadResponseSchema>

export const InAppProductListingSchema = v.pipe(
  v.partial(
    v.object({
      benefits: v.pipe(
        v.array(v.string()),
        v.description('Localized entitlement benefits for a subscription.'),
      ),
      description: v.pipe(v.string(), v.description('Description for the store listing.')),
      title: v.pipe(v.string(), v.description('Title for the store listing.')),
    }),
  ),
  v.description('Store listing of a single in-app product.'),
)

export type InAppProductListing = v.InferOutput<typeof InAppProductListingSchema>

export const RegionalTaxRateInfoSchema = v.pipe(
  v.partial(
    v.object({
      eligibleForStreamingServiceTaxRate: v.pipe(
        v.boolean(),
        v.description(
          'You must tell us if your app contains streaming products to correctly charge US state and local sales tax. Field only supported in United States.',
        ),
      ),
      streamingTaxType: v.pipe(
        v.picklist([
          'STREAMING_TAX_TYPE_UNSPECIFIED',
          'STREAMING_TAX_TYPE_TELCO_VIDEO_RENTAL',
          'STREAMING_TAX_TYPE_TELCO_VIDEO_SALES',
          'STREAMING_TAX_TYPE_TELCO_VIDEO_MULTI_CHANNEL',
          'STREAMING_TAX_TYPE_TELCO_AUDIO_RENTAL',
          'STREAMING_TAX_TYPE_TELCO_AUDIO_SALES',
          'STREAMING_TAX_TYPE_TELCO_AUDIO_MULTI_CHANNEL',
        ]),
        v.description(
          'To collect communications or amusement taxes in the United States, choose the appropriate tax category. [Learn more](https://support.google.com/googleplay/android-developer/answer/10463498#streaming_tax).',
        ),
      ),
      taxTier: v.pipe(
        v.picklist([
          'TAX_TIER_UNSPECIFIED',
          'TAX_TIER_BOOKS_1',
          'TAX_TIER_NEWS_1',
          'TAX_TIER_NEWS_2',
          'TAX_TIER_MUSIC_OR_AUDIO_1',
          'TAX_TIER_LIVE_OR_BROADCAST_1',
        ]),
        v.description(
          'Tax tier to specify reduced tax rate. Developers who sell digital news, magazines, newspapers, books, or audiobooks in various regions may be eligible for reduced tax rates. [Learn more](https://support.google.com/googleplay/android-developer/answer/10463498).',
        ),
      ),
    }),
  ),
  v.description('Specified details about taxation in a given geographical region.'),
)

export type RegionalTaxRateInfo = v.InferOutput<typeof RegionalTaxRateInfoSchema>

export const ManagedProductTaxAndComplianceSettingsSchema = v.pipe(
  v.partial(
    v.object({
      eeaWithdrawalRightType: v.pipe(
        v.picklist([
          'WITHDRAWAL_RIGHT_TYPE_UNSPECIFIED',
          'WITHDRAWAL_RIGHT_DIGITAL_CONTENT',
          'WITHDRAWAL_RIGHT_SERVICE',
        ]),
        v.description(
          'Digital content or service classification for products distributed to users in the European Economic Area (EEA). The withdrawal regime under EEA consumer laws depends on this classification. Refer to the [Help Center article](https://support.google.com/googleplay/android-developer/answer/10463498) for more information.',
        ),
      ),
      taxRateInfoByRegionCode: v.pipe(
        v.record(v.string(), RegionalTaxRateInfoSchema),
        v.description(
          'A mapping from region code to tax rate details. The keys are region codes as defined by Unicode\'s "CLDR".',
        ),
      ),
    }),
  ),
  v.description('Details about taxation and legal compliance for managed products.'),
)

export type ManagedProductTaxAndComplianceSettings = v.InferOutput<
  typeof ManagedProductTaxAndComplianceSettingsSchema
>

export const SubscriptionTaxAndComplianceSettingsSchema = v.pipe(
  v.partial(
    v.object({
      eeaWithdrawalRightType: v.pipe(
        v.picklist([
          'WITHDRAWAL_RIGHT_TYPE_UNSPECIFIED',
          'WITHDRAWAL_RIGHT_DIGITAL_CONTENT',
          'WITHDRAWAL_RIGHT_SERVICE',
        ]),
        v.description(
          'Digital content or service classification for products distributed to users in the European Economic Area (EEA). The withdrawal regime under EEA consumer laws depends on this classification. Refer to the [Help Center article](https://support.google.com/googleplay/android-developer/answer/10463498) for more information.',
        ),
      ),
      taxRateInfoByRegionCode: v.pipe(
        v.record(v.string(), RegionalTaxRateInfoSchema),
        v.description(
          'A mapping from region code to tax rate details. The keys are region codes as defined by Unicode\'s "CLDR".',
        ),
      ),
    }),
  ),
  v.description(
    'Details about taxation, Google Play policy and legal compliance for subscription products.',
  ),
)

export type SubscriptionTaxAndComplianceSettings = v.InferOutput<
  typeof SubscriptionTaxAndComplianceSettingsSchema
>

export const InAppProductSchema = v.pipe(
  v.partial(
    v.object({
      defaultLanguage: v.pipe(
        v.string(),
        v.description(
          'Default language of the localized data, as defined by BCP-47. e.g. "en-US".',
        ),
      ),
      defaultPrice: v.pipe(
        PriceSchema,
        v.description(
          "Default price. Cannot be zero, as in-app products are never free. Always in the developer's Checkout merchant currency.",
        ),
      ),
      gracePeriod: v.pipe(
        v.string(),
        v.description(
          'Grace period of the subscription, specified in ISO 8601 format. Allows developers to give their subscribers a grace period when the payment for the new recurrence period is declined. Acceptable values are P0D (zero days), P3D (three days), P7D (seven days), P14D (14 days), and P30D (30 days).',
        ),
      ),
      listings: v.pipe(
        v.record(v.string(), InAppProductListingSchema),
        v.description(
          'List of localized title and description data. Map key is the language of the localized data, as defined by BCP-47, e.g. "en-US".',
        ),
      ),
      managedProductTaxesAndComplianceSettings: v.pipe(
        ManagedProductTaxAndComplianceSettingsSchema,
        v.description(
          'Details about taxes and legal compliance. Only applicable to managed products.',
        ),
      ),
      packageName: v.pipe(v.string(), v.description('Package name of the parent app.')),
      prices: v.pipe(
        v.record(v.string(), PriceSchema),
        v.description(
          'Prices per buyer region. None of these can be zero, as in-app products are never free. Map key is region code, as defined by ISO 3166-2.',
        ),
      ),
      purchaseType: v.pipe(
        v.picklist(['purchaseTypeUnspecified', 'managedUser', 'subscription']),
        v.description('The type of the product, e.g. a recurring subscription.'),
      ),
      sku: v.pipe(
        v.string(),
        v.description('Stock-keeping-unit (SKU) of the product, unique within an app.'),
      ),
      status: v.pipe(
        v.picklist(['statusUnspecified', 'active', 'inactive']),
        v.description("The status of the product, e.g. whether it's active."),
      ),
      subscriptionPeriod: v.pipe(
        v.string(),
        v.description(
          'Subscription period, specified in ISO 8601 format. Acceptable values are P1W (one week), P1M (one month), P3M (three months), P6M (six months), and P1Y (one year).',
        ),
      ),
      subscriptionTaxesAndComplianceSettings: v.pipe(
        SubscriptionTaxAndComplianceSettingsSchema,
        v.description(
          'Details about taxes and legal compliance. Only applicable to subscription products.',
        ),
      ),
      trialPeriod: v.pipe(
        v.string(),
        v.description(
          'Trial period, specified in ISO 8601 format. Acceptable values are anything between P7D (seven days) and P999D (999 days).',
        ),
      ),
    }),
  ),
  v.description('An in-app product. The resource for InappproductsService.'),
)

export type InAppProduct = v.InferOutput<typeof InAppProductSchema>

export const PageInfoSchema = v.pipe(
  v.partial(
    v.object({
      resultPerPage: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Maximum number of results returned in one page. ! The number of results included in the API response.',
        ),
      ),
      startIndex: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Index of the first result returned in the current page.'),
      ),
      totalResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Total number of results available on the backend ! The total number of results in the result set.',
        ),
      ),
    }),
  ),
  v.description(
    'Information about the current page. List operations that supports paging return only one "page" of results. This protocol buffer message describes the page that has been returned.',
  ),
)

export type PageInfo = v.InferOutput<typeof PageInfoSchema>

export const TokenPaginationSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          "Tokens to pass to the standard list field 'page_token'. Whenever available, tokens are preferred over manipulating start_index.",
        ),
      ),
      previousPageToken: v.string(),
    }),
  ),
  v.description(
    'Pagination information returned by a List operation when token pagination is enabled. List operations that supports paging return only one "page" of results. This protocol buffer message describes the page that has been returned. When using token pagination, clients should use the next/previous token to get another page of the result. The presence or absence of next/previous token indicates whether a next/previous page is available and provides a mean of accessing this page. ListRequest.page_token should be set to either next_page_token or previous_page_token to access another page.',
  ),
)

export type TokenPagination = v.InferOutput<typeof TokenPaginationSchema>

export const InappproductsListResponseSchema = v.pipe(
  v.partial(
    v.object({
      inappproduct: v.pipe(v.array(InAppProductSchema), v.description('All in-app products.')),
      kind: v.pipe(
        v.string(),
        v.description('The kind of this response ("androidpublisher#inappproductsListResponse").'),
      ),
      pageInfo: v.pipe(PageInfoSchema, v.description('Deprecated and unset.')),
      tokenPagination: v.pipe(
        TokenPaginationSchema,
        v.description('Pagination token, to handle a number of products that is over one page.'),
      ),
    }),
  ),
  v.description('Response listing all in-app products.'),
)

export type InappproductsListResponse = v.InferOutput<typeof InappproductsListResponseSchema>

export const InternalAppSharingArtifactSchema = v.pipe(
  v.partial(
    v.object({
      certificateFingerprint: v.pipe(
        v.string(),
        v.description(
          'The sha256 fingerprint of the certificate used to sign the generated artifact.',
        ),
      ),
      downloadUrl: v.pipe(
        v.string(),
        v.description(
          'The download URL generated for the uploaded artifact. Users that are authorized to download can follow the link to the Play Store app to install it.',
        ),
      ),
      sha256: v.pipe(
        v.string(),
        v.description(
          'The sha256 hash of the artifact represented as a lowercase hexadecimal number, matching the output of the sha256sum command.',
        ),
      ),
    }),
  ),
  v.description(
    'An artifact resource which gets created when uploading an APK or Android App Bundle through internal app sharing.',
  ),
)

export type InternalAppSharingArtifact = v.InferOutput<typeof InternalAppSharingArtifactSchema>

export const IntroductoryPriceInfoSchema = v.pipe(
  v.partial(
    v.object({
      introductoryPriceAmountMicros: v.pipe(
        v.string(),
        v.description(
          'Introductory price of the subscription, not including tax. The currency is the same as price_currency_code. Price is expressed in micro-units, where 1,000,000 micro-units represents one unit of the currency. For example, if the subscription price is €1.99, price_amount_micros is 1990000.',
        ),
      ),
      introductoryPriceCurrencyCode: v.pipe(
        v.string(),
        v.description(
          'ISO 4217 currency code for the introductory subscription price. For example, if the price is specified in British pounds sterling, price_currency_code is "GBP".',
        ),
      ),
      introductoryPriceCycles: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of billing period to offer introductory pricing.'),
      ),
      introductoryPricePeriod: v.pipe(
        v.string(),
        v.description(
          'Introductory price period, specified in ISO 8601 format. Common values are (but not limited to) "P1W" (one week), "P1M" (one month), "P3M" (three months), "P6M" (six months), and "P1Y" (one year).',
        ),
      ),
    }),
  ),
  v.description('Contains the introductory price information for a subscription.'),
)

export type IntroductoryPriceInfo = v.InferOutput<typeof IntroductoryPriceInfoSchema>

export const ListDeviceTierConfigsResponseSchema = v.pipe(
  v.partial(
    v.object({
      deviceTierConfigs: v.pipe(
        v.array(DeviceTierConfigSchema),
        v.description('Device tier configs created by the developer.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
    }),
  ),
  v.description('Response listing existing device tier configs.'),
)

export type ListDeviceTierConfigsResponse = v.InferOutput<
  typeof ListDeviceTierConfigsResponseSchema
>

export const OtherRegionsSubscriptionOfferConfigSchema = v.pipe(
  v.partial(
    v.object({
      otherRegionsNewSubscriberAvailability: v.pipe(
        v.boolean(),
        v.description(
          'Whether the subscription offer in any new locations Play may launch in the future. If not specified, this will default to false.',
        ),
      ),
    }),
  ),
  v.description(
    'Configuration for any new locations Play may launch in specified on a subscription offer.',
  ),
)

export type OtherRegionsSubscriptionOfferConfig = v.InferOutput<
  typeof OtherRegionsSubscriptionOfferConfigSchema
>

export const OtherRegionsSubscriptionOfferPhasePricesSchema = v.pipe(
  v.partial(
    v.object({
      eurPrice: v.pipe(
        MoneySchema,
        v.description('Required. Price in EUR to use for any new locations Play may launch in.'),
      ),
      usdPrice: v.pipe(
        MoneySchema,
        v.description('Required. Price in USD to use for any new locations Play may launch in.'),
      ),
    }),
  ),
  v.description('Pricing information for any new locations Play may launch in.'),
)

export type OtherRegionsSubscriptionOfferPhasePrices = v.InferOutput<
  typeof OtherRegionsSubscriptionOfferPhasePricesSchema
>

export const OtherRegionsSubscriptionOfferPhaseConfigSchema = v.pipe(
  v.partial(
    v.object({
      absoluteDiscounts: v.pipe(
        OtherRegionsSubscriptionOfferPhasePricesSchema,
        v.description(
          'The absolute amount of money subtracted from the base plan price prorated over the phase duration that the user pays for this offer phase. For example, if the base plan price for this region is $12 for a period of 1 year, then a $1 absolute discount for a phase of a duration of 3 months would correspond to a price of $2. The resulting price may not be smaller than the minimum price allowed for any new locations Play may launch in.',
        ),
      ),
      otherRegionsPrices: v.pipe(
        OtherRegionsSubscriptionOfferPhasePricesSchema,
        v.description(
          'The absolute price the user pays for this offer phase. The price must not be smaller than the minimum price allowed for any new locations Play may launch in.',
        ),
      ),
      relativeDiscount: v.pipe(
        v.number(),
        v.description(
          'The fraction of the base plan price prorated over the phase duration that the user pays for this offer phase. For example, if the base plan price for this region is $12 for a period of 1 year, then a 50% discount for a phase of a duration of 3 months would correspond to a price of $1.50. The discount must be specified as a fraction strictly larger than 0 and strictly smaller than 1. The resulting price will be rounded to the nearest billable unit (e.g. cents for USD). The relative discount is considered invalid if the discounted price ends up being smaller than the minimum price allowed in any new locations Play may launch in.',
        ),
      ),
    }),
  ),
  v.description('Configuration for any new locations Play may launch in for a single offer phase.'),
)

export type OtherRegionsSubscriptionOfferPhaseConfig = v.InferOutput<
  typeof OtherRegionsSubscriptionOfferPhaseConfigSchema
>

export const RegionalSubscriptionOfferPhaseConfigSchema = v.pipe(
  v.partial(
    v.object({
      absoluteDiscount: v.pipe(
        MoneySchema,
        v.description(
          'The absolute amount of money subtracted from the base plan price prorated over the phase duration that the user pays for this offer phase. For example, if the base plan price for this region is $12 for a period of 1 year, then a $1 absolute discount for a phase of a duration of 3 months would correspond to a price of $2. The resulting price may not be smaller than the minimum price allowed for this region.',
        ),
      ),
      price: v.pipe(
        MoneySchema,
        v.description(
          'The absolute price the user pays for this offer phase. The price must not be smaller than the minimum price allowed for this region.',
        ),
      ),
      regionCode: v.pipe(
        v.string(),
        v.description('Required. Immutable. The region to which this config applies.'),
      ),
      relativeDiscount: v.pipe(
        v.number(),
        v.description(
          'The fraction of the base plan price prorated over the phase duration that the user pays for this offer phase. For example, if the base plan price for this region is $12 for a period of 1 year, then a 50% discount for a phase of a duration of 3 months would correspond to a price of $1.50. The discount must be specified as a fraction strictly larger than 0 and strictly smaller than 1. The resulting price will be rounded to the nearest billable unit (e.g. cents for USD). The relative discount is considered invalid if the discounted price ends up being smaller than the minimum price allowed in this region.',
        ),
      ),
    }),
  ),
  v.description('Configuration for a single phase of a subscription offer in a single region.'),
)

export type RegionalSubscriptionOfferPhaseConfig = v.InferOutput<
  typeof RegionalSubscriptionOfferPhaseConfigSchema
>

export const SubscriptionOfferPhaseSchema = v.pipe(
  v.partial(
    v.object({
      duration: v.pipe(
        v.string(),
        v.description(
          'Required. The duration of a single recurrence of this phase. Specified in ISO 8601 format.',
        ),
      ),
      otherRegionsConfig: v.pipe(
        OtherRegionsSubscriptionOfferPhaseConfigSchema,
        v.description('Pricing information for any new locations Play may launch in.'),
      ),
      recurrenceCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Required. The number of times this phase repeats. If this offer phase is not free, each recurrence charges the user the price of this offer phase.',
        ),
      ),
      regionalConfigs: v.pipe(
        v.array(RegionalSubscriptionOfferPhaseConfigSchema),
        v.description(
          'Required. The region-specific configuration of this offer phase. This list must contain exactly one entry for each region for which the subscription offer has a regional config.',
        ),
      ),
    }),
  ),
  v.description('A single phase of a subscription offer.'),
)

export type SubscriptionOfferPhase = v.InferOutput<typeof SubscriptionOfferPhaseSchema>

export const RegionalSubscriptionOfferConfigSchema = v.pipe(
  v.partial(
    v.object({
      newSubscriberAvailability: v.pipe(
        v.boolean(),
        v.description(
          'Whether the subscription offer in the specified region is available for new subscribers. Existing subscribers will not have their subscription cancelled if this value is set to false. If not specified, this will default to false.',
        ),
      ),
      regionCode: v.pipe(
        v.string(),
        v.description(
          'Required. Immutable. Region code this configuration applies to, as defined by ISO 3166-2, e.g. "US".',
        ),
      ),
    }),
  ),
  v.description('Configuration for a subscription offer in a single region.'),
)

export type RegionalSubscriptionOfferConfig = v.InferOutput<
  typeof RegionalSubscriptionOfferConfigSchema
>

export const UpgradeTargetingRuleSchema = v.pipe(
  v.partial(
    v.object({
      billingPeriodDuration: v.pipe(
        v.string(),
        v.description(
          'The specific billing period duration, specified in ISO 8601 format, that a user must be currently subscribed to to be eligible for this rule. If not specified, users subscribed to any billing period are matched.',
        ),
      ),
      oncePerUser: v.pipe(
        v.boolean(),
        v.description(
          'Limit this offer to only once per user. If set to true, a user can never be eligible for this offer again if they ever subscribed to this offer.',
        ),
      ),
      scope: v.pipe(
        TargetingRuleScopeSchema,
        v.description(
          'Required. The scope of subscriptions this rule considers. Only allows "this subscription" and "specific subscription in app".',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a targeting rule of the form: User currently has {scope} [with billing period {billing_period}].',
  ),
)

export type UpgradeTargetingRule = v.InferOutput<typeof UpgradeTargetingRuleSchema>

export const SubscriptionOfferTargetingSchema = v.pipe(
  v.partial(
    v.object({
      acquisitionRule: v.pipe(
        AcquisitionTargetingRuleSchema,
        v.description('Offer targeting rule for new user acquisition.'),
      ),
      upgradeRule: v.pipe(
        UpgradeTargetingRuleSchema,
        v.description("Offer targeting rule for upgrading users' existing plans."),
      ),
    }),
  ),
  v.description('Defines the rule a user needs to satisfy to receive this offer.'),
)

export type SubscriptionOfferTargeting = v.InferOutput<typeof SubscriptionOfferTargetingSchema>

export const SubscriptionOfferSchema = v.pipe(
  v.partial(
    v.object({
      basePlanId: v.pipe(
        v.string(),
        v.description(
          'Required. Immutable. The ID of the base plan to which this offer is an extension.',
        ),
      ),
      offerId: v.pipe(
        v.string(),
        v.description(
          'Required. Immutable. Unique ID of this subscription offer. Must be unique within the base plan.',
        ),
      ),
      offerTags: v.pipe(
        v.array(OfferTagSchema),
        v.description(
          'List of up to 20 custom tags specified for this offer, and returned to the app through the billing library.',
        ),
      ),
      otherRegionsConfig: v.pipe(
        OtherRegionsSubscriptionOfferConfigSchema,
        v.description('The configuration for any new locations Play may launch in the future.'),
      ),
      packageName: v.pipe(
        v.string(),
        v.description(
          'Required. Immutable. The package name of the app the parent subscription belongs to.',
        ),
      ),
      phases: v.pipe(
        v.array(SubscriptionOfferPhaseSchema),
        v.description(
          'Required. The phases of this subscription offer. Must contain at least one entry, and may contain at most five. Users will always receive all these phases in the specified order. Phases may not be added, removed, or reordered after initial creation.',
        ),
      ),
      productId: v.pipe(
        v.string(),
        v.description(
          'Required. Immutable. The ID of the parent subscription this offer belongs to.',
        ),
      ),
      regionalConfigs: v.pipe(
        v.array(RegionalSubscriptionOfferConfigSchema),
        v.description(
          'Required. The region-specific configuration of this offer. Must contain at least one entry.',
        ),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'DRAFT', 'ACTIVE', 'INACTIVE']),
        v.description(
          'Output only. The current state of this offer. Can be changed using Activate and Deactivate actions. NB: the base plan state supersedes this state, so an active offer may not be available if the base plan is not active.',
        ),
        v.metadata({ readOnly: true }),
      ),
      targeting: v.pipe(
        SubscriptionOfferTargetingSchema,
        v.description(
          'The requirements that users need to fulfil to be eligible for this offer. Represents the requirements that Play will evaluate to decide whether an offer should be returned. Developers may further filter these offers themselves.',
        ),
      ),
    }),
  ),
  v.description('A single, temporary offer'),
)

export type SubscriptionOffer = v.InferOutput<typeof SubscriptionOfferSchema>

export const ListSubscriptionOffersResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      subscriptionOffers: v.pipe(
        v.array(SubscriptionOfferSchema),
        v.description('The subscription offers from the specified subscription.'),
      ),
    }),
  ),
  v.description('Response message for ListSubscriptionOffers.'),
)

export type ListSubscriptionOffersResponse = v.InferOutput<
  typeof ListSubscriptionOffersResponseSchema
>

export const SubscriptionListingSchema = v.pipe(
  v.partial(
    v.object({
      benefits: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of benefits shown to the user on platforms such as the Play Store and in restoration flows in the language of this listing. Plain text. Ordered list of at most four benefits.',
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'The description of this subscription in the language of this listing. Maximum length - 80 characters. Plain text.',
        ),
      ),
      languageCode: v.pipe(
        v.string(),
        v.description(
          'Required. The language of this listing, as defined by BCP-47, e.g. "en-US".',
        ),
      ),
      title: v.pipe(
        v.string(),
        v.description(
          'Required. The title of this subscription in the language of this listing. Plain text.',
        ),
      ),
    }),
  ),
  v.description('The consumer-visible metadata of a subscription.'),
)

export type SubscriptionListing = v.InferOutput<typeof SubscriptionListingSchema>

export const SubscriptionSchema = v.pipe(
  v.partial(
    v.object({
      archived: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Whether this subscription is archived. Archived subscriptions are not available to any subscriber any longer, cannot be updated, and are not returned in list requests unless the show archived flag is passed in.',
        ),
        v.metadata({ readOnly: true }),
      ),
      basePlans: v.pipe(
        v.array(BasePlanSchema),
        v.description(
          'The set of base plans for this subscription. Represents the prices and duration of the subscription if no other offers apply.',
        ),
      ),
      listings: v.pipe(
        v.array(SubscriptionListingSchema),
        v.description(
          'Required. List of localized listings for this subscription. Must contain at least an entry for the default language of the parent app.',
        ),
      ),
      packageName: v.pipe(v.string(), v.description('Immutable. Package name of the parent app.')),
      productId: v.pipe(
        v.string(),
        v.description(
          'Immutable. Unique product ID of the product. Unique within the parent app. Product IDs must be composed of lower-case letters (a-z), numbers (0-9), underscores (_) and dots (.). It must start with a lower-case letter or number, and be between 1 and 40 (inclusive) characters in length.',
        ),
      ),
      taxAndComplianceSettings: v.pipe(
        SubscriptionTaxAndComplianceSettingsSchema,
        v.description('Details about taxes and legal compliance.'),
      ),
    }),
  ),
  v.description('A single subscription for an app.'),
)

export type Subscription = v.InferOutput<typeof SubscriptionSchema>

export const ListSubscriptionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      subscriptions: v.pipe(
        v.array(SubscriptionSchema),
        v.description('The subscriptions from the specified app.'),
      ),
    }),
  ),
  v.description('Response message for ListSubscriptions.'),
)

export type ListSubscriptionsResponse = v.InferOutput<typeof ListSubscriptionsResponseSchema>

export const UserSchema = v.pipe(
  v.partial(
    v.object({
      accessState: v.pipe(
        v.picklist([
          'ACCESS_STATE_UNSPECIFIED',
          'INVITED',
          'INVITATION_EXPIRED',
          'ACCESS_GRANTED',
          'ACCESS_EXPIRED',
        ]),
        v.description("Output only. The state of the user's access to the Play Console."),
        v.metadata({ readOnly: true }),
      ),
      developerAccountPermissions: v.pipe(
        v.array(
          v.picklist([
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
        ),
        v.description('Permissions for the user which apply across the developer account.'),
      ),
      email: v.pipe(v.string(), v.description("Immutable. The user's email address.")),
      expirationTime: v.pipe(
        v.string(),
        v.description(
          "The time at which the user's access expires, if set. When setting this value, it must always be in the future.",
        ),
      ),
      grants: v.pipe(
        v.array(GrantSchema),
        v.description('Output only. Per-app permissions for the user.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. Resource name for this user, following the pattern "developers/{developer}/users/{email}".',
        ),
      ),
      partial: v.pipe(
        v.boolean(),
        v.description(
          "Output only. Whether there are more permissions for the user that are not represented here. This can happen if the caller does not have permission to manage all apps in the account. This is also `true` if this user is the account owner. If this field is `true`, it should be taken as a signal that this user cannot be fully managed via the API. That is, the API caller is not be able to manage all of the permissions this user holds, either because it doesn't know about them or because the user is the account owner.",
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A user resource.'),
)

export type User = v.InferOutput<typeof UserSchema>

export const ListUsersResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token to pass to subsequent calls in order to retrieve subsequent results. This will not be set if there are no more results to return.',
        ),
      ),
      users: v.pipe(v.array(UserSchema), v.description('The resulting users.')),
    }),
  ),
  v.description('A response containing one or more users with access to an account.'),
)

export type ListUsersResponse = v.InferOutput<typeof ListUsersResponseSchema>

export const ListingSchema = v.pipe(
  v.partial(
    v.object({
      fullDescription: v.pipe(v.string(), v.description('Full description of the app.')),
      language: v.pipe(
        v.string(),
        v.description(
          'Language localization code (a BCP-47 language tag; for example, "de-AT" for Austrian German).',
        ),
      ),
      shortDescription: v.pipe(v.string(), v.description('Short description of the app.')),
      title: v.pipe(v.string(), v.description('Localized title of the app.')),
      video: v.pipe(v.string(), v.description('URL of a promotional YouTube video for the app.')),
    }),
  ),
  v.description('A localized store listing. The resource for ListingsService.'),
)

export type Listing = v.InferOutput<typeof ListingSchema>

export const ListingsListResponseSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description('The kind of this response ("androidpublisher#listingsListResponse").'),
      ),
      listings: v.pipe(v.array(ListingSchema), v.description('All localized listings.')),
    }),
  ),
  v.description('Response listing all localized listings.'),
)

export type ListingsListResponse = v.InferOutput<typeof ListingsListResponseSchema>

export const LocalizedTextSchema = v.pipe(
  v.partial(
    v.object({
      language: v.pipe(
        v.string(),
        v.description(
          'Language localization code (a BCP-47 language tag; for example, "de-AT" for Austrian German).',
        ),
      ),
      text: v.pipe(v.string(), v.description('The text in the given language.')),
    }),
  ),
  v.description('Localized text in given language.'),
)

export type LocalizedText = v.InferOutput<typeof LocalizedTextSchema>

export const RegionalPriceMigrationConfigSchema = v.pipe(
  v.partial(
    v.object({
      oldestAllowedPriceVersionTime: v.pipe(
        v.string(),
        v.description(
          'Required. The cutoff time for historical prices that subscribers can remain paying. Subscribers who are on a price that was created before this cutoff time will be migrated to the currently-offered price. These subscribers will receive a notification that they will be paying a different price. Subscribers who do not agree to the new price will have their subscription ended at the next renewal.',
        ),
      ),
      regionCode: v.pipe(
        v.string(),
        v.description(
          'Required. Region code this configuration applies to, as defined by ISO 3166-2, e.g. "US".',
        ),
      ),
    }),
  ),
  v.description('Configuration for a price migration.'),
)

export type RegionalPriceMigrationConfig = v.InferOutput<typeof RegionalPriceMigrationConfigSchema>

export const RegionsVersionSchema = v.pipe(
  v.partial(
    v.object({
      version: v.pipe(
        v.string(),
        v.description(
          'Required. A string representing version of the available regions being used for the specified resource. The current version is 2022/02.',
        ),
      ),
    }),
  ),
  v.description('The version of the available regions being used for the specified resource.'),
)

export type RegionsVersion = v.InferOutput<typeof RegionsVersionSchema>

export const MigrateBasePlanPricesRequestSchema = v.pipe(
  v.partial(
    v.object({
      regionalPriceMigrations: v.pipe(
        v.array(RegionalPriceMigrationConfigSchema),
        v.description('Required. The regional prices to update.'),
      ),
      regionsVersion: v.pipe(
        RegionsVersionSchema,
        v.description(
          'Required. The version of the available regions being used for the regional_price_migrations.',
        ),
      ),
    }),
  ),
  v.description('Request message for MigrateBasePlanPrices.'),
)

export type MigrateBasePlanPricesRequest = v.InferOutput<typeof MigrateBasePlanPricesRequestSchema>

export const MigrateBasePlanPricesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Response message for MigrateBasePlanPrices.'),
)

export type MigrateBasePlanPricesResponse = v.InferOutput<
  typeof MigrateBasePlanPricesResponseSchema
>

export const OfferDetailsSchema = v.pipe(
  v.partial(
    v.object({
      basePlanId: v.pipe(
        v.string(),
        v.description('The base plan ID. Present for all base plan and offers.'),
      ),
      offerId: v.pipe(
        v.string(),
        v.description('The offer ID. Only present for discounted offers.'),
      ),
      offerTags: v.pipe(
        v.array(v.string()),
        v.description(
          'The latest offer tags associated with the offer. It includes tags inherited from the base plan.',
        ),
      ),
    }),
  ),
  v.description('Offer details information related to a purchase line item.'),
)

export type OfferDetails = v.InferOutput<typeof OfferDetailsSchema>

export const PartialRefundSchema = v.pipe(
  v.partial(
    v.object({
      refundId: v.pipe(
        v.string(),
        v.description(
          'Required. A unique id distinguishing this partial refund. If the refund is successful, subsequent refunds with the same id will fail. Must be unique across refunds for one individual transaction.',
        ),
      ),
      refundPreTaxAmount: v.pipe(
        PriceSchema,
        v.description(
          'Required. The pre-tax amount of the partial refund. Should be less than the remaining pre-tax amount of the transaction.',
        ),
      ),
    }),
  ),
  v.description('A partial refund of a transaction.'),
)

export type PartialRefund = v.InferOutput<typeof PartialRefundSchema>

export const PausedStateContextSchema = v.pipe(
  v.partial(
    v.object({
      autoResumeTime: v.pipe(
        v.string(),
        v.description('Time at which the subscription will be automatically resumed.'),
      ),
    }),
  ),
  v.description('Information specific to a subscription in paused state.'),
)

export type PausedStateContext = v.InferOutput<typeof PausedStateContextSchema>

export const PrepaidPlanSchema = v.pipe(
  v.partial(
    v.object({
      allowExtendAfterTime: v.pipe(
        v.string(),
        v.description(
          'If present, this is the time after which top up purchases are allowed for the prepaid plan. Will not be present for expired prepaid plans.',
        ),
      ),
    }),
  ),
  v.description('Information related to a prepaid plan.'),
)

export type PrepaidPlan = v.InferOutput<typeof PrepaidPlanSchema>

export const ProductPurchaseSchema = v.pipe(
  v.partial(
    v.object({
      acknowledgementState: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The acknowledgement state of the inapp product. Possible values are: 0. Yet to be acknowledged 1. Acknowledged',
        ),
      ),
      consumptionState: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The consumption state of the inapp product. Possible values are: 0. Yet to be consumed 1. Consumed',
        ),
      ),
      developerPayload: v.pipe(
        v.string(),
        v.description(
          'A developer-specified string that contains supplemental information about an order.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'This kind represents an inappPurchase object in the androidpublisher service.',
        ),
      ),
      obfuscatedExternalAccountId: v.pipe(
        v.string(),
        v.description(
          "An obfuscated version of the id that is uniquely associated with the user's account in your app. Only present if specified using https://developer.android.com/reference/com/android/billingclient/api/BillingFlowParams.Builder#setobfuscatedaccountid when the purchase was made.",
        ),
      ),
      obfuscatedExternalProfileId: v.pipe(
        v.string(),
        v.description(
          "An obfuscated version of the id that is uniquely associated with the user's profile in your app. Only present if specified using https://developer.android.com/reference/com/android/billingclient/api/BillingFlowParams.Builder#setobfuscatedprofileid when the purchase was made.",
        ),
      ),
      orderId: v.pipe(
        v.string(),
        v.description('The order id associated with the purchase of the inapp product.'),
      ),
      productId: v.pipe(v.string(), v.description('The inapp product SKU. May not be present.')),
      purchaseState: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The purchase state of the order. Possible values are: 0. Purchased 1. Canceled 2. Pending',
        ),
      ),
      purchaseTimeMillis: v.pipe(
        v.string(),
        v.description(
          'The time the product was purchased, in milliseconds since the epoch (Jan 1, 1970).',
        ),
      ),
      purchaseToken: v.pipe(
        v.string(),
        v.description(
          'The purchase token generated to identify this purchase. May not be present.',
        ),
      ),
      purchaseType: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The type of purchase of the inapp product. This field is only set if this purchase was not made using the standard in-app billing flow. Possible values are: 0. Test (i.e. purchased from a license testing account) 1. Promo (i.e. purchased using a promo code) 2. Rewarded (i.e. from watching a video ad instead of paying)',
        ),
      ),
      quantity: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The quantity associated with the purchase of the inapp product. If not present, the quantity is 1.',
        ),
      ),
      regionCode: v.pipe(
        v.string(),
        v.description(
          'ISO 3166-1 alpha-2 billing region code of the user at the time the product was granted.',
        ),
      ),
    }),
  ),
  v.description(
    "A ProductPurchase resource indicates the status of a user's inapp product purchase.",
  ),
)

export type ProductPurchase = v.InferOutput<typeof ProductPurchaseSchema>

export const ProductPurchasesAcknowledgeRequestSchema = v.pipe(
  v.partial(
    v.object({
      developerPayload: v.pipe(v.string(), v.description('Payload to attach to the purchase.')),
    }),
  ),
  v.description('Request for the product.purchases.acknowledge API.'),
)

export type ProductPurchasesAcknowledgeRequest = v.InferOutput<
  typeof ProductPurchasesAcknowledgeRequestSchema
>

export const RefundExternalTransactionRequestSchema = v.pipe(
  v.partial(
    v.object({
      fullRefund: v.pipe(FullRefundSchema, v.description('A full-amount refund.')),
      partialRefund: v.pipe(PartialRefundSchema, v.description('A partial refund.')),
      refundTime: v.pipe(
        v.string(),
        v.description('Required. The time that the transaction was refunded.'),
      ),
    }),
  ),
  v.description('A request to refund an existing external transaction.'),
)

export type RefundExternalTransactionRequest = v.InferOutput<
  typeof RefundExternalTransactionRequestSchema
>

export const ReviewSchema = v.pipe(
  v.partial(
    v.object({
      authorName: v.pipe(v.string(), v.description('The name of the user who wrote the review.')),
      comments: v.pipe(
        v.array(CommentSchema),
        v.description('A repeated field containing comments for the review.'),
      ),
      reviewId: v.pipe(v.string(), v.description('Unique identifier for this review.')),
    }),
  ),
  v.description('An Android app review.'),
)

export type Review = v.InferOutput<typeof ReviewSchema>

export const ReviewReplyResultSchema = v.pipe(
  v.partial(
    v.object({
      lastEdited: v.pipe(
        TimestampSchema,
        v.description('The time at which the reply took effect.'),
      ),
      replyText: v.pipe(v.string(), v.description('The reply text that was applied.')),
    }),
  ),
  v.description('The result of replying/updating a reply to review.'),
)

export type ReviewReplyResult = v.InferOutput<typeof ReviewReplyResultSchema>

export const ReviewsListResponseSchema = v.pipe(
  v.partial(
    v.object({
      pageInfo: v.pipe(PageInfoSchema, v.description('Information about the current page.')),
      reviews: v.pipe(v.array(ReviewSchema), v.description('List of reviews.')),
      tokenPagination: v.pipe(
        TokenPaginationSchema,
        v.description('Pagination token, to handle a number of products that is over one page.'),
      ),
    }),
  ),
  v.description('Response listing reviews.'),
)

export type ReviewsListResponse = v.InferOutput<typeof ReviewsListResponseSchema>

export const ReviewsReplyRequestSchema = v.pipe(
  v.partial(
    v.object({
      replyText: v.pipe(
        v.string(),
        v.description(
          'The text to set as the reply. Replies of more than approximately 350 characters will be rejected. HTML tags will be stripped.',
        ),
      ),
    }),
  ),
  v.description('Request to reply to review or update existing reply.'),
)

export type ReviewsReplyRequest = v.InferOutput<typeof ReviewsReplyRequestSchema>

export const ReviewsReplyResponseSchema = v.pipe(
  v.partial(
    v.object({
      result: v.pipe(
        ReviewReplyResultSchema,
        v.description('The result of replying/updating a reply to review.'),
      ),
    }),
  ),
  v.description('Response on status of replying to a review.'),
)

export type ReviewsReplyResponse = v.InferOutput<typeof ReviewsReplyResponseSchema>

export const SubscribeWithGoogleInfoSchema = v.pipe(
  v.partial(
    v.object({
      emailAddress: v.pipe(
        v.string(),
        v.description('The email address of the user when the subscription was purchased.'),
      ),
      familyName: v.pipe(
        v.string(),
        v.description('The family name of the user when the subscription was purchased.'),
      ),
      givenName: v.pipe(
        v.string(),
        v.description('The given name of the user when the subscription was purchased.'),
      ),
      profileId: v.pipe(
        v.string(),
        v.description('The Google profile id of the user when the subscription was purchased.'),
      ),
      profileName: v.pipe(
        v.string(),
        v.description('The profile name of the user when the subscription was purchased.'),
      ),
    }),
  ),
  v.description("Information associated with purchases made with 'Subscribe with Google'."),
)

export type SubscribeWithGoogleInfo = v.InferOutput<typeof SubscribeWithGoogleInfoSchema>

export const SubscriptionCancelSurveyResultSchema = v.pipe(
  v.partial(
    v.object({
      cancelSurveyReason: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "The cancellation reason the user chose in the survey. Possible values are: 0. Other 1. I don't use this service enough 2. Technical issues 3. Cost-related reasons 4. I found a better app",
        ),
      ),
      userInputCancelReason: v.pipe(
        v.string(),
        v.description(
          'The customized input cancel reason from the user. Only present when cancelReason is 0.',
        ),
      ),
    }),
  ),
  v.description(
    'Information provided by the user when they complete the subscription cancellation flow (cancellation reason survey).',
  ),
)

export type SubscriptionCancelSurveyResult = v.InferOutput<
  typeof SubscriptionCancelSurveyResultSchema
>

export const SubscriptionDeferralInfoSchema = v.pipe(
  v.partial(
    v.object({
      desiredExpiryTimeMillis: v.pipe(
        v.string(),
        v.description(
          'The desired next expiry time to assign to the subscription, in milliseconds since the Epoch. The given time must be later/greater than the current expiry time for the subscription.',
        ),
      ),
      expectedExpiryTimeMillis: v.pipe(
        v.string(),
        v.description(
          'The expected expiry time for the subscription. If the current expiry time for the subscription is not the value specified here, the deferral will not occur.',
        ),
      ),
    }),
  ),
  v.description(
    'A SubscriptionDeferralInfo contains the data needed to defer a subscription purchase to a future expiry time.',
  ),
)

export type SubscriptionDeferralInfo = v.InferOutput<typeof SubscriptionDeferralInfoSchema>

export const SubscriptionPriceChangeSchema = v.pipe(
  v.partial(
    v.object({
      newPrice: v.pipe(
        PriceSchema,
        v.description(
          'The new price the subscription will renew with if the price change is accepted by the user.',
        ),
      ),
      state: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "The current state of the price change. Possible values are: 0. Outstanding: State for a pending price change waiting for the user to agree. In this state, you can optionally seek confirmation from the user using the In-App API. 1. Accepted: State for an accepted price change that the subscription will renew with unless it's canceled. The price change takes effect on a future date when the subscription renews. Note that the change might not occur when the subscription is renewed next.",
        ),
      ),
    }),
  ),
  v.description(
    'Contains the price change information for a subscription that can be used to control the user journey for the price change in the app. This can be in the form of seeking confirmation from the user or tailoring the experience for a successful conversion.',
  ),
)

export type SubscriptionPriceChange = v.InferOutput<typeof SubscriptionPriceChangeSchema>

export const SubscriptionPurchaseSchema = v.pipe(
  v.partial(
    v.object({
      acknowledgementState: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The acknowledgement state of the subscription product. Possible values are: 0. Yet to be acknowledged 1. Acknowledged',
        ),
      ),
      autoRenewing: v.pipe(
        v.boolean(),
        v.description(
          'Whether the subscription will automatically be renewed when it reaches its current expiry time.',
        ),
      ),
      autoResumeTimeMillis: v.pipe(
        v.string(),
        v.description(
          'Time at which the subscription will be automatically resumed, in milliseconds since the Epoch. Only present if the user has requested to pause the subscription.',
        ),
      ),
      cancelReason: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The reason why a subscription was canceled or is not auto-renewing. Possible values are: 0. User canceled the subscription 1. Subscription was canceled by the system, for example because of a billing problem 2. Subscription was replaced with a new subscription 3. Subscription was canceled by the developer',
        ),
      ),
      cancelSurveyResult: v.pipe(
        SubscriptionCancelSurveyResultSchema,
        v.description(
          'Information provided by the user when they complete the subscription cancellation flow (cancellation reason survey).',
        ),
      ),
      countryCode: v.pipe(
        v.string(),
        v.description(
          'ISO 3166-1 alpha-2 billing country/region code of the user at the time the subscription was granted.',
        ),
      ),
      developerPayload: v.pipe(
        v.string(),
        v.description(
          'A developer-specified string that contains supplemental information about an order.',
        ),
      ),
      emailAddress: v.pipe(
        v.string(),
        v.description(
          "The email address of the user when the subscription was purchased. Only present for purchases made with 'Subscribe with Google'.",
        ),
      ),
      expiryTimeMillis: v.pipe(
        v.string(),
        v.description(
          'Time at which the subscription will expire, in milliseconds since the Epoch.',
        ),
      ),
      externalAccountId: v.pipe(
        v.string(),
        v.description(
          'User account identifier in the third-party service. Only present if account linking happened as part of the subscription purchase flow.',
        ),
      ),
      familyName: v.pipe(
        v.string(),
        v.description(
          "The family name of the user when the subscription was purchased. Only present for purchases made with 'Subscribe with Google'.",
        ),
      ),
      givenName: v.pipe(
        v.string(),
        v.description(
          "The given name of the user when the subscription was purchased. Only present for purchases made with 'Subscribe with Google'.",
        ),
      ),
      introductoryPriceInfo: v.pipe(
        IntroductoryPriceInfoSchema,
        v.description(
          'Introductory price information of the subscription. This is only present when the subscription was purchased with an introductory price. This field does not indicate the subscription is currently in introductory price period.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'This kind represents a subscriptionPurchase object in the androidpublisher service.',
        ),
      ),
      linkedPurchaseToken: v.pipe(
        v.string(),
        v.description(
          'The purchase token of the originating purchase if this subscription is one of the following: 0. Re-signup of a canceled but non-lapsed subscription 1. Upgrade/downgrade from a previous subscription For example, suppose a user originally signs up and you receive purchase token X, then the user cancels and goes through the resignup flow (before their subscription lapses) and you receive purchase token Y, and finally the user upgrades their subscription and you receive purchase token Z. If you call this API with purchase token Z, this field will be set to Y. If you call this API with purchase token Y, this field will be set to X. If you call this API with purchase token X, this field will not be set.',
        ),
      ),
      obfuscatedExternalAccountId: v.pipe(
        v.string(),
        v.description(
          "An obfuscated version of the id that is uniquely associated with the user's account in your app. Present for the following purchases: * If account linking happened as part of the subscription purchase flow. * It was specified using https://developer.android.com/reference/com/android/billingclient/api/BillingFlowParams.Builder#setobfuscatedaccountid when the purchase was made.",
        ),
      ),
      obfuscatedExternalProfileId: v.pipe(
        v.string(),
        v.description(
          "An obfuscated version of the id that is uniquely associated with the user's profile in your app. Only present if specified using https://developer.android.com/reference/com/android/billingclient/api/BillingFlowParams.Builder#setobfuscatedprofileid when the purchase was made.",
        ),
      ),
      orderId: v.pipe(
        v.string(),
        v.description(
          'The order id of the latest recurring order associated with the purchase of the subscription. If the subscription was canceled because payment was declined, this will be the order id from the payment declined order.',
        ),
      ),
      paymentState: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The payment state of the subscription. Possible values are: 0. Payment pending 1. Payment received 2. Free trial 3. Pending deferred upgrade/downgrade Not present for canceled, expired subscriptions.',
        ),
      ),
      priceAmountMicros: v.pipe(
        v.string(),
        v.description(
          "Price of the subscription, For tax exclusive countries, the price doesn't include tax. For tax inclusive countries, the price includes tax. Price is expressed in micro-units, where 1,000,000 micro-units represents one unit of the currency. For example, if the subscription price is €1.99, price_amount_micros is 1990000.",
        ),
      ),
      priceChange: v.pipe(
        SubscriptionPriceChangeSchema,
        v.description(
          'The latest price change information available. This is present only when there is an upcoming price change for the subscription yet to be applied. Once the subscription renews with the new price or the subscription is canceled, no price change information will be returned.',
        ),
      ),
      priceCurrencyCode: v.pipe(
        v.string(),
        v.description(
          'ISO 4217 currency code for the subscription price. For example, if the price is specified in British pounds sterling, price_currency_code is "GBP".',
        ),
      ),
      profileId: v.pipe(
        v.string(),
        v.description(
          "The Google profile id of the user when the subscription was purchased. Only present for purchases made with 'Subscribe with Google'.",
        ),
      ),
      profileName: v.pipe(
        v.string(),
        v.description(
          "The profile name of the user when the subscription was purchased. Only present for purchases made with 'Subscribe with Google'.",
        ),
      ),
      promotionCode: v.pipe(
        v.string(),
        v.description(
          'The promotion code applied on this purchase. This field is only set if a vanity code promotion is applied when the subscription was purchased.',
        ),
      ),
      promotionType: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The type of promotion applied on this purchase. This field is only set if a promotion is applied when the subscription was purchased. Possible values are: 0. One time code 1. Vanity code',
        ),
      ),
      purchaseType: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The type of purchase of the subscription. This field is only set if this purchase was not made using the standard in-app billing flow. Possible values are: 0. Test (i.e. purchased from a license testing account) 1. Promo (i.e. purchased using a promo code)',
        ),
      ),
      startTimeMillis: v.pipe(
        v.string(),
        v.description(
          'Time at which the subscription was granted, in milliseconds since the Epoch.',
        ),
      ),
      userCancellationTimeMillis: v.pipe(
        v.string(),
        v.description(
          'The time at which the subscription was canceled by the user, in milliseconds since the epoch. Only present if cancelReason is 0.',
        ),
      ),
    }),
  ),
  v.description(
    "A SubscriptionPurchase resource indicates the status of a user's subscription purchase.",
  ),
)

export type SubscriptionPurchase = v.InferOutput<typeof SubscriptionPurchaseSchema>

export const SubscriptionPurchaseLineItemSchema = v.pipe(
  v.partial(
    v.object({
      autoRenewingPlan: v.pipe(AutoRenewingPlanSchema, v.description('The item is auto renewing.')),
      expiryTime: v.pipe(
        v.string(),
        v.description(
          'Time at which the subscription expired or will expire unless the access is extended (ex. renews).',
        ),
      ),
      offerDetails: v.pipe(OfferDetailsSchema, v.description('The offer details for this item.')),
      prepaidPlan: v.pipe(PrepaidPlanSchema, v.description('The item is prepaid.')),
      productId: v.pipe(
        v.string(),
        v.description("The purchased product ID (for example, 'monthly001')."),
      ),
    }),
  ),
  v.description('Item-level info for a subscription purchase.'),
)

export type SubscriptionPurchaseLineItem = v.InferOutput<typeof SubscriptionPurchaseLineItemSchema>

export const TestPurchaseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Whether this subscription purchase is a test purchase.'),
)

export type TestPurchase = v.InferOutput<typeof TestPurchaseSchema>

export const SubscriptionPurchaseV2Schema = v.pipe(
  v.partial(
    v.object({
      acknowledgementState: v.pipe(
        v.picklist([
          'ACKNOWLEDGEMENT_STATE_UNSPECIFIED',
          'ACKNOWLEDGEMENT_STATE_PENDING',
          'ACKNOWLEDGEMENT_STATE_ACKNOWLEDGED',
        ]),
        v.description('The acknowledgement state of the subscription.'),
      ),
      canceledStateContext: v.pipe(
        CanceledStateContextSchema,
        v.description(
          'Additional context around canceled subscriptions. Only present if the subscription currently has subscription_state SUBSCRIPTION_STATE_CANCELED.',
        ),
      ),
      externalAccountIdentifiers: v.pipe(
        ExternalAccountIdentifiersSchema,
        v.description('User account identifier in the third-party service.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'This kind represents a SubscriptionPurchaseV2 object in the androidpublisher service.',
        ),
      ),
      latestOrderId: v.pipe(
        v.string(),
        v.description(
          'The order id of the latest order associated with the purchase of the subscription. For autoRenewing subscription, this is the order id of signup order if it is not renewed yet, or the last recurring order id (success, pending, or declined order). For prepaid subscription, this is the order id associated with the queried purchase token.',
        ),
      ),
      lineItems: v.pipe(
        v.array(SubscriptionPurchaseLineItemSchema),
        v.description(
          'Item-level info for a subscription purchase. The items in the same purchase should be either all with AutoRenewingPlan or all with PrepaidPlan.',
        ),
      ),
      linkedPurchaseToken: v.pipe(
        v.string(),
        v.description(
          'The purchase token of the old subscription if this subscription is one of the following: * Re-signup of a canceled but non-lapsed subscription * Upgrade/downgrade from a previous subscription. * Convert from prepaid to auto renewing subscription. * Convert from an auto renewing subscription to prepaid. * Topup a prepaid subscription.',
        ),
      ),
      pausedStateContext: v.pipe(
        PausedStateContextSchema,
        v.description(
          'Additional context around paused subscriptions. Only present if the subscription currently has subscription_state SUBSCRIPTION_STATE_PAUSED.',
        ),
      ),
      regionCode: v.pipe(
        v.string(),
        v.description(
          'ISO 3166-1 alpha-2 billing country/region code of the user at the time the subscription was granted.',
        ),
      ),
      startTime: v.pipe(
        v.string(),
        v.description(
          'Time at which the subscription was granted. Not set for pending subscriptions (subscription was created but awaiting payment during signup).',
        ),
      ),
      subscribeWithGoogleInfo: v.pipe(
        SubscribeWithGoogleInfoSchema,
        v.description("User profile associated with purchases made with 'Subscribe with Google'."),
      ),
      subscriptionState: v.pipe(
        v.picklist([
          'SUBSCRIPTION_STATE_UNSPECIFIED',
          'SUBSCRIPTION_STATE_PENDING',
          'SUBSCRIPTION_STATE_ACTIVE',
          'SUBSCRIPTION_STATE_PAUSED',
          'SUBSCRIPTION_STATE_IN_GRACE_PERIOD',
          'SUBSCRIPTION_STATE_ON_HOLD',
          'SUBSCRIPTION_STATE_CANCELED',
          'SUBSCRIPTION_STATE_EXPIRED',
        ]),
        v.description('The current state of the subscription.'),
      ),
      testPurchase: v.pipe(
        TestPurchaseSchema,
        v.description('Only present if this subscription purchase is a test purchase.'),
      ),
    }),
  ),
  v.description("Indicates the status of a user's subscription purchase."),
)

export type SubscriptionPurchaseV2 = v.InferOutput<typeof SubscriptionPurchaseV2Schema>

export const SubscriptionPurchasesAcknowledgeRequestSchema = v.pipe(
  v.partial(
    v.object({
      developerPayload: v.pipe(v.string(), v.description('Payload to attach to the purchase.')),
    }),
  ),
  v.description('Request for the purchases.subscriptions.acknowledge API.'),
)

export type SubscriptionPurchasesAcknowledgeRequest = v.InferOutput<
  typeof SubscriptionPurchasesAcknowledgeRequestSchema
>

export const SubscriptionPurchasesDeferRequestSchema = v.pipe(
  v.partial(
    v.object({
      deferralInfo: v.pipe(
        SubscriptionDeferralInfoSchema,
        v.description('The information about the new desired expiry time for the subscription.'),
      ),
    }),
  ),
  v.description('Request for the purchases.subscriptions.defer API.'),
)

export type SubscriptionPurchasesDeferRequest = v.InferOutput<
  typeof SubscriptionPurchasesDeferRequestSchema
>

export const SubscriptionPurchasesDeferResponseSchema = v.pipe(
  v.partial(
    v.object({
      newExpiryTimeMillis: v.pipe(
        v.string(),
        v.description('The new expiry time for the subscription in milliseconds since the Epoch.'),
      ),
    }),
  ),
  v.description('Response for the purchases.subscriptions.defer API.'),
)

export type SubscriptionPurchasesDeferResponse = v.InferOutput<
  typeof SubscriptionPurchasesDeferResponseSchema
>

export const VariantSchema = v.pipe(
  v.partial(
    v.object({
      deviceSpec: v.pipe(
        DeviceSpecSchema,
        v.description('The device spec used to generate the APK.'),
      ),
      variantId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description('Output only. The ID of a previously created system APK variant.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'APK that is suitable for inclusion in a system image. The resource of SystemApksService.',
  ),
)

export type Variant = v.InferOutput<typeof VariantSchema>

export const SystemApksListResponseSchema = v.pipe(
  v.partial(
    v.object({
      variants: v.pipe(v.array(VariantSchema), v.description('All system APK variants created.')),
    }),
  ),
  v.description('Response to list previously created system APK variants.'),
)

export type SystemApksListResponse = v.InferOutput<typeof SystemApksListResponseSchema>

export const TestersSchema = v.pipe(
  v.partial(
    v.object({
      googleGroups: v.pipe(
        v.array(v.string()),
        v.description('All testing Google Groups, as email addresses.'),
      ),
    }),
  ),
  v.description(
    'The testers of an app. The resource for TestersService. Note: while it is possible in the Play Console UI to add testers via email lists, email lists are not supported by this resource.',
  ),
)

export type Testers = v.InferOutput<typeof TestersSchema>

export const TrackReleaseSchema = v.pipe(
  v.partial(
    v.object({
      countryTargeting: v.pipe(
        CountryTargetingSchema,
        v.description('Restricts a release to a specific set of countries.'),
      ),
      inAppUpdatePriority: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'In-app update priority of the release. All newly added APKs in the release will be considered at this priority. Can take values in the range [0, 5], with 5 the highest priority. Defaults to 0. in_app_update_priority can not be updated once the release is rolled out. See https://developer.android.com/guide/playcore/in-app-updates.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          "The release name. Not required to be unique. If not set, the name is generated from the APK's version_name. If the release contains multiple APKs, the name is generated from the date.",
        ),
      ),
      releaseNotes: v.pipe(
        v.array(LocalizedTextSchema),
        v.description('A description of what is new in this release.'),
      ),
      status: v.pipe(
        v.picklist(['statusUnspecified', 'draft', 'inProgress', 'halted', 'completed']),
        v.description('The status of the release.'),
      ),
      userFraction: v.pipe(
        v.number(),
        v.description(
          'Fraction of users who are eligible for a staged release. 0 < fraction < 1. Can only be set when status is "inProgress" or "halted".',
        ),
      ),
      versionCodes: v.pipe(
        v.array(v.string()),
        v.description(
          'Version codes of all APKs in the release. Must include version codes to retain from previous releases.',
        ),
      ),
    }),
  ),
  v.description('A release within a track.'),
)

export type TrackRelease = v.InferOutput<typeof TrackReleaseSchema>

export const TrackSchema = v.pipe(
  v.partial(
    v.object({
      releases: v.pipe(
        v.array(TrackReleaseSchema),
        v.description(
          'In a read request, represents all active releases in the track. In an update request, represents desired changes.',
        ),
      ),
      track: v.pipe(
        v.string(),
        v.description(
          'Identifier of the track. Form factor tracks have a special prefix as an identifier, for example `wear:production`, `automotive:production`. [More on track name](https://developers.google.com/android-publisher/tracks#ff-track-name)',
        ),
      ),
    }),
  ),
  v.description('A track configuration. The resource for TracksService.'),
)

export type Track = v.InferOutput<typeof TrackSchema>

export const TrackTargetedCountrySchema = v.pipe(
  v.partial(
    v.object({
      countryCode: v.pipe(
        v.string(),
        v.description('The country to target, as a two-letter CLDR code.'),
      ),
    }),
  ),
  v.description('Representation of a single country where the contents of a track are available.'),
)

export type TrackTargetedCountry = v.InferOutput<typeof TrackTargetedCountrySchema>

export const TrackCountryAvailabilitySchema = v.pipe(
  v.partial(
    v.object({
      countries: v.pipe(
        v.array(TrackTargetedCountrySchema),
        v.description(
          'A list of one or more countries where artifacts in this track are available. This list includes all countries that are targeted by the track, even if only specific carriers are targeted in that country.',
        ),
      ),
      restOfWorld: v.pipe(
        v.boolean(),
        v.description(
          'Whether artifacts in this track are available to "rest of the world" countries.',
        ),
      ),
      syncWithProduction: v.pipe(
        v.boolean(),
        v.description(
          'Whether this track\'s availability is synced with the default production track. See https://support.google.com/googleplay/android-developer/answer/7550024 for more information on syncing country availability with production. Note that if this is true, the returned "countries" and "rest_of_world" fields will reflect the values for the default production track.',
        ),
      ),
    }),
  ),
  v.description('Resource for per-track country availability information.'),
)

export type TrackCountryAvailability = v.InferOutput<typeof TrackCountryAvailabilitySchema>

export const TracksListResponseSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description('The kind of this response ("androidpublisher#tracksListResponse").'),
      ),
      tracks: v.pipe(v.array(TrackSchema), v.description('All tracks.')),
    }),
  ),
  v.description('Response listing all tracks.'),
)

export type TracksListResponse = v.InferOutput<typeof TracksListResponseSchema>

export const VoidedPurchaseSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'This kind represents a voided purchase object in the androidpublisher service.',
        ),
      ),
      orderId: v.pipe(
        v.string(),
        v.description(
          'The order id which uniquely identifies a one-time purchase, subscription purchase, or subscription renewal.',
        ),
      ),
      purchaseTimeMillis: v.pipe(
        v.string(),
        v.description(
          'The time at which the purchase was made, in milliseconds since the epoch (Jan 1, 1970).',
        ),
      ),
      purchaseToken: v.pipe(
        v.string(),
        v.description(
          'The token which uniquely identifies a one-time purchase or subscription. To uniquely identify subscription renewals use order_id (available starting from version 3 of the API).',
        ),
      ),
      voidedReason: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The reason why the purchase was voided, possible values are: 0. Other 1. Remorse 2. Not_received 3. Defective 4. Accidental_purchase 5. Fraud 6. Friendly_fraud 7. Chargeback',
        ),
      ),
      voidedSource: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The initiator of voided purchase, possible values are: 0. User 1. Developer 2. Google',
        ),
      ),
      voidedTimeMillis: v.pipe(
        v.string(),
        v.description(
          'The time at which the purchase was canceled/refunded/charged-back, in milliseconds since the epoch (Jan 1, 1970).',
        ),
      ),
    }),
  ),
  v.description(
    'A VoidedPurchase resource indicates a purchase that was either canceled/refunded/charged-back.',
  ),
)

export type VoidedPurchase = v.InferOutput<typeof VoidedPurchaseSchema>

export const VoidedPurchasesListResponseSchema = v.pipe(
  v.partial(
    v.object({
      pageInfo: v.pipe(PageInfoSchema, v.description('General pagination information.')),
      tokenPagination: v.pipe(
        TokenPaginationSchema,
        v.description('Pagination information for token pagination.'),
      ),
      voidedPurchases: v.array(VoidedPurchaseSchema),
    }),
  ),
  v.description('Response for the voidedpurchases.list API.'),
)

export type VoidedPurchasesListResponse = v.InferOutput<typeof VoidedPurchasesListResponseSchema>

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
    param: v.object({ packageName: v.string() }),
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
    response: InternalAppSharingArtifactSchema,
  })

export const postAndroidpublisherV3ApplicationsInternalappsharingPackageNameArtifactsBundleHandler =
  defineHandler({
    param: v.object({ packageName: v.string() }),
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
    response: InternalAppSharingArtifactSchema,
  })

export const getAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsHandler = defineHandler({
  param: v.object({ packageName: v.string() }),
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
  response: ListDeviceTierConfigsResponseSchema,
})

export const postAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsHandler = defineHandler({
  param: v.object({ packageName: v.string() }),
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
      allowUnknownDevices: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: DeviceTierConfigSchema,
  response: DeviceTierConfigSchema,
})

export const getAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsDeviceTierConfigIdHandler =
  defineHandler({
    param: v.object({ packageName: v.string(), deviceTierConfigId: v.string() }),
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
    response: DeviceTierConfigSchema,
  })

export const postAndroidpublisherV3ApplicationsPackageNameEditsHandler = defineHandler({
  param: v.object({ packageName: v.string() }),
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
  json: AppEditSchema,
  response: AppEditSchema,
})

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdHandler = defineHandler({
  param: v.object({ packageName: v.string(), editId: v.string() }),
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
  response: AppEditSchema,
})

export const deleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdHandler = defineHandler({
  param: v.object({ packageName: v.string(), editId: v.string() }),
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
})

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksHandler = defineHandler({
  param: v.object({ packageName: v.string(), editId: v.string() }),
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
  response: ApksListResponseSchema,
})

export const postAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksHandler = defineHandler({
  param: v.object({ packageName: v.string(), editId: v.string() }),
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
  response: ApkSchema,
})

export const postAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksExternallyHostedHandler =
  defineHandler({
    param: v.object({ packageName: v.string(), editId: v.string() }),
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
    json: ApksAddExternallyHostedRequestSchema,
    response: ApksAddExternallyHostedResponseSchema,
  })

export const postAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeDeobfuscationFilesDeobfuscationFileTypeHandler =
  defineHandler({
    param: v.object({
      packageName: v.string(),
      editId: v.string(),
      apkVersionCode: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      deobfuscationFileType: v.picklist([
        'deobfuscationFileTypeUnspecified',
        'proguard',
        'nativeCode',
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
    response: DeobfuscationFilesUploadResponseSchema,
  })

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeHandler =
  defineHandler({
    param: v.object({
      packageName: v.string(),
      editId: v.string(),
      apkVersionCode: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      expansionFileType: v.picklist(['expansionFileTypeUnspecified', 'main', 'patch']),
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
    response: ExpansionFileSchema,
  })

export const putAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeHandler =
  defineHandler({
    param: v.object({
      packageName: v.string(),
      editId: v.string(),
      apkVersionCode: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      expansionFileType: v.picklist(['expansionFileTypeUnspecified', 'main', 'patch']),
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
    json: ExpansionFileSchema,
    response: ExpansionFileSchema,
  })

export const postAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeHandler =
  defineHandler({
    param: v.object({
      packageName: v.string(),
      editId: v.string(),
      apkVersionCode: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      expansionFileType: v.picklist(['expansionFileTypeUnspecified', 'main', 'patch']),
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
    response: ExpansionFilesUploadResponseSchema,
  })

export const patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeHandler =
  defineHandler({
    param: v.object({
      packageName: v.string(),
      editId: v.string(),
      apkVersionCode: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      expansionFileType: v.picklist(['expansionFileTypeUnspecified', 'main', 'patch']),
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
    json: ExpansionFileSchema,
    response: ExpansionFileSchema,
  })

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdBundlesHandler = defineHandler({
  param: v.object({ packageName: v.string(), editId: v.string() }),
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
  response: BundlesListResponseSchema,
})

export const postAndroidpublisherV3ApplicationsPackageNameEditsEditIdBundlesHandler = defineHandler(
  {
    param: v.object({ packageName: v.string(), editId: v.string() }),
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
        ackBundleInstallationWarning: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        deviceTierConfigId: v.string(),
      }),
    ),
    response: BundleSchema,
  },
)

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdCountryAvailabilityTrackHandler =
  defineHandler({
    param: v.object({ packageName: v.string(), editId: v.string(), track: v.string() }),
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
    response: TrackCountryAvailabilitySchema,
  })

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetailsHandler = defineHandler({
  param: v.object({ packageName: v.string(), editId: v.string() }),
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
  response: AppDetailsSchema,
})

export const putAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetailsHandler = defineHandler({
  param: v.object({ packageName: v.string(), editId: v.string() }),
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
  json: AppDetailsSchema,
  response: AppDetailsSchema,
})

export const patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetailsHandler =
  defineHandler({
    param: v.object({ packageName: v.string(), editId: v.string() }),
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
    json: AppDetailsSchema,
    response: AppDetailsSchema,
  })

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsHandler = defineHandler(
  {
    param: v.object({ packageName: v.string(), editId: v.string() }),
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
    response: ListingsListResponseSchema,
  },
)

export const deleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsHandler =
  defineHandler({
    param: v.object({ packageName: v.string(), editId: v.string() }),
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
  })

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageHandler =
  defineHandler({
    param: v.object({ packageName: v.string(), editId: v.string(), language: v.string() }),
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
    response: ListingSchema,
  })

export const putAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageHandler =
  defineHandler({
    param: v.object({ packageName: v.string(), editId: v.string(), language: v.string() }),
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
    json: ListingSchema,
    response: ListingSchema,
  })

export const deleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageHandler =
  defineHandler({
    param: v.object({ packageName: v.string(), editId: v.string(), language: v.string() }),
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
  })

export const patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageHandler =
  defineHandler({
    param: v.object({ packageName: v.string(), editId: v.string(), language: v.string() }),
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
    json: ListingSchema,
    response: ListingSchema,
  })

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeHandler =
  defineHandler({
    param: v.object({
      packageName: v.string(),
      editId: v.string(),
      language: v.string(),
      imageType: v.picklist([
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
    response: ImagesListResponseSchema,
  })

export const postAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeHandler =
  defineHandler({
    param: v.object({
      packageName: v.string(),
      editId: v.string(),
      language: v.string(),
      imageType: v.picklist([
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
    response: ImagesUploadResponseSchema,
  })

export const deleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeHandler =
  defineHandler({
    param: v.object({
      packageName: v.string(),
      editId: v.string(),
      language: v.string(),
      imageType: v.picklist([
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
    response: ImagesDeleteAllResponseSchema,
  })

export const deleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeImageIdHandler =
  defineHandler({
    param: v.object({
      packageName: v.string(),
      editId: v.string(),
      language: v.string(),
      imageType: v.picklist([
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
      imageId: v.string(),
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
  })

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrackHandler =
  defineHandler({
    param: v.object({ packageName: v.string(), editId: v.string(), track: v.string() }),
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
    response: TestersSchema,
  })

export const putAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrackHandler =
  defineHandler({
    param: v.object({ packageName: v.string(), editId: v.string(), track: v.string() }),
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
    json: TestersSchema,
    response: TestersSchema,
  })

export const patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrackHandler =
  defineHandler({
    param: v.object({ packageName: v.string(), editId: v.string(), track: v.string() }),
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
    json: TestersSchema,
    response: TestersSchema,
  })

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksHandler = defineHandler({
  param: v.object({ packageName: v.string(), editId: v.string() }),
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
  response: TracksListResponseSchema,
})

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrackHandler =
  defineHandler({
    param: v.object({ packageName: v.string(), editId: v.string(), track: v.string() }),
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
    response: TrackSchema,
  })

export const putAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrackHandler =
  defineHandler({
    param: v.object({ packageName: v.string(), editId: v.string(), track: v.string() }),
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
    json: TrackSchema,
    response: TrackSchema,
  })

export const patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrackHandler =
  defineHandler({
    param: v.object({ packageName: v.string(), editId: v.string(), track: v.string() }),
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
    json: TrackSchema,
    response: TrackSchema,
  })

export const postAndroidpublisherV3ApplicationsPackageNameEditsEditIdCommitHandler = defineHandler({
  param: v.object({ packageName: v.string(), editId: v.string() }),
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
      changesNotSentForReview: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: AppEditSchema,
})

export const postAndroidpublisherV3ApplicationsPackageNameEditsEditIdValidateHandler =
  defineHandler({
    param: v.object({ packageName: v.string(), editId: v.string() }),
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
    response: AppEditSchema,
  })

export const getAndroidpublisherV3ApplicationsPackageNameGeneratedApksVersionCodeHandler =
  defineHandler({
    param: v.object({
      packageName: v.string(),
      versionCode: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
    response: GeneratedApksListResponseSchema,
  })

export const getAndroidpublisherV3ApplicationsPackageNameGeneratedApksVersionCodeDownloadsDownloadIdDownloadHandler =
  defineHandler({
    param: v.object({
      packageName: v.string(),
      versionCode: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      downloadId: v.string(),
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
  })

export const getAndroidpublisherV3ApplicationsPackageNameInappproductsHandler = defineHandler({
  param: v.object({ packageName: v.string() }),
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
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      startIndex: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      token: v.string(),
    }),
  ),
  response: InappproductsListResponseSchema,
})

export const postAndroidpublisherV3ApplicationsPackageNameInappproductsHandler = defineHandler({
  param: v.object({ packageName: v.string() }),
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
      autoConvertMissingPrices: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: InAppProductSchema,
  response: InAppProductSchema,
})

export const getAndroidpublisherV3ApplicationsPackageNameInappproductsSkuHandler = defineHandler({
  param: v.object({ packageName: v.string(), sku: v.string() }),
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
  response: InAppProductSchema,
})

export const putAndroidpublisherV3ApplicationsPackageNameInappproductsSkuHandler = defineHandler({
  param: v.object({ packageName: v.string(), sku: v.string() }),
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
      allowMissing: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      autoConvertMissingPrices: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: InAppProductSchema,
  response: InAppProductSchema,
})

export const deleteAndroidpublisherV3ApplicationsPackageNameInappproductsSkuHandler = defineHandler(
  {
    param: v.object({ packageName: v.string(), sku: v.string() }),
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
  },
)

export const patchAndroidpublisherV3ApplicationsPackageNameInappproductsSkuHandler = defineHandler({
  param: v.object({ packageName: v.string(), sku: v.string() }),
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
      autoConvertMissingPrices: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: InAppProductSchema,
  response: InAppProductSchema,
})

export const postAndroidpublisherV3ApplicationsPackageNameOrdersOrderIdRefundHandler =
  defineHandler({
    param: v.object({ packageName: v.string(), orderId: v.string() }),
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
        revoke: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
  })

export const postAndroidpublisherV3ApplicationsPackageNamePricingConvertRegionPricesHandler =
  defineHandler({
    param: v.object({ packageName: v.string() }),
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
    json: ConvertRegionPricesRequestSchema,
    response: ConvertRegionPricesResponseSchema,
  })

export const getAndroidpublisherV3ApplicationsPackageNamePurchasesProductsProductIdTokensTokenHandler =
  defineHandler({
    param: v.object({ packageName: v.string(), productId: v.string(), token: v.string() }),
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
    response: ProductPurchaseSchema,
  })

export const postAndroidpublisherV3ApplicationsPackageNamePurchasesProductsProductIdTokensTokenAcknowledgeHandler =
  defineHandler({
    param: v.object({ packageName: v.string(), productId: v.string(), token: v.string() }),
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
    json: ProductPurchasesAcknowledgeRequestSchema,
  })

export const postAndroidpublisherV3ApplicationsPackageNamePurchasesProductsProductIdTokensTokenConsumeHandler =
  defineHandler({
    param: v.object({ packageName: v.string(), productId: v.string(), token: v.string() }),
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
  })

export const getAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenHandler =
  defineHandler({
    param: v.object({ packageName: v.string(), subscriptionId: v.string(), token: v.string() }),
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
    response: SubscriptionPurchaseSchema,
  })

export const postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenAcknowledgeHandler =
  defineHandler({
    param: v.object({ packageName: v.string(), subscriptionId: v.string(), token: v.string() }),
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
    json: SubscriptionPurchasesAcknowledgeRequestSchema,
  })

export const postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenCancelHandler =
  defineHandler({
    param: v.object({ packageName: v.string(), subscriptionId: v.string(), token: v.string() }),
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
  })

export const postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenDeferHandler =
  defineHandler({
    param: v.object({ packageName: v.string(), subscriptionId: v.string(), token: v.string() }),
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
    json: SubscriptionPurchasesDeferRequestSchema,
    response: SubscriptionPurchasesDeferResponseSchema,
  })

export const postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenRefundHandler =
  defineHandler({
    param: v.object({ packageName: v.string(), subscriptionId: v.string(), token: v.string() }),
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
  })

export const postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenRevokeHandler =
  defineHandler({
    param: v.object({ packageName: v.string(), subscriptionId: v.string(), token: v.string() }),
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
  })

export const getAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsv2TokensTokenHandler =
  defineHandler({
    param: v.object({ packageName: v.string(), token: v.string() }),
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
    response: SubscriptionPurchaseV2Schema,
  })

export const getAndroidpublisherV3ApplicationsPackageNamePurchasesVoidedpurchasesHandler =
  defineHandler({
    param: v.object({ packageName: v.string() }),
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
        endTime: v.string(),
        maxResults: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        startIndex: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        startTime: v.string(),
        token: v.string(),
        type: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    response: VoidedPurchasesListResponseSchema,
  })

export const getAndroidpublisherV3ApplicationsPackageNameReviewsHandler = defineHandler({
  param: v.object({ packageName: v.string() }),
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
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      startIndex: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      token: v.string(),
      translationLanguage: v.string(),
    }),
  ),
  response: ReviewsListResponseSchema,
})

export const getAndroidpublisherV3ApplicationsPackageNameReviewsReviewIdHandler = defineHandler({
  param: v.object({ packageName: v.string(), reviewId: v.string() }),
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
      translationLanguage: v.string(),
    }),
  ),
  response: ReviewSchema,
})

export const postAndroidpublisherV3ApplicationsPackageNameReviewsReviewIdReplyHandler =
  defineHandler({
    param: v.object({ packageName: v.string(), reviewId: v.string() }),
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
    json: ReviewsReplyRequestSchema,
    response: ReviewsReplyResponseSchema,
  })

export const getAndroidpublisherV3ApplicationsPackageNameSubscriptionsHandler = defineHandler({
  param: v.object({ packageName: v.string() }),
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
      showArchived: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: ListSubscriptionsResponseSchema,
})

export const postAndroidpublisherV3ApplicationsPackageNameSubscriptionsHandler = defineHandler({
  param: v.object({ packageName: v.string() }),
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
      productId: v.string(),
      'regionsVersion.version': v.string(),
    }),
  ),
  json: SubscriptionSchema,
  response: SubscriptionSchema,
})

export const getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdHandler =
  defineHandler({
    param: v.object({ packageName: v.string(), productId: v.string() }),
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
    response: SubscriptionSchema,
  })

export const deleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdHandler =
  defineHandler({
    param: v.object({ packageName: v.string(), productId: v.string() }),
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
  })

export const patchAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdHandler =
  defineHandler({
    param: v.object({ packageName: v.string(), productId: v.string() }),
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
        'regionsVersion.version': v.string(),
        updateMask: v.string(),
      }),
    ),
    json: SubscriptionSchema,
    response: SubscriptionSchema,
  })

export const deleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdHandler =
  defineHandler({
    param: v.object({ packageName: v.string(), productId: v.string(), basePlanId: v.string() }),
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
  })

export const getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersHandler =
  defineHandler({
    param: v.object({ packageName: v.string(), productId: v.string(), basePlanId: v.string() }),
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
    response: ListSubscriptionOffersResponseSchema,
  })

export const postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersHandler =
  defineHandler({
    param: v.object({ packageName: v.string(), productId: v.string(), basePlanId: v.string() }),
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
        offerId: v.string(),
        'regionsVersion.version': v.string(),
      }),
    ),
    json: SubscriptionOfferSchema,
    response: SubscriptionOfferSchema,
  })

export const getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdHandler =
  defineHandler({
    param: v.object({
      packageName: v.string(),
      productId: v.string(),
      basePlanId: v.string(),
      offerId: v.string(),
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
    response: SubscriptionOfferSchema,
  })

export const deleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdHandler =
  defineHandler({
    param: v.object({
      packageName: v.string(),
      productId: v.string(),
      basePlanId: v.string(),
      offerId: v.string(),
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
  })

export const patchAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdHandler =
  defineHandler({
    param: v.object({
      packageName: v.string(),
      productId: v.string(),
      basePlanId: v.string(),
      offerId: v.string(),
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
        'regionsVersion.version': v.string(),
        updateMask: v.string(),
      }),
    ),
    json: SubscriptionOfferSchema,
    response: SubscriptionOfferSchema,
  })

export const postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdActivateHandler =
  defineHandler({
    param: v.object({
      packageName: v.string(),
      productId: v.string(),
      basePlanId: v.string(),
      offerId: v.string(),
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
    json: ActivateSubscriptionOfferRequestSchema,
    response: SubscriptionOfferSchema,
  })

export const postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdDeactivateHandler =
  defineHandler({
    param: v.object({
      packageName: v.string(),
      productId: v.string(),
      basePlanId: v.string(),
      offerId: v.string(),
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
    json: DeactivateSubscriptionOfferRequestSchema,
    response: SubscriptionOfferSchema,
  })

export const postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdActivateHandler =
  defineHandler({
    param: v.object({ packageName: v.string(), productId: v.string(), basePlanId: v.string() }),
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
    json: ActivateBasePlanRequestSchema,
    response: SubscriptionSchema,
  })

export const postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdDeactivateHandler =
  defineHandler({
    param: v.object({ packageName: v.string(), productId: v.string(), basePlanId: v.string() }),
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
    json: DeactivateBasePlanRequestSchema,
    response: SubscriptionSchema,
  })

export const postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdMigratePricesHandler =
  defineHandler({
    param: v.object({ packageName: v.string(), productId: v.string(), basePlanId: v.string() }),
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
    json: MigrateBasePlanPricesRequestSchema,
    response: MigrateBasePlanPricesResponseSchema,
  })

export const postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdArchiveHandler =
  defineHandler({
    param: v.object({ packageName: v.string(), productId: v.string() }),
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
    json: ArchiveSubscriptionRequestSchema,
    response: SubscriptionSchema,
  })

export const getAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsHandler =
  defineHandler({
    param: v.object({ packageName: v.string(), versionCode: v.string() }),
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
    response: SystemApksListResponseSchema,
  })

export const postAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsHandler =
  defineHandler({
    param: v.object({ packageName: v.string(), versionCode: v.string() }),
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
    json: VariantSchema,
    response: VariantSchema,
  })

export const getAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsVariantIdHandler =
  defineHandler({
    param: v.object({
      packageName: v.string(),
      versionCode: v.string(),
      variantId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
    response: VariantSchema,
  })

export const getAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsVariantIdDownloadHandler =
  defineHandler({
    param: v.object({
      packageName: v.string(),
      versionCode: v.string(),
      variantId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
  })

export const getAndroidpublisherV3NameHandler = defineHandler({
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
  response: ExternalTransactionSchema,
})

export const deleteAndroidpublisherV3NameHandler = defineHandler({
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
})

export const patchAndroidpublisherV3NameHandler = defineHandler({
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
      updateMask: v.string(),
    }),
  ),
  json: UserSchema,
  response: UserSchema,
})

export const postAndroidpublisherV3NameRefundHandler = defineHandler({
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
  json: RefundExternalTransactionRequestSchema,
  response: ExternalTransactionSchema,
})

export const postAndroidpublisherV3ParentExternalTransactionsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
      externalTransactionId: v.string(),
    }),
  ),
  json: ExternalTransactionSchema,
  response: ExternalTransactionSchema,
})

export const postAndroidpublisherV3ParentGrantsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
  json: GrantSchema,
  response: GrantSchema,
})

export const getAndroidpublisherV3ParentUsersHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
  response: ListUsersResponseSchema,
})

export const postAndroidpublisherV3ParentUsersHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
