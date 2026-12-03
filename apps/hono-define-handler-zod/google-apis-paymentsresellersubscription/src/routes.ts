import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const GoogleCloudPaymentsResellerSubscriptionV1AmountSchema = z
  .object({
    amountMicros: z
      .string()
      .meta({ description: 'Required. Amount in micros (1_000_000 micros = 1 currency unit)' })
      .exactOptional(),
    currencyCode: z
      .string()
      .meta({
        description:
          'Required. Currency codes in accordance with [ISO-4217 Currency Codes] (https://en.wikipedia.org/wiki/ISO_4217). For example, USD.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Describes the amount unit including the currency code.' })

export type GoogleCloudPaymentsResellerSubscriptionV1Amount = z.infer<
  typeof GoogleCloudPaymentsResellerSubscriptionV1AmountSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1CancelSubscriptionRequestSchema = z.object({
  cancelImmediately: z
    .boolean()
    .meta({
      description:
        'Optional. If true, Google will cancel the subscription immediately, and may or may not (based on the contract) issue a prorated refund for the remainder of the billing cycle. Otherwise, Google defers the cancelation at renewal_time, and will not issue a refund.',
    })
    .exactOptional(),
  cancellationReason: z
    .enum([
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
    ])
    .meta({ description: 'Specifies the reason for the cancellation.' })
    .exactOptional(),
})

export type GoogleCloudPaymentsResellerSubscriptionV1CancelSubscriptionRequest = z.infer<
  typeof GoogleCloudPaymentsResellerSubscriptionV1CancelSubscriptionRequestSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1SubscriptionCancellationDetailsSchema = z
  .object({
    reason: z
      .enum([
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
      ])
      .meta({ description: 'The reason of the cancellation.' })
      .exactOptional(),
  })
  .meta({ description: 'Describes the details of a cancelled or cancelling subscription.' })

export type GoogleCloudPaymentsResellerSubscriptionV1SubscriptionCancellationDetails = z.infer<
  typeof GoogleCloudPaymentsResellerSubscriptionV1SubscriptionCancellationDetailsSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1DurationSchema = z
  .object({
    count: z
      .int32()
      .meta({ description: 'number of duration units to be included.' })
      .exactOptional(),
    unit: z
      .enum(['UNIT_UNSPECIFIED', 'MONTH', 'DAY'])
      .meta({ description: 'The unit used for the duration' })
      .exactOptional(),
  })
  .meta({ description: 'Describes the length of a period of a time.' })

export type GoogleCloudPaymentsResellerSubscriptionV1Duration = z.infer<
  typeof GoogleCloudPaymentsResellerSubscriptionV1DurationSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetailsIntroductoryPricingSpecSchema =
  z
    .object({
      discountAmount: GoogleCloudPaymentsResellerSubscriptionV1AmountSchema.meta({
        description: 'Output only. The discount amount. The value is positive.',
        readOnly: true,
      }).exactOptional(),
      discountRatioMicros: z
        .string()
        .meta({
          description:
            'Output only. The discount percentage in micros. For example, 50,000 represents 5%.',
          readOnly: true,
        })
        .exactOptional(),
      recurrenceCount: z
        .int32()
        .meta({
          description:
            'Output only. Output Only. The duration of an introductory offer in billing cycles.',
          readOnly: true,
        })
        .exactOptional(),
      regionCode: z
        .string()
        .meta({
          description:
            'Output only. 2-letter ISO region code where the product is available in. Ex. "US".',
          readOnly: true,
        })
        .exactOptional(),
    })
    .meta({ description: 'The duration of an introductory pricing promotion.' })

export type GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetailsIntroductoryPricingSpec =
  z.infer<
    typeof GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetailsIntroductoryPricingSpecSchema
  >

export const GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetailsSchema = z
  .object({
    introductoryPricingSpecs: z
      .array(
        GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetailsIntroductoryPricingSpecSchema,
      )
      .meta({ description: 'Specifies the introductory pricing periods.' })
      .exactOptional(),
  })
  .meta({ description: 'The details of a introductory pricing promotion.' })

export type GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetails = z.infer<
  typeof GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetailsSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1SubscriptionPromotionSpecSchema = z
  .object({
    freeTrialDuration: GoogleCloudPaymentsResellerSubscriptionV1DurationSchema.meta({
      description:
        'Output only. The duration of the free trial if the promotion is of type FREE_TRIAL.',
      readOnly: true,
    }).exactOptional(),
    introductoryPricingDetails:
      GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetailsSchema.meta({
        description:
          'Output only. The details of the introductory pricing spec if the promotion is of type INTRODUCTORY_PRICING.',
        readOnly: true,
      }).exactOptional(),
    promotion: z
      .string()
      .meta({
        description:
          "Required. Promotion resource name that identifies a promotion. The format is 'partners/{partner_id}/promotions/{promotion_id}'.",
      })
      .exactOptional(),
    type: z
      .enum([
        'PROMOTION_TYPE_UNSPECIFIED',
        'PROMOTION_TYPE_FREE_TRIAL',
        'PROMOTION_TYPE_INTRODUCTORY_PRICING',
      ])
      .meta({ description: 'Output only. The type of the promotion for the spec.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Describes the spec for one promotion.' })

export type GoogleCloudPaymentsResellerSubscriptionV1SubscriptionPromotionSpec = z.infer<
  typeof GoogleCloudPaymentsResellerSubscriptionV1SubscriptionPromotionSpecSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1ServicePeriodSchema = z
  .object({
    endTime: z
      .string()
      .meta({ description: 'Optional. The end time of the service period. Time is exclusive.' })
      .exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'Required. The start time of the service period. Time is inclusive.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A description of what time period or moment in time the product or service is being delivered over.',
  })

export type GoogleCloudPaymentsResellerSubscriptionV1ServicePeriod = z.infer<
  typeof GoogleCloudPaymentsResellerSubscriptionV1ServicePeriodSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItemOneTimeRecurrenceDetailsSchema =
  z
    .object({
      servicePeriod: GoogleCloudPaymentsResellerSubscriptionV1ServicePeriodSchema.meta({
        description: 'The service period of the ONE_TIME line item.',
      }).exactOptional(),
    })
    .meta({ description: 'Details for a ONE_TIME recurrence line item.' })

export type GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItemOneTimeRecurrenceDetails =
  z.infer<
    typeof GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItemOneTimeRecurrenceDetailsSchema
  >

export const GoogleCloudPaymentsResellerSubscriptionV1GoogleOnePayloadSchema = z
  .object({
    campaigns: z
      .array(z.string())
      .meta({ description: 'Campaign attributed to sales of this subscription.' })
      .exactOptional(),
    offering: z
      .enum([
        'OFFERING_UNSPECIFIED',
        'OFFERING_VAS_BUNDLE',
        'OFFERING_VAS_STANDALONE',
        'OFFERING_HARD_BUNDLE',
        'OFFERING_SOFT_BUNDLE',
      ])
      .meta({
        description: 'The type of offering the subscription was sold by the partner. e.g. VAS.',
      })
      .exactOptional(),
    salesChannel: z
      .enum([
        'CHANNEL_UNSPECIFIED',
        'CHANNEL_RETAIL',
        'CHANNEL_ONLINE_WEB',
        'CHANNEL_ONLINE_ANDROID_APP',
        'CHANNEL_ONLINE_IOS_APP',
      ])
      .meta({ description: 'The type of sales channel through which the subscription was sold.' })
      .exactOptional(),
    storeId: z
      .string()
      .meta({
        description: 'The identifier for the partner store where the subscription was sold.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Payload specific to Google One products.' })

export type GoogleCloudPaymentsResellerSubscriptionV1GoogleOnePayload = z.infer<
  typeof GoogleCloudPaymentsResellerSubscriptionV1GoogleOnePayloadSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1YoutubePayloadSchema = z
  .object({
    partnerEligibilityIds: z
      .array(z.string())
      .meta({ description: 'The list of eligibility_ids which are applicable for the line item.' })
      .exactOptional(),
  })
  .meta({ description: 'Payload specific to Youtube products.' })

export type GoogleCloudPaymentsResellerSubscriptionV1YoutubePayload = z.infer<
  typeof GoogleCloudPaymentsResellerSubscriptionV1YoutubePayloadSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1ProductPayloadSchema = z
  .object({
    googleOnePayload: GoogleCloudPaymentsResellerSubscriptionV1GoogleOnePayloadSchema.meta({
      description: 'Payload specific to Google One products.',
    }).exactOptional(),
    youtubePayload: GoogleCloudPaymentsResellerSubscriptionV1YoutubePayloadSchema.meta({
      description: 'Payload specific to Youtube products.',
    }).exactOptional(),
  })
  .meta({ description: 'Specifies product specific payload.' })

export type GoogleCloudPaymentsResellerSubscriptionV1ProductPayload = z.infer<
  typeof GoogleCloudPaymentsResellerSubscriptionV1ProductPayloadSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItemSchema = z
  .object({
    amount: GoogleCloudPaymentsResellerSubscriptionV1AmountSchema.meta({
      description:
        'Output only. The price of the product/service in this line item. The amount could be the wholesale price, or it can include a cost of sale based on the contract.',
      readOnly: true,
    }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'Output only. Description of this line item.', readOnly: true })
      .exactOptional(),
    lineItemFreeTrialEndTime: z
      .string()
      .meta({
        description:
          'Output only. The free trial end time will be populated after the line item is successfully processed. End time of the line item free trial period, in ISO 8061 format. For example, "2019-08-31T17:28:54.564Z". It will be set the same as createTime if no free trial promotion is specified.',
        readOnly: true,
      })
      .exactOptional(),
    lineItemPromotionSpecs: z
      .array(GoogleCloudPaymentsResellerSubscriptionV1SubscriptionPromotionSpecSchema)
      .meta({
        description:
          'Optional. The promotions applied on the line item. It can be: - a free trial promotion, which overrides the subscription-level free trial promotion. - an introductory pricing promotion. When used as input in Create or Provision API, specify its resource name only.',
      })
      .exactOptional(),
    oneTimeRecurrenceDetails:
      GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItemOneTimeRecurrenceDetailsSchema.meta(
        {
          description: 'Output only. Details only set for a ONE_TIME recurrence line item.',
          readOnly: true,
        },
      ).exactOptional(),
    product: z
      .string()
      .meta({
        description:
          "Required. Product resource name that identifies one the line item The format is 'partners/{partner_id}/products/{product_id}'.",
      })
      .exactOptional(),
    productPayload: GoogleCloudPaymentsResellerSubscriptionV1ProductPayloadSchema.meta({
      description: 'Optional. Product specific payload for this line item.',
    }).exactOptional(),
    recurrenceType: z
      .enum([
        'LINE_ITEM_RECURRENCE_TYPE_UNSPECIFIED',
        'LINE_ITEM_RECURRENCE_TYPE_PERIODIC',
        'LINE_ITEM_RECURRENCE_TYPE_ONE_TIME',
      ])
      .meta({ description: 'Output only. The recurrence type of the line item.', readOnly: true })
      .exactOptional(),
    state: z
      .enum([
        'LINE_ITEM_STATE_UNSPECIFIED',
        'LINE_ITEM_STATE_ACTIVE',
        'LINE_ITEM_STATE_INACTIVE',
        'LINE_ITEM_STATE_NEW',
        'LINE_ITEM_STATE_ACTIVATING',
        'LINE_ITEM_STATE_DEACTIVATING',
        'LINE_ITEM_STATE_WAITING_TO_DEACTIVATE',
        'LINE_ITEM_STATE_OFF_CYCLE_CHARGING',
      ])
      .meta({ description: 'Output only. The state of the line item.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Individual line item definition of a subscription.' })

export type GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItem = z.infer<
  typeof GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItemSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1LocationSchema = z
  .object({
    postalCode: z
      .string()
      .meta({ description: 'The postal code this location refers to. Ex. "94043"' })
      .exactOptional(),
    regionCode: z
      .string()
      .meta({
        description:
          '2-letter ISO region code for current content region. Ex. “US” Please refers to: https://en.wikipedia.org/wiki/ISO_3166-1',
      })
      .exactOptional(),
  })
  .meta({ description: 'Describes a location of an end user.' })

export type GoogleCloudPaymentsResellerSubscriptionV1Location = z.infer<
  typeof GoogleCloudPaymentsResellerSubscriptionV1LocationSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1SubscriptionUpgradeDowngradeDetailsSchema = z
  .object({
    billingCycleSpec: z
      .enum([
        'BILLING_CYCLE_SPEC_UNSPECIFIED',
        'BILLING_CYCLE_SPEC_ALIGN_WITH_PREVIOUS_SUBSCRIPTION',
        'BILLING_CYCLE_SPEC_START_IMMEDIATELY',
      ])
      .meta({
        description:
          'Required. Specifies the billing cycle spec for the new upgraded/downgraded subscription.',
      })
      .exactOptional(),
    previousSubscriptionId: z
      .string()
      .meta({
        description:
          'Required. The previous subscription id to be replaced. This is not the full resource name, use the subscription_id segment only.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Details about the previous subscription that this new subscription upgrades/downgrades from.',
  })

export type GoogleCloudPaymentsResellerSubscriptionV1SubscriptionUpgradeDowngradeDetails = z.infer<
  typeof GoogleCloudPaymentsResellerSubscriptionV1SubscriptionUpgradeDowngradeDetailsSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema = z
  .object({
    cancellationDetails:
      GoogleCloudPaymentsResellerSubscriptionV1SubscriptionCancellationDetailsSchema.meta({
        description:
          'Output only. Describes the details of a cancelled subscription. Only applicable to subscription of state `STATE_CANCELLED`.',
        readOnly: true,
      }).exactOptional(),
    createTime: z
      .string()
      .meta({
        description:
          'Output only. System generated timestamp when the subscription is created. UTC timezone.',
        readOnly: true,
      })
      .exactOptional(),
    cycleEndTime: z
      .string()
      .meta({
        description:
          'Output only. The time at which the subscription is expected to be extended, in ISO 8061 format. UTC timezone. For example: "2019-08-31T17:28:54.564Z"',
        readOnly: true,
      })
      .exactOptional(),
    endUserEntitled: z
      .boolean()
      .meta({
        description: 'Output only. Indicates if the subscription is entitled to the end user.',
        readOnly: true,
      })
      .exactOptional(),
    freeTrialEndTime: z
      .string()
      .meta({
        description:
          'Output only. End of the free trial period, in ISO 8061 format. For example, "2019-08-31T17:28:54.564Z". It will be set the same as createTime if no free trial promotion is specified.',
        readOnly: true,
      })
      .exactOptional(),
    lineItems: z
      .array(GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItemSchema)
      .meta({ description: 'Required. The line items of the subscription.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Optional. Resource name of the subscription. It will have the format of "partners/{partner_id}/subscriptions/{subscription_id}". This is available for authorizeAddon, but otherwise is response only.',
      })
      .exactOptional(),
    partnerUserToken: z
      .string()
      .meta({
        description:
          'Required. Identifier of the end-user in partner’s system. The value is restricted to 63 ASCII characters at the maximum.',
      })
      .exactOptional(),
    processingState: z
      .enum([
        'PROCESSING_STATE_UNSPECIFIED',
        'PROCESSING_STATE_CANCELLING',
        'PROCESSING_STATE_RECURRING',
      ])
      .meta({
        description:
          'Output only. Describes the processing state of the subscription. See more details at [the lifecycle of a subscription](/payments/reseller/subscription/reference/index/Receive.Notifications#payments-subscription-lifecycle).',
        readOnly: true,
      })
      .exactOptional(),
    products: z
      .array(z.string())
      .meta({
        description:
          "Required. Deprecated: consider using `line_items` as the input. Required. Resource name that identifies the purchased products. The format will be 'partners/{partner_id}/products/{product_id}'.",
      })
      .exactOptional(),
    promotionSpecs: z
      .array(GoogleCloudPaymentsResellerSubscriptionV1SubscriptionPromotionSpecSchema)
      .meta({
        description:
          'Optional. Subscription-level promotions. Only free trial is supported on this level. It determines the first renewal time of the subscription to be the end of the free trial period. Specify the promotion resource name only when used as input.',
      })
      .exactOptional(),
    promotions: z
      .array(z.string())
      .meta({
        description:
          "Optional. Deprecated: consider using the top-level `promotion_specs` as the input. Optional. Resource name that identifies one or more promotions that can be applied on the product. A typical promotion for a subscription is Free trial. The format will be 'partners/{partner_id}/promotions/{promotion_id}'.",
      })
      .exactOptional(),
    redirectUri: z
      .string()
      .meta({
        description:
          'Output only. The place where partners should redirect the end-user to after creation. This field might also be populated when creation failed. However, Partners should always prepare a default URL to redirect the user in case this field is empty.',
        readOnly: true,
      })
      .exactOptional(),
    renewalTime: z
      .string()
      .meta({
        description:
          'Output only. The time at which the subscription is expected to be renewed by Google - a new charge will be incurred and the service entitlement will be renewed. A non-immediate cancellation will take place at this time too, before which, the service entitlement for the end user will remain valid. UTC timezone in ISO 8061 format. For example: "2019-08-31T17:28:54.564Z"',
        readOnly: true,
      })
      .exactOptional(),
    serviceLocation: GoogleCloudPaymentsResellerSubscriptionV1LocationSchema.meta({
      description:
        'Required. The location that the service is provided as indicated by the partner.',
    }).exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'STATE_CREATED',
        'STATE_ACTIVE',
        'STATE_CANCELLED',
        'STATE_IN_GRACE_PERIOD',
        'STATE_CANCEL_AT_END_OF_CYCLE',
        'STATE_SUSPENDED',
      ])
      .meta({
        description:
          'Output only. Describes the state of the subscription. See more details at [the lifecycle of a subscription](/payments/reseller/subscription/reference/index/Receive.Notifications#payments-subscription-lifecycle).',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description:
          'Output only. System generated timestamp when the subscription is most recently updated. UTC timezone.',
        readOnly: true,
      })
      .exactOptional(),
    upgradeDowngradeDetails:
      GoogleCloudPaymentsResellerSubscriptionV1SubscriptionUpgradeDowngradeDetailsSchema.meta({
        description:
          'Optional. Details about the previous subscription that this new subscription upgrades/downgrades from. Only populated if this subscription is an upgrade/downgrade from another subscription.',
      }).exactOptional(),
  })
  .meta({ description: 'A Subscription resource managed by 3P Partners.' })

export type GoogleCloudPaymentsResellerSubscriptionV1Subscription = z.infer<
  typeof GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1CancelSubscriptionResponseSchema = z.object({
  subscription: GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema.meta({
    description: 'The cancelled subscription resource.',
  }).exactOptional(),
})

export type GoogleCloudPaymentsResellerSubscriptionV1CancelSubscriptionResponse = z.infer<
  typeof GoogleCloudPaymentsResellerSubscriptionV1CancelSubscriptionResponseSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1EntitleSubscriptionRequestSchema = z
  .object({})
  .meta({
    description:
      'Partner request for entitling the previously provisioned subscription to an end user. The end user identity is inferred from the request OAuth context.',
  })

export type GoogleCloudPaymentsResellerSubscriptionV1EntitleSubscriptionRequest = z.infer<
  typeof GoogleCloudPaymentsResellerSubscriptionV1EntitleSubscriptionRequestSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1EntitleSubscriptionResponseSchema = z.object({
  subscription: GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema.meta({
    description: 'The subscription that has user linked to it.',
  }).exactOptional(),
})

export type GoogleCloudPaymentsResellerSubscriptionV1EntitleSubscriptionResponse = z.infer<
  typeof GoogleCloudPaymentsResellerSubscriptionV1EntitleSubscriptionResponseSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1ExtensionSchema = z
  .object({
    duration: GoogleCloudPaymentsResellerSubscriptionV1DurationSchema.meta({
      description: 'Specifies the period of access the subscription should grant.',
    }).exactOptional(),
    partnerUserToken: z
      .string()
      .meta({ description: 'Required. Identifier of the end-user in partner’s system.' })
      .exactOptional(),
  })
  .meta({ description: 'Describes the details of an extension request.' })

export type GoogleCloudPaymentsResellerSubscriptionV1Extension = z.infer<
  typeof GoogleCloudPaymentsResellerSubscriptionV1ExtensionSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1ExtendSubscriptionRequestSchema = z
  .object({
    extension: GoogleCloudPaymentsResellerSubscriptionV1ExtensionSchema.meta({
      description:
        'Required. Specifies details of the extension. Currently, the duration of the extension must be exactly one billing cycle of the original subscription.',
    }).exactOptional(),
    requestId: z
      .string()
      .meta({
        description:
          'Required. Restricted to 36 ASCII characters. A random UUID is recommended. The idempotency key for the request. The ID generation logic is controlled by the partner. request_id should be the same as on retries of the same request. A different request_id must be used for a extension of a different cycle. A random UUID is recommended.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Request message for extending a Subscription resource. A new recurrence will be made based on the subscription schedule defined by the original product.',
  })

export type GoogleCloudPaymentsResellerSubscriptionV1ExtendSubscriptionRequest = z.infer<
  typeof GoogleCloudPaymentsResellerSubscriptionV1ExtendSubscriptionRequestSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1ExtendSubscriptionResponseSchema = z.object({
  cycleEndTime: z
    .string()
    .meta({
      description:
        'The time at which the subscription is expected to be extended, in ISO 8061 format. UTC timezone. Example, "cycleEndTime":"2019-08-31T17:28:54.564Z"',
    })
    .exactOptional(),
  freeTrialEndTime: z
    .string()
    .meta({
      description:
        'End of the free trial period, in ISO 8061 format. UTC timezone. Example, "freeTrialEndTime":"2019-08-31T17:28:54.564Z" This time will be set the same as initial subscription creation time if no free trial period is offered to the partner.',
    })
    .exactOptional(),
  renewalTime: z
    .string()
    .meta({
      description:
        'Output only. The time at which the subscription is expected to be renewed by Google - a new charge will be incurred and the service entitlement will be renewed. A non-immediate cancellation will take place at this time too, before which, the service entitlement for the end user will remain valid. UTC timezone in ISO 8061 format. For example: "2019-08-31T17:28:54.564Z"',
      readOnly: true,
    })
    .exactOptional(),
})

export type GoogleCloudPaymentsResellerSubscriptionV1ExtendSubscriptionResponse = z.infer<
  typeof GoogleCloudPaymentsResellerSubscriptionV1ExtendSubscriptionResponseSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsRequestSchema =
  z.object({
    filter: z
      .string()
      .meta({
        description:
          'Optional. Specifies the filters for the promotion results. The syntax is defined in https://google.aip.dev/160 with the following caveats: - Only the following features are supported: - Logical operator `AND` - Comparison operator `=` (no wildcards `*`) - Traversal operator `.` - Has operator `:` (no wildcards `*`) - Only the following fields are supported: - `applicableProducts` - `regionCodes` - `youtubePayload.partnerEligibilityId` - `youtubePayload.postalCode` - Unless explicitly mentioned above, other features are not supported. Example: `applicableProducts:partners/partner1/products/product1 AND regionCodes:US AND youtubePayload.postalCode=94043 AND youtubePayload.partnerEligibilityId=eligibility-id`',
      })
      .exactOptional(),
    pageSize: z
      .int32()
      .meta({
        description:
          'Optional. The maximum number of promotions to return. The service may return fewer than this value. If unspecified, at most 50 products will be returned. The maximum value is 1000; values above 1000 will be coerced to 1000.',
      })
      .exactOptional(),
    pageToken: z
      .string()
      .meta({
        description:
          'Optional. A page token, received from a previous `ListPromotions` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `ListPromotions` must match the call that provided the page token.',
      })
      .exactOptional(),
  })

export type GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsRequest = z.infer<
  typeof GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsRequestSchema
>

export const GoogleTypeLocalizedTextSchema = z
  .object({
    languageCode: z
      .string()
      .meta({
        description:
          'The text\'s BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      })
      .exactOptional(),
    text: z
      .string()
      .meta({
        description: "Localized string in the language corresponding to `language_code' below.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Localized variant of a text in a particular language.' })

export type GoogleTypeLocalizedText = z.infer<typeof GoogleTypeLocalizedTextSchema>

export const GoogleCloudPaymentsResellerSubscriptionV1PromotionSchema = z
  .object({
    applicableProducts: z
      .array(z.string())
      .meta({
        description: 'Output only. The product ids this promotion can be applied to.',
        readOnly: true,
      })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description:
          'Optional. Specifies the end time (exclusive) of the period that the promotion is available in. If unset, the promotion is available indefinitely.',
      })
      .exactOptional(),
    freeTrialDuration: GoogleCloudPaymentsResellerSubscriptionV1DurationSchema.meta({
      description:
        'Optional. Specifies the duration of the free trial of the subscription when promotion_type is PROMOTION_TYPE_FREE_TRIAL',
    }).exactOptional(),
    introductoryPricingDetails:
      GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetailsSchema.meta({
        description:
          'Optional. Specifies the introductory pricing details when the promotion_type is PROMOTION_TYPE_INTRODUCTORY_PRICING.',
      }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. Response only. Resource name of the subscription promotion. It will have the format of "partners/{partner_id}/promotion/{promotion_id}"',
        readOnly: true,
      })
      .exactOptional(),
    promotionType: z
      .enum([
        'PROMOTION_TYPE_UNSPECIFIED',
        'PROMOTION_TYPE_FREE_TRIAL',
        'PROMOTION_TYPE_INTRODUCTORY_PRICING',
      ])
      .meta({
        description: 'Output only. Output Only. Specifies the type of the promotion.',
        readOnly: true,
      })
      .exactOptional(),
    regionCodes: z
      .array(z.string())
      .meta({
        description:
          'Output only. 2-letter ISO region code where the promotion is available in. Ex. "US" Please refers to: https://en.wikipedia.org/wiki/ISO_3166-1',
        readOnly: true,
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          'Optional. Specifies the start time (inclusive) of the period that the promotion is available in.',
      })
      .exactOptional(),
    titles: z
      .array(GoogleTypeLocalizedTextSchema)
      .meta({
        description: 'Output only. Localized human readable name of the promotion.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A Promotion resource that defines a promotion for a subscription that can be resold.',
  })

export type GoogleCloudPaymentsResellerSubscriptionV1Promotion = z.infer<
  typeof GoogleCloudPaymentsResellerSubscriptionV1PromotionSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is empty, there are no subsequent pages.',
      })
      .exactOptional(),
    promotions: z
      .array(GoogleCloudPaymentsResellerSubscriptionV1PromotionSchema)
      .meta({ description: 'The promotions for the current user.' })
      .exactOptional(),
  })
  .meta({ description: 'Response containing the found promotions for the current user.' })

export type GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsResponse = z.infer<
  typeof GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsResponseSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1ProductPriceConfigSchema = z
  .object({
    amount: GoogleCloudPaymentsResellerSubscriptionV1AmountSchema.meta({
      description: 'Output only. The price in the region.',
      readOnly: true,
    }).exactOptional(),
    regionCode: z
      .string()
      .meta({
        description:
          'Output only. 2-letter ISO region code where the product is available in. Ex. "US".',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Configs the prices in an available region.' })

export type GoogleCloudPaymentsResellerSubscriptionV1ProductPriceConfig = z.infer<
  typeof GoogleCloudPaymentsResellerSubscriptionV1ProductPriceConfigSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1ProductSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Output only. Response only. Resource name of the product. It will have the format of "partners/{partner_id}/products/{product_id}"',
        readOnly: true,
      })
      .exactOptional(),
    priceConfigs: z
      .array(GoogleCloudPaymentsResellerSubscriptionV1ProductPriceConfigSchema)
      .meta({
        description: 'Output only. Price configs for the product in the available regions.',
        readOnly: true,
      })
      .exactOptional(),
    regionCodes: z
      .array(z.string())
      .meta({
        description:
          'Output only. 2-letter ISO region code where the product is available in. Ex. "US" Please refers to: https://en.wikipedia.org/wiki/ISO_3166-1',
        readOnly: true,
      })
      .exactOptional(),
    subscriptionBillingCycleDuration: GoogleCloudPaymentsResellerSubscriptionV1DurationSchema.meta({
      description: 'Output only. Specifies the length of the billing cycle of the subscription.',
      readOnly: true,
    }).exactOptional(),
    titles: z
      .array(GoogleTypeLocalizedTextSchema)
      .meta({
        description: 'Output only. Localized human readable name of the product.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description: 'A Product resource that defines a subscription service that can be resold.',
  })

export type GoogleCloudPaymentsResellerSubscriptionV1Product = z.infer<
  typeof GoogleCloudPaymentsResellerSubscriptionV1ProductSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1ListProductsResponseSchema = z.object({
  nextPageToken: z
    .string()
    .meta({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is empty, there are no subsequent pages.',
    })
    .exactOptional(),
  products: z
    .array(GoogleCloudPaymentsResellerSubscriptionV1ProductSchema)
    .meta({ description: 'The products for the specified partner.' })
    .exactOptional(),
})

export type GoogleCloudPaymentsResellerSubscriptionV1ListProductsResponse = z.infer<
  typeof GoogleCloudPaymentsResellerSubscriptionV1ListProductsResponseSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1ListPromotionsResponseSchema = z.object({
  nextPageToken: z
    .string()
    .meta({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is empty, there are no subsequent pages.',
    })
    .exactOptional(),
  promotions: z
    .array(GoogleCloudPaymentsResellerSubscriptionV1PromotionSchema)
    .meta({ description: 'The promotions for the specified partner.' })
    .exactOptional(),
})

export type GoogleCloudPaymentsResellerSubscriptionV1ListPromotionsResponse = z.infer<
  typeof GoogleCloudPaymentsResellerSubscriptionV1ListPromotionsResponseSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1UndoCancelSubscriptionRequestSchema = z
  .object({})
  .meta({ description: 'Request to revoke a cancellation request.' })

export type GoogleCloudPaymentsResellerSubscriptionV1UndoCancelSubscriptionRequest = z.infer<
  typeof GoogleCloudPaymentsResellerSubscriptionV1UndoCancelSubscriptionRequestSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1UndoCancelSubscriptionResponseSchema = z
  .object({
    subscription: GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema.meta({
      description: 'The updated subscription resource.',
    }).exactOptional(),
  })
  .meta({ description: 'Response that contains the updated subscription resource.' })

export type GoogleCloudPaymentsResellerSubscriptionV1UndoCancelSubscriptionResponse = z.infer<
  typeof GoogleCloudPaymentsResellerSubscriptionV1UndoCancelSubscriptionResponseSchema
>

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

export const getV1NameHandler = defineHandler({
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
  response: GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema,
})

export const postV1NameCancelHandler = defineHandler({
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
  json: GoogleCloudPaymentsResellerSubscriptionV1CancelSubscriptionRequestSchema,
  response: GoogleCloudPaymentsResellerSubscriptionV1CancelSubscriptionResponseSchema,
})

export const postV1NameEntitleHandler = defineHandler({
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
  json: GoogleCloudPaymentsResellerSubscriptionV1EntitleSubscriptionRequestSchema,
  response: GoogleCloudPaymentsResellerSubscriptionV1EntitleSubscriptionResponseSchema,
})

export const postV1NameExtendHandler = defineHandler({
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
  json: GoogleCloudPaymentsResellerSubscriptionV1ExtendSubscriptionRequestSchema,
  response: GoogleCloudPaymentsResellerSubscriptionV1ExtendSubscriptionResponseSchema,
})

export const postV1NameUndoCancelHandler = defineHandler({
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
  json: GoogleCloudPaymentsResellerSubscriptionV1UndoCancelSubscriptionRequestSchema,
  response: GoogleCloudPaymentsResellerSubscriptionV1UndoCancelSubscriptionResponseSchema,
})

export const getV1ParentProductsHandler = defineHandler({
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
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudPaymentsResellerSubscriptionV1ListProductsResponseSchema,
})

export const getV1ParentPromotionsHandler = defineHandler({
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
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudPaymentsResellerSubscriptionV1ListPromotionsResponseSchema,
})

export const postV1ParentPromotionsFindEligibleHandler = defineHandler({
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
  json: GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsRequestSchema,
  response: GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsResponseSchema,
})

export const postV1ParentSubscriptionsHandler = defineHandler({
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
    subscriptionId: z.string().exactOptional(),
  }),
  json: GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema,
  response: GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema,
})

export const postV1ParentSubscriptionsProvisionHandler = defineHandler({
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
    subscriptionId: z.string().exactOptional(),
  }),
  json: GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema,
  response: GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema,
})
