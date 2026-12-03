import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const GoogleCloudPaymentsResellerSubscriptionV1AmountSchema = v.pipe(
  v.partial(
    v.object({
      amountMicros: v.pipe(
        v.string(),
        v.description('Required. Amount in micros (1_000_000 micros = 1 currency unit)'),
      ),
      currencyCode: v.pipe(
        v.string(),
        v.description(
          'Required. Currency codes in accordance with [ISO-4217 Currency Codes] (https://en.wikipedia.org/wiki/ISO_4217). For example, USD.',
        ),
      ),
    }),
  ),
  v.description('Describes the amount unit including the currency code.'),
)

export type GoogleCloudPaymentsResellerSubscriptionV1Amount = v.InferOutput<
  typeof GoogleCloudPaymentsResellerSubscriptionV1AmountSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1CancelSubscriptionRequestSchema = v.partial(
  v.object({
    cancelImmediately: v.pipe(
      v.boolean(),
      v.description(
        'Optional. If true, Google will cancel the subscription immediately, and may or may not (based on the contract) issue a prorated refund for the remainder of the billing cycle. Otherwise, Google defers the cancelation at renewal_time, and will not issue a refund.',
      ),
    ),
    cancellationReason: v.pipe(
      v.picklist([
        'CANCELLATION_REASON_UNSPECIFIED',
        'CANCELLATION_REASON_FRAUD',
        'CANCELLATION_REASON_REMORSE',
        'CANCELLATION_REASON_ACCIDENTAL_PURCHASE',
        'CANCELLATION_REASON_PAST_DUE',
        'CANCELLATION_REASON_ACCOUNT_CLOSED',
        'CANCELLATION_REASON_UPGRADE_DOWNGRADE',
        'CANCELLATION_REASON_USER_DELINQUENCY',
        'CANCELLATION_REASON_SYSTEM_ERROR',
        'CANCELLATION_REASON_OTHER',
      ]),
      v.description('Specifies the reason for the cancellation.'),
    ),
  }),
)

export type GoogleCloudPaymentsResellerSubscriptionV1CancelSubscriptionRequest = v.InferOutput<
  typeof GoogleCloudPaymentsResellerSubscriptionV1CancelSubscriptionRequestSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1SubscriptionCancellationDetailsSchema =
  v.pipe(
    v.partial(
      v.object({
        reason: v.pipe(
          v.picklist([
            'CANCELLATION_REASON_UNSPECIFIED',
            'CANCELLATION_REASON_FRAUD',
            'CANCELLATION_REASON_REMORSE',
            'CANCELLATION_REASON_ACCIDENTAL_PURCHASE',
            'CANCELLATION_REASON_PAST_DUE',
            'CANCELLATION_REASON_ACCOUNT_CLOSED',
            'CANCELLATION_REASON_UPGRADE_DOWNGRADE',
            'CANCELLATION_REASON_USER_DELINQUENCY',
            'CANCELLATION_REASON_SYSTEM_ERROR',
            'CANCELLATION_REASON_OTHER',
          ]),
          v.description('The reason of the cancellation.'),
        ),
      }),
    ),
    v.description('Describes the details of a cancelled or cancelling subscription.'),
  )

export type GoogleCloudPaymentsResellerSubscriptionV1SubscriptionCancellationDetails =
  v.InferOutput<
    typeof GoogleCloudPaymentsResellerSubscriptionV1SubscriptionCancellationDetailsSchema
  >

export const GoogleCloudPaymentsResellerSubscriptionV1DurationSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('number of duration units to be included.'),
      ),
      unit: v.pipe(
        v.picklist(['UNIT_UNSPECIFIED', 'MONTH', 'DAY']),
        v.description('The unit used for the duration'),
      ),
    }),
  ),
  v.description('Describes the length of a period of a time.'),
)

export type GoogleCloudPaymentsResellerSubscriptionV1Duration = v.InferOutput<
  typeof GoogleCloudPaymentsResellerSubscriptionV1DurationSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetailsIntroductoryPricingSpecSchema =
  v.pipe(
    v.partial(
      v.object({
        discountAmount: v.pipe(
          GoogleCloudPaymentsResellerSubscriptionV1AmountSchema,
          v.description('Output only. The discount amount. The value is positive.'),
          v.metadata({ readOnly: true }),
        ),
        discountRatioMicros: v.pipe(
          v.string(),
          v.description(
            'Output only. The discount percentage in micros. For example, 50,000 represents 5%.',
          ),
          v.metadata({ readOnly: true }),
        ),
        recurrenceCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Output only. Output Only. The duration of an introductory offer in billing cycles.',
          ),
          v.metadata({ readOnly: true }),
        ),
        regionCode: v.pipe(
          v.string(),
          v.description(
            'Output only. 2-letter ISO region code where the product is available in. Ex. "US".',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('The duration of an introductory pricing promotion.'),
  )

export type GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetailsIntroductoryPricingSpec =
  v.InferOutput<
    typeof GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetailsIntroductoryPricingSpecSchema
  >

export const GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetailsSchema =
  v.pipe(
    v.partial(
      v.object({
        introductoryPricingSpecs: v.pipe(
          v.array(
            GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetailsIntroductoryPricingSpecSchema,
          ),
          v.description('Specifies the introductory pricing periods.'),
        ),
      }),
    ),
    v.description('The details of a introductory pricing promotion.'),
  )

export type GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetails =
  v.InferOutput<
    typeof GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetailsSchema
  >

export const GoogleCloudPaymentsResellerSubscriptionV1SubscriptionPromotionSpecSchema = v.pipe(
  v.partial(
    v.object({
      freeTrialDuration: v.pipe(
        GoogleCloudPaymentsResellerSubscriptionV1DurationSchema,
        v.description(
          'Output only. The duration of the free trial if the promotion is of type FREE_TRIAL.',
        ),
        v.metadata({ readOnly: true }),
      ),
      introductoryPricingDetails: v.pipe(
        GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetailsSchema,
        v.description(
          'Output only. The details of the introductory pricing spec if the promotion is of type INTRODUCTORY_PRICING.',
        ),
        v.metadata({ readOnly: true }),
      ),
      promotion: v.pipe(
        v.string(),
        v.description(
          "Required. Promotion resource name that identifies a promotion. The format is 'partners/{partner_id}/promotions/{promotion_id}'.",
        ),
      ),
      type: v.pipe(
        v.picklist([
          'PROMOTION_TYPE_UNSPECIFIED',
          'PROMOTION_TYPE_FREE_TRIAL',
          'PROMOTION_TYPE_INTRODUCTORY_PRICING',
        ]),
        v.description('Output only. The type of the promotion for the spec.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Describes the spec for one promotion.'),
)

export type GoogleCloudPaymentsResellerSubscriptionV1SubscriptionPromotionSpec = v.InferOutput<
  typeof GoogleCloudPaymentsResellerSubscriptionV1SubscriptionPromotionSpecSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1ServicePeriodSchema = v.pipe(
  v.partial(
    v.object({
      endTime: v.pipe(
        v.string(),
        v.description('Optional. The end time of the service period. Time is exclusive.'),
      ),
      startTime: v.pipe(
        v.string(),
        v.description('Required. The start time of the service period. Time is inclusive.'),
      ),
    }),
  ),
  v.description(
    'A description of what time period or moment in time the product or service is being delivered over.',
  ),
)

export type GoogleCloudPaymentsResellerSubscriptionV1ServicePeriod = v.InferOutput<
  typeof GoogleCloudPaymentsResellerSubscriptionV1ServicePeriodSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItemOneTimeRecurrenceDetailsSchema =
  v.pipe(
    v.partial(
      v.object({
        servicePeriod: v.pipe(
          GoogleCloudPaymentsResellerSubscriptionV1ServicePeriodSchema,
          v.description('The service period of the ONE_TIME line item.'),
        ),
      }),
    ),
    v.description('Details for a ONE_TIME recurrence line item.'),
  )

export type GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItemOneTimeRecurrenceDetails =
  v.InferOutput<
    typeof GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItemOneTimeRecurrenceDetailsSchema
  >

export const GoogleCloudPaymentsResellerSubscriptionV1GoogleOnePayloadSchema = v.pipe(
  v.partial(
    v.object({
      campaigns: v.pipe(
        v.array(v.string()),
        v.description('Campaign attributed to sales of this subscription.'),
      ),
      offering: v.pipe(
        v.picklist([
          'OFFERING_UNSPECIFIED',
          'OFFERING_VAS_BUNDLE',
          'OFFERING_VAS_STANDALONE',
          'OFFERING_HARD_BUNDLE',
          'OFFERING_SOFT_BUNDLE',
        ]),
        v.description('The type of offering the subscription was sold by the partner. e.g. VAS.'),
      ),
      salesChannel: v.pipe(
        v.picklist([
          'CHANNEL_UNSPECIFIED',
          'CHANNEL_RETAIL',
          'CHANNEL_ONLINE_WEB',
          'CHANNEL_ONLINE_ANDROID_APP',
          'CHANNEL_ONLINE_IOS_APP',
        ]),
        v.description('The type of sales channel through which the subscription was sold.'),
      ),
      storeId: v.pipe(
        v.string(),
        v.description('The identifier for the partner store where the subscription was sold.'),
      ),
    }),
  ),
  v.description('Payload specific to Google One products.'),
)

export type GoogleCloudPaymentsResellerSubscriptionV1GoogleOnePayload = v.InferOutput<
  typeof GoogleCloudPaymentsResellerSubscriptionV1GoogleOnePayloadSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1YoutubePayloadSchema = v.pipe(
  v.partial(
    v.object({
      partnerEligibilityIds: v.pipe(
        v.array(v.string()),
        v.description('The list of eligibility_ids which are applicable for the line item.'),
      ),
    }),
  ),
  v.description('Payload specific to Youtube products.'),
)

export type GoogleCloudPaymentsResellerSubscriptionV1YoutubePayload = v.InferOutput<
  typeof GoogleCloudPaymentsResellerSubscriptionV1YoutubePayloadSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1ProductPayloadSchema = v.pipe(
  v.partial(
    v.object({
      googleOnePayload: v.pipe(
        GoogleCloudPaymentsResellerSubscriptionV1GoogleOnePayloadSchema,
        v.description('Payload specific to Google One products.'),
      ),
      youtubePayload: v.pipe(
        GoogleCloudPaymentsResellerSubscriptionV1YoutubePayloadSchema,
        v.description('Payload specific to Youtube products.'),
      ),
    }),
  ),
  v.description('Specifies product specific payload.'),
)

export type GoogleCloudPaymentsResellerSubscriptionV1ProductPayload = v.InferOutput<
  typeof GoogleCloudPaymentsResellerSubscriptionV1ProductPayloadSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItemSchema = v.pipe(
  v.partial(
    v.object({
      amount: v.pipe(
        GoogleCloudPaymentsResellerSubscriptionV1AmountSchema,
        v.description(
          'Output only. The price of the product/service in this line item. The amount could be the wholesale price, or it can include a cost of sale based on the contract.',
        ),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Output only. Description of this line item.'),
        v.metadata({ readOnly: true }),
      ),
      lineItemFreeTrialEndTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The free trial end time will be populated after the line item is successfully processed. End time of the line item free trial period, in ISO 8061 format. For example, "2019-08-31T17:28:54.564Z". It will be set the same as createTime if no free trial promotion is specified.',
        ),
        v.metadata({ readOnly: true }),
      ),
      lineItemPromotionSpecs: v.pipe(
        v.array(GoogleCloudPaymentsResellerSubscriptionV1SubscriptionPromotionSpecSchema),
        v.description(
          'Optional. The promotions applied on the line item. It can be: - a free trial promotion, which overrides the subscription-level free trial promotion. - an introductory pricing promotion. When used as input in Create or Provision API, specify its resource name only.',
        ),
      ),
      oneTimeRecurrenceDetails: v.pipe(
        GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItemOneTimeRecurrenceDetailsSchema,
        v.description('Output only. Details only set for a ONE_TIME recurrence line item.'),
        v.metadata({ readOnly: true }),
      ),
      product: v.pipe(
        v.string(),
        v.description(
          "Required. Product resource name that identifies one the line item The format is 'partners/{partner_id}/products/{product_id}'.",
        ),
      ),
      productPayload: v.pipe(
        GoogleCloudPaymentsResellerSubscriptionV1ProductPayloadSchema,
        v.description('Optional. Product specific payload for this line item.'),
      ),
      recurrenceType: v.pipe(
        v.picklist([
          'LINE_ITEM_RECURRENCE_TYPE_UNSPECIFIED',
          'LINE_ITEM_RECURRENCE_TYPE_PERIODIC',
          'LINE_ITEM_RECURRENCE_TYPE_ONE_TIME',
        ]),
        v.description('Output only. The recurrence type of the line item.'),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist([
          'LINE_ITEM_STATE_UNSPECIFIED',
          'LINE_ITEM_STATE_ACTIVE',
          'LINE_ITEM_STATE_INACTIVE',
          'LINE_ITEM_STATE_NEW',
          'LINE_ITEM_STATE_ACTIVATING',
          'LINE_ITEM_STATE_DEACTIVATING',
          'LINE_ITEM_STATE_WAITING_TO_DEACTIVATE',
          'LINE_ITEM_STATE_OFF_CYCLE_CHARGING',
        ]),
        v.description('Output only. The state of the line item.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Individual line item definition of a subscription.'),
)

export type GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItem = v.InferOutput<
  typeof GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItemSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1LocationSchema = v.pipe(
  v.partial(
    v.object({
      postalCode: v.pipe(
        v.string(),
        v.description('The postal code this location refers to. Ex. "94043"'),
      ),
      regionCode: v.pipe(
        v.string(),
        v.description(
          '2-letter ISO region code for current content region. Ex. “US” Please refers to: https://en.wikipedia.org/wiki/ISO_3166-1',
        ),
      ),
    }),
  ),
  v.description('Describes a location of an end user.'),
)

export type GoogleCloudPaymentsResellerSubscriptionV1Location = v.InferOutput<
  typeof GoogleCloudPaymentsResellerSubscriptionV1LocationSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1SubscriptionUpgradeDowngradeDetailsSchema =
  v.pipe(
    v.partial(
      v.object({
        billingCycleSpec: v.pipe(
          v.picklist([
            'BILLING_CYCLE_SPEC_UNSPECIFIED',
            'BILLING_CYCLE_SPEC_ALIGN_WITH_PREVIOUS_SUBSCRIPTION',
            'BILLING_CYCLE_SPEC_START_IMMEDIATELY',
          ]),
          v.description(
            'Required. Specifies the billing cycle spec for the new upgraded/downgraded subscription.',
          ),
        ),
        previousSubscriptionId: v.pipe(
          v.string(),
          v.description(
            'Required. The previous subscription id to be replaced. This is not the full resource name, use the subscription_id segment only.',
          ),
        ),
      }),
    ),
    v.description(
      'Details about the previous subscription that this new subscription upgrades/downgrades from.',
    ),
  )

export type GoogleCloudPaymentsResellerSubscriptionV1SubscriptionUpgradeDowngradeDetails =
  v.InferOutput<
    typeof GoogleCloudPaymentsResellerSubscriptionV1SubscriptionUpgradeDowngradeDetailsSchema
  >

export const GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema = v.pipe(
  v.partial(
    v.object({
      cancellationDetails: v.pipe(
        GoogleCloudPaymentsResellerSubscriptionV1SubscriptionCancellationDetailsSchema,
        v.description(
          'Output only. Describes the details of a cancelled subscription. Only applicable to subscription of state `STATE_CANCELLED`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.string(),
        v.description(
          'Output only. System generated timestamp when the subscription is created. UTC timezone.',
        ),
        v.metadata({ readOnly: true }),
      ),
      cycleEndTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The time at which the subscription is expected to be extended, in ISO 8061 format. UTC timezone. For example: "2019-08-31T17:28:54.564Z"',
        ),
        v.metadata({ readOnly: true }),
      ),
      endUserEntitled: v.pipe(
        v.boolean(),
        v.description('Output only. Indicates if the subscription is entitled to the end user.'),
        v.metadata({ readOnly: true }),
      ),
      freeTrialEndTime: v.pipe(
        v.string(),
        v.description(
          'Output only. End of the free trial period, in ISO 8061 format. For example, "2019-08-31T17:28:54.564Z". It will be set the same as createTime if no free trial promotion is specified.',
        ),
        v.metadata({ readOnly: true }),
      ),
      lineItems: v.pipe(
        v.array(GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItemSchema),
        v.description('Required. The line items of the subscription.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Optional. Resource name of the subscription. It will have the format of "partners/{partner_id}/subscriptions/{subscription_id}". This is available for authorizeAddon, but otherwise is response only.',
        ),
      ),
      partnerUserToken: v.pipe(
        v.string(),
        v.description(
          'Required. Identifier of the end-user in partner’s system. The value is restricted to 63 ASCII characters at the maximum.',
        ),
      ),
      processingState: v.pipe(
        v.picklist([
          'PROCESSING_STATE_UNSPECIFIED',
          'PROCESSING_STATE_CANCELLING',
          'PROCESSING_STATE_RECURRING',
        ]),
        v.description(
          'Output only. Describes the processing state of the subscription. See more details at [the lifecycle of a subscription](/payments/reseller/subscription/reference/index/Receive.Notifications#payments-subscription-lifecycle).',
        ),
        v.metadata({ readOnly: true }),
      ),
      products: v.pipe(
        v.array(v.string()),
        v.description(
          "Required. Deprecated: consider using `line_items` as the input. Required. Resource name that identifies the purchased products. The format will be 'partners/{partner_id}/products/{product_id}'.",
        ),
      ),
      promotionSpecs: v.pipe(
        v.array(GoogleCloudPaymentsResellerSubscriptionV1SubscriptionPromotionSpecSchema),
        v.description(
          'Optional. Subscription-level promotions. Only free trial is supported on this level. It determines the first renewal time of the subscription to be the end of the free trial period. Specify the promotion resource name only when used as input.',
        ),
      ),
      promotions: v.pipe(
        v.array(v.string()),
        v.description(
          "Optional. Deprecated: consider using the top-level `promotion_specs` as the input. Optional. Resource name that identifies one or more promotions that can be applied on the product. A typical promotion for a subscription is Free trial. The format will be 'partners/{partner_id}/promotions/{promotion_id}'.",
        ),
      ),
      redirectUri: v.pipe(
        v.string(),
        v.description(
          'Output only. The place where partners should redirect the end-user to after creation. This field might also be populated when creation failed. However, Partners should always prepare a default URL to redirect the user in case this field is empty.',
        ),
        v.metadata({ readOnly: true }),
      ),
      renewalTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The time at which the subscription is expected to be renewed by Google - a new charge will be incurred and the service entitlement will be renewed. A non-immediate cancellation will take place at this time too, before which, the service entitlement for the end user will remain valid. UTC timezone in ISO 8061 format. For example: "2019-08-31T17:28:54.564Z"',
        ),
        v.metadata({ readOnly: true }),
      ),
      serviceLocation: v.pipe(
        GoogleCloudPaymentsResellerSubscriptionV1LocationSchema,
        v.description(
          'Required. The location that the service is provided as indicated by the partner.',
        ),
      ),
      state: v.pipe(
        v.picklist([
          'STATE_UNSPECIFIED',
          'STATE_CREATED',
          'STATE_ACTIVE',
          'STATE_CANCELLED',
          'STATE_IN_GRACE_PERIOD',
          'STATE_CANCEL_AT_END_OF_CYCLE',
          'STATE_SUSPENDED',
        ]),
        v.description(
          'Output only. Describes the state of the subscription. See more details at [the lifecycle of a subscription](/payments/reseller/subscription/reference/index/Receive.Notifications#payments-subscription-lifecycle).',
        ),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description(
          'Output only. System generated timestamp when the subscription is most recently updated. UTC timezone.',
        ),
        v.metadata({ readOnly: true }),
      ),
      upgradeDowngradeDetails: v.pipe(
        GoogleCloudPaymentsResellerSubscriptionV1SubscriptionUpgradeDowngradeDetailsSchema,
        v.description(
          'Optional. Details about the previous subscription that this new subscription upgrades/downgrades from. Only populated if this subscription is an upgrade/downgrade from another subscription.',
        ),
      ),
    }),
  ),
  v.description('A Subscription resource managed by 3P Partners.'),
)

export type GoogleCloudPaymentsResellerSubscriptionV1Subscription = v.InferOutput<
  typeof GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1CancelSubscriptionResponseSchema = v.partial(
  v.object({
    subscription: v.pipe(
      GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema,
      v.description('The cancelled subscription resource.'),
    ),
  }),
)

export type GoogleCloudPaymentsResellerSubscriptionV1CancelSubscriptionResponse = v.InferOutput<
  typeof GoogleCloudPaymentsResellerSubscriptionV1CancelSubscriptionResponseSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1EntitleSubscriptionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Partner request for entitling the previously provisioned subscription to an end user. The end user identity is inferred from the request OAuth context.',
  ),
)

export type GoogleCloudPaymentsResellerSubscriptionV1EntitleSubscriptionRequest = v.InferOutput<
  typeof GoogleCloudPaymentsResellerSubscriptionV1EntitleSubscriptionRequestSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1EntitleSubscriptionResponseSchema = v.partial(
  v.object({
    subscription: v.pipe(
      GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema,
      v.description('The subscription that has user linked to it.'),
    ),
  }),
)

export type GoogleCloudPaymentsResellerSubscriptionV1EntitleSubscriptionResponse = v.InferOutput<
  typeof GoogleCloudPaymentsResellerSubscriptionV1EntitleSubscriptionResponseSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1ExtensionSchema = v.pipe(
  v.partial(
    v.object({
      duration: v.pipe(
        GoogleCloudPaymentsResellerSubscriptionV1DurationSchema,
        v.description('Specifies the period of access the subscription should grant.'),
      ),
      partnerUserToken: v.pipe(
        v.string(),
        v.description('Required. Identifier of the end-user in partner’s system.'),
      ),
    }),
  ),
  v.description('Describes the details of an extension request.'),
)

export type GoogleCloudPaymentsResellerSubscriptionV1Extension = v.InferOutput<
  typeof GoogleCloudPaymentsResellerSubscriptionV1ExtensionSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1ExtendSubscriptionRequestSchema = v.pipe(
  v.partial(
    v.object({
      extension: v.pipe(
        GoogleCloudPaymentsResellerSubscriptionV1ExtensionSchema,
        v.description(
          'Required. Specifies details of the extension. Currently, the duration of the extension must be exactly one billing cycle of the original subscription.',
        ),
      ),
      requestId: v.pipe(
        v.string(),
        v.description(
          'Required. Restricted to 36 ASCII characters. A random UUID is recommended. The idempotency key for the request. The ID generation logic is controlled by the partner. request_id should be the same as on retries of the same request. A different request_id must be used for a extension of a different cycle. A random UUID is recommended.',
        ),
      ),
    }),
  ),
  v.description(
    'Request message for extending a Subscription resource. A new recurrence will be made based on the subscription schedule defined by the original product.',
  ),
)

export type GoogleCloudPaymentsResellerSubscriptionV1ExtendSubscriptionRequest = v.InferOutput<
  typeof GoogleCloudPaymentsResellerSubscriptionV1ExtendSubscriptionRequestSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1ExtendSubscriptionResponseSchema = v.partial(
  v.object({
    cycleEndTime: v.pipe(
      v.string(),
      v.description(
        'The time at which the subscription is expected to be extended, in ISO 8061 format. UTC timezone. Example, "cycleEndTime":"2019-08-31T17:28:54.564Z"',
      ),
    ),
    freeTrialEndTime: v.pipe(
      v.string(),
      v.description(
        'End of the free trial period, in ISO 8061 format. UTC timezone. Example, "freeTrialEndTime":"2019-08-31T17:28:54.564Z" This time will be set the same as initial subscription creation time if no free trial period is offered to the partner.',
      ),
    ),
    renewalTime: v.pipe(
      v.string(),
      v.description(
        'Output only. The time at which the subscription is expected to be renewed by Google - a new charge will be incurred and the service entitlement will be renewed. A non-immediate cancellation will take place at this time too, before which, the service entitlement for the end user will remain valid. UTC timezone in ISO 8061 format. For example: "2019-08-31T17:28:54.564Z"',
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type GoogleCloudPaymentsResellerSubscriptionV1ExtendSubscriptionResponse = v.InferOutput<
  typeof GoogleCloudPaymentsResellerSubscriptionV1ExtendSubscriptionResponseSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsRequestSchema =
  v.partial(
    v.object({
      filter: v.pipe(
        v.string(),
        v.description(
          'Optional. Specifies the filters for the promotion results. The syntax is defined in https://google.aip.dev/160 with the following caveats: - Only the following features are supported: - Logical operator `AND` - Comparison operator `=` (no wildcards `*`) - Traversal operator `.` - Has operator `:` (no wildcards `*`) - Only the following fields are supported: - `applicableProducts` - `regionCodes` - `youtubePayload.partnerEligibilityId` - `youtubePayload.postalCode` - Unless explicitly mentioned above, other features are not supported. Example: `applicableProducts:partners/partner1/products/product1 AND regionCodes:US AND youtubePayload.postalCode=94043 AND youtubePayload.partnerEligibilityId=eligibility-id`',
        ),
      ),
      pageSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. The maximum number of promotions to return. The service may return fewer than this value. If unspecified, at most 50 products will be returned. The maximum value is 1000; values above 1000 will be coerced to 1000.',
        ),
      ),
      pageToken: v.pipe(
        v.string(),
        v.description(
          'Optional. A page token, received from a previous `ListPromotions` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `ListPromotions` must match the call that provided the page token.',
        ),
      ),
    }),
  )

export type GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsRequest = v.InferOutput<
  typeof GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsRequestSchema
>

export const GoogleTypeLocalizedTextSchema = v.pipe(
  v.partial(
    v.object({
      languageCode: v.pipe(
        v.string(),
        v.description(
          'The text\'s BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
        ),
      ),
      text: v.pipe(
        v.string(),
        v.description("Localized string in the language corresponding to `language_code' below."),
      ),
    }),
  ),
  v.description('Localized variant of a text in a particular language.'),
)

export type GoogleTypeLocalizedText = v.InferOutput<typeof GoogleTypeLocalizedTextSchema>

export const GoogleCloudPaymentsResellerSubscriptionV1PromotionSchema = v.pipe(
  v.partial(
    v.object({
      applicableProducts: v.pipe(
        v.array(v.string()),
        v.description('Output only. The product ids this promotion can be applied to.'),
        v.metadata({ readOnly: true }),
      ),
      endTime: v.pipe(
        v.string(),
        v.description(
          'Optional. Specifies the end time (exclusive) of the period that the promotion is available in. If unset, the promotion is available indefinitely.',
        ),
      ),
      freeTrialDuration: v.pipe(
        GoogleCloudPaymentsResellerSubscriptionV1DurationSchema,
        v.description(
          'Optional. Specifies the duration of the free trial of the subscription when promotion_type is PROMOTION_TYPE_FREE_TRIAL',
        ),
      ),
      introductoryPricingDetails: v.pipe(
        GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetailsSchema,
        v.description(
          'Optional. Specifies the introductory pricing details when the promotion_type is PROMOTION_TYPE_INTRODUCTORY_PRICING.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. Response only. Resource name of the subscription promotion. It will have the format of "partners/{partner_id}/promotion/{promotion_id}"',
        ),
        v.metadata({ readOnly: true }),
      ),
      promotionType: v.pipe(
        v.picklist([
          'PROMOTION_TYPE_UNSPECIFIED',
          'PROMOTION_TYPE_FREE_TRIAL',
          'PROMOTION_TYPE_INTRODUCTORY_PRICING',
        ]),
        v.description('Output only. Output Only. Specifies the type of the promotion.'),
        v.metadata({ readOnly: true }),
      ),
      regionCodes: v.pipe(
        v.array(v.string()),
        v.description(
          'Output only. 2-letter ISO region code where the promotion is available in. Ex. "US" Please refers to: https://en.wikipedia.org/wiki/ISO_3166-1',
        ),
        v.metadata({ readOnly: true }),
      ),
      startTime: v.pipe(
        v.string(),
        v.description(
          'Optional. Specifies the start time (inclusive) of the period that the promotion is available in.',
        ),
      ),
      titles: v.pipe(
        v.array(GoogleTypeLocalizedTextSchema),
        v.description('Output only. Localized human readable name of the promotion.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'A Promotion resource that defines a promotion for a subscription that can be resold.',
  ),
)

export type GoogleCloudPaymentsResellerSubscriptionV1Promotion = v.InferOutput<
  typeof GoogleCloudPaymentsResellerSubscriptionV1PromotionSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is empty, there are no subsequent pages.',
        ),
      ),
      promotions: v.pipe(
        v.array(GoogleCloudPaymentsResellerSubscriptionV1PromotionSchema),
        v.description('The promotions for the current user.'),
      ),
    }),
  ),
  v.description('Response containing the found promotions for the current user.'),
)

export type GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsResponse = v.InferOutput<
  typeof GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsResponseSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1ProductPriceConfigSchema = v.pipe(
  v.partial(
    v.object({
      amount: v.pipe(
        GoogleCloudPaymentsResellerSubscriptionV1AmountSchema,
        v.description('Output only. The price in the region.'),
        v.metadata({ readOnly: true }),
      ),
      regionCode: v.pipe(
        v.string(),
        v.description(
          'Output only. 2-letter ISO region code where the product is available in. Ex. "US".',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Configs the prices in an available region.'),
)

export type GoogleCloudPaymentsResellerSubscriptionV1ProductPriceConfig = v.InferOutput<
  typeof GoogleCloudPaymentsResellerSubscriptionV1ProductPriceConfigSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1ProductSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. Response only. Resource name of the product. It will have the format of "partners/{partner_id}/products/{product_id}"',
        ),
        v.metadata({ readOnly: true }),
      ),
      priceConfigs: v.pipe(
        v.array(GoogleCloudPaymentsResellerSubscriptionV1ProductPriceConfigSchema),
        v.description('Output only. Price configs for the product in the available regions.'),
        v.metadata({ readOnly: true }),
      ),
      regionCodes: v.pipe(
        v.array(v.string()),
        v.description(
          'Output only. 2-letter ISO region code where the product is available in. Ex. "US" Please refers to: https://en.wikipedia.org/wiki/ISO_3166-1',
        ),
        v.metadata({ readOnly: true }),
      ),
      subscriptionBillingCycleDuration: v.pipe(
        GoogleCloudPaymentsResellerSubscriptionV1DurationSchema,
        v.description(
          'Output only. Specifies the length of the billing cycle of the subscription.',
        ),
        v.metadata({ readOnly: true }),
      ),
      titles: v.pipe(
        v.array(GoogleTypeLocalizedTextSchema),
        v.description('Output only. Localized human readable name of the product.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A Product resource that defines a subscription service that can be resold.'),
)

export type GoogleCloudPaymentsResellerSubscriptionV1Product = v.InferOutput<
  typeof GoogleCloudPaymentsResellerSubscriptionV1ProductSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1ListProductsResponseSchema = v.partial(
  v.object({
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is empty, there are no subsequent pages.',
      ),
    ),
    products: v.pipe(
      v.array(GoogleCloudPaymentsResellerSubscriptionV1ProductSchema),
      v.description('The products for the specified partner.'),
    ),
  }),
)

export type GoogleCloudPaymentsResellerSubscriptionV1ListProductsResponse = v.InferOutput<
  typeof GoogleCloudPaymentsResellerSubscriptionV1ListProductsResponseSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1ListPromotionsResponseSchema = v.partial(
  v.object({
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is empty, there are no subsequent pages.',
      ),
    ),
    promotions: v.pipe(
      v.array(GoogleCloudPaymentsResellerSubscriptionV1PromotionSchema),
      v.description('The promotions for the specified partner.'),
    ),
  }),
)

export type GoogleCloudPaymentsResellerSubscriptionV1ListPromotionsResponse = v.InferOutput<
  typeof GoogleCloudPaymentsResellerSubscriptionV1ListPromotionsResponseSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1UndoCancelSubscriptionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request to revoke a cancellation request.'),
)

export type GoogleCloudPaymentsResellerSubscriptionV1UndoCancelSubscriptionRequest = v.InferOutput<
  typeof GoogleCloudPaymentsResellerSubscriptionV1UndoCancelSubscriptionRequestSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1UndoCancelSubscriptionResponseSchema = v.pipe(
  v.partial(
    v.object({
      subscription: v.pipe(
        GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema,
        v.description('The updated subscription resource.'),
      ),
    }),
  ),
  v.description('Response that contains the updated subscription resource.'),
)

export type GoogleCloudPaymentsResellerSubscriptionV1UndoCancelSubscriptionResponse = v.InferOutput<
  typeof GoogleCloudPaymentsResellerSubscriptionV1UndoCancelSubscriptionResponseSchema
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

export const getV1NameHandler = defineHandler({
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
  response: GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema,
})

export const postV1NameCancelHandler = defineHandler({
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
  json: GoogleCloudPaymentsResellerSubscriptionV1CancelSubscriptionRequestSchema,
  response: GoogleCloudPaymentsResellerSubscriptionV1CancelSubscriptionResponseSchema,
})

export const postV1NameEntitleHandler = defineHandler({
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
  json: GoogleCloudPaymentsResellerSubscriptionV1EntitleSubscriptionRequestSchema,
  response: GoogleCloudPaymentsResellerSubscriptionV1EntitleSubscriptionResponseSchema,
})

export const postV1NameExtendHandler = defineHandler({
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
  json: GoogleCloudPaymentsResellerSubscriptionV1ExtendSubscriptionRequestSchema,
  response: GoogleCloudPaymentsResellerSubscriptionV1ExtendSubscriptionResponseSchema,
})

export const postV1NameUndoCancelHandler = defineHandler({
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
  json: GoogleCloudPaymentsResellerSubscriptionV1UndoCancelSubscriptionRequestSchema,
  response: GoogleCloudPaymentsResellerSubscriptionV1UndoCancelSubscriptionResponseSchema,
})

export const getV1ParentProductsHandler = defineHandler({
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
      filter: v.string(),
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
  response: GoogleCloudPaymentsResellerSubscriptionV1ListProductsResponseSchema,
})

export const getV1ParentPromotionsHandler = defineHandler({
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
      filter: v.string(),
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
  response: GoogleCloudPaymentsResellerSubscriptionV1ListPromotionsResponseSchema,
})

export const postV1ParentPromotionsFindEligibleHandler = defineHandler({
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
  json: GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsRequestSchema,
  response: GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsResponseSchema,
})

export const postV1ParentSubscriptionsHandler = defineHandler({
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
      subscriptionId: v.string(),
    }),
  ),
  json: GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema,
  response: GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema,
})

export const postV1ParentSubscriptionsProvisionHandler = defineHandler({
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
      subscriptionId: v.string(),
    }),
  ),
  json: GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema,
  response: GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema,
})
