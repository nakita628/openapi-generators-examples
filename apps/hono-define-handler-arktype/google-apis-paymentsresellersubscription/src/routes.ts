import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const GoogleCloudPaymentsResellerSubscriptionV1AmountSchema = type({
  'amountMicros?': type('string').describe(
    'Required. Amount in micros (1_000_000 micros = 1 currency unit)',
  ),
  'currencyCode?': type('string').describe(
    'Required. Currency codes in accordance with [ISO-4217 Currency Codes] (https://en.wikipedia.org/wiki/ISO_4217). For example, USD.',
  ),
}).describe('Describes the amount unit including the currency code.')

export type GoogleCloudPaymentsResellerSubscriptionV1Amount =
  typeof GoogleCloudPaymentsResellerSubscriptionV1AmountSchema.infer

export const GoogleCloudPaymentsResellerSubscriptionV1CancelSubscriptionRequestSchema = type({
  'cancelImmediately?': type('boolean').describe(
    'Optional. If true, Google will cancel the subscription immediately, and may or may not (based on the contract) issue a prorated refund for the remainder of the billing cycle. Otherwise, Google defers the cancelation at renewal_time, and will not issue a refund.',
  ),
  'cancellationReason?': type(
    "'CANCELLATION_REASON_UNSPECIFIED' | 'CANCELLATION_REASON_FRAUD' | 'CANCELLATION_REASON_REMORSE' | 'CANCELLATION_REASON_ACCIDENTAL_PURCHASE' | 'CANCELLATION_REASON_PAST_DUE' | 'CANCELLATION_REASON_ACCOUNT_CLOSED' | 'CANCELLATION_REASON_UPGRADE_DOWNGRADE' | 'CANCELLATION_REASON_USER_DELINQUENCY' | 'CANCELLATION_REASON_SYSTEM_ERROR' | 'CANCELLATION_REASON_OTHER'",
  ).describe('Specifies the reason for the cancellation.'),
})

export type GoogleCloudPaymentsResellerSubscriptionV1CancelSubscriptionRequest =
  typeof GoogleCloudPaymentsResellerSubscriptionV1CancelSubscriptionRequestSchema.infer

export const GoogleCloudPaymentsResellerSubscriptionV1SubscriptionCancellationDetailsSchema = type({
  'reason?': type(
    "'CANCELLATION_REASON_UNSPECIFIED' | 'CANCELLATION_REASON_FRAUD' | 'CANCELLATION_REASON_REMORSE' | 'CANCELLATION_REASON_ACCIDENTAL_PURCHASE' | 'CANCELLATION_REASON_PAST_DUE' | 'CANCELLATION_REASON_ACCOUNT_CLOSED' | 'CANCELLATION_REASON_UPGRADE_DOWNGRADE' | 'CANCELLATION_REASON_USER_DELINQUENCY' | 'CANCELLATION_REASON_SYSTEM_ERROR' | 'CANCELLATION_REASON_OTHER'",
  ).describe('The reason of the cancellation.'),
}).describe('Describes the details of a cancelled or cancelling subscription.')

export type GoogleCloudPaymentsResellerSubscriptionV1SubscriptionCancellationDetails =
  typeof GoogleCloudPaymentsResellerSubscriptionV1SubscriptionCancellationDetailsSchema.infer

export const GoogleCloudPaymentsResellerSubscriptionV1DurationSchema = type({
  'count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'number of duration units to be included.',
  ),
  'unit?': type("'UNIT_UNSPECIFIED' | 'MONTH' | 'DAY'").describe('The unit used for the duration'),
}).describe('Describes the length of a period of a time.')

export type GoogleCloudPaymentsResellerSubscriptionV1Duration =
  typeof GoogleCloudPaymentsResellerSubscriptionV1DurationSchema.infer

export const GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetailsIntroductoryPricingSpecSchema =
  type({
    'discountAmount?': GoogleCloudPaymentsResellerSubscriptionV1AmountSchema.describe(
      'Output only. The discount amount. The value is positive.',
    ),
    'discountRatioMicros?': type('string').describe(
      'Output only. The discount percentage in micros. For example, 50,000 represents 5%.',
    ),
    'recurrenceCount?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe(
      'Output only. Output Only. The duration of an introductory offer in billing cycles.',
    ),
    'regionCode?': type('string').describe(
      'Output only. 2-letter ISO region code where the product is available in. Ex. "US".',
    ),
  }).describe('The duration of an introductory pricing promotion.')

export type GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetailsIntroductoryPricingSpec =
  typeof GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetailsIntroductoryPricingSpecSchema.infer

export const GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetailsSchema =
  type({
    'introductoryPricingSpecs?': type(
      GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetailsIntroductoryPricingSpecSchema,
    )
      .array()
      .describe('Specifies the introductory pricing periods.'),
  }).describe('The details of a introductory pricing promotion.')

export type GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetails =
  typeof GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetailsSchema.infer

export const GoogleCloudPaymentsResellerSubscriptionV1SubscriptionPromotionSpecSchema = type({
  'freeTrialDuration?': GoogleCloudPaymentsResellerSubscriptionV1DurationSchema.describe(
    'Output only. The duration of the free trial if the promotion is of type FREE_TRIAL.',
  ),
  'introductoryPricingDetails?':
    GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetailsSchema.describe(
      'Output only. The details of the introductory pricing spec if the promotion is of type INTRODUCTORY_PRICING.',
    ),
  'promotion?': type('string').describe(
    "Required. Promotion resource name that identifies a promotion. The format is 'partners/{partner_id}/promotions/{promotion_id}'.",
  ),
  'type?': type(
    "'PROMOTION_TYPE_UNSPECIFIED' | 'PROMOTION_TYPE_FREE_TRIAL' | 'PROMOTION_TYPE_INTRODUCTORY_PRICING'",
  ).describe('Output only. The type of the promotion for the spec.'),
}).describe('Describes the spec for one promotion.')

export type GoogleCloudPaymentsResellerSubscriptionV1SubscriptionPromotionSpec =
  typeof GoogleCloudPaymentsResellerSubscriptionV1SubscriptionPromotionSpecSchema.infer

export const GoogleCloudPaymentsResellerSubscriptionV1ServicePeriodSchema = type({
  'endTime?': type('string').describe(
    'Optional. The end time of the service period. Time is exclusive.',
  ),
  'startTime?': type('string').describe(
    'Required. The start time of the service period. Time is inclusive.',
  ),
}).describe(
  'A description of what time period or moment in time the product or service is being delivered over.',
)

export type GoogleCloudPaymentsResellerSubscriptionV1ServicePeriod =
  typeof GoogleCloudPaymentsResellerSubscriptionV1ServicePeriodSchema.infer

export const GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItemOneTimeRecurrenceDetailsSchema =
  type({
    'servicePeriod?': GoogleCloudPaymentsResellerSubscriptionV1ServicePeriodSchema.describe(
      'The service period of the ONE_TIME line item.',
    ),
  }).describe('Details for a ONE_TIME recurrence line item.')

export type GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItemOneTimeRecurrenceDetails =
  typeof GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItemOneTimeRecurrenceDetailsSchema.infer

export const GoogleCloudPaymentsResellerSubscriptionV1GoogleOnePayloadSchema = type({
  'campaigns?': type('string[]').describe('Campaign attributed to sales of this subscription.'),
  'offering?': type(
    "'OFFERING_UNSPECIFIED' | 'OFFERING_VAS_BUNDLE' | 'OFFERING_VAS_STANDALONE' | 'OFFERING_HARD_BUNDLE' | 'OFFERING_SOFT_BUNDLE'",
  ).describe('The type of offering the subscription was sold by the partner. e.g. VAS.'),
  'salesChannel?': type(
    "'CHANNEL_UNSPECIFIED' | 'CHANNEL_RETAIL' | 'CHANNEL_ONLINE_WEB' | 'CHANNEL_ONLINE_ANDROID_APP' | 'CHANNEL_ONLINE_IOS_APP'",
  ).describe('The type of sales channel through which the subscription was sold.'),
  'storeId?': type('string').describe(
    'The identifier for the partner store where the subscription was sold.',
  ),
}).describe('Payload specific to Google One products.')

export type GoogleCloudPaymentsResellerSubscriptionV1GoogleOnePayload =
  typeof GoogleCloudPaymentsResellerSubscriptionV1GoogleOnePayloadSchema.infer

export const GoogleCloudPaymentsResellerSubscriptionV1YoutubePayloadSchema = type({
  'partnerEligibilityIds?': type('string[]').describe(
    'The list of eligibility_ids which are applicable for the line item.',
  ),
}).describe('Payload specific to Youtube products.')

export type GoogleCloudPaymentsResellerSubscriptionV1YoutubePayload =
  typeof GoogleCloudPaymentsResellerSubscriptionV1YoutubePayloadSchema.infer

export const GoogleCloudPaymentsResellerSubscriptionV1ProductPayloadSchema = type({
  'googleOnePayload?': GoogleCloudPaymentsResellerSubscriptionV1GoogleOnePayloadSchema.describe(
    'Payload specific to Google One products.',
  ),
  'youtubePayload?': GoogleCloudPaymentsResellerSubscriptionV1YoutubePayloadSchema.describe(
    'Payload specific to Youtube products.',
  ),
}).describe('Specifies product specific payload.')

export type GoogleCloudPaymentsResellerSubscriptionV1ProductPayload =
  typeof GoogleCloudPaymentsResellerSubscriptionV1ProductPayloadSchema.infer

export const GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItemSchema = type({
  'amount?': GoogleCloudPaymentsResellerSubscriptionV1AmountSchema.describe(
    'Output only. The price of the product/service in this line item. The amount could be the wholesale price, or it can include a cost of sale based on the contract.',
  ),
  'description?': type('string').describe('Output only. Description of this line item.'),
  'lineItemFreeTrialEndTime?': type('string').describe(
    'Output only. The free trial end time will be populated after the line item is successfully processed. End time of the line item free trial period, in ISO 8061 format. For example, "2019-08-31T17:28:54.564Z". It will be set the same as createTime if no free trial promotion is specified.',
  ),
  'lineItemPromotionSpecs?': type(
    GoogleCloudPaymentsResellerSubscriptionV1SubscriptionPromotionSpecSchema,
  )
    .array()
    .describe(
      'Optional. The promotions applied on the line item. It can be: - a free trial promotion, which overrides the subscription-level free trial promotion. - an introductory pricing promotion. When used as input in Create or Provision API, specify its resource name only.',
    ),
  'oneTimeRecurrenceDetails?':
    GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItemOneTimeRecurrenceDetailsSchema.describe(
      'Output only. Details only set for a ONE_TIME recurrence line item.',
    ),
  'product?': type('string').describe(
    "Required. Product resource name that identifies one the line item The format is 'partners/{partner_id}/products/{product_id}'.",
  ),
  'productPayload?': GoogleCloudPaymentsResellerSubscriptionV1ProductPayloadSchema.describe(
    'Optional. Product specific payload for this line item.',
  ),
  'recurrenceType?': type(
    "'LINE_ITEM_RECURRENCE_TYPE_UNSPECIFIED' | 'LINE_ITEM_RECURRENCE_TYPE_PERIODIC' | 'LINE_ITEM_RECURRENCE_TYPE_ONE_TIME'",
  ).describe('Output only. The recurrence type of the line item.'),
  'state?': type(
    "'LINE_ITEM_STATE_UNSPECIFIED' | 'LINE_ITEM_STATE_ACTIVE' | 'LINE_ITEM_STATE_INACTIVE' | 'LINE_ITEM_STATE_NEW' | 'LINE_ITEM_STATE_ACTIVATING' | 'LINE_ITEM_STATE_DEACTIVATING' | 'LINE_ITEM_STATE_WAITING_TO_DEACTIVATE' | 'LINE_ITEM_STATE_OFF_CYCLE_CHARGING'",
  ).describe('Output only. The state of the line item.'),
}).describe('Individual line item definition of a subscription.')

export type GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItem =
  typeof GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItemSchema.infer

export const GoogleCloudPaymentsResellerSubscriptionV1LocationSchema = type({
  'postalCode?': type('string').describe('The postal code this location refers to. Ex. "94043"'),
  'regionCode?': type('string').describe(
    '2-letter ISO region code for current content region. Ex. “US” Please refers to: https://en.wikipedia.org/wiki/ISO_3166-1',
  ),
}).describe('Describes a location of an end user.')

export type GoogleCloudPaymentsResellerSubscriptionV1Location =
  typeof GoogleCloudPaymentsResellerSubscriptionV1LocationSchema.infer

export const GoogleCloudPaymentsResellerSubscriptionV1SubscriptionUpgradeDowngradeDetailsSchema =
  type({
    'billingCycleSpec?': type(
      "'BILLING_CYCLE_SPEC_UNSPECIFIED' | 'BILLING_CYCLE_SPEC_ALIGN_WITH_PREVIOUS_SUBSCRIPTION' | 'BILLING_CYCLE_SPEC_START_IMMEDIATELY'",
    ).describe(
      'Required. Specifies the billing cycle spec for the new upgraded/downgraded subscription.',
    ),
    'previousSubscriptionId?': type('string').describe(
      'Required. The previous subscription id to be replaced. This is not the full resource name, use the subscription_id segment only.',
    ),
  }).describe(
    'Details about the previous subscription that this new subscription upgrades/downgrades from.',
  )

export type GoogleCloudPaymentsResellerSubscriptionV1SubscriptionUpgradeDowngradeDetails =
  typeof GoogleCloudPaymentsResellerSubscriptionV1SubscriptionUpgradeDowngradeDetailsSchema.infer

export const GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema = type({
  'cancellationDetails?':
    GoogleCloudPaymentsResellerSubscriptionV1SubscriptionCancellationDetailsSchema.describe(
      'Output only. Describes the details of a cancelled subscription. Only applicable to subscription of state `STATE_CANCELLED`.',
    ),
  'createTime?': type('string').describe(
    'Output only. System generated timestamp when the subscription is created. UTC timezone.',
  ),
  'cycleEndTime?': type('string').describe(
    'Output only. The time at which the subscription is expected to be extended, in ISO 8061 format. UTC timezone. For example: "2019-08-31T17:28:54.564Z"',
  ),
  'endUserEntitled?': type('boolean').describe(
    'Output only. Indicates if the subscription is entitled to the end user.',
  ),
  'freeTrialEndTime?': type('string').describe(
    'Output only. End of the free trial period, in ISO 8061 format. For example, "2019-08-31T17:28:54.564Z". It will be set the same as createTime if no free trial promotion is specified.',
  ),
  'lineItems?': type(GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItemSchema)
    .array()
    .describe('Required. The line items of the subscription.'),
  'name?': type('string').describe(
    'Optional. Resource name of the subscription. It will have the format of "partners/{partner_id}/subscriptions/{subscription_id}". This is available for authorizeAddon, but otherwise is response only.',
  ),
  'partnerUserToken?': type('string').describe(
    'Required. Identifier of the end-user in partner’s system. The value is restricted to 63 ASCII characters at the maximum.',
  ),
  'processingState?': type(
    "'PROCESSING_STATE_UNSPECIFIED' | 'PROCESSING_STATE_CANCELLING' | 'PROCESSING_STATE_RECURRING'",
  ).describe(
    'Output only. Describes the processing state of the subscription. See more details at [the lifecycle of a subscription](/payments/reseller/subscription/reference/index/Receive.Notifications#payments-subscription-lifecycle).',
  ),
  'products?': type('string[]').describe(
    "Required. Deprecated: consider using `line_items` as the input. Required. Resource name that identifies the purchased products. The format will be 'partners/{partner_id}/products/{product_id}'.",
  ),
  'promotionSpecs?': type(GoogleCloudPaymentsResellerSubscriptionV1SubscriptionPromotionSpecSchema)
    .array()
    .describe(
      'Optional. Subscription-level promotions. Only free trial is supported on this level. It determines the first renewal time of the subscription to be the end of the free trial period. Specify the promotion resource name only when used as input.',
    ),
  'promotions?': type('string[]').describe(
    "Optional. Deprecated: consider using the top-level `promotion_specs` as the input. Optional. Resource name that identifies one or more promotions that can be applied on the product. A typical promotion for a subscription is Free trial. The format will be 'partners/{partner_id}/promotions/{promotion_id}'.",
  ),
  'redirectUri?': type('string').describe(
    'Output only. The place where partners should redirect the end-user to after creation. This field might also be populated when creation failed. However, Partners should always prepare a default URL to redirect the user in case this field is empty.',
  ),
  'renewalTime?': type('string').describe(
    'Output only. The time at which the subscription is expected to be renewed by Google - a new charge will be incurred and the service entitlement will be renewed. A non-immediate cancellation will take place at this time too, before which, the service entitlement for the end user will remain valid. UTC timezone in ISO 8061 format. For example: "2019-08-31T17:28:54.564Z"',
  ),
  'serviceLocation?': GoogleCloudPaymentsResellerSubscriptionV1LocationSchema.describe(
    'Required. The location that the service is provided as indicated by the partner.',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'STATE_CREATED' | 'STATE_ACTIVE' | 'STATE_CANCELLED' | 'STATE_IN_GRACE_PERIOD' | 'STATE_CANCEL_AT_END_OF_CYCLE' | 'STATE_SUSPENDED'",
  ).describe(
    'Output only. Describes the state of the subscription. See more details at [the lifecycle of a subscription](/payments/reseller/subscription/reference/index/Receive.Notifications#payments-subscription-lifecycle).',
  ),
  'updateTime?': type('string').describe(
    'Output only. System generated timestamp when the subscription is most recently updated. UTC timezone.',
  ),
  'upgradeDowngradeDetails?':
    GoogleCloudPaymentsResellerSubscriptionV1SubscriptionUpgradeDowngradeDetailsSchema.describe(
      'Optional. Details about the previous subscription that this new subscription upgrades/downgrades from. Only populated if this subscription is an upgrade/downgrade from another subscription.',
    ),
}).describe('A Subscription resource managed by 3P Partners.')

export type GoogleCloudPaymentsResellerSubscriptionV1Subscription =
  typeof GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema.infer

export const GoogleCloudPaymentsResellerSubscriptionV1CancelSubscriptionResponseSchema = type({
  'subscription?': GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema.describe(
    'The cancelled subscription resource.',
  ),
})

export type GoogleCloudPaymentsResellerSubscriptionV1CancelSubscriptionResponse =
  typeof GoogleCloudPaymentsResellerSubscriptionV1CancelSubscriptionResponseSchema.infer

export const GoogleCloudPaymentsResellerSubscriptionV1EntitleSubscriptionRequestSchema = type(
  {},
).describe(
  'Partner request for entitling the previously provisioned subscription to an end user. The end user identity is inferred from the request OAuth context.',
)

export type GoogleCloudPaymentsResellerSubscriptionV1EntitleSubscriptionRequest =
  typeof GoogleCloudPaymentsResellerSubscriptionV1EntitleSubscriptionRequestSchema.infer

export const GoogleCloudPaymentsResellerSubscriptionV1EntitleSubscriptionResponseSchema = type({
  'subscription?': GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema.describe(
    'The subscription that has user linked to it.',
  ),
})

export type GoogleCloudPaymentsResellerSubscriptionV1EntitleSubscriptionResponse =
  typeof GoogleCloudPaymentsResellerSubscriptionV1EntitleSubscriptionResponseSchema.infer

export const GoogleCloudPaymentsResellerSubscriptionV1ExtensionSchema = type({
  'duration?': GoogleCloudPaymentsResellerSubscriptionV1DurationSchema.describe(
    'Specifies the period of access the subscription should grant.',
  ),
  'partnerUserToken?': type('string').describe(
    'Required. Identifier of the end-user in partner’s system.',
  ),
}).describe('Describes the details of an extension request.')

export type GoogleCloudPaymentsResellerSubscriptionV1Extension =
  typeof GoogleCloudPaymentsResellerSubscriptionV1ExtensionSchema.infer

export const GoogleCloudPaymentsResellerSubscriptionV1ExtendSubscriptionRequestSchema = type({
  'extension?': GoogleCloudPaymentsResellerSubscriptionV1ExtensionSchema.describe(
    'Required. Specifies details of the extension. Currently, the duration of the extension must be exactly one billing cycle of the original subscription.',
  ),
  'requestId?': type('string').describe(
    'Required. Restricted to 36 ASCII characters. A random UUID is recommended. The idempotency key for the request. The ID generation logic is controlled by the partner. request_id should be the same as on retries of the same request. A different request_id must be used for a extension of a different cycle. A random UUID is recommended.',
  ),
}).describe(
  'Request message for extending a Subscription resource. A new recurrence will be made based on the subscription schedule defined by the original product.',
)

export type GoogleCloudPaymentsResellerSubscriptionV1ExtendSubscriptionRequest =
  typeof GoogleCloudPaymentsResellerSubscriptionV1ExtendSubscriptionRequestSchema.infer

export const GoogleCloudPaymentsResellerSubscriptionV1ExtendSubscriptionResponseSchema = type({
  'cycleEndTime?': type('string').describe(
    'The time at which the subscription is expected to be extended, in ISO 8061 format. UTC timezone. Example, "cycleEndTime":"2019-08-31T17:28:54.564Z"',
  ),
  'freeTrialEndTime?': type('string').describe(
    'End of the free trial period, in ISO 8061 format. UTC timezone. Example, "freeTrialEndTime":"2019-08-31T17:28:54.564Z" This time will be set the same as initial subscription creation time if no free trial period is offered to the partner.',
  ),
  'renewalTime?': type('string').describe(
    'Output only. The time at which the subscription is expected to be renewed by Google - a new charge will be incurred and the service entitlement will be renewed. A non-immediate cancellation will take place at this time too, before which, the service entitlement for the end user will remain valid. UTC timezone in ISO 8061 format. For example: "2019-08-31T17:28:54.564Z"',
  ),
})

export type GoogleCloudPaymentsResellerSubscriptionV1ExtendSubscriptionResponse =
  typeof GoogleCloudPaymentsResellerSubscriptionV1ExtendSubscriptionResponseSchema.infer

export const GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsRequestSchema = type({
  'filter?': type('string').describe(
    'Optional. Specifies the filters for the promotion results. The syntax is defined in https://google.aip.dev/160 with the following caveats: - Only the following features are supported: - Logical operator `AND` - Comparison operator `=` (no wildcards `*`) - Traversal operator `.` - Has operator `:` (no wildcards `*`) - Only the following fields are supported: - `applicableProducts` - `regionCodes` - `youtubePayload.partnerEligibilityId` - `youtubePayload.postalCode` - Unless explicitly mentioned above, other features are not supported. Example: `applicableProducts:partners/partner1/products/product1 AND regionCodes:US AND youtubePayload.postalCode=94043 AND youtubePayload.partnerEligibilityId=eligibility-id`',
  ),
  'pageSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. The maximum number of promotions to return. The service may return fewer than this value. If unspecified, at most 50 products will be returned. The maximum value is 1000; values above 1000 will be coerced to 1000.',
  ),
  'pageToken?': type('string').describe(
    'Optional. A page token, received from a previous `ListPromotions` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `ListPromotions` must match the call that provided the page token.',
  ),
})

export type GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsRequest =
  typeof GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsRequestSchema.infer

export const GoogleTypeLocalizedTextSchema = type({
  'languageCode?': type('string').describe(
    'The text\'s BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
  ),
  'text?': type('string').describe(
    "Localized string in the language corresponding to `language_code' below.",
  ),
}).describe('Localized variant of a text in a particular language.')

export type GoogleTypeLocalizedText = typeof GoogleTypeLocalizedTextSchema.infer

export const GoogleCloudPaymentsResellerSubscriptionV1PromotionSchema = type({
  'applicableProducts?': type('string[]').describe(
    'Output only. The product ids this promotion can be applied to.',
  ),
  'endTime?': type('string').describe(
    'Optional. Specifies the end time (exclusive) of the period that the promotion is available in. If unset, the promotion is available indefinitely.',
  ),
  'freeTrialDuration?': GoogleCloudPaymentsResellerSubscriptionV1DurationSchema.describe(
    'Optional. Specifies the duration of the free trial of the subscription when promotion_type is PROMOTION_TYPE_FREE_TRIAL',
  ),
  'introductoryPricingDetails?':
    GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetailsSchema.describe(
      'Optional. Specifies the introductory pricing details when the promotion_type is PROMOTION_TYPE_INTRODUCTORY_PRICING.',
    ),
  'name?': type('string').describe(
    'Output only. Response only. Resource name of the subscription promotion. It will have the format of "partners/{partner_id}/promotion/{promotion_id}"',
  ),
  'promotionType?': type(
    "'PROMOTION_TYPE_UNSPECIFIED' | 'PROMOTION_TYPE_FREE_TRIAL' | 'PROMOTION_TYPE_INTRODUCTORY_PRICING'",
  ).describe('Output only. Output Only. Specifies the type of the promotion.'),
  'regionCodes?': type('string[]').describe(
    'Output only. 2-letter ISO region code where the promotion is available in. Ex. "US" Please refers to: https://en.wikipedia.org/wiki/ISO_3166-1',
  ),
  'startTime?': type('string').describe(
    'Optional. Specifies the start time (inclusive) of the period that the promotion is available in.',
  ),
  'titles?': type(GoogleTypeLocalizedTextSchema)
    .array()
    .describe('Output only. Localized human readable name of the promotion.'),
}).describe('A Promotion resource that defines a promotion for a subscription that can be resold.')

export type GoogleCloudPaymentsResellerSubscriptionV1Promotion =
  typeof GoogleCloudPaymentsResellerSubscriptionV1PromotionSchema.infer

export const GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is empty, there are no subsequent pages.',
  ),
  'promotions?': type(GoogleCloudPaymentsResellerSubscriptionV1PromotionSchema)
    .array()
    .describe('The promotions for the current user.'),
}).describe('Response containing the found promotions for the current user.')

export type GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsResponse =
  typeof GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsResponseSchema.infer

export const GoogleCloudPaymentsResellerSubscriptionV1ProductPriceConfigSchema = type({
  'amount?': GoogleCloudPaymentsResellerSubscriptionV1AmountSchema.describe(
    'Output only. The price in the region.',
  ),
  'regionCode?': type('string').describe(
    'Output only. 2-letter ISO region code where the product is available in. Ex. "US".',
  ),
}).describe('Configs the prices in an available region.')

export type GoogleCloudPaymentsResellerSubscriptionV1ProductPriceConfig =
  typeof GoogleCloudPaymentsResellerSubscriptionV1ProductPriceConfigSchema.infer

export const GoogleCloudPaymentsResellerSubscriptionV1ProductSchema = type({
  'name?': type('string').describe(
    'Output only. Response only. Resource name of the product. It will have the format of "partners/{partner_id}/products/{product_id}"',
  ),
  'priceConfigs?': type(GoogleCloudPaymentsResellerSubscriptionV1ProductPriceConfigSchema)
    .array()
    .describe('Output only. Price configs for the product in the available regions.'),
  'regionCodes?': type('string[]').describe(
    'Output only. 2-letter ISO region code where the product is available in. Ex. "US" Please refers to: https://en.wikipedia.org/wiki/ISO_3166-1',
  ),
  'subscriptionBillingCycleDuration?':
    GoogleCloudPaymentsResellerSubscriptionV1DurationSchema.describe(
      'Output only. Specifies the length of the billing cycle of the subscription.',
    ),
  'titles?': type(GoogleTypeLocalizedTextSchema)
    .array()
    .describe('Output only. Localized human readable name of the product.'),
}).describe('A Product resource that defines a subscription service that can be resold.')

export type GoogleCloudPaymentsResellerSubscriptionV1Product =
  typeof GoogleCloudPaymentsResellerSubscriptionV1ProductSchema.infer

export const GoogleCloudPaymentsResellerSubscriptionV1ListProductsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is empty, there are no subsequent pages.',
  ),
  'products?': type(GoogleCloudPaymentsResellerSubscriptionV1ProductSchema)
    .array()
    .describe('The products for the specified partner.'),
})

export type GoogleCloudPaymentsResellerSubscriptionV1ListProductsResponse =
  typeof GoogleCloudPaymentsResellerSubscriptionV1ListProductsResponseSchema.infer

export const GoogleCloudPaymentsResellerSubscriptionV1ListPromotionsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is empty, there are no subsequent pages.',
  ),
  'promotions?': type(GoogleCloudPaymentsResellerSubscriptionV1PromotionSchema)
    .array()
    .describe('The promotions for the specified partner.'),
})

export type GoogleCloudPaymentsResellerSubscriptionV1ListPromotionsResponse =
  typeof GoogleCloudPaymentsResellerSubscriptionV1ListPromotionsResponseSchema.infer

export const GoogleCloudPaymentsResellerSubscriptionV1UndoCancelSubscriptionRequestSchema = type(
  {},
).describe('Request to revoke a cancellation request.')

export type GoogleCloudPaymentsResellerSubscriptionV1UndoCancelSubscriptionRequest =
  typeof GoogleCloudPaymentsResellerSubscriptionV1UndoCancelSubscriptionRequestSchema.infer

export const GoogleCloudPaymentsResellerSubscriptionV1UndoCancelSubscriptionResponseSchema = type({
  'subscription?': GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema.describe(
    'The updated subscription resource.',
  ),
}).describe('Response that contains the updated subscription resource.')

export type GoogleCloudPaymentsResellerSubscriptionV1UndoCancelSubscriptionResponse =
  typeof GoogleCloudPaymentsResellerSubscriptionV1UndoCancelSubscriptionResponseSchema.infer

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

export const getV1NameHandler = defineHandler({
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
  response: {
    '~standard': GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema['~standard'],
  },
})

export const postV1NameCancelHandler = defineHandler({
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
  json: {
    '~standard':
      GoogleCloudPaymentsResellerSubscriptionV1CancelSubscriptionRequestSchema['~standard'],
  },
  response: {
    '~standard':
      GoogleCloudPaymentsResellerSubscriptionV1CancelSubscriptionResponseSchema['~standard'],
  },
})

export const postV1NameEntitleHandler = defineHandler({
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
  json: {
    '~standard':
      GoogleCloudPaymentsResellerSubscriptionV1EntitleSubscriptionRequestSchema['~standard'],
  },
  response: {
    '~standard':
      GoogleCloudPaymentsResellerSubscriptionV1EntitleSubscriptionResponseSchema['~standard'],
  },
})

export const postV1NameExtendHandler = defineHandler({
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
  json: {
    '~standard':
      GoogleCloudPaymentsResellerSubscriptionV1ExtendSubscriptionRequestSchema['~standard'],
  },
  response: {
    '~standard':
      GoogleCloudPaymentsResellerSubscriptionV1ExtendSubscriptionResponseSchema['~standard'],
  },
})

export const postV1NameUndoCancelHandler = defineHandler({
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
  json: {
    '~standard':
      GoogleCloudPaymentsResellerSubscriptionV1UndoCancelSubscriptionRequestSchema['~standard'],
  },
  response: {
    '~standard':
      GoogleCloudPaymentsResellerSubscriptionV1UndoCancelSubscriptionResponseSchema['~standard'],
  },
})

export const getV1ParentProductsHandler = defineHandler({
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
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudPaymentsResellerSubscriptionV1ListProductsResponseSchema['~standard'],
  },
})

export const getV1ParentPromotionsHandler = defineHandler({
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
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudPaymentsResellerSubscriptionV1ListPromotionsResponseSchema['~standard'],
  },
})

export const postV1ParentPromotionsFindEligibleHandler = defineHandler({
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
  json: {
    '~standard':
      GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsRequestSchema['~standard'],
  },
  response: {
    '~standard':
      GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsResponseSchema['~standard'],
  },
})

export const postV1ParentSubscriptionsHandler = defineHandler({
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
      'subscriptionId?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema['~standard'] },
  response: {
    '~standard': GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema['~standard'],
  },
})

export const postV1ParentSubscriptionsProvisionHandler = defineHandler({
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
      'subscriptionId?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema['~standard'] },
  response: {
    '~standard': GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema['~standard'],
  },
})
