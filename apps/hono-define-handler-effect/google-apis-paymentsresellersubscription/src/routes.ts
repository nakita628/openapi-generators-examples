import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const GoogleCloudPaymentsResellerSubscriptionV1AmountSchema = Schema.Struct({
  amountMicros: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Amount in micros (1_000_000 micros = 1 currency unit)',
    }),
  ),
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Currency codes in accordance with [ISO-4217 Currency Codes] (https://en.wikipedia.org/wiki/ISO_4217). For example, USD.',
    }),
  ),
}).annotate({ description: 'Describes the amount unit including the currency code.' })

export type GoogleCloudPaymentsResellerSubscriptionV1Amount = Schema.Schema.Type<
  typeof GoogleCloudPaymentsResellerSubscriptionV1AmountSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1CancelSubscriptionRequestSchema =
  Schema.Struct({
    cancelImmediately: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Optional. If true, Google will cancel the subscription immediately, and may or may not (based on the contract) issue a prorated refund for the remainder of the billing cycle. Otherwise, Google defers the cancelation at renewal_time, and will not issue a refund.',
      }),
    ),
    cancellationReason: Schema.optionalKey(
      Schema.Literals([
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
      ]).annotate({ description: 'Specifies the reason for the cancellation.' }),
    ),
  })

export type GoogleCloudPaymentsResellerSubscriptionV1CancelSubscriptionRequest = Schema.Schema.Type<
  typeof GoogleCloudPaymentsResellerSubscriptionV1CancelSubscriptionRequestSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1SubscriptionCancellationDetailsSchema =
  Schema.Struct({
    reason: Schema.optionalKey(
      Schema.Literals([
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
      ]).annotate({ description: 'The reason of the cancellation.' }),
    ),
  }).annotate({ description: 'Describes the details of a cancelled or cancelling subscription.' })

export type GoogleCloudPaymentsResellerSubscriptionV1SubscriptionCancellationDetails =
  Schema.Schema.Type<
    typeof GoogleCloudPaymentsResellerSubscriptionV1SubscriptionCancellationDetailsSchema
  >

export const GoogleCloudPaymentsResellerSubscriptionV1DurationSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'number of duration units to be included.',
    }),
  ),
  unit: Schema.optionalKey(
    Schema.Literals(['UNIT_UNSPECIFIED', 'MONTH', 'DAY']).annotate({
      description: 'The unit used for the duration',
    }),
  ),
}).annotate({ description: 'Describes the length of a period of a time.' })

export type GoogleCloudPaymentsResellerSubscriptionV1Duration = Schema.Schema.Type<
  typeof GoogleCloudPaymentsResellerSubscriptionV1DurationSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetailsIntroductoryPricingSpecSchema =
  Schema.Struct({
    discountAmount: Schema.optionalKey(
      GoogleCloudPaymentsResellerSubscriptionV1AmountSchema.annotate({
        description: 'Output only. The discount amount. The value is positive.',
        readOnly: true,
      }),
    ),
    discountRatioMicros: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Output only. The discount percentage in micros. For example, 50,000 represents 5%.',
        readOnly: true,
      }),
    ),
    recurrenceCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Output only. Output Only. The duration of an introductory offer in billing cycles.',
        readOnly: true,
      }),
    ),
    regionCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Output only. 2-letter ISO region code where the product is available in. Ex. "US".',
        readOnly: true,
      }),
    ),
  }).annotate({ description: 'The duration of an introductory pricing promotion.' })

export type GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetailsIntroductoryPricingSpec =
  Schema.Schema.Type<
    typeof GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetailsIntroductoryPricingSpecSchema
  >

export const GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetailsSchema =
  Schema.Struct({
    introductoryPricingSpecs: Schema.optionalKey(
      Schema.Array(
        GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetailsIntroductoryPricingSpecSchema,
      ).annotate({ description: 'Specifies the introductory pricing periods.' }),
    ),
  }).annotate({ description: 'The details of a introductory pricing promotion.' })

export type GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetails =
  Schema.Schema.Type<
    typeof GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetailsSchema
  >

export const GoogleCloudPaymentsResellerSubscriptionV1SubscriptionPromotionSpecSchema =
  Schema.Struct({
    freeTrialDuration: Schema.optionalKey(
      GoogleCloudPaymentsResellerSubscriptionV1DurationSchema.annotate({
        description:
          'Output only. The duration of the free trial if the promotion is of type FREE_TRIAL.',
        readOnly: true,
      }),
    ),
    introductoryPricingDetails: Schema.optionalKey(
      GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetailsSchema.annotate({
        description:
          'Output only. The details of the introductory pricing spec if the promotion is of type INTRODUCTORY_PRICING.',
        readOnly: true,
      }),
    ),
    promotion: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Required. Promotion resource name that identifies a promotion. The format is 'partners/{partner_id}/promotions/{promotion_id}'.",
      }),
    ),
    type: Schema.optionalKey(
      Schema.Literals([
        'PROMOTION_TYPE_UNSPECIFIED',
        'PROMOTION_TYPE_FREE_TRIAL',
        'PROMOTION_TYPE_INTRODUCTORY_PRICING',
      ]).annotate({
        description: 'Output only. The type of the promotion for the spec.',
        readOnly: true,
      }),
    ),
  }).annotate({ description: 'Describes the spec for one promotion.' })

export type GoogleCloudPaymentsResellerSubscriptionV1SubscriptionPromotionSpec = Schema.Schema.Type<
  typeof GoogleCloudPaymentsResellerSubscriptionV1SubscriptionPromotionSpecSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1ServicePeriodSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The end time of the service period. Time is exclusive.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The start time of the service period. Time is inclusive.',
    }),
  ),
}).annotate({
  description:
    'A description of what time period or moment in time the product or service is being delivered over.',
})

export type GoogleCloudPaymentsResellerSubscriptionV1ServicePeriod = Schema.Schema.Type<
  typeof GoogleCloudPaymentsResellerSubscriptionV1ServicePeriodSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItemOneTimeRecurrenceDetailsSchema =
  Schema.Struct({
    servicePeriod: Schema.optionalKey(
      GoogleCloudPaymentsResellerSubscriptionV1ServicePeriodSchema.annotate({
        description: 'The service period of the ONE_TIME line item.',
      }),
    ),
  }).annotate({ description: 'Details for a ONE_TIME recurrence line item.' })

export type GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItemOneTimeRecurrenceDetails =
  Schema.Schema.Type<
    typeof GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItemOneTimeRecurrenceDetailsSchema
  >

export const GoogleCloudPaymentsResellerSubscriptionV1GoogleOnePayloadSchema = Schema.Struct({
  campaigns: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Campaign attributed to sales of this subscription.',
    }),
  ),
  offering: Schema.optionalKey(
    Schema.Literals([
      'OFFERING_UNSPECIFIED',
      'OFFERING_VAS_BUNDLE',
      'OFFERING_VAS_STANDALONE',
      'OFFERING_HARD_BUNDLE',
      'OFFERING_SOFT_BUNDLE',
    ]).annotate({
      description: 'The type of offering the subscription was sold by the partner. e.g. VAS.',
    }),
  ),
  salesChannel: Schema.optionalKey(
    Schema.Literals([
      'CHANNEL_UNSPECIFIED',
      'CHANNEL_RETAIL',
      'CHANNEL_ONLINE_WEB',
      'CHANNEL_ONLINE_ANDROID_APP',
      'CHANNEL_ONLINE_IOS_APP',
    ]).annotate({
      description: 'The type of sales channel through which the subscription was sold.',
    }),
  ),
  storeId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier for the partner store where the subscription was sold.',
    }),
  ),
}).annotate({ description: 'Payload specific to Google One products.' })

export type GoogleCloudPaymentsResellerSubscriptionV1GoogleOnePayload = Schema.Schema.Type<
  typeof GoogleCloudPaymentsResellerSubscriptionV1GoogleOnePayloadSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1YoutubePayloadSchema = Schema.Struct({
  partnerEligibilityIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The list of eligibility_ids which are applicable for the line item.',
    }),
  ),
}).annotate({ description: 'Payload specific to Youtube products.' })

export type GoogleCloudPaymentsResellerSubscriptionV1YoutubePayload = Schema.Schema.Type<
  typeof GoogleCloudPaymentsResellerSubscriptionV1YoutubePayloadSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1ProductPayloadSchema = Schema.Struct({
  googleOnePayload: Schema.optionalKey(
    GoogleCloudPaymentsResellerSubscriptionV1GoogleOnePayloadSchema.annotate({
      description: 'Payload specific to Google One products.',
    }),
  ),
  youtubePayload: Schema.optionalKey(
    GoogleCloudPaymentsResellerSubscriptionV1YoutubePayloadSchema.annotate({
      description: 'Payload specific to Youtube products.',
    }),
  ),
}).annotate({ description: 'Specifies product specific payload.' })

export type GoogleCloudPaymentsResellerSubscriptionV1ProductPayload = Schema.Schema.Type<
  typeof GoogleCloudPaymentsResellerSubscriptionV1ProductPayloadSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItemSchema = Schema.Struct({
  amount: Schema.optionalKey(
    GoogleCloudPaymentsResellerSubscriptionV1AmountSchema.annotate({
      description:
        'Output only. The price of the product/service in this line item. The amount could be the wholesale price, or it can include a cost of sale based on the contract.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Description of this line item.',
      readOnly: true,
    }),
  ),
  lineItemFreeTrialEndTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The free trial end time will be populated after the line item is successfully processed. End time of the line item free trial period, in ISO 8061 format. For example, "2019-08-31T17:28:54.564Z". It will be set the same as createTime if no free trial promotion is specified.',
      readOnly: true,
    }),
  ),
  lineItemPromotionSpecs: Schema.optionalKey(
    Schema.Array(GoogleCloudPaymentsResellerSubscriptionV1SubscriptionPromotionSpecSchema).annotate(
      {
        description:
          'Optional. The promotions applied on the line item. It can be: - a free trial promotion, which overrides the subscription-level free trial promotion. - an introductory pricing promotion. When used as input in Create or Provision API, specify its resource name only.',
      },
    ),
  ),
  oneTimeRecurrenceDetails: Schema.optionalKey(
    GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItemOneTimeRecurrenceDetailsSchema.annotate(
      {
        description: 'Output only. Details only set for a ONE_TIME recurrence line item.',
        readOnly: true,
      },
    ),
  ),
  product: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. Product resource name that identifies one the line item The format is 'partners/{partner_id}/products/{product_id}'.",
    }),
  ),
  productPayload: Schema.optionalKey(
    GoogleCloudPaymentsResellerSubscriptionV1ProductPayloadSchema.annotate({
      description: 'Optional. Product specific payload for this line item.',
    }),
  ),
  recurrenceType: Schema.optionalKey(
    Schema.Literals([
      'LINE_ITEM_RECURRENCE_TYPE_UNSPECIFIED',
      'LINE_ITEM_RECURRENCE_TYPE_PERIODIC',
      'LINE_ITEM_RECURRENCE_TYPE_ONE_TIME',
    ]).annotate({
      description: 'Output only. The recurrence type of the line item.',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'LINE_ITEM_STATE_UNSPECIFIED',
      'LINE_ITEM_STATE_ACTIVE',
      'LINE_ITEM_STATE_INACTIVE',
      'LINE_ITEM_STATE_NEW',
      'LINE_ITEM_STATE_ACTIVATING',
      'LINE_ITEM_STATE_DEACTIVATING',
      'LINE_ITEM_STATE_WAITING_TO_DEACTIVATE',
      'LINE_ITEM_STATE_OFF_CYCLE_CHARGING',
    ]).annotate({ description: 'Output only. The state of the line item.', readOnly: true }),
  ),
}).annotate({ description: 'Individual line item definition of a subscription.' })

export type GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItem = Schema.Schema.Type<
  typeof GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItemSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1LocationSchema = Schema.Struct({
  postalCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The postal code this location refers to. Ex. "94043"' }),
  ),
  regionCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '2-letter ISO region code for current content region. Ex. “US” Please refers to: https://en.wikipedia.org/wiki/ISO_3166-1',
    }),
  ),
}).annotate({ description: 'Describes a location of an end user.' })

export type GoogleCloudPaymentsResellerSubscriptionV1Location = Schema.Schema.Type<
  typeof GoogleCloudPaymentsResellerSubscriptionV1LocationSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1SubscriptionUpgradeDowngradeDetailsSchema =
  Schema.Struct({
    billingCycleSpec: Schema.optionalKey(
      Schema.Literals([
        'BILLING_CYCLE_SPEC_UNSPECIFIED',
        'BILLING_CYCLE_SPEC_ALIGN_WITH_PREVIOUS_SUBSCRIPTION',
        'BILLING_CYCLE_SPEC_START_IMMEDIATELY',
      ]).annotate({
        description:
          'Required. Specifies the billing cycle spec for the new upgraded/downgraded subscription.',
      }),
    ),
    previousSubscriptionId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Required. The previous subscription id to be replaced. This is not the full resource name, use the subscription_id segment only.',
      }),
    ),
  }).annotate({
    description:
      'Details about the previous subscription that this new subscription upgrades/downgrades from.',
  })

export type GoogleCloudPaymentsResellerSubscriptionV1SubscriptionUpgradeDowngradeDetails =
  Schema.Schema.Type<
    typeof GoogleCloudPaymentsResellerSubscriptionV1SubscriptionUpgradeDowngradeDetailsSchema
  >

export const GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema = Schema.Struct({
  cancellationDetails: Schema.optionalKey(
    GoogleCloudPaymentsResellerSubscriptionV1SubscriptionCancellationDetailsSchema.annotate({
      description:
        'Output only. Describes the details of a cancelled subscription. Only applicable to subscription of state `STATE_CANCELLED`.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. System generated timestamp when the subscription is created. UTC timezone.',
      readOnly: true,
    }),
  ),
  cycleEndTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time at which the subscription is expected to be extended, in ISO 8061 format. UTC timezone. For example: "2019-08-31T17:28:54.564Z"',
      readOnly: true,
    }),
  ),
  endUserEntitled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Indicates if the subscription is entitled to the end user.',
      readOnly: true,
    }),
  ),
  freeTrialEndTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. End of the free trial period, in ISO 8061 format. For example, "2019-08-31T17:28:54.564Z". It will be set the same as createTime if no free trial promotion is specified.',
      readOnly: true,
    }),
  ),
  lineItems: Schema.optionalKey(
    Schema.Array(GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItemSchema).annotate({
      description: 'Required. The line items of the subscription.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Resource name of the subscription. It will have the format of "partners/{partner_id}/subscriptions/{subscription_id}". This is available for authorizeAddon, but otherwise is response only.',
    }),
  ),
  partnerUserToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Identifier of the end-user in partner’s system. The value is restricted to 63 ASCII characters at the maximum.',
    }),
  ),
  processingState: Schema.optionalKey(
    Schema.Literals([
      'PROCESSING_STATE_UNSPECIFIED',
      'PROCESSING_STATE_CANCELLING',
      'PROCESSING_STATE_RECURRING',
    ]).annotate({
      description:
        'Output only. Describes the processing state of the subscription. See more details at [the lifecycle of a subscription](/payments/reseller/subscription/reference/index/Receive.Notifications#payments-subscription-lifecycle).',
      readOnly: true,
    }),
  ),
  products: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Required. Deprecated: consider using `line_items` as the input. Required. Resource name that identifies the purchased products. The format will be 'partners/{partner_id}/products/{product_id}'.",
    }),
  ),
  promotionSpecs: Schema.optionalKey(
    Schema.Array(GoogleCloudPaymentsResellerSubscriptionV1SubscriptionPromotionSpecSchema).annotate(
      {
        description:
          'Optional. Subscription-level promotions. Only free trial is supported on this level. It determines the first renewal time of the subscription to be the end of the free trial period. Specify the promotion resource name only when used as input.',
      },
    ),
  ),
  promotions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Optional. Deprecated: consider using the top-level `promotion_specs` as the input. Optional. Resource name that identifies one or more promotions that can be applied on the product. A typical promotion for a subscription is Free trial. The format will be 'partners/{partner_id}/promotions/{promotion_id}'.",
    }),
  ),
  redirectUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The place where partners should redirect the end-user to after creation. This field might also be populated when creation failed. However, Partners should always prepare a default URL to redirect the user in case this field is empty.',
      readOnly: true,
    }),
  ),
  renewalTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time at which the subscription is expected to be renewed by Google - a new charge will be incurred and the service entitlement will be renewed. A non-immediate cancellation will take place at this time too, before which, the service entitlement for the end user will remain valid. UTC timezone in ISO 8061 format. For example: "2019-08-31T17:28:54.564Z"',
      readOnly: true,
    }),
  ),
  serviceLocation: Schema.optionalKey(
    GoogleCloudPaymentsResellerSubscriptionV1LocationSchema.annotate({
      description:
        'Required. The location that the service is provided as indicated by the partner.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'STATE_CREATED',
      'STATE_ACTIVE',
      'STATE_CANCELLED',
      'STATE_IN_GRACE_PERIOD',
      'STATE_CANCEL_AT_END_OF_CYCLE',
      'STATE_SUSPENDED',
    ]).annotate({
      description:
        'Output only. Describes the state of the subscription. See more details at [the lifecycle of a subscription](/payments/reseller/subscription/reference/index/Receive.Notifications#payments-subscription-lifecycle).',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. System generated timestamp when the subscription is most recently updated. UTC timezone.',
      readOnly: true,
    }),
  ),
  upgradeDowngradeDetails: Schema.optionalKey(
    GoogleCloudPaymentsResellerSubscriptionV1SubscriptionUpgradeDowngradeDetailsSchema.annotate({
      description:
        'Optional. Details about the previous subscription that this new subscription upgrades/downgrades from. Only populated if this subscription is an upgrade/downgrade from another subscription.',
    }),
  ),
}).annotate({ description: 'A Subscription resource managed by 3P Partners.' })

export type GoogleCloudPaymentsResellerSubscriptionV1Subscription = Schema.Schema.Type<
  typeof GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1CancelSubscriptionResponseSchema =
  Schema.Struct({
    subscription: Schema.optionalKey(
      GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema.annotate({
        description: 'The cancelled subscription resource.',
      }),
    ),
  })

export type GoogleCloudPaymentsResellerSubscriptionV1CancelSubscriptionResponse =
  Schema.Schema.Type<
    typeof GoogleCloudPaymentsResellerSubscriptionV1CancelSubscriptionResponseSchema
  >

export const GoogleCloudPaymentsResellerSubscriptionV1EntitleSubscriptionRequestSchema =
  Schema.Struct({}).annotate({
    description:
      'Partner request for entitling the previously provisioned subscription to an end user. The end user identity is inferred from the request OAuth context.',
  })

export type GoogleCloudPaymentsResellerSubscriptionV1EntitleSubscriptionRequest =
  Schema.Schema.Type<
    typeof GoogleCloudPaymentsResellerSubscriptionV1EntitleSubscriptionRequestSchema
  >

export const GoogleCloudPaymentsResellerSubscriptionV1EntitleSubscriptionResponseSchema =
  Schema.Struct({
    subscription: Schema.optionalKey(
      GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema.annotate({
        description: 'The subscription that has user linked to it.',
      }),
    ),
  })

export type GoogleCloudPaymentsResellerSubscriptionV1EntitleSubscriptionResponse =
  Schema.Schema.Type<
    typeof GoogleCloudPaymentsResellerSubscriptionV1EntitleSubscriptionResponseSchema
  >

export const GoogleCloudPaymentsResellerSubscriptionV1ExtensionSchema = Schema.Struct({
  duration: Schema.optionalKey(
    GoogleCloudPaymentsResellerSubscriptionV1DurationSchema.annotate({
      description: 'Specifies the period of access the subscription should grant.',
    }),
  ),
  partnerUserToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Identifier of the end-user in partner’s system.',
    }),
  ),
}).annotate({ description: 'Describes the details of an extension request.' })

export type GoogleCloudPaymentsResellerSubscriptionV1Extension = Schema.Schema.Type<
  typeof GoogleCloudPaymentsResellerSubscriptionV1ExtensionSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1ExtendSubscriptionRequestSchema =
  Schema.Struct({
    extension: Schema.optionalKey(
      GoogleCloudPaymentsResellerSubscriptionV1ExtensionSchema.annotate({
        description:
          'Required. Specifies details of the extension. Currently, the duration of the extension must be exactly one billing cycle of the original subscription.',
      }),
    ),
    requestId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Required. Restricted to 36 ASCII characters. A random UUID is recommended. The idempotency key for the request. The ID generation logic is controlled by the partner. request_id should be the same as on retries of the same request. A different request_id must be used for a extension of a different cycle. A random UUID is recommended.',
      }),
    ),
  }).annotate({
    description:
      'Request message for extending a Subscription resource. A new recurrence will be made based on the subscription schedule defined by the original product.',
  })

export type GoogleCloudPaymentsResellerSubscriptionV1ExtendSubscriptionRequest = Schema.Schema.Type<
  typeof GoogleCloudPaymentsResellerSubscriptionV1ExtendSubscriptionRequestSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1ExtendSubscriptionResponseSchema =
  Schema.Struct({
    cycleEndTime: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The time at which the subscription is expected to be extended, in ISO 8061 format. UTC timezone. Example, "cycleEndTime":"2019-08-31T17:28:54.564Z"',
      }),
    ),
    freeTrialEndTime: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'End of the free trial period, in ISO 8061 format. UTC timezone. Example, "freeTrialEndTime":"2019-08-31T17:28:54.564Z" This time will be set the same as initial subscription creation time if no free trial period is offered to the partner.',
      }),
    ),
    renewalTime: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Output only. The time at which the subscription is expected to be renewed by Google - a new charge will be incurred and the service entitlement will be renewed. A non-immediate cancellation will take place at this time too, before which, the service entitlement for the end user will remain valid. UTC timezone in ISO 8061 format. For example: "2019-08-31T17:28:54.564Z"',
        readOnly: true,
      }),
    ),
  })

export type GoogleCloudPaymentsResellerSubscriptionV1ExtendSubscriptionResponse =
  Schema.Schema.Type<
    typeof GoogleCloudPaymentsResellerSubscriptionV1ExtendSubscriptionResponseSchema
  >

export const GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsRequestSchema =
  Schema.Struct({
    filter: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Optional. Specifies the filters for the promotion results. The syntax is defined in https://google.aip.dev/160 with the following caveats: - Only the following features are supported: - Logical operator `AND` - Comparison operator `=` (no wildcards `*`) - Traversal operator `.` - Has operator `:` (no wildcards `*`) - Only the following fields are supported: - `applicableProducts` - `regionCodes` - `youtubePayload.partnerEligibilityId` - `youtubePayload.postalCode` - Unless explicitly mentioned above, other features are not supported. Example: `applicableProducts:partners/partner1/products/product1 AND regionCodes:US AND youtubePayload.postalCode=94043 AND youtubePayload.partnerEligibilityId=eligibility-id`',
      }),
    ),
    pageSize: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Optional. The maximum number of promotions to return. The service may return fewer than this value. If unspecified, at most 50 products will be returned. The maximum value is 1000; values above 1000 will be coerced to 1000.',
      }),
    ),
    pageToken: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Optional. A page token, received from a previous `ListPromotions` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `ListPromotions` must match the call that provided the page token.',
      }),
    ),
  })

export type GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsRequest =
  Schema.Schema.Type<
    typeof GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsRequestSchema
  >

export const GoogleTypeLocalizedTextSchema = Schema.Struct({
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The text\'s BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description: "Localized string in the language corresponding to `language_code' below.",
    }),
  ),
}).annotate({ description: 'Localized variant of a text in a particular language.' })

export type GoogleTypeLocalizedText = Schema.Schema.Type<typeof GoogleTypeLocalizedTextSchema>

export const GoogleCloudPaymentsResellerSubscriptionV1PromotionSchema = Schema.Struct({
  applicableProducts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Output only. The product ids this promotion can be applied to.',
      readOnly: true,
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Specifies the end time (exclusive) of the period that the promotion is available in. If unset, the promotion is available indefinitely.',
    }),
  ),
  freeTrialDuration: Schema.optionalKey(
    GoogleCloudPaymentsResellerSubscriptionV1DurationSchema.annotate({
      description:
        'Optional. Specifies the duration of the free trial of the subscription when promotion_type is PROMOTION_TYPE_FREE_TRIAL',
    }),
  ),
  introductoryPricingDetails: Schema.optionalKey(
    GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetailsSchema.annotate({
      description:
        'Optional. Specifies the introductory pricing details when the promotion_type is PROMOTION_TYPE_INTRODUCTORY_PRICING.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Response only. Resource name of the subscription promotion. It will have the format of "partners/{partner_id}/promotion/{promotion_id}"',
      readOnly: true,
    }),
  ),
  promotionType: Schema.optionalKey(
    Schema.Literals([
      'PROMOTION_TYPE_UNSPECIFIED',
      'PROMOTION_TYPE_FREE_TRIAL',
      'PROMOTION_TYPE_INTRODUCTORY_PRICING',
    ]).annotate({
      description: 'Output only. Output Only. Specifies the type of the promotion.',
      readOnly: true,
    }),
  ),
  regionCodes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Output only. 2-letter ISO region code where the promotion is available in. Ex. "US" Please refers to: https://en.wikipedia.org/wiki/ISO_3166-1',
      readOnly: true,
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Specifies the start time (inclusive) of the period that the promotion is available in.',
    }),
  ),
  titles: Schema.optionalKey(
    Schema.Array(GoogleTypeLocalizedTextSchema).annotate({
      description: 'Output only. Localized human readable name of the promotion.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'A Promotion resource that defines a promotion for a subscription that can be resold.',
})

export type GoogleCloudPaymentsResellerSubscriptionV1Promotion = Schema.Schema.Type<
  typeof GoogleCloudPaymentsResellerSubscriptionV1PromotionSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsResponseSchema =
  Schema.Struct({
    nextPageToken: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is empty, there are no subsequent pages.',
      }),
    ),
    promotions: Schema.optionalKey(
      Schema.Array(GoogleCloudPaymentsResellerSubscriptionV1PromotionSchema).annotate({
        description: 'The promotions for the current user.',
      }),
    ),
  }).annotate({ description: 'Response containing the found promotions for the current user.' })

export type GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsResponse =
  Schema.Schema.Type<
    typeof GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsResponseSchema
  >

export const GoogleCloudPaymentsResellerSubscriptionV1ProductPriceConfigSchema = Schema.Struct({
  amount: Schema.optionalKey(
    GoogleCloudPaymentsResellerSubscriptionV1AmountSchema.annotate({
      description: 'Output only. The price in the region.',
      readOnly: true,
    }),
  ),
  regionCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. 2-letter ISO region code where the product is available in. Ex. "US".',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Configs the prices in an available region.' })

export type GoogleCloudPaymentsResellerSubscriptionV1ProductPriceConfig = Schema.Schema.Type<
  typeof GoogleCloudPaymentsResellerSubscriptionV1ProductPriceConfigSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1ProductSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Response only. Resource name of the product. It will have the format of "partners/{partner_id}/products/{product_id}"',
      readOnly: true,
    }),
  ),
  priceConfigs: Schema.optionalKey(
    Schema.Array(GoogleCloudPaymentsResellerSubscriptionV1ProductPriceConfigSchema).annotate({
      description: 'Output only. Price configs for the product in the available regions.',
      readOnly: true,
    }),
  ),
  regionCodes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Output only. 2-letter ISO region code where the product is available in. Ex. "US" Please refers to: https://en.wikipedia.org/wiki/ISO_3166-1',
      readOnly: true,
    }),
  ),
  subscriptionBillingCycleDuration: Schema.optionalKey(
    GoogleCloudPaymentsResellerSubscriptionV1DurationSchema.annotate({
      description: 'Output only. Specifies the length of the billing cycle of the subscription.',
      readOnly: true,
    }),
  ),
  titles: Schema.optionalKey(
    Schema.Array(GoogleTypeLocalizedTextSchema).annotate({
      description: 'Output only. Localized human readable name of the product.',
      readOnly: true,
    }),
  ),
}).annotate({
  description: 'A Product resource that defines a subscription service that can be resold.',
})

export type GoogleCloudPaymentsResellerSubscriptionV1Product = Schema.Schema.Type<
  typeof GoogleCloudPaymentsResellerSubscriptionV1ProductSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1ListProductsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is empty, there are no subsequent pages.',
    }),
  ),
  products: Schema.optionalKey(
    Schema.Array(GoogleCloudPaymentsResellerSubscriptionV1ProductSchema).annotate({
      description: 'The products for the specified partner.',
    }),
  ),
})

export type GoogleCloudPaymentsResellerSubscriptionV1ListProductsResponse = Schema.Schema.Type<
  typeof GoogleCloudPaymentsResellerSubscriptionV1ListProductsResponseSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1ListPromotionsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is empty, there are no subsequent pages.',
    }),
  ),
  promotions: Schema.optionalKey(
    Schema.Array(GoogleCloudPaymentsResellerSubscriptionV1PromotionSchema).annotate({
      description: 'The promotions for the specified partner.',
    }),
  ),
})

export type GoogleCloudPaymentsResellerSubscriptionV1ListPromotionsResponse = Schema.Schema.Type<
  typeof GoogleCloudPaymentsResellerSubscriptionV1ListPromotionsResponseSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1UndoCancelSubscriptionRequestSchema =
  Schema.Struct({}).annotate({ description: 'Request to revoke a cancellation request.' })

export type GoogleCloudPaymentsResellerSubscriptionV1UndoCancelSubscriptionRequest =
  Schema.Schema.Type<
    typeof GoogleCloudPaymentsResellerSubscriptionV1UndoCancelSubscriptionRequestSchema
  >

export const GoogleCloudPaymentsResellerSubscriptionV1UndoCancelSubscriptionResponseSchema =
  Schema.Struct({
    subscription: Schema.optionalKey(
      GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema.annotate({
        description: 'The updated subscription resource.',
      }),
    ),
  }).annotate({ description: 'Response that contains the updated subscription resource.' })

export type GoogleCloudPaymentsResellerSubscriptionV1UndoCancelSubscriptionResponse =
  Schema.Schema.Type<
    typeof GoogleCloudPaymentsResellerSubscriptionV1UndoCancelSubscriptionResponseSchema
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

export const getV1NameHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema),
})

export const postV1NameCancelHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(
    GoogleCloudPaymentsResellerSubscriptionV1CancelSubscriptionRequestSchema,
  ),
  response: Schema.toStandardSchemaV1(
    GoogleCloudPaymentsResellerSubscriptionV1CancelSubscriptionResponseSchema,
  ),
})

export const postV1NameEntitleHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(
    GoogleCloudPaymentsResellerSubscriptionV1EntitleSubscriptionRequestSchema,
  ),
  response: Schema.toStandardSchemaV1(
    GoogleCloudPaymentsResellerSubscriptionV1EntitleSubscriptionResponseSchema,
  ),
})

export const postV1NameExtendHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(
    GoogleCloudPaymentsResellerSubscriptionV1ExtendSubscriptionRequestSchema,
  ),
  response: Schema.toStandardSchemaV1(
    GoogleCloudPaymentsResellerSubscriptionV1ExtendSubscriptionResponseSchema,
  ),
})

export const postV1NameUndoCancelHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(
    GoogleCloudPaymentsResellerSubscriptionV1UndoCancelSubscriptionRequestSchema,
  ),
  response: Schema.toStandardSchemaV1(
    GoogleCloudPaymentsResellerSubscriptionV1UndoCancelSubscriptionResponseSchema,
  ),
})

export const getV1ParentProductsHandler = defineHandler({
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
      filter: Schema.optionalKey(Schema.String),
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
  response: Schema.toStandardSchemaV1(
    GoogleCloudPaymentsResellerSubscriptionV1ListProductsResponseSchema,
  ),
})

export const getV1ParentPromotionsHandler = defineHandler({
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
      filter: Schema.optionalKey(Schema.String),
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
  response: Schema.toStandardSchemaV1(
    GoogleCloudPaymentsResellerSubscriptionV1ListPromotionsResponseSchema,
  ),
})

export const postV1ParentPromotionsFindEligibleHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(
    GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsRequestSchema,
  ),
  response: Schema.toStandardSchemaV1(
    GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsResponseSchema,
  ),
})

export const postV1ParentSubscriptionsHandler = defineHandler({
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
      subscriptionId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema),
})

export const postV1ParentSubscriptionsProvisionHandler = defineHandler({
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
      subscriptionId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema),
})
