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

export const GoogleCloudPaymentsResellerSubscriptionV1AmountSchema = Type.Object(
  {
    amountMicros: Type.Optional(
      Type.String({
        description: 'Required. Amount in micros (1_000_000 micros = 1 currency unit)',
      }),
    ),
    currencyCode: Type.Optional(
      Type.String({
        description:
          'Required. Currency codes in accordance with [ISO-4217 Currency Codes] (https://en.wikipedia.org/wiki/ISO_4217). For example, USD.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudPaymentsResellerSubscriptionV1Amount',
    description: 'Describes the amount unit including the currency code.',
  },
)

export type GoogleCloudPaymentsResellerSubscriptionV1Amount = Static<
  typeof GoogleCloudPaymentsResellerSubscriptionV1AmountSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1CancelSubscriptionRequestSchema = Type.Object(
  {
    cancelImmediately: Type.Optional(
      Type.Boolean({
        description:
          'Optional. If true, Google will cancel the subscription immediately, and may or may not (based on the contract) issue a prorated refund for the remainder of the billing cycle. Otherwise, Google defers the cancelation at renewal_time, and will not issue a refund.',
      }),
    ),
    cancellationReason: Type.Optional(
      Type.Union(
        [
          Type.Literal('CANCELLATION_REASON_UNSPECIFIED'),
          Type.Literal('CANCELLATION_REASON_FRAUD'),
          Type.Literal('CANCELLATION_REASON_REMORSE'),
          Type.Literal('CANCELLATION_REASON_ACCIDENTAL_PURCHASE'),
          Type.Literal('CANCELLATION_REASON_PAST_DUE'),
          Type.Literal('CANCELLATION_REASON_ACCOUNT_CLOSED'),
          Type.Literal('CANCELLATION_REASON_UPGRADE_DOWNGRADE'),
          Type.Literal('CANCELLATION_REASON_USER_DELINQUENCY'),
          Type.Literal('CANCELLATION_REASON_SYSTEM_ERROR'),
          Type.Literal('CANCELLATION_REASON_OTHER'),
        ],
        { description: 'Specifies the reason for the cancellation.' },
      ),
    ),
  },
  { ref: 'GoogleCloudPaymentsResellerSubscriptionV1CancelSubscriptionRequest' },
)

export type GoogleCloudPaymentsResellerSubscriptionV1CancelSubscriptionRequest = Static<
  typeof GoogleCloudPaymentsResellerSubscriptionV1CancelSubscriptionRequestSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1SubscriptionCancellationDetailsSchema =
  Type.Object(
    {
      reason: Type.Optional(
        Type.Union(
          [
            Type.Literal('CANCELLATION_REASON_UNSPECIFIED'),
            Type.Literal('CANCELLATION_REASON_FRAUD'),
            Type.Literal('CANCELLATION_REASON_REMORSE'),
            Type.Literal('CANCELLATION_REASON_ACCIDENTAL_PURCHASE'),
            Type.Literal('CANCELLATION_REASON_PAST_DUE'),
            Type.Literal('CANCELLATION_REASON_ACCOUNT_CLOSED'),
            Type.Literal('CANCELLATION_REASON_UPGRADE_DOWNGRADE'),
            Type.Literal('CANCELLATION_REASON_USER_DELINQUENCY'),
            Type.Literal('CANCELLATION_REASON_SYSTEM_ERROR'),
            Type.Literal('CANCELLATION_REASON_OTHER'),
          ],
          { description: 'The reason of the cancellation.' },
        ),
      ),
    },
    {
      ref: 'GoogleCloudPaymentsResellerSubscriptionV1SubscriptionCancellationDetails',
      description: 'Describes the details of a cancelled or cancelling subscription.',
    },
  )

export type GoogleCloudPaymentsResellerSubscriptionV1SubscriptionCancellationDetails = Static<
  typeof GoogleCloudPaymentsResellerSubscriptionV1SubscriptionCancellationDetailsSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1DurationSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer({ description: 'number of duration units to be included.' })),
    unit: Type.Optional(
      Type.Union([Type.Literal('UNIT_UNSPECIFIED'), Type.Literal('MONTH'), Type.Literal('DAY')], {
        description: 'The unit used for the duration',
      }),
    ),
  },
  {
    ref: 'GoogleCloudPaymentsResellerSubscriptionV1Duration',
    description: 'Describes the length of a period of a time.',
  },
)

export type GoogleCloudPaymentsResellerSubscriptionV1Duration = Static<
  typeof GoogleCloudPaymentsResellerSubscriptionV1DurationSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetailsIntroductoryPricingSpecSchema =
  Type.Object(
    {
      discountAmount: Type.Optional(GoogleCloudPaymentsResellerSubscriptionV1AmountSchema),
      discountRatioMicros: Type.Optional(
        Type.String({
          description:
            'Output only. The discount percentage in micros. For example, 50,000 represents 5%.',
          readOnly: true,
        }),
      ),
      recurrenceCount: Type.Optional(
        Type.Integer({
          description:
            'Output only. Output Only. The duration of an introductory offer in billing cycles.',
          readOnly: true,
        }),
      ),
      regionCode: Type.Optional(
        Type.String({
          description:
            'Output only. 2-letter ISO region code where the product is available in. Ex. "US".',
          readOnly: true,
        }),
      ),
    },
    {
      ref: 'GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetailsIntroductoryPricingSpec',
      description: 'The duration of an introductory pricing promotion.',
    },
  )

export type GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetailsIntroductoryPricingSpec =
  Static<
    typeof GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetailsIntroductoryPricingSpecSchema
  >

export const GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetailsSchema =
  Type.Object(
    {
      introductoryPricingSpecs: Type.Optional(
        Type.Array(
          GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetailsIntroductoryPricingSpecSchema,
          { description: 'Specifies the introductory pricing periods.' },
        ),
      ),
    },
    {
      ref: 'GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetails',
      description: 'The details of a introductory pricing promotion.',
    },
  )

export type GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetails = Static<
  typeof GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetailsSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1SubscriptionPromotionSpecSchema = Type.Object(
  {
    freeTrialDuration: Type.Optional(GoogleCloudPaymentsResellerSubscriptionV1DurationSchema),
    introductoryPricingDetails: Type.Optional(
      GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetailsSchema,
    ),
    promotion: Type.Optional(
      Type.String({
        description:
          "Required. Promotion resource name that identifies a promotion. The format is 'partners/{partner_id}/promotions/{promotion_id}'.",
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROMOTION_TYPE_UNSPECIFIED'),
          Type.Literal('PROMOTION_TYPE_FREE_TRIAL'),
          Type.Literal('PROMOTION_TYPE_INTRODUCTORY_PRICING'),
        ],
        { description: 'Output only. The type of the promotion for the spec.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'GoogleCloudPaymentsResellerSubscriptionV1SubscriptionPromotionSpec',
    description: 'Describes the spec for one promotion.',
  },
)

export type GoogleCloudPaymentsResellerSubscriptionV1SubscriptionPromotionSpec = Static<
  typeof GoogleCloudPaymentsResellerSubscriptionV1SubscriptionPromotionSpecSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1ServicePeriodSchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({
        description: 'Optional. The end time of the service period. Time is exclusive.',
      }),
    ),
    startTime: Type.Optional(
      Type.String({
        description: 'Required. The start time of the service period. Time is inclusive.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudPaymentsResellerSubscriptionV1ServicePeriod',
    description:
      'A description of what time period or moment in time the product or service is being delivered over.',
  },
)

export type GoogleCloudPaymentsResellerSubscriptionV1ServicePeriod = Static<
  typeof GoogleCloudPaymentsResellerSubscriptionV1ServicePeriodSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItemOneTimeRecurrenceDetailsSchema =
  Type.Object(
    { servicePeriod: Type.Optional(GoogleCloudPaymentsResellerSubscriptionV1ServicePeriodSchema) },
    {
      ref: 'GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItemOneTimeRecurrenceDetails',
      description: 'Details for a ONE_TIME recurrence line item.',
    },
  )

export type GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItemOneTimeRecurrenceDetails =
  Static<
    typeof GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItemOneTimeRecurrenceDetailsSchema
  >

export const GoogleCloudPaymentsResellerSubscriptionV1GoogleOnePayloadSchema = Type.Object(
  {
    campaigns: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Campaign attributed to sales of this subscription.',
      }),
    ),
    offering: Type.Optional(
      Type.Union(
        [
          Type.Literal('OFFERING_UNSPECIFIED'),
          Type.Literal('OFFERING_VAS_BUNDLE'),
          Type.Literal('OFFERING_VAS_STANDALONE'),
          Type.Literal('OFFERING_HARD_BUNDLE'),
          Type.Literal('OFFERING_SOFT_BUNDLE'),
        ],
        { description: 'The type of offering the subscription was sold by the partner. e.g. VAS.' },
      ),
    ),
    salesChannel: Type.Optional(
      Type.Union(
        [
          Type.Literal('CHANNEL_UNSPECIFIED'),
          Type.Literal('CHANNEL_RETAIL'),
          Type.Literal('CHANNEL_ONLINE_WEB'),
          Type.Literal('CHANNEL_ONLINE_ANDROID_APP'),
          Type.Literal('CHANNEL_ONLINE_IOS_APP'),
        ],
        { description: 'The type of sales channel through which the subscription was sold.' },
      ),
    ),
    storeId: Type.Optional(
      Type.String({
        description: 'The identifier for the partner store where the subscription was sold.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudPaymentsResellerSubscriptionV1GoogleOnePayload',
    description: 'Payload specific to Google One products.',
  },
)

export type GoogleCloudPaymentsResellerSubscriptionV1GoogleOnePayload = Static<
  typeof GoogleCloudPaymentsResellerSubscriptionV1GoogleOnePayloadSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1YoutubePayloadSchema = Type.Object(
  {
    partnerEligibilityIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The list of eligibility_ids which are applicable for the line item.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudPaymentsResellerSubscriptionV1YoutubePayload',
    description: 'Payload specific to Youtube products.',
  },
)

export type GoogleCloudPaymentsResellerSubscriptionV1YoutubePayload = Static<
  typeof GoogleCloudPaymentsResellerSubscriptionV1YoutubePayloadSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1ProductPayloadSchema = Type.Object(
  {
    googleOnePayload: Type.Optional(
      GoogleCloudPaymentsResellerSubscriptionV1GoogleOnePayloadSchema,
    ),
    youtubePayload: Type.Optional(GoogleCloudPaymentsResellerSubscriptionV1YoutubePayloadSchema),
  },
  {
    ref: 'GoogleCloudPaymentsResellerSubscriptionV1ProductPayload',
    description: 'Specifies product specific payload.',
  },
)

export type GoogleCloudPaymentsResellerSubscriptionV1ProductPayload = Static<
  typeof GoogleCloudPaymentsResellerSubscriptionV1ProductPayloadSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItemSchema = Type.Object(
  {
    amount: Type.Optional(GoogleCloudPaymentsResellerSubscriptionV1AmountSchema),
    description: Type.Optional(
      Type.String({ description: 'Output only. Description of this line item.', readOnly: true }),
    ),
    lineItemFreeTrialEndTime: Type.Optional(
      Type.String({
        description:
          'Output only. The free trial end time will be populated after the line item is successfully processed. End time of the line item free trial period, in ISO 8061 format. For example, "2019-08-31T17:28:54.564Z". It will be set the same as createTime if no free trial promotion is specified.',
        readOnly: true,
      }),
    ),
    lineItemPromotionSpecs: Type.Optional(
      Type.Array(GoogleCloudPaymentsResellerSubscriptionV1SubscriptionPromotionSpecSchema, {
        description:
          'Optional. The promotions applied on the line item. It can be: - a free trial promotion, which overrides the subscription-level free trial promotion. - an introductory pricing promotion. When used as input in Create or Provision API, specify its resource name only.',
      }),
    ),
    oneTimeRecurrenceDetails: Type.Optional(
      GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItemOneTimeRecurrenceDetailsSchema,
    ),
    product: Type.Optional(
      Type.String({
        description:
          "Required. Product resource name that identifies one the line item The format is 'partners/{partner_id}/products/{product_id}'.",
      }),
    ),
    productPayload: Type.Optional(GoogleCloudPaymentsResellerSubscriptionV1ProductPayloadSchema),
    recurrenceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('LINE_ITEM_RECURRENCE_TYPE_UNSPECIFIED'),
          Type.Literal('LINE_ITEM_RECURRENCE_TYPE_PERIODIC'),
          Type.Literal('LINE_ITEM_RECURRENCE_TYPE_ONE_TIME'),
        ],
        { description: 'Output only. The recurrence type of the line item.', readOnly: true },
      ),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('LINE_ITEM_STATE_UNSPECIFIED'),
          Type.Literal('LINE_ITEM_STATE_ACTIVE'),
          Type.Literal('LINE_ITEM_STATE_INACTIVE'),
          Type.Literal('LINE_ITEM_STATE_NEW'),
          Type.Literal('LINE_ITEM_STATE_ACTIVATING'),
          Type.Literal('LINE_ITEM_STATE_DEACTIVATING'),
          Type.Literal('LINE_ITEM_STATE_WAITING_TO_DEACTIVATE'),
          Type.Literal('LINE_ITEM_STATE_OFF_CYCLE_CHARGING'),
        ],
        { description: 'Output only. The state of the line item.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItem',
    description: 'Individual line item definition of a subscription.',
  },
)

export type GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItem = Static<
  typeof GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItemSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1LocationSchema = Type.Object(
  {
    postalCode: Type.Optional(
      Type.String({ description: 'The postal code this location refers to. Ex. "94043"' }),
    ),
    regionCode: Type.Optional(
      Type.String({
        description:
          '2-letter ISO region code for current content region. Ex. “US” Please refers to: https://en.wikipedia.org/wiki/ISO_3166-1',
      }),
    ),
  },
  {
    ref: 'GoogleCloudPaymentsResellerSubscriptionV1Location',
    description: 'Describes a location of an end user.',
  },
)

export type GoogleCloudPaymentsResellerSubscriptionV1Location = Static<
  typeof GoogleCloudPaymentsResellerSubscriptionV1LocationSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1SubscriptionUpgradeDowngradeDetailsSchema =
  Type.Object(
    {
      billingCycleSpec: Type.Optional(
        Type.Union(
          [
            Type.Literal('BILLING_CYCLE_SPEC_UNSPECIFIED'),
            Type.Literal('BILLING_CYCLE_SPEC_ALIGN_WITH_PREVIOUS_SUBSCRIPTION'),
            Type.Literal('BILLING_CYCLE_SPEC_START_IMMEDIATELY'),
          ],
          {
            description:
              'Required. Specifies the billing cycle spec for the new upgraded/downgraded subscription.',
          },
        ),
      ),
      previousSubscriptionId: Type.Optional(
        Type.String({
          description:
            'Required. The previous subscription id to be replaced. This is not the full resource name, use the subscription_id segment only.',
        }),
      ),
    },
    {
      ref: 'GoogleCloudPaymentsResellerSubscriptionV1SubscriptionUpgradeDowngradeDetails',
      description:
        'Details about the previous subscription that this new subscription upgrades/downgrades from.',
    },
  )

export type GoogleCloudPaymentsResellerSubscriptionV1SubscriptionUpgradeDowngradeDetails = Static<
  typeof GoogleCloudPaymentsResellerSubscriptionV1SubscriptionUpgradeDowngradeDetailsSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema = Type.Object(
  {
    cancellationDetails: Type.Optional(
      GoogleCloudPaymentsResellerSubscriptionV1SubscriptionCancellationDetailsSchema,
    ),
    createTime: Type.Optional(
      Type.String({
        description:
          'Output only. System generated timestamp when the subscription is created. UTC timezone.',
        readOnly: true,
      }),
    ),
    cycleEndTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time at which the subscription is expected to be extended, in ISO 8061 format. UTC timezone. For example: "2019-08-31T17:28:54.564Z"',
        readOnly: true,
      }),
    ),
    endUserEntitled: Type.Optional(
      Type.Boolean({
        description: 'Output only. Indicates if the subscription is entitled to the end user.',
        readOnly: true,
      }),
    ),
    freeTrialEndTime: Type.Optional(
      Type.String({
        description:
          'Output only. End of the free trial period, in ISO 8061 format. For example, "2019-08-31T17:28:54.564Z". It will be set the same as createTime if no free trial promotion is specified.',
        readOnly: true,
      }),
    ),
    lineItems: Type.Optional(
      Type.Array(GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItemSchema, {
        description: 'Required. The line items of the subscription.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Optional. Resource name of the subscription. It will have the format of "partners/{partner_id}/subscriptions/{subscription_id}". This is available for authorizeAddon, but otherwise is response only.',
      }),
    ),
    partnerUserToken: Type.Optional(
      Type.String({
        description:
          'Required. Identifier of the end-user in partner’s system. The value is restricted to 63 ASCII characters at the maximum.',
      }),
    ),
    processingState: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROCESSING_STATE_UNSPECIFIED'),
          Type.Literal('PROCESSING_STATE_CANCELLING'),
          Type.Literal('PROCESSING_STATE_RECURRING'),
        ],
        {
          description:
            'Output only. Describes the processing state of the subscription. See more details at [the lifecycle of a subscription](/payments/reseller/subscription/reference/index/Receive.Notifications#payments-subscription-lifecycle).',
          readOnly: true,
        },
      ),
    ),
    products: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Required. Deprecated: consider using `line_items` as the input. Required. Resource name that identifies the purchased products. The format will be 'partners/{partner_id}/products/{product_id}'.",
      }),
    ),
    promotionSpecs: Type.Optional(
      Type.Array(GoogleCloudPaymentsResellerSubscriptionV1SubscriptionPromotionSpecSchema, {
        description:
          'Optional. Subscription-level promotions. Only free trial is supported on this level. It determines the first renewal time of the subscription to be the end of the free trial period. Specify the promotion resource name only when used as input.',
      }),
    ),
    promotions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Optional. Deprecated: consider using the top-level `promotion_specs` as the input. Optional. Resource name that identifies one or more promotions that can be applied on the product. A typical promotion for a subscription is Free trial. The format will be 'partners/{partner_id}/promotions/{promotion_id}'.",
      }),
    ),
    redirectUri: Type.Optional(
      Type.String({
        description:
          'Output only. The place where partners should redirect the end-user to after creation. This field might also be populated when creation failed. However, Partners should always prepare a default URL to redirect the user in case this field is empty.',
        readOnly: true,
      }),
    ),
    renewalTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time at which the subscription is expected to be renewed by Google - a new charge will be incurred and the service entitlement will be renewed. A non-immediate cancellation will take place at this time too, before which, the service entitlement for the end user will remain valid. UTC timezone in ISO 8061 format. For example: "2019-08-31T17:28:54.564Z"',
        readOnly: true,
      }),
    ),
    serviceLocation: Type.Optional(GoogleCloudPaymentsResellerSubscriptionV1LocationSchema),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('STATE_CREATED'),
          Type.Literal('STATE_ACTIVE'),
          Type.Literal('STATE_CANCELLED'),
          Type.Literal('STATE_IN_GRACE_PERIOD'),
          Type.Literal('STATE_CANCEL_AT_END_OF_CYCLE'),
          Type.Literal('STATE_SUSPENDED'),
        ],
        {
          description:
            'Output only. Describes the state of the subscription. See more details at [the lifecycle of a subscription](/payments/reseller/subscription/reference/index/Receive.Notifications#payments-subscription-lifecycle).',
          readOnly: true,
        },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({
        description:
          'Output only. System generated timestamp when the subscription is most recently updated. UTC timezone.',
        readOnly: true,
      }),
    ),
    upgradeDowngradeDetails: Type.Optional(
      GoogleCloudPaymentsResellerSubscriptionV1SubscriptionUpgradeDowngradeDetailsSchema,
    ),
  },
  {
    ref: 'GoogleCloudPaymentsResellerSubscriptionV1Subscription',
    description: 'A Subscription resource managed by 3P Partners.',
  },
)

export type GoogleCloudPaymentsResellerSubscriptionV1Subscription = Static<
  typeof GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1CancelSubscriptionResponseSchema =
  Type.Object(
    { subscription: Type.Optional(GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema) },
    { ref: 'GoogleCloudPaymentsResellerSubscriptionV1CancelSubscriptionResponse' },
  )

export type GoogleCloudPaymentsResellerSubscriptionV1CancelSubscriptionResponse = Static<
  typeof GoogleCloudPaymentsResellerSubscriptionV1CancelSubscriptionResponseSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1EntitleSubscriptionRequestSchema =
  Type.Object(
    {},
    {
      ref: 'GoogleCloudPaymentsResellerSubscriptionV1EntitleSubscriptionRequest',
      description:
        'Partner request for entitling the previously provisioned subscription to an end user. The end user identity is inferred from the request OAuth context.',
    },
  )

export type GoogleCloudPaymentsResellerSubscriptionV1EntitleSubscriptionRequest = Static<
  typeof GoogleCloudPaymentsResellerSubscriptionV1EntitleSubscriptionRequestSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1EntitleSubscriptionResponseSchema =
  Type.Object(
    { subscription: Type.Optional(GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema) },
    { ref: 'GoogleCloudPaymentsResellerSubscriptionV1EntitleSubscriptionResponse' },
  )

export type GoogleCloudPaymentsResellerSubscriptionV1EntitleSubscriptionResponse = Static<
  typeof GoogleCloudPaymentsResellerSubscriptionV1EntitleSubscriptionResponseSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1ExtensionSchema = Type.Object(
  {
    duration: Type.Optional(GoogleCloudPaymentsResellerSubscriptionV1DurationSchema),
    partnerUserToken: Type.Optional(
      Type.String({ description: 'Required. Identifier of the end-user in partner’s system.' }),
    ),
  },
  {
    ref: 'GoogleCloudPaymentsResellerSubscriptionV1Extension',
    description: 'Describes the details of an extension request.',
  },
)

export type GoogleCloudPaymentsResellerSubscriptionV1Extension = Static<
  typeof GoogleCloudPaymentsResellerSubscriptionV1ExtensionSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1ExtendSubscriptionRequestSchema = Type.Object(
  {
    extension: Type.Optional(GoogleCloudPaymentsResellerSubscriptionV1ExtensionSchema),
    requestId: Type.Optional(
      Type.String({
        description:
          'Required. Restricted to 36 ASCII characters. A random UUID is recommended. The idempotency key for the request. The ID generation logic is controlled by the partner. request_id should be the same as on retries of the same request. A different request_id must be used for a extension of a different cycle. A random UUID is recommended.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudPaymentsResellerSubscriptionV1ExtendSubscriptionRequest',
    description:
      'Request message for extending a Subscription resource. A new recurrence will be made based on the subscription schedule defined by the original product.',
  },
)

export type GoogleCloudPaymentsResellerSubscriptionV1ExtendSubscriptionRequest = Static<
  typeof GoogleCloudPaymentsResellerSubscriptionV1ExtendSubscriptionRequestSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1ExtendSubscriptionResponseSchema =
  Type.Object(
    {
      cycleEndTime: Type.Optional(
        Type.String({
          description:
            'The time at which the subscription is expected to be extended, in ISO 8061 format. UTC timezone. Example, "cycleEndTime":"2019-08-31T17:28:54.564Z"',
        }),
      ),
      freeTrialEndTime: Type.Optional(
        Type.String({
          description:
            'End of the free trial period, in ISO 8061 format. UTC timezone. Example, "freeTrialEndTime":"2019-08-31T17:28:54.564Z" This time will be set the same as initial subscription creation time if no free trial period is offered to the partner.',
        }),
      ),
      renewalTime: Type.Optional(
        Type.String({
          description:
            'Output only. The time at which the subscription is expected to be renewed by Google - a new charge will be incurred and the service entitlement will be renewed. A non-immediate cancellation will take place at this time too, before which, the service entitlement for the end user will remain valid. UTC timezone in ISO 8061 format. For example: "2019-08-31T17:28:54.564Z"',
          readOnly: true,
        }),
      ),
    },
    { ref: 'GoogleCloudPaymentsResellerSubscriptionV1ExtendSubscriptionResponse' },
  )

export type GoogleCloudPaymentsResellerSubscriptionV1ExtendSubscriptionResponse = Static<
  typeof GoogleCloudPaymentsResellerSubscriptionV1ExtendSubscriptionResponseSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsRequestSchema =
  Type.Object(
    {
      filter: Type.Optional(
        Type.String({
          description:
            'Optional. Specifies the filters for the promotion results. The syntax is defined in https://google.aip.dev/160 with the following caveats: - Only the following features are supported: - Logical operator `AND` - Comparison operator `=` (no wildcards `*`) - Traversal operator `.` - Has operator `:` (no wildcards `*`) - Only the following fields are supported: - `applicableProducts` - `regionCodes` - `youtubePayload.partnerEligibilityId` - `youtubePayload.postalCode` - Unless explicitly mentioned above, other features are not supported. Example: `applicableProducts:partners/partner1/products/product1 AND regionCodes:US AND youtubePayload.postalCode=94043 AND youtubePayload.partnerEligibilityId=eligibility-id`',
        }),
      ),
      pageSize: Type.Optional(
        Type.Integer({
          description:
            'Optional. The maximum number of promotions to return. The service may return fewer than this value. If unspecified, at most 50 products will be returned. The maximum value is 1000; values above 1000 will be coerced to 1000.',
        }),
      ),
      pageToken: Type.Optional(
        Type.String({
          description:
            'Optional. A page token, received from a previous `ListPromotions` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `ListPromotions` must match the call that provided the page token.',
        }),
      ),
    },
    { ref: 'GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsRequest' },
  )

export type GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsRequest = Static<
  typeof GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsRequestSchema
>

export const GoogleTypeLocalizedTextSchema = Type.Object(
  {
    languageCode: Type.Optional(
      Type.String({
        description:
          'The text\'s BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
    text: Type.Optional(
      Type.String({
        description: "Localized string in the language corresponding to `language_code' below.",
      }),
    ),
  },
  {
    ref: 'GoogleTypeLocalizedText',
    description: 'Localized variant of a text in a particular language.',
  },
)

export type GoogleTypeLocalizedText = Static<typeof GoogleTypeLocalizedTextSchema>

export const GoogleCloudPaymentsResellerSubscriptionV1PromotionSchema = Type.Object(
  {
    applicableProducts: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Output only. The product ids this promotion can be applied to.',
        readOnly: true,
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description:
          'Optional. Specifies the end time (exclusive) of the period that the promotion is available in. If unset, the promotion is available indefinitely.',
      }),
    ),
    freeTrialDuration: Type.Optional(GoogleCloudPaymentsResellerSubscriptionV1DurationSchema),
    introductoryPricingDetails: Type.Optional(
      GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetailsSchema,
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Response only. Resource name of the subscription promotion. It will have the format of "partners/{partner_id}/promotion/{promotion_id}"',
        readOnly: true,
      }),
    ),
    promotionType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROMOTION_TYPE_UNSPECIFIED'),
          Type.Literal('PROMOTION_TYPE_FREE_TRIAL'),
          Type.Literal('PROMOTION_TYPE_INTRODUCTORY_PRICING'),
        ],
        {
          description: 'Output only. Output Only. Specifies the type of the promotion.',
          readOnly: true,
        },
      ),
    ),
    regionCodes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Output only. 2-letter ISO region code where the promotion is available in. Ex. "US" Please refers to: https://en.wikipedia.org/wiki/ISO_3166-1',
        readOnly: true,
      }),
    ),
    startTime: Type.Optional(
      Type.String({
        description:
          'Optional. Specifies the start time (inclusive) of the period that the promotion is available in.',
      }),
    ),
    titles: Type.Optional(
      Type.Array(GoogleTypeLocalizedTextSchema, {
        description: 'Output only. Localized human readable name of the promotion.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudPaymentsResellerSubscriptionV1Promotion',
    description:
      'A Promotion resource that defines a promotion for a subscription that can be resold.',
  },
)

export type GoogleCloudPaymentsResellerSubscriptionV1Promotion = Static<
  typeof GoogleCloudPaymentsResellerSubscriptionV1PromotionSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsResponseSchema =
  Type.Object(
    {
      nextPageToken: Type.Optional(
        Type.String({
          description:
            'A token, which can be sent as `page_token` to retrieve the next page. If this field is empty, there are no subsequent pages.',
        }),
      ),
      promotions: Type.Optional(
        Type.Array(GoogleCloudPaymentsResellerSubscriptionV1PromotionSchema, {
          description: 'The promotions for the current user.',
        }),
      ),
    },
    {
      ref: 'GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsResponse',
      description: 'Response containing the found promotions for the current user.',
    },
  )

export type GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsResponse = Static<
  typeof GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsResponseSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1ProductPriceConfigSchema = Type.Object(
  {
    amount: Type.Optional(GoogleCloudPaymentsResellerSubscriptionV1AmountSchema),
    regionCode: Type.Optional(
      Type.String({
        description:
          'Output only. 2-letter ISO region code where the product is available in. Ex. "US".',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudPaymentsResellerSubscriptionV1ProductPriceConfig',
    description: 'Configs the prices in an available region.',
  },
)

export type GoogleCloudPaymentsResellerSubscriptionV1ProductPriceConfig = Static<
  typeof GoogleCloudPaymentsResellerSubscriptionV1ProductPriceConfigSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1ProductSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Response only. Resource name of the product. It will have the format of "partners/{partner_id}/products/{product_id}"',
        readOnly: true,
      }),
    ),
    priceConfigs: Type.Optional(
      Type.Array(GoogleCloudPaymentsResellerSubscriptionV1ProductPriceConfigSchema, {
        description: 'Output only. Price configs for the product in the available regions.',
        readOnly: true,
      }),
    ),
    regionCodes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Output only. 2-letter ISO region code where the product is available in. Ex. "US" Please refers to: https://en.wikipedia.org/wiki/ISO_3166-1',
        readOnly: true,
      }),
    ),
    subscriptionBillingCycleDuration: Type.Optional(
      GoogleCloudPaymentsResellerSubscriptionV1DurationSchema,
    ),
    titles: Type.Optional(
      Type.Array(GoogleTypeLocalizedTextSchema, {
        description: 'Output only. Localized human readable name of the product.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudPaymentsResellerSubscriptionV1Product',
    description: 'A Product resource that defines a subscription service that can be resold.',
  },
)

export type GoogleCloudPaymentsResellerSubscriptionV1Product = Static<
  typeof GoogleCloudPaymentsResellerSubscriptionV1ProductSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1ListProductsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is empty, there are no subsequent pages.',
      }),
    ),
    products: Type.Optional(
      Type.Array(GoogleCloudPaymentsResellerSubscriptionV1ProductSchema, {
        description: 'The products for the specified partner.',
      }),
    ),
  },
  { ref: 'GoogleCloudPaymentsResellerSubscriptionV1ListProductsResponse' },
)

export type GoogleCloudPaymentsResellerSubscriptionV1ListProductsResponse = Static<
  typeof GoogleCloudPaymentsResellerSubscriptionV1ListProductsResponseSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1ListPromotionsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is empty, there are no subsequent pages.',
      }),
    ),
    promotions: Type.Optional(
      Type.Array(GoogleCloudPaymentsResellerSubscriptionV1PromotionSchema, {
        description: 'The promotions for the specified partner.',
      }),
    ),
  },
  { ref: 'GoogleCloudPaymentsResellerSubscriptionV1ListPromotionsResponse' },
)

export type GoogleCloudPaymentsResellerSubscriptionV1ListPromotionsResponse = Static<
  typeof GoogleCloudPaymentsResellerSubscriptionV1ListPromotionsResponseSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1UndoCancelSubscriptionRequestSchema =
  Type.Object(
    {},
    {
      ref: 'GoogleCloudPaymentsResellerSubscriptionV1UndoCancelSubscriptionRequest',
      description: 'Request to revoke a cancellation request.',
    },
  )

export type GoogleCloudPaymentsResellerSubscriptionV1UndoCancelSubscriptionRequest = Static<
  typeof GoogleCloudPaymentsResellerSubscriptionV1UndoCancelSubscriptionRequestSchema
>

export const GoogleCloudPaymentsResellerSubscriptionV1UndoCancelSubscriptionResponseSchema =
  Type.Object(
    { subscription: Type.Optional(GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema) },
    {
      ref: 'GoogleCloudPaymentsResellerSubscriptionV1UndoCancelSubscriptionResponse',
      description: 'Response that contains the updated subscription resource.',
    },
  )

export type GoogleCloudPaymentsResellerSubscriptionV1UndoCancelSubscriptionResponse = Static<
  typeof GoogleCloudPaymentsResellerSubscriptionV1UndoCancelSubscriptionResponseSchema
>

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
